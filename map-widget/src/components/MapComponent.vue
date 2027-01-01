<template>
  <div style="height: 100%; width: 100%; position: relative; overflow: hidden;">
    <!-- Base Map -->
    <arcgis-map
      id="arcgis_map_id"
      center="114.2061,22.2936"
      zoom="17"
      style="height: 100%; width: 100%;"
    >
      <!-- Top Left: Search -->
      <div slot="top-left" id="loadsearchdiv"></div>

      <!-- Top Right Buttons -->
      <div slot="top-right">
        <button
          type="button"
          class="basebutton esri-icon-plus esri-widget esri-widget--button"
          @click="zoomIn"
          :title="t.zoomIn"
        ></button>
      </div>
      <div slot="top-right">
        <button
          type="button"
          class="basebutton esri-icon-minus esri-widget esri-widget--button"
          @click="zoomOut"
          :title="t.zoomOut"
        ></button>
      </div>
      <div slot="top-right">
        <button
          type="button"
          :class="[
            'basebutton',
            'esri-icon-layers',
            'esri-widget',
            'esri-widget--button',
            { 'layer-btn-active': isLayerListVisible }
          ]"
          @click="toggleLayerList"
          :title="t.layerList"
        ></button>
      </div>
    </arcgis-map>

    <!-- Layer List 浮動面板（預設展開） -->
    <div v-show="isLayerListVisible" class="layer-list-panel">
      <div class="layer-list-header">
        <span>{{ t.layerList }}</span>
        <button
          type="button"
          class="layer-list-close"
          @click="isLayerListVisible = false"
        >
          &times;
        </button>
      </div>
      <div class="layer-list-body">
        <label class="layer-list-item">
          <input
            type="checkbox"
            v-model="isLotLayerVisible"
            @change="handleLotVisibilityChange"
          />
          <span class="legend-swatch legend-swatch-lot"></span>
          <span class="layer-item-name">{{ t.lotLayerName }}</span>
        </label>
        <!-- PoC 參考用：正式環境如不顯示 DLO 界線，可移除此選項 -->
        <label class="layer-list-item">
          <input
            type="checkbox"
            v-model="isDloLayerVisible"
            @change="handleDloVisibilityChange"
          />
          <span class="legend-swatch legend-swatch-dlo"></span>
          <span class="layer-item-name">{{ t.dloLayerName }}</span>
        </label>
      </div>
    </div>

    <!-- 提示訊息（Toast） -->
    <div v-if="dloWarningMsg" class="dlo-warning-toast">
      <span class="dlo-warning-text">{{ dloWarningMsg }}</span>
      <button
        type="button"
        class="dlo-warning-close"
        @click="clearDloWarning"
      >
        &times;
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue';

// --- 1. ArcGIS Web Components ---
import '@arcgis/map-components/components/arcgis-map';
import '@arcgis/map-components/components/arcgis-search';

// --- 2. ArcGIS Core Modules ---
import config from '@arcgis/core/config.js';
import * as intl from '@arcgis/core/intl.js';
import Basemap from '@arcgis/core/Basemap.js';
import VectorTileLayer from '@arcgis/core/layers/VectorTileLayer.js';
import FeatureLayer from '@arcgis/core/layers/FeatureLayer.js';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer.js';
import Graphic from '@arcgis/core/Graphic.js';
import Polygon from '@arcgis/core/geometry/Polygon.js';
import Point from '@arcgis/core/geometry/Point.js';
import * as reactiveUtils from '@arcgis/core/core/reactiveUtils.js';
import * as centroidOperator from '@arcgis/core/geometry/operators/centroidOperator.js';
import * as projectOperator from '@arcgis/core/geometry/operators/projectOperator.js';

// --- 3. Props & Emits ---
const props = defineProps({
  lang: {
    type: String,
    default: 'tc' // 'en' | 'tc' | 'sc'
  },
  userData: {
    type: Object,
    default: () => ({})
  },
  mapConfig: {
    type: Object,
    default: () => ({})
  }
});

const emit = defineEmits(['gis-response']);

// --- 4. 地圖三語字典 ---
const MAP_I18N = {
  en: {
    arcgisLocale: 'en',
    copyright: 'Map from Lands Department',
    searchPlaceholder: 'Input address or place...',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    layerList: 'Layer list',
    lotLayerName: 'Lot',
    dloLayerName: 'District Lands Office (DLO)',
    zoomInWarning: 'Please zoom in closer to view and select lots.',
    dloNotFound: (lot) =>
      `Unable to determine the District Lands Office for "${lot}". Please try selecting the lot again.`,
    crossDistrict: (curr, next) =>
      `Each application can only cover lots under the same District Lands Office (currently selected: ${curr}). To select a lot in ${next}, please clear your current selection first.`
  },
  tc: {
    arcgisLocale: 'zh-HK',
    copyright: '地圖由地政總署提供',
    searchPlaceholder: '輸入地址或地點...',
    zoomIn: '放大',
    zoomOut: '縮小',
    layerList: '圖層列表',
    lotLayerName: '地段 (Lot)',
    dloLayerName: '分區地政處 (DLO)',
    zoomInWarning: '請放大地圖以查看及選取地段。',
    dloNotFound: (lot) =>
      `未能確定地段「${lot}」所屬的分區地政處，請重新嘗試選取。`,
    crossDistrict: (curr, next) =>
      `每宗申請只可涵蓋同一分區地政處轄下的地段（目前已選：${curr}）。如需選取位於${next}轄下的地段，請先清除現有選擇。`
  },
  sc: {
    arcgisLocale: 'zh-CN',
    copyright: '地图由地政总署提供',
    searchPlaceholder: '输入地址或地点...',
    zoomIn: '放大',
    zoomOut: '缩小',
    layerList: '图层列表',
    lotLayerName: '地段 (Lot)',
    dloLayerName: '分区地政处 (DLO)',
    zoomInWarning: '请放大地图以查看及选取地段。',
    dloNotFound: (lot) =>
      `未能确定地段“${lot}”所属的分区地政处，请重新尝试选取。`,
    crossDistrict: (curr, next) =>
      `每宗申请只可涵盖同一分区地政处辖下的地段（目前已选：${curr}）。如需选取位于${next}辖下的地段，请先清除现有选择。`
  }
};

const t = computed(() => MAP_I18N[props.lang] || MAP_I18N.en);

// 繁體 DLO 名稱轉簡體（涵蓋香港全部 12 個分區地政處字元）
const toSimplifiedDlo = (tcName) => {
  const charMap = {
    島: '岛',
    東: '东',
    區: '区',
    處: '处',
    龍: '龙',
    離: '离',
    貢: '贡',
    灣: '湾',
    門: '门'
  };
  return String(tcName || '').replace(/[島東區處龍離貢灣門]/g, (ch) => charMap[ch] || ch);
};

// --- 5. Vue Reactive State ---
const isLayerListVisible = ref(true);
const isLotLayerVisible = ref(true);
const isDloLayerVisible = ref(true);

const toggleLayerList = () => {
  isLayerListVisible.value = !isLayerListVisible.value;
};

// 結構化提示狀態：切換語言時，畫面上顯示緊嘅提示會即時翻譯
const dloWarningState = ref(null);
let dloWarningTimer = null;

const clearDloWarning = () => {
  dloWarningState.value = null;
  if (dloWarningTimer) {
    clearTimeout(dloWarningTimer);
    dloWarningTimer = null;
  }
};

const showDloWarning = (state) => {
  dloWarningState.value = state;
  if (dloWarningTimer) clearTimeout(dloWarningTimer);
  dloWarningTimer = setTimeout(() => {
    clearDloWarning();
  }, 6000);
};

const dloWarningMsg = computed(() => {
  const s = dloWarningState.value;
  if (!s) return '';
  if (s.type === 'zoomIn') return t.value.zoomInWarning;
  if (s.type === 'dloNotFound') return t.value.dloNotFound(s.lotName);
  if (s.type === 'crossDistrict') {
    let curr = s.currEn;
    let next = s.nextEn;
    if (props.lang === 'tc') {
      curr = s.currZh || s.currEn;
      next = s.nextZh || s.nextEn;
    } else if (props.lang === 'sc') {
      curr = toSimplifiedDlo(s.currZh) || s.currEn;
      next = toSimplifiedDlo(s.nextZh) || s.nextEn;
    }
    return t.value.crossDistrict(curr, next);
  }
  return '';
});

const cleanDloPrefix = (name) =>
  String(name || '')
    .replace(/^district\s+lands\s+office[\s,\/-]*/i, '')
    .trim();

// --- 6. Non-Reactive Map References ---
let mapView = null;
let topoBasemapLayer = null;
let labelLayers = {};
let searchEl = null;
let lotLayerRef = null;
let lotLabelLayerRef = null;
let dloLayerRef = null;
let clearAllSelectedLots = () => {};
let triggerUpdateLotLabels = () => {};

const clearSelection = () => {
  clearAllSelectedLots();
};

defineExpose({
  clearSelection
});

// 輔助函數：無視大小寫讀取屬性值
const getAttr = (attrs, targetKey) => {
  if (!attrs) return undefined;
  if (attrs[targetKey] !== undefined) return attrs[targetKey];
  const lower = targetKey.toLowerCase();
  const key = Object.keys(attrs).find((k) => k.toLowerCase() === lower);
  return key ? attrs[key] : undefined;
};

// 輔助函數：從圖層 fields 按優先順序搵出真實欄位名（確保大小寫一致）
const findFirstExistingField = (layer, candidates, fallback) => {
  for (const name of candidates) {
    if (!name) continue;
    const found = layer.fields?.find((f) => f.name.toLowerCase() === name.toLowerCase());
    if (found) return found.name;
  }
  return fallback;
};

// 輔助函數：產生對應語言嘅 PoC DLO 界線標籤設定
const createDloLabelingInfo = (lang) => {
  let expression = '$feature.ENGLISHNAME';
  if (lang === 'tc') {
    expression = '$feature.CHINESENAME';
  } else if (lang === 'sc') {
    expression = `
      var n = $feature.CHINESENAME;
      n = Replace(n, '島', '岛');
      n = Replace(n, '東', '东');
      n = Replace(n, '區', '区');
      n = Replace(n, '處', '处');
      n = Replace(n, '龍', '龙');
      n = Replace(n, '離', '离');
      n = Replace(n, '貢', '贡');
      n = Replace(n, '灣', '湾');
      n = Replace(n, '門', '门');
      return n;
    `;
  }

  return [
    {
      symbol: {
        type: 'text',
        color: '#5b21b6',
        haloColor: '#ffffff',
        haloSize: '2px',
        font: { size: 12, weight: 'bold', family: 'Arial, sans-serif' }
      },
      labelPlacement: 'always-horizontal',
      labelExpressionInfo: { expression }
    }
  ];
};

// 同步更新地圖所有與語言相關嘅元素
const applyMapLanguage = (lang) => {
  const dict = MAP_I18N[lang] || MAP_I18N.en;

  intl.setLocale(dict.arcgisLocale);

  Object.entries(labelLayers).forEach(([code, layer]) => {
    if (layer) layer.visible = code === lang;
  });

  if (topoBasemapLayer) {
    topoBasemapLayer.copyright = dict.copyright;
  }

  if (searchEl) {
    searchEl.sources = [
      {
        name: 'Composite',
        placeholder: dict.searchPlaceholder,
        url: 'https://api.hkmapservice.gov.hk/ags/gc/composite',
        singleLineFieldName: 'SingleLine'
      }
    ];
  }

  if (dloLayerRef) {
    dloLayerRef.labelingInfo = createDloLabelingInfo(lang);
  }
};

// Layer List 開關處理
const handleLotVisibilityChange = () => {
  const visible = isLotLayerVisible.value;
  if (lotLayerRef) lotLayerRef.visible = visible;
  if (lotLabelLayerRef) lotLabelLayerRef.visible = visible;
  if (visible) {
    triggerUpdateLotLabels();
  }
};

const handleDloVisibilityChange = () => {
  if (dloLayerRef) {
    dloLayerRef.visible = isDloLayerVisible.value;
  }
};

watch(
  () => props.lang,
  (newLang) => {
    applyMapLanguage(newLang);
  }
);

// --- 7. Lifecycle & Map Initialization ---
onMounted(async () => {
  await nextTick();

  const mapElement = document.getElementById('arcgis_map_id');
  if (!mapElement) return;

  const initLang = props.lang || 'tc';
  const initDict = MAP_I18N[initLang] || MAP_I18N.en;
  intl.setLocale(initDict.arcgisLocale);

  // TODO: 上線整合時請改由環境變數或主系統設定讀取正式 API Key（同時供 Geocoder 及 iC1000 Lot API 使用）
  config.request.interceptors?.push({
    urls: ['https://api.hkmapservice.gov.hk/'],
    before: (params) => {
      // 修正 ArcGIS FeatureLayer 自動補上 /1 導致 HKMapService API Gateway 404 嘅問題
      if (params.url) {
        params.url = params.url.replace(
          /\/ags\/map\/layer\/ic1000\/lot\/\d+(\/|$)/i,
          '/ags/map/layer/ic1000/lot$1'
        );
      }
      params.requestOptions.query = params.requestOptions.query || {};
      params.requestOptions.query.key = 'a3a44ecaa32d4a80a38edceadd3c792d';
    }
  });

  // CSDI 公開 Vector Tile 底圖（免 API Key）
  topoBasemapLayer = new VectorTileLayer({
    url: 'https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/vt/basemap/WGS84/resources/styles/root.json',
    copyright: initDict.copyright
  });

  // 預先建立 EN / TC / SC 三語標籤圖層，透過 visible 切換零閃爍
  const createLabelLayer = (langCode) =>
    new VectorTileLayer({
      url: `https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/vt/label/hk/${langCode}/WGS84/resources/styles/root.json`,
      copyright: MAP_I18N[langCode].copyright,
      visible: initLang === langCode
    });

  labelLayers = {
    en: createLabelLayer('en'),
    tc: createLabelLayer('tc'),
    sc: createLabelLayer('sc')
  };

  // 全部放 baseLayers，確保紅色 Lot Label 永遠喺底圖文字最前面
  mapElement.basemap = new Basemap({
    baseLayers: [topoBasemapLayer, labelLayers.en, labelLayers.tc, labelLayers.sc],
    referenceLayers: []
  });

  await mapElement.view.when();
  mapView = mapElement.view;

  // 限制縮放範圍喺 API 支援嘅 Zoom 10–20，避免 Zoom 太遠變白畫面
  mapView.constraints = {
    minZoom: 10,
    maxZoom: 20
  };

  // 關閉 ArcGIS 原生 Popup
  mapView.popupEnabled = false;

  // ==========================================
  // HKMapService iC1000 Lot + CSDI DLO 圖層設定
  // ==========================================
  const MAX_LOT_SCALE = 10000;
  const MAX_LABEL_SCALE = 2500;

  // 一旦用戶放大到睇到 Lot 嘅比例尺，即刻自動收起「請放大」提示
  reactiveUtils.watch(
    () => mapView.scale,
    (scale) => {
      if (scale <= MAX_LOT_SCALE && dloWarningState.value?.type === 'zoomIn') {
        clearDloWarning();
      }
    }
  );

  // 1. HKMapService iC1000 Lot 圖層（直接包含 CISLOTDISPLAYNAME，免 join 屬性表）
  const lotLayer = new FeatureLayer({
    id: 'hkms-ic1000-lot-layer',
    title: 'Lot (iC1000)',
    url: 'https://api.hkmapservice.gov.hk/ags/map/layer/ic1000/lot',
    outFields: ['*'],
    minScale: MAX_LOT_SCALE,
    opacity: 1,
    visible: isLotLayerVisible.value,
    popupEnabled: false,
    labelsVisible: false,
    renderer: {
      type: 'simple',
      symbol: {
        type: 'simple-fill',
        color: [255, 255, 255, 0],
        outline: {
          color: '#e60000',
          width: 1.5,
          style: 'short-dash'
        }
      }
    }
  });

  // 2. CSDI 公開分區地政處界線圖層（上 Production 時只需移除 mapView.map.add(dloLayer, 0)，查詢仍可運作）
  const dloLayer = new FeatureLayer({
    id: 'csdi-dlo-layer-debug',
    url: 'https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1631604711900_51558/FeatureServer/0',
    visible: isDloLayerVisible.value,
    popupEnabled: false,
    renderer: {
      type: 'simple',
      symbol: {
        type: 'simple-fill',
        color: [128, 0, 255, 0.06],
        outline: {
          color: '#7c3aed',
          width: 3
        }
      }
    },
    labelingInfo: createDloLabelingInfo(initLang)
  });

  // 3. 選中 Highlight 圖層（位於 lotLayer 之上、lotLabelLayer 之下）
  const lotHighlightLayer = new GraphicsLayer({
    id: 'csdi-lot-highlight-layer',
    listMode: 'hide'
  });

  // 4. 動態 CISLOTDISPLAYNAME Label 圖層
  const lotLabelLayer = new GraphicsLayer({
    id: 'csdi-lot-label-layer',
    visible: isLotLayerVisible.value,
    listMode: 'hide'
  });

  lotLayerRef = lotLayer;
  lotLabelLayerRef = lotLabelLayer;
  dloLayerRef = dloLayer;

  mapView.map.add(dloLayer, 0);
  mapView.map.add(lotLayer, 0);
  mapView.map.add(lotHighlightLayer);
  mapView.map.add(lotLabelLayer);

  // 載入圖層結構及投影引擎，自動確認真實欄位名
  let lotIdField = 'LOTCSUID';
  let lotDisplayNameField = 'CISLOTDISPLAYNAME';

  try {
    await Promise.all([lotLayer.load(), dloLayer.load(), projectOperator.load()]);
    lotIdField = findFirstExistingField(
      lotLayer,
      ['LOTCSUID', 'LOTID', lotLayer.objectIdField || 'OBJECTID'],
      lotLayer.objectIdField || 'OBJECTID'
    );
    lotDisplayNameField = findFirstExistingField(
      lotLayer,
      ['CISLOTDISPLAYNAME', 'LOTDISPLAYNAME'],
      'CISLOTDISPLAYNAME'
    );
    console.log('iC1000 Lot 圖層載入完成，實際欄位：', {
      lotIdField,
      lotDisplayNameField
    });
  } catch (err) {
    console.error('Lot / DLO 圖層載入失敗：', err);
  }

  // ==========================================
  // 動態更新 Lot Label（單次空間查詢直接取 CISLOTDISPLAYNAME）
  // ==========================================
  let labelQuerySeq = 0;

  // 將地段名限制喺最多 2 行內（短字 1 行，長字自動平均分 2 行）
  const wrapLotText = (text, maxSingleLineChars = 9) => {
    const cleanText = String(text || '').trim().replace(/\s+/g, ' ');
    if (!cleanText || cleanText.length <= maxSingleLineChars) return cleanText;

    const words = cleanText.split(' ');
    if (words.length <= 1) return cleanText;

    let bestLine1 = words[0];
    let bestLine2 = words.slice(1).join(' ');
    let bestMaxLen = Math.max(bestLine1.length, bestLine2.length);

    for (let i = 1; i < words.length; i++) {
      const line1 = words.slice(0, i).join(' ');
      const line2 = words.slice(i).join(' ');
      const maxLen = Math.max(line1.length, line2.length);

      if (maxLen < bestMaxLen) {
        bestMaxLen = maxLen;
        bestLine1 = line1;
        bestLine2 = line2;
      }
    }

    return `${bestLine1}\n${bestLine2}`;
  };

  // 檢查點 (x, y) 係咪喺 Polygon ring 內部
  const isPointInRing = (x, y, ring) => {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1];
      const xj = ring[j][0], yj = ring[j][1];
      const intersect =
        (yi > y) !== (yj > y) &&
        x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-12) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  };

  // 為單一外圈計算內部中心點、旋轉角度及字體大小
  const getRingLabelLayout = (ring, spatialReference, viewResolution) => {
    if (!ring || ring.length < 4) return null;

    const partPoly = new Polygon({ rings: [ring], spatialReference });
    if (!partPoly.extent) return null;

    let pt = centroidOperator.execute(partPoly) || partPoly.centroid || partPoly.extent.center;
    if (!pt || !isPointInRing(pt.x, pt.y, ring)) {
      const cy = partPoly.extent.center.y;
      const xs = [];
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [x1, y1] = ring[i];
        const [x2, y2] = ring[j];
        if ((y1 > cy) !== (y2 > cy)) {
          xs.push(x1 + ((cy - y1) * (x2 - x1)) / (y2 - y1));
        }
      }
      xs.sort((a, b) => a - b);
      let bestX = partPoly.extent.center.x;
      let maxSpan = -1;
      for (let i = 0; i + 1 < xs.length; i += 2) {
        if (xs[i + 1] - xs[i] > maxSpan) {
          maxSpan = xs[i + 1] - xs[i];
          bestX = (xs[i] + xs[i + 1]) / 2;
        }
      }
      pt = new Point({ x: bestX, y: cy, spatialReference });
    }

    let maxLenSq = 0;
    let bestDx = 1;
    let bestDy = 0;
    for (let i = 0; i < ring.length - 1; i++) {
      const dx = ring[i + 1][0] - ring[i][0];
      const dy = ring[i + 1][1] - ring[i][1];
      const lenSq = dx * dx + dy * dy;
      if (lenSq > maxLenSq) {
        maxLenSq = lenSq;
        bestDx = dx;
        bestDy = dy;
      }
    }

    const len = Math.hypot(bestDx, bestDy) || 1;
    const ux = bestDx / len;
    const uy = bestDy / len;
    const vx = -uy;
    const vy = ux;

    let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
    for (const [x, y] of ring) {
      const pu = x * ux + y * uy;
      const pv = x * vx + y * vy;
      if (pu < minU) minU = pu;
      if (pu > maxU) maxU = pu;
      if (pv < minV) minV = pv;
      if (pv > maxV) maxV = pv;
    }

    const longSide = maxU - minU;
    const shortSide = maxV - minV;
    const aspectRatio = shortSide > 0 ? longSide / shortSide : 1;

    let angle = 0;
    if (aspectRatio > 1.35) {
      angle = (-Math.atan2(bestDy, bestDx) * 180) / Math.PI;
      while (angle > 90) angle -= 180;
      while (angle <= -90) angle += 180;
    }

    const shortSidePx = viewResolution > 0 ? shortSide / viewResolution : 40;
    const fontSize = shortSidePx < 18 ? 7.5 : shortSidePx < 30 ? 8.5 : 9.5;

    return { point: pt, angle, fontSize };
  };

  // 為 Multi-polygon 嘅所有外圈計出 Label 佈局（自動排除中空 Hole）
  const getLotLabelLayouts = (geometry, viewResolution) => {
    const rings = geometry?.rings;
    if (!rings || !rings.length) return [];

    let outerRings = rings.filter((ring) => ring.length >= 4 && geometry.isClockwise(ring));
    if (!outerRings.length) {
      outerRings = rings.filter((ring) => ring.length >= 4);
    }

    return outerRings
      .map((ring) => getRingLabelLayout(ring, geometry.spatialReference, viewResolution))
      .filter(Boolean);
  };

  // 單點版本（取最大外圈），供點擊查詢 DLO 使用
  const getLotLabelLayout = (geometry, viewResolution) => {
    const rings = geometry?.rings;
    if (!rings || !rings.length) return null;

    let outerRings = rings.filter((ring) => ring.length >= 4 && geometry.isClockwise(ring));
    if (!outerRings.length) outerRings = rings;

    const mainRing = outerRings.reduce((a, b) => (b.length > a.length ? b : a), outerRings[0]);
    return getRingLabelLayout(mainRing, geometry.spatialReference, viewResolution);
  };

  const buildLabelGraphics = (features) => {
    const labelGraphics = [];
    features.forEach((feature) => {
      const displayName = getAttr(feature.attributes, lotDisplayNameField);
      if (!displayName || !feature.geometry) return;

      const layouts = getLotLabelLayouts(feature.geometry, mapView.resolution);
      const wrappedText = wrapLotText(displayName, 9);

      layouts.forEach((layout) => {
        labelGraphics.push(
          new Graphic({
            geometry: layout.point,
            symbol: {
              type: 'text',
              text: wrappedText,
              color: '#e60000',
              haloColor: '#ffffff',
              haloSize: '1.5px',
              angle: layout.angle,
              horizontalAlignment: 'center',
              verticalAlignment: 'middle',
              font: {
                size: layout.fontSize,
                family: 'Arial, sans-serif',
                weight: 'bold'
              }
            }
          })
        );
      });
    });
    return labelGraphics;
  };

  const updateLotLabels = async () => {
    const currentSeq = ++labelQuerySeq;

    if (!lotLayer.visible || !mapView?.extent || mapView.scale > MAX_LABEL_SCALE) {
      lotLabelLayer.removeAll();
      return;
    }

    try {
      const lotQuery = lotLayer.createQuery();
      lotQuery.geometry = mapView.extent;
      lotQuery.spatialRelationship = 'intersects';
      lotQuery.outFields = [lotIdField, lotDisplayNameField];
      lotQuery.returnGeometry = true;
      lotQuery.outSpatialReference = mapView.spatialReference;

      const lotResult = await lotLayer.queryFeatures(lotQuery);
      if (currentSeq !== labelQuerySeq) return;

      const features = lotResult.features || [];
      if (!features.length) {
        lotLabelLayer.removeAll();
        return;
      }

      // 距離畫面中心由近到遠排序，最多顯示 1000 個地段 Label
      const viewCenter = mapView.center;
      const sortedFeatures = [...features]
        .sort((a, b) => {
          const ca = a.geometry?.extent?.center;
          const cb = b.geometry?.extent?.center;
          if (!ca || !cb || !viewCenter) return 0;
          const da = (ca.x - viewCenter.x) ** 2 + (ca.y - viewCenter.y) ** 2;
          const db = (cb.x - viewCenter.x) ** 2 + (cb.y - viewCenter.y) ** 2;
          return da - db;
        })
        .slice(0, 1000);

      lotLabelLayer.removeAll();
      lotLabelLayer.addMany(buildLabelGraphics(sortedFeatures));
    } catch (error) {
      console.error('更新 Lot Label 失敗：', error);
    }
  };

  let labelDebounceTimer = null;
  const scheduleUpdateLotLabels = () => {
    if (labelDebounceTimer) clearTimeout(labelDebounceTimer);
    labelDebounceTimer = setTimeout(() => {
      updateLotLabels();
    }, 250);
  };

  triggerUpdateLotLabels = scheduleUpdateLotLabels;

  reactiveUtils.when(
    () => mapView.stationary && Boolean(mapView.extent),
    () => {
      scheduleUpdateLotLabels();
    },
    { initial: true }
  );

  // ==========================================
  // Search Widget
  // ==========================================
  searchEl = document.createElement('arcgis-search');
  searchEl.view = mapView;
  searchEl.locationDisabled = true;
  searchEl.includeDefaultSourcesDisabled = true;
  searchEl.sources = [
    {
      name: 'Composite',
      placeholder: initDict.searchPlaceholder,
      url: 'https://api.hkmapservice.gov.hk/ags/gc/composite',
      singleLineFieldName: 'SingleLine'
    }
  ];
  document.getElementById('loadsearchdiv')?.appendChild(searchEl);

  // ==========================================
  // Map Click Event（Lot 多選 + Centroid 轉 HK80 查 DLO + 跨區驗證）
  // ==========================================
  // key = String(lotId), value = { displayName, dloName, dloNameZh, graphic }
  const selectedLots = new Map();

  const highlightSymbol = {
    type: 'simple-fill',
    color: [0, 120, 255, 0.35],
    outline: {
      color: [0, 255, 255, 1],
      width: 2.5
    }
  };

  const buildSelectionPayload = () => {
    const items = Array.from(selectedLots.values());
    const joinedText = items.map((item) => item.displayName).join(' | ');
    const activeItem = items.find((item) => item.dloName);
    const activeDlo = activeItem?.dloName || '';
    const activeDloZh = activeItem?.dloNameZh || '';

    return {
      layerName: 'Lot',
      lotCSUIDs: Array.from(selectedLots.keys()),
      lotDisplayName: joinedText,
      districtLandsOffice: activeDlo,
      districtLandsOfficeZh: activeDloZh,
      districtLandsOfficeSc: toSimplifiedDlo(activeDloZh)
    };
  };

  clearAllSelectedLots = () => {
    lotHighlightLayer.removeAll();
    selectedLots.clear();
    clearDloWarning();
    emit('gis-response', buildSelectionPayload(), null);
  };

  mapView.on('click', async (event) => {
    const geometryData = {
      type: 'Point',
      coordinates: [event.mapPoint.x, event.mapPoint.y]
    };

    try {
      // 如果用戶關咗 Lot 圖層，唔做點擊選取
      if (!lotLayer.visible) return;

      // 如果 Zoom 太遠（Lot 圖層未顯示），提示用戶放大
      if (mapView.scale > MAX_LOT_SCALE) {
        showDloWarning({ type: 'zoomIn' });
        return;
      }

      // 1. 查詢點擊位置嘅 Lot Polygon（直接拎埋 CISLOTDISPLAYNAME）
      const clickLotQuery = lotLayer.createQuery();
      clickLotQuery.geometry = event.mapPoint;
      clickLotQuery.spatialRelationship = 'intersects';
      clickLotQuery.outFields = [lotIdField, lotDisplayNameField];
      clickLotQuery.returnGeometry = true;
      clickLotQuery.outSpatialReference = mapView.spatialReference;

      const clickLotResult = await lotLayer.queryFeatures(clickLotQuery);
      if (!clickLotResult.features.length) return;

      const clickedFeature = clickLotResult.features[0];
      const rawId = getAttr(clickedFeature.attributes, lotIdField);
      if (rawId === undefined || rawId === null || rawId === '') return;

      const lotKey = String(rawId);
      const displayName = getAttr(clickedFeature.attributes, lotDisplayNameField) || lotKey;

      if (selectedLots.has(lotKey)) {
        // 已選中 -> 取消選取並移除 Highlight
        const existing = selectedLots.get(lotKey);
        lotHighlightLayer.remove(existing.graphic);
        selectedLots.delete(lotKey);
        clearDloWarning();
      } else {
        // 新增地段 -> 計算 Lot 內部中心點並轉成 HK80 查 DLO
        const layout = getLotLabelLayout(clickedFeature.geometry, mapView.resolution);
        const lotCenterPoint = layout?.point || event.mapPoint;

        const queryPoint =
          projectOperator.isLoaded() &&
          dloLayer.spatialReference &&
          lotCenterPoint.spatialReference?.wkid !== dloLayer.spatialReference.wkid
            ? projectOperator.execute(lotCenterPoint, dloLayer.spatialReference) || lotCenterPoint
            : lotCenterPoint;

        const clickDloQuery = dloLayer.createQuery();
        clickDloQuery.geometry = queryPoint;
        clickDloQuery.spatialRelationship = 'intersects';
        clickDloQuery.outFields = ['ENGLISHNAME', 'CHINESENAME'];
        clickDloQuery.returnGeometry = false;

        const clickDloResult = await dloLayer.queryFeatures(clickDloQuery).catch((err) => {
          console.error('查詢 CSDI DLO 失敗：', err);
          return { features: [] };
        });

        const dloAttrs = clickDloResult.features?.[0]?.attributes;
        const clickedDloName = getAttr(dloAttrs, 'ENGLISHNAME') || '';
        const clickedDloNameZh = getAttr(dloAttrs, 'CHINESENAME') || '';

        const existingItem = Array.from(selectedLots.values()).find((item) => item.dloName);
        const existingDloName = existingItem?.dloName || '';
        const existingDloNameZh = existingItem?.dloNameZh || '';

        const currentDistrict = cleanDloPrefix(existingDloName);
        const newDistrict = cleanDloPrefix(clickedDloName);

        if (!newDistrict) {
          showDloWarning({ type: 'dloNotFound', lotName: displayName });
          return;
        }

        if (
          currentDistrict &&
          currentDistrict.toLowerCase() !== newDistrict.toLowerCase()
        ) {
          showDloWarning({
            type: 'crossDistrict',
            currEn: currentDistrict,
            currZh: existingDloNameZh,
            nextEn: newDistrict,
            nextZh: clickedDloNameZh
          });
          return;
        }

        clearDloWarning();
        const highlightGraphic = new Graphic({
          geometry: clickedFeature.geometry,
          symbol: highlightSymbol
        });
        lotHighlightLayer.add(highlightGraphic);
        selectedLots.set(lotKey, {
          displayName,
          dloName: clickedDloName,
          dloNameZh: clickedDloNameZh,
          graphic: highlightGraphic
        });
      }

      emit('gis-response', buildSelectionPayload(), geometryData);
    } catch (error) {
      console.error('地圖點擊查詢失敗：', error);
    }
  });
});

// --- 8. Map Zoom Actions ---
const zoomIn = () => {
  if (mapView) mapView.goTo({ zoom: mapView.zoom + 1 });
};

const zoomOut = () => {
  if (mapView) mapView.goTo({ zoom: mapView.zoom - 1 });
};
</script>

<style scoped src="./gis.css"></style>
<style scoped>
.layer-btn-active {
  background-color: #e6f4f6 !important;
  color: #007a8c !important;
}

.layer-list-panel {
  position: absolute;
  top: 15px;
  right: 58px;
  z-index: 998;
  width: 240px;
  background-color: #ffffff;
  border: 1px solid #d4d4d4;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18);
  font-size: 13px;
  color: #333333;
  overflow: hidden;
}

.layer-list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background-color: #f7f9fa;
  border-bottom: 1px solid #e5e7eb;
  font-weight: 600;
  color: #007a8c;
}

.layer-list-close {
  background: none;
  border: none;
  font-size: 18px;
  line-height: 1;
  color: #666666;
  cursor: pointer;
  padding: 0 2px;
}

.layer-list-close:hover {
  color: #222222;
}

.layer-list-body {
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.layer-list-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}

.layer-list-item input[type='checkbox'] {
  accent-color: #007a8c;
  cursor: pointer;
  margin: 0;
}

.legend-swatch {
  display: inline-block;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  border-radius: 2px;
}

.legend-swatch-lot {
  background-color: transparent;
  border: 2px dashed #e60000;
}

.legend-swatch-dlo {
  background-color: rgba(128, 0, 255, 0.12);
  border: 2px solid #7c3aed;
}

.layer-item-name {
  line-height: 1.3;
}

.dlo-warning-toast {
  position: absolute;
  top: 14px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 85%;
  padding: 10px 16px;
  background-color: #fff4e5;
  color: #663c00;
  border: 1px solid #f5c26b;
  border-left: 4px solid #d97706;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-size: 13px;
  line-height: 1.45;
}

.dlo-warning-close {
  background: none;
  border: none;
  color: #663c00;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
}
</style>