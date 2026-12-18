"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="e7e8e2e9-803a-463f-80da-c21df440d397",e._sentryDebugIdIdentifier="sentry-dbid-e7e8e2e9-803a-463f-80da-c21df440d397")}catch(e){}(globalThis.rspackChunkjira_diagrams||=[]).push([[1557],{26164(e,t,r){var i=r(84766),o=r(1327),n=r(58682);let a=["/conf/modal/content/macros","/conf/modal/content/macroconfig","/conf/page/macros"],l="";r.d(t,{},{V:function(e,t=!1){let{context:r}=(0,i.wC)(),{location:{pathname:d}}=(0,o.k)(),s=t?a.includes(d):a.includes(d)||r?.extension?.macro?.isConfiguring||!1;return(0,n.useEffect)(()=>{""===l&&(l=e)},[e,s]),s}})},26758(e,t,r){r.d(t,{y:()=>s});var i=r(26706),o=r(40070),n=r(58682),a=r(26164),l=r(29506),d=r(20993);function s({Component:e,preview:t,moduleKey:r,onPreviewConfigChange:c,...m}){let f=(0,a.V)("Config Wrapper"),u=(0,o.Z)();return((0,n.useEffect)(()=>{!t&&f&&u({to:l.h})},[f,u,t]),"function"!=typeof e&&("object"!=typeof e||null===e||"symbol"!=typeof e.$$typeof))?null:t||!f?(0,i.jsx)(e,{preview:t,moduleKey:r,onPreviewConfigChange:c,...m}):(0,i.jsx)(d.V,{id:"button-config",children:(0,i.jsx)("div",{className:"h-full w-full flex items-center justify-center",children:(0,i.jsx)("div",{})})})}},54182(e,t,r){r.d(t,{Z:()=>c});var i=r(26706),o=r(53347),n=r(95109),a=r(87451),l=r(78909),d=r(58682);let s={USE_PROFILES:{svg:!0,svgFilters:!0,html:!0},ADD_TAGS:["foreignObject","style"],ADD_ATTR:["xmlns","style","class","dominant-baseline","role","viewBox","data-mermaid-url","data-url"],HTML_INTEGRATION_POINTS:{foreignobject:!0},FORBID_TAGS:["script","iframe","object","embed","applet","audio","video","link","base","meta","form","input","button","textarea"],FORBID_ATTR:["onclick","onload","onerror","onmouseover","onmouseout","onfocus","onblur","onanimationend","onanimationiteration","onanimationstart","ontransitionend","onbegin","onend","onrepeat","srcdoc","data"]};function c({value:e,height:t,width:m,darkMode:f=!1,className:u,onRender:p,onError:g,openUrl:b,nodes:h}){let k=(0,d.useRef)(null),y=(0,d.useRef)(null),[v,A]=(0,d.useState)(!0),[x,E]=(0,d.useState)(null),[j,w]=(0,d.useState)(null),C=(0,d.useCallback)((e,t)=>{let r={};if(t)for(let e of t)e.url&&(r[e.id.replace(/[^a-zA-Z0-9]/g,"_")]=e.url);else for(let t of e.split("\n")){let e=t.trim();if(e.startsWith("click ")){let t=e.match(/click\s+(\w+)\s+"([^"]+)"/);if(t){let[,e,i]=t;r[e]=i}}}return r},[]),L=(0,d.useCallback)(t=>{if(!b)return;let r=t.target,i=0;for(;r&&i<100;){let o=r.getAttribute("href");if(o){b(o),t.preventDefault();break}let n=r.getAttribute("xlink:href");if(n){b(n),t.preventDefault();break}let a=r.getAttribute("data-mermaid-url");if(a){b(a),t.preventDefault();break}let l=r.getAttribute("data-url")||r.getAttribute("data-href");if(l){b(l),t.preventDefault();break}if(r.id){let i=C(e,h),o=r.id.match(/flowchart-(\d+)-/),n=o?o[1]:r.id;if(i[n]){b(i[n]),t.preventDefault();break}}r=r.parentElement,i++}},[b,e,h,C]),S=(0,d.useCallback)(t=>{b&&(y.current&&t.removeEventListener("click",y.current),t.addEventListener("click",L),y.current=L,Object.keys(C(e,h)).forEach(e=>{let r=CSS.escape(e),i=t.querySelector(`[id^="flowchart-${r}-"]`);i&&(i.style.cursor="pointer")}))},[b,e,h,C,L]);return((0,d.useEffect)(()=>{(async()=>{try{let e=await Promise.all([r.e(6364),r.e(6202),r.e(6185),r.e(7196)]).then(r.bind(r,84974)),t=e.default||e,i=t.initialize||t.default?.initialize;i&&i({startOnLoad:!1,theme:f?"dark":"base",securityLevel:"strict",fontFamily:'"Trebuchet MS", verdana, arial, sans-serif',look:"classic",layout:"dagre",flowchart:{useMaxWidth:!0,htmlLabels:!0,curve:"basis"},mindmap:{useMaxWidth:!0},htmlLabels:!0,deterministicIds:!0,deterministicIDSeed:void 0,themeVariables:f?{primaryColor:"#ff6b6b",primaryTextColor:"#ffffff",primaryBorderColor:"#ffffff",lineColor:"#ffffff",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#1e1e1e",mainBkg:"#2d2d2d",secondBkg:"#3d3d3d",tertiaryBkg:"#4d4d4d"}:{primaryColor:"#ff6b6b",primaryTextColor:"#000000",primaryBorderColor:"#000000",lineColor:"#000000",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#ffffff",mainBkg:"#f8f9fa",secondBkg:"#e9ecef",tertiaryBkg:"#dee2e6"}}),w(t),A(!1)}catch(t){let e=t instanceof Error?t.message:"Failed to load Mermaid";E(e),A(!1),g?.(t instanceof Error?t:Error(e))}})()},[f,g]),(0,d.useEffect)(()=>{j&&k.current&&e.trim()&&(async()=>{try{E(null),k.current&&(k.current.innerHTML="");let t=j.initialize||j.default?.initialize;t&&t({startOnLoad:!1,theme:f?"dark":"base",securityLevel:"strict",fontFamily:'"Trebuchet MS", verdana, arial, sans-serif',look:"classic",layout:"dagre",flowchart:{useMaxWidth:!0,htmlLabels:!0,curve:"basis"},mindmap:{useMaxWidth:!0},htmlLabels:!0,deterministicIds:!0,deterministicIDSeed:void 0,themeVariables:f?{primaryColor:"#ff6b6b",primaryTextColor:"#ffffff",primaryBorderColor:"#ffffff",lineColor:"#ffffff",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#1e1e1e",mainBkg:"#2d2d2d",secondBkg:"#3d3d3d",tertiaryBkg:"#4d4d4d"}:{primaryColor:"#ff6b6b",primaryTextColor:"#000000",primaryBorderColor:"#000000",lineColor:"#000000",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#ffffff",mainBkg:"#f8f9fa",secondBkg:"#e9ecef",tertiaryBkg:"#dee2e6"}});let r=`mermaid-${Date.now()}-${Math.random().toString(36).substr(2,9)}`;try{let t=j.parse||j.default?.parse;t&&await t(e)}catch(t){let e=t instanceof Error?t.message:"Unknown parse error";throw Error(`Invalid diagram syntax: ${e}`,{cause:t})}let i=j.render||j.default?.render;if(!i)throw Error("Mermaid render method not available");let{svg:o}=await i(r,e);if(k.current){k.current.innerHTML=l.default.sanitize(o,s);let e=k.current.querySelector("svg");if(e){e.style.display="block",e.style.margin="0 auto",e.style.maxWidth="100%",e.style.maxHeight="100%",e.style.width="auto",e.style.height="auto",e.style.shapeRendering="geometricPrecision",e.style.imageRendering="auto",e.style.vectorEffect="non-scaling-stroke",e.style.strokeLinecap="round",e.style.strokeLinejoin="round",e.getAttribute("shape-rendering")||e.setAttribute("shape-rendering","geometricPrecision"),e.getAttribute("text-rendering")||e.setAttribute("text-rendering","geometricPrecision"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.querySelectorAll("path").forEach(e=>{e.setAttribute("fill","none"),e.setAttribute("fill-opacity","0"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.setAttribute("stroke-width","1")}),e.querySelectorAll("line, polyline").forEach(e=>{e.setAttribute("fill","none"),e.setAttribute("fill-opacity","0"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.setAttribute("stroke-width","1")}),e.querySelectorAll("*[stroke]").forEach(e=>{e.setAttribute("fill","none"),e.setAttribute("fill-opacity","0"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.setAttribute("stroke-width","1")}),e.querySelectorAll("foreignObject div, foreignObject span, foreignObject p").forEach(e=>{let t=e.getAttribute("style")||"";if(!/font-family\s*:/i.test(t)){let r=t.length>0&&!t.endsWith(";")?`${t}; `:t;e.setAttribute("style",`${r}font-family: "Trebuchet MS", verdana, arial, sans-serif;`)}});let t=document.documentElement.classList.contains("dark")||document.body.classList.contains("dark")||"dark"===document.documentElement.getAttribute("data-theme")||window.matchMedia("(prefers-color-scheme: dark)").matches,r=e.querySelector("style");if(r)if(f||t){let e=`
                  /* Dark mode fixes for all diagram types - AGGRESSIVE OVERRIDE */
                  [id^="mermaid-"] path,
                  [id^="mermaid-"] circle,
                  [id^="mermaid-"] rect,
                  [id^="mermaid-"] polygon,
                  [id^="mermaid-"] section { 
                    fill: #2d2d2d !important; 
                    stroke: #ffffff !important; 
                    stroke-width: 1px !important; 
                    stroke-linecap: round !important;
                    stroke-linejoin: round !important;
                    vector-effect: non-scaling-stroke !important;
                  }
                  /* AGGRESSIVE line rendering fix - target ALL possible line elements */
                  [id^="mermaid-"] path,
                  [id^="mermaid-"] path[stroke],
                  [id^="mermaid-"] line,
                  [id^="mermaid-"] polyline,
                  [id^="mermaid-"] g path,
                  [id^="mermaid-"] g line,
                  [id^="mermaid-"] svg path,
                  [id^="mermaid-"] svg line {
                    fill: none !important;
                    fill-opacity: 0 !important;
                    stroke: #ffffff !important;
                    stroke-width: 1px !important;
                    stroke-linecap: round !important;
                    stroke-linejoin: round !important;
                    vector-effect: non-scaling-stroke !important;
                    stroke-opacity: 1 !important;
                  }
                  /* Force clean lines on ALL elements with stroke attribute */
                  [id^="mermaid-"] *[stroke] {
                    fill: none !important;
                    fill-opacity: 0 !important;
                    stroke-width: 1px !important;
                    stroke-linecap: round !important;
                    stroke-linejoin: round !important;
                    vector-effect: non-scaling-stroke !important;
                  }
                  [id^="mermaid-"] text,
                  [id^="mermaid-"] tspan {
                    fill: #ffffff !important;
                    stroke: none !important;
                  }
                  /* HTML labels live in foreignObject (htmlLabels:true) - colored via CSS color, not fill */
                  [id^="mermaid-"] foreignObject div,
                  [id^="mermaid-"] foreignObject span,
                  [id^="mermaid-"] foreignObject p,
                  [id^="mermaid-"] .nodeLabel,
                  [id^="mermaid-"] .edgeLabel {
                    color: #ffffff !important;
                    fill: #ffffff !important;
                  }
                  /* Ensure mindmap sections have proper dark backgrounds */
                  [id^="mermaid-"] section {
                    background-color: #2d2d2d !important;
                  }
                `;r.textContent+=e}else{let e=`
                  /* Light mode fixes for all diagram types - AGGRESSIVE OVERRIDE */
                  [id^="mermaid-"] path,
                  [id^="mermaid-"] circle,
                  [id^="mermaid-"] rect,
                  [id^="mermaid-"] polygon,
                  [id^="mermaid-"] section { 
                    fill: #f8f9fa !important; 
                    stroke: #333333 !important; 
                    stroke-width: 1px !important; 
                    stroke-linecap: round !important;
                    stroke-linejoin: round !important;
                    vector-effect: non-scaling-stroke !important;
                  }
                  /* AGGRESSIVE line rendering fix - target ALL possible line elements */
                  [id^="mermaid-"] path,
                  [id^="mermaid-"] path[stroke],
                  [id^="mermaid-"] line,
                  [id^="mermaid-"] polyline,
                  [id^="mermaid-"] g path,
                  [id^="mermaid-"] g line,
                  [id^="mermaid-"] svg path,
                  [id^="mermaid-"] svg line {
                    fill: none !important;
                    fill-opacity: 0 !important;
                    stroke: #333333 !important;
                    stroke-width: 1px !important;
                    stroke-linecap: round !important;
                    stroke-linejoin: round !important;
                    vector-effect: non-scaling-stroke !important;
                    stroke-opacity: 1 !important;
                  }
                  /* Force clean lines on ALL elements with stroke attribute */
                  [id^="mermaid-"] *[stroke] {
                    fill: none !important;
                    fill-opacity: 0 !important;
                    stroke-width: 1px !important;
                    stroke-linecap: round !important;
                    stroke-linejoin: round !important;
                    vector-effect: non-scaling-stroke !important;
                  }
                  [id^="mermaid-"] text,
                  [id^="mermaid-"] tspan {
                    fill: #000000 !important;
                    stroke: none !important;
                  }
                  /* HTML labels live in foreignObject (htmlLabels:true) - colored via CSS color, not fill */
                  [id^="mermaid-"] foreignObject div,
                  [id^="mermaid-"] foreignObject span,
                  [id^="mermaid-"] foreignObject p,
                  [id^="mermaid-"] .nodeLabel,
                  [id^="mermaid-"] .edgeLabel {
                    color: #000000 !important;
                    fill: #000000 !important;
                  }
                  /* Add colorful backgrounds for mindmap sections */
                  [id^="mermaid-"] section:nth-child(1) { background-color: #ff6b6b !important; }
                  [id^="mermaid-"] section:nth-child(2) { background-color: #4ecdc4 !important; }
                  [id^="mermaid-"] section:nth-child(3) { background-color: #45b7d1 !important; }
                  [id^="mermaid-"] section:nth-child(4) { background-color: #96ceb4 !important; }
                  [id^="mermaid-"] section:nth-child(5) { background-color: #feca57 !important; }
                  [id^="mermaid-"] section:nth-child(6) { background-color: #ff9ff3 !important; }
                  [id^="mermaid-"] section:nth-child(7) { background-color: #54a0ff !important; }
                  [id^="mermaid-"] section:nth-child(8) { background-color: #5f27cd !important; }
                `;r.textContent+=e}}setTimeout(()=>{k.current&&S(k.current)},0)}p?.(o),A(!1)}catch(t){let e=t instanceof Error?t.message:"Failed to render Mermaid diagram";E(e),g?.(t instanceof Error?t:Error(e)),A(!1)}})()},[e,j,f,p,g,S]),(0,d.useEffect)(()=>()=>{k.current&&y.current&&k.current.removeEventListener("click",y.current)},[]),x)?(0,i.jsx)("div",{className:`min-h-4 rounded-default flex items-center justify-center ${u||""}`,style:{height:t?`${t}px`:"auto",minHeight:t?"200px":"auto"},children:(0,i.jsx)(o.N3,{title:"Mermaid Error",description:x,size:"sm"})}):v?(0,i.jsx)(n.$,{label:"Rendering diagram",className:(0,a.cn)("min-h-4",u),height:t?`${t}px`:"100%",minHeight:200,minWidth:200,style:{width:m?`${m}px`:"100%"}}):(0,i.jsx)("div",{ref:k,className:(0,a.cn)("mermaid-container",f?"dark":"light",u),"data-theme":f?"dark":"light",style:{height:t?`${t}px`:"100%",width:m?`${m}px`:"100%",minHeight:"200px",minWidth:"200px",colorScheme:f?"dark":"light",backgroundColor:"transparent",imageRendering:"auto",shapeRendering:"geometricPrecision",color:f?"#ffffff":"#000000",overflow:"hidden"}})}},57256(e,t,r){var i=r(19184);r.d(t,{},{p:function(e,t){var r=[];return(0,i.h)(e,{any:function(e){t(e)&&r.push(e)}}),r}})}}]);