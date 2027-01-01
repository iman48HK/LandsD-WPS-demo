const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./RibbonLine.glsl-TlVE-zG1.js","./VertexColor.glsl-im8q6mVW.js","./index-DSy7FOMn.js","./rolldown-runtime-P3Pd_6ND.js","./index-BjYTmoni.css","./projectPointToVector-D-ZidRC1.js","./computeTranslationToOriginAndRotation-vCsvaaV5.js","./BufferView-CvfnIaN8.js","./Indices-nI2vjHb7.js","./plane-Bz25SBxF.js","./vectorStacks-JRDGxJmg.js","./quatf64-BZYigH99.js","./mathUtils-DduMQr3G.js","./ray-DtXgtLUS.js","./lineSegment-BZhpl6X9.js","./projectVectorToVector-2_cMUyq0.js","./dehydratedPoint-B3iX4ubX.js","./orientedBoundingBox-IWC4X7Zy.js","./quat-CXJ0bt0_.js","./getEmissions.glsl-4X_cX-zu.js","./NoParameters-ZDc3QXO4.js","./sphere-B5o2-PZ_.js","./InterleavedLayout-DpPsnim8.js","./types-Ct5BpG05.js","./AlphaCutoff-B0PMZqbH.js","./HUDIntersectorResult-vdbeTNsv.js","./RenderingContext-DFR_KkNC.js","./ProgramCache-OLbUv5sE.js","./VertexArrayObject-DPuRvdzI.js","./VertexBuffer-DYu7ne5V.js","./frustumPlanes-hKhl1Zwa.js","./GLTextureMaterial-GbZeWz89.js","./doublePrecisionUtils-BwRV2RrS.js","./GeometryUtil-BZ4VHCjO.js","./vec3f32-CQLLad-g.js","./Octree-DL10DonI.js"])))=>i.map(i=>d[i]);
import{$w as f,AE as e,Ay as T,Bg as re,CT as i,Dy as a,EE as o,EM as s,Ey as c,Gy as l,HM as u,HT as d,IO as t,Io as p,Iw as m,Iy as h,JT as g,Jw as _,Jy as v,Md as j,Mo as b,Nd as x,Ny as S,Op as C,Os as w,Pb as n,Pd as E,QC as ee,Qy as te,RN as ne,Rd as r,Ry as D,Ss as ie,Ty as ae,VM as oe,WM as se,Wg as ce,Wy as O,YC as le,Yd as ue,Zy as de,ay as fe,cN as pe,dw as me,eb as k,fT as he,jb as ge,jg as _e,jo as hi,kT as pa,kp as nt,ks as rt,nb as it,qv as ui,rO as ot,uj as st,vy as di,wy as lt,xD as ut,zy as A}from"./index-DSy7FOMn.js";import{A as dt,C as _i,R as pt,j as mt,m as ht}from"./BufferView-CvfnIaN8.js";import{C as gt,S as _t,g as mi,t as fa,y}from"./plane-Bz25SBxF.js";import{i as ca}from"./ray-DtXgtLUS.js";import{a as rn,f as an,o as on,r as sn,t as cn,u as aa}from"./lineSegment-BZhpl6X9.js";import{$ as un,A as pi,Bt as fn,Ct as ua,D as sa,Dn as ra,Dt as ta,E as li,Et as er,F as tr,G as nr,H as rr,I as ir,It as ar,J as or,L as sr,Lt as cr,M as lr,Mt as ur,O as dr,Ot as fr,Qt as pr,R as mr,Rt as hr,Sn as gr,Tt as _r,U as ei,V as ti,W as ni,X as ri,Y as ii,Yt as ai,Z as oi,Zt as si,_ as ci,_n,at,ct,d as fi,dn,en,et,f as gi,ft,g as ea,gn,h as na,hn,l as ia,ln,m as oa,mn,nn,p as la,pn,q as da,tn,tt,u as ma,vn as ha,wt as ga,x as _a,z as eo,zt as to}from"./VertexColor.glsl-im8q6mVW.js";import{C as no,D as ro,E as io,_ as ao,g as M,i as oo,j as so,l as co,m as N,o as P,p as F,s as lo,v as uo,w as fo,x as po}from"./getEmissions.glsl-4X_cX-zu.js";import"./NoParameters-ZDc3QXO4.js";import{n as mo}from"./sphere-B5o2-PZ_.js";import{a as ho,i as I,n as go,s as _o}from"./InterleavedLayout-DpPsnim8.js";import"./AlphaCutoff-B0PMZqbH.js";import{t as es}from"./ManagedTexture-qvAwTq0V.js";import{a as ts,i as ns}from"./doublePrecisionUtils-BwRV2RrS.js";import{i as rs,o as is,r as as}from"./RenderingContext-DFR_KkNC.js";import{b as os,c as ss,g as cs,v as ls,y as us}from"./frustumPlanes-hKhl1Zwa.js";import{C as ds,O as fs,_ as ps,g as ms,v as hs,w as gs,y as _s}from"./GeometryUtil-BZ4VHCjO.js";import{E as ec,_ as tc,a as nc,c as rc,f as ic,h as ac,i as oc,l as sc,n as cc,r as lc,s as uc,t as dc,w as fc}from"./GLTextureMaterial-GbZeWz89.js";import{t as pc}from"./TextureBackedBufferLayout-ChXLG72S.js";var mc=class extends at{constructor(){super(...arguments),this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.shadingEnabled=!1,this.isDecoration=!1,this.worldSized=!1}},hc=class extends nr{constructor(){super(...arguments),this.primitiveVertexCount=1}updateConfiguration(e){super.updateConfiguration(e),this._configuration.pbrMode=this.parameters.shadingEnabled?2:0,this._configuration.draped=e.slot===18,this._configuration.shadingEnabled=this.parameters.shadingEnabled,this._configuration.worldSized=this.parameters.worldSized,this._configuration.emissionSource=+!!this.emissions,this._configuration.hasVVSize=this.parameters.hasVVSize,this._configuration.hasVVColor=this.parameters.hasVVColor,this._configuration.hasVVOpacity=this.parameters.hasVVOpacity,this._configuration.hasOccludees=e.hasOccludees,this._configuration.occluder=this.parameters.renderOccluded===8,so(e.output)&&this.parameters.shadingEnabled?(this._configuration.receiveShadows=e.shadowMap.enabled,this._configuration.hasShadowHighlights=fc(this._configuration,e),this._configuration.receiveAmbientOcclusion=e.ssao!=null,this._configuration.receiveGlobalIllumination=e.globalIlluminationEnabled):this._configuration.receiveShadows=this._configuration.hasShadowHighlights=this._configuration.receiveAmbientOcclusion=this._configuration.receiveGlobalIllumination=!1}computeAttachmentOrigin(e,t,n){return da(e,t,n,this._isClosed(n))}_isClosed(e){return(this.parameters.isClosed??!1)&&e>2}};function gc(e,t,n,r,i,a){os(i,0,1/0,B);for(let r of[0,1,2])if(!cs(r,Math.min(e[r],t[r])-n,Math.max(e[r],t[r])+n,B))return null;if(!fa(r.frustum[4],B)||!fa(r.frustum[5],B))return null;let o=tl(e,t,r,L,R,a);if(o===0)return null;te(z,i.origin,e);let s=c(z,a),l=c(i.direction,a),u=rl(i.direction,a);if(Math.abs(l)>u){let e=-s/l;return e<B.c0||e>B.c1?null:(A(z,z,i.direction,e),al(c(z,L),c(z,R),o,n*n)?e:null)}if(Math.abs(s)>rl(z,a))return null;let d=c(z,L),f=c(z,R),p=c(i.direction,L),m=c(i.direction,R);return D(B.ray.origin,d,f,0),D(B.ray.direction,p,m,0),!cs(0,-n,o+n,B)||!cs(1,-n,n,B)?null:function(e,t,n){let r=ls(e,z);if(al(r[0],r[1],t,n*n))return e.c0;D(ul.center,r[0]<0?0:t,0,0),ul.radius=n;let i=e.ray.direction;if(!ul.intersectRay(ca(r,i),dl))return null;let a=Math.abs(i[0])>Math.abs(i[1])?0:1,o=e.c0+(dl[a]-r[a])/i[a];return o<=e.c1?o:null}(B,o,n)}function _c(e,t,n,r,i){let a=nl(e,t,n,fl);if(!ss(i.broadPhaseFrustum,a,null)||tl(e,t,r,L,R,ol)===0)return!1;let[o,s,c,l]=ml;return il(o,e,L,R,-n,-n),il(s,t,L,R,n,-n),il(c,t,L,R,n,n),il(l,e,L,R,-n,n),sr(i,ml,r,gl)?(A(o,e,R,-n),A(s,t,R,-n),A(c,t,R,n),A(l,e,R,n),sr(i,ml,r,gl)?!0:el(e,-n,L,R,r,i)||el(t,n,L,R,r,i)):!1}function el(e,t,n,r,i,a){let o=Math.abs(t);if(!ss(a.broadPhaseFrustum,nl(e,e,o,fl),null))return!1;hl.length=0,O(hl.pushNew(),e),il(hl.pushNew(),e,n,r,0,o);for(let[i,a]of pl)il(hl.pushNew(),e,n,r,i*t,a*o);return sr(a,hl,i,gl)}function tl(e,t,n,r,i,o){te(r,t,e);let s=de(r);if(s===0)return 0;k(r,r,1/s);let c=n.viewMatrix;S(sl,e,c),me(cl,c),a(ll,r,cl);let l=n.projectionMatrix,u=l[11]*sl[2]+l[15],d=l[11]*ll[2],f=l[0]*(ll[0]*u-sl[0]*d),p=l[5]*(ll[1]*u-sl[1]*d),m=n.fullViewport,g=p*m[3]/(l[0]*m[2]),_=-f*m[2]/(l[5]*m[3]),v=Math.hypot(g,_);if(v===0)return 0;let j=g/v,b=_/v;return D(i,j,b,0),ee(cl,cl),a(i,i,cl),ae(o,r,i),lt(o)===0?0:(h(o,o),ae(i,o,r),s)}function nl(e,t,n,r){return fe(Math.min(e[0],t[0])-n,Math.min(e[1],t[1])-n,Math.min(e[2],t[2])-n,Math.max(e[0],t[0])+n,Math.max(e[1],t[1])+n,Math.max(e[2],t[2])+n,r)}function rl(e,t){return 16*2**-52*(Math.abs(e[0]*t[0])+Math.abs(e[1]*t[1])+Math.abs(e[2]*t[2]))}function il(e,t,n,r,i,a){A(e,t,n,i),A(e,e,r,a)}function al(e,t,n,r){let i=e<0?e:e>n?e-n:0;return i*i+t*t<=r}var L=o(),R=o(),ol=o(),z=o(),sl=o(),cl=le(),ll=o(),B=us(),ul=new mo,dl=o(),fl=ui(),pl=Array.from({length:3},(e,t)=>{let n=(t+1)*Math.PI/3;return t===2?[0,-1]:[Math.sin(n),Math.cos(n)]}),ml=[o(),o(),o(),o()],hl=new se({allocator:e=>e??o()}),gl=new se({allocator:e=>e??o()});function _l(e,t){let{vertex:n}=e;n.uniforms.add(new P(`intrinsicWidth`,e=>e.width));let{hasScreenSizePerspective:r,spherical:i}=t;r?(e.include(fr,t),ta(n),ua(n,t),n.uniforms.add(new er(`inverseViewMatrix`,(e,t)=>ce(eu,_e(eu,t.camera.viewMatrix,e.origin)))),n.code.add(F`
      float applyLineSizeScreenSizePerspective(float size, vec3 pos) {
        vec3 worldPos = (inverseViewMatrix * vec4(pos, 1)).xyz;
        vec3 groundUp = ${i?F`normalize(worldPos + localOrigin)`:F`vec3(0.0, 0.0, 1.0)`};
        float absCosAngle = abs(dot(groundUp, normalize(worldPos - cameraPosition)));

        return screenSizePerspectiveScaleFloat(size, absCosAngle, length(pos), screenSizePerspective);
      }
    `)):n.code.add(F`float applyLineSizeScreenSizePerspective(float size, vec3 pos) {
return size;
}`),t.hasVVSize?(n.uniforms.add(new lo(`vvSizeMinSize`,e=>e.vvSize.minSize),new lo(`vvSizeMaxSize`,e=>e.vvSize.maxSize),new lo(`vvSizeOffset`,e=>e.vvSize.offset),new lo(`vvSizeFactor`,e=>e.vvSize.factor),new lo(`vvSizeFallback`,e=>e.vvSize.fallback)),n.code.add(F`
    float getSize(${N(r,`vec3 pos`)}) {
      float value = ${n.inputs.get(`sizeFeatureAttribute`)};
      float size = isnan(value)
        ? vvSizeFallback.x
        : intrinsicWidth * clamp(vvSizeOffset + value * vvSizeFactor, vvSizeMinSize, vvSizeMaxSize).x;

      return ${N(r,`applyLineSizeScreenSizePerspective(size, pos)`,`size`)};
    }
    `)):n.code.add(F`
    float getSize(${N(r,`vec3 pos`)}) {
      float fullSize = intrinsicWidth * ${n.inputs.get(`size`)};
      return ${N(r,`applyLineSizeScreenSizePerspective(fullSize, pos)`,`fullSize`)};
    }
    `),t.hasVVOpacity?(n.constants.add(`vvOpacityNumber`,`int`,8),n.uniforms.add(new ft(`vvOpacityValues`,8,e=>e.vvOpacity.values),new ft(`vvOpacityOpacities`,8,e=>e.vvOpacity.opacityValues),new P(`vvOpacityFallback`,e=>e.vvOpacity.fallback,{supportsNaN:!0})),n.code.add(F`
    float interpolateOpacity(float value) {
      if (value <= vvOpacityValues[0]) {
        return vvOpacityOpacities[0];
      }

      for (int i = 1; i < vvOpacityNumber; ++i) {
        if (vvOpacityValues[i] >= value) {
          float f = (value - vvOpacityValues[i-1]) / (vvOpacityValues[i] - vvOpacityValues[i-1]);
          return mix(vvOpacityOpacities[i-1], vvOpacityOpacities[i], f);
        }
      }

      return vvOpacityOpacities[vvOpacityNumber - 1];
    }

    vec4 applyOpacity(vec4 color) {
      float value = ${n.inputs.get(`opacityFeatureAttribute`)};
      if (isnan(value)) {
        // If there is a color vv then it will already have taken care of applying the fallback
        return ${N(t.hasVVColor,`color`,`vec4(color.rgb, vvOpacityFallback)`)};
      }

      return vec4(color.rgb, interpolateOpacity(value));
    }
    `)):n.code.add(F`vec4 applyOpacity(vec4 color) {
return color;
}`),t.hasVVColor?(e.include(et,t),n.code.add(F`
    vec4 getColor() {
      vec4 color = interpolateVVColor(${n.inputs.get(`colorFeatureAttribute`)});

      // if we encounter NaN in the color it means the color is in the fallback case where the symbol color
      // is not defined and there is no valid color visual variable override. In this case just return a fully
      // transparent color
      if (isnan(color.r)) {
        return vec4(0);
      }

      return applyOpacity(color);
    }
    `)):n.code.add(F`
    vec4 getColor() {
      return applyOpacity(${n.inputs.get(`color`)});
    }
    `)}var eu=di();function tu(e){e.include(ec),e.fragment.uniforms.add(new er(`inverseViewMatrix`,(e,t)=>{let n=_e(nu,t.camera.viewMatrix,e.localOrigin);return re(n,n)})).code.add(F`vec4 reconstructLocalPosition(vec2 coord, float linearDepth) {
vec4 cameraSpace = vec4(reconstructPosition(coord, linearDepth), 1.0);
return inverseViewMatrix * cameraSpace;
}`)}var nu=di();function ru(e,t){e.include(nc,t),e.include(tu),e.fragment.include(ra),e.fragment.code.add(F`float readFragmentShadow(float additionalAmbientScale) {
vec3 pos = reconstructLocalPosition(gl_FragCoord.xy, linearizeDepth(gl_FragCoord.z)).xyz;
return readShadow(additionalAmbientScale, pos);
}`)}function iu(e,t){let{vertex:n,fragment:r}=e;e.include(ru,t),r.include(sc,t),r.include(tc,t),rc(r),ua(r,t),n.main.add(`forwardLinearDepthToReadShadow();`),r.uniforms.add(ac,uc,n.uniforms.get(`localOrigin`)).code.add(F`vec4 evaluateSceneLightingFragment(vec3 vpos, vec3 normal, vec4 albedo) {
vec3 posWorld = vpos + localOrigin;
float additionalAmbientScale = additionalDirectedAmbientLight(posWorld);
float shadow = readFragmentShadow(additionalAmbientScale);
float ssao = evaluateAmbientOcclusionInverse();
vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
vec3 viewDirection = normalize(vpos - cameraPosition);
return vec4(
evaluateSceneLighting(normal, albedo.rgb, shadow, 1.0 - ssao, additionalLight, viewDirection, normal),
albedo.a);
}`)}function au(e){e.vertex.code.add(`#define noPerspectiveWrite(x, w) (x * w)`)}function ou(e){e.fragment.code.add(`#define noPerspectiveRead(x) (x * gl_FragCoord.w)`)}var su=x();function cu(e,t){if(!t.stippleEnabled){e.fragment.code.add(F`float getStippleAlpha(float lineWidth) { return 1.0; }
void discardByStippleAlpha(float stippleAlpha, float threshold) {}
vec4 blendStipple(vec4 color, float stippleAlpha) { return color; }`);return}let n=!(t.draped&&t.stipplePreferContinuous),{vertex:r,fragment:i}=e;t.draped||(ua(r,t),r.uniforms.add(new gr(`worldToScreenPerDistanceRatio`,({camera:e})=>1/e.screenPixelSizePerDistance)).code.add(F`float computeWorldToScreenRatio(vec3 segmentCenter) {
float segmentDistanceToCamera = length(segmentCenter - cameraPosition);
return worldToScreenPerDistanceRatio / segmentDistanceToCamera;
}`)),e.varyings.add(`vStippleDistance`,`float`),e.varyings.add(`vStippleLimitsAndCaps`,`vec4`),e.varyings.add(`vStipplePatternStretch`,`float`),r.code.add(F`
    float discretizeStippleDistanceToScreenRatio(float stippleDistanceToScreenRatio) {
      float step = ${F.float(uu)};

      float discreteStippleDistanceToScreenRatio = log(stippleDistanceToScreenRatio);
      discreteStippleDistanceToScreenRatio = ceil(discreteStippleDistanceToScreenRatio / step) * step;
      discreteStippleDistanceToScreenRatio = exp(discreteStippleDistanceToScreenRatio);
      return discreteStippleDistanceToScreenRatio;
    }
  `),_r(r),r.code.add(F`
    vec2 computeStippleDistanceLimits(float startPseudoScreen, float segmentLengthPseudoScreen, float segmentLengthScreen, float patternLength) {

      // First check if the segment is long enough to support fully screen space patterns.
      // Force sparse mode for segments that are very large in screen space even if it is not allowed,
      // to avoid imprecision from calculating with large floats.
      if (segmentLengthPseudoScreen >= ${n?`patternLength`:`1e4`}) {
        // Round the screen length to get an integer number of pattern repetitions (minimum 1).
        float repetitions = segmentLengthScreen / (patternLength * pixelRatio);
        float flooredRepetitions = max(1.0, floor(repetitions + 0.5));
        float segmentLengthScreenRounded = flooredRepetitions * patternLength;

        float stretch = repetitions / flooredRepetitions;

        // We need to impose a lower bound on the stretch factor to prevent the dots from merging together when there is only 1 repetition.
        // 0.75 is the lowest possible stretch value for flooredRepetitions > 1, so it makes sense as lower bound.
        vStipplePatternStretch = max(0.75, stretch);

        return vec2(0.0, segmentLengthScreenRounded);
      }
      return vec2(startPseudoScreen, startPseudoScreen + segmentLengthPseudoScreen);
    }
  `),i.uniforms.add(new oo(`stipplePatternTexture`,e=>e.stippleTexture),new P(`stipplePatternPixelSizeInv`,e=>1/lu(e))),t.stippleOffColorEnabled&&i.uniforms.add(new ln(`stippleOffColor`,e=>{var t=e.stippleOffColor;return t==null?j:t.length===4?t:ue(su,t[0],t[1],t[2],1)})),e.include(ou);let a=t.worldSized&&t.imagePattern,{usePerspectiveCorrectStipple:o}=t;o&&e.varyings.add(`vStipplePerspective`,`vec4`),a?(e.varyings.add(`vStippleV`,`float`),e.fragment.include(oc),i.code.add(F`vec4 getStippleColor(out bool isClamped) {
vec2 aaCorrectedLimits = vStippleLimitsAndCaps.xy + vec2(1.0, -1.0) / gl_FragCoord.w;
isClamped = (vStippleLimitsAndCaps.z <= 0.0 && vStippleDistance < aaCorrectedLimits.x) ||
(vStippleLimitsAndCaps.w <= 0.0 && vStippleDistance > aaCorrectedLimits.y);
float u = vStippleDistance * stipplePatternPixelSizeInv;
float v = vStippleV == -1.0 ? 0.5 : vStippleV;
return texture(stipplePatternTexture, vec2(u, v));
}
vec4 getStippleColor() {
bool ignored;
return getStippleColor(ignored);
}
float getStippleSDF() {
vec4 color = getStippleColor();
return color.a == 0.0 ? -0.5 : 0.5;
}
float getStippleAlpha(float lineWidth) {
return getStippleColor().a;
}
vec4 blendStipple(vec4 color, float stippleAlpha) {
vec4 stippleColor = getStippleColor();
int mixMode  = 1;
vec3 col = mixExternalColor(color.rgb, vec3(1.0), stippleColor.rgb, mixMode);
float opacity = mixExternalOpacity(color.a, 1.0, stippleColor.a, mixMode);
return vec4(col, opacity);
}`)):i.code.add(F`
    float getStippleSDF(out bool isClamped) {
      ${N(t.worldSized,F`
          float unclampedStippleDistance = noPerspectiveRead(vStippleDistance);
          float stippleDistancePerPixel = length(vec2(dFdx(unclampedStippleDistance), dFdy(unclampedStippleDistance)));
        `,F`float stippleDistancePerPixel = 1.0;`)}

      bool clampStart = vStippleLimitsAndCaps.z <= 0.0;
      bool clampEnd = vStippleLimitsAndCaps.w <= 0.0;
      float stippleDistance = vStippleDistance;
      if (clampStart) {
        stippleDistance = max(stippleDistance, vStippleLimitsAndCaps.x);
      }
      if (clampEnd) {
        stippleDistance = min(stippleDistance, vStippleLimitsAndCaps.y);
      }
      stippleDistance = noPerspectiveRead(stippleDistance);
      float lineSizeInv = noPerspectiveRead(vLineSizeInv);

      ${N(o,F`
          // Convert screen-space progress to progress along the 3D segment using the endpoints' inverse clip-W values.
          // This keeps dash lengths constant in world units, so farther dashes appear shorter on screen.
          vec4 stipplePerspective = noPerspectiveRead(vStipplePerspective);
          float segmentLength = stipplePerspective.y - stipplePerspective.x;
          float segmentFactor = segmentLength > 0.0 ? (stippleDistance - stipplePerspective.x) / segmentLength : 0.0;
          float interpolatedInverseW = mix(stipplePerspective.z, stipplePerspective.w, segmentFactor);
          float perspectiveFactor = segmentFactor * stipplePerspective.w / interpolatedInverseW;
          stippleDistance = mix(stipplePerspective.x, stipplePerspective.y, perspectiveFactor);
        `)}

        vec2 aaCorrectedLimits = vStippleLimitsAndCaps.xy + vec2(1.0, -1.0) * stippleDistancePerPixel / gl_FragCoord.w;
      isClamped = (clampStart && vStippleDistance < aaCorrectedLimits.x) ||
          (clampEnd && vStippleDistance > aaCorrectedLimits.y);

      float u = stippleDistance * stipplePatternPixelSizeInv * lineSizeInv;
      u = fract(u);

      float sdf = texture(stipplePatternTexture, vec2(u, 0.5)).r;

      return sdf;
    }

    float getStippleSDF() {
      bool ignored;
      return getStippleSDF(ignored);
    }

    float getStippleAlpha(float lineWidth) {
      bool isClamped;
      float stippleSDF = getStippleSDF(isClamped);
      float antiAliasedResult = clamp(stippleSDF * lineWidth + 0.5, 0.0, 1.0);
      return isClamped ? floor(antiAliasedResult + 0.5) : antiAliasedResult;
    }

    vec4 blendStipple(vec4 color, float stippleAlpha) {
      return ${t.stippleOffColorEnabled?`mix(color, stippleOffColor, stippleAlpha)`:`vec4(color.rgb, color.a * stippleAlpha)`};
    }
  `),i.code.add(F`
    float getStippleCapDistance() {
      return (getStippleSDF() * 2.0 - 1.0) * vStipplePatternStretch;
    }

    void discardByStippleAlpha(float stippleAlpha, float threshold) {
     ${N(!t.stippleOffColorEnabled,`if (stippleAlpha < threshold) { discard; }`)}
    }
  `)}function lu(e){let t=e.stipplePattern;return fs(t)?t.length:t?function(e){if(e==null)return 1;let t=function(e){return e.pattern.map(t=>Math.round(t*e.pixelRatio))}(e);return Math.floor(t.reduce((e,t)=>e+t,0))}(t)/t.pixelRatio:1}var uu=.4,du=.5,fu=r(du/2,du/2,1-du/2,1-du/2);function pu(e){return e===`cross`||e===`x`}function mu(e,t=128,n=t*du,r=0){let{data:i,parameters:a}=hu(e,t,n,r);return new es(i,a)}function hu(e,t=128,n=t*du,r=0){return{data:gu(e,t,n,r),parameters:{mipmap:!1,wrap:{s:33071,t:33071},width:t,height:t,noUnpackFlip:!0,dataType:rt.FLOAT,pixelFormat:6403,internalFormat:w.R16F,reloadable:!0}}}function gu(e,t=128,n=t*du,r=0){switch(e){case`circle`:return _u(t,n);case`square`:return ed(t,n);case`cross`:return nd(t,n,r);case`x`:return rd(t,n,r);case`kite`:return td(t,n);case`triangle`:return id(t,n);case`arrow`:return ad(t,n);default:return _u(t,n)}}function _u(e,t){let n=e/2-.5;return ud(e,cd(n,n,t/2))}function ed(e,t){return od(e,t,!1)}function td(e,t){return od(e,t,!0)}function nd(e,t,n=0){return sd(e,t,!1,n)}function rd(e,t,n=0){return sd(e,t,!0,n)}function id(e,t){return ud(e,ld(e/2,t,t/2))}function ad(e,t){let n=t/2,r=e/2,i=.8*t,a=cd(r,(e-t)/2-i,Math.sqrt(i*i+n*n)),o=ld(r,t,n);return ud(e,(e,t)=>Math.max(o(e,t),-a(e,t)))}function od(e,t,n){return n&&(t/=Math.SQRT2),ud(e,(r,i)=>{let a=r-.5*e+.25,o=-i+.5*e-.75;if(n){let e=(a+o)/Math.SQRT2;o=(o-a)/Math.SQRT2,a=e}return Math.max(Math.abs(a),Math.abs(o))-.5*t})}function sd(e,t,n,r=0){t-=r,n&&(t*=Math.SQRT2);let i=.5*t;return ud(e,(t,a)=>{let o=t-.5*e,s=-a+.5*e-1,c;if(n){let e=(o+s)/Math.SQRT2;s=(s-o)/Math.SQRT2,o=e}return o=Math.abs(o),s=Math.abs(s),c=o>s?o>i?Math.sqrt((o-i)*(o-i)+s*s):s:s>i?Math.sqrt(o*o+(s-i)*(s-i)):o,c-=r/2})}function cd(e,t,n){return(r,i)=>{let a=r-e,o=i-t;return Math.sqrt(a*a+o*o)-n}}function ld(e,t,n){let r=Math.sqrt(t*t+n*n);return(i,a)=>{let o=Math.abs(i-e)-n,s=a-e+t/2+.75,c=(t*o+n*s)/r,l=-s;return Math.max(c,l)}}function ud(e,t){let n=new Float32Array(e*e);for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=i+e*r;n[a]=t(i,r)/e}return n}var dd=.25;function fd(e,t){let n=e.vertex,r=t.hasScreenSizePerspective,i=t.worldSized,a=i&&!t.draped;_r(n),n.constants.add(`markerSizePerLineWidth`,`float`,10),n.uniforms.add(new P(`markerScale`,({markerScale:e})=>e)),i&&n.uniforms.add(new gr(`groundMetersToScreenRatio`,e=>1/(e.screenToPlanarDistanceRatio*e.planarDistanceToGroundRatio))),n.code.add(F`float getScreenMarkerSize(float lineWidth) {
return markerScale * markerSizePerLineWidth * lineWidth;
}`),n.code.add(N(a,F`
        float getLineWidth(vec3 pos) {
          float size = getSize(${N(r,`pos`)});
          float metersPerScreenPixel = max(-pos.z, nearFar[0]) * metersPerRenderUnit * screenPixelSizePerDistance;
          return max(size / metersPerScreenPixel, 1.0) * pixelRatio;
        }
    `,F`
        float getLineWidth(${N(t.lineWidthRequiresPosition,`vec3 pos`)}) {
          float size = max(getSize(${N(r,`pos`)}), 1.0);
          return ${N(i,`size * pixelRatio * groundMetersToScreenRatio`,`size * pixelRatio`)};
        }
    `)),a?n.uniforms.add(pn,hn,ha):n.uniforms.add(gn),n.code.add(N(a,F`
        float getWorldMarkerSize(vec3 pos) {
          return markerScale * markerSizePerLineWidth * getSize(${N(r,`pos`)}) * 0.5 / metersPerRenderUnit;
        }
      `,F`
        float getWorldMarkerSize(vec3 pos) {
          float distanceToCamera = length(pos);
          float screenToWorldRatio = renderPixelSizePerDistance * distanceToCamera * 0.5;
          return getScreenMarkerSize(getLineWidth(${N(r,`pos`)})) * screenToWorldRatio;
        }
      `)),n.constants.add(`maxSegmentLengthFraction`,`float`,.45),n.code.add(N(a,F`bool areWorldMarkersHidden(vec3 pos, vec3 other) {
return getWorldMarkerSize(pos) > maxSegmentLengthFraction * length(pos - other);
}`,F`
        bool areWorldMarkersHidden(vec3 pos, vec3 other) {
          vec3 midPoint = mix(pos, other, 0.5);
          float distanceToCamera = length(midPoint);
          float screenToWorldRatio = renderPixelSizePerDistance * distanceToCamera * 0.5;
          float worldMarkerSize = getScreenMarkerSize(getLineWidth(${N(r,`pos`)})) * screenToWorldRatio;
          float segmentLen = length(pos - other);
          return worldMarkerSize > maxSegmentLengthFraction * segmentLen;
        }
      `))}var pd=oe(1),md=oe(1);function hd(e,t){let{animation:n}=t,{varyings:r,vertex:i,fragment:a}=e;r.add(`vTimeStamp`,`float`),r.add(`vFirstTime`,`float`),r.add(`vLastTime`,`float`),r.add(`vTransitionType`,`float`),i.main.add(F`vTimeStamp = animatedAlphaTimeStamps.x;
vFirstTime = animatedAlphaTimeStamps.y;
vLastTime = animatedAlphaTimeStamps.z;
vTransitionType = animatedAlphaTimeStamps.w;`),n===3&&a.constants.add(`decayRate`,`float`,2.3),a.code.add(F`
    float getTrailOpacity(float x) {
      if (x < 0.0) {
        return 0.0;
      }

      ${function(e){switch(e){case 2:return`return x >= 0.0 && x <= 1.0 ? 1.0 : 0.0;`;case 3:return`float cutOff = exp(-decayRate);
        return (exp(-decayRate * x) - cutOff) / (1.0 - cutOff);`;default:return`return 1.0;`}}(n)}
    }`),a.uniforms.add(new P(`timeElapsed`,e=>e.timeElapsed),new P(`trailLength`,e=>e.trailLength),new P(`speed`,e=>e.animationSpeed),new dn(`startEndTime`,e=>_(gd,e.startTime,e.endTime))),a.constants.add(`fadeInTime`,`float`,md),a.constants.add(`fadeOutTime`,`float`,pd),a.constants.add(`incomingTransition`,`int`,0),a.constants.add(`outgoingTransition`,`int`,2),a.code.add(F`float fadeIn(float x) {
return smoothstep(0.0, fadeInTime, x);
}
float fadeOut(float x) {
return isinf(fadeOutTime) ? 1.0 : smoothstep(fadeOutTime, 0.0, x);
}
void updateAlphaIf(inout float alpha, bool condition, float newAlpha) {
alpha = condition ? min(alpha, newAlpha) : alpha;
}
float animatedAlpha() {
float startTime = startEndTime[0];
float endTime = startEndTime[1];
float totalTime = vLastTime - vFirstTime;
float actualFadeOutTime = min(fadeOutTime * speed, trailLength);
float longStreamlineThreshold = (fadeInTime + 1.0) * speed + actualFadeOutTime;
bool longStreamline = totalTime > longStreamlineThreshold;
float totalTimeWithFadeOut = longStreamline && actualFadeOutTime != trailLength ? totalTime : totalTime + actualFadeOutTime;
float fadeOutStartTime = longStreamline ? totalTime - actualFadeOutTime : totalTime;
float originTime =  -vFirstTime;
float actualEndTime = int(vTransitionType) == outgoingTransition ? min(endTime, startTime + vLastTime / speed) : endTime;
if (speed == 0.0) {
float alpha = getTrailOpacity((totalTimeWithFadeOut - (vTimeStamp - vFirstTime)) / trailLength);
updateAlphaIf(alpha, !isinf(actualEndTime), fadeOut(timeElapsed - actualEndTime));
updateAlphaIf(alpha, true, fadeIn(timeElapsed - startTime));
return alpha;
}
float relativeStartTime = mod(startTime, totalTimeWithFadeOut);
float shiftedTimeElapsed = timeElapsed - relativeStartTime + originTime;
float headRelativeToFirst = mod(shiftedTimeElapsed * speed, totalTimeWithFadeOut);
float vRelativeToHead = headRelativeToFirst - originTime - vTimeStamp;
float vAbsoluteTime = timeElapsed - vRelativeToHead / speed;
if (startTime > timeElapsed) {
return 0.0;
}
float alpha = getTrailOpacity(vRelativeToHead / trailLength);
updateAlphaIf(alpha, true, fadeIn(timeElapsed - startTime));
updateAlphaIf(alpha, !isinf(actualEndTime), fadeOut(timeElapsed - actualEndTime));
updateAlphaIf(alpha, int(vTransitionType) != incomingTransition, step(startTime, vAbsoluteTime));
updateAlphaIf(alpha, headRelativeToFirst > fadeOutStartTime, fadeOut((headRelativeToFirst - fadeOutStartTime) / speed));
alpha *= fadeIn(vTimeStamp - vFirstTime);
return alpha;
}`)}var gd=b();function _d(e){switch(e.elementType){case`float`:switch(e.elementCount){case 1:return F`float`;case 2:return F`vec2`;case 3:return F`vec3`;case 4:return F`vec4`;case 9:return F`mat3`;default:e.elementCount}break;case`int`:switch(e.elementCount){case 1:return F`int`;case 2:return F`ivec2`;case 3:return F`ivec3`;case 4:return F`ivec4`;case 9:throw Error(`Invalid element count 9 for type int`);default:e.elementCount}break;case`uint`:switch(e.elementCount){case 1:return F`uint`;case 2:return F`uvec2`;case 3:return F`uvec3`;case 4:return F`uvec4`;case 9:throw Error(`Invalid element count 9 for type uint`);default:e.elementCount}break;default:e.elementType}throw Error(`unsupported field`)}var ef=new gr(`constNaN`,()=>NaN,{supportsNaN:!0}),tf=class extends ao{constructor(e){super(),this.supportNaN=e}};t([M()],tf.prototype,`supportNaN`,void 0);function nf(e,t){let n=t?.supportNaN;n&&(e.uniforms.add(ef),e.code.add(F`bool bitsEncodeFloat16NaN(highp uint bits) {
const highp uint nanExponent = 0x00007c00u;
highp uint exponent = bits & nanExponent;
highp uint mantissa = bits & 0x000003ffu;
return exponent == nanExponent && mantissa != 0u;
}`)),e.code.add(F`
    mediump float unpackHalf1x16(highp uint bits) {
      ${N(n,F`
        if (bitsEncodeFloat16NaN(bits)) {
          return constNaN;
        }`)}
      return unpackHalf2x16(bits).x;
    }`),e.code.add(F`
    mediump vec2 unpackHalf2x16NaNSupport(highp uint bits) {
      vec2 result = unpackHalf2x16(bits);
      ${N(n,F`
        if (bitsEncodeFloat16NaN(bits)) {
          result.x = constNaN;
        }
        if (bitsEncodeFloat16NaN(bits >> ${F.uint(mf[2])})) {
          result.y = constNaN;
        }
        `)}
      return result;
    }`)}function rf(e,t){let n=t?.supportNaN;n&&(e.uniforms.add(ef),e.code.add(F`bool bitsEncodeFloat32NaN(highp uint bits) {
const highp uint nanExponent = 0x7f800000u;
highp uint exponent = bits & nanExponent;
highp uint mantissa = bits & 0x007fffffu;
return exponent == nanExponent && mantissa != 0u;
}`)),e.code.add(F`
    highp float unpackFloat1x32(highp uint bits) {
      ${N(n,F`
        if (bitsEncodeFloat32NaN(bits)) {
          return constNaN;
        }`)}
      return uintBitsToFloat(bits);
    }`)}function af(e){e.code.add(F`mediump int unpackInt1x16(highp uint bits) {
highp uint signExtendedBits = (bits & 0x8000u) != 0u ? (bits | 0xffff0000u) : bits;
return int(signExtendedBits);
}`)}function of(e,t){let{fieldType:n}=e;return`${(0,ff[n])(function(e,t){let{byteOffset:n,byteSize:r}=e,i=t.channelByteStride,a=t.byteStride,o=Math.ceil(r/pf),s=gf[t.channels],c=[];for(let e=0;e<o;++e){let t=e*pf,o=n+t,l=r-t,u=Math.min(l,pf),d=0,f=[];for(;d<u;){let e=o+d,t=Math.floor(e/a),n=e%a,r=Math.floor(n/i),c=n%i,l=i-c,p=u-d,m=Math.min(l,p),h=F`texel${F.int(t)}${s[r]}`,g=m===4?``:F` & ${F.hexuint(hf[m])}`,_=c===0?``:F` >> ${F.uint(mf[c])}`,v=F`((${h}${_})${g})`,j=d===0?``:F` << ${F.uint(mf[d])}`,b=F`(${v})${j}`;f.push(b),d+=m}c.push(F`(${f.join(` | `)})`)}return c}(e,t))}`}function sf(e,t){let n=[];for(let t of e){let e=F`unpackFloat1x32(${t})`;n.push(e)}return n.join(t)}var cf=e=>F`${e[0]}`,lf=e=>F`uvec4(${e.join(`, `)})`,uf=e=>F`${e[0]}`,df=e=>{let t=e[0],n=F`uvec4(${F.uint(mf[0])}, ${F.uint(mf[1])}, ${F.uint(mf[2])}, ${F.uint(mf[3])})`,r=F`uvec4(${F.hexuint(hf[1])})`;return F`((uvec4(${t}) >> ${n}) & ${r})`},ff={u8:uf,u32:cf,vec4u32:lf,unorm8:e=>F`(float(${uf(e)})/${F.float(255)})`,vec4unorm8:e=>F`(vec4(${df(e)})/${F.float(255)})`,snorm16:e=>F`unpackSnorm2x16(${e[0]}).x`,vec2snorm16:e=>F`unpackSnorm2x16(${e[0]})`,f16:e=>F`unpackHalf1x16(${e[0]})`,vec4f16:e=>F`vec4(unpackHalf2x16NaNSupport(${e[0]}), unpackHalf2x16NaNSupport(${e[1]}))`,f32:e=>F`unpackFloat1x32(${e[0]})`,vec4u8:df,vec2f32:e=>F`vec2(${sf(e,`, `)})`,vec3f32:e=>F`vec3(${sf(e,`, `)})`,vec4f32:e=>F`vec4(${sf(e,`, `)})`,mat3f32:e=>F`mat3(${sf(e,`,
`)})`},pf=4,mf=[0,8,16,24],hf=[0,255,65535,0xffffff,0xffffffff],gf={1:[F``],2:[F`.x`,F`.y`],4:[F`.x`,F`.y`,F`.z`,F`.w`]},_f=new tf(!0),ep=new tf(!1),tp=class{constructor(e,t){this._shader=e,this._namespace=t,this._used=new Map}getItemSuffix(e){return e===0?``:`${e<0?`Minus`:`Plus`}${Math.abs(e)}`}getItemDataName(e=0){return`${this._namespace}ItemData${this.getItemSuffix(e)}`}getStructName(e=0){return`${this._namespace}TextureBackedBufferItemData${this.getItemSuffix(e)}`}getFetchName(e=0){return`${this._namespace}fetchTextureBackedBufferItemData${this.getItemSuffix(e)}`}getStrideName(){return`${this._namespace}tbbStride`}getTextureAttribute(e,t=0){let n=this._used,r=this.getItemDataName(t),i=n.get(t);return i??(i=new Set,n.set(t,i)),i.add(e),F`${r}.${e}`}generateVertexCode(e){let{_shader:t,_used:n}=this,r=new ns(t.vertex);for(let t of n.keys())this._generateFetchFunction(t,r,e);return r.generateSource()}generateVertexMainCode(e){let{_shader:t,_used:n}=this,r=new ns(t.vertex);for(let t of n.keys())this._generateFetchFunctionCall(t,r,e);return r.generateSource()}_generateFetchFunctionCall(e,t,n){let{itemIndexExpression:r}=n,i=this._used.get(e);if(i==null||i.size===0)return;let a=this.getItemDataName(e),o=this.getFetchName(e);t.add(F`${a} = ${o}(${r});`)}_getIndexOffset(e=0){return e===0?F``:F`${e<0?`-`:`+`}${F.uint(Math.abs(e))}`}_generateFetchFunction(e,t,n){let{bufferUniform:r,layout:i}=n,{texelFormatInfo:a}=i,o=this._used.get(e);if(o==null||o.size===0)return;let s=this.getStrideName(),c=this.getStructName(e),l=this.getItemDataName(e),u=this.getFetchName(e),d=this._getIndexOffset(e),f=[];for(let e of i.fields.values())o.has(e.name)&&f.push(e);if(f.length===0)return;let p=[];for(let e=0;e<i.texelStride;++e)p.push(!1);for(let e of f)for(let t=0;t<e.numTexels;++t)p[e.startTexel+t]=!0;t.add(F`
  struct ${c} {`);for(let e of f)t.add(F`\t${_d(e)} ${e.name};`);t.add(F`};`),t.add(F`\n${c} ${u}( highp uint baseIndex ) {
    ${c} itemData;
    highp uint index = (baseIndex${d}) * ${s};
    highp uint rowWidth = uint(textureSize(${r.name}, 0).x);
    int coordX = int(index % rowWidth);
    int coordY = int(index / rowWidth);\n`);let m=rp[a.channels],h=ip[a.channels];for(let e=0;e<p.length;++e)p[e]!==!1&&t.add(F`highp ${m} texel${F.int(e)} = texelFetch(${r.name}, ivec2(coordX + ${F.int(e)}, coordY), 0)${h};`);for(let e of f)t.add(F`itemData.${e.name} = ${of(e,a)};`);t.add(F`return itemData;\n}`),t.add(F`${c} ${l};`)}},np=class{constructor(e){this._parameters=e,this.moduleId=s(),this.namespace=`_tbb_${this.moduleId}_`}createBuilder(e,t){let n=null,r=e=>{n=this._buildTextureBackedBufferShaderCode(e)};return t?e.include(r,t):e.include(r),I(n!=null,`Valid builder expected.`),n}_buildTextureBackedBufferShaderCode(e){let{namespace:t,_parameters:n}=this,{bufferUniform:r,layout:i}=n,a=n.enableNaNSupport?_f:ep,{vertex:o}=e,s=new tp(e,t);o.include(rf,a),o.include(nf,a),o.include(af);let c=s.getStrideName(),l=s.getStructName(),u=s.getFetchName(),d=s.getItemDataName();for(let e of[c,l,u,d])I(e.length<1024,`Identifiers do not have a valid length`);return o.constants.add(c,`uint`,i.texelStride),o.uniforms.add(r),o.code.add(()=>s.generateVertexCode(n)),o.main.add(()=>s.generateVertexMainCode(n)),s}},rp={1:F`uint`,2:F`uvec2`,4:F`uvec4`},ip={1:F`.x`,2:F`.xy`,4:``},ap=class extends co{constructor(e,t){super(e,`usampler2D`,2,(n,r,i)=>n.bindTexture(e,t(r,i)))}};function op(e){return go().u32(`textureElementIndex`,{integer:!0}).vec2f16(`lineParameters`)}var sp=[{type:`vec3f32`,name:`position`},{type:`f32`,name:`u0`}];function cp(e){let t=[...sp];return e.hasVVColor?t.push({type:`f32`,name:`colorFeatureAttribute`}):t.push({type:`vec4unorm8`,name:`color`}),e.hasVVSize?t.push({type:`f32`,name:`sizeFeatureAttribute`}):t.push({type:`f32`,name:`size`}),e.hasVVOpacity&&t.push({type:`f32`,name:`opacityFeatureAttribute`}),fn()&&t.push({type:`vec4unorm8`,name:`olidColor`}),e.hasAnimation&&t.push({type:`vec4f16`,name:`timeStamps`}),new pc(t)}var lp=new ap(`componentTextureBuffer`,e=>e.textureBuffer),up=1;function dp(e){let t=new ts,{attributes:n,varyings:r,vertex:i,fragment:a}=t,{applyMarkerOffset:o,draped:s,shadingEnabled:c,output:l,capType:u,stippleEnabled:d,falloffEnabled:f,wireframe:p,innerColorEnabled:m,hasAnimation:h,hasScreenSizePerspective:g,worldSized:_,imagePattern:v,useFlatJoinVarying:j}=e,b=u===2,x=d&&b,S=f||x,C=d||b,w=_&&!s,T=e.usePerspectiveCorrectStipple,E=function(e){return new np({layout:cp(e),itemIndexExpression:`textureElementIndex`,bufferUniform:lp})}(e).createBuilder(t,e);i.inputs.add(`position`,()=>E.getTextureAttribute(`position`)),e.hasVVSize?i.inputs.add(`sizeFeatureAttribute`,()=>E.getTextureAttribute(`sizeFeatureAttribute`)):i.inputs.add(`size`,()=>E.getTextureAttribute(`size`)),e.hasVVOpacity&&i.inputs.add(`opacityFeatureAttribute`,()=>E.getTextureAttribute(`opacityFeatureAttribute`)),e.hasVVColor?i.inputs.add(`colorFeatureAttribute`,()=>E.getTextureAttribute(`colorFeatureAttribute`)):i.inputs.add(`color`,()=>E.getTextureAttribute(`color`)),a.include(ic),t.include(_l,e),t.include(cu,e),l===11?(t.varyings.add(`objectAndLayerIdColorVarying`,`vec4`),i.code.add(F`
      vec4 getOlidColor() {
        return ${E.getTextureAttribute(`olidColor`)};
      }

      void forwardObjectAndLayerIdColor() {
        objectAndLayerIdColorVarying = getOlidColor();
      }
    `),a.code.add(F`void outputObjectAndLayerIdColor() {
fragColor = objectAndLayerIdColorVarying;
}`)):(i.code.add(F`void forwardObjectAndLayerIdColor() {}`),a.code.add(F`void outputObjectAndLayerIdColor() {}`));let ee=o&&!s;if(ee&&t.include(fd,e),ga(i,e),s&&(_||d)){let e=_?`groundMetersToScreenRatio`:`planarDistanceToScreenRatio`;i.uniforms.add(new gr(e,e=>1/(e.screenToPlanarDistanceRatio*(_?e.planarDistanceToGroundRatio:1))))}return w&&i.uniforms.add(hn,ha),i.uniforms.add(_n,pn,mn,new P(`miterLimit`,e=>e.join===`miter`?e.miterLimit:0)),i.constants.add(`LARGE_HALF_FLOAT`,`float`,65500),i.constants.add(`EPS`,`float`,.001),i.constants.add(`NUM_JOIN_SUBDIVISIONS`,`float`,e.numJoinSubdivisions),n.add(`textureElementIndex`,`uint`),n.add(`lineParameters`,`vec2`),r.add(`vColor`,`vec4`),r.add(`vpos`,`vec3`,{invariant:!0}),r.add(`vLineDistance`,`float`),r.add(`vLineWidth`,`float`),j?r.add(`vIsInsideJoin`,`int`,{flat:!0}):r.add(`vIsInsideJoin`,`float`),r.add(`vStretchFactor`,`float`),r.add(`vJoinCenterLineSDFs`,`vec2`),w&&r.add(`vJoinLineWidths`,`vec2`),r.add(`vSubdivisionFactor`,`float`),d&&r.add(`vLineSizeInv`,`float`),S&&r.add(`vLineDistanceNorm`,`float`),b&&(r.add(`vSegmentSDF`,`float`),r.add(`vReverseSegmentSDF`,`float`)),i.code.add(F`vec3 perpendicular(vec3 v) {
return vec3(v.y, -v.x, 0.0);
}
float nearPlaneInterpolationFactor(float nearPlaneDistance, vec4 start, vec4 end) {
return (-nearPlaneDistance - start.z) / (end.z - start.z);
}
vec3 rotateZ(vec3 v, float a) {
float s = sin(a);
float c = cos(a);
mat2 m = mat2(c, -s, s, c);
return vec3(m * v.xy, v.z);
}`),i.code.add(F`vec4 projectAndScale(vec4 pos) {
vec4 posNdc = proj * pos;
posNdc.xy *= viewport.zw / posNdc.w;
posNdc.z /= posNdc.w;
return posNdc;
}`),i.code.add(F`
    void clip(
      inout vec4 pos,
      inout vec4 prev,
      inout vec4 next,
      ${N(T,F`inout float u0, inout float prevU0, inout float nextU0,`)}
      bool isStartVertex
    ) {
      float adjustedNearPlaneDistance = nearFar[0] * 0.99;

      if (pos.z > -nearFar[0]) {
        // Current position behind near plane, so we need to clip
        if (!isStartVertex) {
          if (prev.z < -nearFar[0]) {
            // Previous position in front of near plane
            float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, prev, pos);
            ${N(T,F`u0 = mix(prevU0, u0, clipFactor); nextU0 = u0;`)}
            pos = mix(prev, pos, clipFactor);
            next = pos;
          } else {
            pos = vec4(0.0, 0.0, 0.0, 1.0);
          }
        } else {
          if (next.z < -nearFar[0]) {
            // Next position in front of near plane
            float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, pos, next);
            ${N(T,F`u0 = mix(u0, nextU0, clipFactor); prevU0 = u0;`)}
            pos = mix(pos, next, clipFactor);
            prev = pos;
          } else {
            pos = vec4(0.0, 0.0, 0.0, 1.0);
          }
        }
      } else {
        // Current position visible
        if (prev.z > -nearFar[0]) {
          // Previous position behind near plane
          float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, pos, prev);
          ${N(T,F`prevU0 = mix(u0, prevU0, clipFactor);`)}
          prev = mix(pos, prev, clipFactor);
        }

        if (next.z > -nearFar[0]) {
          // Next position behind near plane
          float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, next, pos);
          ${N(T,F`nextU0 = mix(nextU0, u0, clipFactor);`)}
          next = mix(next, pos, clipFactor);
        }
      }
    }
  `),_r(i),i.constants.add(`aaWidth`,`float`,1),a.constants.add(`aaWidth`,`float`,1),i.main.add(F`
    vec3 position = ${E.getTextureAttribute(`position`)};
    float u0 = ${E.getTextureAttribute(`u0`)};
    ${N(_,F`
        float prevU0 = ${E.getTextureAttribute(`u0`,-1)};
        float nextU0 = ${E.getTextureAttribute(`u0`,1)};
        ${N(!s,F`
            u0 *= metersPerRenderUnit;
            prevU0 *= metersPerRenderUnit;
            nextU0 *= metersPerRenderUnit;
          `)}
      `)}

    // unpack values from vertex type
    float vertexType = abs(lineParameters.y);
    ${N(!j,F`
      bool isInsideJoin = vertexType > 8.0;
      vertexType -= isInsideJoin ? 8.0 : 0.0;
    `)}
    float lineSide = sign(lineParameters.y);
    bool isStartVertex = vertexType == 2.0 || vertexType == 4.0;
    vec3 prevPosition = ${E.getTextureAttribute(`position`,-1)};
    vec3 nextPosition = ${E.getTextureAttribute(`position`,1)};

    // Check for special value of lineParameters.y which is used by the Renderer when graphics are removed before the
    // VBO is recompacted. If this is the case, then we just project outside of clip space.
    if (lineParameters.y == 0.0) {
      gl_Position = ${ds};
    }
    else {
      vec4 pos  = view * vec4(position, 1.0);
      vec4 prev = view * vec4(prevPosition, 1.0);
      vec4 next = view * vec4(nextPosition, 1.0);

      bool isJoin = vertexType < 3.0;
  `),ee&&i.main.add(F`vec4 other = isStartVertex ? next : prev;
bool markersHidden = areWorldMarkersHidden(pos.xyz, other.xyz);
if (!isJoin && !markersHidden) {
pos.xyz += normalize(other.xyz - pos.xyz) * getWorldMarkerSize(pos.xyz) * 0.5;
}`),t.include(au),w&&i.code.add(F`vec2 computePerspectiveInnerJoin(
vec2 leftDirection,
vec2 rightDirection,
float leftLength,
float rightLength,
float previousWidth,
float currentWidth,
float nextWidth,
float lineSide,
bool isStartVertex
) {
vec2 leftNormal = vec2(leftDirection.y, -leftDirection.x) * lineSide;
vec2 rightNormal = vec2(rightDirection.y, -rightDirection.x) * lineSide;
vec2 segmentOffset = (isStartVertex ? rightNormal : leftNormal) * currentWidth;
if (min(leftLength, rightLength) <= EPS) {
return segmentOffset;
}
vec2 leftEdge = leftDirection + leftNormal * ((currentWidth - previousWidth) / leftLength);
vec2 rightEdge = rightDirection + rightNormal * ((nextWidth - currentWidth) / rightLength);
vec2 offset = (rightNormal - leftNormal) * currentWidth;
float determinant = leftEdge.x * rightEdge.y - leftEdge.y * rightEdge.x;
float determinantScale = length(leftEdge) * length(rightEdge);
const float parallelTolerance = EPS * EPS;
if (!(abs(determinant) > parallelTolerance * determinantScale)) {
return segmentOffset;
}
float leftDistance = (offset.x * rightEdge.y - offset.y * rightEdge.x) / determinant;
float rightDistance = (offset.x * leftEdge.y - offset.y * leftEdge.x) / determinant;
if (!(leftDistance >= -leftLength && leftDistance <= 0.0 &&
rightDistance >= 0.0 && rightDistance <= rightLength)) {
return segmentOffset;
}
return leftNormal * currentWidth + leftDistance * leftEdge;
}`),w&&i.code.add(F`float perspectiveWidthAtOffset(vec2 offset, vec2 segment, float widthAtOrigin, float widthChange) {
float segmentFraction = dot(offset, segment) / max(dot(segment, segment), EPS * EPS);
return widthAtOrigin + segmentFraction * widthChange;
}`),i.code.add(F`
    vec2 computeJoinAndCapDisplacement(
      bool isJoin,
      bool isStartVertex,
      inout vec3 left,
      inout vec3 right,
      float lineSide,
      float lineWidth,
      ${N(w,`vec2 neighborWidths,`)}
      float subdivisionFactor,
      float perspectiveDivisor
    ) {
      float leftLen = length(${N(w,F`left.xy`,F`left`)});
      float rightLen = length(${N(w,F`right.xy`,F`right`)});
      left = leftLen > EPS ? left / leftLen : vec3(0.0);
      right = rightLen > EPS ? right / rightLen : vec3(0.0);

      vec3 capDisplacementDir = vec3(0.0);
      vec3 joinDisplacementDir = vec3(0.0);
      float displacementLen = lineWidth;
      float miterDisplacementLen = lineWidth;
      float innerDisplacementLen = lineWidth;
      bool isOutside = false;
      ${N(w,`vec2 innerDisplacement = vec2(0.0);`)}

      if (isJoin) {
        // Determine if the vertex is on the outside or inside of the join.
        isOutside = (left.x * right.y - left.y * right.x) * lineSide > 0.0;

        // Compute the miter join position first.
        ${N(w,F`
            vec2 bisector = left.xy + right.xy;
            vec2 segmentDirection = isStartVertex ? right.xy : left.xy;
            vec3 joinDirection = vec3(length(bisector) > EPS ? normalize(bisector) : segmentDirection, 0.0);
            joinDisplacementDir = perpendicular(joinDirection);

            if (leftLen > EPS && rightLen > EPS) {
              float nDotSeg = dot(joinDisplacementDir, left);
              displacementLen /= length(nDotSeg * left.xy - joinDisplacementDir.xy);
              miterDisplacementLen = displacementLen;
            }

            innerDisplacement = computePerspectiveInnerJoin(
              left.xy, right.xy, leftLen, rightLen,
              neighborWidths.x, lineWidth, neighborWidths.y,
              isOutside ? -lineSide : lineSide, isStartVertex
            );
            innerDisplacementLen = length(innerDisplacement);
          `,F`
            vec3 joinDirection = normalize(left + right);
            joinDisplacementDir = perpendicular(joinDirection);

            if (leftLen > EPS && rightLen > EPS) {
              float nDotSeg = dot(joinDisplacementDir, left);
              displacementLen /= length(nDotSeg * left - joinDisplacementDir);
              miterDisplacementLen = displacementLen;
              innerDisplacementLen = min(displacementLen, min(leftLen, rightLen) / abs(nDotSeg));

              // Limit displacement of inner vertices.
              if (!isOutside) {
                displacementLen = innerDisplacementLen;
              }
            }
          `)}

        // Compute stretch compensation for feathering.
        ${N(j,F`
          if (subdivisionFactor > 0.0) {
            vIsInsideJoin = 1;
          }
        `)}
        vSubdivisionFactor = isOutside ? subdivisionFactor : 0.5;

        if (miterDisplacementLen > miterLimit * lineWidth) {
          vec2 leftScreenDir = left.xy;
          vec2 rightScreenDir = right.xy;
          float leftScreenLen = length(leftScreenDir);
          float rightScreenLen = length(rightScreenDir);

          if (leftScreenLen > EPS && rightScreenLen > EPS) {
            leftScreenDir /= leftScreenLen;
            rightScreenDir /= rightScreenLen;

            /**
             * Feathering AA needs special considerations on join triangles because these can get stretched a lot at acute angles.
             * We use the triangle height to determine by how much they get stretched.
             */
            float theta = acos(clamp(dot(leftScreenDir, rightScreenDir), -1.0, 1.0));
            /**
             * The argument of cos here is half the angle of a join triangle.
             * We start with one triangle, and every subdivision adds another triangle.
             */
            float subdividedTriangleHeight = (innerDisplacementLen + lineWidth) * cos(theta / (2.0 + 2.0 * NUM_JOIN_SUBDIVISIONS));
            float bevelTriangleHeight = innerDisplacementLen + lineWidth * cos(theta * 0.5);
            float triangleHeight = NUM_JOIN_SUBDIVISIONS > 0.0 ? subdividedTriangleHeight : bevelTriangleHeight;
            vStretchFactor = noPerspectiveWrite(max(triangleHeight / (2.0 * lineWidth), 1.0), perspectiveDivisor);
          }
        }

        if (isOutside && displacementLen > miterLimit * lineWidth) {
          ${N(e.roundJoins,F`
              vec3 startDir = perpendicular(leftLen < EPS ? right : left);
              vec3 endDir = perpendicular(rightLen < EPS ? left : right);
              float factor = ${d?F`min(1.0, subdivisionFactor * ((NUM_JOIN_SUBDIVISIONS + 1.0) / NUM_JOIN_SUBDIVISIONS))`:F`subdivisionFactor`};

              float rotationAngle = acos(clamp(dot(startDir.xy, endDir.xy), -1.0, 1.0));
              joinDisplacementDir = rotateZ(startDir, -lineSide * factor * rotationAngle);
            `,F`
              /**
               * Convert to bevel join if miterLimit is exceeded.
               * Here vertices with a subdivisionFactor > 0 are either START vertices or
               * an additional END vertex to fix line pattern interpolation.
               * The additional vertex is considered to be the END of the previous segment.
               * However, it is pushed to the position of the START of the next segment,
               * so that the entire bevel join will be part of the first segment, pattern-wise.
               */
              vec3 startDir = perpendicular(leftLen < EPS ? right : left);
              vec3 endDir = perpendicular(rightLen < EPS ? left : right);

              ${N(d,F`joinDisplacementDir = (isStartVertex || subdivisionFactor > 0.0) ? endDir : startDir;`,F`joinDisplacementDir = mix(startDir, endDir, subdivisionFactor);`)}
            `)}
          displacementLen = lineWidth;
        }
      } else {
        joinDisplacementDir = perpendicular(isStartVertex ? right : left);
        ${u===0?``:F`capDisplacementDir = vec3((isStartVertex ? -right : left).xy, 0.0);`}
      }

      ${N(w,F`
        if (isJoin && !isOutside) {
          return innerDisplacement;
        }
      `)}
      return (joinDisplacementDir.xy * lineSide + capDisplacementDir.xy) * displacementLen;
    }
  `),i.main.add(F`
      clip(pos, prev, next, ${N(T,F`u0, prevU0, nextU0,`)} isStartVertex);

      vec3 clippedPos = pos.xyz;
      vec3 clippedCenter = mix(pos.xyz, isStartVertex ? next.xyz : prev.xyz, 0.5);

      pos = projectAndScale(pos);
      next = projectAndScale(next);
      prev = projectAndScale(prev);

      vec3 left = (pos.xyz - prev.xyz);
      vec3 right = (next.xyz - pos.xyz);

      float lineSize = getSize(${N(g,`clippedPos`)});
      ${N(d&&g,`float patternLineSize = getSize(clippedCenter);`)}
      ${N(d&&!g,`float patternLineSize = lineSize;`)}

      ${N(_,F`
          ${N(s,F`float lineSizeScreen = lineSize * groundMetersToScreenRatio;`,F`
              float widthPerInverseDepth = lineSize / (metersPerRenderUnit * screenPixelSizePerDistance);
              float lineSizeScreen = widthPerInverseDepth / max(-clippedPos.z, nearFar[0]);
            `)}
          float lineWidth = lineSizeScreen * pixelRatio + aaWidth;
        `,F`
          float lineWidth = lineSize * pixelRatio + aaWidth;
        `)}

      vLineWidth = noPerspectiveWrite(lineWidth, pos.w);
      ${d?F`vLineSizeInv = noPerspectiveWrite(1.0 / ${_?`lineSize`:`max(lineSize, 1.0)`}, pos.w);`:``}
  `),C&&i.main.add(F`
      float isEndVertex = float(!isStartVertex);
      vec3 segmentOrigin = mix(pos.xyz, prev.xyz, isEndVertex);
      vec3 segment = mix(right, left, isEndVertex);
      ${b?F`vec3 segmentEnd = mix(next.xyz, pos.xyz, isEndVertex);`:``}
    `),i.main.add(F`
    vIsInsideJoin = ${j?F`0`:F`float(isInsideJoin)`};
    vStretchFactor = 1.0;
    vSubdivisionFactor = 0.0;
    vJoinCenterLineSDFs = vec2(LARGE_HALF_FLOAT);

    ${N(w,F`
        vec2 neighborWidths = widthPerInverseDepth / max(vec2(prev.w, next.w), vec2(nearFar[0])) * pixelRatio + aaWidth;
      `)}

    vec2 displacementXY = computeJoinAndCapDisplacement(
      isJoin,
      isStartVertex,
      left,
      right,
      lineSide,
      lineWidth,
      ${N(w,`neighborWidths,`)}
      lineParameters.x,
      pos.w
    );
    ${N(w,F`
        // Feathering must use each strip's width at the displaced vertex, not at the original join.
        float leftWidth = perspectiveWidthAtOffset(displacementXY, pos.xy - prev.xy, lineWidth, lineWidth - neighborWidths.x);
        float rightWidth = perspectiveWidthAtOffset(displacementXY, next.xy - pos.xy, lineWidth, neighborWidths.y - lineWidth);
        // Match vJoinCenterLineSDFs: right first, selected when vSubdivisionFactor > 0.5.
        vJoinLineWidths = noPerspectiveWrite(vec2(rightWidth, leftWidth), pos.w);
      `)}
    vec3 segmentDirection = isStartVertex ? right : left;

    /**
     * To prevent z-fighting between layers, we also adjust the z value.
     * We want to ensure that the orientation of the final triangles is the same, regardless of the line width.
     * To do so, the below formula projects the xy displacement onto the original segment direction
     * to find the z-offset necessary so the triangle orientation is independent of the width.
     */
    float displacementZ = dot(displacementXY, segmentDirection.xy) / dot(segmentDirection.xy, segmentDirection.xy) * segmentDirection.z;
    vec3 displacement = vec3(displacementXY, displacementZ);

    float lineDistNorm = noPerspectiveWrite(lineSide, pos.w);

    vLineDistance = lineWidth * lineDistNorm;
    ${S?F`vLineDistanceNorm = lineDistNorm;`:``}

    pos.xyz += displacement;
  `),i.main.add(F`if (isJoin) {
vec2 joinCenterToVertex = displacementXY;
vec2 leftCenterlineDir = left.xy;
vec2 rightCenterlineDir = right.xy;
float leftCenterlineLen = length(leftCenterlineDir);
float rightCenterlineLen = length(rightCenterlineDir);
leftCenterlineDir = leftCenterlineLen > EPS ? leftCenterlineDir / leftCenterlineLen : vec2(1.0, 0.0);
rightCenterlineDir = rightCenterlineLen > EPS ? rightCenterlineDir / rightCenterlineLen : leftCenterlineDir;
vJoinCenterLineSDFs = noPerspectiveWrite(
vec2(
dot(vec2(rightCenterlineDir.y, -rightCenterlineDir.x), joinCenterToVertex),
dot(vec2(leftCenterlineDir.y, -leftCenterlineDir.x), joinCenterToVertex)
),
pos.w
);
}`),b&&i.main.add(F`vec2 segmentDir = normalize(segment.xy);
vSegmentSDF = noPerspectiveWrite((isJoin && isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentOrigin.xy, segmentDir)), pos.w);
vReverseSegmentSDF = noPerspectiveWrite((isJoin && !isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentEnd.xy, -segmentDir)), pos.w);`),d&&(s?i.main.add(F`float stippleDistanceToScreenRatio = ${_?`groundMetersToScreenRatio`:`planarDistanceToScreenRatio`};`):i.main.add(F`vec3 segmentCenter = mix((nextPosition + position) * 0.5, (position + prevPosition) * 0.5, isEndVertex);
float stippleDistanceToScreenRatio = computeWorldToScreenRatio(segmentCenter);`),i.main.add(F`
      float segmentLengthScreenDouble = length(segment.xy);
      float segmentLengthScreen = segmentLengthScreenDouble * 0.5;
      float discreteStippleDistanceToScreenRatio = discretizeStippleDistanceToScreenRatio(stippleDistanceToScreenRatio);
      float segmentLengthRender = ${N(_,F`abs(mix(nextU0 - u0, u0 - prevU0, isEndVertex))`,F`length(mix(nextPosition - position, position - prevPosition, isEndVertex))`)};

      ${N(!s||_,F`
          float segmentStartRender = ${N(_,F`mix(u0, prevU0, isEndVertex)`,F`mix(u0, u0 - segmentLengthRender, isEndVertex)`)};
        `)}

      vStipplePatternStretch = stippleDistanceToScreenRatio / discreteStippleDistanceToScreenRatio;
    `),s?i.main.add(F`float segmentLengthPseudoScreen = segmentLengthScreen / pixelRatio * discreteStippleDistanceToScreenRatio / stippleDistanceToScreenRatio;
float startPseudoScreen = u0 * discreteStippleDistanceToScreenRatio - mix(0.0, segmentLengthPseudoScreen, isEndVertex);`):i.main.add(F`float startPseudoScreen = segmentStartRender * discreteStippleDistanceToScreenRatio;
float segmentLengthPseudoScreen = segmentLengthRender * discreteStippleDistanceToScreenRatio;`),i.uniforms.add(new P(`stipplePatternPixelSize`,e=>lu(e))),i.main.add(F`
      float patternLength = patternLineSize * stipplePatternPixelSize;
      vec2 stippleDistanceLimits;

      ${N(_,F`
          stippleDistanceLimits = vec2(segmentStartRender, segmentStartRender + segmentLengthRender);
          vStipplePatternStretch = 1.0;

          ${N(v,F`
              // The v-coordinate used in case of an image pattern.
              bool isLeft = lineSide < 0.0;
              vStippleV = isLeft ? 0.0 : 1.0;
            `)}
        `,F`
          // Compute the coordinates at both start and end of the line segment, because we need both to clamp to in the
          // fragment shader
          stippleDistanceLimits = computeStippleDistanceLimits(startPseudoScreen, segmentLengthPseudoScreen, segmentLengthScreen, patternLength);
        `)}

      vStippleDistance = mix(stippleDistanceLimits.x, stippleDistanceLimits.y, isEndVertex);

      // Adjust the coordinate to the displaced position (the pattern is shortened/overextended on the in/outside of
      // joins)
      if (segmentLengthScreenDouble >= EPS) {
        // Project the actual vertex position onto the line segment. Note that the resulting factor is within [0..1]
        // at the original vertex positions, and slightly outside of that range at the displaced positions
        vec3 stippleDisplacement = pos.xyz - segmentOrigin;
        float stippleDisplacementFactor = dot(segment.xy, stippleDisplacement.xy) / (segmentLengthScreenDouble * segmentLengthScreenDouble);

        // Apply this offset to the actual vertex coordinate (can be screen or pseudo-screen space)
        vStippleDistance += (stippleDisplacementFactor - isEndVertex) * (stippleDistanceLimits.y - stippleDistanceLimits.x);
      }

      ${N(T,F`
          float segmentStartInverseW = 1.0 / mix(pos.w, prev.w, isEndVertex);
          float segmentEndInverseW = 1.0 / mix(next.w, pos.w, isEndVertex);
          vStipplePerspective = noPerspectiveWrite(
            vec4(stippleDistanceLimits, segmentStartInverseW, segmentEndInverseW),
            pos.w
          );
        `)}

      // Cancel out perspective-correct interpolation for screen-space stipple distances.
      vStippleLimitsAndCaps.xy = noPerspectiveWrite(stippleDistanceLimits, pos.w);
      vStippleDistance = noPerspectiveWrite(vStippleDistance, pos.w);

      // Disable stipple distance limits on caps
      vStippleLimitsAndCaps.zw = isJoin ? vec2(0.0) :
               isStartVertex ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    `)),i.main.add(F`
      // Convert back into NDC
      pos.xy = (pos.xy / viewport.zw) * pos.w;
      pos.z = pos.z * pos.w;

      vColor = getColor();
      vColor.a = noPerspectiveWrite(vColor.a, pos.w);

      ${p&&!s?`pos.z -= EPS * pos.w;`:``}

      // transform final position to camera space for slicing
      vpos = (inverseProjectionMatrix * pos).xyz;
      gl_Position = pos;
      forwardObjectAndLayerIdColor();
    }`),t.include(ri,e),t.include(ou),a.include(un),a.include(oi),a.include(ur,e),a.main.add(`discardBySlice(vpos);`),a.code.add(F`
    float lineFeatheringFactor(float lineWidth, float lineDistance) {
      /**
       * Determine whether we are inside the feathering region or not, under
       * consideration of triangle stretch and the distance to the centerline.
       */
      float stretchFactor = float(vIsInsideJoin) > 0.5 ? noPerspectiveRead(vStretchFactor) : 1.0;
      float featherWidth = 2.0;
      // Keep the filter in render-target pixels, including when its two sides overlap on a subpixel stroke.
      float featherStartDistance = lineWidth - featherWidth / stretchFactor;
      float straightLineWidth = ${w?F`noPerspectiveRead(vSubdivisionFactor > 0.5 ? vJoinLineWidths.x : vJoinLineWidths.y)`:`lineWidth`};
      float straightFeatherStartDistance = straightLineWidth - featherWidth;
      float value = abs(lineDistance);
      float feather = (value - featherStartDistance) / (lineWidth - featherStartDistance);
      vec2 joinCenterSDFs = noPerspectiveRead(vJoinCenterLineSDFs);
      float joinCenterDistance = abs(vSubdivisionFactor > 0.5 ? joinCenterSDFs.x : joinCenterSDFs.y);
      float straightFeather = (joinCenterDistance - straightFeatherStartDistance) / featherWidth;
      feather = float(vIsInsideJoin) > 0.5 ? max(feather, straightFeather) : feather;
      float coverage = min(lineWidth - aaWidth, 1.0);
      return clamp(1.0 - feather, 0.0, coverage);
    }
  `),a.main.add(F`
    float lineWidth = noPerspectiveRead(vLineWidth);
    float lineDistance = noPerspectiveRead(vLineDistance);
    ${N(S,F`float lineDistanceNorm = noPerspectiveRead(vLineDistanceNorm);`)}
  `),x&&a.main.add(F`float nominalLineWidth = lineWidth - aaWidth;`),p?a.main.add(F`vec4 albedo = vec4(1.0, 0.0, 1.0, 1.0);
vec4 finalColor = albedo;`):(b&&a.main.add(F`
        float sdf = noPerspectiveRead(min(vSegmentSDF, vReverseSegmentSDF));
        vec2 fragmentPosition = vec2(min(sdf, 0.0), lineDistance);

        float fragmentRadius = length(fragmentPosition);
        float fragmentCapSDF = (fragmentRadius - ${x?`nominalLineWidth`:`lineWidth`}) * 0.5; // Divide by 2 to transform from double pixel scale
        float capCoverage = clamp(0.5 - fragmentCapSDF, 0.0, 1.0);

        if (capCoverage < alphaCutoff) {
          discard;
        }
      `),x?a.main.add(F`vec2 stipplePosition = vec2(
min(getStippleCapDistance(), 0.0) * nominalLineWidth,
lineDistance
);
float stippleRadius = length(stipplePosition);
float stippleCapSDF = (stippleRadius - nominalLineWidth) * 0.5;
float stippleCoverage = clamp(0.5 - stippleCapSDF, 0.0, 1.0);
float lineCoverage = min(lineFeatheringFactor(lineWidth, lineDistance), capCoverage);
float stippleAlpha = lineCoverage > 0.0 ? min(stippleCoverage, lineCoverage) / lineCoverage : 0.0;`):a.main.add(F`float stippleAlpha = getStippleAlpha(lineWidth);`),l!==11&&a.main.add(F`discardByStippleAlpha(stippleAlpha, alphaCutoff);`),a.uniforms.add(new ln(`intrinsicColor`,e=>e.color)).main.add(F`vec4 color = intrinsicColor * vColor;
color.a = noPerspectiveRead(color.a);`),m&&a.uniforms.add(new ln(`innerColor`,e=>e.innerColor??e.color),new P(`innerWidth`,(e,t)=>e.innerWidth*t.camera.pixelRatio)).main.add(F`float distToInner = abs(lineDistance) - innerWidth;
float innerAA = clamp(0.5 - distToInner, 0.0, 1.0);
float innerAlpha = innerColor.a + color.a * (1.0 - innerColor.a);
color = mix(color, vec4(innerColor.rgb, innerAlpha), innerAA);`),a.main.add(`vec4 albedo = blendStipple(color, stippleAlpha);`),f&&(a.uniforms.add(new P(`falloff`,e=>e.falloff)),a.main.add(F`albedo.a *= pow(max(0.0, 1.0 - abs(lineDistanceNorm)), falloff);`)),a.main.add(F`albedo.a *= ${x?`lineCoverage`:`lineFeatheringFactor(lineWidth, lineDistance)`};`),h&&(i.main.add(`vec4 animatedAlphaTimeStamps = ${E.getTextureAttribute(`timeStamps`)};`),t.include(hd,e),a.main.add(`albedo.a *= animatedAlpha();`)),c?(r.add(`vnormal`,`vec3`),i.include(lc,e),i.main.add(`vnormal = getLocalUp(vpos, localOrigin);`),t.include(iu,e),a.main.add(`vec4 finalColor = evaluateSceneLightingFragment(vpos, vnormal, albedo);`)):a.main.add(`vec4 finalColor = albedo;`)),a.main.add(F`outputColorHighlightOLID(applySlice(finalColor, vpos), albedo.rgb);`),t}var fp=Object.freeze(Object.defineProperty({__proto__:null,build:dp,numRoundJoinSubdivisions:1},Symbol.toStringTag,{value:`Module`})),pp=class extends en{constructor(e,t){super(e,t,_o(op())),this.shader=new nn(fp,()=>st(()=>import(`./RibbonLine.glsl-TlVE-zG1.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35]),import.meta.url)),this.ignoreUnused=!0,this.primitiveType=t.wireframe?ie.LINES:ie.TRIANGLE_STRIP}_makePipelineState(e,t){let{output:n,hasOccludees:r}=e;return as({blending:hr(n,!1,e.emissionDimmingPass),depthTest:cr(n),depthWrite:to(e),colorWrite:is,stencilWrite:r?oa:null,stencilTest:r?t?ma:na:null,polygonOffset:ar(e)})}initializePipeline(e){if(e.occluder){let{hasOccludees:t}=e;this._occluderPipelineTransparent=as({blending:rs,polygonOffset:ar(e),depthTest:la,depthWrite:null,colorWrite:is,stencilWrite:null,stencilTest:t?ci:null}),this._occluderPipelineOpaque=as({blending:rs,polygonOffset:ar(e),depthTest:t?la:ea,depthWrite:null,colorWrite:is,stencilWrite:t?fi:null,stencilTest:t?gi:null}),this._occluderPipelineMaskWrite=as({blending:null,polygonOffset:ar(e),depthTest:ea,depthWrite:null,colorWrite:null,stencilWrite:t?oa:null,stencilTest:t?ma:null})}return this._occludeePipeline=this._makePipelineState(e,!0),this._makePipelineState(e,!1)}getPipeline(e,t,n){if(n)return this._occludeePipeline;switch(e.occluder){case 11:return this._occluderPipelineTransparent??super.getPipeline(e,t,n);case 10:return this._occluderPipelineOpaque??super.getPipeline(e,t,n);default:e.occluder;case void 0:case null:return this._occluderPipelineMaskWrite??super.getPipeline(e,t,n)}}};pp=t([ot(`esri.views.3d.webgl-engine.shaders.RibbonLineTechnique`)],pp);var V=class extends ia{constructor(e){super(),this.spherical=e,this.emissionSource=0,this.pbrMode=0,this.draped=!1,this.shadingEnabled=!1,this.worldSized=!1,this.hasScreenSizePerspective=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVVOpacity=!1,this.hasOccludees=!1,this.occluder=!1,this.receiveShadows=!0,this.hasShadowHighlights=!1,this.receiveAmbientOcclusion=!0,this.receiveGlobalIllumination=!0,this.textureCoordinateType=0,this.hasVVInstancing=!1,this.hasSliceTranslatedView=!0,this.overlayEnabled=!1,this.snowCover=!1,this.renderOccluded=!1,this.useCustomDTRExponentForWater=!1,this.hasColorTexture=!1,this.useFillLights=!1}get lineWidthRequiresPosition(){return this.hasScreenSizePerspective||this.worldSized&&!this.draped}};t([M({count:8})],V.prototype,`emissionSource`,void 0),t([M({count:8})],V.prototype,`pbrMode`,void 0),t([M()],V.prototype,`draped`,void 0),t([M()],V.prototype,`shadingEnabled`,void 0),t([M()],V.prototype,`worldSized`,void 0),t([M()],V.prototype,`hasScreenSizePerspective`,void 0),t([M()],V.prototype,`hasVVSize`,void 0),t([M()],V.prototype,`hasVVColor`,void 0),t([M()],V.prototype,`hasVVOpacity`,void 0),t([M()],V.prototype,`hasOccludees`,void 0),t([M()],V.prototype,`occluder`,void 0),t([M()],V.prototype,`receiveShadows`,void 0),t([M()],V.prototype,`hasShadowHighlights`,void 0),t([M()],V.prototype,`receiveAmbientOcclusion`,void 0),t([M()],V.prototype,`receiveGlobalIllumination`,void 0);var H=class extends V{constructor(){super(...arguments),this.capType=0,this.animation=2,this.polygonOffsetIndex=0,this.numJoinSubdivisions=1,this.polygonOffset=0,this.writeDepth=!1,this.transparent=!1,this.enableOITOffset=!0,this.stippleEnabled=!1,this.stippleOffColorEnabled=!1,this.stipplePreferContinuous=!0,this.roundJoins=!1,this.applyMarkerOffset=!1,this.falloffEnabled=!1,this.innerColorEnabled=!1,this.wireframe=!1,this.imagePattern=!1,this.useFlatJoinVarying=!1}get hasAnimation(){return this.animation!==0}get usePerspectiveCorrectStipple(){return this.worldSized&&!this.draped}};t([M({count:3})],H.prototype,`capType`,void 0),t([M({count:4})],H.prototype,`animation`,void 0),t([M({count:16})],H.prototype,`polygonOffsetIndex`,void 0),t([M({count:8})],H.prototype,`numJoinSubdivisions`,void 0),t([M({count:5})],H.prototype,`polygonOffset`,void 0),t([M()],H.prototype,`writeDepth`,void 0),t([M()],H.prototype,`transparent`,void 0),t([M()],H.prototype,`enableOITOffset`,void 0),t([M()],H.prototype,`stippleEnabled`,void 0),t([M()],H.prototype,`stippleOffColorEnabled`,void 0),t([M()],H.prototype,`stipplePreferContinuous`,void 0),t([M()],H.prototype,`roundJoins`,void 0),t([M()],H.prototype,`applyMarkerOffset`,void 0),t([M()],H.prototype,`falloffEnabled`,void 0),t([M()],H.prototype,`innerColorEnabled`,void 0),t([M()],H.prototype,`wireframe`,void 0),t([M()],H.prototype,`imagePattern`,void 0),t([M()],H.prototype,`useFlatJoinVarying`,void 0);var mp=class extends hc{constructor(e,t){super(e,gp),this.produces=new Map([[2,e=>uo(e)||so(e)&&this.parameters.renderOccluded===8],[3,e=>po(e)],[10,e=>fo(e)&&this.parameters.renderOccluded===8],[11,e=>fo(e)&&this.parameters.renderOccluded===8],[4,e=>so(e)&&this.parameters.writeDepth&&this.parameters.renderOccluded!==8],[8,e=>so(e)&&!this.parameters.writeDepth&&this.parameters.renderOccluded!==8],[18,e=>io(e)]]),this._configuration=new H(t.state.isGlobal),this._isAssumedMetalDriver=t.stage.renderer.renderContext.rctx.isAssumedMetalDriver}updateConfiguration(e){var t;super.updateConfiguration(e),this._configuration.useFlatJoinVarying=!this._isAssumedMetalDriver;let n=this.parameters.stipplePattern!=null&&this.parameters.stippleTexture!=null&&e.output!==10,r=n&&this.parameters.isImagePattern()&&this._configuration.draped,i=this.parameters.usesWorldSizedWidth(r);this._configuration.polygonOffset=this.parameters.polygonOffset,this._configuration.stippleEnabled=n,this._configuration.stippleOffColorEnabled=n&&this.parameters.stippleOffColor!=null,this._configuration.stipplePreferContinuous=n&&this.parameters.stipplePreferContinuous,this._configuration.numJoinSubdivisions=im(this.parameters.join,n),this._configuration.hasSlicePlane=this.parameters.hasSlicePlane,this._configuration.roundJoins=this.parameters.join===`round`,this._configuration.capType=this.parameters.cap,this._configuration.applyMarkerOffset=this.parameters.markerParameters!=null&&(t=this.parameters.markerParameters).anchor===1&&t.hideOnShortSegments&&t.placement===`begin-end`&&t.worldSpace,this._configuration.polygonOffsetIndex=this.parameters.polygonOffsetIndex,this._configuration.writeDepth=this.parameters.writeDepth,this._configuration.innerColorEnabled=this.parameters.innerWidth>0&&this.parameters.innerColor!=null,this._configuration.falloffEnabled=this.parameters.falloff>0,this._configuration.wireframe=this.parameters.wireframe,this._configuration.animation=this.parameters.animation,this._configuration.emissionSource=+!!this.emissions,this._configuration.hasScreenSizePerspective=!!this.parameters.screenSizePerspective&&!i,this._configuration.worldSized=i,this._configuration.imagePattern=r}get visible(){return this.parameters.color[3]>=.003913894324853229||this.parameters.stipplePattern!=null&&(this.parameters.stippleOffColor?.[3]??0)>.003913894324853229}get emissions(){return this.parameters.emissiveStrength>0?this.parameters.renderOccluded===8?1:2:0}setParameters(e,t){e.animation=this.parameters.animation,super.setParameters(e,t)}intersectRayDraped({attributes:e},t,n,r,i,a,o){if(!t.options.selectionMode)return;let s=this._getLineSize(e,!0),c=n[0],l=n[1],u=nm(s,a,o,this.parameters.usesWorldSizedWidth()),d=Number.MAX_VALUE,f=0;for(let t of rm(om,sm,this.parameters,e)){let e=c-om[0],n=l-om[1],r=sm[0]-om[0],i=sm[1]-om[1],a=r*e+i*n,o=r*r+i*i,s=g(a/o,0,1),u=r*s-e,p=i*s-n,m=u*u+p*p;m<d&&(d=m,f=t)}d<u*u&&r(i.distance,i.renderDistance,i.normal,f)}intersectRay(e,t,n,r,i,a){let{options:o,camera:s}=n;if(!o.selectionMode||!e.visible||!s)return;if(!ho(t)){ne.getLogger(`esri.views.3d.webgl-engine.materials.RibbonLineMaterial`).error(`intersection assumes a translation-only matrix`);return}let c=this._getLineSize(e.attributes);this.parameters.worldSized?this._intersectRayWithWorldSizedLine(e,t,n,c,a):this._intersectRayWithScreenSizedLine(e,t,n,c,a)}_intersectRayWithScreenSizedLine(e,t,n,r,i){let{camera:a}=n,o=e.attributes,s=o.get(`position`).data,l=um;f(l,n.point);let u=r*a.pixelRatio,d=lh*a.pixelRatio,p=u/2+d;D(ih[0],l[0]-p,l[1]+p,0),D(ih[1],l[0]+p,l[1]+p,0),D(ih[2],l[0]+p,l[1]-p,0),D(ih[3],l[0]-p,l[1]-p,0);for(let e=0;e<4;e++)if(!a.unprojectFromRenderScreen(ih[e],J[e]))return;gt(a.eye,J[0],J[1],ah),gt(a.eye,J[1],J[2],oh),gt(a.eye,J[2],J[3],sh),gt(a.eye,J[3],J[0],ch);let m=Number.MAX_VALUE,h=0;for(let e of this._forEachTransformedLineSegment(U,W,s,t,tm(this.parameters,o))){if(y(ah,U)<0&&y(ah,W)<0||y(oh,U)<0&&y(oh,W)<0||y(sh,U)<0&&y(sh,W)<0||y(ch,U)<0&&y(ch,W)<0)continue;let t=a.projectToRenderScreen(U,dm),n=a.projectToRenderScreen(W,fm);if(t==null||n==null)continue;if(t[2]<0&&n[2]>0){te(K,U,W);let e=a.frustum,n=-y(e[4],U)/c(K,mi(e[4]));if(k(K,K,n),v(U,U,K),!a.projectToRenderScreen(U,t))continue}else if(t[2]>0&&n[2]<0){te(K,W,U);let e=a.frustum,t=-y(e[4],W)/c(K,mi(e[4]));if(k(K,K,t),v(W,W,K),!a.projectToRenderScreen(W,n))continue}else if(t[2]<0&&n[2]<0)continue;t[2]=0,n[2]=0;let i=on(t,n,eh),o=sn(i,l);if(!(o>=m)){if(this.parameters.screenSizePerspective){let e=this.computeScreenSizePerspectiveWidth(i,U,W,l,a,r,d);if(o>=e*e)continue}m=o,O(hm,U),O(gm,W),h=e}}if(m<p*p){let{rayBegin:e,rayEnd:t}=n,r=Number.MAX_VALUE;if(cn(on(hm,gm,eh),on(e,t,th),q)){te(q,q,e);let n=de(q);k(q,q,1/n),r=n/it(e,t)}i(r,r,q,h)}}_intersectRayWithWorldSizedLine(e,t,n,r,i){let{camera:a,ray:o,metersPerRenderUnit:s}=n,c=e.attributes,l=c.get(`position`).data,u=r/(2*s),d=1/0,f=0;for(let e of this._forEachTransformedLineSegment(U,W,l,t,tm(this.parameters,c))){let t=gc(U,W,u,a,o,_m);if(t!=null&&t<d&&(d=t,f=e,O(q,_m),t===0))break}d<1/0&&i(d,d,q,f)}intersectScreenPolygon(e,t,n,r){let{options:i}=n;if(!i.selectionMode||!e.visible)return null;if(!ho(t))return ne.getLogger(`esri.views.3d.webgl-engine.materials.RibbonLineMaterial`).error(`intersection assumes a translation-only matrix`),null;let a=this._getLineSize(e.attributes);return this.parameters.worldSized?this._intersectWorldSizedPolygon(e,t,n,r,a):this._intersectScreenSizedPolygon(e,t,n,r,a)}_intersectScreenSizedPolygon(e,t,n,r,i){let{camera:a,screenPolygonPrimitiveProcessor:o}=n,s=e.attributes,c=s.get(`position`).data,u=lh,d=u*a.pixelRatio,f=new mr(4);for(let e of this._forEachTransformedLineSegment(U,W,c,t,tm(this.parameters,s)))for(let[t,n]of o.processLineSegment(uh,U,W)){if(!rr(a,t,n,dm,fm))continue;let o=on(dm,fm,eh),s=i/2+u;this.parameters.screenSizePerspective&&(l(um,dm,fm,.5),s=Math.max(s,this.computeScreenSizePerspectiveWidth(o,t,n,um,a,i,d)/a.pixelRatio)),a.renderToScreen(dm,pm),a.renderToScreen(fm,mm),ni(r,pm,mm,s)&&(aa(on(t,n,th),a.eye,G),f.updateIfCloserFromValues(it(a.eye,G),e,G,null))}return f}_intersectWorldSizedPolygon(e,t,n,r,i){let{camera:a,screenPolygonPrimitiveProcessor:o,metersPerRenderUnit:s}=n,{attributes:c}=e,l=c.get(`position`).data,u=i/(2*s),d=new mr(4);for(let e of this._forEachTransformedLineSegment(U,W,l,t,tm(this.parameters,c)))for(let[t,n]of o.processLineSegment(uh,U,W)){aa(on(t,n,th),a.eye,G);let i=it(a.eye,G);d.valid&&i>=d.distance||_c(t,n,u,a,r)&&d.updateIfCloserFromValues(i,e,G,null)}return d}intersectScreenPolygonDraped({attributes:e},t,n,r,i,a){if(!n.options.selectionMode)return null;let o=nm(this._getLineSize(e,!0),i,a,this.parameters.usesWorldSizedWidth());for(let n of rm(om,sm,this.parameters,e,t))if(ni(r,om,sm,o))return new eo(n);return null}createBufferWriter(){return new _p(op(this.parameters),cp(this.parameters),this.parameters,this._isAssumedMetalDriver)}createGLMaterial(e){return new hp(e)}validateParameters(e){e.join!==`miter`&&(e.miterLimit=0),e.markerParameters!=null&&(e.markerScale=e.markerParameters.width/e.width)}update(e){return this.parameters.hasAnimation?(this.setParameters({timeElapsed:u(e.time)},!1),e.dt!==0):!1}computeScreenSizePerspectiveWidth(e,t,n,r,i,a,o){let s=an(e,r);l(G,t,n,s),S(cm,G,i.viewMatrix);let c=de(cm),u=this.computeCameraAbsCosAngle(G,i,this._configuration.spherical);return am.update(u,c,this.parameters.screenSizePerspective,this.parameters.screenSizePerspectiveMinPixelReferenceSize),am.apply(a)*i.pixelRatio/2+o}computeCameraAbsCosAngle(e,t,n){return n?h(q,e):D(q,0,0,1),te(lm,e,t.eye),h(lm,lm),Math.abs(c(q,lm))}_getLineSize(e,t=!1){let n=this.parameters.width;if(this.parameters.vvSize){let r=e.get(`sizeFeatureAttribute`).data[0];Number.isNaN(r)?t&&(n*=this.parameters.vvSize.fallback[0]):n*=g(this.parameters.vvSize.offset[0]+r*this.parameters.vvSize.factor[0],this.parameters.vvSize.minSize[0],this.parameters.vvSize.maxSize[0])}else e.has(`size`)&&(n*=e.get(`size`).data[0]);return n}*_forEachTransformedLineSegment(e,t,n,r,i){let a=i?n.length-2:n.length-5;for(let i=0;i<a;i+=3){e[0]=n[i]+r[12],e[1]=n[i+1]+r[13],e[2]=n[i+2]+r[14];let a=(i+3)%n.length;t[0]=n[a]+r[12],t[1]=n[a+1]+r[13],t[2]=n[a+2]+r[14],yield i/3}}},hp=class extends ii{constructor(){super(...arguments),this._stipplePattern=null}dispose(){super.dispose(),this._stippleTextures?.release(this._stipplePattern),this._stipplePattern=null}beginSlot(e){let{stipplePattern:t}=this._material.parameters;return this._stipplePattern!==t&&(this._material.setParameters({stippleTexture:this._stippleTextures.swap(t,this._stipplePattern)}),this._stipplePattern=t),this.getTechnique(pp,e)}},gp=class extends tt{constructor(){super(...arguments),this._width=0,this.color=E,this.join=`miter`,this.cap=0,this.miterLimit=5,this.shadingEnabled=!1,this.writeDepth=!0,this.polygonOffset=0,this.polygonOffsetIndex=0,this.stippleTexture=null,this.stipplePreferContinuous=!0,this.markerParameters=null,this.markerScale=1,this.hasSlicePlane=!1,this.vvFastUpdate=!1,this.isClosed=!1,this.falloff=0,this.innerWidth=0,this.wireframe=!1,this.timeElapsed=oe(0),this.animation=0,this.animationSpeed=1,this.trailLength=1,this.startTime=oe(0),this.endTime=oe(1/0),this.worldSized=!1}get width(){return this.isImagePattern()?this.stipplePattern.width:this._width}set width(e){this._width=e}get transparent(){return this.color[3]<1||this.hasAnimation||this.stipplePattern!=null&&(this.stippleOffColor?.[3]??0)<1}get hasAnimation(){return this.animation!==0}usesWorldSizedWidth(e=this.isImagePattern()){return this.worldSized||e}isImagePattern(){return fs(this.stipplePattern)&&this.stippleTexture!=null}},_p=class{constructor(e,t,n,r){this.layout=e,this.textureBufferLayout=t,this._parameters=n,this._isAssumedMetalDriver=r,this.numJoinSubdivisions=im(this._parameters.join,this._parameters.stipplePattern!=null)}_isClosed(e){return tm(this._parameters,e)}allocate(e){return this.layout.createBuffer(e)}elementCountTextureBuffer(e){return e.get(`position`).data.length/3+(this._isClosed(e)?3:2)}elementCount(e){let t=e.get(`position`).indices.length/2+1,n=this._isClosed(e),r=n?2:4,i=+!n,a=n?t:t-1,o=this.numJoinSubdivisions*2+(this._isAssumedMetalDriver?8:4);return r+=(a-i)*o,r+=2,this._parameters.wireframe&&(r=2+(r-2)*4),r}write(e,t,n,r,i,a){a!=null&&this._writeTextureBuffer(e,n,a),r!=null&&this._writeVertexBuffer(e,n,r,i)}_writeTextureBuffer(e,t,n){let r=t.get(`position`),i=r.data.length/3,a=this._isClosed(t),{buffer:o,offset:s}=n,c=o.getField(`position`,mt),l=o.getField(`u0`,pt),u=o.getField(`sizeFeatureAttribute`,pt),d=o.getField(`size`,pt),f=o.getField(`colorFeatureAttribute`,pt),p=o.getField(`color`,_i),m=o.getField(`olidColor`,_i),h=o.getField(`timeStamps`,dt),g=o.getField(`opacityFeatureAttribute`,pt),_=t.get(`sizeFeatureAttribute`)?.data,v=t.get(`size`)?.data,j=t.get(`colorFeatureAttribute`)?.data,b=t.get(`color`)?.data,x=t.get(`opacityFeatureAttribute`)?.data,S=t.get(`distanceToStart`)?.data,C=t.get(`timeStamps`);I(c!==null,`Expected valid position field in texture buffer`),I(l!==null,`Expected valid u0 field in texture buffer`);let w=0;for(let t=0;t<i;++t){this._getTransformedPosition(rh,r.data,t,e),t>0&&(S==null?w+=it(nh,rh):w=S[t]??w);let n=s+t+1;if(c.setVec(n,rh),l.set(n,w),O(nh,rh),u&&u.set(n,_?.length===1?_[0]:_?.[t]??0),d&&d.set(n,v?.length===1?v[0]:v?.[t]??1),f&&f.set(n,j?.length===1?j[0]:j?.[t]??0),p){if(b!=null){let e=Math.min(t*4,b.length-4);p.setValues(n,b[e],b[e+1],b[e+2],b[e+3])}else p.setValues(n,1,1,1,1)}g&&g.set(n,x?.length===1?x[0]:x?.[t]??0)}if(h!=null&&C!=null){I(C.size===4);let e=C.data;for(let t=0;t<i;++t){let n=t*4,r=s+t+1;h.set(r,0,e[n]),h.set(r,1,e[n+1]),h.set(r,2,e[n+2]),h.set(r,3,e[n+3])}}if(a){let e=s,t=s+1,n=s+2,r=s+i,a=r+1,u=r+2;o.copyItem(r,e),o.copyItem(t,a),o.copyItem(n,u),c.getVec(r,nh),c.getVec(t,rh);let d=S?.[i]??w+it(nh,rh);l.set(a,d)}else{let e=s,t=s+1,n=s+i,r=n+1;o.copyItem(t,e),o.copyItem(n,r)}let T=t.get(`olidColor`);fn()&&T!=null&&m!=null&&lr(T,4,m,s)}_writeVertexBuffer(e,t,n,r){let{buffer:i,offset:a}=n,{layout:o}=this,s=t.get(`position`),c=s.indices,l=s.data.length/3,u=this._isClosed(t),d=l+(u?3:2);c&&c.length!==2*(l-1)&&console.warn(`RibbonLineMaterial does not support indices`);let f=i.getField(`textureElementIndex`,ht);I(f!=null,`Missing texture buffer index field`),I(r!=null,`Using a texture layout, but the texture range for this instance was not provided`);let p=r.from;I(r.numElements===d,`Expected number of elements in TextureBuffer to equal number of points`);let m=new Float32Array(i.buffer),h=new Float16Array(i.buffer),g=new Uint32Array(i.buffer),_=o.stride/4,v=a*_,j=v,b=m.BYTES_PER_ELEMENT/h.BYTES_PER_ELEMENT,x=(e,t,n,r=!1)=>{let i=n+1;g[v]=p+i,v++;let a=v*b;h[a++]=e,h[a++]=t+(r?Math.sign(t)*8:0),v=Math.ceil(a/b)};v+=_;let S=0,C=0;u?(S=0,C=l):(x(1,-4,0),x(1,4,0),S=1,C=l-1);let w=this._isAssumedMetalDriver;for(let e=S;e<C;e++){x(0,-1,e),x(0,1,e),w&&(x(0,-1,e,!0),x(0,1,e,!0));let t=this.numJoinSubdivisions;for(let n=0;n<t;++n){let r=(n+1)/(t+1);x(r,-1,e,w),x(r,1,e,w)}x(1,-2,e,w),x(1,2,e,w),w&&(x(1,-2,e),x(1,2,e))}u?(x(0,-1,C),x(0,1,C)):(x(0,-5,C),x(0,5,C)),em(m,j+_,m,j,_),v=em(m,v-_,m,v,_),this._parameters.wireframe&&this._addWireframeVertices(i,j,v,_)}_getTransformedPosition(e,t,n,r){let i=n*3;D(e,t[i+0],t[i+1],t[i+2]),r&&S(e,e,r)}_addWireframeVertices(e,t,n,r){let i=new Uint8Array(e.buffer,n*Float32Array.BYTES_PER_ELEMENT),a=new Uint8Array(e.buffer,t*Float32Array.BYTES_PER_ELEMENT,(n-t)*Float32Array.BYTES_PER_ELEMENT),o=r*Float32Array.BYTES_PER_ELEMENT,s=0,c=e=>s=em(a,e,i,s,o);for(let e=0;e<=a.length-4*o;e+=o*2)c(e),c(e+2*o),c(e+1*o),c(e+2*o),c(e+1*o),c(e+3*o)}};function em(e,t,n,r,i){for(let a=0;a<i;a++)n[r++]=e[t++];return r}function tm(e,t){return e.isClosed?t.get(`position`).indices.length>2:!1}function nm(e,t,n,r){return r?e/(2*n)+lh*t:(e/2+lh)*t}function*rm(e,t,n,r,i){let a=r.get(`position`).data,o=tm(n,r)?a.length-2:a.length-5,s=i?.[0]??0,c=i?.[1]??0;_(e,a[0]+s,a[1]+c);for(let n=3;n<o+3;n+=3){let r=n%a.length;_(t,a[r]+s,a[r+1]+c),yield n/3,f(e,t)}}function im(e,t){let n=+!!t;switch(e){case`miter`:case`bevel`:return n;case`round`:return 1+n}}var am=new si,U=o(),W=o(),om=b(),sm=b(),G=o(),cm=o(),lm=o(),K=o(),q=o(),um=o(),dm=ge(),fm=ge(),pm=n(),mm=n(),hm=o(),gm=o(),_m=o(),eh=rn(),th=rn(),nh=o(),rh=o(),ih=[ge(),ge(),ge(),ge()],J=[o(),o(),o(),o()],ah=_t(),oh=_t(),sh=_t(),ch=_t(),lh=4,uh=[o(),o()];async function dh(e,t,n,r){let i=e?.expression;if(typeof i!=`string`)return null;let a=i===`0`?0:null;if(a!=null)return{cachedResult:a};let o=await ut();pe(n);let s=o.arcadeUtils,c=s.createSyntaxTree(i);if(!c)return null;if(s.dependsOnView(c))return r?.error(`Expressions containing '$view' are not supported on ElevationInfo`),{cachedResult:0};let l=s.createFunction(c);return l?{arcade:{modules:o,func:l,context:s.createExecContext(null,{sr:t})}}:null}function fh(e,t=!1){let n=e?.featureExpressionInfo,r=n?.expression;return!t&&r!==`0`&&(n=null),n??null}var ph={cachedResult:0};function mh(e){return e.cachedResult!=null}var hh=class e{constructor(){this._meterUnitOffset=0,this._renderUnitOffset=0,this._unit=`meters`,this._metersPerElevationInfoUnit=1,this._featureExpressionInfoContext=null,this.mode=null,this.centerInElevationSR=null}get featureExpressionInfoContext(){return this._featureExpressionInfoContext}get meterUnitOffset(){return this._meterUnitOffset}get unit(){return this._unit}set unit(e){this._unit=e,this._metersPerElevationInfoUnit=nt(e)}get requiresSampledElevationInfo(){return this.mode!==`absolute-height`}reset(){this.mode=null,this._meterUnitOffset=0,this._renderUnitOffset=0,this._featureExpressionInfoContext=null,this.unit=`meters`}set offsetMeters(e){this._meterUnitOffset=e,this._renderUnitOffset=0}set offsetElevationInfoUnits(e){this._meterUnitOffset=e*this._metersPerElevationInfoUnit,this._renderUnitOffset=0}addOffsetRenderUnits(e){this._renderUnitOffset+=e}geometryZWithOffset(e,t){let n=this.calculateOffsetRenderUnits(t);return this.featureExpressionInfoContext==null?e+n:n}calculateOffsetRenderUnits(e){let t=this._meterUnitOffset,n=this.featureExpressionInfoContext;return n!=null&&(t+=function(e){if(e!=null){if(mh(e))return e.cachedResult;let t=e.arcade,n=t?.modules.arcadeUtils.executeFunction(t.func,t.context);return typeof n!=`number`&&(e.cachedResult=0,n=0),n}return 0}(n)*this._metersPerElevationInfoUnit),t/e.unitInMeters+this._renderUnitOffset}setFromElevationInfo(e){this.mode=e.mode,this.unit=C(e.unit)?e.unit:`meters`,this.offsetElevationInfoUnits=e.offset??0}setFeatureExpressionInfoContext(e){this._featureExpressionInfoContext=e}updateFeatureExpressionInfoContextForGraphic(e,t,n){e.arcade?(this._featureExpressionInfoContext={cachedResult:e.cachedResult,arcade:e.arcade?{func:e.arcade.func,context:e.arcade.modules.arcadeUtils.createExecContext(null,{sr:e.arcade.context.spatialReference}),modules:e.arcade.modules}:null},this.updateFeatureExpressionFeature(t,n)):this._featureExpressionInfoContext=e}updateFeatureExpressionFeature(e,t){let n=this.featureExpressionInfoContext;n?.arcade&&(n.cachedResult=void 0,function(e,t){if(e!=null&&!mh(e)){if(!t||!e.arcade){ne.getLogger(`esri.views.3d.layers.graphics.featureExpressionInfoUtils`).errorOncePerTick(`Arcade support required but not provided`);return}e.arcade.modules.arcadeUtils.updateExecContext(e.arcade.context,t)}}(this._featureExpressionInfoContext,e.geometry?function(e,t,n){return e.arcadeUtils.arcadeFeature.createFromGraphicLikeObject(e.arcadeUtils.createArcadeGeometryFromDehydratedGeometry(t.geometry),t.attributes,n,null)}(n.arcade.modules,e,t):null))}static fromElevationInfo(t){let n=new e;return t!=null&&n.setFromElevationInfo(t),n}};function gh(e,t){return e.size===t?new _h(e):null}var _h=class{constructor(e){this._attribute=e}get count(){return this._attribute.indices.length}get(e,t=0){let{data:n,indices:r,stride:i}=this._attribute;return n[r[e]*i+t]}getVec(e,t){let{data:n,indices:r,size:i,stride:a}=this._attribute,o=r[e]*a;for(let e=0;e<i;e++)t[e]=n[o+e];return t}};function eg(e,t){return ig(e,t,1,gh)}function tg(e,t){return ig(e,t,2,gh)}function ng(e,t){return ig(e,t,3,gh)}function rg(e,t){return ig(e,t,4,gh)}function ig(e,t,n,r){if(e.type===1){let{vertex:r}=e.buffers,i=r.layout.fields.get(t);return i==null||i.constructor.ElementCount!==n?null:r.getField(t,i.constructor)}let i=e.attributes.get(t);return i==null?null:r(i,n)}var ag=class extends nr{constructor(){super(...arguments),this.primitiveVertexCount=1}computeAttachmentOrigin(e,t,n){return or(e,t,n)}},Y=class extends ia{constructor(e,t){super(),this.spherical=e,this.polygonOffset=0,this.enableOITOffset=!1,this.screenCenterOffsetUnitsEnabled=!1,this.signedDistanceFieldEnabled=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVerticalOffset=!1,this.hasScreenSizePerspective=!1,this.hasRotation=!1,this.debugDrawLabelBorder=!1,this.depthTestEnabled=!0,this.pixelSnappingEnabled=!0,this.draped=!1,this.occludedFragmentFade=!1,this.hasOcclusionTexture=!1,this.hasFocusAreaStyle=!1,this.hasVertexColor=!0,this.hasVertexSize=!0,this.hasVertexRotation=!0,this.hasVertexUVi=!0,this.hasVertexCenterOffset=!0,this.olidColorInstanced=!1,this.textureCoordinateType=0,this.emissionSource=0,this.hasVVInstancing=!1,this.snowCover=!1,this.renderOccluded=!1,this.transparentOccluded=t}};t([M()],Y.prototype,`transparentOccluded`,void 0),t([M({count:5})],Y.prototype,`polygonOffset`,void 0),t([M()],Y.prototype,`enableOITOffset`,void 0),t([M()],Y.prototype,`screenCenterOffsetUnitsEnabled`,void 0),t([M()],Y.prototype,`signedDistanceFieldEnabled`,void 0),t([M()],Y.prototype,`sampleSignedDistanceFieldTexelCenter`,void 0),t([M()],Y.prototype,`hasVVSize`,void 0),t([M()],Y.prototype,`hasVVColor`,void 0),t([M()],Y.prototype,`hasVerticalOffset`,void 0),t([M()],Y.prototype,`hasScreenSizePerspective`,void 0),t([M()],Y.prototype,`hasRotation`,void 0),t([M()],Y.prototype,`debugDrawLabelBorder`,void 0),t([M()],Y.prototype,`depthTestEnabled`,void 0),t([M()],Y.prototype,`pixelSnappingEnabled`,void 0),t([M()],Y.prototype,`draped`,void 0),t([M()],Y.prototype,`occludedFragmentFade`,void 0),t([M()],Y.prototype,`hasOcclusionTexture`,void 0),t([M()],Y.prototype,`hasFocusAreaStyle`,void 0),t([M()],Y.prototype,`hasVertexColor`,void 0),t([M()],Y.prototype,`hasVertexSize`,void 0),t([M()],Y.prototype,`hasVertexRotation`,void 0),t([M()],Y.prototype,`hasVertexUVi`,void 0),t([M()],Y.prototype,`hasVertexCenterOffset`,void 0);var og=class extends ag{constructor(e,t,n=!1){super(e,__),this.produces=new Map([[12,e=>ro(e)&&!this.parameters.drawAsLabel&&!this._configuration.transparentOccluded],[13,e=>ro(e)&&!this.parameters.drawAsLabel&&this._configuration.transparentOccluded],[14,e=>ro(e)&&this.parameters.drawAsLabel],[18,e=>this.parameters.draped&&ro(e)]]),this._visible=!0,this._configuration=new Y(t,n)}updateConfiguration(e){super.updateConfiguration(e);let{parameters:t,_configuration:n}=this,r=t.draped;n.enableOITOffset=e.enableOITOffset,n.hasSlicePlane=this.parameters.hasSlicePlane,n.hasVerticalOffset=!!this.parameters.verticalOffset,n.hasScreenSizePerspective=!!this.parameters.screenSizePerspective,n.screenCenterOffsetUnitsEnabled=this.parameters.centerOffsetUnits===`screen`,n.polygonOffset=this.parameters.polygonOffset,n.draped=r,n.pixelSnappingEnabled=this.parameters.pixelSnappingEnabled,n.signedDistanceFieldEnabled=this.parameters.textureIsSignedDistanceField,n.sampleSignedDistanceFieldTexelCenter=this.parameters.sampleSignedDistanceFieldTexelCenter,n.hasRotation=this.parameters.hasRotation,n.hasVVSize=!!this.parameters.vvSize,n.hasVVColor=!!this.parameters.vvColor,n.occludedFragmentFade=!r&&!!this.parameters.occludedFragmentOpacity,n.hasFocusAreaStyle=this.parameters.focusAreaStyle!=null,n.depthTestEnabled=this.parameters.depthEnabled,n.hasVertexColor=this.parameters.hasVertexColor,n.hasVertexSize=this.parameters.hasVertexSize,n.hasVertexRotation=this.parameters.hasVertexRotation,n.hasVertexUVi=this.parameters.hasVertexUVi,n.hasVertexCenterOffset=this.parameters.hasVertexCenterOffset,so(e.output)&&(n.debugDrawLabelBorder=!!tn.LABELS_SHOW_BORDER),n.hasOcclusionTexture=!t.drawAsLabel&&n.transparentOccluded&&no(e.output)}intersectRay(e,t,n,r,i,a){let{options:{selectionMode:s,hud:c,excludeLabels:l},point:u,camera:d}=n,{parameters:f}=this;if(s&&c&&(!l||!f.isLabel)&&e.visible&&u&&d){for(let{renderScreenPosition:r,screenSize:i,pixelRatioTolerance:s,halfOutlineSize:c,rotationAngle:l,anchor:p,centerView:m}of this._forEachScreenSpaceHUDInstance(d_,e,t,d))if(lg(u,r[0],r[1],i,s,c,l,f,p)){let e=n.ray;if(mg[0]=u[0],mg[1]=u[1],mg[2]=r[2],d.unprojectFromRenderScreen(mg,X)){let t=o();O(t,e.direction);let n=1/de(t);k(t,t,n);let r=it(e.origin,X)*n,i=o();S(i,m,d.inverseViewMatrix),a(r,r,t,-1,i)}}}}*_forEachScreenSpaceHUDInstance(e,t,n,r){let{parameters:i}=this,o=ng(t,`position`),s=tg(t,`size`),c=ng(t,`normal`),l=eg(t,`rotation`),u=ng(t,`centerOffset`),d=rg(t,`featureAttribute`),p=i.size,m=me(e_,n),g=i.centerOffsetUnits===`screen`;for(let t=0;t<o.count;t++){let{scaleX:_,scaleY:v}=t1(d?.getVec(t,n_)??null,i,r.pixelRatio);if(o.getVec(t,X),S(X,X,n),S(X,X,r.viewMatrix),u?u.getVec(t,Q):D(Q,0,0,0),!g&&(X[0]+=Q[0],X[1]+=Q[1],Q[2]!==0)){let e=Q[2];h(Q,X),te(X,X,k(Q,Q,e))}c.getVec(t,pg),a(pg,pg,m);let{normal:j,cosAngle:b}=cg(pg,r,p_),x=n1(i,X,b,r,fg);if(A(X,X,j,x),r.applyProjection(X,Z),Z[0]>-1){g&&(Q[0]||Q[1])&&(Z[0]+=Q[0]*r.pixelRatio,Q[1]!==0&&(Z[1]+=fg.alignmentEvaluator.apply(Q[1])*r.pixelRatio),r.unapplyProjection(Z,X)),Z[0]+=i.screenOffset[0]*r.pixelRatio,Z[1]+=i.screenOffset[1]*r.pixelRatio,Z[0]=Math.floor(Z[0]),Z[1]=Math.floor(Z[1]),$[0]=p[0],$[1]=p[1],s!=null&&($[0]*=s.get(t,0),$[1]*=s.get(t,1)),fg.evaluator.applyVec2($,$);let n=0;i.textureIsSignedDistanceField&&(n=Math.min(i.outlineSize,.5*$[0])*r.pixelRatio/2),$[0]*=_,$[1]*=v,O(e.centerView,X),D(e.renderScreenPosition,Z[0],Z[1],Z[2]),f(e.screenSize,$),e.pixelRatioTolerance=m_*r.pixelRatio,e.halfOutlineSize=n,e.rotationAngle=i.rotation+(l?.get(t)??0),e.anchor=_s(i),yield e}}}*_forEachDrapedHUDInstance(e,t,n){let r=ng(t,`position`),i=tg(t,`size`),a=eg(t,`rotation`),o=rg(t,`featureAttribute`),s=this.parameters,c=s.size;e.pixelRatioTolerance=h_*n,e.anchor=_s(s);for(let t=0;t<r.count;t++){let{scaleX:l,scaleY:u}=t1(o?.getVec(t,n_)??null,s,n);e.x=r.get(t,0),e.y=r.get(t,1),$[0]=c[0],$[1]=c[1],i!=null&&($[0]*=i.get(t,0),$[1]*=i.get(t,1)),e.halfOutlineSize=0,s.textureIsSignedDistanceField&&(e.halfOutlineSize=Math.min(s.outlineSize,.5*$[0])*n/2),$[0]*=l,$[1]*=u,f(e.screenSize,$),e.rotationAngle=s.rotation+(a?.get(t)??0),yield e}}intersectRayDraped(e,t,n,r,i,a){let o=this.parameters;for(let{x:t,y:s,screenSize:c,pixelRatioTolerance:l,halfOutlineSize:u,rotationAngle:d,anchor:f}of this._forEachDrapedHUDInstance(f_,e,a))lg(n,t,s,c,l,u,d,o,f)&&r(i.distance,i.renderDistance,i.normal,-1)}intersectScreenPolygonDraped(e,t,n,r,i){if(!n.options.selectionMode||n.options.excludeLabels&&this.parameters.isLabel)return null;let a=this.parameters;for(let{x:n,y:o,screenSize:s,pixelRatioTolerance:c,halfOutlineSize:l,rotationAngle:u,anchor:d}of this._forEachDrapedHUDInstance(f_,e,i))if(ug(r,n+t[0],o+t[1],s,c,l,u,a,d,!1))return new eo(-1);return null}intersectScreenPolygon(e,t,n,r){let{options:{selectionMode:i,hud:a,excludeLabels:o},camera:s}=n,{parameters:c}=this;if(!i||!a||o&&c.isLabel||!e.visible||t==null)return null;let l=new mr(1),u=1/s.pixelRatio;for(let{renderScreenPosition:i,screenSize:a,pixelRatioTolerance:o,halfOutlineSize:d,rotationAngle:f,anchor:p,centerView:m}of this._forEachScreenSpaceHUDInstance(d_,e,t,s)){let e=S(X,m,s.inverseViewMatrix);if(!n.screenPolygonPrimitiveProcessor?.validatePoint(e))continue;let t=i[0]*u,h=(s.fullHeight-i[1])*u;if(c_[0]=a[0]*u,c_[1]=a[1]*u,ug(r,t,h,c_,o*u,d*u,f,c,p,!0)){let t=it(s.eye,e);l.updateIfCloserFromValues(t,-1,e,null)}}return l.valid?l:null}createBufferWriter(){return new e1(this.parameters)}createPrimitivePositionReader(e,t){I(t!=null,`HUD geometry requires instancing`);let n=e.vertex.getField(`position`,mt);return e=>n.getVec(0,e)}applyShaderOffsets(e,t,n,r,i,o,s,c){a(hg,n,me(e_,r));let l=cg(hg,s,p_),u=function(e,t){let n=t.computeRenderPixelSizeAtDistance(e)*gs;return(t.aboveGround?1:-1)*n}(de(t),s),d=n1(this.parameters,t,l.cosAngle,s,c);A(t,t,l.normal,d+u),A(e,e,hg,d+u);let f=o+d;this._applyPolygonOffsetView(t,l,f,s,t),this._applyCenterOffsetView(t,i,t)}applyShaderOffsetsNDC(e,t,n,r,i,a){return this._applyCenterOffsetNDC(e,t,r,i),a!=null&&O(a,i),this._applyPolygonOffsetNDC(i,n,r,i),i}_applyPolygonOffsetView(e,t,n,r,i){let a=r.aboveGround?1:-1,o=Math.sign(n);o===0&&(o=a);let s=a*o;if(this.parameters.shaderPolygonOffset<=0)return O(i,e);let c=g(Math.abs(t.cosAngle),.01,1),l=1-Math.sqrt(1-c*c)/c/r.viewport[2];return s>0?k(i,e,l):k(i,e,1/l),i}_applyCenterOffsetView(e,t,n){let r=this.parameters.centerOffsetUnits!==`screen`;return n!==e&&O(n,e),r&&(n[0]+=t[0],n[1]+=t[1],t[2]&&(h(pg,n),T(n,n,k(pg,pg,t[2])))),n}_applyCenterOffsetNDC(e,t,n,r){let i=this.parameters.centerOffsetUnits!==`screen`;return r!==e&&O(r,e),i||(r[0]+=t[0]/n.fullWidth*2,r[1]+=t[1]/n.fullHeight*2),r}_applyPolygonOffsetNDC(e,t,n,r){let i=this.parameters.shaderPolygonOffset;if(e!==r&&O(r,e),i){let e=n.aboveGround?1:-1,a=e*Math.sign(t);r[2]-=(a||e)*i}return r}set visible(e){this._visible=e}get visible(){let{color:e,outlineSize:t,outlineColor:n}=this.parameters,r=e[3]>=.003913894324853229||t>=.003913894324853229&&n[3]>=.003913894324853229;return this._visible&&r}createGLMaterial(e){return new sg(e)}calculateRelativeScreenBounds(e,t,n=i()){return function(e,t,n,r){r[0]=e.anchorPosition[0]*-t[0]+e.screenOffset[0]*n,r[1]=e.anchorPosition[1]*-t[1]+e.screenOffset[1]*n}(this.parameters,e,t,n),n[2]=n[0]+e[0],n[3]=n[1]+e[1],n}},sg=class extends dc{constructor(e){super({...e,...e.material.parameters})}beginSlot(e){return this.updateTexture(this._material.parameters.textureId),this._material.setParameters(this.textureBindParameters),this.getTechnique(hs,e)}};function cg(e,t,n){return S(n.normal,e,t.viewInverseTransposeMatrix),n.cosAngle=c(n.normal,g_),n}function lg(e,t,n,r,i,a,o,s,c){let l=dg(t,n,r,i,a,s,c,r_);return _(_g,t,n),m(gg,e,_g,d(o)),gg[0]>l[0]&&gg[0]<l[2]&&gg[1]>l[1]&&gg[1]<l[3]}function ug(e,t,n,r,i,a,o,s,c,l){let u=dg(t,n,r,i,a,s,c,r_,l);if(_(i_,u[0],u[1]),_(a_,u[2],u[1]),_(o_,u[2],u[3]),_(s_,u[0],u[3]),o!==0){let e=d(o);_(_g,t,n),m(i_,i_,_g,e),m(a_,a_,_g,e),m(o_,o_,_g,e),m(s_,s_,_g,e),he(u),pa(u,i_),pa(u,a_),pa(u,o_),pa(u,s_)}return ti(e,u)?ei(e,i_,a_,o_)||ei(e,i_,o_,s_):!1}function dg(e,t,n,r,i,a,o,s,c=!1){let l=e-r-n[0]*o[0],u=l+n[0]+2*r,d=c?1-o[1]:o[1],f=t-r-n[1]*d,p=f+n[1]+2*r,m=a.distanceFieldBoundingBox;return a.textureIsSignedDistanceField&&m!=null&&(l+=n[0]*m[0],f+=n[1]*(c?1-m[3]:m[1]),u-=n[0]*(1-m[2]),p-=n[1]*(c?m[1]:1-m[3]),l-=i,u+=i,f-=i,p+=i),s[0]=l,s[1]=f,s[2]=u,s[3]=p,s}var fg=new pr,X=o(),pg=o(),Z=x(),mg=ge(),hg=o(),gg=b(),_g=b(),e_=le(),Q=o(),t_=o(),n_=x(),r_=i(),i_=b(),a_=b(),o_=b(),s_=b(),c_=b(),l_=class{constructor(){this.renderScreenPosition=o(),this.screenSize=b(),this.centerView=o(),this.pixelRatioTolerance=0,this.halfOutlineSize=0,this.rotationAngle=0,this.anchor=b()}},u_=class{constructor(){this.x=0,this.y=0,this.screenSize=b(),this.pixelRatioTolerance=0,this.halfOutlineSize=0,this.rotationAngle=0,this.anchor=b()}},d_=new l_,f_=new u_,p_={normal:o(),cosAngle:0},m_=1,h_=2,$=p(0,0),g_=e(0,0,1),__=class extends cc{constructor(){super(...arguments),this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.isDecoration=!1,this.color=E,this.size=hi,this.polygonOffset=0,this.anchorPosition=p(.5,.5),this.screenOffset=[0,0],this.shaderPolygonOffset=1e-5,this.textureIsSignedDistanceField=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.outlineColor=E,this.outlineSize=0,this.distanceFieldBoundingBox=x(),this.rotation=0,this.hasRotation=!1,this.vvSizeEnabled=!1,this.vvSize=null,this.vvColor=null,this.vvOpacity=null,this.hasVertexColor=!1,this.hasVertexSize=!1,this.hasVertexRotation=!1,this.hasVertexUVi=!1,this.hasVertexCenterOffset=!1,this.hasSlicePlane=!1,this.pixelSnappingEnabled=!0,this.centerOffsetUnits=`world`,this.drawAsLabel=!1,this.depthEnabled=!0,this.focusAreaStyle=null,this.draped=!1,this.isLabel=!1}get hasVVSize(){return!!this.vvSize}get hasVVColor(){return!!this.vvColor}get hasVVOpacity(){return!!this.vvOpacity}},e1=class{constructor(e){this.baseInstanceLayout=ps,this.layout=ms(e)}elementCount(e){return e.get(`position`).indices.length}elementCountBaseInstance(e){return e.get(`uv0`).indices.length}write(e,t,n,r){if(r==null)return;let{buffer:i,offset:a}=r,{position:o,normal:s,color:c,size:l,rotation:u,centerOffset:d,groundDistance:f,featureAttribute:p,uvi:m,olidColor:h}=i;sa(n.get(`position`),e,o,a),_a(n.get(`normal`),t,s,a);let g=n.get(`position`).indices.length;if(m){let e=n.get(`uvi`)?.data;if(e&&e.length>=4){let[t,n,r,i]=e;for(let e=0;e<g;++e){let o=a+e;m.setValues(o,t,n,r,i)}}}if(c&&lr(n.get(`color`),4,c,a),l&&ir(n.get(`size`),l,a),u&&pi(n.get(`rotation`),u,a),d&&(n.get(`centerOffset`)?dr(n.get(`centerOffset`),d,a):li(d,a,g)),n.get(`groundDistance`)?pi(n.get(`groundDistance`),f,a):li(f,a,g),p&&(n.get(`featureAttribute`)?tr(n.get(`featureAttribute`),p,a):li(p,a,g)),h!=null){let e=n.get(`olidColor`);e==null?li(h,a,g):lr(e,4,h,a)}}writeBaseInstance(e,t){let{uv0:n}=t;ir(e.get(`uv0`),n,0)}rebaseBuffers(e,t){if(t==null)return;let{buffer:n,offset:r}=t;n.copyFrom(e.vertex,0,r)}};function t1(e,t,n){return e==null||t.vvSize==null?{scaleX:n,scaleY:n}:(ct(t_,t,e),{scaleX:t_[0]*n,scaleY:t_[1]*n})}function n1(e,t,n,r,i){if(!e.verticalOffset?.screenLength){let r=de(t);return i.update(n,r,e.screenSizePerspective,e.screenSizePerspectiveMinPixelReferenceSize,e.screenSizePerspectiveAlignment,null),0}let a=de(t),o=e.screenSizePerspectiveAlignment??e.screenSizePerspective,s=ai(r,a,e.verticalOffset,n,o,e.screenSizePerspectiveMinPixelReferenceSize);return i.update(n,a,e.screenSizePerspective,e.screenSizePerspectiveMinPixelReferenceSize,e.screenSizePerspectiveAlignment,null),s}export{hc as C,mc as S,pu as _,fh as a,iu as b,dp as c,np as d,fd as f,fu as g,mu as h,dh as i,up as l,du as m,hh as n,mp as o,dd as p,ph as r,V as s,og as t,ap as u,au as v,_l as x,ou as y};