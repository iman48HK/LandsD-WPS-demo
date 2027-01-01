import{a,c,n,o,t}from"./VertexArrayObject-DPuRvdzI.js";import{t as e}from"./ProgramCache-OLbUv5sE.js";import{os as r}from"./index-DSy7FOMn.js";function s(a){let{options:c,value:n}=a;return typeof c[n]==`number`}function i(a){let c=``;for(let n in a){let o=a[n];if(typeof o==`boolean`)o&&(c+=`#define ${n}
`);else if(typeof o==`number`)c+=`#define ${n} ${o.toFixed()}
`;else if(typeof o==`object`){if(s(o)){let{value:a,options:t,namespace:e}=o,r=e?`${e}_`:``;for(let a in t)c+=`#define ${r}${a} ${t[a].toFixed()}
`;c+=`#define ${n} ${r}${a}
`}else{let a=o.options,t=0;for(let n in a)c+=`#define ${a[n]} ${(t++).toFixed()}
`;c+=`#define ${n} ${a[o.value]}
`}}}return c}function l(a,c,o,t=``){return new n(a,t+c.vertexShader,t+c.fragmentShader,o)}export{c as BufferObject,n as DisposableProgram,a as FramebufferObject,e as ProgramCache,o as Renderbuffer,r as Texture,t as VertexArrayObject,l as createProgram,i as glslifyDefineMap};