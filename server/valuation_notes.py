"""Valuation Note template merge, PDF conversion and valuation file storage."""
import json
import re
import uuid
import zipfile
from email.parser import BytesParser
from email.policy import default
from io import BytesIO
from pathlib import Path
from urllib.parse import unquote, urlparse
from xml.sax.saxutils import escape

from server.templates import convert_pdf, replace_split_tokens

BASE = Path(__file__).resolve().parent.parent
TEMPLATE_DIR = BASE / "static" / "valuation-templates"
MERGED_DIR = BASE / "data" / "valuation-notes"
FILE_DIR = BASE / "data" / "valuation-files"
MAX_JSON = 512 * 1024
MAX_FILE = 20 * 1024 * 1024
ID = re.compile(r"^[a-f0-9-]{8,40}$")
FILE_ID = re.compile(r"^[a-f0-9-]{8,40}$")
TEMPLATES = {"T1": "VN-T1.docx", "T2": "VN-T2.docx"}
NARRATIVE = {
    "background_text": "background",
    "before_analysis": "plain",
    "after_analysis": "plain",
    "prior_cases_analysis": "plain",
    "fallback_reason": "plain",
    "rent_evidence_text": "plain",
    "cross_check_text": "plain",
    "site_conditions": "plain",
    "prior_rates_text": "plain",
    "calc_notes": "notes",
}
ALLOWED_EXT = {
    ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx",
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".txt", ".csv",
}


def xml_text(value):
    return escape(str(value), {"'": "&apos;", '"': "&quot;"})


def reply_json(handler, status, value):
    body = json.dumps(value).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json")
    handler.send_header("Cache-Control", "no-store")
    handler.send_header("Content-Length", str(len(body)))
    handler.end_headers()
    handler.wfile.write(body)


def reply_bytes(handler, data, content_type, filename, inline=False):
    handler.send_response(200)
    handler.send_header("Content-Type", content_type)
    handler.send_header("Cache-Control", "no-store")
    disposition = "inline" if inline else "attachment"
    handler.send_header("Content-Disposition", f'{disposition}; filename="{filename}"')
    handler.send_header("Content-Length", str(len(data)))
    handler.end_headers()
    handler.wfile.write(data)


def read_json(handler):
    size = int(handler.headers.get("Content-Length") or 0)
    if size <= 0 or size > MAX_JSON:
        raise ValueError("Invalid request size.")
    data = json.loads(handler.rfile.read(size).decode("utf-8"))
    if not isinstance(data, dict):
        raise ValueError("Expected a JSON object.")
    return data


def read_multipart(handler):
    size = int(handler.headers.get("Content-Length") or 0)
    if size <= 0 or size > MAX_FILE + 64 * 1024:
        raise ValueError("Upload a valuation file of up to 20 MB.")
    content_type = handler.headers.get("Content-Type") or ""
    if not content_type.startswith("multipart/form-data"):
        raise ValueError("Upload the valuation file as multipart form data.")
    raw = handler.rfile.read(size)
    message = BytesParser(policy=default).parsebytes(
        b"Content-Type: " + content_type.encode("utf-8") + b"\r\nMIME-Version: 1.0\r\n\r\n" + raw
    )
    fields = {}
    for part in message.iter_parts():
        name = part.get_param("name", header="content-disposition")
        if not name:
            continue
        payload = part.get_payload(decode=True) or b""
        filename = part.get_filename()
        fields[name] = {"filename": filename, "data": payload} if filename else payload.decode("utf-8")
    return fields


def paragraph_text(block):
    texts = re.findall(r"<w:t\b[^>]*>(.*?)</w:t>", block, flags=re.S)
    return "".join(
        text.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">").replace("&quot;", '"').replace("&apos;", "'")
        for text in texts
    )


def clone_paragraph(block, text):
    first = True

    def rewrite(hit):
        nonlocal first
        if first:
            first = False
            return hit.group(1) + xml_text(text) + hit.group(3)
        return hit.group(1) + hit.group(3)

    if not re.search(r"<w:t\b", block):
        return block
    return re.sub(r"(<w:t\b[^>]*>)(.*?)(</w:t>)", rewrite, block, flags=re.S)


def split_lines(value):
    lines = [line.strip() for line in str(value or "").replace("\r\n", "\n").split("\n")]
    return [line for line in lines if line] or [""]


def expand_narratives(xml, values):
    def paragraph(match):
        block = match.group(0)
        text = paragraph_text(block)
        for name, kind in NARRATIVE.items():
            token = "{" + name + "}"
            if token not in text:
                continue
            lines = split_lines(values.get(name, ""))
            if kind == "background":
                prefix = re.match(r"^(\d+)\.(\d+)", text)
                start = int(prefix.group(2)) if prefix else 1
                section = prefix.group(1) if prefix else "3"
                built = []
                for index, line in enumerate(lines):
                    label = f"{section}.{start + index}"
                    built.append(clone_paragraph(block, f"{label}\t{line}" if index == 0 or prefix else line))
                return "".join(built)
            if kind == "notes":
                if not str(values.get(name, "")).strip():
                    return clone_paragraph(block, "")
                built = []
                for index, line in enumerate(lines):
                    built.append(clone_paragraph(block, f"({index + 1}){line}"))
                return "".join(built)
            if len(lines) == 1:
                return clone_paragraph(block, text.replace(token, lines[0]))
            built = []
            numbered = re.match(r"^(\d+(?:\.\d+)*)", text)
            for index, line in enumerate(lines):
                if index == 0:
                    built.append(clone_paragraph(block, text.replace(token, line)))
                elif numbered:
                    parts = numbered.group(1).split(".")
                    parts[-1] = str(int(parts[-1]) + index)
                    built.append(clone_paragraph(block, ".".join(parts) + "\t" + line))
                else:
                    built.append(clone_paragraph(block, line))
            return "".join(built)
        return block

    return re.sub(r"<w:p\b[^>]*>.*?</w:p>", paragraph, xml, flags=re.S)


def expand_appendices(xml, appendices):
    rows = appendices if isinstance(appendices, list) else []
    if not rows:
        rows = [{"number": "—", "title": "No appendix recorded"}]

    def table(match):
        block = match.group(0)
        if "{appendix_list}" not in paragraph_text(block) and "{appendix_list}" not in block:
            return block
        row_match = re.search(r"<w:tr\b[^>]*>.*?</w:tr>", block, flags=re.S)
        if not row_match:
            return block
        template_row = row_match.group(0)
        built = []
        for item in rows:
            number = str(item.get("number") or "")
            title = str(item.get("title") or "")
            row = template_row.replace(">I<", f">{xml_text(number)}<", 1)
            row = row.replace("{appendix_list}", xml_text(title))
            built.append(row)
        return block[: row_match.start()] + "".join(built) + block[row_match.end() :]

    return re.sub(r"<w:tbl\b[^>]*>.*?</w:tbl>", table, xml, flags=re.S)


def merge_valuation(template_key, values, appendices):
    filename = TEMPLATES.get(template_key)
    if not filename:
        raise ValueError("Select Template 1 or Template 2.")
    path = TEMPLATE_DIR / filename
    if not path.exists():
        raise ValueError("The valuation note template is missing.")
    source = path.read_bytes()
    output = BytesIO()
    clean = {str(key): "" if value is None else str(value) for key, value in (values or {}).items()}
    with zipfile.ZipFile(BytesIO(source)) as incoming, zipfile.ZipFile(output, "w") as outgoing:
        for info in incoming.infolist():
            payload = incoming.read(info.filename)
            if info.filename.startswith("word/") and info.filename.endswith(".xml"):
                xml = payload.decode("utf-8")
                if info.filename == "word/document.xml":
                    xml = expand_appendices(xml, appendices)
                    xml = expand_narratives(xml, clean)
                for name, value in clean.items():
                    xml = xml.replace("{" + name + "}", xml_text(value))
                if re.search(r"\{[A-Za-z][A-Za-z0-9_]{0,40}\}", xml):
                    xml = replace_split_tokens(xml, clean)
                payload = xml.encode("utf-8")
            outgoing.writestr(info, payload)
    merged = output.getvalue()
    leftover = []
    with zipfile.ZipFile(BytesIO(merged)) as archive:
        for name in archive.namelist():
            if name.startswith("word/") and name.endswith(".xml"):
                text = "".join(re.findall(r"<w:t[^>]*>(.*?)</w:t>", archive.read(name).decode("utf-8"), flags=re.S))
                leftover.extend(re.findall(r"\{[A-Za-z][A-Za-z0-9_]{0,40}\}", text))
    if leftover:
        raise ValueError("The merged note still has unfilled variables: " + ", ".join(sorted(set(leftover))))
    return merged


def safe_name(name):
    cleaned = re.sub(r"[\\/:*?\"<>|]+", "-", str(name or "file")).strip() or "file"
    return cleaned[:160]


def handle(handler):
    MERGED_DIR.mkdir(parents=True, exist_ok=True)
    FILE_DIR.mkdir(parents=True, exist_ok=True)
    parsed = urlparse(handler.path)
    path = unquote(parsed.path)
    parts = [part for part in path.split("/") if part]
    try:
        if handler.command == "POST" and path == "/api/valuation-notes/merge":
            data = read_json(handler)
            template = str(data.get("template") or "")
            values = data.get("values")
            if not isinstance(values, dict):
                raise ValueError("Valuation note values are required.")
            missing = [key for key, value in values.items() if str(value or "").strip() == "" and key not in {"cross_check_text", "existing_fee_note", "particulars_source", "calc_notes", "appendix_list"}]
            # Completeness is checked in the browser. Empty optional fields become blank.
            merged = merge_valuation(template, values, data.get("appendices") or [])
            merge_id = str(uuid.uuid4())
            docx_path = MERGED_DIR / f"{merge_id}.docx"
            pdf_path = MERGED_DIR / f"{merge_id}.pdf"
            docx_path.write_bytes(merged)
            pdf_ok = True
            pdf_error = ""
            try:
                convert_pdf(docx_path, pdf_path)
            except Exception as error:
                pdf_ok = False
                pdf_error = str(error)
            stem = safe_name(values.get("case_id") or "valuation-note")
            (MERGED_DIR / f"{merge_id}.name").write_text(stem, encoding="utf-8")
            reply_json(handler, 200, {
                "ok": True,
                "mergeId": merge_id,
                "docx": f"/api/valuation-notes/merged/{merge_id}/docx",
                "pdf": f"/api/valuation-notes/merged/{merge_id}/pdf" if pdf_ok else "",
                "pdfError": pdf_error,
            })
            return
        if handler.command == "GET" and len(parts) == 5 and parts[:3] == ["api", "valuation-notes", "merged"] and parts[4] in ("pdf", "docx"):
            merge_id, kind = parts[3], parts[4]
            if not ID.fullmatch(merge_id):
                raise ValueError("Unknown valuation note.")
            file_path = MERGED_DIR / f"{merge_id}.{kind}"
            if not file_path.exists():
                raise ValueError("The merged valuation note is no longer available.")
            name_path = MERGED_DIR / f"{merge_id}.name"
            stem = name_path.read_text(encoding="utf-8") if name_path.exists() else "valuation-note"
            content_type = "application/pdf" if kind == "pdf" else "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            reply_bytes(handler, file_path.read_bytes(), content_type, f"{stem} valuation note.{kind}", inline=(kind == "pdf"))
            return
        if handler.command == "POST" and path == "/api/valuation-files":
            fields = read_multipart(handler)
            upload = fields.get("file")
            if not isinstance(upload, dict):
                raise ValueError("Choose a valuation file.")
            filename = safe_name(upload.get("filename") or "file")
            ext = Path(filename).suffix.lower()
            if ext not in ALLOWED_EXT:
                raise ValueError("Choose a PDF, Word, Excel, PowerPoint, image, TXT or CSV file.")
            data = upload.get("data") or b""
            if not data or len(data) > MAX_FILE:
                raise ValueError("Upload a valuation file of up to 20 MB.")
            file_id = str(uuid.uuid4())
            (FILE_DIR / f"{file_id}.bin").write_bytes(data)
            (FILE_DIR / f"{file_id}.json").write_text(json.dumps({"id": file_id, "name": filename, "size": len(data)}), encoding="utf-8")
            reply_json(handler, 200, {"ok": True, "id": file_id, "name": filename, "size": len(data), "url": f"/api/valuation-files/{file_id}"})
            return
        if handler.command == "GET" and len(parts) == 3 and parts[:2] == ["api", "valuation-files"]:
            file_id = parts[2]
            if not FILE_ID.fullmatch(file_id):
                raise ValueError("Unknown valuation file.")
            meta_path = FILE_DIR / f"{file_id}.json"
            data_path = FILE_DIR / f"{file_id}.bin"
            if not meta_path.exists() or not data_path.exists():
                raise ValueError("The valuation file is no longer available.")
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            name = safe_name(meta.get("name") or "file")
            ext = Path(name).suffix.lower()
            types = {
                ".pdf": "application/pdf",
                ".png": "image/png",
                ".jpg": "image/jpeg",
                ".jpeg": "image/jpeg",
                ".gif": "image/gif",
                ".webp": "image/webp",
                ".txt": "text/plain",
            }
            reply_bytes(handler, data_path.read_bytes(), types.get(ext, "application/octet-stream"), name, inline=ext in {".pdf", ".png", ".jpg", ".jpeg"})
            return
        reply_json(handler, 404, {"error": "Not found"})
    except ValueError as error:
        reply_json(handler, 400, {"error": str(error)})
    except Exception as error:
        reply_json(handler, 500, {"error": str(error)})
