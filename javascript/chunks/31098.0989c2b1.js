"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="a1be383d-37b5-4f1a-8bec-cd2f245c51eb",e._sentryDebugIdIdentifier="sentry-dbid-a1be383d-37b5-4f1a-8bec-cd2f245c51eb")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[31098],{79514(e,t,r){r.r(t),r.d(t,{ConfSpaceGraphMacroContent:()=>g,default:()=>b});var i=r(26706),n=r(56937),a=r(26164),o=r(26758),l=r(84766),s=r(95109),d=r(53347),c=r(33494),f=r(54182),m=r(58682),u=r(76930),p=r(1977);let h=n.B.parse({});function g(e){let{context:t,openUrl:r,bridge:n}=(0,l.wC)(),o=(0,a.V)("Space Graph Macro"),g=(0,m.useMemo)(()=>{let r=e??{},i=t?.extension?.config??{};return{...h,...i,...r}},[t?.extension?.config,e]),{nodes:b,generateMermaidCode:k,isLoading:y,error:v}=function(e){let{spaceKey:t,rootPageId:r,depth:i=2,maxNodes:n=25}=e,{context:a,siteUrl:o}=(0,l.wC)(),{searchForContent:s,getContentByIds:d}=(0,u.g0)(),c=t||a?.extension?.space?.key,f=a?.extension?.content?.id?String(a?.extension?.content?.id):void 0,{data:m,isLoading:h,error:g}=(0,p.I)({queryKey:["space-hierarchy",c,r,f,i,n],queryFn:async()=>{try{let e,t=[],a=[],l=new Set,m=async e=>{let t,r=[],i=`type = "page" AND parent = "${e}" ORDER BY title ASC`;do{let e=Math.min(25,n-r.length);if(e<=0)break;let a=await s(i,t,e,["content.ancestors"]),o=Array.isArray(a?.results)?a.results:[];r.push(...o),t=a?.nextCursor}while(t&&r.length<n)return r.slice(0,n)},u=async e=>{let r={id:e.id,title:e.title,url:e._links?.webui?`${o}/wiki${e._links?.webui}`:`${o}/wiki/pages/${e.id}`,level:0,type:e.type,parentId:void 0};if(t.push(r),l.add(e.id),0===i)return;let n=[e.id],s=0;for(;n.length>0&&s<i;){let e=n,r=Array(e.length),d=0,c=async()=>{for(;d<e.length;){let t=d++;r[t]=await m(e[t])}};await Promise.all(Array.from({length:Math.min(6,e.length)},()=>c()));let f=[];e.forEach((e,n)=>{for(let d of r[n]??[]){if(!d?.id||!d?.title||l.has(d.id))continue;let r={id:d.id,title:d.title,url:d._links?.webui?`${o}/wiki${d._links?.webui}`:`${o}/wiki/pages/${d.id}`,level:s+1,type:d.type,parentId:e};t.push(r),l.add(d.id),a.push({from:e,to:d.id}),r.level<i&&f.push(d.id)}}),n=f,s++}};if(r){let e;if(/^\d+$/.test(r)){let t=`type = "page" AND id = "${r}"`,i=await s(t,void 0,1,["content.ancestors"]);e=i?.results?.[0]}else{let t=c?`type = "page" AND space = "${c}" AND title ~ "${r.replace(/"/g,'\\"')}"`:`type = "page" AND title ~ "${r.replace(/"/g,'\\"')}"`,i=await s(t,void 0,1,["content.ancestors"]);e=i?.results?.[0]}if(!e)return{nodes:[],links:[]};return await u(e),{nodes:t,links:a}}let p=c;if(!p&&f)try{let t=Number(f),r=await d([t],["ancestors","space"]),i=r?.[0];p=p||i?.space?.key;let n=Array.isArray(i?.ancestors)?i?.ancestors:[];e=n.find(e=>"string"==typeof e?._links?.webui&&e._links.webui.includes(`/spaces/${p}/overview`))||(0===n.length&&"string"==typeof i?._links?.webui&&i._links.webui.includes(`/spaces/${p}/overview`)?i:void 0)}catch{}if(!e){let t;if(!p)return{nodes:[],links:[]};let r=`type = "page" AND space = "${p}" ORDER BY title ASC`,i=0;do{let n=await s(r,t,25,["content.ancestors"]);e=(n?.results??[]).find(e=>"string"==typeof e?._links?.webui&&e._links.webui.includes(`/spaces/${p}/overview`)||Array.isArray(e?.ancestors)&&0===e.ancestors.length),t=n?.nextCursor,i++}while(!e&&t&&i<40)}if(!e)return{nodes:[],links:[]};return await u(e),{nodes:t,links:a}}catch(e){return{nodes:[],links:[]}}},enabled:!!(c||r||f),staleTime:3e5,refetchOnWindowFocus:!1});return{nodes:m?.nodes||[],links:m?.links||[],hierarchyData:m,isLoading:h,error:g,generateMermaidCode:(e="LR")=>{if(!m||0===m.nodes.length)return null;let{nodes:t,links:r}=m,i=`graph ${e}
`;for(let e of t){let t=e.id.replace(/[^a-zA-Z0-9]/g,"_"),r=e.title.replace(/"/g,'\\"');i+=`    ${t}["${r}"]
`}for(let e of r){let t=e.from.replace(/[^a-zA-Z0-9]/g,"_"),r=e.to.replace(/[^a-zA-Z0-9]/g,"_");i+=`    ${t} --\x3e ${r}
`}return i}}}({spaceKey:g.space,rootPageId:g.page,depth:g.depth,maxNodes:g.maxNodes}),w=(0,m.useMemo)(()=>k(g.direction),[k,g.direction]);return((0,m.useEffect)(()=>{y||n?.view?.emitReadyEvent?.().catch(()=>{})},[y,n]),y)?(0,i.jsx)("div",{className:o?"w-full h-full overflow-auto":"rounded-default w-full h-full",children:(0,i.jsx)(s.$,{label:"Loading space hierarchy",className:"min-h-4",height:"100%",minHeight:200,minWidth:200})}):v?(0,i.jsx)("div",{className:"min-h-4 rounded-default flex items-center justify-center py-8",children:(0,i.jsx)(d.N3,{title:"Error loading space graph",description:`Failed to load page hierarchy: ${v.message}`,size:"sm"})}):w&&0!==b.length?(0,i.jsx)("div",{className:o?"w-full h-full overflow-auto":"rounded-default w-full h-full",children:(0,i.jsx)(c.tH,{children:(0,i.jsx)("div",{className:o?"[&_.mermaid-container]:overflow-visible [&_.mermaid-container]:w-auto [&_.mermaid-container]:h-auto [&_.mermaid-container]:min-w-0 [&_.mermaid-container]:min-h-0 [&_svg]:!max-w-none [&_svg]:!max-h-none [&_svg]:!margin-0":"",children:(0,i.jsx)(f.Z,{value:w,className:o?"w-auto h-auto":"rounded-lg w-full",openUrl:r,nodes:b,height:void 0,width:void 0})})})}):(0,i.jsx)("div",{className:"min-h-4 rounded-default flex items-center justify-center py-8",children:(0,i.jsx)(d.N3,{title:"No pages found",description:`No pages found in ${g.space||"current space"}${g.page?` under page "${g.page}"`:""}`,size:"sm"})})}function b(e){return(0,i.jsx)(o.y,{Component:g,...e??{}})}},54182(e,t,r){r.d(t,{Z:()=>c});var i=r(26706),n=r(53347),a=r(95109),o=r(87451),l=r(78909),s=r(58682);let d={USE_PROFILES:{svg:!0,svgFilters:!0,html:!0},ADD_TAGS:["foreignObject","style"],ADD_ATTR:["xmlns","style","class","dominant-baseline","role","viewBox","data-mermaid-url","data-url"],HTML_INTEGRATION_POINTS:{foreignobject:!0},FORBID_TAGS:["script","iframe","object","embed","applet","audio","video","link","base","meta","form","input","button","textarea"],FORBID_ATTR:["onclick","onload","onerror","onmouseover","onmouseout","onfocus","onblur","onanimationend","onanimationiteration","onanimationstart","ontransitionend","onbegin","onend","onrepeat","srcdoc","data"]};function c({value:e,height:t,width:f,darkMode:m=!1,className:u,onRender:p,onError:h,openUrl:g,nodes:b}){let k=(0,s.useRef)(null),y=(0,s.useRef)(null),[v,w]=(0,s.useState)(!0),[A,x]=(0,s.useState)(null),[E,j]=(0,s.useState)(null),C=(0,s.useCallback)((e,t)=>{let r={};if(t)for(let e of t)e.url&&(r[e.id.replace(/[^a-zA-Z0-9]/g,"_")]=e.url);else for(let t of e.split("\n")){let e=t.trim();if(e.startsWith("click ")){let t=e.match(/click\s+(\w+)\s+"([^"]+)"/);if(t){let[,e,i]=t;r[e]=i}}}return r},[]),S=(0,s.useCallback)(t=>{if(!g)return;let r=t.target,i=0;for(;r&&i<100;){let n=r.getAttribute("href");if(n){g(n),t.preventDefault();break}let a=r.getAttribute("xlink:href");if(a){g(a),t.preventDefault();break}let o=r.getAttribute("data-mermaid-url");if(o){g(o),t.preventDefault();break}let l=r.getAttribute("data-url")||r.getAttribute("data-href");if(l){g(l),t.preventDefault();break}if(r.id){let i=C(e,b),n=r.id.match(/flowchart-(\d+)-/),a=n?n[1]:r.id;if(i[a]){g(i[a]),t.preventDefault();break}}r=r.parentElement,i++}},[g,e,b,C]),$=(0,s.useCallback)(t=>{g&&(y.current&&t.removeEventListener("click",y.current),t.addEventListener("click",S),y.current=S,Object.keys(C(e,b)).forEach(e=>{let r=CSS.escape(e),i=t.querySelector(`[id^="flowchart-${r}-"]`);i&&(i.style.cursor="pointer")}))},[g,e,b,C,S]);return((0,s.useEffect)(()=>{(async()=>{try{let e=await Promise.all([r.e(56364),r.e(66202),r.e(46185),r.e(74815)]).then(r.bind(r,84974)),t=e.default||e,i=t.initialize||t.default?.initialize;i&&i({startOnLoad:!1,theme:m?"dark":"base",securityLevel:"strict",fontFamily:'"Trebuchet MS", verdana, arial, sans-serif',look:"classic",layout:"dagre",flowchart:{useMaxWidth:!0,htmlLabels:!0,curve:"basis"},mindmap:{useMaxWidth:!0},htmlLabels:!0,deterministicIds:!0,deterministicIDSeed:void 0,themeVariables:m?{primaryColor:"#ff6b6b",primaryTextColor:"#ffffff",primaryBorderColor:"#ffffff",lineColor:"#ffffff",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#1e1e1e",mainBkg:"#2d2d2d",secondBkg:"#3d3d3d",tertiaryBkg:"#4d4d4d"}:{primaryColor:"#ff6b6b",primaryTextColor:"#000000",primaryBorderColor:"#000000",lineColor:"#000000",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#ffffff",mainBkg:"#f8f9fa",secondBkg:"#e9ecef",tertiaryBkg:"#dee2e6"}}),j(t),w(!1)}catch(t){let e=t instanceof Error?t.message:"Failed to load Mermaid";x(e),w(!1),h?.(t instanceof Error?t:Error(e))}})()},[m,h]),(0,s.useEffect)(()=>{E&&k.current&&e.trim()&&(async()=>{try{x(null),k.current&&(k.current.innerHTML="");let t=E.initialize||E.default?.initialize;t&&t({startOnLoad:!1,theme:m?"dark":"base",securityLevel:"strict",fontFamily:'"Trebuchet MS", verdana, arial, sans-serif',look:"classic",layout:"dagre",flowchart:{useMaxWidth:!0,htmlLabels:!0,curve:"basis"},mindmap:{useMaxWidth:!0},htmlLabels:!0,deterministicIds:!0,deterministicIDSeed:void 0,themeVariables:m?{primaryColor:"#ff6b6b",primaryTextColor:"#ffffff",primaryBorderColor:"#ffffff",lineColor:"#ffffff",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#1e1e1e",mainBkg:"#2d2d2d",secondBkg:"#3d3d3d",tertiaryBkg:"#4d4d4d"}:{primaryColor:"#ff6b6b",primaryTextColor:"#000000",primaryBorderColor:"#000000",lineColor:"#000000",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#ffffff",mainBkg:"#f8f9fa",secondBkg:"#e9ecef",tertiaryBkg:"#dee2e6"}});let r=`mermaid-${Date.now()}-${Math.random().toString(36).substr(2,9)}`;try{let t=E.parse||E.default?.parse;t&&await t(e)}catch(t){let e=t instanceof Error?t.message:"Unknown parse error";throw Error(`Invalid diagram syntax: ${e}`,{cause:t})}let i=E.render||E.default?.render;if(!i)throw Error("Mermaid render method not available");let{svg:n}=await i(r,e);if(k.current){k.current.innerHTML=l.default.sanitize(n,d);let e=k.current.querySelector("svg");if(e){e.style.display="block",e.style.margin="0 auto",e.style.maxWidth="100%",e.style.maxHeight="100%",e.style.width="auto",e.style.height="auto",e.style.shapeRendering="geometricPrecision",e.style.imageRendering="auto",e.style.vectorEffect="non-scaling-stroke",e.style.strokeLinecap="round",e.style.strokeLinejoin="round",e.getAttribute("shape-rendering")||e.setAttribute("shape-rendering","geometricPrecision"),e.getAttribute("text-rendering")||e.setAttribute("text-rendering","geometricPrecision"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.querySelectorAll("path").forEach(e=>{e.setAttribute("fill","none"),e.setAttribute("fill-opacity","0"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.setAttribute("stroke-width","1")}),e.querySelectorAll("line, polyline").forEach(e=>{e.setAttribute("fill","none"),e.setAttribute("fill-opacity","0"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.setAttribute("stroke-width","1")}),e.querySelectorAll("*[stroke]").forEach(e=>{e.setAttribute("fill","none"),e.setAttribute("fill-opacity","0"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.setAttribute("stroke-width","1")}),e.querySelectorAll("foreignObject div, foreignObject span, foreignObject p").forEach(e=>{let t=e.getAttribute("style")||"";if(!/font-family\s*:/i.test(t)){let r=t.length>0&&!t.endsWith(";")?`${t}; `:t;e.setAttribute("style",`${r}font-family: "Trebuchet MS", verdana, arial, sans-serif;`)}});let t=document.documentElement.classList.contains("dark")||document.body.classList.contains("dark")||"dark"===document.documentElement.getAttribute("data-theme")||window.matchMedia("(prefers-color-scheme: dark)").matches,r=e.querySelector("style");if(r)if(m||t){let e=`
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
                `;r.textContent+=e}}setTimeout(()=>{k.current&&$(k.current)},0)}p?.(n),w(!1)}catch(t){let e=t instanceof Error?t.message:"Failed to render Mermaid diagram";x(e),h?.(t instanceof Error?t:Error(e)),w(!1)}})()},[e,E,m,p,h,$]),(0,s.useEffect)(()=>()=>{k.current&&y.current&&k.current.removeEventListener("click",y.current)},[]),A)?(0,i.jsx)("div",{className:`min-h-4 rounded-default flex items-center justify-center ${u||""}`,style:{height:t?`${t}px`:"auto",minHeight:t?"200px":"auto"},children:(0,i.jsx)(n.N3,{title:"Mermaid Error",description:A,size:"sm"})}):v?(0,i.jsx)(a.$,{label:"Rendering diagram",className:(0,o.cn)("min-h-4",u),height:t?`${t}px`:"100%",minHeight:200,minWidth:200,style:{width:f?`${f}px`:"100%"}}):(0,i.jsx)("div",{ref:k,className:(0,o.cn)("mermaid-container",m?"dark":"light",u),"data-theme":m?"dark":"light",style:{height:t?`${t}px`:"100%",width:f?`${f}px`:"100%",minHeight:"200px",minWidth:"200px",colorScheme:m?"dark":"light",backgroundColor:"transparent",imageRendering:"auto",shapeRendering:"geometricPrecision",color:m?"#ffffff":"#000000",overflow:"hidden"}})}},42292(e,t){Object.defineProperty(t,"__esModule",{value:!0});var r="circle-info",i=["info-circle"],n="f05a",a="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM216 336c-13.3 0-24 10.7-24 24s10.7 24 24 24l80 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-8 0 0-88c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l24 0 0 64-24 0zm40-144a32 32 0 1 0 0-64 32 32 0 1 0 0 64z";t.definition={prefix:"far",iconName:r,icon:[512,512,i,n,a]},t.faCircleInfo=t.definition,t.prefix="far",t.iconName=r,t.width=512,t.height=512,t.ligatures=i,t.unicode=n,t.svgPathData=a,t.aliases=i}}]);