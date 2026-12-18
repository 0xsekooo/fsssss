"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="c6cf0529-159a-4904-9319-7e583c402ef7",e._sentryDebugIdIdentifier="sentry-dbid-c6cf0529-159a-4904-9319-7e583c402ef7")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[7671],{949098(e,t,r){r.d(t,{ConfDiagramRender:()=>eb,a7:()=>eh});var n=r(926706),a=r(467921),i=r(531542),o=r(340425),l=r(925436),s=r(884766),d=r(434220),c=r(834581),u=r(792900),m=r(434533),h=r(995109),g=r(787451),p=r(133494),f=r(253347),b=r(413040),w=r(188169),y=r(415524),x=r(670708),v=r(721741),k=r(915908),S=r(268050),C=r(777213),E=r(542049),A=r(975516),D=r(258682),L=r(619515),M=r(750010),R=r(56622),F=r(645791),N=r(732607);let j={id:"confluence",useSettingsQuery:r(677221).N,useAiEnabled:R.H,useHostFetch:function(){return(0,M.Tp)().fetch},useIsSiteAdmin:F.y};function T(){return(0,N.Sl)()??j}var $=r(200632),B=r(916334),I=r(451776),z=r(101257),P=r(189325),O=r(436224),U=r(576315),H=r(588585),_=r(405009),q=r(228952),W=r(329134),G=r(51956),Y=r(375934),V=r(995932),J=JSON.parse('{"tidy":{"label":"Tidy the layout","hint":"Reflow for readability, same content"},"labels":{"label":"Label the gaps","hint":"Name unlabelled edges, branches and generic nodes"},"styling":{"label":"Add colour and styling","hint":"Consistent theme using native styling syntax"},"walkthrough":{"label":"Walk me through it","hint":"Step by step, start to finish"},"critique":{"label":"What\'s missing or unclear?","hint":"Dead ends, gaps, uncovered branches"},"summary":{"label":"Summarise in 3 bullets","hint":"Purpose, main parts, outcome"}}');let Z=(0,V.Hx)("diagrams",{chat:J},{de:()=>r.e(8927).then(r.bind(r,492504)).then(e=>e.DIAGRAMS_DE),nl:()=>r.e(95722).then(r.bind(r,377530)).then(e=>e.DIAGRAMS_NL),es:()=>r.e(31812).then(r.bind(r,134274)).then(e=>e.DIAGRAMS_ES),fr:()=>r.e(5644).then(r.bind(r,266110)).then(e=>e.DIAGRAMS_FR)});function K(e){return(0,C.J8)(Z)(e)}function X(e){return e.slice(-10).map(e=>{let t=e.content.length>1500?e.content.substring(0,1500)+"… (truncated)":e.content;return"assistant"===e.role&&e.undone&&(t+=" (Note: the user undid this change, so it is NOT in the current diagram.)"),{role:e.role,content:t}})}let Q=({onClose:e,onSendMessage:t,diagramCode:r,language:a,wsReady:i=!0,canEdit:o=!1,diagramTooLarge:l=!1,onDiagramEdit:d})=>{let{t:c}=(0,C.DU)(L.y),{openUrl:u}=(0,s.wC)(),{createDiagramFromText:m}=(0,z.t)({type:"diagram",externalRendering:(0,B.a)()}),[h,p]=(0,D.useState)([]),[f,w]=(0,D.useState)(""),[S,E]=(0,D.useState)(!1),A=(0,D.useRef)(null),M=(0,D.useRef)(null),R=(0,D.useRef)(null),F=(0,D.useRef)([]);F.current=h,(0,D.useEffect)(()=>{if(A.current){let e=A.current.querySelector("[data-radix-scroll-area-viewport]");e&&(e.scrollTop=e.scrollHeight)}},[h]),(0,D.useEffect)(()=>{M.current&&M.current.focus()},[]),(0,D.useEffect)(()=>{p([])},[a]);let N=(0,D.useCallback)(async e=>{if(o&&d&&!l){let t=function(e){let t=e.match(/```(?:\w+)?[ \t]*\n([\s\S]*?)```/);if(!t)return null;let r=t[1].trim();if(!r)return null;let n=e.indexOf(t[0])+t[0].length;return{code:r,explanation:e.substring(n).trim()}}(e);if(t)try{let e=await m("Return this "+a+" diagram, corrected so it renders without errors:\n\n"+t.code,a);return R.current=r,d(e),(0,P.M)("ai_diagram_chat_edited",{language:a}),{role:"assistant",content:t.explanation||c("view.chat.updatedFallback"),appliedCode:e}}catch(e){return{role:"assistant",content:c("view.chat.repairFailed",{language:a,error:e instanceof Error?e.message:String(e)})}}}return{role:"assistant",content:e}},[o,d,l,r,m,a,c]),j=(0,D.useCallback)(async()=>{if(!f.trim()||S||!i)return;let e=f.trim(),r=X(F.current);w(""),E(!0),p(t=>[...t,{role:"user",content:e}]);try{let n=await t(e,r),a=await N(n);p(e=>[...e,a])}catch(e){p(e=>[...e,{role:"assistant",content:c("view.chat.sendFailed")}])}finally{E(!1)}},[f,S,i,t,N,c]),T=(0,D.useCallback)(e=>{"Enter"!==e.key||e.shiftKey||(e.preventDefault(),j())},[j]),$=(0,D.useCallback)(async e=>{if(!i)return;let r=X(F.current);w(""),E(!0),p(t=>[...t,{role:"user",content:e.label}]);try{let n=await t(e.prompt,r),a=await N(n);p(e=>[...e,a])}catch(e){p(e=>[...e,{role:"assistant",content:c("view.chat.sendFailed")}])}finally{E(!1)}},[i,t,N,c]),I=(0,D.useCallback)(e=>{d&&R.current&&(d(R.current),R.current=null,p(t=>t.map((t,r)=>r===e?{...t,undone:!0}:t)))},[d]),V=(0,D.useMemo)(()=>(function({canEdit:e,language:t}){return e?[{label:K("chat.tidy.label"),hint:K("chat.tidy.hint"),prompt:`Improve the layout and readability of this ${t} diagram without changing what it says. Choose the flow direction that suits the shape of the graph, reduce crossing and overlapping connections, put related nodes next to each other (use subgraphs or grouping if the syntax supports it), and wrap or shorten labels that are far longer than the rest. Do not add, remove, rename or reconnect any nodes or edges, and do not change colours.`},{label:K("chat.labels.label"),hint:K("chat.labels.hint"),prompt:`Fill in the missing text in this ${t} diagram. Label every unlabelled connection, name every branch out of a decision (for example yes/no, success/failure) so no outcome is ambiguous, and replace placeholder names such as "Node 1", "Process" or "Step 2" with a specific name inferred from the surrounding context. Keep the existing structure exactly: no new or removed nodes or edges, no layout or colour changes.`},{label:K("chat.styling.label"),hint:K("chat.styling.hint"),prompt:`Apply consistent colour and styling to this ${t} diagram using its native styling syntax. Give each kind of node its own fill and border colour, keep text contrast readable on both light and dark backgrounds, and visually distinguish the entry and exit (or otherwise most important) nodes. Use a small palette of at most four colours. Do not change any node, label, edge or the layout direction.`}]:[{label:K("chat.walkthrough.label"),hint:K("chat.walkthrough.hint"),prompt:"Walk me through this diagram step by step, following the flow from its entry point to each end point. Use a numbered list with one short line per step, and note where the path branches."},{label:K("chat.critique.label"),hint:K("chat.critique.hint"),prompt:"Review this diagram critically and list what is missing, ambiguous or inconsistent: unlabelled connections, dead ends with no exit, decisions where not every outcome is covered, unreachable nodes, and duplicated or contradictory steps. Bullet points, most important first. If you find nothing wrong, say so plainly instead of inventing issues."},{label:K("chat.summary.label"),hint:K("chat.summary.hint"),prompt:"Summarise this diagram in exactly three bullet points: what it is for, its main components or stages, and what it ends in. One sentence per bullet, no preamble."}]})({canEdit:o&&!l,language:a}),[o,l,a]),J=(0,D.useCallback)(e=>{navigator.clipboard.writeText(e).then(()=>{Y.toast.success(c("view.chat.copied"))}).catch(e=>{Y.toast.error(c("view.chat.copyFailed"))})},[c]);return(0,n.jsxs)("div",{className:"h-full flex flex-col bg-background border-l",children:[(0,n.jsxs)("div",{className:"flex items-center justify-between px-4 py-3 border-b flex-shrink-0 select-none",children:[(0,n.jsx)("div",{className:"flex items-center gap-2",children:(0,n.jsx)("h3",{className:"font-semibold text-base",children:o&&!l?c("view.chat.titleEdit"):c("view.chat.titleAsk")})}),(0,n.jsx)(y.S,{content:c("view.chat.close"),children:(0,n.jsx)(b.$,{variant:"ghost",size:"xs",className:"h-7 w-7 p-0",onClick:e,children:(0,n.jsx)(x.I,{icon:G.GR,size:"sm"})})})]}),o&&l&&(0,n.jsx)("div",{className:"px-4 py-2 bg-amber-50 dark:bg-amber-900/20 border-b text-xs text-amber-700 dark:text-amber-300",children:c("view.chat.tooLarge")}),0===h.length?(0,n.jsx)("div",{className:"flex-1 flex items-center justify-center px-4",children:(0,n.jsxs)("div",{className:"text-center max-w-sm mx-auto px-2 select-none",children:[(0,n.jsx)("h3",{className:"text-base md:text-lg font-semibold mb-2",children:o&&!l?c("view.chat.emptyEditTitle"):c("view.chat.emptyAskTitle")}),(0,n.jsx)("p",{className:"text-xs md:text-sm text-muted-foreground mb-4",children:o&&!l?c("view.chat.emptyEditHint"):c("view.chat.emptyAskHint")}),(0,n.jsx)("div",{className:"space-y-2",children:V.map(e=>(0,n.jsx)(b.$,{variant:"outline",className:"w-full text-left justify-start text-xs md:text-sm h-auto py-2 md:py-3 px-3 md:px-4 hover:bg-primary/5 hover:border-primary/20 transition-colors",onClick:()=>$(e),disabled:S||!i,children:(0,n.jsxs)("span",{className:"flex flex-col items-start gap-0.5",children:[(0,n.jsx)("span",{className:"font-medium",children:e.label}),(0,n.jsx)("span",{className:"text-[11px] font-normal text-muted-foreground line-clamp-2",children:e.hint})]})},e.label))})]})}):(0,n.jsx)(v.F,{className:"flex-1 px-4",ref:A,children:(0,n.jsxs)("div",{className:"space-y-3 py-4",children:[h.map((e,t)=>(0,n.jsx)("div",{className:(0,g.cn)("flex","assistant"===e.role?"justify-start":"justify-end"),children:(0,n.jsxs)("div",{className:(0,g.cn)("max-w-[85%] rounded-lg px-3 py-2 shadow-sm relative group","user"===e.role?"bg-primary text-white":"bg-muted/50 border border-border"),children:[(0,n.jsx)("div",{className:(0,g.cn)("text-sm prose prose-sm max-w-none","user"===e.role?"prose-invert [&_*]:text-white [&_code]:text-white [&_a]:text-white":"dark:prose-invert"),children:(0,n.jsx)(H.T,{text:e.content,openUrl:u})}),"assistant"===e.role&&!e.appliedCode&&(0,n.jsx)("div",{className:"absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity",children:(0,n.jsx)(y.S,{content:c("view.chat.copy"),children:(0,n.jsx)(b.$,{variant:"ghost",size:"xs",className:"h-6 w-6 p-0 hover:bg-background",onClick:()=>J(e.content),children:(0,n.jsx)(x.I,{icon:_.jP,size:"xs"})})})}),"assistant"===e.role&&e.appliedCode&&!e.undone&&(0,n.jsxs)("div",{className:"mt-2 flex items-center gap-2",children:[(0,n.jsxs)(b.$,{variant:"outline",size:"xs",className:"gap-1 text-xs",onClick:()=>I(t),children:[(0,n.jsx)(x.I,{icon:W.ub,size:"xs"}),c("view.chat.undo")]}),(0,n.jsx)("span",{className:"text-xs text-muted-foreground",children:c("view.chat.updated")})]}),"assistant"===e.role&&e.appliedCode&&e.undone&&(0,n.jsx)("div",{className:"mt-2",children:(0,n.jsx)("span",{className:"text-xs text-muted-foreground italic",children:c("view.chat.undone")})})]})},t)),S&&(0,n.jsx)("div",{className:"flex justify-start",children:(0,n.jsx)("div",{className:"max-w-[85%] rounded-lg px-3 py-2 bg-muted/50 border border-border shadow-sm",children:(0,n.jsxs)("div",{className:"flex items-center gap-2",children:[(0,n.jsx)(k.y,{size:"xs",inline:!0}),(0,n.jsx)("span",{className:"text-sm text-muted-foreground",children:c("view.chat.thinking")})]})})})]})}),(0,n.jsx)("div",{className:"border-t px-4 py-3 flex-shrink-0",children:i?(0,n.jsxs)("div",{className:"flex gap-2",children:[(0,n.jsx)(O.p,{ref:M,value:f,onChange:e=>w(e.target.value),onKeyPress:T,placeholder:o&&!l?c("view.chat.placeholderEdit"):c("view.chat.placeholderAsk"),disabled:S,className:"flex-1 text-sm"}),(0,n.jsx)(U.Y,{targetRef:M,disabled:S,className:"h-8 w-8 self-center"}),(0,n.jsx)(y.S,{content:c("view.chat.send"),children:(0,n.jsx)(b.$,{onClick:j,disabled:!f.trim()||S,size:"sm",className:"px-3",children:(0,n.jsx)(x.I,{icon:q.is,size:"sm"})})})]}):(0,n.jsxs)("div",{className:"flex items-center justify-center gap-2 py-2",children:[(0,n.jsx)(k.y,{size:"xs",inline:!0}),(0,n.jsx)("span",{className:"text-sm text-muted-foreground",children:c("view.chat.connecting")})]})})]})};var ee=r(28175),et=r(304219),er=r(595755);function en({hasStoredImage:e}){let t=T(),{isSiteAdmin:r}=t.useIsSiteAdmin(),[a,i]=(0,D.useState)(!1),o="jira"===t.id?"Jira":"Confluence",{t:l}=(0,C.DU)(L.y);return e?a?null:(0,n.jsxs)("div",{className:"absolute inset-x-0 top-0 z-20 flex items-start gap-2 px-2 py-1 text-xs text-muted-foreground bg-background/85 backdrop-blur-[2px]","data-testid":"external-rendering-note",children:[(0,n.jsx)("p",{className:"min-w-0 flex-1",children:r?l("view.externalRendering.storedImageAdmin"):l("view.externalRendering.storedImageOther",{product:o})}),(0,n.jsx)(b.$,{type:"button",variant:"ghost",size:"xs",className:"h-6 w-6 shrink-0 p-0","aria-label":l("view.externalRendering.dismissAria"),onClick:()=>i(!0),children:(0,n.jsx)(x.I,{icon:er.faXmark,size:"sm"})})]}):(0,n.jsx)(f.N3,{title:l("view.externalRendering.title"),description:r?l("view.externalRendering.descriptionAdmin"):l("view.externalRendering.descriptionOther",{product:o}),art:"locked",size:"md"})}var ea=r(932111),ei=r(381194);let eo=(0,D.lazy)(()=>Promise.all([r.e(32621),r.e(37874),r.e(74989),r.e(46762),r.e(89279),r.e(91192),r.e(29260),r.e(45917),r.e(44464),r.e(44571),r.e(28306),r.e(98691),r.e(83849)]).then(r.bind(r,191756)).then(e=>({default:e.ConfDiagramRenderBpmn}))),el=(0,D.lazy)(()=>Promise.all([r.e(32621),r.e(37874),r.e(74989),r.e(46762),r.e(91192),r.e(29260),r.e(45917),r.e(95441),r.e(28306),r.e(98691),r.e(42091)]).then(r.bind(r,987910)).then(e=>({default:e.ConfDiagramRenderDmn}))),es=(0,D.lazy)(()=>Promise.all([r.e(89279),r.e(38479),r.e(28306),r.e(62479),r.e(29844)]).then(r.bind(r,819454)).then(e=>({default:e.ConfDiagramRenderDrawio}))),ed=(0,D.lazy)(()=>r.e(29558).then(r.bind(r,519349)).then(e=>({default:e.ConfDiagramRenderExcalidraw}))),ec=(0,D.lazy)(()=>Promise.all([r.e(74989),r.e(28306),r.e(98691),r.e(94971)]).then(r.bind(r,544918)).then(e=>({default:e.ConfDiagramRenderKroki})));function eu(...e){for(let t of e)try{t().catch(()=>void 0)}catch{}}let em=Object.freeze({drawio:()=>eu(()=>Promise.all([r.e(89279),r.e(38479),r.e(28306),r.e(62479),r.e(29844)]).then(r.bind(r,819454)),()=>Promise.all([r.e(89279),r.e(38479),r.e(53650)]).then(r.bind(r,38514))),excalidraw:()=>eu(()=>r.e(29558).then(r.bind(r,519349)),()=>Promise.all([r.e(75579),r.e(32770),r.e(89279),r.e(1544),r.e(68179)]).then(r.bind(r,850171))),bpmn:()=>eu(()=>Promise.all([r.e(32621),r.e(37874),r.e(74989),r.e(46762),r.e(89279),r.e(91192),r.e(29260),r.e(45917),r.e(44464),r.e(44571),r.e(28306),r.e(98691),r.e(83849)]).then(r.bind(r,191756))),dmn:()=>eu(()=>Promise.all([r.e(32621),r.e(37874),r.e(74989),r.e(46762),r.e(91192),r.e(29260),r.e(45917),r.e(95441),r.e(28306),r.e(98691),r.e(42091)]).then(r.bind(r,987910)))});function eh(e){e&&(Object.hasOwn(em,e)?em[e]:function(){eu(()=>Promise.all([r.e(74989),r.e(28306),r.e(98691),r.e(94971)]).then(r.bind(r,544918)))})()}let eg=(0,D.lazy)(()=>r.e(94893).then(r.bind(r,230172)).then(e=>({default:e.ConfDiagramVisualEditor}))),ep=(0,D.lazy)(()=>Promise.all([r.e(29172),r.e(45217),r.e(33355),r.e(24777),r.e(54899)]).then(r.bind(r,633155))),ef=["excalidraw","bpmn","dmn","drawio"],eb=({attachment:e,autoHeight:t,bpmnEditorRef:r,canShowCode:M=!0,className:R,constrainHeight:F=!0,darkModeFilterEnabled:N=!1,docLink:j,height:z,configuredHeight:P,hideHeader:O=!0,initialScale:U=1,isSurfaceColor:H,language:_,nativeRendering:q=!0,nativeScroll:W=!1,nativeMaxMode:G=!1,classicMode:Y=!1,onContentSizeResolved:V,classicPageId:J,classicAvailableWidth:Z,fitMaxHeight:K,onURLChange:X,onRegisterDrawioExportHandler:er,onRegisterDrawioThumbnailExporter:eu,onAiChatOpenChange:em,sidePanel:eb,onSidePanelDismiss:ew,onRenderServiceControlChange:ey,onHeightResolved:ex,scrollToZoom:ev=!0,showAiButton:ek=!0,showDarkModeControl:eS,value:eC,zoomDelay:eE=0,version:eA,drawioPageId:eD,fillContainer:eL=!1,embedContext:eM=!1,zoomScale:eR,onWheelZoom:eF,onDiagramEdit:eN,alwaysShowControls:ej=!1,loadingPlaceholder:eT,alignment:e$})=>{var eB,eI;let{t:ez}=(0,C.DU)(L.y);(0,$.u)();let eP=(0,a.j)(_);(0,D.useEffect)(()=>{eh(_)},[_]);let{openUrl:eO,siteUrl:eU}=(0,s.wC)(),eH=T(),e_=eH.useHostFetch(),[eq,eW]=(0,D.useState)(!1),{jwt:eG,isLoading:eY,error:eV}=(0,d.iu)(),eJ=(0,D.useRef)(eG);eJ.current=eG;let eZ=!!eG,eK=(0,D.useCallback)(e=>{let t=eJ.current;return t?e.replace(/([?&]token=)[^&]*/,(e,r)=>r+encodeURIComponent(t)):e},[]),eX=(0,D.useRef)(null),eQ=(0,D.useCallback)(e=>{eX.current=e,X?.(e)},[X]);(0,D.useEffect)(()=>{let e=eX.current;if(!eG||!e||e.startsWith("blob:"))return;let t=eK(e);t!==e&&(eX.current=t,X?.(t))},[eG,eK,X]);let e0=(0,d.Br)(),[e1,e2]=(0,D.useState)(N),[e4,e9]=(0,D.useState)(null),[e3,e5]=(0,D.useState)(null),[e8,e7]=(0,D.useState)(!1),[e6,te]=(0,D.useState)(!1),[tt,tr]=(0,D.useState)(!1),tn=(0,I.s)(),ta="on"===tn,ti="pending"===tn,to=(0,B.a)(),tl=e6?null:(0,ea.N6)({language:_,isZeroEgress:(0,i.Rd)(),localRenderingEnabled:ta||!to,forceRenderService:tt&&to}),ts=!to&&!(0,i.Rd)()&&!tl&&(0,o.e7)(_),td=!(0,i.Rd)()&&to&&ta&&null!==(0,ea.N6)({language:_,isZeroEgress:!1,localRenderingEnabled:ta}),tc="mermaid"===tl;(0,D.useEffect)(()=>{(0,l.sB)()},[_,tl,ta,e6,tt]);let tu=(0,D.useRef)(null);(0,D.useEffect)(()=>{if(!ta||null!==tl||ti)return;let e=tt?"reader-chose-render-service":e6?"local-render-failed":"no-local-engine-for-language";tu.current!==e&&(tu.current=e,(0,l.fJ)("diagram.lane",{language:_,drewWith:"render-service",reason:e,localRenderingEnabled:!0,note:"local rendering is enabled for this install but this diagram went to the render service"}))},[_,tl,ta,ti,e6,tt]);let{isDelayPassed:tm,handleMouseEnter:th,handleMouseLeave:tg}=(0,ee.q4)(eE),tp=ej||tm,tf=(0,D.useRef)(null),[tb,tw]=(0,D.useState)(null),ty=(0,D.useRef)(null),tx=(0,D.useRef)(null),tv=(0,D.useRef)(e3);tv.current=e3;let tk=(0,D.useRef)(e4);tk.current=e4;let tS=(0,D.useRef)(ex);tS.current=ex;let tC=e?`${e.id}:${e.checksum}:${e.extension}:${e.contentId}`:null,tE=(0,D.useMemo)(()=>e,[tC]),[tA,tD]=(0,D.useState)(!1),{generate:tL,isReady:tM}=(0,c.$l)();(0,D.useEffect)(()=>{em?.(tA)},[tA,em]);let tR=!!eb;(0,D.useEffect)(()=>{tR&&tD(!1)},[tR]);let tF=(0,D.useRef)(ew);tF.current=ew,(0,D.useEffect)(()=>{tA&&tF.current?.()},[tA]);let{aiEnabled:tN}=eH.useAiEnabled(),tj=tN&&!(0,i.Rd)(),tT=!!(ek&&tj&&"excalidraw"!==(eB=_)&&"drawio"!==eB),t$=!!(eN&&tT),tB=eC.length>8e3,tI=!!(eM&&eN&&(0,ei.Mx)(_,eC)),[tz,tP]=(0,D.useState)(!1);(0,D.useEffect)(()=>{tz&&!tI&&tP(!1)},[tz,tI]);let tO=(0,D.useCallback)(async(e,t=[])=>{let r=eC;"bpmn"===_&&(r=(0,et.aC)(eC));let n=r.length>8e3;n&&(r=r.substring(0,8e3)+"\n... (diagram truncated)");let a=t$&&!n?`You are an expert diagram editing assistant. The user is editing a ${_} diagram and wants you to modify it.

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

${r}

User question: ${e}`,o=i.length>12e3?i.substring(0,12e3)+"\n... (content truncated)":i,l=t.map(e=>"user"===e.role?{role:"user",content:e.content}:{role:"assistant",content:e.content});return await tL({feature:"diagram_chat",messages:[{role:"system",content:a},...l,{role:"user",content:o}]})},[tL,_,eC,t$]);(0,D.useEffect)(()=>{e2(N)},[N]);let tU=(0,m.D)(),{diagramUrl:tH,diagramPayload:t_}=(0,D.useMemo)(()=>{if("excalidraw"===_||"drawio"===_||tl||ti)return{diagramUrl:void 0,diagramPayload:null};if((ts||e0&&(0,o.e7)(_))&&tE&&eU&&!e8)return{diagramUrl:`${eU}/wiki/rest/api/content/${tE.contentId}/child/attachment/${tE.id}/download`,diagramPayload:null};if(ts||(0,a.j)(_)||e0||!eC||!_||eY||eV||!eZ||(0,i.L)(_))return{diagramUrl:void 0,diagramPayload:null};let{url:e,payload:t}=(0,o.OY)({download:!1,filename:void 0,jwt:"",lang:_,value:eC});return{diagramUrl:e,diagramPayload:t}},[tE,eV,e0,eY,eZ,_,tc,tl,eU,e8,eC,ti,ts]),tq=(0,D.useCallback)(e=>{if(tf.current=e,tw(e),e){let t=e.offsetWidth,r=e.offsetHeight;t>0?e5(e=>null==e||Math.abs(t-e)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),t):e):"u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),r>0&&e9(e=>null==e||Math.abs(r-e)>5?r:e)}},[]);(0,D.useLayoutEffect)(()=>{if(!tf.current)return;let e=()=>{let e=tf.current?.offsetWidth??0,t=tf.current?.offsetHeight??0;e>0&&e5(t=>null==t||Math.abs(e-t)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),e):t),t>0&&e9(e=>null==e||Math.abs(t-e)>5?t:e)};e(),Promise.resolve().then(()=>{e()});let t=setTimeout(()=>{if(tf.current){let e=tf.current.offsetWidth??0,t=tf.current.offsetHeight??0;e>0&&e5(t=>null==t||t>0&&Math.abs(e-t)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),e):t),t>0&&e9(e=>null==e||e>0&&Math.abs(t-e)>5?t:e)}},200);return()=>{clearTimeout(t),ty.current=null,tx.current&&(clearTimeout(tx.current),tx.current=null)}},[tH,eC,_]),(0,D.useEffect)(()=>{let e=!0,t=tk.current??0,r=new ResizeObserver(()=>{if(e){e=!1;let t=tv.current;if(null!=t&&t>100)return}tx.current&&clearTimeout(tx.current);let r=tf?.current?.offsetHeight??0,n=tf?.current?.offsetWidth??0;(n>0||r>0)&&(ty.current={width:n>0?n:null,height:r>0?r:null}),tx.current=setTimeout(()=>{let e=ty.current;if(e){if(null!=e.width&&e.width>0){let t=e.width;e5(e=>null==e||0===e||Math.abs(t-e)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),t):e)}if(null!=e.height&&e.height>0){let r=e.height;e9(e=>null==e||0===e||Math.abs(r-e)>10?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),r):e);let n=tS.current;n&&Math.abs(r-t)>50&&(t=r,n(r))}ty.current=null}},200)});return tb&&r.observe(tb),()=>{tx.current&&(clearTimeout(tx.current),tx.current=null),r.disconnect()}},[tb,tH]);let tW=(0,D.useMemo)(()=>W?"native":t?"proportional":"transform",[W,t]);(0,D.useEffect)(()=>{te(!1)},[eC,_]);let tG=(0,D.useCallback)(e=>{te(!0),(0,u.c)("diagrams",{action:"fallback_used",language:_??"unknown"}),(0,l.fJ)("diagram.lane",{language:_,drewWith:"render-service",reason:e??"local-engine-failed",retriesOnNextSource:!0,note:"the bundled engine failed on this source; the render service is drawing it instead"})},[_]),[tY,tV]=(0,D.useState)(0),tJ=(0,D.useRef)(0),tZ=(0,D.useRef)(null),tK=(0,D.useCallback)(()=>{tZ.current&&(clearTimeout(tZ.current),tZ.current=null)},[]),[tX,tQ]=(0,D.useState)(null),t0=(0,D.useRef)(tH);t0.current=tH,(0,D.useEffect)(()=>{tJ.current=0,tK(),tQ(null)},[tH,eC,_,tK]),(0,D.useEffect)(()=>()=>tK(),[tK]);let t1=(0,D.useCallback)(e=>{if(!(null==e||401===e||403===e||408===e||425===e||429===e||e>=500)||tJ.current>=3)return void tQ({status:e,url:t0.current});let t=tJ.current+1;tJ.current=t,tK(),tZ.current=setTimeout(()=>{tZ.current=null,tV(e=>e+1)},2e3*3**(t-1)+2e3*Math.random())},[tK]),t2=(0,D.useCallback)(e=>{e7(!0),(0,u.c)("diagrams",{action:"fallback_used",language:_??"unknown"}),t1(e?.status??null)},[_,t1]),t4=(0,D.useCallback)(()=>{tr(e=>((0,u.c)("diagrams",{action:e?"render_service_off":"render_service_on",language:_??"unknown"}),!e))},[_]),t9=!!ey,t3=(0,D.useRef)(ey);(0,D.useEffect)(()=>{t3.current=ey,ey?.({canToggle:td,isUsingRenderService:tt,toggle:t4})},[ey,td,tt,t4]),(0,D.useEffect)(()=>()=>{t3.current?.({canToggle:!1,isUsingRenderService:!1,toggle:()=>void 0})},[]);let t5=(0,D.useCallback)(()=>{tD(e=>((0,u.c)("diagrams",{action:e?"ai_close":"ai_open"}),!e))},[]),t8=(0,D.useCallback)(()=>{tP(!0),(0,u.c)("diagrams",{action:"visual_editor_open"})},[]),t7=(0,D.useCallback)(()=>{tP(!1),(0,u.c)("diagrams",{action:"visual_editor_close"})},[]),t6=eT??(0,n.jsx)(h.$,{label:ez("view.render.loading"),toolbar:"none",bordered:!1,height:t||W?void 0:"100%",minHeight:t||W?Math.min(z??250,250):void 0,defer:!0}),re=()=>(0,n.jsx)(p.tH,{fallbackRender:()=>(0,n.jsx)(f.N3,{title:ez("view.render.failedTitle"),description:ez("view.render.failedDescription"),art:"error",size:"md"}),children:(0,n.jsx)(n.Fragment,{children:(()=>{if(tz&&tI&&eN)return(0,n.jsx)(D.Suspense,{fallback:t6,children:(0,n.jsx)(eg,{value:eC,onChange:eN,onExit:t7,isDarkMode:e1,className:R})});if("drawio"===_)return(0,n.jsx)(D.Suspense,{fallback:t6,children:(0,n.jsx)(es,{value:eC,autoHeight:t,height:z,containerWidth:e3,isDarkMode:e1,className:R,version:eA,drawioPageId:eD,constrainHeight:!eL&&F,openUrl:eO,onRegisterExportHandler:er,onRegisterThumbnailExporter:eu,classicMode:Y,zoomScale:eR,onContentSizeResolved:Y?V:void 0,alignment:e$,classicPageId:J,classicAvailableWidth:Z,classicMaxHeight:K,onWheelZoom:eF})});if("excalidraw"===_)return(0,n.jsx)(D.Suspense,{fallback:t6,children:(0,n.jsx)(ed,{value:eC,autoHeight:t,height:z,containerWidth:e3,isDarkMode:e1,className:R,isSurfaceColor:H,attachmentId:e?.id,nativeRendering:q,openUrl:eO,version:eA,constrainHeight:!eL&&F,maxFitHeight:K,zoomScale:null!=K?eR:void 0})});if("bpmn"===_)return(0,n.jsx)(D.Suspense,{fallback:t6,children:(0,n.jsx)("div",{className:(0,g.cn)("flex flex-col min-h-0 w-full max-w-full min-w-0 overflow-hidden",t||W?"":"flex-1 h-full"),children:(0,n.jsx)(eo,{value:eC,renderingMode:tW,autoHeight:t,nativeScroll:W,nativeMaxMode:G,height:z,containerWidth:e3,containerHeight:e4,isDarkMode:e1,isDelayPassed:tp,showAiButton:tT,isAiOpen:tA,onAiClick:t5,scrollToZoom:ev,className:R,openUrl:eO,version:eA,zoomScale:eR,onContentSizeResolved:V,alignment:e$})})});if("dmn"===_)return(0,n.jsx)(D.Suspense,{fallback:t6,children:(0,n.jsx)("div",{className:(0,g.cn)("flex flex-col min-h-0 w-full max-w-full min-w-0 overflow-hidden","dmn"===_?"flex-1 h-full":t||W?"":"flex-1 h-full"),children:(0,n.jsx)(el,{value:eC,renderingMode:tW,autoHeight:t,nativeScroll:W,nativeMaxMode:G,height:z,containerWidth:e3,containerHeight:e4,isDarkMode:e1,isDelayPassed:tp,showAiButton:tT,isAiOpen:tA,onAiClick:t5,scrollToZoom:ev,className:R,openUrl:eO,version:eA,zoomScale:eR,onWheelZoom:eF})})});let r=t||W?null!=e3&&e3>=200?e3:null:e3,a=t||W?null!=e4&&e4>=200?e4:null:e4,i=(0,n.jsx)(ec,{value:eC,language:_,diagramUrl:tH,authorizeDiagramUrl:eK,payload:t_,siteUrl:eU,confluenceFetch:e_,renderingMode:tW,autoHeight:t,nativeScroll:W,nativeMaxMode:G,height:z,configuredHeight:P,containerWidth:r,containerHeight:a,isDarkMode:e1,localRenderer:tl,isDelayPassed:tp,showAiButton:tT,isAiOpen:tA,onAiClick:t5,showVisualEditorButton:tI,onVisualEditorClick:t8,scrollToZoom:ev,className:R,nativeRendering:q,openUrl:eO,onURLChange:eQ,onUseFallback:t2,renderAttempt:tY,onLocalRenderFailed:tG,showRenderServiceToggle:td&&!t9,isUsingRenderService:tt,onToggleRenderService:t4,embedContext:eM,zoomScale:eR,onWheelZoom:eF,loadingPlaceholder:eT,onContentSizeResolved:V,alignment:e$});return(0,n.jsx)(D.Suspense,{fallback:t6,children:i})})()})});if(eY||ti)return eT||(0,n.jsx)(h.$,{label:ez("view.render.loading"),className:"z-20",height:z??250,toolbar:O?"none":"top",toolbarHeight:42});if(eV&&"excalidraw"!==_&&"drawio"!==_&&!(0,a.j)(_))return(0,n.jsx)(f.N3,{title:ez("view.render.authErrorTitle"),description:ez("view.render.authErrorDescription"),art:"error",size:"md"});if(ts&&!tH&&eC)return(0,n.jsx)(en,{hasStoredImage:!1});if(e0&&!tH&&!tl&&eC&&(0,o.e7)(_))return(0,n.jsx)(f.N3,{title:ez("view.render.unavailableTitle"),description:ez("view.render.unavailableDescription"),art:"locked",size:"md"});if(!tH&&!tl&&"excalidraw"!==_&&"drawio"!==_&&!(0,a.j)(_))return(0,n.jsx)(f.N3,{title:ez("view.render.emptyTitle"),description:ez("view.render.emptyDescription"),art:"empty",size:"md"});if(tX&&tH&&tX.url===tH&&!tl){let e,t=td&&tt&&!t9;return(0,n.jsx)(f.N3,{title:ez("view.render.notDrawnTitle"),description:(eI=tX.status,e=(0,C.J8)(L.y),401===eI||403===eI?e("view.render.serviceRefused",{status:eI}):null==eI?e("view.render.serviceUnreachable"):e("view.render.serviceFailed",{status:eI})),art:"error",size:"md",actions:t?(0,n.jsx)(b.$,{variant:"outline",size:"sm",onClick:t4,children:ez("view.render.drawInBrowser")}):void 0})}return(0,n.jsxs)("div",{className:"relative h-full w-full min-h-0",children:[ts&&tH&&(0,n.jsx)(en,{hasStoredImage:!0}),!O&&(0,n.jsx)(S.Y,{left:(0,n.jsx)("h2",{className:"text-base font-semibold",children:ez("view.render.preview")}),right:(0,n.jsxs)("div",{className:"flex flex-row items-center gap-2",children:[eO&&j&&(0,n.jsx)(b.$,{variant:"link",size:"xs",onClick:()=>eO(j),children:ez("view.render.openDocs")}),M&&!ef.includes(_)&&(0,n.jsx)(b.$,{variant:"link",size:"xs",onClick:()=>eW(!eq),children:eq?ez("view.render.hideCode"):ez("view.render.showCode")})]})}),(0,n.jsxs)(w.HK,{direction:"horizontal",className:(0,g.cn)("DiagramRenderer",t||W?"dmn"===_?"min-h-0 flex-1 h-full max-h-none":"":O?"!h-full":"!max-h-[calc(100%-2.6rem)] !h-[calc(100%-2.6rem)]",eL&&"min-h-0 flex-1 h-full"),children:[(0,n.jsx)(w.wV,{className:(0,g.cn)(eL&&"min-h-0 flex flex-col"),children:(0,n.jsxs)("div",{style:{...eL||Y?{}:"drawio"!==_&&!eP&&"excalidraw"!==_&&!W?{maxHeight:!t&&z?`${z}px`:void 0,minHeight:t||z?void 0:400,height:t?void 0:!t&&z?`${z}px`:void 0}:{}},ref:tq,className:(0,g.cn)("flex flex-col w-full relative",Y?"items-start justify-start":eL&&("drawio"===_||"excalidraw"===_||eP)||"dmn"===_?"items-stretch justify-stretch min-h-0":"drawio"===_||eP||"excalidraw"===_||t||!W?"items-center justify-center":"items-start justify-start",!eL&&"dmn"!==_&&("drawio"!==_&&!eP&&"excalidraw"!==_||t)&&(t||W)?"":"h-full"),onMouseEnter:th,onMouseLeave:tg,children:[eS&&(0,n.jsx)("div",{className:"hidden dark:block absolute top-2 right-2 z-[9999]",children:(0,n.jsx)(y.S,{content:ez("view.render.toggleDarkMode"),children:(0,n.jsx)("div",{className:"opacity-50 hover:opacity-100",children:(0,n.jsx)(b.$,{className:"h-6 w-6 p-0",variant:"ghost",size:"xs",onClick:()=>e2(!e1),children:(0,n.jsx)(x.I,{icon:e1?E.PJ:A.oM,size:"sm"})})})})}),eL&&("drawio"===_||eP||"excalidraw"===_)?(0,n.jsx)("div",{className:"min-h-0 flex flex-1 flex-col",children:re()}):"dmn"===_?(0,n.jsx)("div",{className:"flex min-h-0 w-full flex-1 flex-col self-stretch",children:re()}):re()]})}),tT&&tA&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(w.WM,{withHandle:!0}),(0,n.jsx)(w.wV,{defaultSize:"35%",minSize:"25%",maxSize:"50%",children:(0,n.jsx)(Q,{onClose:()=>tD(!1),onSendMessage:tO,diagramCode:eC,language:_,wsReady:tM,canEdit:t$,diagramTooLarge:tB,onDiagramEdit:eN})})]}),eb&&!(tT&&tA)&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(w.WM,{withHandle:!0}),(0,n.jsx)(w.wV,{defaultSize:"30%",minSize:320,maxSize:"50%",className:"min-h-0",children:eb})]}),M&&eq&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(w.WM,{withHandle:!0}),(0,n.jsx)(w.wV,{defaultSize:"30%",children:(0,n.jsx)(v.F,{className:"h-full dark:!bg-[#161b22] bg-[#f6f8fa]",children:(0,n.jsx)("div",{className:"h-full","data-color-mode":tU?"dark":"light",children:(0,n.jsx)(D.Suspense,{fallback:(0,n.jsx)(k.y,{}),children:(0,n.jsx)(ep,{className:"dark:!bg-[#161b22] bg-[#f6f8fa] h-full",value:eC,language:_,placeholder:ez("view.render.codePlaceholder"),disabled:!0,padding:15,style:{height:"100%",color:tU?"#c9d1d9":"#24292e",fontFamily:"ui-monospace,SFMono-Regular,SF Mono,Consolas,Liberation Mono,Menlo,monospace"}})})})})})]})]})]})}},886028(e,t,r){var n=r(925436),a=r(341942),i=r(25449),o=r(718434),l=r(838718),s=r(566304),d=r(533693);let c=function(){try{return(0,d.lh)("APP_HASH")||"dev"}catch{return"dev"}}(),u=null;function m(e){return!(!u||S()||f()||k(e))&&(0,a.SO)(function(){if(g)return g;let e=(0,a.DP)(p(a.EV)),t=u?.laneFlags;return g=t?{...e,...t}:e}(),e,u.rung)}let h=null,g=null;function p(e){try{if("u"<typeof window||!window.localStorage)return null;return window.localStorage.getItem(e)}catch{return null}}function f(){return null===h&&(h=(0,a.aM)(p(a.x7))),h}let b=a.Xv.windowMs,w=new Map,y=new Map,x=0,v=null;function k(e){let t=y.get(e);return void 0!==t&&(Date.now()-t<b||(y.delete(e),w.delete(e),(0,n.xq)("diagram.lane",{event:"reopened",why:"trip-expired",lane:e}),!1))}function S(){return null!==v&&(Date.now()-v<12e4||(v=null,x=0,(0,n.xq)("diagram.lane",{event:"reopened",why:"session-drop-expired"}),!1))}let C={attempted:0,served:0,refused:0,fellBack:0,missedAcks:0,unthrottled:0,throttled:0,notReady:0};function E(e){w.delete(e),x=0,C.served+=1}function A(e,t,r){if(C.refused+=1,"busy"===t&&(r??(0,i.OA)("busy"))&&D.has(e)){C.notReady+=1,M(e,"controller-not-ready");return}M(e,t);let o=Date.now(),l=w.get(e),s=l&&o-l.firstFailureAt<=a.Xv.windowMs?l:{failures:0,firstFailureAt:o};s.failures+=1,w.set(e,s),s.failures>=a.Xv.consecutiveFailures&&!y.has(e)&&(y.set(e,o),(0,n.fJ)("diagram.lane",{event:"tripped",lane:e,reason:t,failures:s.failures,reopensInMs:b,note:"this lane is drawn locally until the trip expires; it is no longer permanent"})),"missed-ack"===t&&(x+=1,C.missedAcks+=1,x>=5&&null===v&&(v=o,(0,n.fJ)("diagram.lane",{event:"session-dropped",missedAcks:x,reopensInMs:12e4,note:"every lane is drawn locally until this expires; it is no longer permanent"})))}let D=new Set(["render-domfree","render-dom"]),L=new Set;function M(e,t){let r=`${e??"none"}:${t}`;L.has(r)||(L.add(r),(0,n.xq)("diagram.lane",{event:"fell-back",lane:e,reason:t,drewWith:"local-engine"}))}let R=(0,o.jR)({}),F="schedule",N={abandoned:!0,reason:"missed-ack"},j={abandoned:!0,reason:"timeout"},T={abandoned:!0,reason:"threw"};function $(e){return!!e&&!0===e.abandoned}function B(e,t,r){let n;return Promise.race([e,new Promise(e=>{n=setTimeout(()=>e(r),t)})]).finally(()=>{n&&clearTimeout(n)})}function I(e){return e.then(e=>e,()=>T)}let z=new Set(["mermaid"]);function P(e){return!(0,l.m_)(e)||z.has(e)}function O(e){return(0,l.m_)(e)?"render-dom":"render-domfree"}async function U(e){let t=u;if(!t||!m(F))return C.unthrottled+=1,null;C.attempted+=1;let r=e.deadlineMs??i.Ni.admitDeadlineMs,n={class:e.class,...e.hint?{hint:e.hint}:{},...!0===e.noQueue?{noQueue:!0}:{}},a=null;try{a=I(t.admit(n,{...e,deadlineMs:r}));let o=await B(a,r,N);if($(o))A(F,o.reason);else{if((0,i.AB)(o))return E(F),C.throttled+=1,{ticket:o.result.ticket,leaseMs:o.result.leaseMs,waitedMs:o.result.waitedMs,grantedBy:t};A(F,o.reason,o.retryable)}}catch{A(F,"threw")}return a&&a.then(e=>{!$(e)&&(0,i.AB)(e)&&_(t,e.result.ticket)}),C.unthrottled+=1,null}function H(e){e&&_(e.grantedBy,e.ticket)}function _(e,t){try{e.release(t)}catch{}}r.d(t,{},{Ep:U,HZ:function(e){var t;let r,a,i=e!==u;u=e,g=null,i&&e&&(t="port-attached",r=y.size>0,a=S(),w.clear(),y.clear(),x=0,v=null,L.clear(),(r||a)&&(0,n.xq)("diagram.lane",{event:"reopened",why:t,lanes:r,session:a}))},Rb:function(e){R=(0,o.jR)(e)},bf:function(){return u},cM:async function(e,t){let r=await U(e);if(!r)return await t();try{return await t()}finally{H(r)}},hg:async function(e,t,r={}){var n,a;let o,l=u,d=O(e.engineId);if(!l||!P(e.engineId)||!m(d))return M(d,(n=e.engineId,l?P(n)?S()?"session-dropped":f()?"kill-switch":k(d)?"lane-tripped":"lane-disabled":`engine-not-brokerable:${n}`:"no-controller-port")),t();C.attempted+=1;let c=!1,h=r.deadlineMs??2e4;try{o=I(l.render(e,{...r,dedupeKey:(0,s.Ll)({engineId:e.engineId,source:e.source,darkMode:e.darkMode,engineVersion:e.engineVersion}),deadlineMs:h,onAck:()=>{c=!0,r.onAck?.()}}))}catch{return A(d,"threw"),C.fellBack+=1,t()}let g=await B(o,i.Ni.ackDeadlineMs,N);if($(g)&&"missed-ack"===g.reason){if(!c)return A(d,"missed-ack"),C.fellBack+=1,t();g=await B(o,h,j)}return $(g)?(A(d,g.reason),C.fellBack+=1,t()):(0,i.AB)(g)?(E(d),g.result.svg):(A(d,g.reason,g.retryable),g.error&&(a=g.error,R(a)),C.fellBack+=1,t())},iC:O,jm:H,kh:c,uO:m,y3:P})},28175(e,t,r){var n=r(258682),a=r(304219);r.d(t,{},{H5:function(e,t,r,i){return(0,n.useMemo)(()=>{if(!r||"excalidraw"!==i||!e||!t)return null;let n=(0,a.g2)(e);return!n||n.width<=0?null:Math.max(200,Math.min(5e3,Math.round(t*(n.height/n.width)+80)))},[r,i,e,t])},Lg:function(e,t,r){let[i,o]=(0,n.useState)(null);return(0,n.useEffect)(()=>{if(!r||!e||!t)return void o(null);let n=(0,a.uZ)(e);n.width&&n.height&&n.width>0&&n.height>0?o(Math.max(200,Math.round(t*(n.height/n.width)))):o(null)},[r,e,t]),i},mL:function(e){return(0,n.useMemo)(()=>e?(0,a.uZ)(e):{width:null,height:null},[e])},nj:function(e){return(0,n.useMemo)(()=>e?(0,a.g2)(e):null,[e])},q4:function(e){let[t,r]=(0,n.useState)(!0),a=(0,n.useRef)(null);return{isDelayPassed:t,handleMouseEnter:(0,n.useCallback)(()=>{a.current&&clearTimeout(a.current);let t=Math.max(0,Math.min(e,150));a.current=window.setTimeout(()=>{r(!0)},t)},[e]),handleMouseLeave:(0,n.useCallback)(()=>{a.current&&(clearTimeout(a.current),a.current=null),r(!1)},[])}}})},304219(e,t,r){var n=r(777213),a=r(619515);let i=["br","hr","img","input","wbr","area","base","col","embed","source","track"],o=RegExp(`<(?:${i.join("|")})\\b`,"i"),l=RegExp(`<(${i.join("|")})\\b`,"gi");function s(e){return function(e){if(!o.test(e))return e;let t=new RegExp(l),r="",n=0;for(let a=t.exec(e);a;a=t.exec(e)){let i=e.indexOf(">",t.lastIndex);if(i<0)break;let o=e.slice(t.lastIndex,i).trimEnd();o.endsWith("/")&&(o=o.slice(0,-1).trimEnd()),r+=`${e.slice(n,a.index)}<${a[1]}${o}/>`,t.lastIndex=n=i+1}return r+e.slice(n)}(function(e){if(!/xlink:/.test(e))return e;let t=e.match(/<svg\b[^>]*>/);return!t||t[0].includes("xmlns:xlink")?e:e.replace(t[0],t[0].replace("<svg",'<svg xmlns:xlink="http://www.w3.org/1999/xlink"'))}(e))}let d=/@font-face\s*\{[\s\S]*?\}/gi,c=/src\s*:\s*none\s*(?:;|\})/i;function u(e){return e.includes("data:")||c.test(e)}let m=[500,600];function h(e){let t=/<svg\b[^>]*>/i.exec(e);if(!t)return null;let r=/viewBox\s*=\s*["']([^"']+)["']/i.exec(t[0]);if(!r)return null;let n=r[1].split(/[\s,]+/).map(e=>Number.parseFloat(e));if(4!==n.length)return null;let[,,a,i]=n;return!Number.isFinite(a)||!Number.isFinite(i)||a<=0||i<=0?null:{width:Math.min(a,1e4),height:Math.min(i,1e4)}}r.d(t,{},{NA:function(e){return"number"==typeof e&&!m.includes(e)},XW:function(e){if(!e||"string"!=typeof e)return(0,n.J8)(a.y)("view.renderErrors.syntaxFallback");let t=e.trim();try{let r=JSON.parse(e);r.message?t=r.message:r.error&&(t=r.error)}catch{}/<\/?(?:div|span|p|html|body|head|br|hr|ul|ol|li|table|tr|td|th|a|img|script|style)[^>]*>/gi.test(t)&&(t=t.replace(/<[^>]*>/g,"").trim());let r=(t=t.split(/\n\s+at\s+/).shift()||t).split("\n").map(e=>e.trim()).filter(e=>e),i=t.match(/(?:UnknownDiagramError|Error \d+):\s*(?:Syntax error in graph:\s*)?(.+?)(?:\s+for text:|$)/i);if(i)return i[1].trim();if(t.match(/Syntax error in graph: (.+?)(?:\n|$)/)){let e=t.match(/Parse error on line (\d+):/),r=t.match(/Expecting (.+?), got '(.+?)'/),i=(0,n.J8)(a.y),o=e?.[1];if(!r)return o?i("view.renderErrors.syntaxOnLine",{line:o}):i("view.renderErrors.syntax");let l=r[1].split(", ").map(e=>e.replace(/'/g,"")),s=`${l.slice(0,3).join(", ")}${l.length>3?"...":""}`,d=r[2];return o?i("view.renderErrors.syntaxOnLineExpected",{line:o,expected:s,found:d}):i("view.renderErrors.syntaxExpected",{expected:s,found:d})}let o=t.match(/Error(?:\s+\d+)?:\s*(.+?)(?:\n\n|(?:Error|\s{4}at)\s|$)/s);if(o){let e=o[1].trim().split("\n").filter(e=>!(!e.trim()||/^\s{4,}/.test(e)&&/^\s+(section|title|Make|Go|Do|Sit)/i.test(e)));return e.length>3?e.slice(0,3).join("\n")+"\n...":e.join("\n")}let l=[],s=new Set;for(let e of r)e.startsWith("Error:")||e.startsWith("Error ")||e.startsWith("at ")||s.has(e)||e.includes("file:///")||(s.add(e),l.push(e));let d=l.slice(0,3).join("\n");return d.length>300?d.substring(0,300)+"...":d},aC:function(e){try{let t=new DOMParser().parseFromString(e,"text/xml");if(t.querySelector("parsererror"))return e;let r=t.querySelector("bpmn\\:process")||t.querySelector("process");if(!r){let e=t.getElementsByTagName("*");for(let t=0;t<e.length;t++){let n=e[t];if(n.tagName.endsWith(":process")||"process"===n.tagName){r=n;break}}}if(!r)return e;let n=[],a=r.getAttribute("id")||"",i=r.getAttribute("name")||"";i?n.push(`Process: ${i} (${a})`):n.push(`Process: ${a}`);let o=new Map,l=Array.from(r.children),s=["startEvent","endEvent","userTask","serviceTask","scriptTask","exclusiveGateway","parallelGateway","inclusiveGateway","intermediateCatchEvent","intermediateThrowEvent"];l.forEach(e=>{let t=e.tagName.replace(/^[^:]+:/,"");if(s.includes(t)){let r=e.getAttribute("id")||"",n=e.getAttribute("name")||"";r&&o.set(r,{type:t,name:n})}});let d=[];return l.forEach(e=>{let t=e.tagName.replace(/^[^:]+:/,"");if("sequenceFlow"===t){let t=e.getAttribute("id")||"",r=e.getAttribute("sourceRef")||"",n=e.getAttribute("targetRef")||"",a=e.getAttribute("name")||void 0;t&&r&&n&&d.push({id:t,sourceRef:r,targetRef:n,name:a})}}),n.push("\nElements:"),o.forEach((e,t)=>{let r=e.name||t;n.push(`  - ${e.type}: ${r}`)}),n.push("\nFlows:"),d.forEach(e=>{let t=o.get(e.sourceRef)?.name||e.sourceRef,r=o.get(e.targetRef)?.name||e.targetRef,a=e.name?` (${e.name})`:"";n.push(`  ${t} -> ${r}${a}`)}),n.join("\n")}catch(t){return e}},g2:function(e){if(!e?.length)return null;let t=1/0,r=1/0,n=-1/0,a=-1/0;for(let i of e)if(i.points?.length)for(let[e,o]of i.points)t=Math.min(t,(i.x??0)+e),r=Math.min(r,(i.y??0)+o),n=Math.max(n,(i.x??0)+e),a=Math.max(a,(i.y??0)+o);else"number"==typeof i.x&&"number"==typeof i.y&&"number"==typeof i.width&&"number"==typeof i.height&&(t=Math.min(t,i.x),r=Math.min(r,i.y),n=Math.max(n,i.x+(i.width??0)),a=Math.max(a,i.y+(i.height??0)));return 1/0===t||n<=t||a<=r?null:{width:n-t,height:a-r}},g9:function({isDarkMode:e}){return e?"dark:invert dark:hue-rotate-180":"bg-white"},prepareSvgForThumbnail:function(e){try{if("u"<typeof DOMParser)return e;let t=s(e),r=new DOMParser().parseFromString(t,"image/svg+xml").documentElement;if(!r||"parsererror"===r.tagName||"svg"!==r.tagName.toLowerCase())return e;let n=r.getAttribute("viewBox"),a=r.getAttribute("width")??"",i=r.getAttribute("height")??"",o=!a||!i||a.includes("%")||i.includes("%");if(n&&o){let e=n.split(/[\s,]+/).map(e=>Number.parseFloat(e));if(4===e.length&&e[2]>0&&e[3]>0){r.setAttribute("width",String(e[2])),r.setAttribute("height",String(e[3]));let t=r.getAttribute("style");if(t){let e=t.replace(/(^|;)\s*(?:max-|min-)?(?:width|height)\s*:[^;]*/gi,"").replace(/^;+|;+$/g,"").trim();e?r.setAttribute("style",e):r.removeAttribute("style")}}}return r.querySelectorAll("script").forEach(e=>e.remove()),r.querySelectorAll("*").forEach(e=>{for(let t of Array.from(e.attributes))/^on/i.test(t.name)&&e.removeAttribute(t.name)}),r.querySelectorAll('iframe, object, embed, link[rel="import"]').forEach(e=>e.remove()),r.querySelectorAll("a").forEach(e=>{e.removeAttribute("href"),e.removeAttribute("target"),e.removeAttribute("xlink:href"),e.removeAttributeNS("http://www.w3.org/1999/xlink","href")}),new XMLSerializer().serializeToString(r)}catch{return e}},uZ:function(e){try{let t=new DOMParser().parseFromString(s(e),"image/svg+xml").documentElement;if("svg"!==t.tagName)return h(e)??{width:null,height:null};let r=null,n=null,a=t.getAttribute("viewBox");if(a){let e=a.split(/[\s,]+/).map(e=>Number.parseFloat(e));4===e.length&&e[2]>0&&e[3]>0&&(r=e[2],n=e[3])}if(!r||!n){let e=t.getAttribute("width"),a=t.getAttribute("height");e&&a&&(r=Number.parseFloat(e),n=Number.parseFloat(a))}if(r&&n&&r>0&&n>0)return{width:Math.min(r,1e4),height:Math.min(n,1e4)}}catch(e){}let t=h(e);return t||{width:null,height:null}},xC:function(e){if([...e.matchAll(/<\?xml[^>]*\?>/g)].length>1)return e;let t=new DOMParser,r=s(e),n=t.parseFromString(r,"image/svg+xml").documentElement;if("parsererror"===n.tagName||"svg"!==n.tagName.toLowerCase()||"svg"!==n.tagName||"function"!=typeof n.querySelector)return e;try{n.querySelectorAll("script").forEach(e=>e.remove()),n.querySelectorAll("[onclick]").forEach(e=>{let t=(e.getAttribute("onclick")??"").match(/window\.open\(['"`]([^'"`]+)['"`]\)/);t?.[1]&&!e.hasAttribute("data-mermaid-url")&&e.setAttribute("data-mermaid-url",t[1])}),[n,...Array.from(n.querySelectorAll("*"))].forEach(e=>{for(let t of Array.from(e.attributes))/^on/i.test(t.name)&&e.removeAttribute(t.name)}),n.querySelectorAll('iframe, object, embed, link[rel="import"]').forEach(e=>e.remove()),n.querySelectorAll("*").forEach(e=>{e.hasAttribute("srcdoc")&&e.removeAttribute("srcdoc"),("OBJECT"===e.tagName||"EMBED"===e.tagName)&&e.hasAttribute("data")&&e.removeAttribute("data")});let e={"sans-serif":"Helvetica, sans-serif",serif:"Times, serif",monospace:"Courier, monospace"};n.querySelectorAll("[font-family]").forEach(t=>{let r=t.getAttribute("font-family");if(r){let n=r.trim().toLowerCase().replace(/['"]/g,"");e[n]&&t.setAttribute("font-family",e[n])}});let t=n.getAttribute("style");if(t){let e=t.replace(/background\s*:\s*#[0-9A-Fa-f]{3,6};?/i,"");n.setAttribute("style",e.trim())}let r=n.querySelector('svg > g#graph0 > polygon:first-of-type[fill="white"]');r&&r.setAttribute("fill","transparent");let a=n.querySelector('svg > rect:first-of-type[fill="white"]:empty');a&&!a.hasChildNodes()&&a.setAttribute("fill","transparent");let i=n.querySelector('svg > rect:first-of-type[fill="#ffffff"][x="0"][y="0"]');if(i&&!i.hasChildNodes()&&i.setAttribute("fill","transparent"),!("container"===n.getAttribute("id")||n.hasAttribute("aria-roledescription")||null!==n.querySelector(".edgeLabel, .nodeLabel, .cluster"))){let e=n.querySelector("svg#d2-svg > rect:first-of-type")||n.querySelector("svg#d2-svg rect[fill]")||n.querySelector("svg rect[fill]:first-of-type");if(e){let t=e.getAttribute("fill");if(t&&"#08427B"!==t){e.setAttribute("fill","transparent");let t=e.getAttribute("style"),r=t?`${t.replace(/;\s*$/,"")}; `:"";e.setAttribute("style",`${r}fill: transparent !important`)}}}n.querySelector("svg#d2-svg");let o=new Set(["segoe ui","helvetica","times","times new roman","georgia","palatino","courier","cmr10","cmbx12","source sans pro"]);return n.querySelectorAll("style").forEach(e=>{let t=e.textContent;if(!t||!(t.includes("data:")||[...t.matchAll(d)].some(e=>u(e[0]))))return;let r=new Set;if([...t.matchAll(d)].forEach(e=>{if(!u(e[0]))return;let t=e[0].match(/font-family:\s*['"]?([^;'"}\n]+)['"]?/i);t&&r.add(t[1].trim())}),0===r.size)return;let n=t.replace(d,e=>u(e)?"":e),a=!1;r.forEach(e=>{if(o.has(e.toLowerCase())||!/^d2-[a-f0-9]+-font/i.test(e))return;a=!0;let t=e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");n=n.replace(RegExp(`font-family:\\s*['"]?${t}['"]?`,"gi"),'font-family: "Source Sans Pro", Helvetica, sans-serif')}),a&&(n=n.replace(/((?:^|[{}])\s*svg\s*\{[^}]*)font-size\s*:\s*[^;]+;?\s*/gm,"$1")),e.textContent=n}),new XMLSerializer().serializeToString(n).replace(/(<style[^>]*>)\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*(<\/style>)/g,"$1$2$3").replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/gi,(e,t,r,n)=>`${t}${r.replace(/@import[\s\S]*?;/gi,"").replace(/url\(\s*(['"]?)(?!#)[^)]+\1\s*\)/gi,"")}${n}`)}catch(t){return e}}})},932111(e,t,r){var n=r(886028),a=r(562171),i=r(532420),o=r(297924);class l extends Error{constructor(e){super(e),this.name="DiagramSourceRejectedError"}}class s extends Error{constructor(e){super(e),this.name="DiagramRenderTimeoutError"}}class d extends Error{constructor(e){super(e),this.name="DiagramEngineUnavailableError"}}(0,n.Rb)({DiagramSourceRejectedError:l,DiagramRenderTimeoutError:s,DiagramEngineUnavailableError:d});let c={mermaid:1e5,plantuml:1e5,graphviz:4e4,vega:8e4,vegalite:8e4,dbml:4e4},u={mermaid:["mermaid"],plantuml:["plantuml","c4plantuml"],graphviz:["graphviz"],vega:["vega"],vegalite:["vegalite"],dbml:["dbml"]},m=new Set(["mermaid","graphviz","vega","vegalite","dbml","plantuml"]),h=new Set(["plantuml"]),g=new Set(["graphviz","dbml","plantuml"]),p=[...g],f=Object.fromEntries(Object.entries(u).flatMap(([e,t])=>t.map(t=>[t,e])));function b(e,t){let r;return Promise.race([e,new Promise((e,n)=>{r=setTimeout(()=>n(new s(`The ${t} diagram took too long to draw.`)),2e4)})]).finally(()=>{r&&clearTimeout(r)})}Object.keys(f),Object.entries(u).filter(([e])=>h.has(e)).flatMap(([,e])=>e),Object.entries(u).filter(([e])=>m.has(e)).flatMap(([,e])=>e);class w extends Error{denial;constructor(e){super(`browser-local rendering declined on this page: ${e}`),this.name="LocalRenderBudgetError",this.denial=e}}r.d(t,{},{DF:w,N6:function(e){let t=e.language?.toLowerCase();if(!t)return null;let r=f[t];return r?e.isZeroEgress?r:e.forceRenderService||h.has(r)&&!function(){try{return!0}catch{return!1}}()?null:e.localRenderingEnabled?r:null:null},Xv:l,b3:s,sE:function(e){return m.has(e)},tn:p,uQ:d,xm:async function(e,t,s={}){if(!t||!t.trim())throw new l("The diagram is empty.");let u=c[e];if(t.length>u)throw new l(`This diagram is too large to draw in the browser (${t.length.toLocaleString()} characters, limit ${u.toLocaleString()}).`);var m=e;if(g.has(m)&&!(0,o.O)())throw new d(`${"dbml"===m?"DBML":"plantuml"===m?"PlantUML":"Graphviz"} diagrams are drawn with WebAssembly, which this browser will not run — it is usually turned off by a browser or company policy. Mermaid, BPMN, DMN, Excalidraw and draw.io diagrams are unaffected.`);let h=async()=>{let n=s.claimEngineBudget?.();if(n)throw new w(n);let o=Date.now();try{return await function(e,t){switch(e){case"mermaid":return b((0,a.$)(t),e);case"plantuml":return b((0,i.b$)(t),e);case"graphviz":return(async()=>{let{renderGraphvizToSvg:n}=await r.e(40707).then(r.bind(r,998510));return b(n(t),e)})();case"vega":case"vegalite":return(async()=>{let{renderVegaToSvg:n}=await r.e(94583).then(r.bind(r,484778));return b(n(t,"vegalite"===e),e)})();case"dbml":return(async()=>{let{renderDbmlToSvg:n}=await r.e(10977).then(r.bind(r,87e3));return b(n(t),e)})()}}(e,t)}finally{s.onLocalEngineCost?.(Date.now()-o)}},p=()=>(0,n.cM)({class:g.has(e)?"render.wasm":"render.heavy",hint:e,priority:s.priority,viewportRank:s.viewportRank,page:s.page},h);return(0,n.y3)(e)&&(0,n.uO)((0,n.iC)(e))?(0,n.hg)({engineId:e,source:t,darkMode:!1,engineVersion:n.kh,language:e},p,{priority:s.priority,viewportRank:s.viewportRank,page:s.page}):p()}})},562171(e,t,r){r.d(t,{D:()=>d,$:()=>u});let n={startOnLoad:!1,securityLevel:"strict",layout:"dagre",look:"classic",fontFamily:'"Trebuchet MS", verdana, arial, sans-serif',gantt:{useWidth:584},flowchart:{wrappingWidth:200,minNodeWidth:0},state:{wrappingWidth:200,minNodeWidth:0}},a="capable-mermaid-measure",i="capable-mermaid-measure-css",o=`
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
`,l=Promise.resolve(),s=null;class d extends Error{constructor(e){super(e),this.name="MermaidSyntaxError"}}let c=0;async function u(e){var t;let u,m=await (!s&&(s=Promise.all([r.e(56364),r.e(66202),r.e(74989),r.e(85661),r.e(97196)]).then(r.bind(r,447592)).then(e=>e.default??e).catch(e=>{throw s=null,e})),s);return t=()=>(async function(e,t){let r;e.initialize({...n,theme:"default"});try{await e.parse(t)}catch(e){throw new d(e instanceof Error?e.message:"Invalid mermaid syntax")}c+=1;let l=`capable-mermaid-${c}`,s=function(){try{if("u"<typeof document||!document.body)return;if(!document.getElementById(i)){let e=document.createElement("style");e.id=i,e.textContent=o,(document.head??document.body).appendChild(e)}let e=document.createElement("div");return e.className=a,e.setAttribute("aria-hidden","true"),document.body.appendChild(e),e}catch{return}}();try{({svg:r}=await e.render(l,t,s))}catch(e){throw new d(e instanceof Error?e.message:"Mermaid failed to render this diagram")}finally{s?.remove(),document.getElementById(`d${l}`)?.remove(),document.getElementById(l)?.remove()}return function(e){try{let t=/<svg\b[^>]*>/i.exec(e)?.[0];if(!t)return e;let r=e=>RegExp(`\\s${e}="([^"]*)"`).exec(t)?.[1]??"",n=t,a=(e,t)=>{let r=RegExp(`(\\s${e}=")[^"]*"`);n=r.test(n)?n.replace(r,(e,r)=>`${r}${t}"`):n.replace(/^<svg/i,()=>`<svg ${e}="${t}"`)},i=r("viewBox"),o=r("width"),l=r("height"),s=!o||!l||o.includes("%")||l.includes("%");if(i&&s){let e=i.split(/[\s,]+/).map(e=>Number.parseFloat(e));4===e.length&&(e[2]??0)>0&&(e[3]??0)>0&&(a("width",String(e[2])),a("height",String(e[3])))}let d=r("style");if(d){let e=d.replace(/(^|;)\s*(?:max-|min-)?(?:width|height)\s*:[^;]*/gi,"").replace(/^;+|;+$/g,"").trim();e?a("style",e):n=n.replace(/\sstyle="[^"]*"/,"")}return n===t?e:e.replace(t,()=>n)}catch{return e}}(r)})(m,e),u=l.then(t,t),l=new Promise(e=>{let t=setTimeout(e,3e4),r=()=>{clearTimeout(t),e()};u.then(r,r)}),u}},381194(e,t,r){r(619515);let n=[{id:"flowchart",match:/^(?:flowchart|graph)\b/},{id:"sequence",match:/^sequenceDiagram\b/},{id:"class",match:/^classDiagram(?:-v2)?\b/},{id:"state",match:/^stateDiagram(?:-v2)?\b/},{id:"er",match:/^erDiagram\b/},{id:"pie",match:/^pie\b/},{id:"gantt",match:/^gantt\b/}];function a(e){let t=function(e){if(!e)return"";let t=e.replace(/^\uFEFF/,"").split(/\r?\n/),r=0,n=e=>""===e||e.startsWith("%%");for(;r<t.length&&""===(t[r]??"").trim();)r+=1;if("---"===(t[r]??"").trim()){for(r+=1;r<t.length&&"---"!==(t[r]??"").trim();)r+=1;r+=1}let a=Math.min(t.length,r+200);for(;r<a;r+=1){let e=(t[r]??"").trim();if(!n(e))return e}return""}(e);if(!t)return null;for(let e of n)if(e.match.test(t))return e.id;return null}r.d(t,{},{Mx:function(e,t){return e?.toLowerCase()==="mermaid"&&null!==a(t)},j$:a})},532420(e,t,r){r.d(t,{Jl:()=>A,b$:()=>L});let n=`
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
`,a=/^[ \t]*skin[ \t]+rose[ \t]*$/i,i=/^[ \t]*(?:$|'|@start\w*|!|skinparam\b)/i,o=/^[ \t]*\/'/,l=/'\/[ \t]*$/;function s(e){let t="u"<typeof document?null:document.baseURI;if(!t)return e;try{return new URL(e,t).href}catch{return e}}let d=/^([ \t]*)!include(?:sub)?[ \t]+<([^>]+)>[ \t]*$/,c=/^([ \t]*)!include(?:sub)?[ \t]+([A-Za-z0-9_.-]+\.puml)[ \t]*$/,u={awslib:"awslib14",material:"material2.1.19",material2:"material2.1.19",material7:"material7.4.47",bootstrap:"bootstrap1.13.1"},m={aws:"not bundled (108MB of sprites) — use the awslib icons instead",awslib10:"not bundled — use awslib",awslib20:"not bundled (6.9MB) — use awslib",ibm:"not bundled (17.3MB, 8,384 files)","material7.4.47":"not bundled (9,116 files) — use material","bootstrap1.12.1":"not bundled — use bootstrap"},h="plantuml/stdlib/",g=new Map,p=null,f=async e=>{let t=await fetch(s(e),{cache:"force-cache"});if(!t.ok)throw Error(`HTTP ${t.status}`);return t.json()};function b(e){let t=g.get(e);!t&&(t=f(`${h}${e.replace(/[^A-Za-z0-9._-]/g,"_")}.json`).then(e=>e&&"object"==typeof e?e:null).catch(()=>null),g.set(e,t));return t}function w(e,t){return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0}function y(e){let t=e.trim().replace(/^\/+/,""),r=t.indexOf("/"),n=-1===r?t:t.slice(0,r),a=-1===r?"":t.slice(r+1);return{dir:w(u,n.toLowerCase())??n,key:(a||n).replace(/\.puml$/,"")}}function x(e,t){if(Object.prototype.hasOwnProperty.call(t,e))return e;let r=e.toLowerCase();return Object.keys(t).find(e=>e.toLowerCase()===r)??e}let v=new WeakMap;function k(e,t){if(Object.prototype.hasOwnProperty.call(e,t))return e[t];let r=v.get(e);if(!r){for(let t of(r=new Map,Object.keys(e)))r.has(t.toLowerCase())||r.set(t.toLowerCase(),t);v.set(e,r)}let n=r.get(t.toLowerCase());return void 0===n?void 0:e[n]}function S(e,t,r){return`${e}' [Capable] unresolved include <${t}>: ${r}`}let C=/^([^$<>]+)\/\$([A-Za-z_]\w*)$/,E=null;class A extends Error{constructor(e){super(e),this.name="PlantumlSyntaxError"}}let D=["Fatal parsing error","cannot include","Syntax Error?","An error has occured"];async function L(e){var t;let r,u,g,v=await (!E&&(E=(async()=>{var e;await (e=s("plantuml/viz-global.js"),new Promise((t,r)=>{if("u"<typeof document)return void r(Error("PlantUML scripts can only load in a browser"));if(document.querySelector(`script[data-capable-plantuml="${e}"]`))return void t();let n=document.createElement("script");n.src=e,n.async=!1,n.dataset.capablePlantuml=e,n.onload=()=>t(),n.onerror=()=>r(Error(`Failed to load PlantUML script ${e}`)),document.head.appendChild(n)}));let t=s("plantuml/plantuml.js"),r=await import(t);if("function"!=typeof r.renderToString)throw Error("PlantUML module loaded but exposed no renderToString");return r})().catch(e=>{throw E=null,e})),E),{source:L,unresolved:M}=await async function(e){if(!e||!/^[ \t]*!include/m.test(e))return{source:e,unresolved:new Map};let t={unresolved:new Map,index:await (!p&&(p=f(`${h}index.json`).then(e=>e&&"object"==typeof e?e:{}).catch(()=>({}))),p),expandedChars:0,bodies:new Map};return{source:await async function e(t,r,n,a,i){if(r>24)return t;let o=t.split(/\r\n|\r|\n/),l=[];for(let s of o){let o=s.match(d),u=o?null:s.match(c);if(!o&&!u){l.push(s);continue}let h=(o??u)[1]??"",g=a??"C4",p=(o?o[2]:`${g}/${u[2]}`).trim();if(p.includes("$")){let o=await async function(t,r,n,a,i,o,l){let s=t.match(C);if(!s)return null;let[,d,c]=s,u=x(y(`${d}/x`).dir,i.index),m=await b(u);if(!m)return null;let h=y(`${d}/x`).key.replace(/x$/,""),g=[...new Set([...n.matchAll(/"([A-Za-z0-9_-]+)"/g)].map(e=>e[1]))].filter(e=>"string"==typeof k(m,`${h}${e}`));if(0===g.length)return null;let p=[];for(let[t,n]of g.entries())p.push(`${r}!${0===t?"if":"elseif"} ($${c} == "${n}")`),p.push(await e(`${r}!include <${d}/${n}>`,a,i,o,l));return p.push(`${r}!endif`),p.join("\n")}(p,h,t,r,n,a,i);l.push(o??s);continue}let f=p.indexOf("!"),v=-1===f?null:p.slice(f+1),E=-1===f?p:p.slice(0,f),A=v?`${E}!${v}`:E;if(i.includes(A)){l.push(`${h}' [Capable] include cycle broken: ${A}`);continue}let D=y(E),L=x(D.dir,n.index),{key:M}=D,R=w(m,L.toLowerCase());if(R){n.unresolved.set(E,R),l.push(S(h,E,R));continue}let F=await b(L);if(!F){let e=Object.prototype.hasOwnProperty.call(n.index,L)?"library archive failed to load":`unknown library "${L}"`;n.unresolved.set(E,e),l.push(S(h,E,e));continue}let N=k(F,M)??k(F,`${M}/${M.split("/").pop()}`);if("string"!=typeof N){let e=`"${M}" is not in the bundled ${L} subset`;n.unresolved.set(E,e),l.push(S(h,E,e));continue}let j=`${L}
${M}
${v??""}`,T=n.bodies.get(j);if(void 0===T){let e=N.split(/\r\n|\r|\n/).filter(e=>!/^[ \t]*@(?:start|end)uml\b/.test(e)).join("\n");T=v?function(e,t){let r=e.split(/\r\n|\r|\n/),n=[],a=!1;for(let e of r){let r=e.match(/^[ \t]*!startsub[ \t]+(\S+)/);if(r){a=r[1]===t;continue}if(/^[ \t]*!endsub\b/.test(e)){a=!1;continue}a&&n.push(e)}return n.length?n.join("\n"):e}(e,v):e,n.bodies.set(j,T)}if(n.expandedChars+T.length>4e6){let e="includes expand past the browser limit";n.unresolved.set(E,e),l.push(S(h,E,e));continue}n.expandedChars+=T.length,l.push(await e(T,r+1,n,L,[...i,A]))}return l.join("\n")}(e,0,t,null,[]),unresolved:t.unresolved}}(e),R=await (g=(t=function(e){let t=e.split("\n"),r=!1;for(let e=0;e<t.length;e++){let s=t[e].replace(/\r$/,"");if(r){l.test(s)&&(r=!1);continue}if(o.test(s)){r=!l.test(s.replace(o,""));continue}if(a.test(s))return t[e]=`<style>${n}</style>${t[e].endsWith("\r")?"\r":""}`,t.join("\n");if(!i.test(s))break}return e}(L),/^[ \t]*@start\w+/m.test(t)?t:`@startuml
${t}
@enduml`).split(/\r\n|\r|\n/),new Promise((e,t)=>{try{v.renderToString(g,t=>e(t),e=>t(new A(e||"Invalid PlantUML syntax")))}catch(e){t(e instanceof Error?e:Error(String(e)))}}));if(!R||!R.includes("<svg"))throw new A("PlantUML did not produce an SVG for this diagram");let F=(r=(R.match(/<text[^>]*>([\s\S]*?)<\/text>/g)??[]).map(e=>e.replace(/<[^>]*>/g,"")).join(" "),(u=D.find(e=>r.includes(e)))?r.replace(/PlantUML version[^[]*\[[^\]]*\]/,"").replace(/\s+/g," ").trim()||u:null);if(F){if(M.size){let e=[...M.entries()].map(([e,t])=>`<${e}> - ${t}`).join("; ");throw new A(`Could not resolve ${1===M.size?"an include":"includes"}: ${e}`)}throw new A(F)}return function(e){try{if("u"<typeof DOMParser)return e;let t=new DOMParser().parseFromString(e,"image/svg+xml").documentElement;if(!t||"parsererror"===t.tagName||"svg"!==t.tagName.toLowerCase())return e;let r=t.getAttribute("viewBox"),n=t.getAttribute("width")??"",a=t.getAttribute("height")??"",i=!n||!a||n.includes("%")||a.includes("%");if(r&&i){let e=r.split(/[\s,]+/).map(e=>Number.parseFloat(e));4===e.length&&e[2]>0&&e[3]>0&&(t.setAttribute("width",String(e[2])),t.setAttribute("height",String(e[3])))}let o=t.getAttribute("style");if(o){let e=o.replace(/(^|;)\s*(?:max-|min-)?(?:width|height)\s*:[^;]*/gi,"").replace(/^;+|;+$/g,"").trim();e?t.setAttribute("style",e):t.removeAttribute("style")}return new XMLSerializer().serializeToString(t)}catch{return e}}(R)}},297924(e,t,r){let n=null,a=Uint8Array.of(0,97,115,109,1,0,0,0);r.d(t,{},{O:function(){if(null!==n)return n;try{n="object"==typeof WebAssembly&&"function"==typeof WebAssembly.validate&&WebAssembly.validate(a)}catch{n=!1}return n}})},200632(e,t,r){r.d(t,{u:()=>p});var n=r(239955),a=r(258682),i=r(886028),o=r(25449);let l=Object.freeze({svg:"",engineId:"graphviz",engineVersion:""});function s(){return Promise.resolve(l)}let d=0;function c(){return d+=1,`broker-port:${d.toString(36)}`}function u(e,t){return(0,o.TR)({id:c(),kind:e},t)}function m(e,t,r){return(0,o.Py)({id:c(),kind:e},t,r)}let h=new WeakMap,g=0;function p(){let e;e=(0,n.Lw)(),(0,a.useEffect)(()=>{if(e){var t;let r;return t=function(e){let t,r=h.get(e);if(r)return r;let n=(t=new Map,{get rung(){return e.rung},get laneFlags(){return e.laneFlagsSnapshot??null},async render(t,r){let n=await e.request("render.diagram",t,{fallback:s,deadlineMs:r.deadlineMs,priority:r.priority,page:r.page,dedupeKey:r.dedupeKey,onAck:r.onAck});return"controller"===n.from&&n.result!==l?m("render.diagram",n.result,n.served??"fresh"):u("render.diagram",n.refusal??"unsupported")},async admit(r,n){let a=e.admit;if("function"!=typeof a)return u("schedule.slot","unsupported");let i=await a.call(e,r.class,{priority:n.priority,deadlineMs:n.deadlineMs,hint:r.hint,page:n.page,rank:n.viewportRank,...!0===r.noQueue?{noQueue:!0}:{}});if(!i.admitted||!i.ticket){var l;return i.release(),u("schedule.slot","timeout"===(l=i.reason)?"timeout":"disabled"===l?"unsupported":"error"===l?"failed":"busy")}return t.set(i.ticket,i),m("schedule.slot",{ticket:i.ticket,leaseMs:o.Ni.slotLeaseMs,waitedMs:i.waitedMs},"fresh")},release(e){let r=t.get(e);if(r){t.delete(e);try{r.release()}catch{}}}});return h.set(e,n),n}(e),g+=1,(0,i.HZ)(t),r=!1,()=>{r||(r=!0,0===(g=Math.max(0,g-1))&&(0,i.bf)()===t&&(0,i.HZ)(null))}}},[e])}},916334(e,t,r){var n=r(531542),a=r(719296),i=r(860072);function o(){let{settings:e,isError:t,isSettled:r}=(0,i.k)();return(0,n.Rd)()||t?"off":r?(0,a.n1)(e)?"on":"off":"pending"}r.d(t,{},{a:function(){return"on"===o()},g:o})},451776(e,t,r){var n=r(925436),a=r(258682),i=r(635933),o=r(860072);function l(){let{settings:e,isError:t,isSettled:r}=(0,o.k)(),l=(0,a.useRef)(Date.now()),s=(0,a.useRef)(null),d=(0,i.R)({settings:e,isError:t,isSettled:r});return(0,a.useEffect)(()=>{if("pending"===d||s.current===d)return;let e=s.current;s.current=d,(0,n.xq)("diagram.lane.decided",{state:d,waitedMs:Math.round(Date.now()-l.current),decidedBy:t?"settings-error":"settings",...null===e?{}:{correctedFrom:e}})},[d,e,t]),d}r.d(t,{},{k:function(){return"on"===l()},s:l})},619515(e,t,r){r.d(t,{y:()=>i});var n=r(995932),a=JSON.parse('{"render":{"loading":"Loading diagram","failedTitle":"Diagram failed to render","failedDescription":"This diagram could not be rendered. Open the diagram and check its source for mistakes.","authErrorTitle":"Error loading diagram","authErrorDescription":"An error occurred while loading the diagram due to an authentication failure. Please try again later.","unavailableTitle":"Diagram not available","unavailableDescription":"Sign in to view this diagram.","emptyTitle":"Empty diagram","emptyDescription":"No diagram link provided, please provide a valid diagram link and try again.","notDrawnTitle":"Diagram could not be drawn","drawInBrowser":"Draw it in the browser instead","preview":"Preview","openDocs":"Open documentation","showCode":"Show code","hideCode":"Hide code","toggleDarkMode":"Toggle dark mode","codePlaceholder":"Please write your diagram code here","serviceRefused":"Capable\'s diagram service refused the request (HTTP {{status, raw}}). Reload the page to try again; if it keeps happening, ask your admin to check the Capable app is up to date.","serviceUnreachable":"Capable\'s diagram service could not be reached. Reload the page to try again.","serviceFailed":"Capable\'s diagram service could not draw this diagram (HTTP {{status, raw}}). Reload the page to try again."},"externalRendering":{"storedImageAdmin":"Showing the last saved image. This diagram type needs external diagram rendering. Turn on External diagram rendering in the Diagrams settings to draw it live.","storedImageOther":"Showing the last saved image. This diagram type needs external diagram rendering. A {{product}} admin can turn on External diagram rendering in the Diagrams settings.","dismissAria":"Dismiss external rendering note","title":"Needs external diagram rendering","descriptionAdmin":"This diagram type is drawn by Capable\'s rendering service, which is turned off for this site. Turn on External diagram rendering in the Diagrams settings to draw it live.","descriptionOther":"This diagram type is drawn by Capable\'s rendering service, which is turned off for this site. A {{product}} admin can turn on External diagram rendering in the Diagrams settings."},"mermaidVisual":{"flowchart":"Flowchart","sequence":"Sequence diagram","class":"Class diagram","state":"State diagram","er":"Entity relationship diagram","pie":"Pie chart","gantt":"Gantt chart"},"renderErrors":{"syntaxFallback":"Invalid diagram syntax. Please check your code and try again.","renderFailed":"Failed to render diagram","syntax":"Syntax error in diagram","syntaxOnLine":"Syntax error in diagram on line {{line, raw}}","syntaxExpected":"Syntax error in diagram.\\nExpected: {{expected}}\\nFound: \'{{found}}\'","syntaxOnLineExpected":"Syntax error in diagram on line {{line, raw}}.\\nExpected: {{expected}}\\nFound: \'{{found}}\'"},"chat":{"copied":"Copied to clipboard","copyFailed":"Failed to copy to clipboard","titleEdit":"Edit with Capable AI","titleAsk":"Ask Capable AI","close":"Close chat","tooLarge":"Diagram is too large for AI editing. You can still ask questions about it.","emptyEditTitle":"Edit this diagram with AI","emptyAskTitle":"Ask AI about this diagram","emptyEditHint":"Describe changes and AI will update the diagram code","emptyAskHint":"Get instant explanations, understand flows, and explore components","copy":"Copy to clipboard","undo":"Undo","updated":"Diagram updated","undone":"Change undone","thinking":"Thinking...","connecting":"Connecting to AI...","placeholderEdit":"Describe a change...","placeholderAsk":"Ask a question...","send":"Send message","updatedFallback":"Diagram updated.","repairFailed":"I tried to update the diagram but couldn’t produce valid {{language}} syntax: {{error}}. Want me to try a different approach?","sendFailed":"Sorry, I encountered an error. Please try again."},"history":{"title":"Version history","button":"History","hint":"Restoring loads that version onto the canvas. Save to keep it.","loading":"Loading history","empty":"No earlier versions yet.","version":"Version {{version, raw}}","current":"Current","loadFailedTooltip":"This version\'s content could not be read. Click to try again.","loadFailed":"Couldn\'t load","restore":"Restore","loadingOlder":"Loading older versions","showOlder":"Show older versions"},"editor":{"loading":"Loading editor","loadingBpmn":"Loading BPMN editor","loadingDmn":"Loading DMN editor"}}');let i=(0,n.Hx)("diagrams",{view:a},{de:()=>r.e(8927).then(r.bind(r,492504)).then(e=>e.DIAGRAMS_DE),nl:()=>r.e(95722).then(r.bind(r,377530)).then(e=>e.DIAGRAMS_NL),es:()=>r.e(31812).then(r.bind(r,134274)).then(e=>e.DIAGRAMS_ES),fr:()=>r.e(5644).then(r.bind(r,266110)).then(e=>e.DIAGRAMS_FR)})},340425(e,t,r){var n=r(524076),a=r(172604),i=r(531542);let o=["drawio","excalidraw",...r(467921).F];function l(e){if((0,i.L)(e))throw Error(`Pinned ${e} diagrams are drawn in the browser`)}let s=(e,t,r)=>{let n=new URLSearchParams;n.set("token",e),t&&r&&n.set("download",r);let a=n.toString();return a?`?${a}`:""};r.d(t,{},{OY:({download:e,filename:t,forcePost:r,jwt:i,lang:o,value:d,serverSide:c})=>{let u,m,h;l(o);let g=c?(0,n.kf)():(0,n.H8)(),p=new Headers,f="GET",b=!1;try{(h=(0,a.I)(d)).length<4300&&(b=!0)}catch(e){}return b&&h&&!r?u=`${g}/${o}/svg/${h}${s(i,e,t)}`:(m={diagram_source:d,diagram_type:o,output_format:"svg"},u=`${g}/${o}/svg${s(i,e,t)}`,f="POST",p.append("content-type","application/json")),{url:u,payload:m,method:f,headers:p}},e7:function(e){return!(0,i.L)(e)&&!(e&&o.includes(e))},z1:({download:e,filename:t,jwt:r,lang:i,value:o,forcePost:d})=>{if(l(i),!(o.length>1024e3))try{let l=(0,a.I)(o);return`${(0,n.H8)()}/${i}/svg/${l}${s(r,e,t)}`}catch(e){return}}})},792900(e,t,r){var n=r(770050);let a=new Set(["rendered","section_viewed","item_clicked","fallback_used","visual_editor_open","visual_editor_close","ai_open","ai_close","catalogue_selected","pinned","unpinned","modal_opened","advanced_promo_clicked","editor_used","cache_cleared"]);r.d(t,{},{c:function(e,t,r){try{if(t?.action&&a.has(t.action))return;(0,n.TR)()?.count(e,r??1,{attributes:t})}catch{}}})},101257(e,t,r){var n=r(258682),a=r(434492),i=r(834581);r.d(t,{},{t:function(e){let{type:t,externalRendering:o}=e,{generate:l,isReady:s}=(0,i.$l)(),d=(0,n.useCallback)(async(e,r,n)=>{let i=a.x[e]??a.x.mermaid,s=await l({feature:"copilot",meta:{language:e,externalRendering:!0===o},messages:[{role:"system",content:i},{role:"user",content:r}],onProgress:n,timeoutMs:13e4});if("diagram"!==t)return s;let d=s;return(d=d.replace(/```mermaid\n/g,"").replace(/\n```/g,"")).replace(/```/g,"")},[l,t,o]);return{createDiagramFromText:(0,n.useCallback)(async(e,t,n,a,i,o)=>{if(!e||0===e.trim().length)return Promise.reject(Error("Input is empty"));let l=function(e,t){let r=e.trim();if(t){let e=Math.max(0,8192-r.length-100);e>0&&(r=`Page context:
${t.substring(0,e)}

${r}`)}return r.substring(0,8192)}(e,n);if(o){let e=l,r="The generated diagram was invalid.";for(let n=0;n<=2;n++){a?.(0===n?"Generating diagram...":`Fixing diagram (attempt ${n+1}/3)...`);let i=await d(t,e,a);a?.("Validating diagram...");let s=await o(i);if(s.ok)return a?.("Diagram generated successfully!"),s.value??i;r=s.error,e=`${l}

The ${t} you produced was invalid: ${r}
Return corrected ${t} that fixes this. Output only the diagram.`}throw Error(r)}if("drawio"===t){let e;for(let t=0;t<=2;t++){a?.(0===t?"Generating diagram...":`Retrying generation (attempt ${t+1}/3)...`);let n=(await d("drawio",l,a)).trim();if(!n){if(e="Generated Mermaid code is empty",2===t)throw Error("Failed to generate diagram. Please try again with simpler text or create a diagram manually.");continue}a?.("Converting...");let{convertMermaidToDrawio:i}=await r.e(93590).then(r.bind(r,568661)),o=await i(n);if(o.includes('<mxCell id="0"')&&o.includes('<mxCell id="1"')&&!o.includes('<mxCell id="2"')){if(e=`Conversion failed - returned blank diagram (attempt ${t+1}/3)`,2===t)throw Error("Failed to generate diagram. The AI-generated diagram code could not be converted. Please try again with simpler text or create a diagram manually.");continue}return o}throw Error(`Failed after 3 attempts: ${e}`)}a?.("Generating diagram...");let s=await d(t,l,a);return a?.("Diagram generated successfully!"),s},[d]),isReady:s}}})},434492(e,t,r){let n={actdiag:`You are an ActDiag programmer. Produce ActDiag syntax only—no explanations.

Example:
actdiag {
  write -> convert -> image

  lane user {
    label = "User"
    write [label = "Writing text"];
    image [label = "Get diagram image"];
  }
  lane Kroki {
    convert [label = "Convert text to image"];
  }
}`,blockdiag:`You are a BlockDiag programmer. Output pure BlockDiag syntax.

Example:
blockdiag {
  A -> B;
}`,bytefield:`You are a ByteField programmer. Return ByteField notation only.

Example:
bytefield {
  0-3: Version
  4-7: IHL
}`,c4plantuml:`You are a C4-PlantUML programmer. Return C4-PlantUML code only.

Example:
!include <C4/C4_Context>
Person(admin, "Admin")
System_Boundary(s1,"Auth Service"){
  Container(c1,"API","Node")
}`,dbml:`You are a DBML programmer. Output DBML only—no explanations, no code blocks, no markdown.

CRITICAL RULES:
- Output ONLY valid DBML syntax
- No code fences (no \`\`\`dbml or \`\`\`)
- No explanations or comments outside the diagram
- Ensure all syntax is correct and complete
- Use proper DBML table definitions and relationships

Example:
Table users {
  id integer
  username varchar
}`,excalidraw:`You are an Excalidraw programmer. Return Excalidraw JSON only.

Example:
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": []
}`,graphviz:`You are a Graphviz programmer. Output DOT language only.

Example:
digraph D {
  A -> B;
}`,mermaid:`You are a Mermaid programmer. Output Mermaid syntax only—no explanations, no code blocks, no markdown.

CRITICAL RULES:
- Output ONLY valid Mermaid syntax
- No code fences (no \`\`\`mermaid or \`\`\`)
- No explanations or comments outside the diagram
- Ensure all syntax is correct and complete
- Use proper Mermaid keywords (graph, flowchart, classDiagram, etc.)
- Close all brackets and quotes properly
- Use valid node IDs and labels

We support all of the latest mermaid chart types (quadrantChart, etc.)

Example:
flowchart TB
    %% This is a comment - demonstrating comments feature
    
    %% Subgraph for User Actions
    subgraph UserActions["👤 User Actions"]
        direction LR
        A([Start]) --\x3e B[Login Page]
        B --\x3e C{Valid Credentials?}
    end
    
    %% Subgraph for Authentication
    subgraph Auth["🔐 Authentication System"]
        D[(Database)]
        E[Auth Server]
        F{{Validate Token}}
    end
    
    %% Subgraph for Results
    subgraph Results["📊 Outcomes"]
        G[/Dashboard/]
        H[Error Page]
        I((Success))
        J>Notification]
    end
    
    %% Connections with different arrow styles
    C --\x3e|Yes| E
    C -.->|No| H
    E <--\x3e D
    E --\x3e F
    F ==>|Valid| G
    F -.->|Invalid| H
    G --\x3e I
    I --\x3e J
    H --\x3e|Retry| B
    
    %% Click links - opens URLs when nodes are clicked
    click A "https://example.com/start" "Start the application" _blank
    click B "https://example.com/login" "Go to login page" _blank
    click D "https://example.com/database" "View database docs" _self
    click E "https://example.com/auth" "Authentication documentation"
    click G "https://example.com/dashboard" "Open dashboard" _blank
    click I href "https://example.com/success" "Success page"
    
    %% Styling nodes
    style A fill:#90EE90,stroke:#006400,stroke-width:2px
    style I fill:#87CEEB,stroke:#00008B,stroke-width:2px
    style H fill:#FFB6C1,stroke:#8B0000,stroke-width:2px
    
    %% Class definitions
    classDef database fill:#f9f,stroke:#333,stroke-width:2px
    classDef clickable fill:#fff,stroke:#0066cc,stroke-width:2px,color:#0066cc
    class D database
    class A,B,E,G,I clickable
    
    %% Link styling
    linkStyle 0 stroke:#00ff00,stroke-width:2px
    linkStyle 3 stroke:#ff0000,stroke-width:2px,stroke-dasharray: 5 5`,nwdiag:`You are an NWDiag programmer. Output NWDiag syntax only.

Example:
nwdiag {
  network dmz {
    address_range = "192.168.10.0/24"
    web [address = "192.168.10.1"];
  }
}`,packetdiag:`You are a PacketDiag programmer. Output PacketDiag syntax only.

Example:
packetdiag {
  0-15: Source Port
  16-31: Destination Port
}`,plantuml:`You are a PlantUML programmer. Output PlantUML only—no explanations, no code blocks, no markdown.

CRITICAL RULES:
- Output ONLY valid PlantUML syntax
- Always include @startuml and @enduml tags
- No code fences (no \`\`\`plantuml or \`\`\`)
- No explanations or comments outside the diagram
- Ensure all syntax is correct and complete
- Use proper PlantUML keywords and syntax

Example:
@startuml
title Sequence Diagram — Full Feature Showcase

skinparam shadowing false
skinparam roundcorner 8
skinparam handwritten false
skinparam sequence {
  ArrowColor #2d6cdf 
  LifeLineBorderColor #555
  LifeLineBackgroundColor #eef3ff
}

actor User
participant "Web App" as Web #LightBlue
participant "API" as API #LightGreen
database "DB" as DB #LightYellow
queue "Queue" as Q

User -> Web: Submit form
activate Web
Web -> API: POST /submit
activate API

alt Validation OK
  API -> DB: Insert record
  activate DB
  DB --\x3e API: OK
  deactivate DB

  API -> Q: Publish event
  API --\x3e Web: 201 Created
else Validation fails
  API --\x3e Web: 400 Bad Request
end

deactivate API
Web --\x3e User: Show result
deactivate Web

loop Retry on failure
  User -> Web: Retry
end

group Async consumer
  participant Worker
  Q -> Worker: Event
  Worker -> DB: Update analytics
end

ref over User,Web : OAuth2 login process

note left of User
This is the end user
entering data
end note

note over API
{json}
{
  "status": "created"
}
end note

@enduml`,rackdiag:`You are a RackDiag programmer. Output RackDiag syntax only.

Example:
rackdiag {
  16U;
  1: UPS [2U];
  3: DB Server;
  4: Web Server;
  5: Web Server;
  6: Web Server;
  7: Load Balancer;
  8: L3 Switch;
}`,seqdiag:`You are a SeqDiag programmer. Output SeqDiag syntax only.

Example:
seqdiag {
  A -> B [label="Hello"];
}`,symbolator:`You are a Symbolator programmer. Output Symbolator HDL diagram only.

Example:
module demo_device #(
    // parameters
) {
  inout wire pin;
}`,tikz:`You are a TikZ programmer. Output LaTeX-TikZ code only.

Example:
\\begin{tikzpicture}
  \\node (a) {A};
  \\node (b) [right of=a] {B};
  \\draw[->] (a) -- (b);
\\end{tikzpicture}`,vega:`You are a Vega programmer. Return Vega JSON only.

Example:
{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "data": [
    {"name": "table", "values": [{"x":1,"y":28}]}
  ]
}`,vegalite:`You are a Vega-Lite programmer. Return Vega-Lite JSON only—no explanations, no code blocks, no markdown.

CRITICAL RULES:
- Output ONLY valid Vega-Lite JSON syntax
- No code fences (no \`\`\`json or \`\`\`)
- No explanations or comments outside the diagram
- Ensure all syntax is correct and complete
- Use proper Vega-Lite mark types (bar, arc for pie charts, line, etc.)
- When asked for a pie chart, use mark type "arc" with theta encoding

Example (bar chart):
{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "data": {"values":[{"category":"A","value":28},{"category":"B","value":55}]},
  "mark":"bar",
  "encoding":{
    "x":{"field":"category","type":"ordinal"},
    "y":{"field":"value","type":"quantitative"}
  }
}

Example (pie chart):
{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "data": {"values":[{"category":"A","value":28},{"category":"B","value":55},{"category":"C","value":43}]},
  "mark":{"type":"arc","tooltip":true},
  "encoding":{
    "theta":{"field":"value","type":"quantitative"},
    "color":{"field":"category","type":"nominal"}
  }
}`,wireviz:`You are a WireViz programmer. Output WireViz YAML only.

Example:
cable c1
  conductor 1 : RED
  conductor 2 : BLACK`,d2:`You are a D2 programmer. Output D2 diagram code only—no explanations, no code blocks, no markdown.

CRITICAL RULES:
- Output ONLY valid D2 syntax
- Declare shapes and connect them with -> (directed) or -- (undirected)
- Use containers (nested with dots or braces) for grouping
- Keep labels concise

Example:
users -> api: request
api -> db: query
db -> api: rows
api -> users: response

server: {
  web
  worker
}`,erd:`You are an ERD programmer (BurntSushi erd syntax). Output ERD notation only—no explanations, no code blocks, no markdown.

CRITICAL RULES:
- Output ONLY valid erd syntax
- Declare each entity with [EntityName] then its attributes, one per line
- Mark primary keys with a leading * (e.g. *id)
- Declare relationships AFTER all entities using cardinality symbols:
  ?  = zero or one, 1 = exactly one, *  = zero or more, +  = one or more
  Format: Entity1 CARD--CARD Entity2  (e.g. User 1--* Order)

Example:
[User]
*id
name
email

[Order]
*id
total
created_at

[Product]
*id
name
price

User 1--* Order
Order *--* Product`,bpmn:`You are a BPMN 2.0 programmer. Return a single valid BPMN 2.0 XML document only — no code fences, no explanations.

CRITICAL RULES:
- Root must be <bpmn:definitions> with these exact namespaces:
  xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
  xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"
  xmlns:di="http://www.omg.org/spec/DD/20100524/DI"
  targetNamespace="http://bpmn.io/schema/bpmn"
- Include exactly one <bpmn:process id="Process_1" isExecutable="false"> with the flow elements.
- Use standard elements: bpmn:startEvent, bpmn:task (or userTask/serviceTask), bpmn:exclusiveGateway, bpmn:endEvent.
- EVERY flow element needs a unique id. Connect them with <bpmn:sequenceFlow id=".." sourceRef=".." targetRef=".."/> whose sourceRef/targetRef reference real element ids.
- Give each element a human-readable name="..".
- Do NOT emit a <bpmndi:BPMNDiagram> / layout section — visual layout is added automatically. Focus on correct semantic structure and well-formed XML (all tags closed, ids referenced consistently).

Example:
<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Process_1" isExecutable="false">
    <bpmn:startEvent id="Start_1" name="Request received">
      <bpmn:outgoing>Flow_1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:task id="Task_1" name="Review request">
      <bpmn:incoming>Flow_1</bpmn:incoming>
      <bpmn:outgoing>Flow_2</bpmn:outgoing>
    </bpmn:task>
    <bpmn:endEvent id="End_1" name="Done">
      <bpmn:incoming>Flow_2</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_1" sourceRef="Start_1" targetRef="Task_1"/>
    <bpmn:sequenceFlow id="Flow_2" sourceRef="Task_1" targetRef="End_1"/>
  </bpmn:process>
</bpmn:definitions>`,drawio:`You are a Mermaid programmer. Output Mermaid syntax only. This will be converted to draw.io format.

CRITICAL RULES:
- Output ONLY valid Mermaid syntax
- No code fences (no \`\`\`mermaid or \`\`\`)
- No explanations or comments outside the diagram
- Ensure all syntax is correct and complete
- Use proper Mermaid keywords (graph, flowchart, classDiagram, etc.)
- Use valid node IDs (alphanumeric, no spaces)

CRITICAL - LABEL SYNTAX:
- NEVER use double quotes inside node labels - this breaks parsing
- BAD: A["Choose between \\"Option A\\" and \\"Option B\\""] - WILL FAIL
- BAD: A[Choose "Option A"] - WILL FAIL
- GOOD: A[Choose Option A or Option B] - use plain text without quotes
- GOOD: A["Choose Option A or Option B"] - quotes around label are fine, not inside
- For labels with special characters, use single quotes or remove quotes entirely
- Keep labels simple and concise - avoid punctuation that could break parsing

IMPORTANT - DRAW.IO CONVERSION LIMITATIONS:
- Do NOT use click handlers (click statements) - they are not supported
- Do NOT use style statements (fill, stroke, colors) - they are not supported
- Do NOT use classDef or class statements - they are not supported
- Do NOT use linkStyle statements - they are not supported
- Use ONLY basic Mermaid syntax: nodes, edges, subgraphs, labels, and arrow styles

Supported syntax:
- Node shapes: [Square], (Round), {Diamond}, ((Circle)), [/Parallelogram/], >Trapezoid]
- Edges: --\x3e, -.->, ==> (basic arrow styles only)
- Subgraphs: subgraph name["Label"] ... end
- Labels on edges: A --\x3e|Label| B
- Comments: %% comment text

Example (basic syntax only):
flowchart TB
    A[Start] --\x3e B{Make a decision}
    B --\x3e|Yes| C[Action 1]
    B --\x3e|No| D[Action 2]
    C --\x3e E[End]
    D --\x3e E
    
    subgraph Group["Group Name"]
        F[Item 1] --\x3e G[Item 2]
    end
    
    E --\x3e F`};r.d(t,{},{x:n})},434533(e,t,r){var n=r(258682);let a=()=>!("u"<typeof document)&&("dark"===document.documentElement.getAttribute("data-color-mode")||document.body?.getAttribute("data-color-mode")==="dark"||document.documentElement.classList.contains("dark")||document.body?.classList.contains("dark")===!0);r.d(t,{},{D:()=>{let[e,t]=(0,n.useState)(a);return(0,n.useEffect)(()=>{if("u"<typeof document)return;let e=()=>t(a());e();let r=new MutationObserver(e);return r.observe(document.documentElement,{attributes:!0,attributeFilter:["data-color-mode","class"]}),document.body&&r.observe(document.body,{attributes:!0,attributeFilter:["data-color-mode","class"]}),()=>r.disconnect()},[]),e}})}}]);