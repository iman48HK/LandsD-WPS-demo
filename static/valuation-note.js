/* Valuation Note templates, variables, calculation and appendix checklist. */
(function(root){
'use strict';
const BASES={
 'before-after':{id:'before-after',template:'T2',label:'Before and After difference',when:'The rental value before and after the waiver can both be assessed from comparables.',formula:'(After area × After rate − Before area × Before rate) × 12',inputs:'Before and After use, area, area basis and unit rate; site conditions; review clause and index changes.',documents:'Waiver plan, site photos, Before and After comparables, location plans, comparable photos and RVD indices.'},
 percentage:{id:'percentage',template:'T1',label:'Percentage of existing rental value',when:'There is an obvious difference in value, but normal valuation methods cannot show it.',formula:'Existing net monthly rent × 12 × 10%',inputs:'Reason for this basis, rental evidence, existing net monthly rent, rateable value, After rate and approved cases.',documents:'Waiver plan, Before and After comparables, approved cases, location plan, RVD index, rental evidence and RVD record.'}
};
const AREA_BASES=['GFA','IFA','SA','EA'];
const OPTIONAL=new Set(['cross_check_text','existing_fee_note','particulars_source','calc_notes']);
const T1_APPENDICES=[
 {kind:'plan',title:'Draft Waiver Plan',required:true,group:''},
 {kind:'after-comps',title:'Rental Comparables of the After use',required:true,group:''},
 {kind:'before-comps',title:'Rental Comparables of the Before use',required:true,group:''},
 {kind:'prior-cases',title:'Approved Temporary Waiver Cases',required:true,group:''},
 {kind:'comp-plan',title:'Location Plan of Rental Comparables and Approved Temporary Waiver Cases',required:true,group:''},
 {kind:'rvd-index',title:'RVD rental index',required:true,group:''},
 {kind:'rent-evidence',title:'Extract of Tenancy Agreement',required:true,group:''},
 {kind:'rvd-record',title:'RVD’s Record of the Subject Premises',required:true,group:''}
];
const T2_APPENDICES=[
 {kind:'plan',title:'Temporary Waiver Plan',required:true,group:'I'},
 {kind:'site-photos',title:'Photos of the subject site',required:true,group:'I'},
 {kind:'before-comps',title:'Rental comparables for the Before use',required:true,group:''},
 {kind:'after-comps',title:'Rental comparables for the After use',required:true,group:''},
 {kind:'comp-plan-before',title:'Location plan of Before rental comparables',required:true,group:'IV'},
 {kind:'comp-plan-after',title:'Location plan of After rental comparables',required:true,group:'IV'},
 {kind:'comp-photos-before',title:'Photos of Before rental comparables',required:true,group:'V'},
 {kind:'comp-photos-after',title:'Photos of After rental comparables',required:true,group:'V'},
 {kind:'rvd-index-before',title:'Private Domestic – Rental Indices by Class (Territory-wide)',required:true,group:''},
 {kind:'rvd-index-after',title:'Private Retail – Rental and Price Indices',required:true,group:''}
];
const USER_FIELDS={
 both:[
  ['valuationFileRef','Valuation file reference','text'],
  ['subjectPremises','Subject premises','text'],
  ['propertyAddress','Property address','text'],
  ['lotDescription','Lot description','text'],
  ['waiverUse','Use under the waiver','text'],
  ['waiverArea','Waiver area (m²)','number'],
  ['feeEffectiveDate','Fee effective date','date'],
  ['delegatedAuthority','Delegated authority','text'],
  ['delegationRef','Delegation reference','text'],
  ['backgroundText','Background','textarea'],
  ['valuationDate','Date of valuation','text'],
  ['valuationMethod','Method of valuation','text'],
  ['basisRef','Basis of valuation reference','text'],
  ['beforeAnalysis','“Before” rental analysis','textarea'],
  ['afterAnalysis','“After” rental analysis','textarea'],
  ['afterRate','“After” unit rate ($/m² p.m.)','number'],
  ['roundingRef','Rounding rule reference','text']
 ],
 percentage:[
  ['feePercent','Percentage of rental value','number'],
  ['priorCasesAnalysis','Recent approved waiver cases','textarea'],
  ['fallbackReason','Reason for using the percentage basis','textarea'],
  ['rentSource','Source of existing rental value','text'],
  ['rentEvidenceText','Rental evidence details','textarea'],
  ['existingRentPm','Existing net monthly rent','number'],
  ['crossCheckText','Cross-checks','textarea'],
  ['rateableValue','Rateable value','number'],
  ['rateableValueDate','Rateable value effective date','date']
 ],
 'before-after':[
  ['existingFeeAnnual','Existing waiver fee (p.a.)','number'],
  ['existingFeeDate','Existing fee effective date','date'],
  ['existingFeeNote','Existing fee remarks','textarea'],
  ['particularsSource','Source of waiver particulars','text'],
  ['leaseRestriction','User restriction under lease','text'],
  ['waiverTerm','Waiver term','text'],
  ['reviewClause','Fee review clause','textarea'],
  ['siteConditions','Site conditions','textarea'],
  ['beforeUse','“Before” use','text'],
  ['afterUse','“After” use','text'],
  ['priorRatesText','Previously adopted rates','textarea'],
  ['priorAfterRate','Previous “After” rate','number'],
  ['priorBeforeRate','Previous “Before” rate','number'],
  ['afterIndexChange','“After” index change (%)','number'],
  ['beforeIndexChange','“Before” index change (%)','number'],
  ['afterArea','“After” area (m²)','number'],
  ['afterAreaBasis','“After” area basis','select'],
  ['beforeArea','“Before” area (m²)','number'],
  ['beforeAreaBasis','“Before” area basis','select'],
  ['beforeRate','“Before” unit rate ($/m² p.m.)','number'],
  ['calcNotes','Calculation notes','textarea']
 ]
};
function roman(n){const map=[['X',10],['IX',9],['V',5],['IV',4],['I',1]];let out='',left=n;for(const [sym,val] of map){while(left>=val){out+=sym;left-=val;}}return out||String(n);}
function money(n){if(n==null||n==='')return '';const v=Number(n);if(!Number.isFinite(v))return '';return v.toLocaleString('en-HK',{minimumFractionDigits:Number.isInteger(v)?0:2,maximumFractionDigits:2});}
function rate(n){if(n==null||n==='')return '';const v=Number(n);if(!Number.isFinite(v))return '';return Math.round(v).toLocaleString('en-HK');}
function dateText(value){if(!value)return '';if(String(value).trim().toLowerCase()==='current')return 'Current';const m=String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!m)return String(value);return Number(m[3])+'.'+Number(m[2])+'.'+m[1];}
function pct(n){const v=Number(n);if(!Number.isFinite(v))return '';return (v>0?'+':'')+v.toFixed(1)+'%';}
function officeCode(dlo){return {Islands:'IS','Kowloon East':'KE','Sha Tin':'ST'}[dlo]||'DLO';}
function defaultPost(user){const roles=(user?.roles||[user?.role]).filter(Boolean);if(roles.includes('Approving Officer'))return 'DLO';if(roles.includes('Review Officer'))return 'SES/SE';if(roles.includes('Case Officer')||roles.includes('Case Handler'))return 'ES/S';if(roles.includes('Case Assistant'))return 'ESG';return user?.post||'';}
function userName(data,id){return data?.users?.find(u=>u.id===id)?.name||'';}
function userPost(data,id){const user=data?.users?.find(u=>u.id===id);return user?.post||defaultPost(user)||'';}
function numberedAppendices(items){
 const rows=(items||[]).map(item=>({...item}));
 let next=1,groupMap={};
 for(const item of rows){
  if(item.group){
   if(!groupMap[item.group]){groupMap[item.group]=roman(next);next+=1;item._letter=0;}
   item._letter=(item._letter||0);
  }
 }
 const letters={};
 next=1;groupMap={};
 for(const item of rows){
  if(item.numberLocked&&item.number){continue;}
  if(item.group){
   if(!groupMap[item.group]){groupMap[item.group]=roman(next++);}
   letters[item.group]=(letters[item.group]||0)+1;
   const siblings=rows.filter(row=>row.group===item.group).length;
   item.number=siblings>1?groupMap[item.group]+'('+String.fromCharCode(96+letters[item.group])+')':groupMap[item.group];
  }else item.number=roman(next++);
 }
 return rows;
}
function defaultAppendices(basis){
 const source=basis==='percentage'?T1_APPENDICES:T2_APPENDICES;
 return numberedAppendices(source.map(item=>({id:'app-'+item.kind,kind:item.kind,title:item.title,required:item.required,group:item.group,number:'',file:null,reuseId:'',pdfCopy:null,details:{}})));
}
function appendixRef(items,kinds){
 const hits=numberedAppendices(items).filter(item=>kinds.includes(item.kind)&& (item.file||item.reuseId||item.combined));
 if(!hits.length)return '';
 const numbers=hits.map(item=>item.number);
 if(numbers.length===1)return numbers[0];
 if(numbers.length===2)return numbers[0]+' and '+numbers[1];
 return numbers.slice(0,-1).join(', ')+' and '+numbers.at(-1);
}
function attached(item){return !!(item?.file?.name||item?.reuseId||item?.combined);}
function missingAppendices(basis,items){
 const rows=items||[];
 if(rows.some(item=>item.kind==='combined'&&attached(item)))return [];
 return rows.filter(item=>item.required&&!attached(item)).map(item=>item.title);
}
function calc(basis,fields){
 const f=fields||{};
 if(basis==='percentage'){
  const rent=Number(f.existingRentPm),percent=Number(f.feePercent||10),area=Number(f.waiverArea),rv=Number(f.rateableValue);
  if(!Number.isFinite(rent)||rent<0||!Number.isFinite(percent))return null;
  const annual=rent*12*(percent/100);
  return finish(annual,{existingRentRate:area>0?rent/area:null,rateableValueRate:area>0&&Number.isFinite(rv)?rv/12/area:null});
 }
 const afterArea=Number(f.afterArea),afterRate=Number(f.afterRate),beforeArea=Number(f.beforeArea),beforeRate=Number(f.beforeRate);
 if(![afterArea,afterRate,beforeArea,beforeRate].every(Number.isFinite))return null;
 const afterValue=afterArea*afterRate,beforeValue=beforeArea*beforeRate,diff=afterValue-beforeValue,annual=diff*12;
 const priorAfter=Number(f.priorAfterRate),priorBefore=Number(f.priorBeforeRate),afterIdx=Number(f.afterIndexChange),beforeIdx=Number(f.beforeIndexChange);
 return finish(annual,{
  afterValuePm:afterValue,beforeValuePm:beforeValue,diffValuePm:diff,
  adjAfterRate:Number.isFinite(priorAfter)&&Number.isFinite(afterIdx)?priorAfter*(1+afterIdx/100):null,
  adjBeforeRate:Number.isFinite(priorBefore)&&Number.isFinite(beforeIdx)?priorBefore*(1+beforeIdx/100):null
 });
}
function finish(annual,extra){
 const quarterly=annual/4,rounded=Math.ceil(quarterly/10-1e-9)*10,feeAnnual=rounded*4;
 return {calcAnnual:annual,calcQuarterly:quarterly,feeQuarterly:rounded,feeAnnual,suggestedCents:Math.round(feeAnnual*100),...extra};
}
function suggestedCents(basis,fields){return calc(basis,fields)?.suggestedCents??null;}
function prefill(record,data,basis,saved){
 const form=record?.application?.lao002||{},office=data?.revamp?.offices?.find(item=>item.id===record?.dlo)||{};
 const area=saved?.waiverArea||saved?.area||form.siteArea||record?.area||'';
 const use=saved?.waiverUse||form.proposedUseOther||form.proposedUse||record?.use||'';
 const start=saved?.feeEffectiveDate||saved?.periodFrom||record?.application?.periodFrom||record?.active?.commencement||'';
 const previous=(record?.feeAssessments||[]).filter(item=>item.status==='superseded'||item.finalAmount!=null).at(-1);
 const existingAnnual=saved?.existingFeeAnnual??(previous?.finalAmount!=null?previous.finalAmount/100:(record?.active?.nextAmount??''));
 const fields={
  valuationFileRef:saved?.valuationFileRef||record?.caseId||'',
  subjectPremises:saved?.subjectPremises||record?.lot||'',
  propertyAddress:saved?.propertyAddress||[form.propertyAddress1,form.propertyAddress2].filter(Boolean).join(', ')||record?.address||'',
  lotDescription:saved?.lotDescription||form.lotNo||record?.lot||'',
  waiverUse:use,
  waiverArea:area,
  waiverType:record?.type==='STW'?'Short Term Waiver':'Temporary Waiver',
  feeEffectiveDate:start,
  delegatedAuthority:saved?.delegatedAuthority||('DLO/'+officeCode(record?.dlo)),
  delegationRef:saved?.delegationRef||(basis==='percentage'?'RAM A2 para. 2.3':'RAM Section A para. 2.3(a)'),
  backgroundText:saved?.backgroundText||'',
  valuationDate:saved?.valuationDate||'Current',
  valuationMethod:saved?.valuationMethod||'Direct Comparison',
  basisRef:saved?.basisRef||'RAM D Part II para. 2.1(a)',
  beforeAnalysis:saved?.beforeAnalysis||'',
  afterAnalysis:saved?.afterAnalysis||'',
  afterRate:saved?.afterRate??'',
  roundingRef:saved?.roundingRef||(basis==='percentage'?'L.I. M-10 para. 14(c)(3)':'L.I. C-2 para. A6'),
  feePercent:saved?.feePercent??10,
  priorCasesAnalysis:saved?.priorCasesAnalysis||'',
  fallbackReason:saved?.fallbackReason||'',
  rentSource:saved?.rentSource||'',
  rentEvidenceText:saved?.rentEvidenceText||'',
  existingRentPm:saved?.existingRentPm??'',
  crossCheckText:saved?.crossCheckText||'',
  rateableValue:saved?.rateableValue??'',
  rateableValueDate:saved?.rateableValueDate||'',
  existingFeeAnnual:existingAnnual===''?'':existingAnnual,
  existingFeeDate:saved?.existingFeeDate||previous?.periodFrom||record?.active?.commencement||'',
  existingFeeNote:saved?.existingFeeNote||'',
  particularsSource:saved?.particularsSource||'',
  leaseRestriction:saved?.leaseRestriction||form.leaseRestriction||record?.lease||'',
  waiverTerm:saved?.waiverTerm||[record?.active?.commencement,record?.active?.expiry].filter(Boolean).join(' to ')||'',
  reviewClause:saved?.reviewClause||'',
  siteConditions:saved?.siteConditions||record?.reevaluation?.inspection?.note||'',
  beforeUse:saved?.beforeUse||form.leaseRestriction||record?.lease||'',
  afterUse:saved?.afterUse||use,
  priorRatesText:saved?.priorRatesText||'',
  priorAfterRate:saved?.priorAfterRate??previous?.afterRate??previous?.concludedRate??'',
  priorBeforeRate:saved?.priorBeforeRate??previous?.beforeRate??'',
  afterIndexChange:saved?.afterIndexChange??'',
  beforeIndexChange:saved?.beforeIndexChange??'',
  afterArea:saved?.afterArea??area,
  afterAreaBasis:saved?.afterAreaBasis||'IFA',
  beforeArea:saved?.beforeArea??area,
  beforeAreaBasis:saved?.beforeAreaBasis||'SA',
  beforeRate:saved?.beforeRate??'',
  calcNotes:saved?.calcNotes||'',
  checkerId:saved?.checkerId||record?.responsibility?.assistants?.[0]||'',
  untilNextReview:!!saved?.untilNextReview
 };
 return fields;
}
function requiredKeys(basis){
 const keys=['valuationFileRef','subjectPremises','propertyAddress','lotDescription','waiverUse','waiverArea','feeEffectiveDate','delegatedAuthority','delegationRef','backgroundText','valuationDate','valuationMethod','basisRef','beforeAnalysis','afterAnalysis','afterRate','roundingRef'];
 if(basis==='percentage')keys.push('feePercent','priorCasesAnalysis','fallbackReason','rentSource','rentEvidenceText','existingRentPm','rateableValue','rateableValueDate');
 else keys.push('existingFeeAnnual','existingFeeDate','leaseRestriction','waiverTerm','reviewClause','siteConditions','beforeUse','afterUse','priorRatesText','priorAfterRate','priorBeforeRate','afterIndexChange','beforeIndexChange','afterArea','afterAreaBasis','beforeArea','beforeAreaBasis','beforeRate');
 return keys;
}
function missingFields(basis,fields){
 return requiredKeys(basis).filter(key=>String(fields?.[key]??'').trim()==='').map(key=>{
  const all=[...USER_FIELDS.both,...(USER_FIELDS[basis]||[])];
  return all.find(item=>item[0]===key)?.[1]||key;
 });
}
function values(record,data,fee,fields,appendices){
 const basis=fee?.noteBasis||fields?.noteBasis,calcResult=calc(basis,fields)||{};
 const final=fee?.finalAmount!=null?fee.finalAmount/100:null;
 const feeAnnual=final!=null?final:(calcResult.feeAnnual??'');
 const feeQuarterly=final!=null?final/4:(calcResult.feeQuarterly??'');
 const existing=Number(fields.existingFeeAnnual);
 const change=Number.isFinite(existing)&&existing!==0&&feeAnnual!==''?((Number(feeAnnual)-existing)/existing*100):null;
 const numbered=numberedAppendices(appendices||[]);
 const reviewerId=record?.responsibility?.reviewers?.[0]||record?.responsibility?.approver||'';
 const preparerId=fee?.by||'';
 const checkerId=fields.checkerId||fee?.checkerId||'';
 const waiverNo=record?.active?.waiverNumber||String(record?.caseId||'').replace(/^.*\s/,'')||record?.caseId||'';
 const office=data?.revamp?.offices?.find(item=>item.id===record?.dlo)||{};
 const map={
  case_id:record?.caseId||'',
  waiver_no:waiverNo,
  lot_description:fields.lotDescription||'',
  dlo_name:office.nameEng||office.name||record?.dlo||'',
  valuation_file_ref:fields.valuationFileRef||record?.caseId||'',
  waiver_type:fields.waiverType||(record?.type==='STW'?'Short Term Waiver':'Temporary Waiver'),
  waiver_use:fields.waiverUse||'',
  subject_premises:fields.subjectPremises||'',
  property_address:fields.propertyAddress||'',
  waiver_area:fields.waiverArea||'',
  fee_annual:money(feeAnnual),
  fee_quarterly:money(feeQuarterly),
  fee_effective_date:dateText(fields.feeEffectiveDate),
  delegated_authority:fields.delegatedAuthority||'',
  delegation_ref:fields.delegationRef||'',
  background_text:fields.backgroundText||'',
  valuation_date:dateText(fields.valuationDate)||fields.valuationDate||'',
  valuation_method:fields.valuationMethod||'',
  basis_ref:fields.basisRef||'',
  before_analysis:fields.beforeAnalysis||'',
  after_analysis:fields.afterAnalysis||'',
  calc_annual:money(calcResult.calcAnnual),
  rounding_ref:fields.roundingRef||'',
  app_plan:appendixRef(numbered,['plan'])||'I',
  app_before_comps:appendixRef(numbered,['before-comps'])||'',
  app_after_comps:appendixRef(numbered,['after-comps'])||'',
  app_comp_plan:appendixRef(numbered,['comp-plan','comp-plan-before','comp-plan-after'])||'',
  app_rvd_index:appendixRef(numbered,['rvd-index','rvd-index-before','rvd-index-after'])||'',
  appendix_list:numbered.map(item=>item.number+'  '+item.title).join('\n'),
  preparer_name:userName(data,preparerId),
  preparer_post:userPost(data,preparerId),
  reviewer_name:userName(data,reviewerId),
  reviewer_post:userPost(data,reviewerId),
  checker_name:userName(data,checkerId),
  checker_post:userPost(data,checkerId),
  fee_percent:fields.feePercent??'',
  after_rate:rate(fields.afterRate),
  prior_cases_analysis:fields.priorCasesAnalysis||'',
  app_prior_cases:appendixRef(numbered,['prior-cases'])||'',
  fallback_reason:fields.fallbackReason||'',
  rent_source:fields.rentSource||'',
  app_rent_evidence:appendixRef(numbered,['rent-evidence'])||'',
  rent_evidence_text:fields.rentEvidenceText||'',
  existing_rent_pm:money(fields.existingRentPm),
  existing_rent_rate:rate(calcResult.existingRentRate),
  cross_check_text:fields.crossCheckText||'No further cross-check is recorded.',
  rateable_value:money(fields.rateableValue),
  rateable_value_date:dateText(fields.rateableValueDate),
  rateable_value_rate:rate(calcResult.rateableValueRate),
  app_rvd_record:appendixRef(numbered,['rvd-record'])||'',
  calc_quarterly:money(calcResult.calcQuarterly),
  existing_fee_annual:money(fields.existingFeeAnnual),
  existing_fee_date:dateText(fields.existingFeeDate),
  fee_change_pct:change==null?'':((change>0?'+':'')+change.toFixed(1)+'%'),
  existing_fee_note:fields.existingFeeNote||'',
  particulars_source:fields.particularsSource||'',
  lease_restriction:fields.leaseRestriction||'',
  waiver_term:fields.waiverTerm||'',
  review_clause:fields.reviewClause||'',
  site_conditions:fields.siteConditions||'',
  before_use:fields.beforeUse||'',
  after_use:fields.afterUse||'',
  prior_rates_text:fields.priorRatesText||'',
  prior_after_rate:rate(fields.priorAfterRate),
  prior_before_rate:rate(fields.priorBeforeRate),
  after_index_change:pct(fields.afterIndexChange),
  before_index_change:pct(fields.beforeIndexChange),
  adj_after_rate:rate(calcResult.adjAfterRate),
  adj_before_rate:rate(calcResult.adjBeforeRate),
  after_area:fields.afterArea||'',
  after_area_basis:fields.afterAreaBasis||'',
  after_value_pm:money(calcResult.afterValuePm),
  before_area:fields.beforeArea||'',
  before_area_basis:fields.beforeAreaBasis||'',
  before_rate:rate(fields.beforeRate),
  before_value_pm:money(calcResult.beforeValuePm),
  diff_value_pm:money(calcResult.diffValuePm),
  calc_notes:basis==='percentage'?'':(fields.calcNotes||'No further calculation note is recorded.')
 };
 if(final!=null&&fee?.finalReason)map.calc_notes=[map.calc_notes,'The recommended fee uses the recorded final valuation. '+fee.finalReason].filter(Boolean).join('\n');
 return {template:BASES[basis]?.template||'T2',values:map,appendices:numbered.map(item=>({number:item.number,title:item.title})),calc:calcResult};
}
function readyMessage(record,fee){
 if(!fee?.noteBasis)return '';
 const fields=fee.noteFields||{};
 const missing=missingFields(fee.noteBasis,fields);
 if(missing.length)return 'Complete the valuation note fields: '+missing.slice(0,4).join(', ')+(missing.length>4?'…':'')+'.';
 const apps=missingAppendices(fee.noteBasis,fee.appendices);
 if(apps.length)return 'Attach the required valuation appendices: '+apps.slice(0,3).join(', ')+(apps.length>3?'…':'')+'.';
 if(!fields.checkerId&&!fee.checkerId)return 'Select the checker for the valuation note.';
 const note=(record?.valuationNotes||[]).filter(item=>item.assessmentId===fee.id).at(-1);
 if(!note?.mergeId)return 'Generate the Valuation Note from the selected template.';
 return '';
}
function sectionCount(basis,fields,section){
 const keys=section==='common'?USER_FIELDS.both.map(item=>item[0]):(USER_FIELDS[basis]||[]).map(item=>item[0]);
 const required=keys.filter(key=>!['crossCheckText','existingFeeNote','particularsSource','calcNotes'].includes(key));
 const done=required.filter(key=>String(fields?.[key]??'').trim()!=='').length;
 return done+' / '+required.length;
}
root.WpsValuationNote={BASES,AREA_BASES,USER_FIELDS,OPTIONAL,defaultAppendices,numberedAppendices,missingAppendices,calc,suggestedCents,prefill,missingFields,values,readyMessage,sectionCount,defaultPost,dateText,money};
})(typeof window==='undefined'?globalThis:window);
