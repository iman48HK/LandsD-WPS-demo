const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./DefaultMaterial.glsl-Jv_RR-qf.js","./VertexColor.glsl-im8q6mVW.js","./index-DSy7FOMn.js","./rolldown-runtime-P3Pd_6ND.js","./index-BjYTmoni.css","./projectPointToVector-D-ZidRC1.js","./computeTranslationToOriginAndRotation-vCsvaaV5.js","./BufferView-CvfnIaN8.js","./Indices-nI2vjHb7.js","./plane-Bz25SBxF.js","./vectorStacks-JRDGxJmg.js","./quatf64-BZYigH99.js","./mathUtils-DduMQr3G.js","./ray-DtXgtLUS.js","./lineSegment-BZhpl6X9.js","./projectVectorToVector-2_cMUyq0.js","./dehydratedPoint-B3iX4ubX.js","./orientedBoundingBox-IWC4X7Zy.js","./quat-CXJ0bt0_.js","./getEmissions.glsl-4X_cX-zu.js","./NoParameters-ZDc3QXO4.js","./sphere-B5o2-PZ_.js","./InterleavedLayout-DpPsnim8.js","./types-Ct5BpG05.js","./AlphaCutoff-B0PMZqbH.js","./HUDIntersectorResult-vdbeTNsv.js","./RenderingContext-DFR_KkNC.js","./ProgramCache-OLbUv5sE.js","./VertexArrayObject-DPuRvdzI.js","./VertexBuffer-DYu7ne5V.js","./frustumPlanes-hKhl1Zwa.js","./GLTextureMaterial-GbZeWz89.js","./doublePrecisionUtils-BwRV2RrS.js","./RealisticTree.glsl-XZFz1Ltm.js"])))=>i.map(i=>d[i]);
import{$C as l,AE as e,Bv as tt,Dy as nt,EE as i,Ey as a,FE as o,Gg as s,Hv as c,IO as t,Id as u,Iy as d,Jy as b,Mv as ee,NE as p,Nd as C,Nv as te,Oy as ne,QC as re,Qy as h,Ry as x,VP as ie,Wy as ae,XD as oe,YC as _,ZC as v,Zy as se,by as ce,dO as le,dw as ue,eb as de,jo as et,nO as n,rO as r,sw as rt,uj as it,vy as at,zP as ot}from"./index-DSy7FOMn.js";import{S as st,a as y,c as ct,d as lt,f,g,i as S,j as ut,m,o as w,p as T,s as E}from"./getEmissions.glsl-4X_cX-zu.js";import{T as dt,_ as ci,a as tn,c as aa,h as rn,i as an,l as on,m as ua,o as cn,p as na,r as to,s as si,t as er,u as tr,w as nr,y as rr}from"./GLTextureMaterial-GbZeWz89.js";import{B as ir,Bt as ar,Ct as D,Ft as or,G as sr,Jt as O,Lt as cr,Mt as k,Q as lr,Rt as ur,Sn as dr,St as ei,X as ti,Yt as ni,Z as ri,_t as A,a as ii,bn as ai,c as oi,dn,dt as j,en,et as M,gt as li,h as ui,ht as di,i as ea,jt as ta,ln,m as ra,mt as ia,n as N,nn,o as oa,pn as sa,r as ca,s as la,sn,t as da,u as eo,un,vt as no,wt as R,zt as ro}from"./VertexColor.glsl-im8q6mVW.js";import{a as io,t as ao}from"./AlphaCutoff-B0PMZqbH.js";import{t as oo}from"./DefaultBufferWriter-QGYeWMlx.js";import{i as F,n as I,s as L}from"./InterleavedLayout-DpPsnim8.js";import{E as so,P,a as co}from"./BufferView-CvfnIaN8.js";import{t as lo}from"./VertexBuffer-DYu7ne5V.js";import{r as uo}from"./mathUtils-DduMQr3G.js";import{n as es}from"./pbrUtils-_STQjdHo.js";import{a as ts,n as ns,r as rs}from"./doublePrecisionUtils-BwRV2RrS.js";import"./NoParameters-ZDc3QXO4.js";import{a as is,o as as,r as os}from"./RenderingContext-DFR_KkNC.js";function z(e,t){switch(e.fragment.code.add(T`vec3 screenDerivativeNormal(vec3 positionView) {
return normalize(cross(dFdx(positionView), dFdy(positionView)));
}`),t.normalType){case 1:e.attributes.add(`normalCompressed`,`vec2`),e.vertex.code.add(T`vec3 decompressNormal(vec2 normal) {
float z = 1.0 - abs(normal.x) - abs(normal.y);
return vec3(normal + sign(normal) * min(z, 0.0), z);
}
vec3 normalModel() {
return decompressNormal(normalCompressed);
}`);break;case 0:e.attributes.add(`normal`,`vec3`),e.vertex.code.add(T`vec3 normalModel() {
return normal;
}`);break;default:t.normalType;case 2:case 3:}}function ss(e,t){let{vertex:n,varyings:r}=e;switch(t.normalType){case 0:case 1:e.include(z,t),r.add(`vNormalWorld`,`vec3`),r.add(`vNormalView`,`vec3`),n.uniforms.add(new j(`transformNormalViewFromGlobal`,e=>e.transformNormalViewFromGlobal)),n.code.add(T`void forwardNormal() {
vNormalWorld = normalModel();
vNormalView = transformNormalViewFromGlobal * vNormalWorld;
}`);break;case 2:e.vertex.code.add(T`void forwardNormal() {}`);break;default:t.normalType;case 3:}}var cs=class extends ea{constructor(){super(...arguments),this.transformNormalViewFromGlobal=_()}},ls=class extends ca{constructor(){super(...arguments),this.toMapSpace=C()}},us=class{constructor(e,t,n){this.elementSize=t.stride,this._buffer=new lo(e,L(t,1)),this.resize(n)}destroy(){this._buffer.dispose()}get capacity(){return this._capacity}get array(){return this._array}get buffer(){return this._buffer}get usedMemory(){return this._array.byteLength+this._buffer.usedMemory}copyRange(e,t,n,r=0){let i=new Uint8Array(this.array,e*this.elementSize,(t-e)*this.elementSize);new Uint8Array(n.array,r*this.elementSize).set(i)}transferAll(){this._buffer.setData(this._array)}transferRange(e,t){let n=e*this.elementSize,r=t*this.elementSize;this._buffer.setSubData(new Uint8Array(this._array),n,n,r)}resize(e){let t=e*this.elementSize,n=new ArrayBuffer(t);this._array&&(e>=this._capacity?new Uint8Array(n).set(new Uint8Array(this._array)):new Uint8Array(n).set(new Uint8Array(this._array).subarray(0,e*this.elementSize))),this._array=n,this._buffer.setSize(t),this._capacity=e}},ds=class{constructor(e){this.localTransform=e.localTransform,this.globalTransform=e.globalTransform,this.modelOrigin=e.modelOrigin,this.model=e.instanceModel,this.modelNormal=e.instanceModelNormal,this.modelScaleFactors=e.modelScaleFactors,this.boundingSphere=e.boundingSphere,this.featureAttribute=e.getField(`instanceFeatureAttribute`,so),this.color=e.getField(`instanceColor`,P),this.olidColor=e.getField(`instanceOlidColor`,P),this.state=e.getField(`state`,co),this.lodLevel=e.getField(`lodLevel`,co)}},B=class extends le{constructor(e,t){super(e),this.events=new oe,this._capacity=0,this._size=0,this._next=0,this._highlightOptionsMap=new Map,this._highlightOptionsMapPrev=new Map,this._layout=function(e){return tc(ec.clone(),e).u8(`state`).u8(`lodLevel`)}(t),this._capacity=64,this._buffer=this._layout.createBuffer(this._capacity),this._view=new ds(this._buffer)}get capacity(){return this._capacity}get size(){return this._size}get view(){return this._view}addInstance(){this._size+1>this._capacity&&this._grow();let e=this._findSlot();return this._view.state.set(e,1),this._size++,this.events.emit(`instances-changed`),e}removeInstance(e){let t=this._view.state;F(e>=0&&e<this._capacity&&!!(t.get(e)&1),`invalid instance handle`),this._getStateFlag(e,18)?this._setStateFlags(e,32):this.freeInstance(e),this.events.emit(`instances-changed`)}freeInstance(e){let t=this._view.state;F(e>=0&&e<this._capacity&&!!(t.get(e)&1),`invalid instance handle`),t.set(e,0),this._size--}setLocalTransform(e,t,n=!0){this._view.localTransform.setMat(e,t),n&&this.updateModelTransform(e)}getLocalTransform(e,t){this._view.localTransform.getMat(e,t)}setGlobalTransform(e,t,n=!0){this._view.globalTransform.setMat(e,t),n&&this.updateModelTransform(e)}getGlobalTransform(e,t){this._view.globalTransform.getMat(e,t)}updateModelTransform(e){let t=this._view,n=V,r=H;t.localTransform.getMat(e,nc),t.globalTransform.getMat(e,U);let i=s(U,U,nc);x(n,i[12],i[13],i[14]),t.modelOrigin.setVec(e,n),ue(r,i),t.model.setMat(e,r);let a=uo(V,i);a.sort(),t.modelScaleFactors.set(e,0,a[1]),t.modelScaleFactors.set(e,1,a[2]),rt(r,r),re(r,r),t.modelNormal.setMat(e,r),this._setStateFlags(e,64),this.events.emit(`instance-transform-changed`,{index:e})}getModelTransform(e,t){let n=this._view;n.model.getMat(e,H),n.modelOrigin.getVec(e,V),t[0]=H[0],t[1]=H[1],t[2]=H[2],t[3]=0,t[4]=H[3],t[5]=H[4],t[6]=H[5],t[7]=0,t[8]=H[6],t[9]=H[7],t[10]=H[8],t[11]=0,t[12]=V[0],t[13]=V[1],t[14]=V[2],t[15]=1}applyShaderTransformation(e,t){this.shaderTransformation!=null&&this.shaderTransformation.applyTransform(this,e,t)}getCombinedModelTransform(e,t){return this.getModelTransform(e,t),this.shaderTransformation!=null&&this.shaderTransformation.applyTransform(this,e,t),t}getCombinedLocalTransform(e,t){this._view.localTransform.getMat(e,t),this.shaderTransformation!=null&&this.shaderTransformation.applyTransform(this,e,t)}getCombinedMaxScaleFactor(e){let t=this._view.modelScaleFactors.get(e,1);return this.shaderTransformation!=null&&(this.shaderTransformation.scaleFactor(V,this,e),t*=Math.max(V[0],V[1],V[2])),t}getCombinedMedianScaleFactor(e){let t=this._view.modelScaleFactors.get(e,0);return this.shaderTransformation!=null&&(this.shaderTransformation.scaleFactor(V,this,e),t*=function(e,t,n){return Math.max(Math.min(e,t),Math.min(Math.max(e,t),n))}(V[0],V[1],V[2])),t}getModel(e,t){this._view.model.getMat(e,t)}setFeatureAttribute(e,t){this._view.featureAttribute?.setVec(e,t)}getFeatureAttribute(e,t){this._view.featureAttribute?.getVec(e,t)}setColor(e,t){this._view.color?.setVec(e,t)}setObjectAndLayerIdColor(e,t){this._view.olidColor?.setVec(e,t)}setVisible(e,t){t!==this.getVisible(e)&&(this._setStateFlag(e,4,t),this.events.emit(`instance-visibility-changed`,{index:e}))}getVisible(e){return this._getStateFlag(e,4)}setHighlight(e,t){let{_highlightOptionsMap:n}=this,r=n.get(e);t?t!==r&&(n.set(e,t),this._setStateFlag(e,8,!0),this.events.emit(`instance-highlight-changed`)):r&&(n.delete(e),this._setStateFlag(e,8,!1),this.events.emit(`instance-highlight-changed`))}get highlightOptionsMap(){return this._highlightOptionsMap}getHighlightStateFlag(e){return this._getStateFlag(e,8)}geHighlightOptionsPrev(e){let t=this._highlightOptionsMapPrev.get(e)??null;return this._highlightOptionsMapPrev.delete(e),t}getHighlightName(e){let t=this.highlightOptionsMap.get(e)??null;return t?this._highlightOptionsMapPrev.set(e,t):this._highlightOptionsMapPrev.delete(e),t}getState(e){return this._view.state.get(e)}getLodLevel(e){return this._view.lodLevel.get(e)}countFlags(e){let t=0;for(let n=0;n<this._capacity;++n)this.getState(n)&e&&++t;return t}_setStateFlags(e,t){let n=this._view.state;t=n.get(e)|t,n.set(e,t)}_clearStateFlags(e,t){let n=this._view.state;t=n.get(e)&~t,n.set(e,t)}_setStateFlag(e,t,n){n?this._setStateFlags(e,t):this._clearStateFlags(e,t)}_getStateFlag(e,t){return!!(this._view.state.get(e)&t)}_grow(){this._capacity=Math.max(64,Math.floor(this._capacity*ot)),this._buffer=this._layout.createBuffer(this._capacity).copyFrom(this._buffer),this._view=new ds(this._buffer)}_findSlot(){let e=this._view.state,t=this._next;for(;e.get(t)&1;)t=t+1===this._capacity?0:t+1;return this._next=t+1===this._capacity?0:t+1,t}};t([n({constructOnly:!0})],B.prototype,`shaderTransformation`,void 0),t([n()],B.prototype,`_size`,void 0),t([n({readOnly:!0})],B.prototype,`size`,null),B=t([r(`esri.views.3d.webgl-engine.lib.lodRendering.InstanceData`)],B);var ec=I().mat4f64(`localTransform`).mat4f64(`globalTransform`).vec4f64(`boundingSphere`).vec3f64(`modelOrigin`).mat3f(`instanceModel`).mat3f(`instanceModelNormal`).vec2f(`modelScaleFactors`);function tc(e,t){return t.instancedFeatureAttribute&&e.vec4f(`instanceFeatureAttribute`),t.instancedColor&&e.vec4u8(`instanceColor`),ar()&&e.vec4u8(`instanceOlidColor`),e}var V=i(),H=_(),nc=at(),U=at(),rc=class{constructor(e){this.model=e.instanceModel,this.modelNormal=e.instanceModelNormal,this.modelOriginHi=e.instanceModelOriginHi,this.modelOriginLo=e.instanceModelOriginLo,this.featureAttribute=e.getField(`instanceFeatureAttribute`,so),this.color=e.getField(`instanceColor`,P),this.olidColor=e.getField(`instanceOlidColor`,P)}},ic=class{constructor(e,t){this._rctx=e,this._layout=t,this._headIndex=0,this._tailIndex=0,this._firstIndex=null,this._captureFirstIndex=!0,this._updating=!1,this._prevHeadIndex=0,this._resized=!1,this._capacity=1}destroy(){this._buffer&&this._buffer.destroy()}get buffer(){return this._buffer.buffer}get view(){return this._view}get capacity(){return this._capacity}get size(){let e=this._headIndex,t=this._tailIndex;return e>=t?e-t:e+this._capacity-t}get isEmpty(){return this._headIndex===this._tailIndex}get isFull(){return this._tailIndex===(this._headIndex+1)%this._capacity}get headIndex(){return this._headIndex}get tailIndex(){return this._tailIndex}get firstIndex(){return this._firstIndex}get usedMemory(){return this._buffer?.usedMemory??0}reset(){this._headIndex=0,this._tailIndex=0,this._firstIndex=null}startUpdateCycle(){this._captureFirstIndex=!0}beginUpdate(){F(!this._updating,`already updating`),this._updating=!0,this._prevHeadIndex=this._headIndex}endUpdate(){F(this._updating,`not updating`),this.size<.5*this.capacity&&this._shrink(),this._resized?(this._buffer.transferAll(),this._resized=!1):this._transferRange(this._prevHeadIndex,this._headIndex),this._updating=!1}allocateHead(){F(this._updating,`not updating`),this.isFull&&this._grow();let e=this.headIndex;return this._captureFirstIndex&&=(this._firstIndex=e,!1),this._incrementHead(),F(this._headIndex!==this._tailIndex,`invalid pointers`),e}freeTail(){F(this._updating,`not updating`),F(this.size>0,`invalid size`);let e=this._tailIndex===this._firstIndex;this._incrementTail(),e&&(this._firstIndex=this._tailIndex)}_grow(){let e=Math.max(64,Math.floor(this._capacity*ot));this._resize(e)}_shrink(){let e=Math.max(64,Math.floor(this._capacity*ie));this._resize(e)}_resize(e){if(F(this._updating,`not updating`),e===this._capacity)return;let t=new us(this._rctx,this._layout,e);if(this._buffer){this._firstIndex&&=(this._firstIndex+this._capacity-this._tailIndex)%this._capacity;let e=this.size,n=this._compactInstances(t);F(n===e,`invalid compaction`),this._buffer.destroy(),this._tailIndex=0,this._headIndex=n,this._prevHeadIndex=0}this._resized=!0,this._capacity=e,this._buffer=t,this._view=new rc(this._layout.createView(this._buffer.array))}_compactInstances(e){let t=this._headIndex,n=this._tailIndex;return n<t?(this._buffer.copyRange(n,t,e),t-n):n>t?(this._buffer.copyRange(n,this._capacity,e),t>0&&this._buffer.copyRange(0,t,e,this._capacity-n),t+(this._capacity-n)):0}_incrementHead(e=1){this._headIndex=(this._headIndex+e)%this._capacity}_incrementTail(e=1){this._tailIndex=(this._tailIndex+e)%this._capacity}_transferRange(e,t){e<t?this._buffer.transferRange(e,t):e>t&&(t>0&&this._buffer.transferRange(0,t),this._buffer.transferRange(e,this._capacity))}},ac=I().vec3f(`instanceModelOriginHi`).vec3f(`instanceModelOriginLo`).mat3f(`instanceModel`).mat3f(`instanceModelNormal`);function oc(e){return tc(ac.clone(),e)}function W(e){e.vertex.code.add(T`vec4 offsetBackfacingClipPosition(vec4 posClip, vec3 posWorld, vec3 normalWorld, vec3 camPosWorld) {
vec3 camToVert = posWorld - camPosWorld;
bool isBackface = dot(camToVert, normalWorld) > 0.0;
if (isBackface) {
posClip.z += 0.0000003 * posClip.w;
}
return posClip;
}`)}var sc=_();function cc(e,t){let{hasModelTransformation:n,instancedDoublePrecision:r,instanced:i,output:a,hasVertexTangents:o}=t;n&&e.vertex.uniforms.add(new dt(`model`,e=>e.modelTransformation??ce),new j(`normalLocalOriginFromModel`,e=>(l(sc,e.modelTransformation??ce),sc))),i&&r&&(e.attributes.add(`instanceModelOriginHi`,`vec3`),e.attributes.add(`instanceModelOriginLo`,`vec3`),e.attributes.add(`instanceModel`,`mat3`),e.attributes.add(`instanceModelNormal`,`mat3`));let s=e.vertex;r&&(s.include(ii),s.uniforms.add(new un(`viewOriginHi`,e=>ns(x(G,e.camera.viewInverseTransposeMatrix[3],e.camera.viewInverseTransposeMatrix[7],e.camera.viewInverseTransposeMatrix[11]),G)),new un(`viewOriginLo`,e=>rs(x(G,e.camera.viewInverseTransposeMatrix[3],e.camera.viewInverseTransposeMatrix[7],e.camera.viewInverseTransposeMatrix[11]),G)))),s.code.add(T`
    vec3 getVertexInLocalOriginSpace() {
      return ${n?r?`(model * vec4(instanceModel * localPosition().xyz, 1.0)).xyz`:`(model * localPosition()).xyz`:r?`instanceModel * localPosition().xyz`:`localPosition().xyz`};
    }

    vec3 subtractOrigin(vec3 _pos) {
      ${r?T`
          // Issue: (should be resolved now with invariant position) https://devtopia.esri.com/WebGIS/arcgis-js-api/issues/56280
          vec3 originDelta = dpAdd(viewOriginHi, viewOriginLo, -instanceModelOriginHi, -instanceModelOriginLo);
          return _pos - originDelta;`:`return vpos;`}
    }

    vec3 dpNormal(vec4 _normal) {
      return normalize(${n?r?`normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz)`:`normalLocalOriginFromModel * _normal.xyz`:r?`instanceModelNormal * _normal.xyz`:`_normal.xyz`});
    }
  `),a===4&&s.uniforms.add(ai).code.add(T`
    vec3 dpNormalView(vec4 _normal) {
      return normalize((viewNormal * ${n?r?`vec4(normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz), 1.0)`:`vec4(normalLocalOriginFromModel * _normal.xyz, 1.0)`:r?`vec4(instanceModelNormal * _normal.xyz, 1.0)`:`_normal`}).xyz);
    }
    `),o&&s.code.add(T`
    vec4 dpTransformVertexTangent(vec4 _tangent) {
      ${n?r?`return vec4(normalLocalOriginFromModel * (instanceModelNormal * _tangent.xyz), _tangent.w);`:`return vec4(normalLocalOriginFromModel * _tangent.xyz, _tangent.w);`:r?`return vec4(instanceModelNormal * _tangent.xyz, _tangent.w);`:`return _tangent;`}
    }`)}var G=i();function lc(e,t){t.instancedColor?(e.attributes.add(`instanceColor`,`vec4`),e.vertex.include(A),e.vertex.include(di),e.vertex.include(li),e.vertex.code.add(T`
      MaskedColor applyInstanceColor(MaskedColor color) {
        return multiplyMaskedColors( color, createMaskedFromUInt8NaNColor(${`instanceColor`}));
      }
    `)):e.vertex.code.add(T`MaskedColor applyInstanceColor(MaskedColor color) {
return color;
}`)}function uc(e,t){e.varyings.add(`colorMixMode`,`float`),e.varyings.add(`opacityMixMode`,`float`),e.vertex.uniforms.add(new lr(`symbolColorMixMode`,e=>O[e.colorMixMode])),t.hasSymbolColors?(e.vertex.include(A),e.vertex.include(di),e.vertex.include(li),e.attributes.add(`symbolColor`,`vec4`),e.vertex.code.add(T`
    MaskedColor applySymbolColor(MaskedColor color) {
      return multiplyMaskedColors(color, createMaskedFromUInt8NaNColor(${`symbolColor`}));
    }
  `)):e.vertex.code.add(T`MaskedColor applySymbolColor(MaskedColor color) {
return color;
}`),e.vertex.code.add(T`
    void forwardColorMixMode(bvec4 mask) {
      colorMixMode = float(mask.r ? ${T.int(O.ignore)} : symbolColorMixMode) + 0.5;
      opacityMixMode = float(mask.a ? ${T.int(O.ignore)} : symbolColorMixMode) + 0.5;
    }
  `)}function K(e,t){let{vertex:n,fragment:r,varyings:i}=e;e.include(lc,t),e.include(uc,t),e.include(da,t),n.include(A),n.include(ia),n.include(ri),n.uniforms.add(new ln(`externalColor`,e=>e.externalColor,{supportsNaN:!0})),i.add(`vExternalColor`,`vec4`),n.code.add(T`
    void forwardDefaultMaterialExternalColor() {
      forwardVertexColor();

      MaskedColor maskedColor =
        applySymbolColor(applyVVColor(applyInstanceColor(createMaskedFromNaNColor(externalColor))));

      vExternalColor = maskedColor.color;
      forwardColorMixMode(maskedColor.mask);
    }

    bool shouldCullByOpacity() {
      return int(opacityMixMode) != ${T.int(O.ignore)} && vExternalColor.a < alphaCutoff;
    }
  `),r.include(an),r.uniforms.add(new w(`opacity`,e=>e.opacity),new w(`layerOpacity`,e=>e.layerOpacity)),r.code.add(T`
    float getDefaultMaterialOpacity(float textureOpacity) {
      return layerOpacity * mixExternalOpacity(
        ${m(t.hasVertexColors,`vColor.a * `)} opacity,
        textureOpacity,
        vExternalColor.a,
        int(opacityMixMode)
      );
    }
  `)}function dc(e,t){switch(t.output){case 5:case 6:case 7:case 8:e.fragment.code.add(T`void outputDepth(float _linearDepth){
const float slope_scale = 2.0;
const float bias = 20.0 * .000015259;
float m = max(abs(dFdx(_linearDepth)), abs(dFdy(_linearDepth)));
gl_FragDepth = _linearDepth + slope_scale * m + bias;
}`)}}function q(e,t){{let n=new w(`textureAlphaCutoff`,e=>e.textureAlphaCutoff),r=e.fragment;switch(r.code.add(`void discardOrAdjustAlpha(inout vec4 color) {`),t.alphaDiscardMode){case 1:r.code.add(`color.a = 1.0;`);break;case 0:t.output!==0&&(r.include(ri),r.code.add(`if (color.a < alphaCutoff) discard;`));break;case 3:t.output!==0&&r.uniforms.add(n).code.add(`if (color.a < textureAlphaCutoff) discard;`);break;case 2:r.uniforms.add(n).code.add(`
        if (color.a < textureAlphaCutoff) discard;
        color.a = 1.0;
      `);break;case 4:break;default:t.alphaDiscardMode}r.code.add(`}`)}}function el(e,t){let{vertex:n,fragment:r,varyings:i}=e,{hasColorTexture:a,alphaDiscardMode:o}=t,s=a&&o!==1,{output:c,normalType:l,hasColorTextureTransform:u}=t;switch(c){case 3:R(n,t),e.include(N),r.include(k,t),e.include(f,t),s&&r.uniforms.add(new S(`tex`,e=>e.texture)),n.main.add(T`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPosition(proj, view, vpos);
forwardTextureCoordinates();`),e.include(q,t),r.main.add(T`
        discardBySlice(vpos);
        ${m(s,T`vec4 texColor = texture(tex, ${u?`colorUV`:`vuv0`});
                discardOrAdjustAlpha(texColor);`)}`);break;case 5:case 6:case 7:case 8:case 11:R(n,t),e.include(N),e.include(f,t),e.include(M,t),e.include(dc,t),r.include(k,t),e.include(ta,t),i.add(`depth`,`float`,{invariant:!0}),s&&r.uniforms.add(new S(`tex`,e=>e.texture)),n.uniforms.add(sa).main.add(T`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPositionWithDepth(proj, view, vpos, nearFar, depth);
forwardTextureCoordinates();
forwardObjectAndLayerIdColor();`),e.include(q,t),r.main.add(T`
        discardBySlice(vpos);
        ${m(s,T`vec4 texColor = texture(tex, ${u?`colorUV`:`vuv0`});
               discardOrAdjustAlpha(texColor);`)}
        ${c===11?T`outputObjectAndLayerIdColor();`:T`outputDepth(depth);`}`);break;case 4:{R(n,t),e.include(N),e.include(z,t),e.include(ss,t),e.include(f,t),e.include(M,t),e.include(K,t),s&&r.uniforms.add(new S(`tex`,e=>e.texture)),l===2&&i.add(`vPositionView`,`vec3`,{invariant:!0});let a=l===0||l===1;n.main.add(T`
        forwardDefaultMaterialExternalColor();

        if (shouldCullByOpacity()) {
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vpos = getVertexInLocalOriginSpace();
        ${a?T`vNormalWorld = dpNormalView(vvLocalNormal(normalModel()));`:T`vPositionView = (view * vec4(vpos, 1.0)).xyz;`}
        vpos = subtractOrigin(vpos);
        vpos = addVerticalOffset(vpos, localOrigin);
        gl_Position = transformPosition(proj, view, vpos);
        forwardTextureCoordinates();`),r.include(k,t),e.include(q,t),r.main.add(T`
        discardBySlice(vpos);
        ${m(s,T`vec4 texColor = texture(tex, ${u?`colorUV`:`vuv0`});
               discardOrAdjustAlpha(texColor);`,T`vec4 texColor = vec4(1.0);`)}
        float opacity = getDefaultMaterialOpacity(texColor.a);

        ${l===2?T`vec3 normal = screenDerivativeNormal(vPositionView);`:T`vec3 normal = normalize(vNormalWorld);
                    if (gl_FrontFacing == false){
                      normal = -normal;
                    }`}
        fragColor = vec4(0.5 + 0.5 * normal, opacity);`);break}case 10:R(n,t),e.include(N),e.include(f,t),e.include(M,t),s&&r.uniforms.add(new S(`tex`,e=>e.texture)),n.main.add(T`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPosition(proj, view, vpos);
forwardTextureCoordinates();`),r.include(k,t),e.include(q,t),e.include(no,t),r.main.add(T`
        discardBySlice(vpos);
        ${m(s,T`vec4 texColor = texture(tex, ${u?`colorUV`:`vuv0`});
                discardOrAdjustAlpha(texColor);`)}
        calculateOcclusionAndOutputHighlight();`)}}function tl(e,t){return function(e,t){let n=e.fragment,{hasVertexTangents:r,doubleSidedMode:i,hasNormalTexture:a,textureCoordinateType:o,bindType:s,hasNormalTextureTransform:c}=t;r?(e.attributes.add(`tangent`,`vec4`),e.varyings.add(`vTangent`,`vec4`),i===2?n.code.add(T`mat3 computeTangentSpace(vec3 normal) {
float tangentHeadedness = gl_FrontFacing ? vTangent.w : -vTangent.w;
vec3 tangent = normalize(gl_FrontFacing ? vTangent.xyz : -vTangent.xyz);
vec3 bitangent = cross(normal, tangent) * tangentHeadedness;
return mat3(tangent, bitangent, normal);
}`):n.code.add(T`mat3 computeTangentSpace(vec3 normal) {
float tangentHeadedness = vTangent.w;
vec3 tangent = normalize(vTangent.xyz);
vec3 bitangent = cross(normal, tangent) * tangentHeadedness;
return mat3(tangent, bitangent, normal);
}`)):n.code.add(T`mat3 computeTangentSpace(vec3 normal, vec3 pos, vec2 st) {
vec3 Q1 = dFdx(pos);
vec3 Q2 = dFdy(pos);
vec2 stx = dFdx(st);
vec2 sty = dFdy(st);
float det = stx.t * sty.s - sty.t * stx.s;
vec3 T = stx.t * Q2 - sty.t * Q1;
T = T - normal * dot(normal, T);
T *= inversesqrt(max(dot(T,T), 1.e-10));
vec3 B = sign(det) * cross(normal, T);
return mat3(T, B, normal);
}`),a&&o!==0&&(e.include(lt,t),n.uniforms.add(s===1?new S(`normalTexture`,e=>e.textureNormal):new y(`normalTexture`,e=>e.textureNormal)),c&&(n.uniforms.add(s===1?new dn(`scale`,e=>e.scale??et):new rr(`scale`,e=>e.scale??et)),n.uniforms.add(new j(`normalTextureTransformMatrix`,e=>e.normalTextureTransformMatrix??v))),n.code.add(T`vec3 computeTextureNormal(mat3 tangentSpace, vec2 uv) {
vec3 rawNormal = textureLookup(normalTexture, uv).rgb * 2.0 - 1.0;`),c&&n.code.add(T`mat3 normalRotation = mat3(normalTextureTransformMatrix[0][0]/scale[0], normalTextureTransformMatrix[0][1]/scale[1], 0.0,
normalTextureTransformMatrix[1][0]/scale[0], normalTextureTransformMatrix[1][1]/scale[1], 0.0,
0.0, 0.0, 0.0 );
rawNormal.xy = (normalRotation * vec3(rawNormal.x, rawNormal.y, 1.0)).xy;`),n.code.add(T`return tangentSpace * rawNormal;
}`))}(e,t)}function nl(e,t){let n=e.fragment;switch(t.doubleSidedMode){case 0:n.code.add(`vec3 shadingNormal(vec3 normalView, vec3 viewDirection) { return normalize(normalView); }`);break;case 1:n.code.add(T`vec3 shadingNormal(vec3 normalView, vec3 viewDirection) {
return dot(normalView, viewDirection) > 0.0 ? normalize(-normalView) : normalize(normalView);
}`);break;case 2:n.code.add(T`vec3 shadingNormal(vec3 normalView, vec3 viewDirection) {
return gl_FrontFacing ? normalize(normalView) : normalize(-normalView);
}`);break;default:t.doubleSidedMode;case 3:}}function J(e,t){let n=t.pbrMode,r=e.fragment;switch(n){case 5:case 3:case 4:case 6:r.code.add(T`void applyPBRFactors() {}`);return;case 0:case 7:r.code.add(T`void applyPBRFactors() {}
float getBakedOcclusion() { return 1.0; }`);return;case 2:r.code.add(T`float occlusion = 1.0;
void applyPBRFactors() {}
float getBakedOcclusion() { return 1.0; }`);return;case 1:{let{hasMetallicRoughnessTexture:n,hasMetallicRoughnessTextureTransform:i,hasOcclusionTexture:a,hasOcclusionTextureTransform:o,bindType:s}=t;(n||a)&&e.include(lt,t),r.code.add(`float occlusion;`),n&&r.uniforms.add(s===1?new S(`texMetallicRoughness`,e=>e.textureMetallicRoughness):new y(`texMetallicRoughness`,e=>e.textureMetallicRoughness)),a&&r.uniforms.add(s===1?new S(`texOcclusion`,e=>e.textureOcclusion):new y(`texOcclusion`,e=>e.textureOcclusion)),r.uniforms.add(s===1?new E(`mrrFactors`,e=>e.mrrFactors):new ct(`mrrFactors`,e=>e.mrrFactors)),r.include(na),n&&r.code.add(T`void applyMetallicRoughness(vec2 uv) {
vec3 metallicRoughness = textureLookup(texMetallicRoughness, uv).rgb;
mrr[0] *= metallicRoughness.b;
mrr[1] *= metallicRoughness.g;
}`),a&&r.code.add(`void applyOcclusion(vec2 uv) { occlusion *= textureLookup(texOcclusion, uv).r; }`),r.code.add(T`
          float getBakedOcclusion() {
            return ${a?`occlusion`:`1.0`};
          }

          void applyPBRFactors() {
            mrr = mrrFactors;
            occlusion = 1.0;

            ${m(n,`applyMetallicRoughness(${i?`metallicRoughnessUV`:`vuv0`});`)}
            ${m(a,`applyOcclusion(${o?`occlusionUV`:`vuv0`});`)}
          }`)}}}function rl(e,t){t.hasColorTextureTransform?(e.varyings.add(`colorUV`,`vec2`),e.vertex.uniforms.add(new j(`colorTextureTransformMatrix`,e=>e.colorTextureTransformMatrix??v)).code.add(T`void forwardColorUV(){
colorUV = (colorTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(T`void forwardColorUV(){}`)}function il(e,t){t.hasNormalTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`normalUV`,`vec2`),e.vertex.uniforms.add(new j(`normalTextureTransformMatrix`,e=>e.normalTextureTransformMatrix??v)).code.add(T`void forwardNormalUV(){
normalUV = (normalTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(T`void forwardNormalUV(){}`)}function al(e,t){t.hasEmissionTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`emissiveUV`,`vec2`),e.vertex.uniforms.add(new j(`emissiveTextureTransformMatrix`,e=>e.emissiveTextureTransformMatrix??v)).code.add(T`void forwardEmissiveUV(){
emissiveUV = (emissiveTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(T`void forwardEmissiveUV(){}`)}function ol(e,t){t.hasOcclusionTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`occlusionUV`,`vec2`),e.vertex.uniforms.add(new j(`occlusionTextureTransformMatrix`,e=>e.occlusionTextureTransformMatrix??v)).code.add(T`void forwardOcclusionUV(){
occlusionUV = (occlusionTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(T`void forwardOcclusionUV(){}`)}function sl(e,t){t.hasMetallicRoughnessTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`metallicRoughnessUV`,`vec2`),e.vertex.uniforms.add(new j(`metallicRoughnessTextureTransformMatrix`,e=>e.metallicRoughnessTextureTransformMatrix??v)).code.add(T`void forwardMetallicRoughnessUV(){
metallicRoughnessUV = (metallicRoughnessTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(T`void forwardMetallicRoughnessUV(){}`)}function Y(e,t){t.snowCover&&(e.uniforms.add(new dr(`snowCover`,e=>e.snowCover)).code.add(T`float getSnow(vec3 normal, vec3 groundNormal) {
return smoothstep(0.5, 0.55, dot(normal, groundNormal)) * snowCover;
}
float getRealisticTreeSnow(vec3 faceNormal, vec3 shadingNormal, vec3 groundNormal) {
float snow = min(1.0, smoothstep(0.5, 0.55, dot(faceNormal, groundNormal)) +
smoothstep(0.5, 0.55, dot(-faceNormal, groundNormal)) +
smoothstep(0.0, 0.1, dot(shadingNormal, groundNormal)));
return snow * snowCover;
}`),e.include(na),e.code.add(T`void applySnowToMRR(float snow) {
mrr = mix(mrr, vec3(0.0, 1.0, 0.04), snow);
}`))}function cl(e){let t=new ts,{attributes:n,vertex:r,fragment:i,varyings:a}=t,{output:o,normalType:s,offsetBackfaces:c,snowCover:l,pbrMode:u,textureAlphaPremultiplied:d,instancedDoublePrecision:b,hasVertexColors:ee,hasVertexTangents:p,hasColorTexture:C,hasNormalTexture:te,hasNormalTextureTransform:ne,hasColorTextureTransform:re}=e;if(R(r,e),n.add(`position`,`vec3`),r.inputs.add(`position`,()=>`position`),a.add(`vpos`,`vec3`,{invariant:!0}),t.include(M,e),t.include(cc,e),t.include(ei,e),t.include(rl,e),!ut(o))return t.include(el,e),t;t.include(il,e),t.include(al,e),t.include(ol,e),t.include(sl,e),D(r,e),t.include(z,e),t.include(N);let h=s===0||s===1;return h&&c&&t.include(W),t.include(tl,e),t.include(ss,e),a.add(`vPositionLocal`,`vec3`),t.include(f,e),t.include(K,e),t.include(b?cn:tn,e),r.main.add(T`
    forwardDefaultMaterialExternalColor();

    vpos = getVertexInLocalOriginSpace();
    vPositionLocal = vpos - view[3].xyz;
    vpos = subtractOrigin(vpos);
    ${m(h,`vNormalWorld = dpNormal(vvLocalNormal(normalModel()));`)}
    vpos = addVerticalOffset(vpos, localOrigin);
    ${m(p,`vTangent = dpTransformVertexTangent(tangent);`)}
    gl_Position = transformPosition(proj, view, vpos);
    ${m(h&&c,`gl_Position = offsetBackfacingClipPosition(gl_Position, vpos, vNormalWorld, cameraPosition);`)}

    forwardTextureCoordinates();
    forwardColorUV();
    forwardNormalUV();
    forwardEmissiveUV();
    forwardOcclusionUV();
    forwardMetallicRoughnessUV();

    if (shouldCullByOpacity()) {
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
    }
    forwardLinearDepthToReadShadow();
  `),i.include(on,e),i.include(ci,e),t.include(q,e),i.include(k,e),t.include(ti,e),D(i,e),i.uniforms.add(r.uniforms.get(`localOrigin`),new E(`ambient`,e=>e.ambient),new E(`diffuse`,e=>e.diffuse)),C&&i.uniforms.add(new S(`tex`,e=>e.texture)),t.include(J,e),i.include(tr,e),t.include(nl,e),i.include(Y,e),i.include(to,e),aa(i),i.uniforms.add(si),i.uniforms.add(rn).main.add(T`
    discardBySlice(vpos);
    ${C?T`
            vec4 texColor = texture(tex, ${re?`colorUV`:`vuv0`});
            ${m(d,`texColor.rgb /= texColor.a;`)}
            discardOrAdjustAlpha(texColor);`:`vec4 texColor = vec4(1.0);`}
    vec3 viewDirection = normalize(vpos - cameraPosition);
    vec3 posWorld = vpos + localOrigin;
    vec3 upNormal = getLocalUp(posWorld);
    ${s===2?`vec3 normal = screenDerivativeNormal(vPositionLocal);`:`vec3 normal = shadingNormal(vNormalWorld, viewDirection);`}
    applyPBRFactors();
    float ssao = evaluateAmbientOcclusionInverse() * getBakedOcclusion();

    float additionalAmbientScale = additionalDirectedAmbientLight(posWorld);
    float shadow = readShadow(additionalAmbientScale, vpos);

    vec3 matColor = max(ambient, diffuse);
    vec3 albedo = mixExternalColor(
      ${m(ee,`vColor.rgb *`)} matColor,
      texColor.rgb,
      vExternalColor.rgb,
      int(colorMixMode)
    );
    float opacity_ = getDefaultMaterialOpacity(texColor.a);

    ${te?`mat3 tangentSpace = computeTangentSpace(${p?`normal`:`normal, vpos, vuv0`});
           vec3 shadingNormal = computeTextureNormal(tangentSpace, ${ne?`normalUV`:`vuv0`});`:`vec3 shadingNormal = normal;`}

    ${m(l,T`
          float snow = getSnow(normal, upNormal);
          albedo = mix(albedo, vec3(1), snow);
          shadingNormal = mix(shadingNormal, normal, snow);
          ssao = mix(ssao, 1.0, snow);`)}

    vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
    ${m((u===1||u===2)&&l,`applySnowToMRR(snow);`)}

    vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, viewDirection, upNormal);
    vec4 finalColor = vec4(shadedColor, opacity_);
    outputColorHighlightOLID(applySlice(finalColor, vpos), albedo ${m(l,`, snow`)});
  `),t}var ll=Object.freeze(Object.defineProperty({__proto__:null,build:cl},Symbol.toStringTag,{value:`Module`})),ul=class extends cs{constructor(){super(...arguments),this.isSchematic=!1,this.usePBR=!1,this.mrrFactors=es,this.hasVertexColors=!1,this.hasSymbolColors=!1,this.doubleSided=!1,this.doubleSidedType=`normal`,this.cullFace=2,this.instanced=!1,this.instancedFeatureAttribute=!1,this.instancedColor=!1,this.instanceColorEncodesAlphaIgnore=!1,this.emissiveStrengthFromSymbol=0,this.emissiveStrengthKHR=1,this.emissiveSource=1,this.emissiveBaseColor=o,this.instancedDoublePrecision=!1,this.normalType=0,this.receiveShadows=!0,this.receiveAmbientOcclusion=!0,this.castShadows=!0,this.ambient=p(.2,.2,.2),this.diffuse=p(.8,.8,.8),this.externalColor=u(1,1,1,1),this.colorMixMode=`multiply`,this.opacity=1,this.layerOpacity=1,this.origin=i(),this.hasSlicePlane=!1,this.offsetTransparentBackfaces=!1,this.vvSize=null,this.vvColor=null,this.vvOpacity=null,this.modelTransformation=null,this.drivenOpacity=!1,this.customDepthTest=0,this.textureAlphaMode=0,this.textureAlphaCutoff=ao,this.textureAlphaPremultiplied=!1,this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.isDecoration=!1}get emissiveStrength(){return this.emissiveStrengthFromSymbol*this.emissiveStrengthKHR}get hasVVSize(){return!!this.vvSize}get hasVVColor(){return!!this.vvColor}get hasVVOpacity(){return!!this.vvOpacity}},dl=class extends ls{constructor(){super(...arguments),this.origin=i(),this.slicePlaneLocalOrigin=this.origin}get localOrigin(){return this.origin}},X=class extends en{constructor(e,t){let n=L(tu(t));t.instanced&&t.instancedDoublePrecision&&(n=n.concat(L(oc(t)))),super(e,t,n),this.shader=new nn(ll,()=>it(()=>import(`./DefaultMaterial.glsl-Jv_RR-qf.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32]),import.meta.url)),this.ignoreUnused=!0}_makePipeline(e,t){let{output:n,transparent:r,cullFace:i,customDepthTest:a,hasOccludees:o}=e;return os({blending:r?ur(n,!1,e.emissionDimmingPass):null,culling:eu(e)?is(i):null,depthTest:cr(n,function(e){switch(e){case 1:return 515;case 0:return 513;case 2:return 516;case 3:return 514;case 4:return 513}}(a)),depthWrite:ro(e),colorWrite:as,stencilWrite:o?ra:null,stencilTest:o?t?eo:ui:null,polygonOffset:or(e)})}initializePipeline(e){return this._occludeePipelineState=this._makePipeline(e,!0),this._makePipeline(e,!1)}getPipeline(e,t,n){return n?this._occludeePipelineState:super.getPipeline(e,t,n)}};X=t([r(`esri.views.3d.webgl-engine.shaders.DefaultMaterialTechnique`)],X);function eu(e){return e.cullFace!==0||!e.hasSlicePlane&&!e.transparent&&!e.doubleSidedMode}function tu(e){let t=I().vec3f(`position`);return e.normalType===1?t.vec2i16(`normalCompressed`,{glNormalized:!0}):t.vec3f(`normal`),e.hasVertexTangents&&t.vec4f(`tangent`),e.hasTextures&&t.vec2f16(`uv0`),e.hasVertexColors&&t.vec4u8(`color`,{glNormalized:!0}),e.hasSymbolColors&&t.vec4u8(`symbolColor`),!e.instanced&&ar()&&t.vec4u8(`olidColor`),t}var Z=class extends oi{constructor(e){super(),this.spherical=e,this.alphaDiscardMode=1,this.doubleSidedMode=0,this.pbrMode=0,this.cullFace=0,this.normalType=0,this.customDepthTest=0,this.emissionSource=0,this.hasVertexColors=!1,this.hasSymbolColors=!1,this.hasVerticalOffset=!1,this.hasColorTexture=!1,this.hasMetallicRoughnessTexture=!1,this.hasOcclusionTexture=!1,this.hasNormalTexture=!1,this.hasScreenSizePerspective=!1,this.hasVertexTangents=!1,this.hasOccludees=!1,this.instanced=!1,this.instancedDoublePrecision=!1,this.hasModelTransformation=!1,this.offsetBackfaces=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.receiveShadows=!1,this.hasShadowHighlights=!1,this.receiveAmbientOcclusion=!1,this.receiveGlobalIllumination=!1,this.textureAlphaPremultiplied=!1,this.instancedFeatureAttribute=!1,this.instancedColor=!1,this.writeDepth=!0,this.snowCover=!1,this.hasColorTextureTransform=!1,this.hasEmissionTextureTransform=!1,this.hasNormalTextureTransform=!1,this.hasOcclusionTextureTransform=!1,this.hasMetallicRoughnessTextureTransform=!1,this.useCustomDTRExponentForWater=!1,this.useFillLights=!0,this.draped=!1,this.renderOccluded=!1}get textureCoordinateType(){return+!!this.hasTextures}get hasTextures(){return this.hasColorTexture||this.hasNormalTexture||this.hasMetallicRoughnessTexture||this.emissionSource===3||this.hasOcclusionTexture}get hasVVInstancing(){return this.instanced}};t([g({count:4})],Z.prototype,`alphaDiscardMode`,void 0),t([g({count:3})],Z.prototype,`doubleSidedMode`,void 0),t([g({count:8})],Z.prototype,`pbrMode`,void 0),t([g({count:3})],Z.prototype,`cullFace`,void 0),t([g({count:3})],Z.prototype,`normalType`,void 0),t([g({count:4})],Z.prototype,`customDepthTest`,void 0),t([g({count:8})],Z.prototype,`emissionSource`,void 0),t([g()],Z.prototype,`hasVertexColors`,void 0),t([g()],Z.prototype,`hasSymbolColors`,void 0),t([g()],Z.prototype,`hasVerticalOffset`,void 0),t([g()],Z.prototype,`hasColorTexture`,void 0),t([g()],Z.prototype,`hasMetallicRoughnessTexture`,void 0),t([g()],Z.prototype,`hasOcclusionTexture`,void 0),t([g()],Z.prototype,`hasNormalTexture`,void 0),t([g()],Z.prototype,`hasScreenSizePerspective`,void 0),t([g()],Z.prototype,`hasVertexTangents`,void 0),t([g()],Z.prototype,`hasOccludees`,void 0),t([g()],Z.prototype,`instanced`,void 0),t([g()],Z.prototype,`instancedDoublePrecision`,void 0),t([g()],Z.prototype,`hasModelTransformation`,void 0),t([g()],Z.prototype,`offsetBackfaces`,void 0),t([g()],Z.prototype,`hasVVSize`,void 0),t([g()],Z.prototype,`hasVVColor`,void 0),t([g()],Z.prototype,`receiveShadows`,void 0),t([g()],Z.prototype,`hasShadowHighlights`,void 0),t([g()],Z.prototype,`receiveAmbientOcclusion`,void 0),t([g()],Z.prototype,`receiveGlobalIllumination`,void 0),t([g()],Z.prototype,`textureAlphaPremultiplied`,void 0),t([g()],Z.prototype,`instancedFeatureAttribute`,void 0),t([g()],Z.prototype,`instancedColor`,void 0),t([g()],Z.prototype,`writeDepth`,void 0),t([g()],Z.prototype,`snowCover`,void 0),t([g()],Z.prototype,`hasColorTextureTransform`,void 0),t([g()],Z.prototype,`hasEmissionTextureTransform`,void 0),t([g()],Z.prototype,`hasNormalTextureTransform`,void 0),t([g()],Z.prototype,`hasOcclusionTextureTransform`,void 0),t([g()],Z.prototype,`hasMetallicRoughnessTextureTransform`,void 0);function nu(e){let t=new ts,{attributes:n,vertex:r,fragment:i,varyings:a}=t,{output:o,offsetBackfaces:s,pbrMode:c,snowCover:l}=e,u=c===1||c===2;if(R(r,e),n.add(`position`,`vec3`),r.inputs.add(`position`,()=>`position`),a.add(`vpos`,`vec3`,{invariant:!0}),t.include(M,e),t.include(cc,e),t.include(ei,e),t.include(rl,e),!ut(o))return t.include(el,e),t;t.include(al,e),D(t.vertex,e),t.include(z,e),t.include(N),s&&t.include(W),a.add(`vNormalWorld`,`vec3`),a.add(`localvpos`,`vec3`,{invariant:!0}),t.include(f,e),t.include(K,e),t.include(e.instancedDoublePrecision?cn:tn,e),r.main.add(T`
    forwardDefaultMaterialExternalColor();

    vpos = getVertexInLocalOriginSpace();

    localvpos = vpos - view[3].xyz;
    vpos = subtractOrigin(vpos);
    vNormalWorld = dpNormal(vvLocalNormal(normalModel()));
    vpos = addVerticalOffset(vpos, localOrigin);
    vec4 basePosition = transformPosition(proj, view, vpos);

    forwardTextureCoordinates();
    forwardColorUV();
    forwardEmissiveUV();
    forwardLinearDepthToReadShadow();

    gl_Position = shouldCullByOpacity() ? vec4(1e38, 1e38, 1e38, 1.0) :
    ${m(s,`offsetBackfacingClipPosition(basePosition, vpos, vNormalWorld, cameraPosition);`,`basePosition;`)}
  `);let{hasColorTexture:d,hasColorTextureTransform:b}=e;return i.include(on,e),i.include(ci,e),t.include(q,e),i.include(k,e),t.include(ti,e),D(i,e),aa(i),i.uniforms.add(ua,si,r.uniforms.get(`localOrigin`),r.uniforms.get(`view`),new E(`ambient`,e=>e.ambient),new E(`diffuse`,e=>e.diffuse)),d&&i.uniforms.add(new S(`tex`,e=>e.texture)),t.include(J,e),i.include(tr,e),i.include(Y,e),i.include(to,e),i.uniforms.add(rn).main.add(T`
    discardBySlice(vpos);
    vec4 texColor = ${d?`texture(tex, ${b?`colorUV`:`vuv0`})`:` vec4(1.0)`};
    ${m(d,`${m(e.textureAlphaPremultiplied,`texColor.rgb /= texColor.a;`)}
      discardOrAdjustAlpha(texColor);`)}
    applyPBRFactors();
    float ssao = evaluateAmbientOcclusionInverse();
    ssao *= getBakedOcclusion();

    float additionalAmbientScale = additionalDirectedAmbientLight(vpos + localOrigin);
    vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
    float shadow = readShadow(additionalAmbientScale, vpos);
    vec3 matColor = max(ambient, diffuse);
    vec3 albedo = mixExternalColor(
      ${m(e.hasVertexColors,`vColor.rgb * `)} matColor,
      texColor.rgb,
      vExternalColor.rgb,
      int(colorMixMode)
    );
    float opacity_ = getDefaultMaterialOpacity(texColor.a);

    vec3 shadingNormal = normalize(vNormalWorld);
    vec3 viewDirection = normalize(vpos - cameraPosition);
    vec3 upNormal = getLocalUp(vpos, localOrigin);

    ${m(l,`vec3 faceNormal = screenDerivativeNormal(vpos);
        float snow = getRealisticTreeSnow(faceNormal, shadingNormal, upNormal);
        albedo = mix(albedo, vec3(1), snow);`)}

    ${T`albedo *= 1.2;
            vec3 viewForward = vec3(view[0][2], view[1][2], view[2][2]);
            float alignmentLightView = clamp(dot(viewForward, -mainLightDirection), 0.0, 1.0);
            float transmittance = 1.0 - clamp(dot(viewForward, shadingNormal), 0.0, 1.0);
            float treeRadialFalloff = vColor.r;
            float backLightFactor = 0.5 * treeRadialFalloff * alignmentLightView * transmittance * (1.0 - shadow);
            additionalLight += backLightFactor * mainLightIntensity;`}

    ${m(u&&l,`applySnowToMRR(snow);`)}

    vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, viewDirection, upNormal);
    vec4 finalColor = vec4(shadedColor, opacity_);
    outputColorHighlightOLID(applySlice(finalColor, vpos), albedo ${m(l,`, 1.0`)});
  `),t}var ru=Object.freeze(Object.defineProperty({__proto__:null,build:nu},Symbol.toStringTag,{value:`Module`})),iu=class extends X{constructor(){super(...arguments),this.shader=new nn(ru,()=>it(()=>import(`./RealisticTree.glsl-XZFz1Ltm.js`),__vite__mapDeps([33,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32]),import.meta.url))}};iu=t([r(`esri.views.3d.webgl-engine.shaders.RealisticTreeTechnique`)],iu);var au=class extends sr{constructor(e,t){super(e,su),this.materialType=`default`,this.supportsEdges=!0,this.intersectRayDraped=void 0,this.intersectScreenPolygonDraped=void 0,this.produces=new Map([[2,e=>st(e)&&!this.transparent],[4,e=>st(e)&&this.transparent]]),this._layout=tu(this.parameters),this._configuration=new Z(t.spherical)}isVisibleForOutput(e){return e===5||e===7||e===6?this.parameters.castShadows:!0}get visible(){let{layerOpacity:e,colorMixMode:t,opacity:n,externalColor:r}=this.parameters,i=t===`replace`?1:n,a=t===`ignore`||isNaN(r[3])?1:r[3];return e*i*a>=ao}get _hasEmissiveBase(){return!!this.parameters.emissiveTextureId||!ne(this.parameters.emissiveBaseColor,o)}get emissions(){return this.parameters.emissiveStrength>0&&(this.parameters.emissiveSource===0&&this._hasEmissiveBase||this.parameters.emissiveSource===1)?this.transparent?2:1:0}updateConfiguration(e){super.updateConfiguration(e);let{parameters:t,_configuration:n}=this;n.hasNormalTexture=t.hasNormalTexture,n.hasColorTexture=t.hasColorTexture,n.hasMetallicRoughnessTexture=t.hasMetallicRoughnessTexture,n.hasOcclusionTexture=t.hasOcclusionTexture;let{treeRendering:r,doubleSided:i,doubleSidedType:a}=t;n.hasVertexTangents=!r&&t.hasVertexTangents,n.instanced=t.instanced,n.instancedDoublePrecision=t.instancedDoublePrecision,n.hasVVColor=!!t.vvColor,n.hasVVSize=!!t.vvSize,n.hasVerticalOffset=t.verticalOffset!=null,n.hasScreenSizePerspective=t.screenSizePerspective!=null,n.hasSlicePlane=t.hasSlicePlane,n.alphaDiscardMode=t.textureAlphaMode,n.normalType=r?0:t.normalType,n.transparent=this.transparent,n.enableOITOffset=e.enableOITOffset,n.customDepthTest=t.customDepthTest??0,n.hasOccludees=e.hasOccludees,n.cullFace=t.hasSlicePlane?0:t.cullFace,n.hasModelTransformation=!r&&t.modelTransformation!=null,n.hasVertexColors=t.hasVertexColors,n.hasSymbolColors=t.hasSymbolColors,n.doubleSidedMode=r?2:i&&a===`normal`?1:i&&a===`winding-order`?2:0,n.instancedFeatureAttribute=t.instancedFeatureAttribute,n.instancedColor=t.instancedColor,ut(e.output)?(n.receiveShadows=t.receiveShadows,n.hasShadowHighlights=nr(n,e),n.receiveAmbientOcclusion=t.receiveAmbientOcclusion&&e.ssao!=null,n.receiveGlobalIllumination=t.receiveAmbientOcclusion&&e.globalIlluminationEnabled):n.receiveShadows=n.hasShadowHighlights=n.receiveAmbientOcclusion=n.receiveGlobalIllumination=!1,n.textureAlphaPremultiplied=!!t.textureAlphaPremultiplied,n.pbrMode=t.usePBR?t.unlit?7:t.isSchematic?2:1:0,n.emissionSource=t.emissionSource,n.offsetBackfaces=!!(this.transparent&&t.offsetTransparentBackfaces),n.snowCover=e.snowCover>0,n.hasColorTextureTransform=!!t.colorTextureTransformMatrix,n.hasNormalTextureTransform=!!t.normalTextureTransformMatrix,n.hasEmissionTextureTransform=!!t.emissiveTextureTransformMatrix,n.hasOcclusionTextureTransform=!!t.occlusionTextureTransformMatrix,n.hasMetallicRoughnessTextureTransform=!!t.metallicRoughnessTextureTransformMatrix}intersectRay(e,t,n,r,i,a){let o=this._getMaterialVerticalOffset(t,n);o!=null&&(r=h(cu,r,o),i=h(lu,i,o)),a=oa(a,this._configuration,r,i),io(e,n,r,i,sn(n.verticalOffset),a)}intersectScreenPolygon(e,t,n,r){return la(ir(e,n,t,r,this._createScreenPolygonVertexDisplacement(t,n)),this._configuration,n.camera.eye)}createGLMaterial(e){return new ou(e)}createBufferWriter(){return new oo(this._layout)}get transparent(){let{drivenOpacity:e,opacity:t,externalColor:n,layerOpacity:r,texture:i,textureId:a,textureAlphaMode:o,colorMixMode:s}=this.parameters,c=n[3];return e||t<1&&s!==`replace`||c<1&&s!==`ignore`||r<1||(i!=null||a!=null)&&o!==1&&o!==2&&s!==`replace`}_createScreenPolygonVertexDisplacement(e,t){let n=this._getMaterialVerticalOffset(e,t);return n==null?null:{applyToVertex:(e,t,r,i)=>(e[0]=t+n[0],e[1]=r+n[1],e[2]=i+n[2],e),applyToAabb:e=>(c(e,b($,te(e,$),n)),ee(e,b($,tt(e,$),n)),e)}}_getMaterialVerticalOffset(e,t){if(this.parameters.verticalOffset==null)return null;let n=t.camera;x(Q,e[12],e[13],e[14]);let r=null;switch(t.viewingMode){case 1:r=d(du,Q);break;case 2:r=ae(du,uu)}let i=h(ed,Q,n.eye),o=se(i),s=de(i,i,1/o),c=null;this.parameters.screenSizePerspective&&(c=a(r,s));let l=ni(n,o,this.parameters.verticalOffset,c??0,this.parameters.screenSizePerspective,null);return de(r,r,l),nt(td,r,t.transform.inverseRotation)}},ou=class extends er{constructor(e){super({...e,...e.material.parameters})}beginSlot(e){this._material.setParameters({receiveShadows:e.shadowMap.enabled});let t=this._material.parameters;this.updateTexture(t.textureId);let n=e.camera.viewInverseTransposeMatrix;return x(t.origin,n[3],n[7],n[11]),this._material.setParameters(this.textureBindParameters),this.getTechnique(t.treeRendering?iu:X,e)}},su=class extends ul{constructor(){super(...arguments),this.treeRendering=!1,this.useIndexing=!1,this.hasVertexTangents=!1,this.unlit=!1}get hasNormalTexture(){return!this.treeRendering&&!!this.normalTextureId}get hasColorTexture(){return!!this.textureId}get hasMetallicRoughnessTexture(){return!this.treeRendering&&!!this.metallicRoughnessTextureId}get hasOcclusionTexture(){return!this.treeRendering&&!!this.occlusionTextureId}get emissionSource(){return this.emissiveTextureId!=null&&this.emissiveSource===0?3:this.emissiveSource===0?2:1}get hasTextures(){return this.hasColorTexture||this.hasNormalTexture||this.hasMetallicRoughnessTexture||this.emissionSource===3||this.hasOcclusionTexture}},cu=i(),lu=i(),uu=e(0,0,1),du=i(),Q=i(),ed=i(),td=i(),$=i();export{cl as a,nl as c,ic as d,oc as f,eu as i,dc as l,nu as n,Y as o,B as p,dl as r,J as s,au as t,W as u};