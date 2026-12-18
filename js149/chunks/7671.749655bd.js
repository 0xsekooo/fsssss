"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="555652c2-07b6-403b-9b8a-5b75a486f8d3",e._sentryDebugIdIdentifier="sentry-dbid-555652c2-07b6-403b-9b8a-5b75a486f8d3")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[7671],{949098(e,t,n){n.d(t,{ConfDiagramRender:()=>ex,a7:()=>ef});var r=n(926706),a=n(467921),i=n(531542),l=n(340425),o=n(189817),s=n(925436),c=n(884766),d=n(434220),u=n(834581),m=n(792900),h=n(434533),g=n(995109),p=n(787451),f=n(133494),w=n(253347),b=n(413040),y=n(188169),x=n(415524),v=n(670708),k=n(721741),S=n(915908),C=n(268050),A=n(777213),E=n(542049),j=n(975516),M=n(258682),N=n(619515),D=n(750010),L=n(56622),$=n(645791),F=n(732607);let T={id:"confluence",useSettingsQuery:n(677221).N,useAiEnabled:L.H,useHostFetch:function(){return(0,D.Tp)().fetch},useIsSiteAdmin:$.y};function R(){return(0,F.Sl)()??T}var z=n(200632),P=n(353504),I=n(916334),B=n(451776),H=n(101257),O=n(189325),G=n(436224),U=n(576315),q=n(588585),_=n(405009),W=n(228952),V=n(329134),Z=n(51956),J=n(375934),K=n(995932),X=JSON.parse('{"tidy":{"label":"Tidy the layout","hint":"Reflow for readability, same content"},"labels":{"label":"Label the gaps","hint":"Name unlabelled edges, branches and generic nodes"},"styling":{"label":"Add colour and styling","hint":"Consistent theme using native styling syntax"},"walkthrough":{"label":"Walk me through it","hint":"Step by step, start to finish"},"critique":{"label":"What\'s missing or unclear?","hint":"Dead ends, gaps, uncovered branches"},"summary":{"label":"Summarise in 3 bullets","hint":"Purpose, main parts, outcome"}}');let Y=(0,K.Hx)("diagrams",{chat:X},{de:()=>n.e(8927).then(n.bind(n,492504)).then(e=>e.DIAGRAMS_DE),nl:()=>n.e(95722).then(n.bind(n,377530)).then(e=>e.DIAGRAMS_NL),es:()=>n.e(31812).then(n.bind(n,134274)).then(e=>e.DIAGRAMS_ES),fr:()=>n.e(5644).then(n.bind(n,266110)).then(e=>e.DIAGRAMS_FR)});function Q(e){return(0,A.J8)(Y)(e)}function ee(e){return e.slice(-10).map(e=>{let t=e.content.length>1500?e.content.substring(0,1500)+"… (truncated)":e.content;return"assistant"===e.role&&e.undone&&(t+=" (Note: the user undid this change, so it is NOT in the current diagram.)"),{role:e.role,content:t}})}let et=({onClose:e,onSendMessage:t,diagramCode:n,language:a,wsReady:i=!0,canEdit:l=!1,diagramTooLarge:o=!1,onDiagramEdit:s})=>{let{t:d}=(0,A.DU)(N.y),{openUrl:u}=(0,c.wC)(),{createDiagramFromText:m}=(0,H.t)({type:"diagram",externalRendering:(0,I.a)()}),[h,g]=(0,M.useState)([]),[f,w]=(0,M.useState)(""),[y,C]=(0,M.useState)(!1),E=(0,M.useRef)(null),j=(0,M.useRef)(null),D=(0,M.useRef)(null),L=(0,M.useRef)([]);L.current=h,(0,M.useEffect)(()=>{if(E.current){let e=E.current.querySelector("[data-radix-scroll-area-viewport]");e&&(e.scrollTop=e.scrollHeight)}},[h]),(0,M.useEffect)(()=>{j.current&&j.current.focus()},[]),(0,M.useEffect)(()=>{g([])},[a]);let $=(0,M.useCallback)(async e=>{if(l&&s&&!o){let t=function(e){let t=e.match(/```(?:\w+)?[ \t]*\n([\s\S]*?)```/);if(!t)return null;let n=t[1].trim();if(!n)return null;let r=e.indexOf(t[0])+t[0].length;return{code:n,explanation:e.substring(r).trim()}}(e);if(t)try{let e=await m("Return this "+a+" diagram, corrected so it renders without errors:\n\n"+t.code,a);return D.current=n,s(e),(0,O.M)("ai_diagram_chat_edited",{language:a}),{role:"assistant",content:t.explanation||d("view.chat.updatedFallback"),appliedCode:e}}catch(e){return{role:"assistant",content:d("view.chat.repairFailed",{language:a,error:e instanceof Error?e.message:String(e)})}}}return{role:"assistant",content:e}},[l,s,o,n,m,a,d]),F=(0,M.useCallback)(async()=>{if(!f.trim()||y||!i)return;let e=f.trim(),n=ee(L.current);w(""),C(!0),g(t=>[...t,{role:"user",content:e}]);try{let r=await t(e,n),a=await $(r);g(e=>[...e,a])}catch(e){g(e=>[...e,{role:"assistant",content:d("view.chat.sendFailed")}])}finally{C(!1)}},[f,y,i,t,$,d]),T=(0,M.useCallback)(e=>{"Enter"!==e.key||e.shiftKey||(e.preventDefault(),F())},[F]),R=(0,M.useCallback)(async e=>{if(!i)return;let n=ee(L.current);w(""),C(!0),g(t=>[...t,{role:"user",content:e.label}]);try{let r=await t(e.prompt,n),a=await $(r);g(e=>[...e,a])}catch(e){g(e=>[...e,{role:"assistant",content:d("view.chat.sendFailed")}])}finally{C(!1)}},[i,t,$,d]),z=(0,M.useCallback)(e=>{s&&D.current&&(s(D.current),D.current=null,g(t=>t.map((t,n)=>n===e?{...t,undone:!0}:t)))},[s]),P=(0,M.useMemo)(()=>(function({canEdit:e,language:t}){return e?[{label:Q("chat.tidy.label"),hint:Q("chat.tidy.hint"),prompt:`Improve the layout and readability of this ${t} diagram without changing what it says. Choose the flow direction that suits the shape of the graph, reduce crossing and overlapping connections, put related nodes next to each other (use subgraphs or grouping if the syntax supports it), and wrap or shorten labels that are far longer than the rest. Do not add, remove, rename or reconnect any nodes or edges, and do not change colours.`},{label:Q("chat.labels.label"),hint:Q("chat.labels.hint"),prompt:`Fill in the missing text in this ${t} diagram. Label every unlabelled connection, name every branch out of a decision (for example yes/no, success/failure) so no outcome is ambiguous, and replace placeholder names such as "Node 1", "Process" or "Step 2" with a specific name inferred from the surrounding context. Keep the existing structure exactly: no new or removed nodes or edges, no layout or colour changes.`},{label:Q("chat.styling.label"),hint:Q("chat.styling.hint"),prompt:`Apply consistent colour and styling to this ${t} diagram using its native styling syntax. Give each kind of node its own fill and border colour, keep text contrast readable on both light and dark backgrounds, and visually distinguish the entry and exit (or otherwise most important) nodes. Use a small palette of at most four colours. Do not change any node, label, edge or the layout direction.`}]:[{label:Q("chat.walkthrough.label"),hint:Q("chat.walkthrough.hint"),prompt:"Walk me through this diagram step by step, following the flow from its entry point to each end point. Use a numbered list with one short line per step, and note where the path branches."},{label:Q("chat.critique.label"),hint:Q("chat.critique.hint"),prompt:"Review this diagram critically and list what is missing, ambiguous or inconsistent: unlabelled connections, dead ends with no exit, decisions where not every outcome is covered, unreachable nodes, and duplicated or contradictory steps. Bullet points, most important first. If you find nothing wrong, say so plainly instead of inventing issues."},{label:Q("chat.summary.label"),hint:Q("chat.summary.hint"),prompt:"Summarise this diagram in exactly three bullet points: what it is for, its main components or stages, and what it ends in. One sentence per bullet, no preamble."}]})({canEdit:l&&!o,language:a}),[l,o,a]),B=(0,M.useCallback)(e=>{navigator.clipboard.writeText(e).then(()=>{J.toast.success(d("view.chat.copied"))}).catch(e=>{J.toast.error(d("view.chat.copyFailed"))})},[d]);return(0,r.jsxs)("div",{className:"h-full flex flex-col bg-background border-l",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between px-4 py-3 border-b flex-shrink-0 select-none",children:[(0,r.jsx)("div",{className:"flex items-center gap-2",children:(0,r.jsx)("h3",{className:"font-semibold text-base",children:l&&!o?d("view.chat.titleEdit"):d("view.chat.titleAsk")})}),(0,r.jsx)(x.S,{content:d("view.chat.close"),children:(0,r.jsx)(b.$,{variant:"ghost",size:"xs",className:"h-7 w-7 p-0",onClick:e,children:(0,r.jsx)(v.I,{icon:Z.GR,size:"sm"})})})]}),l&&o&&(0,r.jsx)("div",{className:"px-4 py-2 bg-amber-50 dark:bg-amber-900/20 border-b text-xs text-amber-700 dark:text-amber-300",children:d("view.chat.tooLarge")}),0===h.length?(0,r.jsx)("div",{className:"flex-1 flex items-center justify-center px-4",children:(0,r.jsxs)("div",{className:"text-center max-w-sm mx-auto px-2 select-none",children:[(0,r.jsx)("h3",{className:"text-base md:text-lg font-semibold mb-2",children:l&&!o?d("view.chat.emptyEditTitle"):d("view.chat.emptyAskTitle")}),(0,r.jsx)("p",{className:"text-xs md:text-sm text-muted-foreground mb-4",children:l&&!o?d("view.chat.emptyEditHint"):d("view.chat.emptyAskHint")}),(0,r.jsx)("div",{className:"space-y-2",children:P.map(e=>(0,r.jsx)(b.$,{variant:"outline",className:"w-full text-left justify-start text-xs md:text-sm h-auto py-2 md:py-3 px-3 md:px-4 hover:bg-primary/5 hover:border-primary/20 transition-colors",onClick:()=>R(e),disabled:y||!i,children:(0,r.jsxs)("span",{className:"flex flex-col items-start gap-0.5",children:[(0,r.jsx)("span",{className:"font-medium",children:e.label}),(0,r.jsx)("span",{className:"text-[11px] font-normal text-muted-foreground line-clamp-2",children:e.hint})]})},e.label))})]})}):(0,r.jsx)(k.F,{className:"flex-1 px-4",ref:E,children:(0,r.jsxs)("div",{className:"space-y-3 py-4",children:[h.map((e,t)=>(0,r.jsx)("div",{className:(0,p.cn)("flex","assistant"===e.role?"justify-start":"justify-end"),children:(0,r.jsxs)("div",{className:(0,p.cn)("max-w-[85%] rounded-lg px-3 py-2 shadow-sm relative group","user"===e.role?"bg-primary text-white":"bg-muted/50 border border-border"),children:[(0,r.jsx)("div",{className:(0,p.cn)("text-sm prose prose-sm max-w-none","user"===e.role?"prose-invert [&_*]:text-white [&_code]:text-white [&_a]:text-white":"dark:prose-invert"),children:(0,r.jsx)(q.T,{text:e.content,openUrl:u})}),"assistant"===e.role&&!e.appliedCode&&(0,r.jsx)("div",{className:"absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity",children:(0,r.jsx)(x.S,{content:d("view.chat.copy"),children:(0,r.jsx)(b.$,{variant:"ghost",size:"xs",className:"h-6 w-6 p-0 hover:bg-background",onClick:()=>B(e.content),children:(0,r.jsx)(v.I,{icon:_.jP,size:"xs"})})})}),"assistant"===e.role&&e.appliedCode&&!e.undone&&(0,r.jsxs)("div",{className:"mt-2 flex items-center gap-2",children:[(0,r.jsxs)(b.$,{variant:"outline",size:"xs",className:"gap-1 text-xs",onClick:()=>z(t),children:[(0,r.jsx)(v.I,{icon:V.ub,size:"xs"}),d("view.chat.undo")]}),(0,r.jsx)("span",{className:"text-xs text-muted-foreground",children:d("view.chat.updated")})]}),"assistant"===e.role&&e.appliedCode&&e.undone&&(0,r.jsx)("div",{className:"mt-2",children:(0,r.jsx)("span",{className:"text-xs text-muted-foreground italic",children:d("view.chat.undone")})})]})},t)),y&&(0,r.jsx)("div",{className:"flex justify-start",children:(0,r.jsx)("div",{className:"max-w-[85%] rounded-lg px-3 py-2 bg-muted/50 border border-border shadow-sm",children:(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsx)(S.y,{size:"xs",inline:!0}),(0,r.jsx)("span",{className:"text-sm text-muted-foreground",children:d("view.chat.thinking")})]})})})]})}),(0,r.jsx)("div",{className:"border-t px-4 py-3 flex-shrink-0",children:i?(0,r.jsxs)("div",{className:"flex gap-2",children:[(0,r.jsx)(G.p,{ref:j,value:f,onChange:e=>w(e.target.value),onKeyPress:T,placeholder:l&&!o?d("view.chat.placeholderEdit"):d("view.chat.placeholderAsk"),disabled:y,className:"flex-1 text-sm"}),(0,r.jsx)(U.Y,{targetRef:j,disabled:y,className:"h-8 w-8 self-center"}),(0,r.jsx)(x.S,{content:d("view.chat.send"),children:(0,r.jsx)(b.$,{onClick:F,disabled:!f.trim()||y,size:"sm",className:"px-3",children:(0,r.jsx)(v.I,{icon:W.is,size:"sm"})})})]}):(0,r.jsxs)("div",{className:"flex items-center justify-center gap-2 py-2",children:[(0,r.jsx)(S.y,{size:"xs",inline:!0}),(0,r.jsx)("span",{className:"text-sm text-muted-foreground",children:d("view.chat.connecting")})]})})]})};var en=n(28175),er=n(304219),ea=n(821495),ei=n(595755);function el({hasStoredImage:e}){let t=R(),{isSiteAdmin:n}=t.useIsSiteAdmin(),[a,i]=(0,M.useState)(!1),l="jira"===t.id?"Jira":"Confluence",{t:o}=(0,A.DU)(N.y);return e?a?null:(0,r.jsxs)("div",{className:"absolute inset-x-0 top-0 z-20 flex items-start gap-2 px-2 py-1 text-xs text-muted-foreground bg-background/85 backdrop-blur-[2px]","data-testid":"external-rendering-note",children:[(0,r.jsx)("p",{className:"min-w-0 flex-1",children:n?o("view.externalRendering.storedImageAdmin"):o("view.externalRendering.storedImageOther",{product:l})}),(0,r.jsx)(b.$,{type:"button",variant:"ghost",size:"xs",className:"h-6 w-6 shrink-0 p-0","aria-label":o("view.externalRendering.dismissAria"),onClick:()=>i(!0),children:(0,r.jsx)(v.I,{icon:ei.faXmark,size:"sm"})})]}):(0,r.jsx)(w.N3,{title:o("view.externalRendering.title"),description:n?o("view.externalRendering.descriptionAdmin"):o("view.externalRendering.descriptionOther",{product:l}),art:"locked",size:"md"})}var eo=n(932111),es=n(381194);let ec=(0,M.lazy)(()=>Promise.all([n.e(32621),n.e(37874),n.e(74989),n.e(46762),n.e(89279),n.e(91192),n.e(29260),n.e(45917),n.e(44464),n.e(44571),n.e(18508),n.e(83849)]).then(n.bind(n,191756)).then(e=>({default:e.ConfDiagramRenderBpmn}))),ed=(0,M.lazy)(()=>Promise.all([n.e(32621),n.e(37874),n.e(74989),n.e(46762),n.e(91192),n.e(29260),n.e(45917),n.e(95441),n.e(18508),n.e(42091)]).then(n.bind(n,987910)).then(e=>({default:e.ConfDiagramRenderDmn}))),eu=(0,M.lazy)(()=>Promise.all([n.e(89279),n.e(38479),n.e(62479),n.e(32887)]).then(n.bind(n,819454)).then(e=>({default:e.ConfDiagramRenderDrawio}))),em=(0,M.lazy)(()=>n.e(29558).then(n.bind(n,519349)).then(e=>({default:e.ConfDiagramRenderExcalidraw}))),eh=(0,M.lazy)(()=>Promise.all([n.e(74989),n.e(18508),n.e(94971)]).then(n.bind(n,544918)).then(e=>({default:e.ConfDiagramRenderKroki})));function eg(...e){for(let t of e)try{t().catch(()=>void 0)}catch{}}let ep=Object.freeze({drawio:()=>eg(()=>Promise.all([n.e(89279),n.e(38479),n.e(62479),n.e(32887)]).then(n.bind(n,819454)),()=>Promise.all([n.e(89279),n.e(38479),n.e(53650)]).then(n.bind(n,38514))),excalidraw:()=>eg(()=>n.e(29558).then(n.bind(n,519349)),()=>Promise.all([n.e(75579),n.e(32770),n.e(89279),n.e(1544),n.e(68179)]).then(n.bind(n,850171))),bpmn:()=>eg(()=>Promise.all([n.e(32621),n.e(37874),n.e(74989),n.e(46762),n.e(89279),n.e(91192),n.e(29260),n.e(45917),n.e(44464),n.e(44571),n.e(18508),n.e(83849)]).then(n.bind(n,191756))),dmn:()=>eg(()=>Promise.all([n.e(32621),n.e(37874),n.e(74989),n.e(46762),n.e(91192),n.e(29260),n.e(45917),n.e(95441),n.e(18508),n.e(42091)]).then(n.bind(n,987910)))});function ef(e){e&&(Object.hasOwn(ep,e)?ep[e]:function(){eg(()=>Promise.all([n.e(74989),n.e(18508),n.e(94971)]).then(n.bind(n,544918)))})()}let ew=(0,M.lazy)(()=>n.e(94893).then(n.bind(n,230172)).then(e=>({default:e.ConfDiagramVisualEditor}))),eb=(0,M.lazy)(()=>Promise.all([n.e(29172),n.e(45217),n.e(33355),n.e(24777),n.e(54899)]).then(n.bind(n,633155))),ey=["excalidraw","bpmn","dmn","drawio"],ex=({attachment:e,autoHeight:t,bpmnEditorRef:n,canShowCode:D=!0,className:L,constrainHeight:$=!0,darkModeFilterEnabled:F=!1,docLink:T,height:H,configuredHeight:O,hideHeader:G=!0,initialScale:U=1,isSurfaceColor:q,language:_,nativeRendering:W=!0,nativeScroll:V=!1,nativeMaxMode:Z=!1,classicMode:J=!1,onContentSizeResolved:K,classicPageId:X,classicAvailableWidth:Y,fitMaxHeight:Q,onURLChange:ee,onRegisterDrawioExportHandler:ei,onRegisterDrawioThumbnailExporter:eg,onAiChatOpenChange:ep,sidePanel:ex,onSidePanelDismiss:ev,onRenderServiceControlChange:ek,onHeightResolved:eS,scrollToZoom:eC=!0,showAiButton:eA=!0,showDarkModeControl:eE,subViewNavigation:ej=!1,onShownSourceChange:eM,value:eN,zoomDelay:eD=0,version:eL,drawioPageId:e$,fillContainer:eF=!1,embedContext:eT=!1,zoomScale:eR,onWheelZoom:ez,onDiagramEdit:eP,alwaysShowControls:eI=!1,loadingPlaceholder:eB,alignment:eH})=>{var eO,eG;let{t:eU}=(0,A.DU)(N.y);(0,z.u)();let eq=(0,a.j)(_);(0,M.useEffect)(()=>{ef(_)},[_]);let{openUrl:e_,siteUrl:eW}=(0,c.wC)(),eV=R(),eZ=eV.useHostFetch(),[eJ,eK]=(0,M.useState)(!1),{jwt:eX,isLoading:eY,error:eQ}=(0,d.iu)(),e0=(0,M.useRef)(eX);e0.current=eX;let e1=!!eX,e2=(0,M.useCallback)(e=>{let t=e0.current;return t?e.replace(/([?&]token=)[^&]*/,(e,n)=>n+encodeURIComponent(t)):e},[]),e4=(0,M.useRef)(null),e5=(0,M.useCallback)(e=>{e4.current=e,ee?.(e)},[ee]);(0,M.useEffect)(()=>{let e=e4.current;if(!eX||!e||e.startsWith("blob:"))return;let t=e2(e);t!==e&&(e4.current=t,ee?.(t))},[eX,e2,ee]);let e9=(0,d.Br)(),[e3,e8]=(0,M.useState)(F),[e7,e6]=(0,M.useState)(null),[te,tt]=(0,M.useState)(null),[tn,tr]=(0,M.useState)(!1),[ta,ti]=(0,M.useState)(!1),[tl,to]=(0,M.useState)(!1),ts=(0,B.s)(),tc="on"===ts,td="pending"===ts,tu=(0,I.a)(),tm=ta?null:(0,eo.N6)({language:_,isZeroEgress:(0,i.Rd)(),localRenderingEnabled:tc||!tu,forceRenderService:tl&&tu}),th=!tu&&!(0,i.Rd)()&&!tm&&(0,l.e7)(_),tg=(0,P.r)(_,eN,ej&&!(e9&&(0,l.e7)(_)),{keepIndexOnSourceChange:!0}),tp=(0,M.useMemo)(()=>ej?(0,o.M)(_,tg.value):tg.value,[ej,_,tg.value]),tf=tg.views.length>1;(0,M.useEffect)(()=>{ej&&eM?.(tp)},[ej,eM,tp]);let tw=!(0,i.Rd)()&&tu&&tc&&null!==(0,eo.N6)({language:_,isZeroEgress:!1,localRenderingEnabled:tc}),tb="mermaid"===tm;(0,M.useEffect)(()=>{(0,s.sB)()},[_,tm,tc,ta,tl]);let ty=(0,M.useRef)(null);(0,M.useEffect)(()=>{if(!tc||null!==tm||td)return;let e=tl?"reader-chose-render-service":ta?"local-render-failed":"no-local-engine-for-language";ty.current!==e&&(ty.current=e,(0,s.fJ)("diagram.lane",{language:_,drewWith:"render-service",reason:e,localRenderingEnabled:!0,note:"local rendering is enabled for this install but this diagram went to the render service"}))},[_,tm,tc,td,ta,tl]);let{isDelayPassed:tx,handleMouseEnter:tv,handleMouseLeave:tk}=(0,en.q4)(eD),tS=eI||tx,tC=(0,M.useRef)(null),[tA,tE]=(0,M.useState)(null),tj=(0,M.useRef)(null),tM=(0,M.useRef)(null),tN=(0,M.useRef)(te);tN.current=te;let tD=(0,M.useRef)(e7);tD.current=e7;let tL=(0,M.useRef)(eS);tL.current=eS;let t$=e?`${e.id}:${e.checksum}:${e.extension}:${e.contentId}`:null,tF=(0,M.useMemo)(()=>e,[t$]),[tT,tR]=(0,M.useState)(!1),{generate:tz,isReady:tP}=(0,u.$l)();(0,M.useEffect)(()=>{ep?.(tT)},[tT,ep]);let tI=!!ex;(0,M.useEffect)(()=>{tI&&tR(!1)},[tI]);let tB=(0,M.useRef)(ev);tB.current=ev,(0,M.useEffect)(()=>{tT&&tB.current?.()},[tT]);let{aiEnabled:tH}=eV.useAiEnabled(),tO=tH&&!(0,i.Rd)(),tG=!!(eA&&tO&&"excalidraw"!==(eO=_)&&"drawio"!==eO),tU=!!(eP&&tG),tq=eN.length>8e3,t_=!!(eT&&eP&&(0,es.Mx)(_,eN)),[tW,tV]=(0,M.useState)(!1);(0,M.useEffect)(()=>{tW&&!t_&&tV(!1)},[tW,t_]);let tZ=(0,M.useCallback)(async(e,t=[])=>{let n=eN;"bpmn"===_&&(n=(0,er.aC)(eN));let r=n.length>8e3;r&&(n=n.substring(0,8e3)+"\n... (diagram truncated)");let a=tU&&!r?`You are an expert diagram editing assistant. The user is editing a ${_} diagram and wants you to modify it.

CRITICAL RULES:
- ALWAYS make the change immediately. NEVER ask clarifying questions — make reasonable assumptions and act.
- Return the COMPLETE modified ${_} diagram code in a fenced code block (\`\`\`${_}
...
\`\`\`)
- After the code block, provide a BRIEF (1-2 sentence) description of what you changed
- ONLY modify what the user requested — preserve everything else exactly as-is
- Maintain valid ${_} syntax
- Do NOT include any text before the code block — the code block must come FIRST
- If the user asks a pure question (e.g. "what does X mean?") with no implied change, answer without a code block`:`You are an expert diagram analysis assistant. The user is viewing a ${_} diagram and wants to understand it better.

IMPORTANT: Keep responses BRIEF and CONCISE as possible, but if the answer needs to be longer, do so. Focus on:
- Direct answers to the question asked
- Key insights only
- Use bullet points for lists
- Avoid lengthy explanations unless specifically requested

Answer clearly but succinctly.`,i=`Here is the ${_} diagram code:

${n}

User question: ${e}`,l=i.length>12e3?i.substring(0,12e3)+"\n... (content truncated)":i,o=t.map(e=>"user"===e.role?{role:"user",content:e.content}:{role:"assistant",content:e.content});return await tz({feature:"diagram_chat",messages:[{role:"system",content:a},...o,{role:"user",content:l}]})},[tz,_,eN,tU]);(0,M.useEffect)(()=>{e8(F)},[F]);let tJ=(0,h.D)(),{diagramUrl:tK,diagramPayload:tX}=(0,M.useMemo)(()=>{if("excalidraw"===_||"drawio"===_||tm||td)return{diagramUrl:void 0,diagramPayload:null};if((th||e9&&(0,l.e7)(_))&&tF&&eW&&!tn&&0===tg.index)return{diagramUrl:`${eW}/wiki/rest/api/content/${tF.contentId}/child/attachment/${tF.id}/download`,diagramPayload:null};if(th||(0,a.j)(_)||e9||!tp||!_||eY||eQ||!e1||(0,i.L)(_))return{diagramUrl:void 0,diagramPayload:null};let{url:e,payload:t}=(0,l.OY)({download:!1,filename:void 0,jwt:"",lang:_,value:tp});return{diagramUrl:e,diagramPayload:t}},[tF,eQ,e9,eY,e1,_,tb,tm,eW,tn,tp,tg.index,td,th]),tY=(0,M.useCallback)(e=>{if(tC.current=e,tE(e),e){let t=e.offsetWidth,n=e.offsetHeight;t>0?tt(e=>null==e||Math.abs(t-e)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),t):e):"u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),n>0&&e6(e=>null==e||Math.abs(n-e)>5?n:e)}},[]);(0,M.useLayoutEffect)(()=>{if(!tC.current)return;let e=()=>{let e=tC.current?.offsetWidth??0,t=tC.current?.offsetHeight??0;e>0&&tt(t=>null==t||Math.abs(e-t)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),e):t),t>0&&e6(e=>null==e||Math.abs(t-e)>5?t:e)};e(),Promise.resolve().then(()=>{e()});let t=setTimeout(()=>{if(tC.current){let e=tC.current.offsetWidth??0,t=tC.current.offsetHeight??0;e>0&&tt(t=>null==t||t>0&&Math.abs(e-t)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),e):t),t>0&&e6(e=>null==e||e>0&&Math.abs(t-e)>5?t:e)}},200);return()=>{clearTimeout(t),tj.current=null,tM.current&&(clearTimeout(tM.current),tM.current=null)}},[tK,tp,_]),(0,M.useEffect)(()=>{let e=!0,t=tD.current??0,n=new ResizeObserver(()=>{if(e){e=!1;let t=tN.current;if(null!=t&&t>100)return}tM.current&&clearTimeout(tM.current);let n=tC?.current?.offsetHeight??0,r=tC?.current?.offsetWidth??0;(r>0||n>0)&&(tj.current={width:r>0?r:null,height:n>0?n:null}),tM.current=setTimeout(()=>{let e=tj.current;if(e){if(null!=e.width&&e.width>0){let t=e.width;tt(e=>null==e||0===e||Math.abs(t-e)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),t):e)}if(null!=e.height&&e.height>0){let n=e.height;e6(e=>null==e||0===e||Math.abs(n-e)>10?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),n):e);let r=tL.current;r&&Math.abs(n-t)>50&&(t=n,r(n))}tj.current=null}},200)});return tA&&n.observe(tA),()=>{tM.current&&(clearTimeout(tM.current),tM.current=null),n.disconnect()}},[tA,tK]);let tQ=(0,M.useMemo)(()=>V?"native":t?"proportional":"transform",[V,t]);(0,M.useEffect)(()=>{ti(!1)},[tp,_]);let t0=(0,M.useCallback)(e=>{ti(!0),(0,m.c)("diagrams",{action:"fallback_used",language:_??"unknown"}),(0,s.fJ)("diagram.lane",{language:_,drewWith:"render-service",reason:e??"local-engine-failed",retriesOnNextSource:!0,note:"the bundled engine failed on this source; the render service is drawing it instead"})},[_]),[t1,t2]=(0,M.useState)(0),t4=(0,M.useRef)(0),t5=(0,M.useRef)(null),t9=(0,M.useCallback)(()=>{t5.current&&(clearTimeout(t5.current),t5.current=null)},[]),[t3,t8]=(0,M.useState)(null),t7=(0,M.useRef)(tK);t7.current=tK,(0,M.useEffect)(()=>{t4.current=0,t9(),t8(null)},[tK,tp,_,t9]),(0,M.useEffect)(()=>()=>t9(),[t9]);let t6=(0,M.useCallback)(e=>{if(!(null==e||401===e||403===e||408===e||425===e||429===e||e>=500)||t4.current>=3)return void t8({status:e,url:t7.current});let t=t4.current+1;t4.current=t,t9(),t5.current=setTimeout(()=>{t5.current=null,t2(e=>e+1)},2e3*3**(t-1)+2e3*Math.random())},[t9]),ne=(0,M.useCallback)(e=>{tr(!0),(0,m.c)("diagrams",{action:"fallback_used",language:_??"unknown"}),t6(e?.status??null)},[_,t6]),nt=(0,M.useCallback)(()=>{to(e=>((0,m.c)("diagrams",{action:e?"render_service_off":"render_service_on",language:_??"unknown"}),!e))},[_]),nn=!!ek,nr=(0,M.useRef)(ek);(0,M.useEffect)(()=>{nr.current=ek,ek?.({canToggle:tw,isUsingRenderService:tl,toggle:nt})},[ek,tw,tl,nt]),(0,M.useEffect)(()=>()=>{nr.current?.({canToggle:!1,isUsingRenderService:!1,toggle:()=>void 0})},[]);let na=(0,M.useCallback)(()=>{tR(e=>((0,m.c)("diagrams",{action:e?"ai_close":"ai_open"}),!e))},[]),ni=(0,M.useCallback)(()=>{tV(!0),(0,m.c)("diagrams",{action:"visual_editor_open"})},[]),nl=(0,M.useCallback)(()=>{tV(!1),(0,m.c)("diagrams",{action:"visual_editor_close"})},[]),no=eB??(0,r.jsx)(g.$,{label:eU("view.render.loading"),toolbar:"none",bordered:!1,height:t||V?void 0:"100%",minHeight:t||V?Math.min(H??250,250):void 0,defer:!0}),ns=()=>(0,r.jsx)(f.tH,{resetKey:tp,fallbackRender:()=>(0,r.jsx)(w.N3,{title:eU("view.render.failedTitle"),description:eU("view.render.failedDescription"),art:"error",size:"md"}),children:(0,r.jsx)(r.Fragment,{children:(()=>{if(tW&&t_&&eP)return(0,r.jsx)(M.Suspense,{fallback:no,children:(0,r.jsx)(ew,{value:eN,onChange:eP,onExit:nl,isDarkMode:e3,className:L})});if("drawio"===_)return(0,r.jsx)(M.Suspense,{fallback:no,children:(0,r.jsx)(eu,{value:eN,autoHeight:t,height:H,containerWidth:te,isDarkMode:e3,className:L,version:eL,drawioPageId:e$,constrainHeight:!eF&&$,openUrl:e_,onRegisterExportHandler:ei,onRegisterThumbnailExporter:eg,classicMode:J,zoomScale:eR,onContentSizeResolved:J?K:void 0,alignment:eH,classicPageId:X,classicAvailableWidth:Y,classicMaxHeight:Q,onWheelZoom:ez})});if("excalidraw"===_)return(0,r.jsx)(M.Suspense,{fallback:no,children:(0,r.jsx)(em,{value:eN,autoHeight:t,height:H,containerWidth:te,isDarkMode:e3,className:L,isSurfaceColor:q,attachmentId:e?.id,nativeRendering:W,openUrl:e_,version:eL,constrainHeight:!eF&&$,maxFitHeight:Q,zoomScale:null!=Q?eR:void 0})});if("bpmn"===_)return(0,r.jsx)(M.Suspense,{fallback:no,children:(0,r.jsx)("div",{className:(0,p.cn)("flex flex-col min-h-0 w-full max-w-full min-w-0 overflow-hidden",t||V?"":"flex-1 h-full"),children:(0,r.jsx)(ec,{value:tp,renderingMode:tQ,autoHeight:t,nativeScroll:V,nativeMaxMode:Z,height:H,containerWidth:te,containerHeight:e7,isDarkMode:e3,isDelayPassed:tS,showAiButton:tG,isAiOpen:tT,onAiClick:na,scrollToZoom:eC,className:L,openUrl:e_,version:eL,zoomScale:eR,onContentSizeResolved:K,alignment:eH})})});if("dmn"===_)return(0,r.jsx)(M.Suspense,{fallback:no,children:(0,r.jsx)("div",{className:(0,p.cn)("flex flex-col min-h-0 w-full max-w-full min-w-0 overflow-hidden","dmn"===_?"flex-1 h-full":t||V?"":"flex-1 h-full"),children:(0,r.jsx)(ed,{value:eN,renderingMode:tQ,autoHeight:t,nativeScroll:V,nativeMaxMode:Z,height:H,containerWidth:te,containerHeight:e7,isDarkMode:e3,isDelayPassed:tS,showAiButton:tG,isAiOpen:tT,onAiClick:na,scrollToZoom:eC,className:L,openUrl:e_,version:eL,zoomScale:eR,onWheelZoom:ez})})});let n=t||V?null!=te&&te>=200?te:null:te,a=t||V?null!=e7&&e7>=200?e7:null:e7,i=(0,r.jsx)(eh,{value:tp,language:_,diagramUrl:tK,authorizeDiagramUrl:e2,payload:tX,siteUrl:eW,confluenceFetch:eZ,renderingMode:tQ,autoHeight:t,nativeScroll:V,nativeMaxMode:Z,height:H,configuredHeight:O,containerWidth:n,containerHeight:a,isDarkMode:e3,localRenderer:tm,isDelayPassed:tS,showAiButton:tG,isAiOpen:tT,onAiClick:na,showVisualEditorButton:t_,onVisualEditorClick:ni,scrollToZoom:eC,className:L,nativeRendering:W,openUrl:e_,onURLChange:e5,onUseFallback:ne,renderAttempt:t1,onLocalRenderFailed:t0,showRenderServiceToggle:tw&&!nn,isUsingRenderService:tl,onToggleRenderService:nt,embedContext:eT,zoomScale:eR,onWheelZoom:ez,loadingPlaceholder:eB,onContentSizeResolved:K,alignment:eH});return(0,r.jsx)(M.Suspense,{fallback:no,children:i})})()})});if(eY||td)return eB||(0,r.jsx)(g.$,{label:eU("view.render.loading"),className:"z-20",height:H??250,toolbar:G?"none":"top",toolbarHeight:42});if(eQ&&"excalidraw"!==_&&"drawio"!==_&&!(0,a.j)(_))return(0,r.jsx)(w.N3,{title:eU("view.render.authErrorTitle"),description:eU("view.render.authErrorDescription"),art:"error",size:"md"});let nc=tf?(0,r.jsx)("div",{className:"flex h-8 w-full min-w-0 shrink-0 flex-row items-center justify-center px-2","data-testid":"diagram-sub-view-switcher",children:(0,r.jsx)(ea.S,{pages:tg.views,index:tg.index,onIndexChange:tg.setIndex,noun:tg.noun})}):null;if(th&&!tK&&eN)return tf?(0,r.jsxs)("div",{className:"flex h-full w-full min-h-0 flex-col",children:[nc,(0,r.jsx)("div",{className:"min-h-0 flex-1",children:(0,r.jsx)(el,{hasStoredImage:!1})})]}):(0,r.jsx)(el,{hasStoredImage:!1});if(e9&&!tK&&!tm&&eN&&(0,l.e7)(_))return(0,r.jsx)(w.N3,{title:eU("view.render.unavailableTitle"),description:eU("view.render.unavailableDescription"),art:"locked",size:"md"});if(!tK&&!tm&&"excalidraw"!==_&&"drawio"!==_&&!(0,a.j)(_))return(0,r.jsx)(w.N3,{title:eU("view.render.emptyTitle"),description:eU("view.render.emptyDescription"),art:"empty",size:"md"});if(t3&&tK&&t3.url===tK&&!tm){let e,t=tw&&tl&&!nn,n=(0,r.jsx)(w.N3,{title:eU("view.render.notDrawnTitle"),description:(eG=t3.status,e=(0,A.J8)(N.y),401===eG||403===eG?e("view.render.serviceRefused",{status:eG}):null==eG?e("view.render.serviceUnreachable"):e("view.render.serviceFailed",{status:eG})),art:"error",size:"md",actions:t?(0,r.jsx)(b.$,{variant:"outline",size:"sm",onClick:nt,children:eU("view.render.drawInBrowser")}):void 0});return nc?(0,r.jsxs)("div",{className:"flex h-full w-full min-h-0 flex-col",children:[nc,(0,r.jsx)("div",{className:"min-h-0 flex-1",children:n})]}):n}return(0,r.jsxs)("div",{className:"relative h-full w-full min-h-0",children:[th&&tK&&!tf&&(0,r.jsx)(el,{hasStoredImage:!0}),!G&&(0,r.jsx)(C.Y,{left:(0,r.jsx)("h2",{className:"text-base font-semibold",children:eU("view.render.preview")}),right:(0,r.jsxs)("div",{className:"flex flex-row items-center gap-2",children:[e_&&T&&(0,r.jsx)(b.$,{variant:"link",size:"xs",onClick:()=>e_(T),children:eU("view.render.openDocs")}),D&&!ey.includes(_)&&(0,r.jsx)(b.$,{variant:"link",size:"xs",onClick:()=>eK(!eJ),children:eJ?eU("view.render.hideCode"):eU("view.render.showCode")})]})}),nc,th&&tK&&tf&&(0,r.jsx)("div",{className:"relative w-full",children:(0,r.jsx)(el,{hasStoredImage:!0})}),(0,r.jsxs)(y.HK,{direction:"horizontal",className:(0,p.cn)("DiagramRenderer",t||V?"dmn"===_?"min-h-0 flex-1 h-full max-h-none":"":G?tf?"!max-h-[calc(100%-2rem)] !h-[calc(100%-2rem)]":"!h-full":tf?"!max-h-[calc(100%-4.6rem)] !h-[calc(100%-4.6rem)]":"!max-h-[calc(100%-2.6rem)] !h-[calc(100%-2.6rem)]",eF&&"min-h-0 flex-1 h-full"),children:[(0,r.jsx)(y.wV,{className:(0,p.cn)(eF&&"min-h-0 flex flex-col"),children:(0,r.jsxs)("div",{style:{...eF||J?{}:"drawio"!==_&&!eq&&"excalidraw"!==_&&!V?{maxHeight:!t&&H?`${H}px`:void 0,minHeight:t||H?void 0:tf?368:400,height:t?void 0:!t&&H?`${H}px`:void 0}:{}},ref:tY,className:(0,p.cn)("flex flex-col w-full relative",J?"items-start justify-start":eF&&("drawio"===_||"excalidraw"===_||eq)||"dmn"===_?"items-stretch justify-stretch min-h-0":"drawio"===_||eq||"excalidraw"===_||t||!V?"items-center justify-center":"items-start justify-start",!eF&&"dmn"!==_&&("drawio"!==_&&!eq&&"excalidraw"!==_||t)&&(t||V)?"":"h-full"),onMouseEnter:tv,onMouseLeave:tk,children:[eE&&(0,r.jsx)("div",{className:"hidden dark:block absolute top-2 right-2 z-[9999]",children:(0,r.jsx)(x.S,{content:eU("view.render.toggleDarkMode"),children:(0,r.jsx)("div",{className:"opacity-50 hover:opacity-100",children:(0,r.jsx)(b.$,{className:"h-6 w-6 p-0",variant:"ghost",size:"xs",onClick:()=>e8(!e3),children:(0,r.jsx)(v.I,{icon:e3?E.PJ:j.oM,size:"sm"})})})})}),eF&&("drawio"===_||eq||"excalidraw"===_)?(0,r.jsx)("div",{className:"min-h-0 flex flex-1 flex-col",children:ns()}):"dmn"===_?(0,r.jsx)("div",{className:"flex min-h-0 w-full flex-1 flex-col self-stretch",children:ns()}):ns()]})}),tG&&tT&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(y.WM,{withHandle:!0}),(0,r.jsx)(y.wV,{defaultSize:"35%",minSize:"25%",maxSize:"50%",children:(0,r.jsx)(et,{onClose:()=>tR(!1),onSendMessage:tZ,diagramCode:eN,language:_,wsReady:tP,canEdit:tU,diagramTooLarge:tq,onDiagramEdit:eP})})]}),ex&&!(tG&&tT)&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(y.WM,{withHandle:!0}),(0,r.jsx)(y.wV,{defaultSize:"30%",minSize:320,maxSize:"50%",className:"min-h-0",children:ex})]}),D&&eJ&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(y.WM,{withHandle:!0}),(0,r.jsx)(y.wV,{defaultSize:"30%",children:(0,r.jsx)(k.F,{className:"h-full dark:!bg-[#161b22] bg-[#f6f8fa]",children:(0,r.jsx)("div",{className:"h-full","data-color-mode":tJ?"dark":"light",children:(0,r.jsx)(M.Suspense,{fallback:(0,r.jsx)(S.y,{}),children:(0,r.jsx)(eb,{className:"dark:!bg-[#161b22] bg-[#f6f8fa] h-full",value:eN,language:_,placeholder:eU("view.render.codePlaceholder"),disabled:!0,padding:15,style:{height:"100%",color:tJ?"#c9d1d9":"#24292e",fontFamily:"ui-monospace,SFMono-Regular,SF Mono,Consolas,Liberation Mono,Menlo,monospace"}})})})})})]})]})]})}},821495(e,t,n){var r=n(926706),a=n(415524),i=n(787451),l=n(413040),o=n(670708),s=n(500955),c=n(777213),d=n(141498),u=n(92820),m=n(823759);n(258682);var h=n(851892);function g(e,t,n){return e?.name?.trim()||n.number(t+1)}n.d(t,{},{S:function({pages:e,index:t,onIndexChange:n,subdued:p=!1,noun:f="page"}){let{t:w}=(0,c.DU)(h.f),b=function(e,t){switch(t){case"view":return{previous:e("components.pageSwitcher.view.previous"),next:e("components.pageSwitcher.view.next"),select:e("components.pageSwitcher.view.select"),number:t=>e("components.pageSwitcher.view.number",{number:t}),triggerAria:(t,n,r)=>e("components.pageSwitcher.view.triggerAria",{number:t,total:n,label:r})};case"diagram":return{previous:e("components.pageSwitcher.diagram.previous"),next:e("components.pageSwitcher.diagram.next"),select:e("components.pageSwitcher.diagram.select"),number:t=>e("components.pageSwitcher.diagram.number",{number:t}),triggerAria:(t,n,r)=>e("components.pageSwitcher.diagram.triggerAria",{number:t,total:n,label:r})};case"component":return{previous:e("components.pageSwitcher.component.previous"),next:e("components.pageSwitcher.component.next"),select:e("components.pageSwitcher.component.select"),number:t=>e("components.pageSwitcher.component.number",{number:t}),triggerAria:(t,n,r)=>e("components.pageSwitcher.component.triggerAria",{number:t,total:n,label:r})};default:return{previous:e("components.pageSwitcher.previous"),next:e("components.pageSwitcher.next"),select:e("components.pageSwitcher.select"),number:t=>e("components.pageSwitcher.pageNumber",{number:t}),triggerAria:(t,n,r)=>e("components.pageSwitcher.triggerAria",{number:t,total:n,label:r})}}}(w,f);if(e.length<=1)return null;let y=Math.min(Math.max(t,0),e.length-1),x=g(e[y],y,b),v=p?"opacity-50 hover:opacity-100":void 0;return(0,r.jsxs)("div",{className:"flex flex-row items-center gap-1 min-w-0 select-none",children:[(0,r.jsx)(a.S,{content:b.previous,children:(0,r.jsx)("div",{className:(0,i.cn)(v),children:(0,r.jsx)(l.$,{className:"h-6 w-6 p-0",variant:"ghost",size:"xs",disabled:y<=0,onClick:()=>n(Math.max(0,y-1)),"aria-label":b.previous,children:(0,r.jsx)(o.I,{icon:u.Wz,size:"sm"})})})}),(0,r.jsxs)(s.rI,{children:[(0,r.jsx)(a.S,{content:b.select,children:(0,r.jsx)("div",{className:"min-w-0",children:(0,r.jsx)(s.ty,{asChild:!0,children:(0,r.jsx)(l.$,{className:"h-6 min-w-0 max-w-[12rem] px-1.5 py-0 font-normal text-sm",variant:"ghost",size:"xs","aria-label":b.triggerAria(y+1,e.length,x),children:(0,r.jsx)("span",{className:"truncate",title:x,children:x})})})})}),(0,r.jsx)(s.SQ,{align:"center",collisionPadding:4,className:"max-h-[min(20rem,var(--radix-dropdown-menu-content-available-height))] w-56 overflow-y-auto",children:e.map((e,t)=>(0,r.jsxs)(s._2,{onClick:()=>n(t),className:"flex flex-row items-center gap-2",children:[(0,r.jsx)("span",{className:"flex w-3 shrink-0 justify-center",children:t===y?(0,r.jsx)(o.I,{icon:d.e6,size:"xs"}):null}),(0,r.jsx)("span",{className:"truncate",children:g(e,t,b)})]},e.id))})]}),(0,r.jsx)(a.S,{content:b.next,children:(0,r.jsx)("div",{className:(0,i.cn)(v),children:(0,r.jsx)(l.$,{className:"h-6 w-6 p-0",variant:"ghost",size:"xs",disabled:y>=e.length-1,onClick:()=>n(Math.min(e.length-1,y+1)),"aria-label":b.next,children:(0,r.jsx)(o.I,{icon:m.Xk,size:"sm"})})})})]})}})},886028(e,t,n){var r=n(925436),a=n(341942),i=n(25449),l=n(718434),o=n(838718),s=n(566304),c=n(533693);let d=function(){try{return(0,c.lh)("APP_HASH")||"dev"}catch{return"dev"}}(),u=null;function m(e){return!(!u||S()||f()||k(e))&&(0,a.SO)(function(){if(g)return g;let e=(0,a.DP)(p(a.EV)),t=u?.laneFlags;return g=t?{...e,...t}:e}(),e,u.rung)}let h=null,g=null;function p(e){try{if("u"<typeof window||!window.localStorage)return null;return window.localStorage.getItem(e)}catch{return null}}function f(){return null===h&&(h=(0,a.aM)(p(a.x7))),h}let w=a.Xv.windowMs,b=new Map,y=new Map,x=0,v=null;function k(e){let t=y.get(e);return void 0!==t&&(Date.now()-t<w||(y.delete(e),b.delete(e),(0,r.xq)("diagram.lane",{event:"reopened",why:"trip-expired",lane:e}),!1))}function S(){return null!==v&&(Date.now()-v<12e4||(v=null,x=0,(0,r.xq)("diagram.lane",{event:"reopened",why:"session-drop-expired"}),!1))}let C={attempted:0,served:0,refused:0,fellBack:0,missedAcks:0,unthrottled:0,throttled:0,notReady:0};function A(e){b.delete(e),x=0,C.served+=1}function E(e,t,n){if(C.refused+=1,"busy"===t&&(n??(0,i.OA)("busy"))&&j.has(e)){C.notReady+=1,N(e,"controller-not-ready");return}N(e,t);let l=Date.now(),o=b.get(e),s=o&&l-o.firstFailureAt<=a.Xv.windowMs?o:{failures:0,firstFailureAt:l};s.failures+=1,b.set(e,s),s.failures>=a.Xv.consecutiveFailures&&!y.has(e)&&(y.set(e,l),(0,r.fJ)("diagram.lane",{event:"tripped",lane:e,reason:t,failures:s.failures,reopensInMs:w,note:"this lane is drawn locally until the trip expires; it is no longer permanent"})),"missed-ack"===t&&(x+=1,C.missedAcks+=1,x>=5&&null===v&&(v=l,(0,r.fJ)("diagram.lane",{event:"session-dropped",missedAcks:x,reopensInMs:12e4,note:"every lane is drawn locally until this expires; it is no longer permanent"})))}let j=new Set(["render-domfree","render-dom"]),M=new Set;function N(e,t){let n=`${e??"none"}:${t}`;M.has(n)||(M.add(n),(0,r.xq)("diagram.lane",{event:"fell-back",lane:e,reason:t,drewWith:"local-engine"}))}let D=(0,l.jR)({}),L="schedule",$={abandoned:!0,reason:"missed-ack"},F={abandoned:!0,reason:"timeout"},T={abandoned:!0,reason:"threw"};function R(e){return!!e&&!0===e.abandoned}function z(e,t,n){let r;return Promise.race([e,new Promise(e=>{r=setTimeout(()=>e(n),t)})]).finally(()=>{r&&clearTimeout(r)})}function P(e){return e.then(e=>e,()=>T)}let I=new Set(["mermaid"]);function B(e){return!(0,o.m_)(e)||I.has(e)}function H(e){return(0,o.m_)(e)?"render-dom":"render-domfree"}async function O(e){let t=u;if(!t||!m(L))return C.unthrottled+=1,null;C.attempted+=1;let n=e.deadlineMs??i.Ni.admitDeadlineMs,r={class:e.class,...e.hint?{hint:e.hint}:{},...!0===e.noQueue?{noQueue:!0}:{}},a=null;try{a=P(t.admit(r,{...e,deadlineMs:n}));let l=await z(a,n,$);if(R(l))E(L,l.reason);else{if((0,i.AB)(l))return A(L),C.throttled+=1,{ticket:l.result.ticket,leaseMs:l.result.leaseMs,waitedMs:l.result.waitedMs,grantedBy:t};E(L,l.reason,l.retryable)}}catch{E(L,"threw")}return a&&a.then(e=>{!R(e)&&(0,i.AB)(e)&&U(t,e.result.ticket)}),C.unthrottled+=1,null}function G(e){e&&U(e.grantedBy,e.ticket)}function U(e,t){try{e.release(t)}catch{}}n.d(t,{},{Ep:O,HZ:function(e){var t;let n,a,i=e!==u;u=e,g=null,i&&e&&(t="port-attached",n=y.size>0,a=S(),b.clear(),y.clear(),x=0,v=null,M.clear(),(n||a)&&(0,r.xq)("diagram.lane",{event:"reopened",why:t,lanes:n,session:a}))},Rb:function(e){D=(0,l.jR)(e)},bf:function(){return u},cM:async function(e,t){let n=await O(e);if(!n)return await t();try{return await t()}finally{G(n)}},hg:async function(e,t,n={}){var r,a;let l,o=u,c=H(e.engineId);if(!o||!B(e.engineId)||!m(c))return N(c,(r=e.engineId,o?B(r)?S()?"session-dropped":f()?"kill-switch":k(c)?"lane-tripped":"lane-disabled":`engine-not-brokerable:${r}`:"no-controller-port")),t();C.attempted+=1;let d=!1,h=n.deadlineMs??2e4;try{l=P(o.render(e,{...n,dedupeKey:(0,s.Ll)({engineId:e.engineId,source:e.source,darkMode:e.darkMode,engineVersion:e.engineVersion}),deadlineMs:h,onAck:()=>{d=!0,n.onAck?.()}}))}catch{return E(c,"threw"),C.fellBack+=1,t()}let g=await z(l,i.Ni.ackDeadlineMs,$);if(R(g)&&"missed-ack"===g.reason){if(!d)return E(c,"missed-ack"),C.fellBack+=1,t();g=await z(l,h,F)}return R(g)?(E(c,g.reason),C.fellBack+=1,t()):(0,i.AB)(g)?(A(c),g.result.svg):(E(c,g.reason,g.retryable),g.error&&(a=g.error,D(a)),C.fellBack+=1,t())},iC:H,jm:G,kh:d,uO:m,y3:B})},28175(e,t,n){var r=n(258682),a=n(304219);n.d(t,{},{H5:function(e,t,n,i){return(0,r.useMemo)(()=>{if(!n||"excalidraw"!==i||!e||!t)return null;let r=(0,a.g2)(e);return!r||r.width<=0?null:Math.max(200,Math.min(5e3,Math.round(t*(r.height/r.width)+80)))},[n,i,e,t])},Lg:function(e,t,n){let[i,l]=(0,r.useState)(null);return(0,r.useEffect)(()=>{if(!n||!e||!t)return void l(null);let r=(0,a.uZ)(e);r.width&&r.height&&r.width>0&&r.height>0?l(Math.max(200,Math.round(t*(r.height/r.width)))):l(null)},[n,e,t]),i},mL:function(e){return(0,r.useMemo)(()=>e?(0,a.uZ)(e):{width:null,height:null},[e])},nj:function(e){return(0,r.useMemo)(()=>e?(0,a.g2)(e):null,[e])},q4:function(e){let[t,n]=(0,r.useState)(!0),a=(0,r.useRef)(null);return{isDelayPassed:t,handleMouseEnter:(0,r.useCallback)(()=>{a.current&&clearTimeout(a.current);let t=Math.max(0,Math.min(e,150));a.current=window.setTimeout(()=>{n(!0)},t)},[e]),handleMouseLeave:(0,r.useCallback)(()=>{a.current&&(clearTimeout(a.current),a.current=null),n(!1)},[])}}})},304219(e,t,n){var r=n(777213),a=n(619515);let i=["br","hr","img","input","wbr","area","base","col","embed","source","track"],l=RegExp(`<(?:${i.join("|")})\\b`,"i"),o=RegExp(`<(${i.join("|")})\\b`,"gi");function s(e){return function(e){if(!l.test(e))return e;let t=new RegExp(o),n="",r=0;for(let a=t.exec(e);a;a=t.exec(e)){let i=e.indexOf(">",t.lastIndex);if(i<0)break;let l=e.slice(t.lastIndex,i).trimEnd();l.endsWith("/")&&(l=l.slice(0,-1).trimEnd()),n+=`${e.slice(r,a.index)}<${a[1]}${l}/>`,t.lastIndex=r=i+1}return n+e.slice(r)}(function(e){if(!/xlink:/.test(e))return e;let t=e.match(/<svg\b[^>]*>/);return!t||t[0].includes("xmlns:xlink")?e:e.replace(t[0],t[0].replace("<svg",'<svg xmlns:xlink="http://www.w3.org/1999/xlink"'))}(e))}let c=/@font-face\s*\{[\s\S]*?\}/gi,d=/src\s*:\s*none\s*(?:;|\})/i;function u(e){return e.includes("data:")||d.test(e)}let m=[500,600];function h(e){let t=/<svg\b[^>]*>/i.exec(e);if(!t)return null;let n=/viewBox\s*=\s*["']([^"']+)["']/i.exec(t[0]);if(!n)return null;let r=n[1].split(/[\s,]+/).map(e=>Number.parseFloat(e));if(4!==r.length)return null;let[,,a,i]=r;return!Number.isFinite(a)||!Number.isFinite(i)||a<=0||i<=0?null:{width:Math.min(a,1e4),height:Math.min(i,1e4)}}n.d(t,{},{NA:function(e){return"number"==typeof e&&!m.includes(e)},XW:function(e){if(!e||"string"!=typeof e)return(0,r.J8)(a.y)("view.renderErrors.syntaxFallback");let t=e.trim();try{let n=JSON.parse(e);n.message?t=n.message:n.error&&(t=n.error)}catch{}/<\/?(?:div|span|p|html|body|head|br|hr|ul|ol|li|table|tr|td|th|a|img|script|style)[^>]*>/gi.test(t)&&(t=t.replace(/<[^>]*>/g,"").trim());let n=(t=t.split(/\n\s+at\s+/).shift()||t).split("\n").map(e=>e.trim()).filter(e=>e),i=t.match(/(?:UnknownDiagramError|Error \d+):\s*(?:Syntax error in graph:\s*)?(.+?)(?:\s+for text:|$)/i);if(i)return i[1].trim();if(t.match(/Syntax error in graph: (.+?)(?:\n|$)/)){let e=t.match(/Parse error on line (\d+):/),n=t.match(/Expecting (.+?), got '(.+?)'/),i=(0,r.J8)(a.y),l=e?.[1];if(!n)return l?i("view.renderErrors.syntaxOnLine",{line:l}):i("view.renderErrors.syntax");let o=n[1].split(", ").map(e=>e.replace(/'/g,"")),s=`${o.slice(0,3).join(", ")}${o.length>3?"...":""}`,c=n[2];return l?i("view.renderErrors.syntaxOnLineExpected",{line:l,expected:s,found:c}):i("view.renderErrors.syntaxExpected",{expected:s,found:c})}let l=t.match(/Error(?:\s+\d+)?:\s*(.+?)(?:\n\n|(?:Error|\s{4}at)\s|$)/s);if(l){let e=l[1].trim().split("\n").filter(e=>!(!e.trim()||/^\s{4,}/.test(e)&&/^\s+(section|title|Make|Go|Do|Sit)/i.test(e)));return e.length>3?e.slice(0,3).join("\n")+"\n...":e.join("\n")}let o=[],s=new Set;for(let e of n)e.startsWith("Error:")||e.startsWith("Error ")||e.startsWith("at ")||s.has(e)||e.includes("file:///")||(s.add(e),o.push(e));let c=o.slice(0,3).join("\n");return c.length>300?c.substring(0,300)+"...":c},aC:function(e){try{let t=new DOMParser().parseFromString(e,"text/xml");if(t.querySelector("parsererror"))return e;let n=t.querySelector("bpmn\\:process")||t.querySelector("process");if(!n){let e=t.getElementsByTagName("*");for(let t=0;t<e.length;t++){let r=e[t];if(r.tagName.endsWith(":process")||"process"===r.tagName){n=r;break}}}if(!n)return e;let r=[],a=n.getAttribute("id")||"",i=n.getAttribute("name")||"";i?r.push(`Process: ${i} (${a})`):r.push(`Process: ${a}`);let l=new Map,o=Array.from(n.children),s=["startEvent","endEvent","userTask","serviceTask","scriptTask","exclusiveGateway","parallelGateway","inclusiveGateway","intermediateCatchEvent","intermediateThrowEvent"];o.forEach(e=>{let t=e.tagName.replace(/^[^:]+:/,"");if(s.includes(t)){let n=e.getAttribute("id")||"",r=e.getAttribute("name")||"";n&&l.set(n,{type:t,name:r})}});let c=[];return o.forEach(e=>{let t=e.tagName.replace(/^[^:]+:/,"");if("sequenceFlow"===t){let t=e.getAttribute("id")||"",n=e.getAttribute("sourceRef")||"",r=e.getAttribute("targetRef")||"",a=e.getAttribute("name")||void 0;t&&n&&r&&c.push({id:t,sourceRef:n,targetRef:r,name:a})}}),r.push("\nElements:"),l.forEach((e,t)=>{let n=e.name||t;r.push(`  - ${e.type}: ${n}`)}),r.push("\nFlows:"),c.forEach(e=>{let t=l.get(e.sourceRef)?.name||e.sourceRef,n=l.get(e.targetRef)?.name||e.targetRef,a=e.name?` (${e.name})`:"";r.push(`  ${t} -> ${n}${a}`)}),r.join("\n")}catch(t){return e}},g2:function(e){if(!e?.length)return null;let t=1/0,n=1/0,r=-1/0,a=-1/0;for(let i of e)if(i.points?.length)for(let[e,l]of i.points)t=Math.min(t,(i.x??0)+e),n=Math.min(n,(i.y??0)+l),r=Math.max(r,(i.x??0)+e),a=Math.max(a,(i.y??0)+l);else"number"==typeof i.x&&"number"==typeof i.y&&"number"==typeof i.width&&"number"==typeof i.height&&(t=Math.min(t,i.x),n=Math.min(n,i.y),r=Math.max(r,i.x+(i.width??0)),a=Math.max(a,i.y+(i.height??0)));return 1/0===t||r<=t||a<=n?null:{width:r-t,height:a-n}},g9:function({isDarkMode:e}){return e?"dark:invert dark:hue-rotate-180":"bg-white"},prepareSvgForThumbnail:function(e){try{if("u"<typeof DOMParser)return e;let t=s(e),n=new DOMParser().parseFromString(t,"image/svg+xml").documentElement;if(!n||"parsererror"===n.tagName||"svg"!==n.tagName.toLowerCase())return e;let r=n.getAttribute("viewBox"),a=n.getAttribute("width")??"",i=n.getAttribute("height")??"",l=!a||!i||a.includes("%")||i.includes("%");if(r&&l){let e=r.split(/[\s,]+/).map(e=>Number.parseFloat(e));if(4===e.length&&e[2]>0&&e[3]>0){n.setAttribute("width",String(e[2])),n.setAttribute("height",String(e[3]));let t=n.getAttribute("style");if(t){let e=t.replace(/(^|;)\s*(?:max-|min-)?(?:width|height)\s*:[^;]*/gi,"").replace(/^;+|;+$/g,"").trim();e?n.setAttribute("style",e):n.removeAttribute("style")}}}return n.querySelectorAll("script").forEach(e=>e.remove()),n.querySelectorAll("*").forEach(e=>{for(let t of Array.from(e.attributes))/^on/i.test(t.name)&&e.removeAttribute(t.name)}),n.querySelectorAll('iframe, object, embed, link[rel="import"]').forEach(e=>e.remove()),n.querySelectorAll("a").forEach(e=>{e.removeAttribute("href"),e.removeAttribute("target"),e.removeAttribute("xlink:href"),e.removeAttributeNS("http://www.w3.org/1999/xlink","href")}),new XMLSerializer().serializeToString(n)}catch{return e}},uZ:function(e){try{let t=new DOMParser().parseFromString(s(e),"image/svg+xml").documentElement;if("svg"!==t.tagName)return h(e)??{width:null,height:null};let n=null,r=null,a=t.getAttribute("viewBox");if(a){let e=a.split(/[\s,]+/).map(e=>Number.parseFloat(e));4===e.length&&e[2]>0&&e[3]>0&&(n=e[2],r=e[3])}if(!n||!r){let e=t.getAttribute("width"),a=t.getAttribute("height");e&&a&&(n=Number.parseFloat(e),r=Number.parseFloat(a))}if(n&&r&&n>0&&r>0)return{width:Math.min(n,1e4),height:Math.min(r,1e4)}}catch(e){}let t=h(e);return t||{width:null,height:null}},xC:function(e){if([...e.matchAll(/<\?xml[^>]*\?>/g)].length>1)return e;let t=new DOMParser,n=s(e),r=t.parseFromString(n,"image/svg+xml").documentElement;if("parsererror"===r.tagName||"svg"!==r.tagName.toLowerCase()||"svg"!==r.tagName||"function"!=typeof r.querySelector)return e;try{r.querySelectorAll("script").forEach(e=>e.remove()),r.querySelectorAll("[onclick]").forEach(e=>{let t=(e.getAttribute("onclick")??"").match(/window\.open\(['"`]([^'"`]+)['"`]\)/);t?.[1]&&!e.hasAttribute("data-mermaid-url")&&e.setAttribute("data-mermaid-url",t[1])}),[r,...Array.from(r.querySelectorAll("*"))].forEach(e=>{for(let t of Array.from(e.attributes))/^on/i.test(t.name)&&e.removeAttribute(t.name)}),r.querySelectorAll('iframe, object, embed, link[rel="import"]').forEach(e=>e.remove()),r.querySelectorAll("*").forEach(e=>{e.hasAttribute("srcdoc")&&e.removeAttribute("srcdoc"),("OBJECT"===e.tagName||"EMBED"===e.tagName)&&e.hasAttribute("data")&&e.removeAttribute("data")});let e={"sans-serif":"Helvetica, sans-serif",serif:"Times, serif",monospace:"Courier, monospace"};r.querySelectorAll("[font-family]").forEach(t=>{let n=t.getAttribute("font-family");if(n){let r=n.trim().toLowerCase().replace(/['"]/g,"");e[r]&&t.setAttribute("font-family",e[r])}});let t=r.getAttribute("style");if(t){let e=t.replace(/background\s*:\s*#[0-9A-Fa-f]{3,6};?/i,"");r.setAttribute("style",e.trim())}let n=r.querySelector('svg > g#graph0 > polygon:first-of-type[fill="white"]');n&&n.setAttribute("fill","transparent");let a=r.querySelector('svg > rect:first-of-type[fill="white"]:empty');a&&!a.hasChildNodes()&&a.setAttribute("fill","transparent");let i=r.querySelector('svg > rect:first-of-type[fill="#ffffff"][x="0"][y="0"]');if(i&&!i.hasChildNodes()&&i.setAttribute("fill","transparent"),!("container"===r.getAttribute("id")||r.hasAttribute("aria-roledescription")||null!==r.querySelector(".edgeLabel, .nodeLabel, .cluster"))){let e=r.querySelector("svg#d2-svg > rect:first-of-type")||r.querySelector("svg#d2-svg rect[fill]")||r.querySelector("svg rect[fill]:first-of-type");if(e){let t=e.getAttribute("fill");if(t&&"#08427B"!==t){e.setAttribute("fill","transparent");let t=e.getAttribute("style"),n=t?`${t.replace(/;\s*$/,"")}; `:"";e.setAttribute("style",`${n}fill: transparent !important`)}}}r.querySelector("svg#d2-svg");let l=new Set(["segoe ui","helvetica","times","times new roman","georgia","palatino","courier","cmr10","cmbx12","source sans pro"]);return r.querySelectorAll("style").forEach(e=>{let t=e.textContent;if(!t||!(t.includes("data:")||[...t.matchAll(c)].some(e=>u(e[0]))))return;let n=new Set;if([...t.matchAll(c)].forEach(e=>{if(!u(e[0]))return;let t=e[0].match(/font-family:\s*['"]?([^;'"}\n]+)['"]?/i);t&&n.add(t[1].trim())}),0===n.size)return;let r=t.replace(c,e=>u(e)?"":e),a=!1;n.forEach(e=>{if(l.has(e.toLowerCase())||!/^d2-[a-f0-9]+-font/i.test(e))return;a=!0;let t=e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");r=r.replace(RegExp(`font-family:\\s*['"]?${t}['"]?`,"gi"),'font-family: "Source Sans Pro", Helvetica, sans-serif')}),a&&(r=r.replace(/((?:^|[{}])\s*svg\s*\{[^}]*)font-size\s*:\s*[^;]+;?\s*/gm,"$1")),e.textContent=r}),new XMLSerializer().serializeToString(r).replace(/(<style[^>]*>)\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*(<\/style>)/g,"$1$2$3").replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/gi,(e,t,n,r)=>`${t}${n.replace(/@import[\s\S]*?;/gi,"").replace(/url\(\s*(['"]?)(?!#)[^)]+\1\s*\)/gi,"")}${r}`)}catch(t){return e}}})},932111(e,t,n){var r=n(886028),a=n(562171),i=n(532420),l=n(297924);class o extends Error{constructor(e){super(e),this.name="DiagramSourceRejectedError"}}class s extends Error{constructor(e){super(e),this.name="DiagramRenderTimeoutError"}}class c extends Error{constructor(e){super(e),this.name="DiagramEngineUnavailableError"}}(0,r.Rb)({DiagramSourceRejectedError:o,DiagramRenderTimeoutError:s,DiagramEngineUnavailableError:c});let d={mermaid:1e5,plantuml:1e5,graphviz:4e4,vega:8e4,vegalite:8e4,dbml:4e4},u={mermaid:["mermaid"],plantuml:["plantuml","c4plantuml"],graphviz:["graphviz"],vega:["vega"],vegalite:["vegalite"],dbml:["dbml"]},m=new Set(["mermaid","graphviz","vega","vegalite","dbml","plantuml"]),h=new Set(["plantuml"]),g=new Set(["graphviz","dbml","plantuml"]),p=[...g],f=Object.fromEntries(Object.entries(u).flatMap(([e,t])=>t.map(t=>[t,e])));function w(e,t){let n;return Promise.race([e,new Promise((e,r)=>{n=setTimeout(()=>r(new s(`The ${t} diagram took too long to draw.`)),2e4)})]).finally(()=>{n&&clearTimeout(n)})}Object.keys(f),Object.entries(u).filter(([e])=>h.has(e)).flatMap(([,e])=>e),Object.entries(u).filter(([e])=>m.has(e)).flatMap(([,e])=>e);class b extends Error{denial;constructor(e){super(`browser-local rendering declined on this page: ${e}`),this.name="LocalRenderBudgetError",this.denial=e}}n.d(t,{},{DF:b,N6:function(e){let t=e.language?.toLowerCase();if(!t)return null;let n=f[t];return n?e.isZeroEgress?n:e.forceRenderService||h.has(n)&&!function(){try{return!0}catch{return!1}}()?null:e.localRenderingEnabled?n:null:null},Xv:o,b3:s,sE:function(e){return m.has(e)},tn:p,uQ:c,xm:async function(e,t,s={}){if(!t||!t.trim())throw new o("The diagram is empty.");let u=d[e];if(t.length>u)throw new o(`This diagram is too large to draw in the browser (${t.length.toLocaleString()} characters, limit ${u.toLocaleString()}).`);var m=e;if(g.has(m)&&!(0,l.O)())throw new c(`${"dbml"===m?"DBML":"plantuml"===m?"PlantUML":"Graphviz"} diagrams are drawn with WebAssembly, which this browser will not run — it is usually turned off by a browser or company policy. Mermaid, BPMN, DMN, Excalidraw and draw.io diagrams are unaffected.`);let h=async()=>{let r=s.claimEngineBudget?.();if(r)throw new b(r);let l=Date.now();try{return await function(e,t){switch(e){case"mermaid":return w((0,a.$)(t),e);case"plantuml":return w((0,i.b$)(t),e);case"graphviz":return(async()=>{let{renderGraphvizToSvg:r}=await n.e(40707).then(n.bind(n,998510));return w(r(t),e)})();case"vega":case"vegalite":return(async()=>{let{renderVegaToSvg:r}=await n.e(94583).then(n.bind(n,484778));return w(r(t,"vegalite"===e),e)})();case"dbml":return(async()=>{let{renderDbmlToSvg:r}=await n.e(10977).then(n.bind(n,87e3));return w(r(t),e)})()}}(e,t)}finally{s.onLocalEngineCost?.(Date.now()-l)}},p=()=>(0,r.cM)({class:g.has(e)?"render.wasm":"render.heavy",hint:e,priority:s.priority,viewportRank:s.viewportRank,page:s.page},h);return(0,r.y3)(e)&&(0,r.uO)((0,r.iC)(e))?(0,r.hg)({engineId:e,source:t,darkMode:!1,engineVersion:r.kh,language:e},p,{priority:s.priority,viewportRank:s.viewportRank,page:s.page}):p()}})},562171(e,t,n){n.d(t,{D:()=>c,$:()=>u});let r={startOnLoad:!1,securityLevel:"strict",layout:"dagre",look:"classic",fontFamily:'"Trebuchet MS", verdana, arial, sans-serif',gantt:{useWidth:584},flowchart:{wrappingWidth:200,minNodeWidth:0},state:{wrappingWidth:200,minNodeWidth:0}},a="capable-mermaid-measure",i="capable-mermaid-measure-css",l=`
.${a} {
  position: absolute;
  left: -100000px;
  top: 0;
  width: 100000px;
  height: auto;
  margin: 0;
  padding: 0;
  border: 0;
  pointer-events: none;
  font-family: "Trebuchet MS", verdana, arial, sans-serif;
  font-size: 16px;
  font-weight: 400;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  word-spacing: normal;
  text-align: left;
  text-indent: 0;
  text-transform: none;
  white-space: normal;
  word-break: normal;
  overflow-wrap: normal;
  direction: ltr;
}
.${a} * {
  margin: 0;
  padding: 0;
  border: 0;
  box-sizing: border-box;
}
`,o=Promise.resolve(),s=null;class c extends Error{constructor(e){super(e),this.name="MermaidSyntaxError"}}let d=0;async function u(e){var t;let u,m=await (!s&&(s=Promise.all([n.e(56364),n.e(66202),n.e(74989),n.e(85661),n.e(97196)]).then(n.bind(n,447592)).then(e=>e.default??e).catch(e=>{throw s=null,e})),s);return t=()=>(async function(e,t){let n;e.initialize({...r,theme:"default"});try{await e.parse(t)}catch(e){throw new c(e instanceof Error?e.message:"Invalid mermaid syntax")}d+=1;let o=`capable-mermaid-${d}`,s=function(){try{if("u"<typeof document||!document.body)return;if(!document.getElementById(i)){let e=document.createElement("style");e.id=i,e.textContent=l,(document.head??document.body).appendChild(e)}let e=document.createElement("div");return e.className=a,e.setAttribute("aria-hidden","true"),document.body.appendChild(e),e}catch{return}}();try{({svg:n}=await e.render(o,t,s))}catch(e){throw new c(e instanceof Error?e.message:"Mermaid failed to render this diagram")}finally{s?.remove(),document.getElementById(`d${o}`)?.remove(),document.getElementById(o)?.remove()}return function(e){try{let t=/<svg\b[^>]*>/i.exec(e)?.[0];if(!t)return e;let n=e=>RegExp(`\\s${e}="([^"]*)"`).exec(t)?.[1]??"",r=t,a=(e,t)=>{let n=RegExp(`(\\s${e}=")[^"]*"`);r=n.test(r)?r.replace(n,(e,n)=>`${n}${t}"`):r.replace(/^<svg/i,()=>`<svg ${e}="${t}"`)},i=n("viewBox"),l=n("width"),o=n("height"),s=!l||!o||l.includes("%")||o.includes("%");if(i&&s){let e=i.split(/[\s,]+/).map(e=>Number.parseFloat(e));4===e.length&&(e[2]??0)>0&&(e[3]??0)>0&&(a("width",String(e[2])),a("height",String(e[3])))}let c=n("style");if(c){let e=c.replace(/(^|;)\s*(?:max-|min-)?(?:width|height)\s*:[^;]*/gi,"").replace(/^;+|;+$/g,"").trim();e?a("style",e):r=r.replace(/\sstyle="[^"]*"/,"")}return r===t?e:e.replace(t,()=>r)}catch{return e}}(n)})(m,e),u=o.then(t,t),o=new Promise(e=>{let t=setTimeout(e,3e4),n=()=>{clearTimeout(t),e()};u.then(n,n)}),u}},381194(e,t,n){n(619515);let r=[{id:"flowchart",match:/^(?:flowchart|graph)\b/},{id:"sequence",match:/^sequenceDiagram\b/},{id:"class",match:/^classDiagram(?:-v2)?\b/},{id:"state",match:/^stateDiagram(?:-v2)?\b/},{id:"er",match:/^erDiagram\b/},{id:"pie",match:/^pie\b/},{id:"gantt",match:/^gantt\b/}];function a(e){let t=function(e){if(!e)return"";let t=e.replace(/^\uFEFF/,"").split(/\r?\n/),n=0,r=e=>""===e||e.startsWith("%%");for(;n<t.length&&""===(t[n]??"").trim();)n+=1;if("---"===(t[n]??"").trim()){for(n+=1;n<t.length&&"---"!==(t[n]??"").trim();)n+=1;n+=1}let a=Math.min(t.length,n+200);for(;n<a;n+=1){let e=(t[n]??"").trim();if(!r(e))return e}return""}(e);if(!t)return null;for(let e of r)if(e.match.test(t))return e.id;return null}n.d(t,{},{Mx:function(e,t){return e?.toLowerCase()==="mermaid"&&null!==a(t)},j$:a})},532420(e,t,n){n.d(t,{Jl:()=>E,b$:()=>M});let r=`
root {
  FontName SansSerif
  HyperLinkColor blue
  HyperLinkUnderlineThickness 1
  FontColor black
  FontSize 14
  FontStyle plain
  HorizontalAlignment left
  RoundCorner 0
  DiagonalCorner 0
  LineThickness 1.0
  LineColor #A80036
  BackGroundColor #FEFECE
  Shadowing 0.0
}

document {
  BackGroundColor white
  header {
    HorizontalAlignment right
    FontSize 10
    FontColor #8
    BackGroundColor transparent
    LineColor transparent
  }
  title {
    HorizontalAlignment center
    FontSize 14
    FontStyle bold
    Padding 5
    Margin 5
    LineColor transparent
    BackGroundColor transparent
  }
  footer {
    HorizontalAlignment center
    FontSize 10
    FontColor #8
    BackGroundColor transparent
    LineColor transparent
  }
  legend {
    LineColor black
    BackGroundColor #d
    FontSize 14
    RoundCorner 15
    Padding 6
    Margin 8
  }
  caption {
    HorizontalAlignment center
    FontSize 14
    Padding 0
    Margin 1
    LineColor transparent
    BackGroundColor transparent
  }
  frame {
    LineColor black
    LineThickness 1.5
  }
}

stereotype {
  FontStyle italic
}



element {
  Shadowing 4.0
  composite {
    title {
      FontStyle bold
    }
  }
}

artifact {
  Shadowing 4.0
}
node {
  Shadowing 2.0
}
person {
  Shadowing 2.0
}
queue {
  Shadowing 2.0
}
rectangle {
  Shadowing 3.0
}
stack {
  Shadowing 3.0
}
storage {
  Shadowing 3.0
}
boundary {
  Shadowing 4.0
}
card {
  Shadowing 3.0
}
cloud {
  Shadowing 3.0
}
collections {
  Shadowing 3.0
}
component {
  Shadowing 4.0
}
database {
  Shadowing 3.0
}
file {
  Shadowing 3.0
}
frame {
  Shadowing 3.0
}
folder {
  Shadowing 3.0
}
group {
  package {
    LineThickness 1.5
    LineColor black
  }
  folder {
    LineThickness 1.5
    LineColor black
  }
}

group {
    BackGroundColor transparent
}

componentDiagram {
  node, rectangle {
    LineColor black
    LineThickness 1.5
  }
}


sequenceDiagram {
  group {
    LineColor black
    LineThickness 2.0
    FontSize 11
    FontStyle bold
  }

  groupHeader {
    BackGroundColor #e
    LineColor black
    FontSize 13
    FontStyle bold
  }

  lifeLine {
    LineStyle 5
  }

  activationBox {
    BackGroundColor white
  }


	destroy {
	}

	reference {
	  FontSize 12
	  LineColor black
	  BackGroundColor white
	  LineThickness 2.0
	  HorizontalAlignment center
	}

	referenceHeader {
	  LineColor black
	  BackGroundColor #e
	  FontColor black
	  FontSize 13
	  FontStyle bold
	  LineThickness 2.0
	}

	box {
	  BackGroundColor #d

	  FontSize 13
	  FontStyle bold
	}

	separator {
	  LineColor black
	  LineThickness 2.0
	  BackGroundColor #e

	  FontSize 13
	  FontStyle bold
	  Padding 4
	}

	participant,actor,boundary,control,entity,queue,database,collections {
	  Padding 7
	}

}

classDiagram {
}

visibilityIcon {
  public {
    LineColor #038048
    BackgroundColor #84BE84
  }
  private {
    LineColor #C82930
    BackgroundColor #F24D5C
  }
  protected {
    LineColor #B38D22
    BackgroundColor #FFFF44
  }
  package {
    LineColor #1963A0
    BackgroundColor #4177AF
  }
  IEMandatory {
    LineColor black
    BackgroundColor black
  }
}

spot {
  spotAnnotation {
    BackgroundColor #E3664A
  }
  spotAbstractClass {
    BackgroundColor #A9DCDF
  }
  spotClass {
    BackgroundColor #ADD1B2
  }
  spotInterface {
    BackgroundColor #B4A7E5
  }
  spotEnum {
    BackgroundColor #EB937F
  }
  spotEntity {
    BackgroundColor #ADD1B2
  }
}


stateDiagram {
  state {
    RoundCorner 25
  }
  element {
	title {
	  FontStyle plain
	}
  }
  circle {
    start, stop, end {
	    LineColor black
	    BackgroundColor black
    }
  }
}


delay {
  FontSize 11
  FontStyle plain
  HorizontalAlignment center
}

participant {
  LineThickness 1.5
  HorizontalAlignment center
}

actor {
  LineThickness 2.0
  HorizontalAlignment center
}

boundary {
  LineThickness 2.0
  HorizontalAlignment center
}

control {
  LineThickness 2.0
  HorizontalAlignment center
}

entity {
  LineThickness 2.0
  HorizontalAlignment center
}

queue {
  LineThickness 2.0
  HorizontalAlignment center
}

database {
  HorizontalAlignment center
}

collections {
  LineThickness 1.5
  HorizontalAlignment center
}

swimlane {
  BackGroundColor transparent
  LineColor black
  LineThickness 2
  FontSize 18
}

diamond {
  Shadowing 3.0
}

arrow {
  FontSize 13
  BackGroundColor black
}

note {
  FontSize 13
  BackGroundColor #FBFB77
}

partition {
}

circle {
}

mindmapDiagram {
}

mindmapDiagram {
	node {
	    Padding 10
	    Margin 10
	    RoundCorner 25
	    LineThickness 1.5
	}
	arrow {
	    LineThickness 1.0
	}
}


wbsDiagram {
    Padding 10
    Margin 15
    RoundCorner 0
    LineThickness 1.5
    FontSize 12
}

activityDiagram {
  Shadowing 3.0
}

activityDiagram {
	activity {
	    LineThickness 1.5
	    Padding 10
	    FontSize 12
	    RoundCorner 25
	}
	composite {
	    LineColor black
	    BackgroundColor transparent
	}
	diamond {
	    FontSize 11
	}
	arrow {
	    FontSize 11
	}
	circle {
	    start, stop, end {
		    LineColor black
		    BackgroundColor black
	    }
	}
	activityBar {
	  Shadowing 3.0
	  BackgroundColor black
	}
}


task {
    FontSize 11
}

milestone {
    FontSize 11
	BackGroundColor black
	LineColor black
}

ganttDiagram {
	arrow {
	  LineThickness 1.5
	}
	note {
	  FontSize 9
      Shadowing 0.0
	}
	separator {
	  FontSize 11
	  FontStyle plain
	  BackGroundColor transparent
	  Margin 5
	  Padding 5
	}
	timeline {
	    BackgroundColor transparent
	    LineColor #C0C0C0
	}
	closed {
        BackGroundColor #E0E8E8
        FontColor #909898
    }
	task {
		RoundCorner 0
        Margin 2 2 2 2
        Padding 0
	}
	undone {
        BackGroundColor white
	}
	milestone {
        Margin 2
        Padding 3
	}
}


usecase {
  HorizontalAlignment center
}

yamlDiagram,jsonDiagram {
  BackGroundColor white
  FontColor black
  LineColor black
  arrow {
    LineThickness 1
    LineStyle 3-3
  }
  node {
    LineThickness 1.5
  	RoundCorner 10
  	separator {
      LineThickness 1
  	}
  	header {
  	  FontStyle bold
  	}
    highlight {
	  BackGroundColor #ccff02
    }
  }
}


timingDiagram {
	LineColor #3
	FontColor #3
	FontStyle bold
    LineThickness 1.5
    timeline {
	  FontStyle plain
	  FontSize 11
    }
	arrow {
	    FontName Serif
	    FontSize 14
	    FontStyle plain
	    FontColor darkblue
	    LineColor darkblue
	    LineThickness 1.5
	}
	constraintArrow {
	    FontSize 12
		FontStyle plain
	    FontColor darkred
	    LineColor darkred
	    LineThickness 1.5
	}
	clock {
	  LineColor darkgreen
	}
	concise {
	  FontSize 12
	  LineColor darkgreen
	  BackgroundColor #c
      LineThickness 1.5
	}
	robust {
	  FontStyle plain
	  FontSize 12
	  LineColor darkgreen
      LineThickness 2
	  BackgroundColor #c
	}
	highlight {
	  BackgroundColor #e
	  LineThickness 2
	  LineStyle 4-4
	}
}

nwdiagDiagram {
	network {
		FontSize 12
		Shadowing 1.0
	}
	server {
		FontSize 12
	}
	group {
		FontSize 12
		BackGroundColor #ddd
	}
	arrow {
		FontSize 11
	}
}
`,a=/^[ \t]*skin[ \t]+rose[ \t]*$/i,i=/^[ \t]*(?:$|'|@start\w*|!|skinparam\b)/i,l=/^[ \t]*\/'/,o=/'\/[ \t]*$/;function s(e){let t="u"<typeof document?null:document.baseURI;if(!t)return e;try{return new URL(e,t).href}catch{return e}}let c=/^([ \t]*)!include(?:sub)?[ \t]+<([^>]+)>[ \t]*$/,d=/^([ \t]*)!include(?:sub)?[ \t]+([A-Za-z0-9_.-]+\.puml)[ \t]*$/,u={awslib:"awslib14",material:"material2.1.19",material2:"material2.1.19",material7:"material7.4.47",bootstrap:"bootstrap1.13.1"},m={aws:"not bundled (108MB of sprites) — use the awslib icons instead",awslib10:"not bundled — use awslib",awslib20:"not bundled (6.9MB) — use awslib",ibm:"not bundled (17.3MB, 8,384 files)","material7.4.47":"not bundled (9,116 files) — use material","bootstrap1.12.1":"not bundled — use bootstrap"},h="plantuml/stdlib/",g=new Map,p=null,f=async e=>{let t=await fetch(s(e),{cache:"force-cache"});if(!t.ok)throw Error(`HTTP ${t.status}`);return t.json()};function w(e){let t=g.get(e);!t&&(t=f(`${h}${e.replace(/[^A-Za-z0-9._-]/g,"_")}.json`).then(e=>e&&"object"==typeof e?e:null).catch(()=>null),g.set(e,t));return t}function b(e,t){return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0}function y(e){let t=e.trim().replace(/^\/+/,""),n=t.indexOf("/"),r=-1===n?t:t.slice(0,n),a=-1===n?"":t.slice(n+1);return{dir:b(u,r.toLowerCase())??r,key:(a||r).replace(/\.puml$/,"")}}function x(e,t){if(Object.prototype.hasOwnProperty.call(t,e))return e;let n=e.toLowerCase();return Object.keys(t).find(e=>e.toLowerCase()===n)??e}let v=new WeakMap;function k(e,t){if(Object.prototype.hasOwnProperty.call(e,t))return e[t];let n=v.get(e);if(!n){for(let t of(n=new Map,Object.keys(e)))n.has(t.toLowerCase())||n.set(t.toLowerCase(),t);v.set(e,n)}let r=n.get(t.toLowerCase());return void 0===r?void 0:e[r]}function S(e,t,n){return`${e}' [Capable] unresolved include <${t}>: ${n}`}let C=/^([^$<>]+)\/\$([A-Za-z_]\w*)$/,A=null;class E extends Error{constructor(e){super(e),this.name="PlantumlSyntaxError"}}let j=["Fatal parsing error","cannot include","Syntax Error?","An error has occured"];async function M(e){var t;let n,u,g,v=await (!A&&(A=(async()=>{var e;await (e=s("plantuml/viz-global.js"),new Promise((t,n)=>{if("u"<typeof document)return void n(Error("PlantUML scripts can only load in a browser"));if(document.querySelector(`script[data-capable-plantuml="${e}"]`))return void t();let r=document.createElement("script");r.src=e,r.async=!1,r.dataset.capablePlantuml=e,r.onload=()=>t(),r.onerror=()=>n(Error(`Failed to load PlantUML script ${e}`)),document.head.appendChild(r)}));let t=s("plantuml/plantuml.js"),n=await import(t);if("function"!=typeof n.renderToString)throw Error("PlantUML module loaded but exposed no renderToString");return n})().catch(e=>{throw A=null,e})),A),{source:M,unresolved:N}=await async function(e){if(!e||!/^[ \t]*!include/m.test(e))return{source:e,unresolved:new Map};let t={unresolved:new Map,index:await (!p&&(p=f(`${h}index.json`).then(e=>e&&"object"==typeof e?e:{}).catch(()=>({}))),p),expandedChars:0,bodies:new Map};return{source:await async function e(t,n,r,a,i){if(n>24)return t;let l=t.split(/\r\n|\r|\n/),o=[];for(let s of l){let l=s.match(c),u=l?null:s.match(d);if(!l&&!u){o.push(s);continue}let h=(l??u)[1]??"",g=a??"C4",p=(l?l[2]:`${g}/${u[2]}`).trim();if(p.includes("$")){let l=await async function(t,n,r,a,i,l,o){let s=t.match(C);if(!s)return null;let[,c,d]=s,u=x(y(`${c}/x`).dir,i.index),m=await w(u);if(!m)return null;let h=y(`${c}/x`).key.replace(/x$/,""),g=[...new Set([...r.matchAll(/"([A-Za-z0-9_-]+)"/g)].map(e=>e[1]))].filter(e=>"string"==typeof k(m,`${h}${e}`));if(0===g.length)return null;let p=[];for(let[t,r]of g.entries())p.push(`${n}!${0===t?"if":"elseif"} ($${d} == "${r}")`),p.push(await e(`${n}!include <${c}/${r}>`,a,i,l,o));return p.push(`${n}!endif`),p.join("\n")}(p,h,t,n,r,a,i);o.push(l??s);continue}let f=p.indexOf("!"),v=-1===f?null:p.slice(f+1),A=-1===f?p:p.slice(0,f),E=v?`${A}!${v}`:A;if(i.includes(E)){o.push(`${h}' [Capable] include cycle broken: ${E}`);continue}let j=y(A),M=x(j.dir,r.index),{key:N}=j,D=b(m,M.toLowerCase());if(D){r.unresolved.set(A,D),o.push(S(h,A,D));continue}let L=await w(M);if(!L){let e=Object.prototype.hasOwnProperty.call(r.index,M)?"library archive failed to load":`unknown library "${M}"`;r.unresolved.set(A,e),o.push(S(h,A,e));continue}let $=k(L,N)??k(L,`${N}/${N.split("/").pop()}`);if("string"!=typeof $){let e=`"${N}" is not in the bundled ${M} subset`;r.unresolved.set(A,e),o.push(S(h,A,e));continue}let F=`${M}
${N}
${v??""}`,T=r.bodies.get(F);if(void 0===T){let e=$.split(/\r\n|\r|\n/).filter(e=>!/^[ \t]*@(?:start|end)uml\b/.test(e)).join("\n");T=v?function(e,t){let n=e.split(/\r\n|\r|\n/),r=[],a=!1;for(let e of n){let n=e.match(/^[ \t]*!startsub[ \t]+(\S+)/);if(n){a=n[1]===t;continue}if(/^[ \t]*!endsub\b/.test(e)){a=!1;continue}a&&r.push(e)}return r.length?r.join("\n"):e}(e,v):e,r.bodies.set(F,T)}if(r.expandedChars+T.length>4e6){let e="includes expand past the browser limit";r.unresolved.set(A,e),o.push(S(h,A,e));continue}r.expandedChars+=T.length,o.push(await e(T,n+1,r,M,[...i,E]))}return o.join("\n")}(e,0,t,null,[]),unresolved:t.unresolved}}(e),D=await (g=(t=function(e){let t=e.split("\n"),n=!1;for(let e=0;e<t.length;e++){let s=t[e].replace(/\r$/,"");if(n){o.test(s)&&(n=!1);continue}if(l.test(s)){n=!o.test(s.replace(l,""));continue}if(a.test(s))return t[e]=`<style>${r}</style>${t[e].endsWith("\r")?"\r":""}`,t.join("\n");if(!i.test(s))break}return e}(M),/^[ \t]*@start\w+/m.test(t)?t:`@startuml
${t}
@enduml`).split(/\r\n|\r|\n/),new Promise((e,t)=>{try{v.renderToString(g,t=>e(t),e=>t(new E(e||"Invalid PlantUML syntax")))}catch(e){t(e instanceof Error?e:Error(String(e)))}}));if(!D||!D.includes("<svg"))throw new E("PlantUML did not produce an SVG for this diagram");let L=(n=(D.match(/<text[^>]*>([\s\S]*?)<\/text>/g)??[]).map(e=>e.replace(/<[^>]*>/g,"")).join(" "),(u=j.find(e=>n.includes(e)))?n.replace(/PlantUML version[^[]*\[[^\]]*\]/,"").replace(/\s+/g," ").trim()||u:null);if(L){if(N.size){let e=[...N.entries()].map(([e,t])=>`<${e}> - ${t}`).join("; ");throw new E(`Could not resolve ${1===N.size?"an include":"includes"}: ${e}`)}throw new E(L)}return function(e){try{if("u"<typeof DOMParser)return e;let t=new DOMParser().parseFromString(e,"image/svg+xml").documentElement;if(!t||"parsererror"===t.tagName||"svg"!==t.tagName.toLowerCase())return e;let n=t.getAttribute("viewBox"),r=t.getAttribute("width")??"",a=t.getAttribute("height")??"",i=!r||!a||r.includes("%")||a.includes("%");if(n&&i){let e=n.split(/[\s,]+/).map(e=>Number.parseFloat(e));4===e.length&&e[2]>0&&e[3]>0&&(t.setAttribute("width",String(e[2])),t.setAttribute("height",String(e[3])))}let l=t.getAttribute("style");if(l){let e=l.replace(/(^|;)\s*(?:max-|min-)?(?:width|height)\s*:[^;]*/gi,"").replace(/^;+|;+$/g,"").trim();e?t.setAttribute("style",e):t.removeAttribute("style")}return new XMLSerializer().serializeToString(t)}catch{return e}}(D)}},297924(e,t,n){let r=null,a=Uint8Array.of(0,97,115,109,1,0,0,0);n.d(t,{},{O:function(){if(null!==r)return r;try{r="object"==typeof WebAssembly&&"function"==typeof WebAssembly.validate&&WebAssembly.validate(a)}catch{r=!1}return r}})},200632(e,t,n){n.d(t,{u:()=>p});var r=n(239955),a=n(258682),i=n(886028),l=n(25449);let o=Object.freeze({svg:"",engineId:"graphviz",engineVersion:""});function s(){return Promise.resolve(o)}let c=0;function d(){return c+=1,`broker-port:${c.toString(36)}`}function u(e,t){return(0,l.TR)({id:d(),kind:e},t)}function m(e,t,n){return(0,l.Py)({id:d(),kind:e},t,n)}let h=new WeakMap,g=0;function p(){let e;e=(0,r.Lw)(),(0,a.useEffect)(()=>{if(e){var t;let n;return t=function(e){let t,n=h.get(e);if(n)return n;let r=(t=new Map,{get rung(){return e.rung},get laneFlags(){return e.laneFlagsSnapshot??null},async render(t,n){let r=await e.request("render.diagram",t,{fallback:s,deadlineMs:n.deadlineMs,priority:n.priority,page:n.page,dedupeKey:n.dedupeKey,onAck:n.onAck});return"controller"===r.from&&r.result!==o?m("render.diagram",r.result,r.served??"fresh"):u("render.diagram",r.refusal??"unsupported")},async admit(n,r){let a=e.admit;if("function"!=typeof a)return u("schedule.slot","unsupported");let i=await a.call(e,n.class,{priority:r.priority,deadlineMs:r.deadlineMs,hint:n.hint,page:r.page,rank:r.viewportRank,...!0===n.noQueue?{noQueue:!0}:{}});if(!i.admitted||!i.ticket){var o;return i.release(),u("schedule.slot","timeout"===(o=i.reason)?"timeout":"disabled"===o?"unsupported":"error"===o?"failed":"busy")}return t.set(i.ticket,i),m("schedule.slot",{ticket:i.ticket,leaseMs:l.Ni.slotLeaseMs,waitedMs:i.waitedMs},"fresh")},release(e){let n=t.get(e);if(n){t.delete(e);try{n.release()}catch{}}}});return h.set(e,r),r}(e),g+=1,(0,i.HZ)(t),n=!1,()=>{n||(n=!0,0===(g=Math.max(0,g-1))&&(0,i.bf)()===t&&(0,i.HZ)(null))}}},[e])}},353504(e,t,n){n.d(t,{r:()=>b});var r=n(777213),a=n(258682),i=n(851892),l=n(189817);let o={views:[],noun:"view"},s={systemlandscape:0,systemcontext:1,container:1,component:1,filtered:3,dynamic:1,deployment:2,custom:0,image:1};function c(e){if(e)return e.startsWith('"')&&e.endsWith('"')?e.slice(1,-1):e}function d(e){let t=0;for(let n of e)"{"===n?t++:"}"===n&&t--;return t}function u(e){let t,n=e.split(/\r\n|\r|\n/),r=0,a=!1,i=-1,l=-1,o=[];for(let e=0;e<n.length;e++){let u=n[e].trim();if(a){u.includes("*/")&&(a=!1);continue}if(u.startsWith("/*")){a=!u.includes("*/");continue}if(!u||u.startsWith("#")||u.startsWith("//"))continue;let m=u.match(/"(?:[^"\\]|\\.)*"|\{|\}|[^\s{}"]+/g)??[],h=m[0]?.toLowerCase();if("workspace"===h&&m.some(e=>"extends"===e.toLowerCase()))return;if(i<0&&"views"===h&&m.includes("{"))i=r+1,l=e;else if(i>=0&&!t&&r===i&&h&&Object.prototype.hasOwnProperty.call(s,h)){let n=s[h],a=m.slice(1).filter(e=>"{"!==e),i=c(a[n]),l=n>0?c(a[0]):void 0,u={id:`${e}`,name:i,label:{kind:"structurizr",type:h,scope:l&&"*"!==l?l:void 0},start:e,end:e};o.push(u),d(m)>0&&(t={view:u,depth:r})}else if(t&&"title"===h&&r===t.depth+1){let e=c(m[1]);e&&(t.view.name=e)}if(r+=d(m),t&&r<=t.depth&&(t.view.end=e,t=void 0),i>=0&&r<i)break}if(!t)return l>=0?{views:o,viewsLine:l}:void 0}let m=new Set(["systemlandscape","systemcontext","container","component","dynamic","deployment"]);function h(e){return e.label?.kind==="structurizr"&&m.has(e.label.type)}function g(e){let t=e?.views??[];return t.length&&h(t[0])?t.filter(h):[]}function p(e){var t;let n,r,a=(t=e.split(/\r\n|\r|\n/),r=!1,t.map(e=>{let t="",n=e;for(;n;){if(r){let e=n.indexOf("*/");if(e<0)return t;r=!1,n=n.slice(e+2);continue}let e=n.indexOf("/*"),a=n.search(/--|\/\//);if(a>=0&&(e<0||a<e))return t+n.slice(0,a);if(e<0)return t+n;t+=n.slice(0,e)+" ",r=!0,n=n.slice(e+2)}return t})),i=[];for(let e=0;e<a.length;e++){let t=a[e],r=t;if(!n){let a=/^\s*(entity)\s+(\w+)\s+is\b/i.exec(t)??/^\s*(component)\s+(\w+)\b/i.exec(t)??/^\s*(module)\s+(\w+)/.exec(t);if(!a)continue;let i=a[1].toLowerCase(),l="module"===i?/\bendmodule\b/:"component"===i?/\bend\s+component\b[^;]*;/i:/\bend\b(\s+entity)?(\s+\w+)?\s*;/i;n={name:a[2],start:e,end:l},r=t.slice(a[0].length)}n.end.test(r)&&(i.push({id:`${n.start}`,name:n.name,start:n.start,end:e}),n=void 0)}return i}function f(e){if(!e.includes("BPMNDiagram"))return;let t=new DOMParser().parseFromString(e.trim(),"text/xml");return t.getElementsByTagName("parsererror").length?void 0:t}function w(e){return Array.from(e.getElementsByTagNameNS("*","BPMNDiagram"))}function b(e,t,n=!0,{keepIndexOnSourceChange:s=!1}={}){let{t:c}=(0,r.DU)(i.f),{views:d,noun:m}=(0,a.useMemo)(()=>n?function(e,t){if(!t||!e)return o;try{switch(e){case"structurizr":{let e=g(u(t));return e.length>1?{views:e.map(({id:e,name:t,label:n})=>({id:e,name:t,label:n})),noun:"view"}:o}case"plantuml":case"c4plantuml":{let e=(0,l.B)(t);return e.length>1?{views:e.map(({id:e,name:t})=>({id:e,name:t})),noun:"page"}:o}case"symbolator":{let e=p(t);return e.length>1?{views:[{id:"__all__",label:{kind:"allComponents"}},...e.map(({id:e,name:t})=>({id:e,name:t}))],noun:"component"}:o}case"bpmn":{var n;let e,r=(n=t,(e=f(n))?w(e).map((t,n)=>{let r=t.getElementsByTagNameNS("*","BPMNPlane")[0],a=r?.getAttribute("bpmnElement"),i=a?function(e,t){let n=e.getElementsByTagName("*");for(let e=0;e<n.length;e++)if(n[e].getAttribute("id")===t)return n[e]}(e,a):void 0,l=t.getAttribute("name")?.trim()||i?.getAttribute("name")?.trim()||void 0;return{id:t.getAttribute("id")||`${n}`,name:l,label:0===n?{kind:"mainDiagram"}:void 0}}):[]);return r.length>1?{views:r,noun:"diagram"}:o}default:return o}}catch{return o}}(e,t):{views:[],noun:"view"},[n,e,t]),h=(0,a.useMemo)(()=>d.map(e=>({id:e.id,name:function(e,t){if(e.name)return e.name;let n=e.label;if(n)switch(n.kind){case"allComponents":return t("components.subViews.allComponents");case"mainDiagram":return t("components.subViews.mainDiagram");case"structurizr":{let e=t(`components.subViews.structurizr.${n.type}`);return n.scope?t("components.subViews.structurizrScoped",{type:e,scope:n.scope}):e}}}(e,c)})),[d,c]),[y,x]=(0,a.useState)({language:e,source:t,index:0}),v=y.language===e&&(s||y.source===t)?y.index:0,k=(0,a.useCallback)(n=>x({language:e,source:t,index:n}),[e,t]),S=h.length>1?Math.min(Math.max(v,0),h.length-1):0,C=(0,a.useMemo)(()=>t&&S>0?function(e,t,n){if(!t||!e||n<=0)return t;try{switch(e){case"structurizr":return function(e,t){let n=u(e),r=g(n)[t];if(!n||!r)return e;let a=e.split(/\r\n|\r|\n/),i=a.slice(r.start,r.end+1),l=[...a.slice(0,r.start),...a.slice(r.end+1)];return l.splice(n.viewsLine+1,0,...i),l.join("\n")}(t,n);case"plantuml":case"c4plantuml":{let e=(0,l.B)(t)[n];return e?e.text:t}case"symbolator":return function(e,t){let n=p(e);if(!n[t])return e;let r=e.split(/\r\n|\r|\n/),a=new Set;return n.forEach((e,n)=>{if(n!==t)for(let t=e.start;t<=e.end;t++)a.add(t)}),r.filter((e,t)=>!a.has(t)).join("\n")}(t,n-1);case"bpmn":var r=t,a=n;let i=f(r);if(!i)return r;let o=w(i),s=o[a],c=o[0];return s&&c&&s!==c&&c.parentNode?(c.parentNode.insertBefore(s,c),new XMLSerializer().serializeToString(i)):r;default:return t}}catch{return t}}(e,t,S):t??"",[e,t,S]);return{views:h,noun:m,index:S,setIndex:k,value:C}}},916334(e,t,n){var r=n(531542),a=n(719296),i=n(860072);function l(){let{settings:e,isError:t,isSettled:n}=(0,i.k)();return(0,r.Rd)()||t?"off":n?(0,a.n1)(e)?"on":"off":"pending"}n.d(t,{},{a:function(){return"on"===l()},g:l})},451776(e,t,n){var r=n(925436),a=n(258682),i=n(635933),l=n(860072);function o(){let{settings:e,isError:t,isSettled:n}=(0,l.k)(),o=(0,a.useRef)(Date.now()),s=(0,a.useRef)(null),c=(0,i.R)({settings:e,isError:t,isSettled:n});return(0,a.useEffect)(()=>{if("pending"===c||s.current===c)return;let e=s.current;s.current=c,(0,r.xq)("diagram.lane.decided",{state:c,waitedMs:Math.round(Date.now()-o.current),decidedBy:t?"settings-error":"settings",...null===e?{}:{correctedFrom:e}})},[c,e,t]),c}n.d(t,{},{k:function(){return"on"===o()},s:o})},851892(e,t,n){n.d(t,{f:()=>i});var r=n(995932),a=JSON.parse('{"liveStatus":{"publishedBy":"{{name}} published a new version of this diagram","updated":"This diagram was updated","showingLatest":"Showing the latest version."},"mobile":{"renderAria":"Render this diagram","notRendered":"This diagram is not automatically rendered on mobile to keep the page responsive.","clickToRender":"Click here to render this diagram.","open":"Open diagram"},"zoom":{"out":"Zoom Out","in":"Zoom In","reset":"Reset Zoom"},"ai":{"closeChat":"Close AI chat","askAbout":"Ask AI about this diagram"},"lane":{"usingService":"Drawn by the render service. Switch back to drawing in your browser.","usingBrowser":"Drawn in your browser. Switch to the render service if this looks wrong.","drawInBrowserAria":"Draw this diagram in the browser","drawOnServerAria":"Draw this diagram on the server"},"toolbar":{"renderingChanges":"Rendering your changes","renderingAria":"Rendering diagram","editVisually":"Edit visually (beta)"},"alignment":{"left":"Left","center":"Center","right":"Right","label":"Alignment","hint":"Applies to Auto and Classic modes"},"pageSwitcher":{"previous":"Previous page","next":"Next page","select":"Select page","pageNumber":"Page {{number}}","triggerAria":"Page {{number}} of {{total}}: {{label}}. Select page","view":{"previous":"Previous view","next":"Next view","select":"Select view","number":"View {{number}}","triggerAria":"View {{number}} of {{total}}: {{label}}. Select view"},"diagram":{"previous":"Previous diagram","next":"Next diagram","select":"Select diagram","number":"Diagram {{number}}","triggerAria":"Diagram {{number}} of {{total}}: {{label}}. Select diagram"},"component":{"previous":"Previous component","next":"Next component","select":"Select component","number":"Component {{number}}","triggerAria":"Component {{number}} of {{total}}: {{label}}. Select component"}},"renderers":{"loadingBpmn":"Loading BPMN...","loadingDmn":"Loading DMN...","loadingViewer":"Loading Capable Viewer...","invalidTitle":"Invalid diagram","invalidExcalidraw":"Invalid excalidraw data. Please check the code and correct any mistakes.","loadingExcalidraw":"Loading Excalidraw...","loading":"Loading...","errorTitle":"Diagram Error","imageAlt":"Diagram","invalidCode":"Invalid diagram code. Please check your code and correct any mistakes."},"visualEditor":{"connectHint":"Hold Alt and drag a shape onto another to connect them.","loadFailed":"The visual editor could not be loaded. Your diagram code is unchanged.","backToPreview":"Back to preview"},"crud":{"diagramType":"Type","none":"None","collections":"Collections","untitled":"Untitled Diagram","versionLoadFailed":"Couldn\'t load version {{version, raw}}","versionLoadFailedDescription":"Its stored content could not be read. Click the version to try again.","exportSource":"Source","globalSpaceUnavailable":"Global space not found or no access","saveAsTemplate":"Save as template","preparingStorage":"Preparing storage node...","newTemplate":"new template","savingProgress":"{{message}} ({{step}}/{{total}})","importPanel":"Import","importVisio":"Import a Microsoft Visio file (.vsdx or .vssx) into this diagram.","aboutPanel":"About","examplePanel":"Example","examplePlaceholder":"Please write your HTML code here","usedOnPages":"Used on Pages","commentReadOnly":"Only people who can edit this diagram can comment.","progress":{"thumbnail":"Requesting thumbnail export","flush":"Saving diagram changes","creating":"Creating diagram","updating":"Updating diagram","attaching":"Attaching thumbnail","finalizing":"Finalizing"}},"collections":{"unavailable":"Unavailable collection","added":"Added to {{title}}","removed":"Removed from {{title}}","updateFailed":"Failed to update collections","loadFailed":"Couldn\'t load this diagram\'s collections.","retry":"Retry","none":"None","removeFrom":"Remove from {{title}}","search":"Search collections","noneYet":"No collections yet","inEvery":"Already in every collection here","noMatch":"No matching collections","add":"Add to collection"},"comments":{"unavailable":"Comments available after this diagram is saved on this page","label_zero":"Comments","label_one":"{{count}} comment","label_other":"{{count}} comments","labelMore_one":"{{count}}+ comment","labelMore_other":"{{count}}+ comments","count":"{{count}}","countMore":"{{count}}+","hide":"Hide comments","hideAria":"Hide comments ({{label}})","openAria":"Open {{label}}"},"usedOnPages":{"searching":"Searching pages...","searchFailed":"Unable to search for pages using this diagram.","none":"No pages are currently referencing this diagram.","untitled":"Untitled","showMore":"Show more ({{count}} remaining)","showing":"Showing {{visible}} of {{total}} pages"},"aiPopup":{"generateWithAi":"Generate with AI","suggestWithAi":"Suggest with AI","title":"Generate a Diagram","intro":"Ask the AI to generate a diagram for you.","replaces":"This replaces the current diagram.","readMore":"Read more","placeholder":"e.g. Create a process diagram for buying lunch","generatingStatus":"Generating your diagram...","includePageContext":"Include page context","generating":"Generating...","generate":"Generate"},"conflict":{"someoneElse":"Someone else","banner":"{{name}} saved a new version of this diagram while you were editing.","review":"Review changes","loading":"Loading…","title":"Someone else saved this diagram","descriptionVersion":"{{name}} saved version {{version, raw}} while you were editing. Choose which diagram to continue with.","descriptionNew":"{{name}} saved a new version while you were editing. Choose which diagram to continue with.","theirVersionNumbered":"{{name}} - version {{version, raw}}","theirVersion":"{{name}}\'s version","yours":"Your unsaved changes","keepMine":"Keep my changes","useTheirs":"Discard mine, use theirs"},"themes":{"auto":{"label":"Auto (Light/Dark)","description":"Automatically switch based on page theme"},"oneDark":{"label":"One Dark","description":"Dark theme optimized for coding"},"github-light":{"label":"GitHub Light","description":"Light theme similar to GitHub"},"github-dark":{"label":"GitHub Dark","description":"Dark theme similar to GitHub"},"monokai":{"label":"Monokai","description":"Classic Monokai dark theme"}},"codeEditor":{"emptyFile":"That file is empty","nothingImported":"Nothing was imported.","imported":"Imported {{name}}","readFailed":"Could not read that file","noLanguage":"none","loadTemplate":"Load template","importFile":"Import from file","changeType":"Change type","disableWrap":"Disable wrap","enableWrap":"Enable wrap","changeTheme":"Change theme","emptyDescription":"No diagram code provided, please write your diagram code and try again"},"source":{"languageLabel":"Language: {{language}}","loadingDiagram":"Loading Diagram..."},"attachment":{"select":"Select an attachment","pickAnother":"Pick another attachment, or check that this file holds diagram source","emptyTitle":"Select an attachment to load","emptyDescription":"Use the selector above to select an attachment","noneTitle":"No attachments found","noneDescription":"This page has no attachments that could contain a diagram.","downloadFailed":"Download of \\"{{name}}\\" failed ({{status, raw}})","downloadFailedStatus":"Download of \\"{{name}}\\" failed ({{status, raw}} {{statusText}})","pngNoData":"\\"{{name}}\\" is a PNG image with no embedded draw.io diagram data. Attach the .drawio file instead, or re-export the PNG with \\"Include a copy of my diagram\\" enabled","empty":"\\"{{name}}\\" is empty"},"url":{"rawText":"Please ensure the provided URL returns raw text content","emptyTitle":"Enter a Diagram URL","emptyDescription":"Use the field above to enter a diagram URL"},"details":{"title":"Title","titleRequired":"Title (required)","titlePlaceholder":"Diagram title","suggestWithAi":"Suggest with AI","description":"Description","descriptionPlaceholder":"Describe your diagram","moreOptions":"More options","showBorder":"Show border","noColumns":"No columns found"},"export":{"download":"Download","failed":"Could not download {{format}}","trySvg":"Try SVG instead.","tryAgain":"Try again once the diagram has loaded."},"subViews":{"allComponents":"All components","mainDiagram":"Main diagram","structurizrScoped":"{{type}} ({{scope}})","structurizr":{"systemlandscape":"System landscape","systemcontext":"System context","container":"Container","component":"Component","filtered":"Filtered","dynamic":"Dynamic","deployment":"Deployment","custom":"Custom","image":"Image"}}}');let i=(0,r.Hx)("diagrams",{components:a},{de:()=>n.e(8927).then(n.bind(n,492504)).then(e=>e.DIAGRAMS_DE),nl:()=>n.e(95722).then(n.bind(n,377530)).then(e=>e.DIAGRAMS_NL),es:()=>n.e(31812).then(n.bind(n,134274)).then(e=>e.DIAGRAMS_ES),fr:()=>n.e(5644).then(n.bind(n,266110)).then(e=>e.DIAGRAMS_FR)})},619515(e,t,n){n.d(t,{y:()=>i});var r=n(995932),a=JSON.parse('{"render":{"loading":"Loading diagram","failedTitle":"Diagram failed to render","failedDescription":"This diagram could not be rendered. Open the diagram and check its source for mistakes.","authErrorTitle":"Error loading diagram","authErrorDescription":"An error occurred while loading the diagram due to an authentication failure. Please try again later.","unavailableTitle":"Diagram not available","unavailableDescription":"Sign in to view this diagram.","emptyTitle":"Empty diagram","emptyDescription":"No diagram link provided, please provide a valid diagram link and try again.","notDrawnTitle":"Diagram could not be drawn","drawInBrowser":"Draw it in the browser instead","preview":"Preview","openDocs":"Open documentation","showCode":"Show code","hideCode":"Hide code","toggleDarkMode":"Toggle dark mode","codePlaceholder":"Please write your diagram code here","serviceRefused":"Capable\'s diagram service refused the request (HTTP {{status, raw}}). Reload the page to try again; if it keeps happening, ask your admin to check the Capable app is up to date.","serviceUnreachable":"Capable\'s diagram service could not be reached. Reload the page to try again.","serviceFailed":"Capable\'s diagram service could not draw this diagram (HTTP {{status, raw}}). Reload the page to try again."},"externalRendering":{"storedImageAdmin":"Showing the last saved image. This diagram type needs external diagram rendering. Turn on External diagram rendering in the Diagrams settings to draw it live.","storedImageOther":"Showing the last saved image. This diagram type needs external diagram rendering. A {{product}} admin can turn on External diagram rendering in the Diagrams settings.","dismissAria":"Dismiss external rendering note","title":"Needs external diagram rendering","descriptionAdmin":"This diagram type is drawn by Capable\'s rendering service, which is turned off for this site. Turn on External diagram rendering in the Diagrams settings to draw it live.","descriptionOther":"This diagram type is drawn by Capable\'s rendering service, which is turned off for this site. A {{product}} admin can turn on External diagram rendering in the Diagrams settings."},"mermaidVisual":{"flowchart":"Flowchart","sequence":"Sequence diagram","class":"Class diagram","state":"State diagram","er":"Entity relationship diagram","pie":"Pie chart","gantt":"Gantt chart"},"renderErrors":{"syntaxFallback":"Invalid diagram syntax. Please check your code and try again.","renderFailed":"Failed to render diagram","syntax":"Syntax error in diagram","syntaxOnLine":"Syntax error in diagram on line {{line, raw}}","syntaxExpected":"Syntax error in diagram.\\nExpected: {{expected}}\\nFound: \'{{found}}\'","syntaxOnLineExpected":"Syntax error in diagram on line {{line, raw}}.\\nExpected: {{expected}}\\nFound: \'{{found}}\'"},"chat":{"copied":"Copied to clipboard","copyFailed":"Failed to copy to clipboard","titleEdit":"Edit with Capable AI","titleAsk":"Ask Capable AI","close":"Close chat","tooLarge":"Diagram is too large for AI editing. You can still ask questions about it.","emptyEditTitle":"Edit this diagram with AI","emptyAskTitle":"Ask AI about this diagram","emptyEditHint":"Describe changes and AI will update the diagram code","emptyAskHint":"Get instant explanations, understand flows, and explore components","copy":"Copy to clipboard","undo":"Undo","updated":"Diagram updated","undone":"Change undone","thinking":"Thinking...","connecting":"Connecting to AI...","placeholderEdit":"Describe a change...","placeholderAsk":"Ask a question...","send":"Send message","updatedFallback":"Diagram updated.","repairFailed":"I tried to update the diagram but couldn’t produce valid {{language}} syntax: {{error}}. Want me to try a different approach?","sendFailed":"Sorry, I encountered an error. Please try again."},"history":{"title":"Version history","button":"History","hint":"Restoring loads that version onto the canvas. Save to keep it.","loading":"Loading history","empty":"No earlier versions yet.","version":"Version {{version, raw}}","current":"Current","loadFailedTooltip":"This version\'s content could not be read. Click to try again.","loadFailed":"Couldn\'t load","restore":"Restore","loadingOlder":"Loading older versions","showOlder":"Show older versions"},"editor":{"loading":"Loading editor","loadingBpmn":"Loading BPMN editor","loadingDmn":"Loading DMN editor"}}');let i=(0,r.Hx)("diagrams",{view:a},{de:()=>n.e(8927).then(n.bind(n,492504)).then(e=>e.DIAGRAMS_DE),nl:()=>n.e(95722).then(n.bind(n,377530)).then(e=>e.DIAGRAMS_NL),es:()=>n.e(31812).then(n.bind(n,134274)).then(e=>e.DIAGRAMS_ES),fr:()=>n.e(5644).then(n.bind(n,266110)).then(e=>e.DIAGRAMS_FR)})},340425(e,t,n){var r=n(524076),a=n(172604),i=n(531542);let l=["drawio","excalidraw",...n(467921).F];function o(e){if((0,i.L)(e))throw Error(`Pinned ${e} diagrams are drawn in the browser`)}let s=(e,t,n)=>{let r=new URLSearchParams;r.set("token",e),t&&n&&r.set("download",n);let a=r.toString();return a?`?${a}`:""};n.d(t,{},{OY:({download:e,filename:t,forcePost:n,jwt:i,lang:l,value:c,serverSide:d})=>{let u,m,h;o(l);let g=d?(0,r.kf)():(0,r.H8)(),p=new Headers,f="GET",w=!1;try{(h=(0,a.I)(c)).length<4300&&(w=!0)}catch(e){}return w&&h&&!n?u=`${g}/${l}/svg/${h}${s(i,e,t)}`:(m={diagram_source:c,diagram_type:l,output_format:"svg"},u=`${g}/${l}/svg${s(i,e,t)}`,f="POST",p.append("content-type","application/json")),{url:u,payload:m,method:f,headers:p}},e7:function(e){return!(0,i.L)(e)&&!(e&&l.includes(e))},z1:({download:e,filename:t,jwt:n,lang:i,value:l,forcePost:c})=>{if(o(i),!(l.length>1024e3))try{let o=(0,a.I)(l);return`${(0,r.H8)()}/${i}/svg/${o}${s(n,e,t)}`}catch(e){return}}})},189817(e,t,n){function r(e){let t,n=e.split(/\r\n|\r|\n/),r=[];for(let e=0;e<n.length;e++){let a=n[e];if(!t){let n=/^\s*@start(\w+)\s*(.*)$/i.exec(a);if(n&&"sub"!==n[1].toLowerCase()){let r=n[2].replace(/^\(\s*id\s*=\s*/i,"").replace(/\)\s*$/,"").trim();t={tag:n[1].toLowerCase(),start:e,label:r||void 0}}continue}RegExp(`^\\s*@end${t.tag}\\b`,"i").test(a)&&(r.push({id:`${t.start}`,name:t.label,text:n.slice(t.start,e+1).join("\n")}),t=void 0)}return r}n.d(t,{},{B:r,M:function(e,t){if(!t||"plantuml"!==e&&"c4plantuml"!==e)return t;try{let e=r(t);return e.length>1?e[0].text:t}catch{return t}}})}}]);