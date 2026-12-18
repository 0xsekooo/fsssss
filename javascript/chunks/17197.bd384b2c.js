"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="f7d2b26f-86cc-43be-8f37-6bfef56a545a",e._sentryDebugIdIdentifier="sentry-dbid-f7d2b26f-86cc-43be-8f37-6bfef56a545a")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[17197],{4092(e,t,r){r.d(t,{ConfDiagramRender:()=>eu,a7:()=>eo});var n=r(26706),a=r(67921),i=r(31542),l=r(40425),o=r(25436),s=r(84766),c=r(34220),d=r(75859),u=r(92900),m=r(34533),h=r(95109),g=r(87451),f=r(33494),p=r(53347),b=r(13040),w=r(88169),y=r(15524),x=r(70708),v=r(21741),k=r(15908),S=r(68050),C=r(42049),j=r(75516),A=r(58682),$=r(50010),E=r(56622),M=r(45791),F=r(32607);let L={id:"confluence",useSettingsQuery:r(77221).N,useAiEnabled:E.H,useHostFetch:function(){return(0,$.Tp)().fetch},useIsSiteAdmin:M.y};function z(){return(0,F.Sl)()??L}var N=r(632),R=r(16334),T=r(51776),D=r(1257),B=r(89325),P=r(36224),I=r(76315),H=r(88585),O=r(5009),q=r(28952),W=r(29134),U=r(29575),G=r(50429);function _(e){return e.slice(-10).map(e=>{let t=e.content.length>1500?e.content.substring(0,1500)+"… (truncated)":e.content;return"assistant"===e.role&&e.undone&&(t+=" (Note: the user undid this change, so it is NOT in the current diagram.)"),{role:e.role,content:t}})}let Z=({onClose:e,onSendMessage:t,diagramCode:r,language:a,wsReady:i=!0,canEdit:l=!1,diagramTooLarge:o=!1,onDiagramEdit:c})=>{let{openUrl:d}=(0,s.wC)(),{createDiagramFromText:u}=(0,D.t)({type:"diagram",externalRendering:(0,R.a)()}),[m,h]=(0,A.useState)([]),[f,p]=(0,A.useState)(""),[w,S]=(0,A.useState)(!1),C=(0,A.useRef)(null),j=(0,A.useRef)(null),$=(0,A.useRef)(null),E=(0,A.useRef)([]);E.current=m,(0,A.useEffect)(()=>{if(C.current){let e=C.current.querySelector("[data-radix-scroll-area-viewport]");e&&(e.scrollTop=e.scrollHeight)}},[m]),(0,A.useEffect)(()=>{j.current&&j.current.focus()},[]),(0,A.useEffect)(()=>{h([])},[a]);let M=(0,A.useCallback)(async e=>{if(l&&c&&!o){let t=function(e){let t=e.match(/```(?:\w+)?[ \t]*\n([\s\S]*?)```/);if(!t)return null;let r=t[1].trim();if(!r)return null;let n=e.indexOf(t[0])+t[0].length;return{code:r,explanation:e.substring(n).trim()}}(e);if(t)try{let e=await u("Return this "+a+" diagram, corrected so it renders without errors:\n\n"+t.code,a);return $.current=r,c(e),(0,B.M)("ai_diagram_chat_edited",{language:a}),{role:"assistant",content:t.explanation||"Diagram updated.",appliedCode:e}}catch(e){return{role:"assistant",content:"I tried to update the diagram but couldn’t produce valid "+a+" syntax: "+(e instanceof Error?e.message:String(e))+". Want me to try a different approach?"}}}return{role:"assistant",content:e}},[l,c,o,r,u,a]),F=(0,A.useCallback)(async()=>{if(!f.trim()||w||!i)return;let e=f.trim(),r=_(E.current);p(""),S(!0),h(t=>[...t,{role:"user",content:e}]);try{let n=await t(e,r),a=await M(n);h(e=>[...e,a])}catch(e){h(e=>[...e,{role:"assistant",content:"Sorry, I encountered an error. Please try again."}])}finally{S(!1)}},[f,w,i,t,M]),L=(0,A.useCallback)(e=>{"Enter"!==e.key||e.shiftKey||(e.preventDefault(),F())},[F]),z=(0,A.useCallback)(async e=>{if(!i)return;let r=_(E.current);p(""),S(!0),h(t=>[...t,{role:"user",content:e.label}]);try{let n=await t(e.prompt,r),a=await M(n);h(e=>[...e,a])}catch(e){h(e=>[...e,{role:"assistant",content:"Sorry, I encountered an error. Please try again."}])}finally{S(!1)}},[i,t,M]),N=(0,A.useCallback)(e=>{c&&$.current&&(c($.current),$.current=null,h(t=>t.map((t,r)=>r===e?{...t,undone:!0}:t)))},[c]),T=(0,A.useMemo)(()=>(function({canEdit:e,language:t}){return e?[{label:"Tidy the layout",hint:"Reflow for readability, same content",prompt:`Improve the layout and readability of this ${t} diagram without changing what it says. Choose the flow direction that suits the shape of the graph, reduce crossing and overlapping connections, put related nodes next to each other (use subgraphs or grouping if the syntax supports it), and wrap or shorten labels that are far longer than the rest. Do not add, remove, rename or reconnect any nodes or edges, and do not change colours.`},{label:"Label the gaps",hint:"Name unlabelled edges, branches and generic nodes",prompt:`Fill in the missing text in this ${t} diagram. Label every unlabelled connection, name every branch out of a decision (for example yes/no, success/failure) so no outcome is ambiguous, and replace placeholder names such as "Node 1", "Process" or "Step 2" with a specific name inferred from the surrounding context. Keep the existing structure exactly: no new or removed nodes or edges, no layout or colour changes.`},{label:"Add colour and styling",hint:"Consistent theme using native styling syntax",prompt:`Apply consistent colour and styling to this ${t} diagram using its native styling syntax. Give each kind of node its own fill and border colour, keep text contrast readable on both light and dark backgrounds, and visually distinguish the entry and exit (or otherwise most important) nodes. Use a small palette of at most four colours. Do not change any node, label, edge or the layout direction.`}]:[{label:"Walk me through it",hint:"Step by step, start to finish",prompt:"Walk me through this diagram step by step, following the flow from its entry point to each end point. Use a numbered list with one short line per step, and note where the path branches."},{label:"What's missing or unclear?",hint:"Dead ends, gaps, uncovered branches",prompt:"Review this diagram critically and list what is missing, ambiguous or inconsistent: unlabelled connections, dead ends with no exit, decisions where not every outcome is covered, unreachable nodes, and duplicated or contradictory steps. Bullet points, most important first. If you find nothing wrong, say so plainly instead of inventing issues."},{label:"Summarise in 3 bullets",hint:"Purpose, main parts, outcome",prompt:"Summarise this diagram in exactly three bullet points: what it is for, its main components or stages, and what it ends in. One sentence per bullet, no preamble."}]})({canEdit:l&&!o,language:a}),[l,o,a]),Z=(0,A.useCallback)(e=>{navigator.clipboard.writeText(e).then(()=>{G.toast.success("Copied to clipboard")}).catch(e=>{G.toast.error("Failed to copy to clipboard")})},[]);return(0,n.jsxs)("div",{className:"h-full flex flex-col bg-background border-l",children:[(0,n.jsxs)("div",{className:"flex items-center justify-between px-4 py-3 border-b flex-shrink-0 select-none",children:[(0,n.jsx)("div",{className:"flex items-center gap-2",children:(0,n.jsx)("h3",{className:"font-semibold text-base",children:l&&!o?"Edit with Capable AI":"Ask Capable AI"})}),(0,n.jsx)(y.S,{content:"Close chat",children:(0,n.jsx)(b.$,{variant:"ghost",size:"xs",className:"h-7 w-7 p-0",onClick:e,children:(0,n.jsx)(x.I,{icon:U.GR,size:"sm"})})})]}),l&&o&&(0,n.jsx)("div",{className:"px-4 py-2 bg-amber-50 dark:bg-amber-900/20 border-b text-xs text-amber-700 dark:text-amber-300",children:"Diagram is too large for AI editing. You can still ask questions about it."}),0===m.length?(0,n.jsx)("div",{className:"flex-1 flex items-center justify-center px-4",children:(0,n.jsxs)("div",{className:"text-center max-w-sm mx-auto px-2 select-none",children:[(0,n.jsx)("h3",{className:"text-base md:text-lg font-semibold mb-2",children:l&&!o?"Edit this diagram with AI":"Ask AI about this diagram"}),(0,n.jsx)("p",{className:"text-xs md:text-sm text-muted-foreground mb-4",children:l&&!o?"Describe changes and AI will update the diagram code":"Get instant explanations, understand flows, and explore components"}),(0,n.jsx)("div",{className:"space-y-2",children:T.map(e=>(0,n.jsx)(b.$,{variant:"outline",className:"w-full text-left justify-start text-xs md:text-sm h-auto py-2 md:py-3 px-3 md:px-4 hover:bg-primary/5 hover:border-primary/20 transition-colors",onClick:()=>z(e),disabled:w||!i,children:(0,n.jsxs)("span",{className:"flex flex-col items-start gap-0.5",children:[(0,n.jsx)("span",{className:"font-medium",children:e.label}),(0,n.jsx)("span",{className:"text-[11px] font-normal text-muted-foreground line-clamp-2",children:e.hint})]})},e.label))})]})}):(0,n.jsx)(v.F,{className:"flex-1 px-4",ref:C,children:(0,n.jsxs)("div",{className:"space-y-3 py-4",children:[m.map((e,t)=>(0,n.jsx)("div",{className:(0,g.cn)("flex","assistant"===e.role?"justify-start":"justify-end"),children:(0,n.jsxs)("div",{className:(0,g.cn)("max-w-[85%] rounded-lg px-3 py-2 shadow-sm relative group","user"===e.role?"bg-primary text-white":"bg-muted/50 border border-border"),children:[(0,n.jsx)("div",{className:(0,g.cn)("text-sm prose prose-sm max-w-none","user"===e.role?"prose-invert [&_*]:text-white [&_code]:text-white [&_a]:text-white":"dark:prose-invert"),children:(0,n.jsx)(H.T,{text:e.content,openUrl:d})}),"assistant"===e.role&&!e.appliedCode&&(0,n.jsx)("div",{className:"absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity",children:(0,n.jsx)(y.S,{content:"Copy to clipboard",children:(0,n.jsx)(b.$,{variant:"ghost",size:"xs",className:"h-6 w-6 p-0 hover:bg-background",onClick:()=>Z(e.content),children:(0,n.jsx)(x.I,{icon:O.jP,size:"xs"})})})}),"assistant"===e.role&&e.appliedCode&&!e.undone&&(0,n.jsxs)("div",{className:"mt-2 flex items-center gap-2",children:[(0,n.jsxs)(b.$,{variant:"outline",size:"xs",className:"gap-1 text-xs",onClick:()=>N(t),children:[(0,n.jsx)(x.I,{icon:W.ub,size:"xs"}),"Undo"]}),(0,n.jsx)("span",{className:"text-xs text-muted-foreground",children:"Diagram updated"})]}),"assistant"===e.role&&e.appliedCode&&e.undone&&(0,n.jsx)("div",{className:"mt-2",children:(0,n.jsx)("span",{className:"text-xs text-muted-foreground italic",children:"Change undone"})})]})},t)),w&&(0,n.jsx)("div",{className:"flex justify-start",children:(0,n.jsx)("div",{className:"max-w-[85%] rounded-lg px-3 py-2 bg-muted/50 border border-border shadow-sm",children:(0,n.jsxs)("div",{className:"flex items-center gap-2",children:[(0,n.jsx)(k.y,{size:"xs",inline:!0}),(0,n.jsx)("span",{className:"text-sm text-muted-foreground",children:"Thinking..."})]})})})]})}),(0,n.jsx)("div",{className:"border-t px-4 py-3 flex-shrink-0",children:i?(0,n.jsxs)("div",{className:"flex gap-2",children:[(0,n.jsx)(P.p,{ref:j,value:f,onChange:e=>p(e.target.value),onKeyPress:L,placeholder:l&&!o?"Describe a change...":"Ask a question...",disabled:w,className:"flex-1 text-sm"}),(0,n.jsx)(I.Y,{targetRef:j,disabled:w,className:"h-8 w-8 self-center"}),(0,n.jsx)(y.S,{content:"Send message",children:(0,n.jsx)(b.$,{onClick:F,disabled:!f.trim()||w,size:"sm",className:"px-3",children:(0,n.jsx)(x.I,{icon:q.is,size:"sm"})})})]}):(0,n.jsxs)("div",{className:"flex items-center justify-center gap-2 py-2",children:[(0,n.jsx)(k.y,{size:"xs",inline:!0}),(0,n.jsx)("span",{className:"text-sm text-muted-foreground",children:"Connecting to AI..."})]})})]})};var V=r(50556),K=r(4219),X=r(95755);function J({hasStoredImage:e}){let t=z(),{isSiteAdmin:r}=t.useIsSiteAdmin(),[a,i]=(0,A.useState)(!1),l="jira"===t.id?"Jira":"Confluence",o=r?"Turn on Enhanced diagram rendering in the Diagrams settings to draw it live.":`A ${l} admin can turn on Enhanced diagram rendering in the Diagrams settings.`;return e?a?null:(0,n.jsxs)("div",{className:"absolute inset-x-0 top-0 z-20 flex items-start gap-2 px-2 py-1 text-xs text-muted-foreground bg-background/85 backdrop-blur-[2px]","data-testid":"external-rendering-note",children:[(0,n.jsxs)("p",{className:"min-w-0 flex-1",children:["Showing the last saved image. This diagram type needs enhanced diagram rendering. ",o]}),(0,n.jsx)(b.$,{type:"button",variant:"ghost",size:"xs",className:"h-6 w-6 shrink-0 p-0","aria-label":"Dismiss enhanced rendering note",onClick:()=>i(!0),children:(0,n.jsx)(x.I,{icon:X.faXmark,size:"sm"})})]}):(0,n.jsx)(p.N3,{title:"Needs enhanced diagram rendering",description:`This diagram type is drawn by Capable's rendering service, which is turned off for this site. ${o}`,art:"locked",size:"md"})}var Y=r(32111),Q=r(81194);let ee=(0,A.lazy)(()=>Promise.all([r.e(32621),r.e(37874),r.e(49742),r.e(46762),r.e(99669),r.e(91192),r.e(29260),r.e(86405),r.e(55097),r.e(91772),r.e(96127),r.e(83849)]).then(r.bind(r,91756)).then(e=>({default:e.ConfDiagramRenderBpmn}))),et=(0,A.lazy)(()=>Promise.all([r.e(32621),r.e(37874),r.e(49742),r.e(46762),r.e(91192),r.e(29260),r.e(86405),r.e(80424),r.e(96127),r.e(42091)]).then(r.bind(r,87910)).then(e=>({default:e.ConfDiagramRenderDmn}))),er=(0,A.lazy)(()=>Promise.all([r.e(99669),r.e(55502),r.e(90795),r.e(70259),r.e(49761)]).then(r.bind(r,19454)).then(e=>({default:e.ConfDiagramRenderDrawio}))),en=(0,A.lazy)(()=>r.e(29558).then(r.bind(r,19349)).then(e=>({default:e.ConfDiagramRenderExcalidraw}))),ea=(0,A.lazy)(()=>Promise.all([r.e(49742),r.e(96127),r.e(94971)]).then(r.bind(r,44918)).then(e=>({default:e.ConfDiagramRenderKroki})));function ei(...e){for(let t of e)try{t().catch(()=>void 0)}catch{}}let el=Object.freeze({drawio:()=>ei(()=>Promise.all([r.e(99669),r.e(55502),r.e(90795),r.e(70259),r.e(49761)]).then(r.bind(r,19454)),()=>Promise.all([r.e(99669),r.e(55502),r.e(72142)]).then(r.bind(r,37917))),excalidraw:()=>ei(()=>r.e(29558).then(r.bind(r,19349)),()=>Promise.all([r.e(75579),r.e(97475),r.e(99669),r.e(55942),r.e(68179)]).then(r.bind(r,20005))),bpmn:()=>ei(()=>Promise.all([r.e(32621),r.e(37874),r.e(49742),r.e(46762),r.e(99669),r.e(91192),r.e(29260),r.e(86405),r.e(55097),r.e(91772),r.e(96127),r.e(83849)]).then(r.bind(r,91756))),dmn:()=>ei(()=>Promise.all([r.e(32621),r.e(37874),r.e(49742),r.e(46762),r.e(91192),r.e(29260),r.e(86405),r.e(80424),r.e(96127),r.e(42091)]).then(r.bind(r,87910)))});function eo(e){e&&(Object.hasOwn(el,e)?el[e]:function(){ei(()=>Promise.all([r.e(49742),r.e(96127),r.e(94971)]).then(r.bind(r,44918)))})()}let es=(0,A.lazy)(()=>r.e(94893).then(r.bind(r,30172)).then(e=>({default:e.ConfDiagramVisualEditor}))),ec=(0,A.lazy)(()=>Promise.all([r.e(29172),r.e(25380),r.e(43795),r.e(24777),r.e(88805)]).then(r.bind(r,99161))),ed=["excalidraw","bpmn","dmn","drawio"],eu=({attachment:e,autoHeight:t,bpmnEditorRef:r,canShowCode:$=!0,className:E,constrainHeight:M=!0,darkModeFilterEnabled:F=!1,docLink:L,height:D,configuredHeight:B,hideHeader:P=!0,initialScale:I=1,isSurfaceColor:H,language:O,nativeRendering:q=!0,nativeScroll:W=!1,nativeMaxMode:U=!1,classicMode:G=!1,onContentSizeResolved:_,classicPageId:X,classicAvailableWidth:ei,fitMaxHeight:el,onURLChange:eu,onRegisterDrawioExportHandler:em,onRegisterDrawioThumbnailExporter:eh,onAiChatOpenChange:eg,sidePanel:ef,onSidePanelDismiss:ep,onRenderServiceControlChange:eb,onHeightResolved:ew,scrollToZoom:ey=!0,showAiButton:ex=!0,showDarkModeControl:ev,value:ek,zoomDelay:eS=0,version:eC,drawioPageId:ej,fillContainer:eA=!1,embedContext:e$=!1,zoomScale:eE,onWheelZoom:eM,onDiagramEdit:eF,alwaysShowControls:eL=!1,loadingPlaceholder:ez,alignment:eN})=>{var eR,eT;(0,N.u)();let eD=(0,a.j)(O);(0,A.useEffect)(()=>{eo(O)},[O]);let{openUrl:eB,siteUrl:eP}=(0,s.wC)(),eI=z(),eH=eI.useHostFetch(),[eO,eq]=(0,A.useState)(!1),{jwt:eW,isLoading:eU,error:eG}=(0,c.iu)(),e_=(0,A.useRef)(eW);e_.current=eW;let eZ=!!eW,eV=(0,A.useCallback)(e=>{let t=e_.current;return t?e.replace(/([?&]token=)[^&]*/,(e,r)=>r+encodeURIComponent(t)):e},[]),eK=(0,A.useRef)(null),eX=(0,A.useCallback)(e=>{eK.current=e,eu?.(e)},[eu]);(0,A.useEffect)(()=>{let e=eK.current;if(!eW||!e||e.startsWith("blob:"))return;let t=eV(e);t!==e&&(eK.current=t,eu?.(t))},[eW,eV,eu]);let eJ=(0,c.Br)(),[eY,eQ]=(0,A.useState)(F),[e0,e1]=(0,A.useState)(null),[e2,e4]=(0,A.useState)(null),[e5,e9]=(0,A.useState)(!1),[e3,e6]=(0,A.useState)(!1),[e7,e8]=(0,A.useState)(!1),te=(0,T.s)(),tt="on"===te,tr="pending"===te,tn=(0,R.a)(),ta=e3?null:(0,Y.N6)({language:O,isZeroEgress:(0,i.Rd)(),localRenderingEnabled:tt||!tn,forceRenderService:e7&&tn}),ti=!tn&&!(0,i.Rd)()&&!ta&&(0,l.e7)(O),tl=!(0,i.Rd)()&&tn&&tt&&null!==(0,Y.N6)({language:O,isZeroEgress:!1,localRenderingEnabled:tt}),to="mermaid"===ta;(0,A.useEffect)(()=>{(0,o.sB)()},[O,ta,tt,e3,e7]);let ts=(0,A.useRef)(null);(0,A.useEffect)(()=>{if(!tt||null!==ta||tr)return;let e=e7?"reader-chose-render-service":e3?"local-render-failed":"no-local-engine-for-language";ts.current!==e&&(ts.current=e,(0,o.fJ)("diagram.lane",{language:O,drewWith:"render-service",reason:e,localRenderingEnabled:!0,note:"local rendering is enabled for this install but this diagram went to the render service"}))},[O,ta,tt,tr,e3,e7]);let{isDelayPassed:tc,handleMouseEnter:td,handleMouseLeave:tu}=(0,V.q4)(eS),tm=eL||tc,th=(0,A.useRef)(null),[tg,tf]=(0,A.useState)(null),tp=(0,A.useRef)(null),tb=(0,A.useRef)(null),tw=(0,A.useRef)(e2);tw.current=e2;let ty=(0,A.useRef)(e0);ty.current=e0;let tx=(0,A.useRef)(ew);tx.current=ew;let tv=e?`${e.id}:${e.checksum}:${e.extension}:${e.contentId}`:null,tk=(0,A.useMemo)(()=>e,[tv]),[tS,tC]=(0,A.useState)(!1),{generate:tj,isReady:tA}=(0,d.$l)();(0,A.useEffect)(()=>{eg?.(tS)},[tS,eg]);let t$=!!ef;(0,A.useEffect)(()=>{t$&&tC(!1)},[t$]);let tE=(0,A.useRef)(ep);tE.current=ep,(0,A.useEffect)(()=>{tS&&tE.current?.()},[tS]);let{aiEnabled:tM}=eI.useAiEnabled(),tF=tM&&!(0,i.Rd)(),tL=!!(ex&&tF&&"excalidraw"!==(eR=O)&&"drawio"!==eR),tz=!!(eF&&tL),tN=ek.length>8e3,tR=!!(e$&&eF&&(0,Q.Mx)(O,ek)),[tT,tD]=(0,A.useState)(!1);(0,A.useEffect)(()=>{tT&&!tR&&tD(!1)},[tT,tR]);let tB=(0,A.useCallback)(async(e,t=[])=>{let r=ek;"bpmn"===O&&(r=(0,K.aC)(ek));let n=r.length>8e3;n&&(r=r.substring(0,8e3)+"\n... (diagram truncated)");let a=tz&&!n?`You are an expert diagram editing assistant. The user is editing a ${O} diagram and wants you to modify it.

CRITICAL RULES:
- ALWAYS make the change immediately. NEVER ask clarifying questions — make reasonable assumptions and act.
- Return the COMPLETE modified ${O} diagram code in a fenced code block (\`\`\`${O}
...
\`\`\`)
- After the code block, provide a BRIEF (1-2 sentence) description of what you changed
- ONLY modify what the user requested — preserve everything else exactly as-is
- Maintain valid ${O} syntax
- Do NOT include any text before the code block — the code block must come FIRST
- If the user asks a pure question (e.g. "what does X mean?") with no implied change, answer without a code block`:`You are an expert diagram analysis assistant. The user is viewing a ${O} diagram and wants to understand it better.

IMPORTANT: Keep responses BRIEF and CONCISE as possible, but if the answer needs to be longer, do so. Focus on:
- Direct answers to the question asked
- Key insights only
- Use bullet points for lists
- Avoid lengthy explanations unless specifically requested

Answer clearly but succinctly.`,i=`Here is the ${O} diagram code:

${r}

User question: ${e}`,l=i.length>12e3?i.substring(0,12e3)+"\n... (content truncated)":i,o=t.map(e=>"user"===e.role?{role:"user",content:e.content}:{role:"assistant",content:e.content});return await tj({feature:"diagram_chat",messages:[{role:"system",content:a},...o,{role:"user",content:l}]})},[tj,O,ek,tz]);(0,A.useEffect)(()=>{eQ(F)},[F]);let tP=(0,m.D)(),{diagramUrl:tI,diagramPayload:tH}=(0,A.useMemo)(()=>{if("excalidraw"===O||"drawio"===O||ta||tr)return{diagramUrl:void 0,diagramPayload:null};if((ti||eJ&&(0,l.e7)(O))&&tk&&eP&&!e5)return{diagramUrl:`${eP}/wiki/rest/api/content/${tk.contentId}/child/attachment/${tk.id}/download`,diagramPayload:null};if(ti||(0,a.j)(O)||eJ||!ek||!O||eU||eG||!eZ||(0,i.L)(O))return{diagramUrl:void 0,diagramPayload:null};let{url:e,payload:t}=(0,l.OY)({download:!1,filename:void 0,jwt:"",lang:O,value:ek});return{diagramUrl:e,diagramPayload:t}},[tk,eG,eJ,eU,eZ,O,to,ta,eP,e5,ek,tr,ti]),tO=(0,A.useCallback)(e=>{if(th.current=e,tf(e),e){let t=e.offsetWidth,r=e.offsetHeight;t>0?e4(e=>null==e||Math.abs(t-e)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),t):e):"u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),r>0&&e1(e=>null==e||Math.abs(r-e)>5?r:e)}},[]);(0,A.useLayoutEffect)(()=>{if(!th.current)return;let e=()=>{let e=th.current?.offsetWidth??0,t=th.current?.offsetHeight??0;e>0&&e4(t=>null==t||Math.abs(e-t)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),e):t),t>0&&e1(e=>null==e||Math.abs(t-e)>5?t:e)};e(),Promise.resolve().then(()=>{e()});let t=setTimeout(()=>{if(th.current){let e=th.current.offsetWidth??0,t=th.current.offsetHeight??0;e>0&&e4(t=>null==t||t>0&&Math.abs(e-t)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),e):t),t>0&&e1(e=>null==e||e>0&&Math.abs(t-e)>5?t:e)}},200);return()=>{clearTimeout(t),tp.current=null,tb.current&&(clearTimeout(tb.current),tb.current=null)}},[tI,ek,O]),(0,A.useEffect)(()=>{let e=!0,t=ty.current??0,r=new ResizeObserver(()=>{if(e){e=!1;let t=tw.current;if(null!=t&&t>100)return}tb.current&&clearTimeout(tb.current);let r=th?.current?.offsetHeight??0,n=th?.current?.offsetWidth??0;(n>0||r>0)&&(tp.current={width:n>0?n:null,height:r>0?r:null}),tb.current=setTimeout(()=>{let e=tp.current;if(e){if(null!=e.width&&e.width>0){let t=e.width;e4(e=>null==e||0===e||Math.abs(t-e)>5?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),t):e)}if(null!=e.height&&e.height>0){let r=e.height;e1(e=>null==e||0===e||Math.abs(r-e)>10?("u">typeof window&&window.localStorage?.getItem("capable-diagrams-debug"),r):e);let n=tx.current;n&&Math.abs(r-t)>50&&(t=r,n(r))}tp.current=null}},200)});return tg&&r.observe(tg),()=>{tb.current&&(clearTimeout(tb.current),tb.current=null),r.disconnect()}},[tg,tI]);let tq=(0,A.useMemo)(()=>W?"native":t?"proportional":"transform",[W,t]);(0,A.useEffect)(()=>{e6(!1)},[ek,O]);let tW=(0,A.useCallback)(e=>{e6(!0),(0,u.c)("diagrams",{action:"fallback_used",language:O??"unknown"}),(0,o.fJ)("diagram.lane",{language:O,drewWith:"render-service",reason:e??"local-engine-failed",retriesOnNextSource:!0,note:"the bundled engine failed on this source; the render service is drawing it instead"})},[O]),[tU,tG]=(0,A.useState)(0),t_=(0,A.useRef)(0),tZ=(0,A.useRef)(null),tV=(0,A.useCallback)(()=>{tZ.current&&(clearTimeout(tZ.current),tZ.current=null)},[]),[tK,tX]=(0,A.useState)(null),tJ=(0,A.useRef)(tI);tJ.current=tI,(0,A.useEffect)(()=>{t_.current=0,tV(),tX(null)},[tI,ek,O,tV]),(0,A.useEffect)(()=>()=>tV(),[tV]);let tY=(0,A.useCallback)(e=>{if(!(null==e||401===e||403===e||408===e||425===e||429===e||e>=500)||t_.current>=3)return void tX({status:e,url:tJ.current});let t=t_.current+1;t_.current=t,tV(),tZ.current=setTimeout(()=>{tZ.current=null,tG(e=>e+1)},2e3*3**(t-1)+2e3*Math.random())},[tV]),tQ=(0,A.useCallback)(e=>{e9(!0),(0,u.c)("diagrams",{action:"fallback_used",language:O??"unknown"}),tY(e?.status??null)},[O,tY]),t0=(0,A.useCallback)(()=>{e8(e=>((0,u.c)("diagrams",{action:e?"render_service_off":"render_service_on",language:O??"unknown"}),!e))},[O]),t1=!!eb,t2=(0,A.useRef)(eb);(0,A.useEffect)(()=>{t2.current=eb,eb?.({canToggle:tl,isUsingRenderService:e7,toggle:t0})},[eb,tl,e7,t0]),(0,A.useEffect)(()=>()=>{t2.current?.({canToggle:!1,isUsingRenderService:!1,toggle:()=>void 0})},[]);let t4=(0,A.useCallback)(()=>{tC(e=>((0,u.c)("diagrams",{action:e?"ai_close":"ai_open"}),!e))},[]),t5=(0,A.useCallback)(()=>{tD(!0),(0,u.c)("diagrams",{action:"visual_editor_open"})},[]),t9=(0,A.useCallback)(()=>{tD(!1),(0,u.c)("diagrams",{action:"visual_editor_close"})},[]),t3=ez??(0,n.jsx)(h.$,{label:"Loading diagram",toolbar:"none",bordered:!1,height:t||W?void 0:"100%",minHeight:t||W?Math.min(D??250,250):void 0,defer:!0}),t6=()=>(0,n.jsx)(f.tH,{fallbackRender:()=>(0,n.jsx)(p.N3,{title:"Diagram failed to render",description:"This diagram could not be rendered. Open the diagram and check its source for mistakes.",art:"error",size:"md"}),children:(0,n.jsx)(n.Fragment,{children:(()=>{if(tT&&tR&&eF)return(0,n.jsx)(A.Suspense,{fallback:t3,children:(0,n.jsx)(es,{value:ek,onChange:eF,onExit:t9,isDarkMode:eY,className:E})});if("drawio"===O)return(0,n.jsx)(A.Suspense,{fallback:t3,children:(0,n.jsx)(er,{value:ek,autoHeight:t,height:D,containerWidth:e2,isDarkMode:eY,className:E,version:eC,drawioPageId:ej,constrainHeight:!eA&&M,openUrl:eB,onRegisterExportHandler:em,onRegisterThumbnailExporter:eh,classicMode:G,zoomScale:eE,onContentSizeResolved:G?_:void 0,alignment:eN,classicPageId:X,classicAvailableWidth:ei,classicMaxHeight:el,onWheelZoom:eM})});if("excalidraw"===O)return(0,n.jsx)(A.Suspense,{fallback:t3,children:(0,n.jsx)(en,{value:ek,autoHeight:t,height:D,containerWidth:e2,isDarkMode:eY,className:E,isSurfaceColor:H,attachmentId:e?.id,nativeRendering:q,openUrl:eB,version:eC,constrainHeight:!eA&&M,maxFitHeight:el,zoomScale:null!=el?eE:void 0})});if("bpmn"===O)return(0,n.jsx)(A.Suspense,{fallback:t3,children:(0,n.jsx)("div",{className:(0,g.cn)("flex flex-col min-h-0 w-full max-w-full min-w-0 overflow-hidden",t||W?"":"flex-1 h-full"),children:(0,n.jsx)(ee,{value:ek,renderingMode:tq,autoHeight:t,nativeScroll:W,nativeMaxMode:U,height:D,containerWidth:e2,containerHeight:e0,isDarkMode:eY,isDelayPassed:tm,showAiButton:tL,isAiOpen:tS,onAiClick:t4,scrollToZoom:ey,className:E,openUrl:eB,version:eC,zoomScale:eE,onContentSizeResolved:_,alignment:eN})})});if("dmn"===O)return(0,n.jsx)(A.Suspense,{fallback:t3,children:(0,n.jsx)("div",{className:(0,g.cn)("flex flex-col min-h-0 w-full max-w-full min-w-0 overflow-hidden","dmn"===O?"flex-1 h-full":t||W?"":"flex-1 h-full"),children:(0,n.jsx)(et,{value:ek,renderingMode:tq,autoHeight:t,nativeScroll:W,nativeMaxMode:U,height:D,containerWidth:e2,containerHeight:e0,isDarkMode:eY,isDelayPassed:tm,showAiButton:tL,isAiOpen:tS,onAiClick:t4,scrollToZoom:ey,className:E,openUrl:eB,version:eC,zoomScale:eE,onWheelZoom:eM})})});let r=t||W?null!=e2&&e2>=200?e2:null:e2,a=t||W?null!=e0&&e0>=200?e0:null:e0,i=(0,n.jsx)(ea,{value:ek,language:O,diagramUrl:tI,authorizeDiagramUrl:eV,payload:tH,siteUrl:eP,confluenceFetch:eH,renderingMode:tq,autoHeight:t,nativeScroll:W,nativeMaxMode:U,height:D,configuredHeight:B,containerWidth:r,containerHeight:a,isDarkMode:eY,localRenderer:ta,isDelayPassed:tm,showAiButton:tL,isAiOpen:tS,onAiClick:t4,showVisualEditorButton:tR,onVisualEditorClick:t5,scrollToZoom:ey,className:E,nativeRendering:q,openUrl:eB,onURLChange:eX,onUseFallback:tQ,renderAttempt:tU,onLocalRenderFailed:tW,showRenderServiceToggle:tl&&!t1,isUsingRenderService:e7,onToggleRenderService:t0,embedContext:e$,zoomScale:eE,onWheelZoom:eM,loadingPlaceholder:ez,onContentSizeResolved:_,alignment:eN});return(0,n.jsx)(A.Suspense,{fallback:t3,children:i})})()})});if(eU||tr)return ez||(0,n.jsx)(h.$,{label:"Loading diagram",className:"z-20",height:D??250,toolbar:P?"none":"top",toolbarHeight:42});if(eG&&"excalidraw"!==O&&"drawio"!==O&&!(0,a.j)(O))return(0,n.jsx)(p.N3,{title:"Error loading diagram",description:"An error occurred while loading the diagram due to an authentication failure. Please try again later.",art:"error",size:"md"});if(ti&&!tI&&ek)return(0,n.jsx)(J,{hasStoredImage:!1});if(eJ&&!tI&&!ta&&ek&&(0,l.e7)(O))return(0,n.jsx)(p.N3,{title:"Diagram not available",description:"Sign in to view this diagram.",art:"locked",size:"md"});if(!tI&&!ta&&"excalidraw"!==O&&"drawio"!==O&&!(0,a.j)(O))return(0,n.jsx)(p.N3,{title:"Empty diagram",description:"No diagram link provided, please provide a valid diagram link and try again.",art:"empty",size:"md"});if(tK&&tI&&tK.url===tI&&!ta){let e=tl&&e7&&!t1;return(0,n.jsx)(p.N3,{title:"Diagram could not be drawn",description:401===(eT=tK.status)||403===eT?`Capable's diagram service refused the request (HTTP ${eT}). Reload the page to try again; if it keeps happening, ask your admin to check the Capable app is up to date.`:null==eT?"Capable's diagram service could not be reached. Reload the page to try again.":`Capable's diagram service could not draw this diagram (HTTP ${eT}). Reload the page to try again.`,art:"error",size:"md",actions:e?(0,n.jsx)(b.$,{variant:"outline",size:"sm",onClick:t0,children:"Draw it in the browser instead"}):void 0})}return(0,n.jsxs)("div",{className:"relative h-full w-full min-h-0",children:[ti&&tI&&(0,n.jsx)(J,{hasStoredImage:!0}),!P&&(0,n.jsx)(S.Y,{left:(0,n.jsx)("h2",{className:"text-base font-semibold",children:"Preview"}),right:(0,n.jsxs)("div",{className:"flex flex-row items-center gap-2",children:[eB&&L&&(0,n.jsx)(b.$,{variant:"link",size:"xs",onClick:()=>eB(L),children:"Open documentation"}),$&&!ed.includes(O)&&(0,n.jsxs)(b.$,{variant:"link",size:"xs",onClick:()=>eq(!eO),children:[eO?"Hide":"Show"," code"]})]})}),(0,n.jsxs)(w.HK,{direction:"horizontal",className:(0,g.cn)("DiagramRenderer",t||W?"dmn"===O?"min-h-0 flex-1 h-full max-h-none":"":P?"!h-full":"!max-h-[calc(100%-2.6rem)] !h-[calc(100%-2.6rem)]",eA&&"min-h-0 flex-1 h-full"),children:[(0,n.jsx)(w.wV,{className:(0,g.cn)(eA&&"min-h-0 flex flex-col"),children:(0,n.jsxs)("div",{style:{...eA||G?{}:"drawio"!==O&&!eD&&"excalidraw"!==O&&!W?{maxHeight:!t&&D?`${D}px`:void 0,minHeight:t||D?void 0:400,height:t?void 0:!t&&D?`${D}px`:void 0}:{}},ref:tO,className:(0,g.cn)("flex flex-col w-full relative",G?"items-start justify-start":eA&&("drawio"===O||"excalidraw"===O||eD)||"dmn"===O?"items-stretch justify-stretch min-h-0":"drawio"===O||eD||"excalidraw"===O||t||!W?"items-center justify-center":"items-start justify-start",!eA&&"dmn"!==O&&("drawio"!==O&&!eD&&"excalidraw"!==O||t)&&(t||W)?"":"h-full"),onMouseEnter:td,onMouseLeave:tu,children:[ev&&(0,n.jsx)("div",{className:"hidden dark:block absolute top-2 right-2 z-[9999]",children:(0,n.jsx)(y.S,{content:"Toggle dark mode",children:(0,n.jsx)("div",{className:"opacity-50 hover:opacity-100",children:(0,n.jsx)(b.$,{className:"h-6 w-6 p-0",variant:"ghost",size:"xs",onClick:()=>eQ(!eY),children:(0,n.jsx)(x.I,{icon:eY?C.PJ:j.oM,size:"sm"})})})})}),eA&&("drawio"===O||eD||"excalidraw"===O)?(0,n.jsx)("div",{className:"min-h-0 flex flex-1 flex-col",children:t6()}):"dmn"===O?(0,n.jsx)("div",{className:"flex min-h-0 w-full flex-1 flex-col self-stretch",children:t6()}):t6()]})}),tL&&tS&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(w.WM,{withHandle:!0}),(0,n.jsx)(w.wV,{defaultSize:"35%",minSize:"25%",maxSize:"50%",children:(0,n.jsx)(Z,{onClose:()=>tC(!1),onSendMessage:tB,diagramCode:ek,language:O,wsReady:tA,canEdit:tz,diagramTooLarge:tN,onDiagramEdit:eF})})]}),ef&&!(tL&&tS)&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(w.WM,{withHandle:!0}),(0,n.jsx)(w.wV,{defaultSize:"30%",minSize:320,maxSize:"50%",className:"min-h-0",children:ef})]}),$&&eO&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(w.WM,{withHandle:!0}),(0,n.jsx)(w.wV,{defaultSize:"30%",children:(0,n.jsx)(v.F,{className:"h-full dark:!bg-[#161b22] bg-[#f6f8fa]",children:(0,n.jsx)("div",{className:"h-full","data-color-mode":tP?"dark":"light",children:(0,n.jsx)(A.Suspense,{fallback:(0,n.jsx)(k.y,{}),children:(0,n.jsx)(ec,{className:"dark:!bg-[#161b22] bg-[#f6f8fa] h-full",value:ek,language:O,placeholder:"Please write your diagram code here",disabled:!0,padding:15,style:{height:"100%",color:tP?"#c9d1d9":"#24292e",fontFamily:"ui-monospace,SFMono-Regular,SF Mono,Consolas,Liberation Mono,Menlo,monospace"}})})})})})]})]})]})}},86028(e,t,r){var n=r(25436),a=r(41942),i=r(25449),l=r(18434),o=r(38718),s=r(66304),c=r(33693);let d=function(){try{return(0,c.lh)("APP_HASH")||"dev"}catch{return"dev"}}(),u=null;function m(e){return!(!u||S()||p()||k(e))&&(0,a.SO)(function(){if(g)return g;let e=(0,a.DP)(f(a.EV)),t=u?.laneFlags;return g=t?{...e,...t}:e}(),e,u.rung)}let h=null,g=null;function f(e){try{if("u"<typeof window||!window.localStorage)return null;return window.localStorage.getItem(e)}catch{return null}}function p(){return null===h&&(h=(0,a.aM)(f(a.x7))),h}let b=a.Xv.windowMs,w=new Map,y=new Map,x=0,v=null;function k(e){let t=y.get(e);return void 0!==t&&(Date.now()-t<b||(y.delete(e),w.delete(e),(0,n.xq)("diagram.lane",{event:"reopened",why:"trip-expired",lane:e}),!1))}function S(){return null!==v&&(Date.now()-v<12e4||(v=null,x=0,(0,n.xq)("diagram.lane",{event:"reopened",why:"session-drop-expired"}),!1))}let C={attempted:0,served:0,refused:0,fellBack:0,missedAcks:0,unthrottled:0,throttled:0,notReady:0};function j(e){w.delete(e),x=0,C.served+=1}function A(e,t,r){if(C.refused+=1,"busy"===t&&(r??(0,i.OA)("busy"))&&$.has(e)){C.notReady+=1,M(e,"controller-not-ready");return}M(e,t);let l=Date.now(),o=w.get(e),s=o&&l-o.firstFailureAt<=a.Xv.windowMs?o:{failures:0,firstFailureAt:l};s.failures+=1,w.set(e,s),s.failures>=a.Xv.consecutiveFailures&&!y.has(e)&&(y.set(e,l),(0,n.fJ)("diagram.lane",{event:"tripped",lane:e,reason:t,failures:s.failures,reopensInMs:b,note:"this lane is drawn locally until the trip expires; it is no longer permanent"})),"missed-ack"===t&&(x+=1,C.missedAcks+=1,x>=5&&null===v&&(v=l,(0,n.fJ)("diagram.lane",{event:"session-dropped",missedAcks:x,reopensInMs:12e4,note:"every lane is drawn locally until this expires; it is no longer permanent"})))}let $=new Set(["render-domfree","render-dom"]),E=new Set;function M(e,t){let r=`${e??"none"}:${t}`;E.has(r)||(E.add(r),(0,n.xq)("diagram.lane",{event:"fell-back",lane:e,reason:t,drewWith:"local-engine"}))}let F=(0,l.jR)({}),L="schedule",z={abandoned:!0,reason:"missed-ack"},N={abandoned:!0,reason:"timeout"},R={abandoned:!0,reason:"threw"};function T(e){return!!e&&!0===e.abandoned}function D(e,t,r){let n;return Promise.race([e,new Promise(e=>{n=setTimeout(()=>e(r),t)})]).finally(()=>{n&&clearTimeout(n)})}function B(e){return e.then(e=>e,()=>R)}let P=new Set(["mermaid"]);function I(e){return!(0,o.m_)(e)||P.has(e)}function H(e){return(0,o.m_)(e)?"render-dom":"render-domfree"}async function O(e){let t=u;if(!t||!m(L))return C.unthrottled+=1,null;C.attempted+=1;let r=e.deadlineMs??i.Ni.admitDeadlineMs,n={class:e.class,...e.hint?{hint:e.hint}:{},...!0===e.noQueue?{noQueue:!0}:{}},a=null;try{a=B(t.admit(n,{...e,deadlineMs:r}));let l=await D(a,r,z);if(T(l))A(L,l.reason);else{if((0,i.AB)(l))return j(L),C.throttled+=1,{ticket:l.result.ticket,leaseMs:l.result.leaseMs,waitedMs:l.result.waitedMs,grantedBy:t};A(L,l.reason,l.retryable)}}catch{A(L,"threw")}return a&&a.then(e=>{!T(e)&&(0,i.AB)(e)&&W(t,e.result.ticket)}),C.unthrottled+=1,null}function q(e){e&&W(e.grantedBy,e.ticket)}function W(e,t){try{e.release(t)}catch{}}r.d(t,{},{Ep:O,HZ:function(e){var t;let r,a,i=e!==u;u=e,g=null,i&&e&&(t="port-attached",r=y.size>0,a=S(),w.clear(),y.clear(),x=0,v=null,E.clear(),(r||a)&&(0,n.xq)("diagram.lane",{event:"reopened",why:t,lanes:r,session:a}))},Rb:function(e){F=(0,l.jR)(e)},bf:function(){return u},cM:async function(e,t){let r=await O(e);if(!r)return await t();try{return await t()}finally{q(r)}},hg:async function(e,t,r={}){var n,a;let l,o=u,c=H(e.engineId);if(!o||!I(e.engineId)||!m(c))return M(c,(n=e.engineId,o?I(n)?S()?"session-dropped":p()?"kill-switch":k(c)?"lane-tripped":"lane-disabled":`engine-not-brokerable:${n}`:"no-controller-port")),t();C.attempted+=1;let d=!1,h=r.deadlineMs??2e4;try{l=B(o.render(e,{...r,dedupeKey:(0,s.Ll)({engineId:e.engineId,source:e.source,darkMode:e.darkMode,engineVersion:e.engineVersion}),deadlineMs:h,onAck:()=>{d=!0,r.onAck?.()}}))}catch{return A(c,"threw"),C.fellBack+=1,t()}let g=await D(l,i.Ni.ackDeadlineMs,z);if(T(g)&&"missed-ack"===g.reason){if(!d)return A(c,"missed-ack"),C.fellBack+=1,t();g=await D(l,h,N)}return T(g)?(A(c,g.reason),C.fellBack+=1,t()):(0,i.AB)(g)?(j(c),g.result.svg):(A(c,g.reason,g.retryable),g.error&&(a=g.error,F(a)),C.fellBack+=1,t())},iC:H,jm:q,kh:d,uO:m,y3:I})},50556(e,t,r){var n=r(58682),a=r(4219);r.d(t,{},{H5:function(e,t,r,i){return(0,n.useMemo)(()=>{if(!r||"excalidraw"!==i||!e||!t)return null;let n=(0,a.g2)(e);return!n||n.width<=0?null:Math.max(200,Math.min(5e3,Math.round(t*(n.height/n.width)+80)))},[r,i,e,t])},Lg:function(e,t,r){let[i,l]=(0,n.useState)(null);return(0,n.useEffect)(()=>{if(!r||!e||!t)return void l(null);let n=(0,a.uZ)(e);n.width&&n.height&&n.width>0&&n.height>0?l(Math.max(200,Math.round(t*(n.height/n.width)))):l(null)},[r,e,t]),i},mL:function(e){return(0,n.useMemo)(()=>e?(0,a.uZ)(e):{width:null,height:null},[e])},nj:function(e){return(0,n.useMemo)(()=>e?(0,a.g2)(e):null,[e])},q4:function(e){let[t,r]=(0,n.useState)(!0),a=(0,n.useRef)(null);return{isDelayPassed:t,handleMouseEnter:(0,n.useCallback)(()=>{a.current&&clearTimeout(a.current);let t=Math.max(0,Math.min(e,150));a.current=window.setTimeout(()=>{r(!0)},t)},[e]),handleMouseLeave:(0,n.useCallback)(()=>{a.current&&(clearTimeout(a.current),a.current=null),r(!1)},[])}}})},4219(e,t,r){let n=["br","hr","img","input","wbr","area","base","col","embed","source","track"],a=RegExp(`<(?:${n.join("|")})\\b`,"i"),i=RegExp(`<(${n.join("|")})\\b`,"gi");function l(e){return function(e){if(!a.test(e))return e;let t=new RegExp(i),r="",n=0;for(let a=t.exec(e);a;a=t.exec(e)){let i=e.indexOf(">",t.lastIndex);if(i<0)break;let l=e.slice(t.lastIndex,i).trimEnd();l.endsWith("/")&&(l=l.slice(0,-1).trimEnd()),r+=`${e.slice(n,a.index)}<${a[1]}${l}/>`,t.lastIndex=n=i+1}return r+e.slice(n)}(function(e){if(!/xlink:/.test(e))return e;let t=e.match(/<svg\b[^>]*>/);return!t||t[0].includes("xmlns:xlink")?e:e.replace(t[0],t[0].replace("<svg",'<svg xmlns:xlink="http://www.w3.org/1999/xlink"'))}(e))}let o=/@font-face\s*\{[\s\S]*?\}/gi,s=/src\s*:\s*none\s*(?:;|\})/i;function c(e){return e.includes("data:")||s.test(e)}let d=[500,600];function u(e){let t=/<svg\b[^>]*>/i.exec(e);if(!t)return null;let r=/viewBox\s*=\s*["']([^"']+)["']/i.exec(t[0]);if(!r)return null;let n=r[1].split(/[\s,]+/).map(e=>Number.parseFloat(e));if(4!==n.length)return null;let[,,a,i]=n;return!Number.isFinite(a)||!Number.isFinite(i)||a<=0||i<=0?null:{width:Math.min(a,1e4),height:Math.min(i,1e4)}}r.d(t,{},{NA:function(e){return"number"==typeof e&&!d.includes(e)},XW:function(e){if(!e||"string"!=typeof e)return"Invalid diagram syntax. Please check your code and try again.";let t=e.trim();try{let r=JSON.parse(e);r.message?t=r.message:r.error&&(t=r.error)}catch{}/<\/?(?:div|span|p|html|body|head|br|hr|ul|ol|li|table|tr|td|th|a|img|script|style)[^>]*>/gi.test(t)&&(t=t.replace(/<[^>]*>/g,"").trim());let r=(t=t.split(/\n\s+at\s+/).shift()||t).split("\n").map(e=>e.trim()).filter(e=>e),n=t.match(/(?:UnknownDiagramError|Error \d+):\s*(?:Syntax error in graph:\s*)?(.+?)(?:\s+for text:|$)/i);if(n)return n[1].trim();if(t.match(/Syntax error in graph: (.+?)(?:\n|$)/)){let e=t.match(/Parse error on line (\d+):/),r=t.match(/Expecting (.+?), got '(.+?)'/),n="Syntax error in diagram";if(e&&(n+=` on line ${e[1]}`),r){let e=r[1].split(", ").map(e=>e.replace(/'/g,"")),t=r[2];n+=`.
Expected: ${e.slice(0,3).join(", ")}${e.length>3?"...":""}
Found: '${t}'`}return n}let a=t.match(/Error(?:\s+\d+)?:\s*(.+?)(?:\n\n|(?:Error|\s{4}at)\s|$)/s);if(a){let e=a[1].trim().split("\n").filter(e=>!(!e.trim()||/^\s{4,}/.test(e)&&/^\s+(section|title|Make|Go|Do|Sit)/i.test(e)));return e.length>3?e.slice(0,3).join("\n")+"\n...":e.join("\n")}let i=[],l=new Set;for(let e of r)e.startsWith("Error:")||e.startsWith("Error ")||e.startsWith("at ")||l.has(e)||e.includes("file:///")||(l.add(e),i.push(e));let o=i.slice(0,3).join("\n");return o.length>300?o.substring(0,300)+"...":o},aC:function(e){try{let t=new DOMParser().parseFromString(e,"text/xml");if(t.querySelector("parsererror"))return e;let r=t.querySelector("bpmn\\:process")||t.querySelector("process");if(!r){let e=t.getElementsByTagName("*");for(let t=0;t<e.length;t++){let n=e[t];if(n.tagName.endsWith(":process")||"process"===n.tagName){r=n;break}}}if(!r)return e;let n=[],a=r.getAttribute("id")||"",i=r.getAttribute("name")||"";i?n.push(`Process: ${i} (${a})`):n.push(`Process: ${a}`);let l=new Map,o=Array.from(r.children),s=["startEvent","endEvent","userTask","serviceTask","scriptTask","exclusiveGateway","parallelGateway","inclusiveGateway","intermediateCatchEvent","intermediateThrowEvent"];o.forEach(e=>{let t=e.tagName.replace(/^[^:]+:/,"");if(s.includes(t)){let r=e.getAttribute("id")||"",n=e.getAttribute("name")||"";r&&l.set(r,{type:t,name:n})}});let c=[];return o.forEach(e=>{let t=e.tagName.replace(/^[^:]+:/,"");if("sequenceFlow"===t){let t=e.getAttribute("id")||"",r=e.getAttribute("sourceRef")||"",n=e.getAttribute("targetRef")||"",a=e.getAttribute("name")||void 0;t&&r&&n&&c.push({id:t,sourceRef:r,targetRef:n,name:a})}}),n.push("\nElements:"),l.forEach((e,t)=>{let r=e.name||t;n.push(`  - ${e.type}: ${r}`)}),n.push("\nFlows:"),c.forEach(e=>{let t=l.get(e.sourceRef)?.name||e.sourceRef,r=l.get(e.targetRef)?.name||e.targetRef,a=e.name?` (${e.name})`:"";n.push(`  ${t} -> ${r}${a}`)}),n.join("\n")}catch(t){return e}},g2:function(e){if(!e?.length)return null;let t=1/0,r=1/0,n=-1/0,a=-1/0;for(let i of e)if(i.points?.length)for(let[e,l]of i.points)t=Math.min(t,(i.x??0)+e),r=Math.min(r,(i.y??0)+l),n=Math.max(n,(i.x??0)+e),a=Math.max(a,(i.y??0)+l);else"number"==typeof i.x&&"number"==typeof i.y&&"number"==typeof i.width&&"number"==typeof i.height&&(t=Math.min(t,i.x),r=Math.min(r,i.y),n=Math.max(n,i.x+(i.width??0)),a=Math.max(a,i.y+(i.height??0)));return 1/0===t||n<=t||a<=r?null:{width:n-t,height:a-r}},g9:function({isDarkMode:e}){return e?"dark:invert dark:hue-rotate-180":"bg-white"},prepareSvgForThumbnail:function(e){try{if("u"<typeof DOMParser)return e;let t=l(e),r=new DOMParser().parseFromString(t,"image/svg+xml").documentElement;if(!r||"parsererror"===r.tagName||"svg"!==r.tagName.toLowerCase())return e;let n=r.getAttribute("viewBox"),a=r.getAttribute("width")??"",i=r.getAttribute("height")??"",o=!a||!i||a.includes("%")||i.includes("%");if(n&&o){let e=n.split(/[\s,]+/).map(e=>Number.parseFloat(e));if(4===e.length&&e[2]>0&&e[3]>0){r.setAttribute("width",String(e[2])),r.setAttribute("height",String(e[3]));let t=r.getAttribute("style");if(t){let e=t.replace(/(^|;)\s*(?:max-|min-)?(?:width|height)\s*:[^;]*/gi,"").replace(/^;+|;+$/g,"").trim();e?r.setAttribute("style",e):r.removeAttribute("style")}}}return r.querySelectorAll("script").forEach(e=>e.remove()),r.querySelectorAll("*").forEach(e=>{for(let t of Array.from(e.attributes))/^on/i.test(t.name)&&e.removeAttribute(t.name)}),r.querySelectorAll('iframe, object, embed, link[rel="import"]').forEach(e=>e.remove()),r.querySelectorAll("a").forEach(e=>{e.removeAttribute("href"),e.removeAttribute("target"),e.removeAttribute("xlink:href"),e.removeAttributeNS("http://www.w3.org/1999/xlink","href")}),new XMLSerializer().serializeToString(r)}catch{return e}},uZ:function(e){try{let t=new DOMParser().parseFromString(l(e),"image/svg+xml").documentElement;if("svg"!==t.tagName)return u(e)??{width:null,height:null};let r=null,n=null,a=t.getAttribute("viewBox");if(a){let e=a.split(/[\s,]+/).map(e=>Number.parseFloat(e));4===e.length&&e[2]>0&&e[3]>0&&(r=e[2],n=e[3])}if(!r||!n){let e=t.getAttribute("width"),a=t.getAttribute("height");e&&a&&(r=Number.parseFloat(e),n=Number.parseFloat(a))}if(r&&n&&r>0&&n>0)return{width:Math.min(r,1e4),height:Math.min(n,1e4)}}catch(e){}let t=u(e);return t||{width:null,height:null}},xC:function(e){if([...e.matchAll(/<\?xml[^>]*\?>/g)].length>1)return e;let t=new DOMParser,r=l(e),n=t.parseFromString(r,"image/svg+xml").documentElement;if("parsererror"===n.tagName||"svg"!==n.tagName.toLowerCase()||"svg"!==n.tagName||"function"!=typeof n.querySelector)return e;try{n.querySelectorAll("script").forEach(e=>e.remove()),n.querySelectorAll("[onclick]").forEach(e=>{let t=(e.getAttribute("onclick")??"").match(/window\.open\(['"`]([^'"`]+)['"`]\)/);t?.[1]&&!e.hasAttribute("data-mermaid-url")&&e.setAttribute("data-mermaid-url",t[1])}),[n,...Array.from(n.querySelectorAll("*"))].forEach(e=>{for(let t of Array.from(e.attributes))/^on/i.test(t.name)&&e.removeAttribute(t.name)}),n.querySelectorAll('iframe, object, embed, link[rel="import"]').forEach(e=>e.remove()),n.querySelectorAll("*").forEach(e=>{e.hasAttribute("srcdoc")&&e.removeAttribute("srcdoc"),("OBJECT"===e.tagName||"EMBED"===e.tagName)&&e.hasAttribute("data")&&e.removeAttribute("data")});let e={"sans-serif":"Helvetica, sans-serif",serif:"Times, serif",monospace:"Courier, monospace"};n.querySelectorAll("[font-family]").forEach(t=>{let r=t.getAttribute("font-family");if(r){let n=r.trim().toLowerCase().replace(/['"]/g,"");e[n]&&t.setAttribute("font-family",e[n])}});let t=n.getAttribute("style");if(t){let e=t.replace(/background\s*:\s*#[0-9A-Fa-f]{3,6};?/i,"");n.setAttribute("style",e.trim())}let r=n.querySelector('svg > g#graph0 > polygon:first-of-type[fill="white"]');r&&r.setAttribute("fill","transparent");let a=n.querySelector('svg > rect:first-of-type[fill="white"]:empty');a&&!a.hasChildNodes()&&a.setAttribute("fill","transparent");let i=n.querySelector('svg > rect:first-of-type[fill="#ffffff"][x="0"][y="0"]');if(i&&!i.hasChildNodes()&&i.setAttribute("fill","transparent"),!("container"===n.getAttribute("id")||n.hasAttribute("aria-roledescription")||null!==n.querySelector(".edgeLabel, .nodeLabel, .cluster"))){let e=n.querySelector("svg#d2-svg > rect:first-of-type")||n.querySelector("svg#d2-svg rect[fill]")||n.querySelector("svg rect[fill]:first-of-type");if(e){let t=e.getAttribute("fill");if(t&&"#08427B"!==t){e.setAttribute("fill","transparent");let t=e.getAttribute("style"),r=t?`${t.replace(/;\s*$/,"")}; `:"";e.setAttribute("style",`${r}fill: transparent !important`)}}}n.querySelector("svg#d2-svg");let l=new Set(["segoe ui","helvetica","times","times new roman","georgia","palatino","courier","cmr10","cmbx12","source sans pro"]);return n.querySelectorAll("style").forEach(e=>{let t=e.textContent;if(!t||!(t.includes("data:")||[...t.matchAll(o)].some(e=>c(e[0]))))return;let r=new Set;if([...t.matchAll(o)].forEach(e=>{if(!c(e[0]))return;let t=e[0].match(/font-family:\s*['"]?([^;'"}\n]+)['"]?/i);t&&r.add(t[1].trim())}),0===r.size)return;let n=t.replace(o,e=>c(e)?"":e),a=!1;r.forEach(e=>{if(l.has(e.toLowerCase())||!/^d2-[a-f0-9]+-font/i.test(e))return;a=!0;let t=e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");n=n.replace(RegExp(`font-family:\\s*['"]?${t}['"]?`,"gi"),'font-family: "Source Sans Pro", Helvetica, sans-serif')}),a&&(n=n.replace(/((?:^|[{}])\s*svg\s*\{[^}]*)font-size\s*:\s*[^;]+;?\s*/gm,"$1")),e.textContent=n}),new XMLSerializer().serializeToString(n).replace(/(<style[^>]*>)\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*(<\/style>)/g,"$1$2$3").replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/gi,(e,t,r,n)=>`${t}${r.replace(/@import[\s\S]*?;/gi,"").replace(/url\(\s*(['"]?)(?!#)[^)]+\1\s*\)/gi,"")}${n}`)}catch(t){return e}}})},32111(e,t,r){var n=r(86028),a=r(62171),i=r(32420),l=r(97924);class o extends Error{constructor(e){super(e),this.name="DiagramSourceRejectedError"}}class s extends Error{constructor(e){super(e),this.name="DiagramRenderTimeoutError"}}class c extends Error{constructor(e){super(e),this.name="DiagramEngineUnavailableError"}}(0,n.Rb)({DiagramSourceRejectedError:o,DiagramRenderTimeoutError:s,DiagramEngineUnavailableError:c});let d={mermaid:1e5,plantuml:1e5,graphviz:4e4,vega:8e4,vegalite:8e4,dbml:4e4},u={mermaid:["mermaid"],plantuml:["plantuml","c4plantuml"],graphviz:["graphviz"],vega:["vega"],vegalite:["vegalite"],dbml:["dbml"]},m=new Set(["mermaid","graphviz","vega","vegalite","dbml","plantuml"]),h=new Set(["plantuml"]),g=new Set(["graphviz","dbml","plantuml"]),f=[...g],p=Object.fromEntries(Object.entries(u).flatMap(([e,t])=>t.map(t=>[t,e])));function b(e,t){let r;return Promise.race([e,new Promise((e,n)=>{r=setTimeout(()=>n(new s(`The ${t} diagram took too long to draw.`)),2e4)})]).finally(()=>{r&&clearTimeout(r)})}Object.keys(p),Object.entries(u).filter(([e])=>h.has(e)).flatMap(([,e])=>e),Object.entries(u).filter(([e])=>m.has(e)).flatMap(([,e])=>e);class w extends Error{denial;constructor(e){super(`browser-local rendering declined on this page: ${e}`),this.name="LocalRenderBudgetError",this.denial=e}}r.d(t,{},{DF:w,N6:function(e){let t=e.language?.toLowerCase();if(!t)return null;let r=p[t];return r?e.isZeroEgress?r:e.forceRenderService||h.has(r)&&!function(){try{return!0}catch{return!1}}()?null:e.localRenderingEnabled?r:null:null},Xv:o,b3:s,sE:function(e){return m.has(e)},tn:f,uQ:c,xm:async function(e,t,s={}){if(!t||!t.trim())throw new o("The diagram is empty.");let u=d[e];if(t.length>u)throw new o(`This diagram is too large to draw in the browser (${t.length.toLocaleString()} characters, limit ${u.toLocaleString()}).`);var m=e;if(g.has(m)&&!(0,l.O)())throw new c(`${"dbml"===m?"DBML":"plantuml"===m?"PlantUML":"Graphviz"} diagrams are drawn with WebAssembly, which this browser will not run — it is usually turned off by a browser or company policy. Mermaid, BPMN, DMN, Excalidraw and draw.io diagrams are unaffected.`);let h=async()=>{let n=s.claimEngineBudget?.();if(n)throw new w(n);let l=Date.now();try{return await function(e,t){switch(e){case"mermaid":return b((0,a.$)(t),e);case"plantuml":return b((0,i.b$)(t),e);case"graphviz":return(async()=>{let{renderGraphvizToSvg:n}=await r.e(40707).then(r.bind(r,98510));return b(n(t),e)})();case"vega":case"vegalite":return(async()=>{let{renderVegaToSvg:n}=await r.e(94583).then(r.bind(r,84778));return b(n(t,"vegalite"===e),e)})();case"dbml":return(async()=>{let{renderDbmlToSvg:n}=await r.e(10977).then(r.bind(r,87e3));return b(n(t),e)})()}}(e,t)}finally{s.onLocalEngineCost?.(Date.now()-l)}},f=()=>(0,n.cM)({class:g.has(e)?"render.wasm":"render.heavy",hint:e,priority:s.priority,viewportRank:s.viewportRank,page:s.page},h);return(0,n.y3)(e)&&(0,n.uO)((0,n.iC)(e))?(0,n.hg)({engineId:e,source:t,darkMode:!1,engineVersion:n.kh,language:e},f,{priority:s.priority,viewportRank:s.viewportRank,page:s.page}):f()}})},62171(e,t,r){r.d(t,{D:()=>c,$:()=>u});let n={startOnLoad:!1,securityLevel:"strict",layout:"dagre",look:"classic",fontFamily:'"Trebuchet MS", verdana, arial, sans-serif',gantt:{useWidth:584},flowchart:{wrappingWidth:200,minNodeWidth:0},state:{wrappingWidth:200,minNodeWidth:0}},a="capable-mermaid-measure",i="capable-mermaid-measure-css",l=`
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
`,o=Promise.resolve(),s=null;class c extends Error{constructor(e){super(e),this.name="MermaidSyntaxError"}}let d=0;async function u(e){var t;let u,m=await (!s&&(s=Promise.all([r.e(56364),r.e(66202),r.e(49742),r.e(46185),r.e(97196)]).then(r.bind(r,84974)).then(e=>e.default??e).catch(e=>{throw s=null,e})),s);return t=()=>(async function(e,t){let r;e.initialize({...n,theme:"default"});try{await e.parse(t)}catch(e){throw new c(e instanceof Error?e.message:"Invalid mermaid syntax")}d+=1;let o=`capable-mermaid-${d}`,s=function(){try{if("u"<typeof document||!document.body)return;if(!document.getElementById(i)){let e=document.createElement("style");e.id=i,e.textContent=l,(document.head??document.body).appendChild(e)}let e=document.createElement("div");return e.className=a,e.setAttribute("aria-hidden","true"),document.body.appendChild(e),e}catch{return}}();try{({svg:r}=await e.render(o,t,s))}catch(e){throw new c(e instanceof Error?e.message:"Mermaid failed to render this diagram")}finally{s?.remove(),document.getElementById(`d${o}`)?.remove(),document.getElementById(o)?.remove()}return function(e){try{let t=/<svg\b[^>]*>/i.exec(e)?.[0];if(!t)return e;let r=e=>RegExp(`\\s${e}="([^"]*)"`).exec(t)?.[1]??"",n=t,a=(e,t)=>{let r=RegExp(`(\\s${e}=")[^"]*"`);n=r.test(n)?n.replace(r,(e,r)=>`${r}${t}"`):n.replace(/^<svg/i,()=>`<svg ${e}="${t}"`)},i=r("viewBox"),l=r("width"),o=r("height"),s=!l||!o||l.includes("%")||o.includes("%");if(i&&s){let e=i.split(/[\s,]+/).map(e=>Number.parseFloat(e));4===e.length&&(e[2]??0)>0&&(e[3]??0)>0&&(a("width",String(e[2])),a("height",String(e[3])))}let c=r("style");if(c){let e=c.replace(/(^|;)\s*(?:max-|min-)?(?:width|height)\s*:[^;]*/gi,"").replace(/^;+|;+$/g,"").trim();e?a("style",e):n=n.replace(/\sstyle="[^"]*"/,"")}return n===t?e:e.replace(t,()=>n)}catch{return e}}(r)})(m,e),u=o.then(t,t),o=new Promise(e=>{let t=setTimeout(e,3e4),r=()=>{clearTimeout(t),e()};u.then(r,r)}),u}},81194(e,t,r){let n=[{id:"flowchart",label:"Flowchart",match:/^(?:flowchart|graph)\b/},{id:"sequence",label:"Sequence diagram",match:/^sequenceDiagram\b/},{id:"class",label:"Class diagram",match:/^classDiagram(?:-v2)?\b/},{id:"state",label:"State diagram",match:/^stateDiagram(?:-v2)?\b/},{id:"er",label:"Entity relationship diagram",match:/^erDiagram\b/},{id:"pie",label:"Pie chart",match:/^pie\b/},{id:"gantt",label:"Gantt chart",match:/^gantt\b/}];function a(e){let t=function(e){if(!e)return"";let t=e.replace(/^\uFEFF/,"").split(/\r?\n/),r=0,n=e=>""===e||e.startsWith("%%");for(;r<t.length&&""===(t[r]??"").trim();)r+=1;if("---"===(t[r]??"").trim()){for(r+=1;r<t.length&&"---"!==(t[r]??"").trim();)r+=1;r+=1}let a=Math.min(t.length,r+200);for(;r<a;r+=1){let e=(t[r]??"").trim();if(!n(e))return e}return""}(e);if(!t)return null;for(let e of n)if(e.match.test(t))return e.id;return null}r.d(t,{},{Mx:function(e,t){return e?.toLowerCase()==="mermaid"&&null!==a(t)},j$:a})},32420(e,t,r){r.d(t,{Jl:()=>A,b$:()=>E});let n=`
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
`,a=/^[ \t]*skin[ \t]+rose[ \t]*$/i,i=/^[ \t]*(?:$|'|@start\w*|!|skinparam\b)/i,l=/^[ \t]*\/'/,o=/'\/[ \t]*$/;function s(e){let t="u"<typeof document?null:document.baseURI;if(!t)return e;try{return new URL(e,t).href}catch{return e}}let c=/^([ \t]*)!include(?:sub)?[ \t]+<([^>]+)>[ \t]*$/,d=/^([ \t]*)!include(?:sub)?[ \t]+([A-Za-z0-9_.-]+\.puml)[ \t]*$/,u={awslib:"awslib14",material:"material2.1.19",material2:"material2.1.19",material7:"material7.4.47",bootstrap:"bootstrap1.13.1"},m={aws:"not bundled (108MB of sprites) — use the awslib icons instead",awslib10:"not bundled — use awslib",awslib20:"not bundled (6.9MB) — use awslib",ibm:"not bundled (17.3MB, 8,384 files)","material7.4.47":"not bundled (9,116 files) — use material","bootstrap1.12.1":"not bundled — use bootstrap"},h="plantuml/stdlib/",g=new Map,f=null,p=async e=>{let t=await fetch(s(e),{cache:"force-cache"});if(!t.ok)throw Error(`HTTP ${t.status}`);return t.json()};function b(e){let t=g.get(e);!t&&(t=p(`${h}${e.replace(/[^A-Za-z0-9._-]/g,"_")}.json`).then(e=>e&&"object"==typeof e?e:null).catch(()=>null),g.set(e,t));return t}function w(e,t){return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0}function y(e){let t=e.trim().replace(/^\/+/,""),r=t.indexOf("/"),n=-1===r?t:t.slice(0,r),a=-1===r?"":t.slice(r+1);return{dir:w(u,n.toLowerCase())??n,key:(a||n).replace(/\.puml$/,"")}}function x(e,t){if(Object.prototype.hasOwnProperty.call(t,e))return e;let r=e.toLowerCase();return Object.keys(t).find(e=>e.toLowerCase()===r)??e}let v=new WeakMap;function k(e,t){if(Object.prototype.hasOwnProperty.call(e,t))return e[t];let r=v.get(e);if(!r){for(let t of(r=new Map,Object.keys(e)))r.has(t.toLowerCase())||r.set(t.toLowerCase(),t);v.set(e,r)}let n=r.get(t.toLowerCase());return void 0===n?void 0:e[n]}function S(e,t,r){return`${e}' [Capable] unresolved include <${t}>: ${r}`}let C=/^([^$<>]+)\/\$([A-Za-z_]\w*)$/,j=null;class A extends Error{constructor(e){super(e),this.name="PlantumlSyntaxError"}}let $=["Fatal parsing error","cannot include","Syntax Error?","An error has occured"];async function E(e){var t;let r,u,g,v=await (!j&&(j=(async()=>{var e;await (e=s("plantuml/viz-global.js"),new Promise((t,r)=>{if("u"<typeof document)return void r(Error("PlantUML scripts can only load in a browser"));if(document.querySelector(`script[data-capable-plantuml="${e}"]`))return void t();let n=document.createElement("script");n.src=e,n.async=!1,n.dataset.capablePlantuml=e,n.onload=()=>t(),n.onerror=()=>r(Error(`Failed to load PlantUML script ${e}`)),document.head.appendChild(n)}));let t=s("plantuml/plantuml.js"),r=await import(t);if("function"!=typeof r.renderToString)throw Error("PlantUML module loaded but exposed no renderToString");return r})().catch(e=>{throw j=null,e})),j),{source:E,unresolved:M}=await async function(e){if(!e||!/^[ \t]*!include/m.test(e))return{source:e,unresolved:new Map};let t={unresolved:new Map,index:await (!f&&(f=p(`${h}index.json`).then(e=>e&&"object"==typeof e?e:{}).catch(()=>({}))),f),expandedChars:0,bodies:new Map};return{source:await async function e(t,r,n,a,i){if(r>24)return t;let l=t.split(/\r\n|\r|\n/),o=[];for(let s of l){let l=s.match(c),u=l?null:s.match(d);if(!l&&!u){o.push(s);continue}let h=(l??u)[1]??"",g=a??"C4",f=(l?l[2]:`${g}/${u[2]}`).trim();if(f.includes("$")){let l=await async function(t,r,n,a,i,l,o){let s=t.match(C);if(!s)return null;let[,c,d]=s,u=x(y(`${c}/x`).dir,i.index),m=await b(u);if(!m)return null;let h=y(`${c}/x`).key.replace(/x$/,""),g=[...new Set([...n.matchAll(/"([A-Za-z0-9_-]+)"/g)].map(e=>e[1]))].filter(e=>"string"==typeof k(m,`${h}${e}`));if(0===g.length)return null;let f=[];for(let[t,n]of g.entries())f.push(`${r}!${0===t?"if":"elseif"} ($${d} == "${n}")`),f.push(await e(`${r}!include <${c}/${n}>`,a,i,l,o));return f.push(`${r}!endif`),f.join("\n")}(f,h,t,r,n,a,i);o.push(l??s);continue}let p=f.indexOf("!"),v=-1===p?null:f.slice(p+1),j=-1===p?f:f.slice(0,p),A=v?`${j}!${v}`:j;if(i.includes(A)){o.push(`${h}' [Capable] include cycle broken: ${A}`);continue}let $=y(j),E=x($.dir,n.index),{key:M}=$,F=w(m,E.toLowerCase());if(F){n.unresolved.set(j,F),o.push(S(h,j,F));continue}let L=await b(E);if(!L){let e=Object.prototype.hasOwnProperty.call(n.index,E)?"library archive failed to load":`unknown library "${E}"`;n.unresolved.set(j,e),o.push(S(h,j,e));continue}let z=k(L,M)??k(L,`${M}/${M.split("/").pop()}`);if("string"!=typeof z){let e=`"${M}" is not in the bundled ${E} subset`;n.unresolved.set(j,e),o.push(S(h,j,e));continue}let N=`${E}
${M}
${v??""}`,R=n.bodies.get(N);if(void 0===R){let e=z.split(/\r\n|\r|\n/).filter(e=>!/^[ \t]*@(?:start|end)uml\b/.test(e)).join("\n");R=v?function(e,t){let r=e.split(/\r\n|\r|\n/),n=[],a=!1;for(let e of r){let r=e.match(/^[ \t]*!startsub[ \t]+(\S+)/);if(r){a=r[1]===t;continue}if(/^[ \t]*!endsub\b/.test(e)){a=!1;continue}a&&n.push(e)}return n.length?n.join("\n"):e}(e,v):e,n.bodies.set(N,R)}if(n.expandedChars+R.length>4e6){let e="includes expand past the browser limit";n.unresolved.set(j,e),o.push(S(h,j,e));continue}n.expandedChars+=R.length,o.push(await e(R,r+1,n,E,[...i,A]))}return o.join("\n")}(e,0,t,null,[]),unresolved:t.unresolved}}(e),F=await (g=(t=function(e){let t=e.split("\n"),r=!1;for(let e=0;e<t.length;e++){let s=t[e].replace(/\r$/,"");if(r){o.test(s)&&(r=!1);continue}if(l.test(s)){r=!o.test(s.replace(l,""));continue}if(a.test(s))return t[e]=`<style>${n}</style>${t[e].endsWith("\r")?"\r":""}`,t.join("\n");if(!i.test(s))break}return e}(E),/^[ \t]*@start\w+/m.test(t)?t:`@startuml
${t}
@enduml`).split(/\r\n|\r|\n/),new Promise((e,t)=>{try{v.renderToString(g,t=>e(t),e=>t(new A(e||"Invalid PlantUML syntax")))}catch(e){t(e instanceof Error?e:Error(String(e)))}}));if(!F||!F.includes("<svg"))throw new A("PlantUML did not produce an SVG for this diagram");let L=(r=(F.match(/<text[^>]*>([\s\S]*?)<\/text>/g)??[]).map(e=>e.replace(/<[^>]*>/g,"")).join(" "),(u=$.find(e=>r.includes(e)))?r.replace(/PlantUML version[^[]*\[[^\]]*\]/,"").replace(/\s+/g," ").trim()||u:null);if(L){if(M.size){let e=[...M.entries()].map(([e,t])=>`<${e}> - ${t}`).join("; ");throw new A(`Could not resolve ${1===M.size?"an include":"includes"}: ${e}`)}throw new A(L)}return function(e){try{if("u"<typeof DOMParser)return e;let t=new DOMParser().parseFromString(e,"image/svg+xml").documentElement;if(!t||"parsererror"===t.tagName||"svg"!==t.tagName.toLowerCase())return e;let r=t.getAttribute("viewBox"),n=t.getAttribute("width")??"",a=t.getAttribute("height")??"",i=!n||!a||n.includes("%")||a.includes("%");if(r&&i){let e=r.split(/[\s,]+/).map(e=>Number.parseFloat(e));4===e.length&&e[2]>0&&e[3]>0&&(t.setAttribute("width",String(e[2])),t.setAttribute("height",String(e[3])))}let l=t.getAttribute("style");if(l){let e=l.replace(/(^|;)\s*(?:max-|min-)?(?:width|height)\s*:[^;]*/gi,"").replace(/^;+|;+$/g,"").trim();e?t.setAttribute("style",e):t.removeAttribute("style")}return new XMLSerializer().serializeToString(t)}catch{return e}}(F)}},97924(e,t,r){let n=null,a=Uint8Array.of(0,97,115,109,1,0,0,0);r.d(t,{},{O:function(){if(null!==n)return n;try{n="object"==typeof WebAssembly&&"function"==typeof WebAssembly.validate&&WebAssembly.validate(a)}catch{n=!1}return n}})},632(e,t,r){r.d(t,{u:()=>f});var n=r(39955),a=r(58682),i=r(86028),l=r(25449);let o=Object.freeze({svg:"",engineId:"graphviz",engineVersion:""});function s(){return Promise.resolve(o)}let c=0;function d(){return c+=1,`broker-port:${c.toString(36)}`}function u(e,t){return(0,l.TR)({id:d(),kind:e},t)}function m(e,t,r){return(0,l.Py)({id:d(),kind:e},t,r)}let h=new WeakMap,g=0;function f(){let e;e=(0,n.Lw)(),(0,a.useEffect)(()=>{if(e){var t;let r;return t=function(e){let t,r=h.get(e);if(r)return r;let n=(t=new Map,{get rung(){return e.rung},get laneFlags(){return e.laneFlagsSnapshot??null},async render(t,r){let n=await e.request("render.diagram",t,{fallback:s,deadlineMs:r.deadlineMs,priority:r.priority,page:r.page,dedupeKey:r.dedupeKey,onAck:r.onAck});return"controller"===n.from&&n.result!==o?m("render.diagram",n.result,n.served??"fresh"):u("render.diagram",n.refusal??"unsupported")},async admit(r,n){let a=e.admit;if("function"!=typeof a)return u("schedule.slot","unsupported");let i=await a.call(e,r.class,{priority:n.priority,deadlineMs:n.deadlineMs,hint:r.hint,page:n.page,rank:n.viewportRank,...!0===r.noQueue?{noQueue:!0}:{}});if(!i.admitted||!i.ticket){var o;return i.release(),u("schedule.slot","timeout"===(o=i.reason)?"timeout":"disabled"===o?"unsupported":"error"===o?"failed":"busy")}return t.set(i.ticket,i),m("schedule.slot",{ticket:i.ticket,leaseMs:l.Ni.slotLeaseMs,waitedMs:i.waitedMs},"fresh")},release(e){let r=t.get(e);if(r){t.delete(e);try{r.release()}catch{}}}});return h.set(e,n),n}(e),g+=1,(0,i.HZ)(t),r=!1,()=>{r||(r=!0,0===(g=Math.max(0,g-1))&&(0,i.bf)()===t&&(0,i.HZ)(null))}}},[e])}},16334(e,t,r){var n=r(31542),a=r(19296),i=r(60072);function l(){let{settings:e,isError:t,isSettled:r}=(0,i.k)();return(0,n.Rd)()||t?"off":r?(0,a.n1)(e)?"on":"off":"pending"}r.d(t,{},{a:function(){return"on"===l()},g:l})},51776(e,t,r){var n=r(25436),a=r(58682),i=r(35933),l=r(60072);function o(){let{settings:e,isError:t,isSettled:r}=(0,l.k)(),o=(0,a.useRef)(Date.now()),s=(0,a.useRef)(null),c=(0,i.R)({settings:e,isError:t,isSettled:r});return(0,a.useEffect)(()=>{if("pending"===c||s.current===c)return;let e=s.current;s.current=c,(0,n.xq)("diagram.lane.decided",{state:c,waitedMs:Math.round(Date.now()-o.current),decidedBy:t?"settings-error":"settings",...null===e?{}:{correctedFrom:e}})},[c,e,t]),c}r.d(t,{},{k:function(){return"on"===o()},s:o})},40425(e,t,r){var n=r(24076),a=r(72604),i=r(31542);let l=["drawio","excalidraw",...r(67921).F];function o(e){if((0,i.L)(e))throw Error(`Pinned ${e} diagrams are drawn in the browser`)}let s=(e,t,r)=>{let n=new URLSearchParams;n.set("token",e),t&&r&&n.set("download",r);let a=n.toString();return a?`?${a}`:""};r.d(t,{},{OY:({download:e,filename:t,forcePost:r,jwt:i,lang:l,value:c,serverSide:d})=>{let u,m,h;o(l);let g=d?(0,n.kf)():(0,n.H8)(),f=new Headers,p="GET",b=!1;try{(h=(0,a.I)(c)).length<4300&&(b=!0)}catch(e){}return b&&h&&!r?u=`${g}/${l}/svg/${h}${s(i,e,t)}`:(m={diagram_source:c,diagram_type:l,output_format:"svg"},u=`${g}/${l}/svg${s(i,e,t)}`,p="POST",f.append("content-type","application/json")),{url:u,payload:m,method:p,headers:f}},e7:function(e){return!(0,i.L)(e)&&!(e&&l.includes(e))},z1:({download:e,filename:t,jwt:r,lang:i,value:l,forcePost:c})=>{if(o(i),!(l.length>1024e3))try{let o=(0,a.I)(l);return`${(0,n.H8)()}/${i}/svg/${o}${s(r,e,t)}`}catch(e){return}}})},34533(e,t,r){var n=r(58682);let a=()=>!("u"<typeof document)&&("dark"===document.documentElement.getAttribute("data-color-mode")||document.body?.getAttribute("data-color-mode")==="dark"||document.documentElement.classList.contains("dark")||document.body?.classList.contains("dark")===!0);r.d(t,{},{D:()=>{let[e,t]=(0,n.useState)(a);return(0,n.useEffect)(()=>{if("u"<typeof document)return;let e=()=>t(a());e();let r=new MutationObserver(e);return r.observe(document.documentElement,{attributes:!0,attributeFilter:["data-color-mode","class"]}),document.body&&r.observe(document.body,{attributes:!0,attributeFilter:["data-color-mode","class"]}),()=>r.disconnect()},[]),e}})}}]);