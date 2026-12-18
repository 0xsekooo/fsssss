"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="37170672-5a4e-429a-a72c-a66add050f96",e._sentryDebugIdIdentifier="sentry-dbid-37170672-5a4e-429a-a72c-a66add050f96")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[58482],{51282(e,t,r){r.r(t),r.d(t,{ConfLinkGraphMacroContent:()=>v,default:()=>x});var i=r(26706),n=r(25041),a=r(76930),o=r(19170),l=r(26164),s=r(26758),d=r(84766),c=r(95109),f=r(53347),m=r(33494),u=r(54182),p=r(1977),g=r(58682),h=r(50010),b=r(9832);let k=/\/wiki\/spaces\/([a-zA-Z0-9~-]+)\/pages\/([0-9]+)/i,y=n.v.parse({});function v(e){let{context:t,openUrl:r,bridge:n}=(0,d.wC)(),{getContentByIds:s}=(0,a.g0)(),{adf:v,isPageEditing:x}=(0,o.M)(),w=(0,l.V)("Link Graph Macro"),A=(0,g.useMemo)(()=>{let r=e??{},i=t?.extension?.config??{};return{...y,...i,...r}},[t?.extension?.config,e]),L=(0,g.useMemo)(()=>A.labels?A.labels.split(",").map(e=>e.trim()).filter(Boolean):void 0,[A.labels]),E=A.page||t?.extension?.content?.id,{data:C}=(0,p.I)({queryKey:["current-page",E],queryFn:async()=>{if(!E)return null;let e=await s([Number(E)]);return e?.[0]||null},enabled:!!E}),{relations:S,generateMermaidCode:j,isLoading:N,error:$}=function(e){let{pageId:t,spaceKey:r,outgoingLevels:i=1,maxNodes:n=15,labels:o,rootAdf:l}=e,{context:s,siteUrl:c}=(0,d.wC)(),{getContentByIds:f}=(0,a.g0)(),{fetch:m}=(0,h.Tp)(),u=t||s?.extension?.content?.id,y=r||s?.extension?.space?.key,{adf:v}=(0,a.Dw)(u?Number(u):void 0,!0,{disabled:!!l}),x=l||v,w=(0,g.useMemo)(()=>{if(!x)return null;try{let e=(0,b.r)(x,c)||[],t=e.map(e=>{let t=e?.href||e?.url||"",r=e?.type||"";return`${r}:${t}`}).sort().join("|"),r=`${e.length}:${t}`;return r.length>0?r.substring(0,300):"empty"}catch(e){return null}},[x,c]),A=(0,g.useMemo)(()=>{if(!l)return null;try{return JSON.stringify(l).substring(0,100)}catch{return null}},[l]),{data:L,isLoading:E,error:C}=(0,p.I)({queryKey:["page-relations-adf",u,y,i,n,o,w,A,!!l],enabled:!!u&&!!x,queryFn:async()=>{let e=[],t=[],r=new Map;if(!u||!x)return{relations:e,nodes:Array.from(r.values()),edges:t};let a=e=>{if(!e)return[];let t=(0,b.r)(e,c)||[],r=[];for(let e of t){let t=e?.href||e?.url?.toString?.()||"";if(!t)continue;let i=(t.startsWith("/")?t:c?t.replace(c,""):t).match(k);i&&i[2]&&r.push(i[2])}return Array.from(new Set(r))},l=[],s=new Set,d=a(x).slice(0,n);for(let e of d)l.push({id:e,level:1}),t.push({from:String(u),to:e});if(d.length>0){let t=d.map(e=>Number(e)).filter(e=>!Number.isNaN(e));for(let i of(t.length>0?await f(t,["space","metadata.labels"]):[])||[]){if(!i)continue;if(o&&o.length>0){let e=i?.metadata?.labels,t=Array.isArray(e)?e.map(e=>e?.name??e):e?.results?.map(e=>e?.name)??[];if(!o.some(e=>t.includes(e)))continue}let t={id:String(i.id),title:i.title||"Untitled Page",url:i?._links?.webui?`${c}/wiki${i._links.webui}`:`${c}/wiki/spaces/${y}/pages/${i.id}`,type:i.type,relationshipType:"outgoing"};r.set(t.id,t),e.push(t)}}let p=l.splice(0,l.length);for(;p.length>0&&r.size<n;){let d=p.filter(e=>!s.has(e.id)&&(s.add(e.id),e.level<(i??1)));if(0===d.length)break;let u=d.map(()=>[]),g=0,h=async()=>{for(;g<d.length;){let e=g++;if(r.size>=n)return;try{let t=Number(d[e].id);if(Number.isNaN(t))continue;let r=await m(`/wiki/api/v2/pages/${t}?body-format=atlas_doc_format`);if(!r.ok)continue;let i=await r.json(),n=i?.body?.atlas_doc_format?.value??i?.body?.atlas_doc_format,o="string"==typeof n?(()=>{try{return JSON.parse(n)}catch{return}})():n;u[e]=o?a(o):[]}catch{}}};await Promise.all(Array.from({length:Math.min(6,d.length)},()=>h()));for(let a=0;a<d.length;a++){let m=d[a],p=u[a];if(0!==p.length)try{let a=p.filter(e=>!s.has(e)&&!r.has(e)).slice(0,Math.max(0,n-r.size)).map(e=>Number(e)).filter(e=>!Number.isNaN(e));if(a.length>0)for(let t of await f(a,["space","metadata.labels"])||[]){if(!t)continue;if(o&&o.length>0){let e=t?.metadata?.labels,r=Array.isArray(e)?e.map(e=>e?.name??e):e?.results?.map(e=>e?.name)??[];if(!o.some(e=>r.includes(e)))continue}let i={id:String(t.id),title:t.title||"Untitled Page",url:t?._links?.webui?`${c}/wiki${t._links.webui}`:`${c}/wiki/spaces/${y}/pages/${t.id}`,type:t.type,relationshipType:"outgoing"};r.has(i.id)||(r.set(i.id,i),e.push(i))}for(let e of p)r.has(e)&&t.push({from:m.id,to:e}),!s.has(e)&&m.level+1<=(i??1)&&l.push({id:e,level:m.level+1})}catch{}}p=l.splice(0,l.length)}return{relations:e,nodes:Array.from(r.values()),edges:t}},staleTime:3e5*!l,refetchOnWindowFocus:!1});return{relations:L?.relations||[],isLoading:E,error:C,generateMermaidCode:(e="LR",t="Current Page")=>{let r=L?.nodes||[],i=L?.edges||[];if(0===r.length)return null;let n=`graph ${e}
`,a=String(u??"current_page");for(let e of(n+=`    ${a}(("${t.replace(/"/g,'\\"')}"))
`,r)){let t=e.id.replace(/[^a-zA-Z0-9]/g,"_"),r=e.title.replace(/"/g,'\\"');n+=`    ${t}["${r}"]
`}for(let e of i){let t=(e.from===String(u)?a:e.from).replace(/[^a-zA-Z0-9]/g,"_"),r=e.to.replace(/[^a-zA-Z0-9]/g,"_");n+=`    ${t} --\x3e ${r}
`}return n}}}({pageId:A.page,spaceKey:A.space,incomingLevels:A.incomingLinkLevels,outgoingLevels:A.outgoingLinkLevels,maxNodes:A.maxNodes,labels:L,rootAdf:x?v:void 0}),M=C?.title||A.page||"Current Page",_=(0,g.useMemo)(()=>j(A.direction,M),[j,A.direction,M]);if((0,g.useEffect)(()=>{N||n?.view?.emitReadyEvent?.().catch(()=>{})},[N,n]),N)return(0,i.jsx)("div",{className:w?"w-full h-full overflow-auto":"rounded-default",children:(0,i.jsx)(c.$,{label:"Loading page relationships",height:"100%",minHeight:200,minWidth:200})});if($)return(0,i.jsx)("div",{className:"rounded-default flex items-center justify-center py-8",children:(0,i.jsx)(f.N3,{title:"Error loading link graph",description:`Failed to load page relationships: ${$.message}`,size:"sm"})});if(!_||0===S.length){let e=A.incomingLinkLevels>0,t=A.outgoingLinkLevels>0,r="No linked pages found";return e&&t?r="No incoming or outgoing links found for this page":e?r="No incoming links found for this page":t&&(r="No outgoing links found for this page"),(0,i.jsx)("div",{className:"rounded-default flex items-center justify-center py-8",children:(0,i.jsx)(f.N3,{title:"No page links",description:r,size:"sm"})})}return(0,i.jsx)("div",{className:w?"w-full h-full overflow-auto":"rounded-default",children:(0,i.jsx)(m.tH,{children:(0,i.jsx)("div",{className:w?"[&_.mermaid-container]:overflow-visible [&_.mermaid-container]:w-auto [&_.mermaid-container]:h-auto [&_.mermaid-container]:min-w-0 [&_.mermaid-container]:min-h-0 [&_svg]:!max-w-none [&_svg]:!max-h-none [&_svg]:!margin-0":"",children:(0,i.jsx)(u.Z,{value:_,className:w?"w-auto h-auto":"rounded-lg",openUrl:r,nodes:S.map(e=>({id:e.id.toString(),url:e.url}))})})})})}function x(e){return(0,i.jsx)(s.y,{Component:v,...e??{}})}},19170(e,t,r){r.d(t,{M:()=>c});var i=r(84766),n=r(63947),a=r(1977),o=r(58682),l=r(68130),s=r(50010);let d=!1;function c(e){let{getEditorContent:t}=(0,s.Tp)(),{context:r,siteUrl:c}=(0,i.wC)(),f=(0,o.useMemo)(()=>{let e=`${c}/wiki/spaces/${r?.extension?.space?.key}/${r?.extension?.content?.type}s/edit-v2/${r?.extension?.content?.id}`;return r?.extension?.isEditing||r?.extension?.location?.startsWith(e)},[r?.extension?.content?.id,r?.extension?.content?.type,r?.extension?.isEditing,r?.extension?.location,r?.extension?.space?.key,c]),m=e?.pollInterval??1e3,u=e?.debounceMs??2e3,p=e?.enabled!==!1&&f&&!!t,{data:g,isLoading:h,error:b}=(0,a.I)({queryKey:["editor-content",r?.extension?.content?.id],queryFn:async()=>{if(!t||d)return null;try{let e=await t(),r=JSON.parse(e.data),i=(0,n.Y8)(r,!0,!1);return{adf:r,text:i,data:e.data}}catch(e){return d=!0,null}},enabled:p,refetchInterval:!!p&&m,staleTime:0}),[k]=(0,l.d7)(g?.adf,u),[y]=(0,l.d7)(g?.text,u);return{adf:k,text:y,isLoading:!!p&&h,error:p?b:void 0,isPageEditing:f}}},54182(e,t,r){r.d(t,{Z:()=>c});var i=r(26706),n=r(53347),a=r(95109),o=r(87451),l=r(78909),s=r(58682);let d={USE_PROFILES:{svg:!0,svgFilters:!0,html:!0},ADD_TAGS:["foreignObject","style"],ADD_ATTR:["xmlns","style","class","dominant-baseline","role","viewBox","data-mermaid-url","data-url"],HTML_INTEGRATION_POINTS:{foreignobject:!0},FORBID_TAGS:["script","iframe","object","embed","applet","audio","video","link","base","meta","form","input","button","textarea"],FORBID_ATTR:["onclick","onload","onerror","onmouseover","onmouseout","onfocus","onblur","onanimationend","onanimationiteration","onanimationstart","ontransitionend","onbegin","onend","onrepeat","srcdoc","data"]};function c({value:e,height:t,width:f,darkMode:m=!1,className:u,onRender:p,onError:g,openUrl:h,nodes:b}){let k=(0,s.useRef)(null),y=(0,s.useRef)(null),[v,x]=(0,s.useState)(!0),[w,A]=(0,s.useState)(null),[L,E]=(0,s.useState)(null),C=(0,s.useCallback)((e,t)=>{let r={};if(t)for(let e of t)e.url&&(r[e.id.replace(/[^a-zA-Z0-9]/g,"_")]=e.url);else for(let t of e.split("\n")){let e=t.trim();if(e.startsWith("click ")){let t=e.match(/click\s+(\w+)\s+"([^"]+)"/);if(t){let[,e,i]=t;r[e]=i}}}return r},[]),S=(0,s.useCallback)(t=>{if(!h)return;let r=t.target,i=0;for(;r&&i<100;){let n=r.getAttribute("href");if(n){h(n),t.preventDefault();break}let a=r.getAttribute("xlink:href");if(a){h(a),t.preventDefault();break}let o=r.getAttribute("data-mermaid-url");if(o){h(o),t.preventDefault();break}let l=r.getAttribute("data-url")||r.getAttribute("data-href");if(l){h(l),t.preventDefault();break}if(r.id){let i=C(e,b),n=r.id.match(/flowchart-(\d+)-/),a=n?n[1]:r.id;if(i[a]){h(i[a]),t.preventDefault();break}}r=r.parentElement,i++}},[h,e,b,C]),j=(0,s.useCallback)(t=>{h&&(y.current&&t.removeEventListener("click",y.current),t.addEventListener("click",S),y.current=S,Object.keys(C(e,b)).forEach(e=>{let r=CSS.escape(e),i=t.querySelector(`[id^="flowchart-${r}-"]`);i&&(i.style.cursor="pointer")}))},[h,e,b,C,S]);return((0,s.useEffect)(()=>{(async()=>{try{let e=await Promise.all([r.e(56364),r.e(66202),r.e(46185),r.e(74815)]).then(r.bind(r,84974)),t=e.default||e,i=t.initialize||t.default?.initialize;i&&i({startOnLoad:!1,theme:m?"dark":"base",securityLevel:"strict",fontFamily:'"Trebuchet MS", verdana, arial, sans-serif',look:"classic",layout:"dagre",flowchart:{useMaxWidth:!0,htmlLabels:!0,curve:"basis"},mindmap:{useMaxWidth:!0},htmlLabels:!0,deterministicIds:!0,deterministicIDSeed:void 0,themeVariables:m?{primaryColor:"#ff6b6b",primaryTextColor:"#ffffff",primaryBorderColor:"#ffffff",lineColor:"#ffffff",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#1e1e1e",mainBkg:"#2d2d2d",secondBkg:"#3d3d3d",tertiaryBkg:"#4d4d4d"}:{primaryColor:"#ff6b6b",primaryTextColor:"#000000",primaryBorderColor:"#000000",lineColor:"#000000",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#ffffff",mainBkg:"#f8f9fa",secondBkg:"#e9ecef",tertiaryBkg:"#dee2e6"}}),E(t),x(!1)}catch(t){let e=t instanceof Error?t.message:"Failed to load Mermaid";A(e),x(!1),g?.(t instanceof Error?t:Error(e))}})()},[m,g]),(0,s.useEffect)(()=>{L&&k.current&&e.trim()&&(async()=>{try{A(null),k.current&&(k.current.innerHTML="");let t=L.initialize||L.default?.initialize;t&&t({startOnLoad:!1,theme:m?"dark":"base",securityLevel:"strict",fontFamily:'"Trebuchet MS", verdana, arial, sans-serif',look:"classic",layout:"dagre",flowchart:{useMaxWidth:!0,htmlLabels:!0,curve:"basis"},mindmap:{useMaxWidth:!0},htmlLabels:!0,deterministicIds:!0,deterministicIDSeed:void 0,themeVariables:m?{primaryColor:"#ff6b6b",primaryTextColor:"#ffffff",primaryBorderColor:"#ffffff",lineColor:"#ffffff",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#1e1e1e",mainBkg:"#2d2d2d",secondBkg:"#3d3d3d",tertiaryBkg:"#4d4d4d"}:{primaryColor:"#ff6b6b",primaryTextColor:"#000000",primaryBorderColor:"#000000",lineColor:"#000000",secondaryColor:"#4ecdc4",tertiaryColor:"#45b7d1",background:"#ffffff",mainBkg:"#f8f9fa",secondBkg:"#e9ecef",tertiaryBkg:"#dee2e6"}});let r=`mermaid-${Date.now()}-${Math.random().toString(36).substr(2,9)}`;try{let t=L.parse||L.default?.parse;t&&await t(e)}catch(t){let e=t instanceof Error?t.message:"Unknown parse error";throw Error(`Invalid diagram syntax: ${e}`,{cause:t})}let i=L.render||L.default?.render;if(!i)throw Error("Mermaid render method not available");let{svg:n}=await i(r,e);if(k.current){k.current.innerHTML=l.default.sanitize(n,d);let e=k.current.querySelector("svg");if(e){e.style.display="block",e.style.margin="0 auto",e.style.maxWidth="100%",e.style.maxHeight="100%",e.style.width="auto",e.style.height="auto",e.style.shapeRendering="geometricPrecision",e.style.imageRendering="auto",e.style.vectorEffect="non-scaling-stroke",e.style.strokeLinecap="round",e.style.strokeLinejoin="round",e.getAttribute("shape-rendering")||e.setAttribute("shape-rendering","geometricPrecision"),e.getAttribute("text-rendering")||e.setAttribute("text-rendering","geometricPrecision"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.querySelectorAll("path").forEach(e=>{e.setAttribute("fill","none"),e.setAttribute("fill-opacity","0"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.setAttribute("stroke-width","1")}),e.querySelectorAll("line, polyline").forEach(e=>{e.setAttribute("fill","none"),e.setAttribute("fill-opacity","0"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.setAttribute("stroke-width","1")}),e.querySelectorAll("*[stroke]").forEach(e=>{e.setAttribute("fill","none"),e.setAttribute("fill-opacity","0"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("vector-effect","non-scaling-stroke"),e.setAttribute("stroke-width","1")}),e.querySelectorAll("foreignObject div, foreignObject span, foreignObject p").forEach(e=>{let t=e.getAttribute("style")||"";if(!/font-family\s*:/i.test(t)){let r=t.length>0&&!t.endsWith(";")?`${t}; `:t;e.setAttribute("style",`${r}font-family: "Trebuchet MS", verdana, arial, sans-serif;`)}});let t=document.documentElement.classList.contains("dark")||document.body.classList.contains("dark")||"dark"===document.documentElement.getAttribute("data-theme")||window.matchMedia("(prefers-color-scheme: dark)").matches,r=e.querySelector("style");if(r)if(m||t){let e=`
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
                `;r.textContent+=e}}setTimeout(()=>{k.current&&j(k.current)},0)}p?.(n),x(!1)}catch(t){let e=t instanceof Error?t.message:"Failed to render Mermaid diagram";A(e),g?.(t instanceof Error?t:Error(e)),x(!1)}})()},[e,L,m,p,g,j]),(0,s.useEffect)(()=>()=>{k.current&&y.current&&k.current.removeEventListener("click",y.current)},[]),w)?(0,i.jsx)("div",{className:`min-h-4 rounded-default flex items-center justify-center ${u||""}`,style:{height:t?`${t}px`:"auto",minHeight:t?"200px":"auto"},children:(0,i.jsx)(n.N3,{title:"Mermaid Error",description:w,size:"sm"})}):v?(0,i.jsx)(a.$,{label:"Rendering diagram",className:(0,o.cn)("min-h-4",u),height:t?`${t}px`:"100%",minHeight:200,minWidth:200,style:{width:f?`${f}px`:"100%"}}):(0,i.jsx)("div",{ref:k,className:(0,o.cn)("mermaid-container",m?"dark":"light",u),"data-theme":m?"dark":"light",style:{height:t?`${t}px`:"100%",width:f?`${f}px`:"100%",minHeight:"200px",minWidth:"200px",colorScheme:m?"dark":"light",backgroundColor:"transparent",imageRendering:"auto",shapeRendering:"geometricPrecision",color:m?"#ffffff":"#000000",overflow:"hidden"}})}},9832(e,t,r){var i=r(57256),n=r(19184),a=r(6227);r.d(t,{},{r:function(e,t){let r=[],o=(e,i)=>{let n;if(!e||e.startsWith("#"))return;let o=e.startsWith("/")||t&&e.startsWith(t),l=a.J.EXTERNAL;if(o){let r=e.replace(t??"","");l=r.startsWith("/wiki")?a.J.CONFLUENCE:r.startsWith("/bitbucket")?a.J.BITBUCKET:a.J.JIRA}let s="";try{s=(n=l!==a.J.EXTERNAL&&t&&e.startsWith("/")?new URL(e,t):new URL(e))?n.href:""}catch{s=""}let d=r.find(e=>e.href===s);if(d)d.count++;else{let e,t;try{let r=new URL(s);e=r.hostname,t=r.pathname}catch{}r.push({href:s,domain:e,path:t,count:1,type:l,text:i,url:n})}};for(let t of(0,i.p)(e,e=>(e.marks??[]).some(e=>"link"===e.type))){let e=t?.marks?.find(e=>"link"===e.type);e?.attrs?.href&&o(e?.attrs?.href,t?.text)}return(0,n.h)(e,{inlineCard:e=>{o(e?.attrs?.url,e?.text)},blockCard:e=>{o(e?.attrs?.url,e?.text)},embedCard:e=>{o(e?.attrs?.url,e?.text)}}),r.filter(e=>!e.href.startsWith("#"))}})},42292(e,t){Object.defineProperty(t,"__esModule",{value:!0});var r="circle-info",i=["info-circle"],n="f05a",a="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM216 336c-13.3 0-24 10.7-24 24s10.7 24 24 24l80 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-8 0 0-88c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l24 0 0 64-24 0zm40-144a32 32 0 1 0 0-64 32 32 0 1 0 0 64z";t.definition={prefix:"far",iconName:r,icon:[512,512,i,n,a]},t.faCircleInfo=t.definition,t.prefix="far",t.iconName=r,t.width=512,t.height=512,t.ligatures=i,t.unicode=n,t.svgPathData=a,t.aliases=i}}]);