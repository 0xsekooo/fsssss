"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="e1fbb197-96ea-4256-9d3f-581423d0ea1a",e._sentryDebugIdIdentifier="sentry-dbid-e1fbb197-96ea-4256-9d3f-581423d0ea1a")}catch(e){}(globalThis.rspackChunkjira_diagrams||=[]).push([[3829],{63756(e,t,r){r.d(t,{Xp:()=>O,Kr:()=>R,FL:()=>L,DJ:()=>A});var a=r(26706),o=r(32814),s=r(99176),i=r(21187),n=r(68050),l=r(7153),c=r(65295),u=r(68900),d=r(45553),m=r(12411),g=r(58682),h=r(2542),f=r(13291),p=r(84766),b=r(88671),x=r(87451),y=r(13040),w=r(70708),j=r(29039),v=r(36269);let N=h.Go?.formatting?.messageCollection??[];var S=r(98902),k=r(28316),C=r(69704),I=r(84249);let T=({macros:e,onMacroSelect:t,isLoading:r})=>{if(0===e.length&&r)return(0,a.jsx)(S.e,{label:"Loading macros",groups:2,cards:6,gridClassName:I.x,lines:2});if(0===e.length)return(0,a.jsxs)("div",{className:"col-span-full flex flex-col items-center justify-center py-12 text-center",children:[(0,a.jsx)(w.I,{icon:C.Mj,size:"2xl",className:"text-muted-foreground mb-4 opacity-50"}),(0,a.jsx)("h3",{className:"text-lg font-semibold text-foreground mb-2",children:"No macros found"}),(0,a.jsx)("p",{className:"text-sm text-muted-foreground max-w-md",children:"No macros match your search. Try adjusting your search terms or browse all available options."})]});let o=Object.values(e.reduce((e,t)=>(e[t.category]||(e[t.category]={category:t.category,color:t.categoryColor,macros:[]}),e[t.category].macros.push(t),e),{}));return(0,a.jsx)("div",{className:"space-y-4 select-none",children:o.map(e=>(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsxs)("div",{className:"flex items-center gap-3",children:[(0,a.jsx)("div",{className:(0,x.cn)("w-1 h-6 rounded-full",{"bg-blue-400":"blue"===e.color,"bg-green-400":"green"===e.color,"bg-purple-400":"purple"===e.color,"bg-red-400":"red"===e.color,"bg-orange-400":"orange"===e.color,"bg-yellow-400":"yellow"===e.color,"bg-gray-400":"gray"===e.color,"bg-pink-400":"pink"===e.color,"bg-teal-400":"teal"===e.color,"bg-indigo-400":"indigo"===e.color,"bg-slate-400":"slate"===e.color})}),(0,a.jsx)("h2",{className:"text-xl font-semibold text-foreground",children:e.category}),(0,a.jsx)("div",{className:"flex-1 h-px bg-border"})]}),(0,a.jsx)("div",{className:I.x,children:e.macros.map(e=>(0,a.jsx)(k.P,{id:`macro-${e.id}`,variant:"text",title:e.title,description:e.subtitle,leading:(0,a.jsx)(w.I,{icon:e.icon,size:"lg",className:"flex-shrink-0"}),onClick:()=>t(e.id)},e.id))})]},e.category))})};function M({macros:e,onMacroSelect:t,isLoading:r}){return(0,a.jsxs)("div",{className:"w-full p-8 transition-opacity duration-200",children:[(0,a.jsx)(T,{macros:e,onMacroSelect:t,isLoading:r}),r&&e.length>0&&(0,a.jsx)(S.e,{label:"Loading more macros",className:"pt-4",cards:4,gridClassName:I.x,lines:2})]})}let $={collaboration:"blue",content:"green",formatting:"purple",tools:"gray",layout:"orange",media:"purple",reference:"blue",data:"orange",integration:"teal",automation:"indigo",analytics:"yellow",security:"red",default:"slate"},E={id:"conf-macros-help",title:"Getting started",content:(0,a.jsx)(function(){let{openUrl:e}=(0,p.wC)(),{currentSize:t,isAboveBreakpoint:r}=(0,b.l)({breakpoint:"md"}),o=(0,g.useMemo)(()=>N[new Date().getMinutes()%N.length],[]),s=(0,g.useMemo)(()=>{switch(t){case"xs":case"sm":return 3;default:return 2}},[t]);return(0,a.jsx)("div",{className:"h-full overflow-y-auto select-none",children:(0,a.jsxs)("div",{className:"flex flex-col items-center justify-center gap-3 px-6 py-4 min-h-full",children:[(0,a.jsx)(j.HB,{animation:"macrosIntro"}),(0,a.jsx)("h2",{className:"text-xl font-bold",children:"Welcome to Capable Formatting"}),(0,a.jsx)("p",{className:"text-sm text-center max-w-[40rem] mb-4",children:o}),(0,a.jsx)(f.w,{catalog:"conf-formatting-help",className:(0,x.cn)("flex flex-row justify-center [&>*]:max-w-full",r?"max-w-[680px]":"max-w-[21rem]"),itemsPerPage:s}),(0,a.jsxs)(y.$,{variant:"default",size:"sm",onClick:()=>e?.("https://help.gocapable.com/macros/"),className:"flex items-center gap-2 mt-4",children:[(0,a.jsx)("div",{children:"View full documentation"}),(0,a.jsx)(w.I,{icon:v.dm,size:"sm"})]})]})})},{})},L={id:"macros-catalogue-getting-started",title:"Getting started",description:"Learn how to get started with Macros",icon:{icon:d.rC,color:"yellow"},view:{type:"custom",view:E.content}};function O({query:e,onQueryChange:t}){let{categories:r,isLoading:u}=(0,o.l)(),{setSelectedSection:d}=(0,i.Je)(),m=(e??"").trim().toLowerCase(),h=(0,g.useMemo)(()=>{let e=[];return r.forEach((t,r)=>{t.filter(e=>{if(!1===e.isVisible)return!1;if(!m)return!0;let t=(e.title??"").toLowerCase(),r=(e.subtitle??"").toLowerCase();return t.includes(m)||r.includes(m)}).forEach(t=>{e.push({...t,category:(0,c.Zr)(r),categoryColor:$[r]||$.default})})}),e},[r,m]);return(0,a.jsxs)("div",{className:"flex flex-col h-full min-h-0 max-h-full",children:[(0,a.jsx)(n.Y,{left:(0,a.jsx)("div",{className:"flex items-center gap-2 w-full min-w-0",children:(0,a.jsx)(l.l,{autoHide:!1,placeholder:"Search macros",query:e,onChange:t,className:"w-full !max-w-full"})})}),(0,a.jsx)(s.O,{}),(0,a.jsx)("div",{className:"flex-1 min-h-0 overflow-auto [scrollbar-gutter:stable]",children:(0,a.jsx)(M,{macros:h,onMacroSelect:d,isLoading:u})})]})}let R={id:"macros-catalogue-all",title:"All macros",description:"All available macros",icon:{icon:u.faGrid,color:"lightgray"},view:{type:"custom",view:(0,a.jsx)("div",{children:"placeholder"})}},A={id:"macros-catalogue-pinned",title:"Pinned",description:"Your pinned macros",icon:{icon:m.vJ},defaultExpanded:!0}},35245(e,t,r){r.d(t,{p:()=>e3});var a=r(26706),o=r(32814),s=r(66305),i=r(68553),n=r(32914),l=r(17575),c=r(13537),u=r(26274),d=r(62546),m=r(56622),g=r(56604),h=r(83743),f=r(39582),p=r(28533),b=r(546),x=r(92900),y=r(76242),w=r(15908),j=r(15524),v=r(13040),N=r(70708),S=r(95022),k=r(55936),C=r(76859),I=r(9008),T=r(41736),M=r(87529),$=r(56053),E=r(12411),L=r(39185),O=r(44223),R=r(1327),A=r(40070),P=r(58682),_=r(63756),D=r(40603);let z={"cf-mc-grid":"Cards – visual cards with title, description, image, background color, text color","cf-mc-button":"Buttons – clickable buttons with title, icon, style variant (default/success/warning/destructive/outline/secondary/ghost/link)","cf-mc-banner":"Banner – hero slides with title text, body text, button text, image, link, text color","cf-mc-element":"Animated banner – a single polished animated hero banner (no images needed): eyebrow label, title, subtitle, optional call-to-action button, with a chosen animated background style, colour theme, and animation speed","cf-mc-gallery":"Gallery – image gallery with images (src, alt text), display mode (masonry/carousel), height, column mode (responsive/fixed), image fit (cover/contain), caption toggle","cf-mc-stepper":"Progress Tracker – step-by-step tracker with titled steps","cf-mc-colors":"Color Palette – named color swatches with hex values, display as box or table","cf-mc-code":"Code Viewer – syntax-highlighted code block with language and theme","cf-mc-latex":"LaTeX – rendered math equation with alignment and font size","cf-mc-qr":"QR Code – QR code from a URL with optional title","cf-mc-progress":"Progress Bar – progress bar with percentage, height, color","cf-mc-status-badge":"Status Badge – inline status indicators with colored labels","cf-mc-html":"HTML – custom HTML content (supports Tailwind CSS classes)","cf-mc-diff":"Diff – side-by-side text comparison with before and after","cf-mc-countdown":"Countdown – a live countdown or count-up timer to a date and time, with a style (tiles/digital/rings/minimal), size, units and an optional title","cf-mc-anim":"Animation – Lottie animation from predefined set","cf-mc-bg":"Background – decorative background with image, colors, text alignment, opacity","cf-mc-tooltip":"Tooltip – info icon with tooltip text content","cf-mc-compare":"Compare – side-by-side image comparison slider"},J=new Set(["cf-mc-grid","cf-mc-banner","cf-mc-gallery","cf-mc-compare","cf-mc-bg"]),Q={id:"macros-catalogue-generate",title:"Studio",description:"Generate a macro with AI",icon:{icon:D.p7},view:{type:"custom",view:null}};var U=r(90276),F=r(74476),X=r(6120),H=r(95165),q=r(66735),G=r(11106),Y=r(29227),B=r(3628),W=r(18503),K=r(84766),V=r(98334),Z=r(56327),ee=r(40749),et=r(59710),er=r(9631),ea=r(87451),eo=r(63947),es=r(36269),ei=r(36136),en=r(50429);function el({scheme:e,selected:t,index:r,onToggle:o}){let s,i=(s=(e.colors??[]).map(e=>e.color).filter(Boolean)).length>0?s.slice(0,5):[];return(0,a.jsxs)("button",{type:"button",onClick:o,"aria-pressed":t,title:`${e.name}${t?" (selected — click to deselect)":""}`,style:{animationDelay:`${120+90*r}ms`,animationDuration:"550ms",animationFillMode:"backwards"},className:(0,ea.cn)("group flex-1 min-w-0 rounded-lg border px-2 py-1.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring","animate-in fade-in slide-in-from-bottom-4 motion-reduce:animate-none motion-reduce:transition-none",t?"border-primary bg-primary/5 ring-1 ring-primary/25 shadow-sm":"border-border bg-background hover:-translate-y-0.5 hover:border-primary/45 hover:bg-muted/30 hover:shadow-md"),children:[(0,a.jsx)("div",{className:"hidden sm:block text-xs font-medium truncate mb-1.5 text-foreground",children:e.name}),(0,a.jsx)("div",{className:"flex gap-0.5 min-h-[14px]",children:i.length>0?i.map((e,t)=>(0,a.jsx)("span",{className:"h-3.5 flex-1 min-w-[8px] rounded-sm border border-neutral-300/90 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)] transition-transform duration-200 group-hover:scale-y-125 dark:border-neutral-600/90",style:{backgroundColor:e,transitionDelay:`${30*t}ms`}},`${e}-${t}`)):(0,a.jsx)("span",{className:"text-xs text-muted-foreground",children:"No colours"})})]})}function ec({selectedSchemeId:e,onSelectedSchemeIdChange:t}){let{schemes:r,hasConfiguredSchemes:o,defaultScheme:s}=(0,U.P)(),i=(0,P.useMemo)(()=>{if(!o)return[];let e=[...r];if(s){let t=e.findIndex(e=>e.id===s.id);t>0&&(e.splice(t,1),e.unshift(s))}return e.slice(0,3)},[r,o,s]);return 0===i.length?null:(0,a.jsx)("div",{className:"w-full max-w-2xl mx-auto mt-3",children:(0,a.jsx)("div",{className:"flex gap-2",children:i.map((r,o)=>(0,a.jsx)(el,{scheme:r,index:o,selected:e===r.id,onToggle:()=>t(e===r.id?null:r.id)},r.id))})})}var eu=r(21187),ed=r(33494),em=r(14715),eg=r(64149),eh=r(32972);function ef({macro:e,config:t,prompt:r,canInsert:o,isFirst:s,isLast:i,isReplaceMode:n,onDismiss:l,onMoveUp:c,onMoveDown:u,onEditConfig:d}){let m=(0,eu.Je)(),g=m?.setSelectedSection,{contentId:h,isPageEditing:f}=(0,F.Tp)(),{reload:p}=(0,K.wC)(),{insertMacro:b,isInserting:x}=(0,X.NI)(),[y]=(0,P.useState)(-2),S=(0,P.useMemo)(()=>e?.render?e.render:null,[e]),k=(0,P.useCallback)(()=>{d?.(e.id,t),g?.(e.id)},[e.id,t,g,d]),C=(0,P.useCallback)(async()=>{if(x||!h)return;let r=!!f,a=await b({contentId:String(h),macroTitle:e.title,capabilityMacroKey:e.id,guestParams:t,macroType:e.type,headingIndex:y,status:r?"draft":"current"});a?.success?(en.toast.success(`${e.title} inserted`,{position:"top-center"}),r||p?.()):en.toast.error("Failed to insert macro",{position:"top-center"})},[t,h,y,b,x,e,p,f]);return(0,a.jsxs)("div",{className:"w-full min-w-0 animate-in fade-in slide-in-from-top-2 duration-300",children:[(0,a.jsxs)("div",{className:"flex items-center justify-between mb-2 min-w-0 gap-2",children:[(0,a.jsxs)("div",{className:"flex items-center gap-2 text-xs min-w-0 overflow-hidden",children:[(0,a.jsx)(N.I,{icon:e.icon,size:"xs",className:"text-muted-foreground shrink-0"}),(0,a.jsx)("span",{className:"font-medium shrink-0",children:e.title}),(0,a.jsxs)("span",{className:"text-muted-foreground truncate",children:["— ",r]})]}),(0,a.jsxs)("div",{className:"flex items-center gap-0.5 shrink-0",children:[(0,a.jsx)(j.S,{content:"Move up",children:(0,a.jsx)(v.$,{variant:"ghost",size:"compactIcon",onClick:c,disabled:s,className:"text-muted-foreground hover:text-foreground disabled:opacity-20",children:(0,a.jsx)(N.I,{icon:eh.w2,size:"xs"})})}),(0,a.jsx)(j.S,{content:"Move down",children:(0,a.jsx)(v.$,{variant:"ghost",size:"compactIcon",onClick:u,disabled:i,className:"text-muted-foreground hover:text-foreground disabled:opacity-20",children:(0,a.jsx)(N.I,{icon:eg.Jt,size:"xs"})})}),(0,a.jsx)("div",{className:"w-px h-3 bg-border mx-0.5"}),o&&h&&!n&&(0,a.jsx)(j.S,{content:"Insert macro",children:(0,a.jsx)(v.$,{variant:"ghost",size:"compactIcon",onClick:x?void 0:C,disabled:x,className:"text-muted-foreground hover:text-foreground",children:(0,a.jsx)(N.I,{icon:es.dm,size:"xs"})})}),(0,a.jsx)(j.S,{content:"Edit configuration",children:(0,a.jsx)(v.$,{variant:"ghost",size:"compactIcon",onClick:k,className:"text-muted-foreground hover:text-foreground",children:(0,a.jsx)(N.I,{icon:em.faPenToSquare,size:"xs"})})}),(0,a.jsx)(j.S,{content:"Dismiss",children:(0,a.jsx)(v.$,{variant:"ghost",size:"compactIcon",onClick:l,className:"text-muted-foreground hover:text-red-500",children:(0,a.jsx)(N.I,{icon:O.faXmark,size:"xs"})})})]})]}),(0,a.jsx)("div",{className:"rounded-lg border border-border bg-ds-surface overflow-hidden",style:{contain:"inline-size"},children:(0,a.jsx)("div",{className:"max-h-[350px] overflow-y-auto overflow-x-auto",children:(0,a.jsx)("div",{className:"p-3",children:(0,a.jsx)(ed.tH,{children:(0,a.jsx)(P.Suspense,{fallback:(0,a.jsx)(w.y,{}),children:S&&(0,a.jsx)(S,{...t,preview:!0})})})})})})]})}var ep=r(16835),eb=r(33056),ex=r(58834),ey=r(75859),ew=r(34220),ej=r(89325),ev=r(24076),eN=r(76293),eS=r(66551);let ek="studio_macros";function eC(e){let t=e.trim();t=(t=t.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"")).replace(/[\u201C\u201D\u201E\u201F\u2033\u2036]/g,'"').replace(/[\u2018\u2019\u201A\u201B\u2032\u2035]/g,"'");try{return JSON.parse(t)}catch{}let r=t.replace(/,(\s*[}\]])/g,"$1");try{return JSON.parse(r)}catch{}let a=t.search(/[{[]/);if(a>=0){let e=t[a],r="{"===e?"}":"]",o=0,s=!1,i=!1;for(let n=a;n<t.length;n++){let l=t[n];if(i){i=!1;continue}if("\\"===l){i=!0;continue}if('"'===l){s=!s;continue}if(!s&&(l===e&&o++,l===r&&o--,0===o)){let e=t.substring(a,n+1).replace(/,(\s*[}\]])/g,"$1");try{return JSON.parse(e)}catch{break}}}if("["===e){let e=[],r=a+1;for(;r<t.length;){let a=t.indexOf("{",r);if(-1===a)break;let o=0,s=-1,i=!1,n=!1;for(let e=a;e<t.length;e++){let r=t[e];if(n){n=!1;continue}if("\\"===r){n=!0;continue}if('"'===r){i=!i;continue}if(!i&&("{"===r&&o++,"}"===r&&o--,0===o)){s=e+1;break}}if(-1===s)break;try{e.push(JSON.parse(t.substring(a,s)))}catch{}r=s}if(e.length>0)return e}}throw Error(`Failed to parse AI JSON: ${t.substring(0,200)}`)}let eI=new Set(["a","an","the","and","or","but","of","to","in","on","at","by","for","with","from","up","down","as","is","are","was","were","be","been","being","have","has","had","do","does","did","will","would","could","should","may","might","can","shall","about","into","through","during","before","after","above","below","over","under","this","that","these","those","it","its","it's","they","them","their","our","your","we","you","i","me","my","us","he","she","him","her","his","not","no","yes","so","than","then","too","very","just","also","page","card","cards","section","intro","welcome","new","best","top","features","feature","benefits","benefit","solution","solutions","get","make","create","use","using","click","here","learn","more"]);function eT(e){return e.toLowerCase().replace(/[^\w\s-]/g," ").split(/\s+/).filter(e=>e.length>=2&&!eI.has(e)&&!/^\d+$/.test(e)).slice(0,3).join(" ")}async function eM(e,t,r=20,a=1){let o=eT(e);if(!o)return[];try{let e=new URLSearchParams;e.append("query",o),e.append("token",t),e.append("per_page",String(r)),a>1&&e.append("page",String(a));let s=await (0,ex.x)(`${(0,ev.QD)()}/unsplash?${e.toString()}`);if(!s.ok)return[];let i=await s.json();return i?.results||[]}catch{return[]}}function e$(e){for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}function eE(e,t){for(let r of e){let e=r?.urls?.regular||r?.urls?.full;if(e&&!t.has(e))return t.add(e),e}}function eL(e){return{id:e.id,prompt:e.prompt,when:e.timestamp,result:{macroSuffix:e.macroSuffix,macroId:e.macro.id,macroTitle:e.macroTitle,config:e.config}}}let eO={connecting:"Connecting to AI...",selecting:"Choosing the right macro...",generating:"Generating configuration...","resolving-images":"Fetching images..."},eR=["Describe the macro you want...","3 cards for our team, with photos","A progress tracker for our release steps","A countdown to our launch date","A gallery of our office photos","Pick a brand theme below to match your colours"],eA=["3 cards for team members with photos","4 pricing plan cards","feature comparison cards","primary call-to-action button","3 navigation buttons","download and contact buttons","welcome banner for new employees","product launch announcement","gallery of office photos","nature photography gallery","team event photo gallery","project progress bar at 75%","onboarding progress tracker","5-step deployment pipeline","Python hello world example","React component boilerplate","brand color palette in blues","pastel color palette for spring","dark theme color palette","task status badges","priority level indicators","QR code for our website","Euler's identity in LaTeX","animated teamwork illustration","before and after text comparison","custom HTML info callout box","tooltip with helpful hint","background hero section"];function eP({onEditConfig:e,initialPrompt:t,replaceMacroId:r}){let{capabilities:o,isLoading:s}=(0,f.L)(),i=(0,P.useMemo)(()=>o.flatMap(e=>e.macros??[]).filter(Boolean),[o]),{location:n}=(0,R.k)(),[l,c]=(0,P.useState)(t??""),u=(0,P.useRef)(!1),d=(0,P.useRef)(!1),[m,g]=(0,P.useState)(null),{schemes:h,defaultScheme:p}=(0,U.P)(),b=(0,P.useMemo)(()=>m?h.find(e=>e.id===m):void 0,[h,m]);(0,P.useEffect)(()=>{!d.current&&p&&(d.current=!0,g(p.id))},[p]);let y=(0,P.useMemo)(()=>n?.pathname?.startsWith("/conf/modal/content")??!1,[n?.pathname]),w=(0,Y.V)({capability:"macros",enabled:!s}),{generate:j,isGenerating:S,phase:k,items:C,error:I,dismiss:T,clearAll:M,moveUp:$,moveDown:E,hydrate:L}=function(e,t){let{generate:r,isReady:a}=(0,ey.$l)(),{jwt:o}=(0,ew.iu)(),{appSettings:s}=(0,ep.I)(),i=s?.features?.htmlMacroJavascriptEnabled===!0,[n,l]=(0,P.useState)("idle"),[c,u]=(0,P.useState)([]),[d,m]=(0,P.useState)(null),g=(0,P.useRef)(t?.onItemGenerated);g.current=t?.onItemGenerated;let h=(0,P.useRef)(new Map);(0,P.useEffect)(()=>{let t=new Map;for(let r of e){let e=Object.keys(z).find(e=>r.id.endsWith(e));e&&t.set(e,r)}h.current=t},[e]);let f=(0,P.useCallback)((e,t)=>r({feature:ek,messages:[{role:"system",content:e},{role:"user",content:t.substring(0,4096)}]}),[r]),p=(0,P.useCallback)(async(e,t,r)=>{var s;let c,d,p;if("idle"!==n)return;let b=r?(d=(0,eb.l8)(r),0===(p=eb.IH.filter(e=>d[e]).map(e=>`${eb.lX[e]}: ${d[e]}`)).length?"":`Organisation brand colour scheme "${r.name}":
${p.join("\n")}`):"",y=[t?`Page context:
${t.substring(0,4e3)}`:null,b||null,`User request: ${e}`].filter(Boolean).join("\n\n");m(null),l(a?"selecting":"connecting");try{let t;if(0===h.current.size){let e=0;for(;0===h.current.size&&e<1e4;)await new Promise(e=>setTimeout(e,200)),e+=200;if(0===h.current.size)throw Error("Macros are still loading. Please try again in a moment.")}let a=Array.from(h.current.entries()).map(([e,t])=>`- ${e} (${t.title}): ${z[e]}`).join("\n"),n=`You select the best Confluence macro for a user's request. Pick ONE macro.

Available macros:
${a}

Return ONLY this JSON (no markdown, no explanation):
{"macroId":"<suffix>","count":<number>}

Rules for "count":
- Cards, buttons, banner slides, gallery images, steps, colors, statuses: count = number of items the user wants (default 3 if unspecified for cards/gallery/colors, 2 for buttons, 3 for steps, 3 for statuses)
- Single-item macros (html, code, latex, qr, progress, tooltip, diff, animation, background, compare, element/animated banner, countdown): always count=1
- If user says a number (e.g. "3 cards"), use that number`;l("selecting");let d=await f(n,y),m=eC(d);c=m.macroId;let p=h.current.get(m.macroId);if(!p)throw Error(`Macro "${m.macroId}" not found. Please try again.`);(0,x.c)("ai",{action:"generate_macro_selected",feature:ek,type:m.macroId}),l("generating");let b=m.count??1,w=(s=m.macroId,t="You generate macro configuration JSON. Return ONLY valid JSON, no markdown fences, no explanation, no extra text. Be concise with text content (titles: 2-5 words, descriptions: 1-2 short sentences). Use varied, vibrant hex colors where applicable.",({"cf-mc-grid":`${t}

Return a JSON object matching this EXACT structure:
{
  "cards": [<array of exactly ${b} card objects>],
  "columns": ${Math.min(b,4)},
  "showImages": true,
  "showDescriptions": true
}

Each card object must be:
{
  "title": "Short title (2-5 words)",
  "description": "Brief description (1-2 sentences, under 80 chars)",
  "imageSearchQuery": "2-4 keywords for image search",
  "backgroundColor": "#hex (varied per card: blues, greens, purples, oranges, teals, pinks)",
  "textColor": "#FFFFFF"
}

CRITICAL: Use "imageSearchQuery" (NOT "imageUrl"). Each card gets a DIFFERENT background color. Do NOT use URLs.`,"cf-mc-button":`${t}

Return a JSON object matching this EXACT structure:
{
  "buttons": [<array of exactly ${b} button objects>],
  "align": "left",
  "iconAlign": "left"
}

Each button object must be:
{
  "title": "Label (1-3 words)",
  "icon": "<one of: none, arrow-right, check, home, info, plus, search, globe, user, book, sparkles>",
  "variant": "<one of: default, success, warning, destructive, outline, secondary>",
  "type": "url"
}

Do NOT include "url" or "page" fields — users set those manually.`,"cf-mc-banner":`${t}

Return a JSON object matching this EXACT structure:
{
  "slides": [<array of exactly ${b} slide objects>],
  "autoScroll": ${b>1?"true":"false"},
  "autoScrollInterval": 5
}

Each slide object must be:
{
  "titleText": "Headline (3-6 words)",
  "bodyText": "Supporting text (1-2 sentences, under 100 chars)",
  "buttonText": "CTA text (1-3 words)" or null,
  "imageSearchQuery": "2-4 keywords for hero image",
  "textColor": "#FFFFFF"
}

CRITICAL: Use "imageSearchQuery" (NOT "imageUrl"). Do NOT include linkUrl, linkType, or pageId.`,"cf-mc-element":`${t}

Return a JSON object for a SINGLE animated hero banner matching this EXACT flat structure:
{
  "style": "<one of: aurora, mesh, orbit, sweep, constellation, dotwave, flowfield, bokeh, wavebands, halftone>",
  "palette": "<one of: Cobalt, Ocean, Forest, Ember, Aurora, Slate>",
  "baseColor": "",
  "speed": "<one of: Calm, Balanced, Lively>",
  "grain": true,
  "height": 200,
  "eyebrow": "Short uppercase label (1-2 words)" or "",
  "title": "Headline (3-6 words)",
  "subtitle": "Supporting line (under 90 chars)" or "",
  "buttonText": "CTA label (1-3 words)" or "",
  "buttonType": "url"
}

Pick a "style" and "palette" that fit the topic (e.g. Forest for nature, Ember for warm/energetic, Ocean for calm/tech, Cobalt for corporate). Set "baseColor" to a "#hex" ONLY if the request asks for a specific background colour, otherwise "". Do NOT include buttonUrl or buttonPageId — the user sets the link manually.`,"cf-mc-countdown":`${t}

Return a JSON object for a live countdown/count-up timer matching this EXACT structure:
{
  "title": "Optional heading (2-5 words)" or "",
  "mode": "<one of: countdown, countup>",
  "targetDate": "YYYY-MM-DD (the date to count to/from; use the date named in the request, else a sensible near-future date)",
  "targetTime": "HH:mm (24-hour, e.g. 09:00 or 18:30)",
  "timeZone": "<CURRENT_USER_TIMEZONE>",
  "units": "<one of: dhms, dhm, d, hms, hm, h>",
  "style": "<one of: tiles, digital, rings, minimal>",
  "size": "<one of: small, medium, large>",
  "color": "",
  "align": "<one of: left, center, right>",
  "showLabels": true,
  "showBorder": false,
  "expiredMessage": "Short message shown when a countdown reaches zero (1-4 words)" or ""
}

ALWAYS set "timeZone" to exactly the string "<CURRENT_USER_TIMEZONE>". Use "countdown" unless the request is about time elapsed SINCE a past date (then "countup"). Set "color" to a "#hex" only if a specific accent colour is requested, otherwise "".`,"cf-mc-gallery":`${t}

Return a JSON object matching this EXACT structure:
{
  "images": [<array of exactly ${b} image objects>],
  "display": "masonry",
  "height": 250,
  "columnMode": "responsive",
  "columns": 3,
  "imageFit": "contain",
  "showCaptions": true
}

"columnMode" is "responsive" (auto-fit columns) or "fixed" (use "columns", 1-6). "imageFit" is "contain" or "cover". "showCaptions" shows the alt text as a caption; set false to use alt text only as a hover tooltip.

Each image object must be:
{
  "src": "PLACEHOLDER",
  "alt": "Descriptive alt text (3-8 words)",
  "imageSearchQuery": "2-4 keywords for this specific image"
}

CRITICAL: Set "src" to the literal string "PLACEHOLDER". Use "imageSearchQuery" for what the image should show. We replace placeholders with real URLs later.`,"cf-mc-stepper":`${t}

Return a JSON object matching this EXACT structure:
{
  "steps": [<array of exactly ${b} step objects, minimum 2>],
  "currentStep": 0,
  "showControls": true,
  "showDetails": true
}

Each step object must be:
{
  "title": "Step name (2-5 words)",
  "type": "url"
}

Do NOT include "url" or "page" fields.`,"cf-mc-colors":`${t}

Return a JSON object matching this EXACT structure:
{
  "display": "box",
  "colors": [<array of exactly ${b} color objects>]
}

Each color object must be:
{
  "name": "Color name (e.g. 'Primary Blue', 'Accent Coral')",
  "color": "#hex (valid 6-digit hex)"
}

Use a cohesive, professional palette with varied hues.`,"cf-mc-code":`${t}

Return a JSON object matching this EXACT structure:
{
  "code": "<the code as a string with \\n for newlines>",
  "language": "<one of: typescript, javascript, python, java, go, rust, html, css, sql, shell, json, yaml>",
  "theme": "oneDark",
  "lineWrapping": true,
  "showLineNumbers": true
}

Generate relevant, working code based on the user's request. Keep it under 20 lines. Escape special chars properly for JSON strings.`,"cf-mc-latex":`${t}

Return a JSON object matching this EXACT structure:
{
  "equation": "<LaTeX math expression>",
  "align": "center",
  "fontSize": 21
}

Use valid LaTeX math syntax. Do NOT include html field.`,"cf-mc-qr":`${t}

Return a JSON object matching this EXACT structure:
{
  "url": "https://example.com",
  "title": "Short title (2-5 words)",
  "height": 175,
  "align": "center",
  "options": ["Show URL"]
}

Use a relevant, real URL based on the user's request.`,"cf-mc-progress":`${t}

Return a JSON object matching this EXACT structure:
{
  "percentage": <number 0-100>,
  "height": 32,
  "color": "#hex",
  "align": "left"
}`,"cf-mc-status-badge":`${t}

Return a JSON object matching this EXACT structure:
{
  "statuses": [<array of exactly ${b} status objects>],
  "activeIndex": 0
}

Each status object must be:
{
  "title": "Status label (1-3 words)",
  "bgColor": "#hex (varied per status)",
  "fgColor": "#FFFFFF"
}

Use semantically meaningful colors (green=good, red=bad, blue=info, yellow=warning, gray=neutral).`,"cf-mc-html":`${t}

Return a JSON object matching this EXACT structure:
{
  "html": "<valid HTML string>",
  "css": "<extra CSS, or an empty string>"${i?',\n  "javascript": "<JavaScript, or an empty string>"':""}
}

STYLING: PREFER Tailwind CSS utility classes directly on the HTML (e.g. "flex", "gap-4", "text-lg", "font-bold", "bg-blue-100", "rounded-lg", "p-4"). Use the "css" field ONLY for what Tailwind cannot express (e.g. @keyframes, complex selectors); leave it "" when Tailwind is enough. Do NOT use @import or external url() in CSS.
HTML: clean, semantic HTML; encode special characters; keep the markup concise.
${i?'JAVASCRIPT: you MAY add interactivity via the "javascript" field. Unless the request says otherwise, keep it minimal and only add JS when it improves the widget; use "" when none is needed. It runs in an isolated, null-origin sandbox iframe — no access to the parent page, cookies, storage, network, or external libraries; only the widget\'s own DOM is available. Do NOT put <script> tags in the HTML.':'JAVASCRIPT is disabled for this site: do NOT include a "javascript" field or any <script> tags — produce a static widget only.'}`,"cf-mc-diff":`${t}

Return a JSON object matching this EXACT structure:
{
  "before": "<text content - the original version>",
  "after": "<text content - the modified version>"
}

Generate realistic before/after text that clearly shows meaningful changes. Keep each under 300 chars.`,"cf-mc-anim":`${t}

Return a JSON object matching this EXACT structure:
{
  "path": "<one of the animation names below>",
  "height": 400,
  "align": "center",
  "loop": true
}

Available animation filenames (pick the most relevant):
assets.json, boosters.json, brainstorming.json, business-meeting.json, business-teamwork.json, color-palette.json, complete-checklist.json, complete-tasks.json, cooperation.json, creating-application.json, creative-solutions.json, glowing-startup.json, management-tools.json, office-board.json, password.json, scheduling.json, search-engine.json, secure-network.json, social-media-communication.json, social-media-highlights.json, startup-background.json, task-allocation.json, team-schedule.json, time.json, ui-design.json, user-interface.json, visual-content.json, web-system.json

CRITICAL: Set "path" to ONLY the filename (e.g. "brainstorming.json"), not a full URL.`,"cf-mc-bg":`${t}

Return a JSON object matching this EXACT structure:
{
  "imageSearchQuery": "2-4 keywords for background image",
  "backgroundColor": "#hex",
  "textColor": "#hex (ensure contrast with background)",
  "imageOpacity": 0.5,
  "imagePosition": "center",
  "sideSpacingPx": 28,
  "textAlignment": "left",
  "height": "wrap text",
  "borderRadius": 0.16
}

CRITICAL: Use "imageSearchQuery" (NOT "imageUrl"). We resolve the image URL later.
"imagePosition" must be one of: center, top, bottom, left, right
"height" must be one of: "wrap text", "small", "medium", "large", "custom"`,"cf-mc-tooltip":`${t}

Return a JSON object matching this EXACT structure:
{
  "content": "Tooltip message text (1-2 sentences, under 100 chars)"
}`,"cf-mc-compare":`${t}

Return a JSON object matching this EXACT structure:
{
  "leftImageSearchQuery": "2-4 keywords for left comparison image",
  "rightImageSearchQuery": "2-4 keywords for right comparison image",
  "direction": "horizontal",
  "aspectRatio": "wider",
  "height": 600,
  "align": "center"
}

CRITICAL: Use "leftImageSearchQuery" and "rightImageSearchQuery" (NOT "left"/"right" URLs). We resolve URLs later.`})[s]||`${t}

Generate a valid JSON configuration object for this macro. Use reasonable defaults and relevant content based on the user's request.`),j=J.has(m.macroId),v=p.config?.basic?.shape,N=async e=>{let t=await f(w,e),r=(e=>{if("cf-mc-anim"===m.macroId&&"string"==typeof e.path){let t=e.path;if(!t.startsWith("http")){let r=t.endsWith(".json")?t:`${t}.json`;e.path=`https://static.app.${(0,eN.Rk)()}/lottie/user/${r}`}}return e})(eC(t));return j&&o&&(l("resolving-images"),r=await async function(e,t,r){if(!J.has(e))return t;let a=e=>{if(Array.isArray(e))e.forEach(a);else if(e&&"object"==typeof e){if(("title"in e||"titleText"in e||"alt"in e||"bodyText"in e||"imageUrl"in e||"src"in e)&&("string"!=typeof e.imageSearchQuery||!e.imageSearchQuery.trim())){let t=(e=>{for(let t of["title","titleText","alt","name"]){let r=e[t];if("string"==typeof r&&r.trim())return r.trim()}for(let t of["description","bodyText"]){let r=e[t];if("string"==typeof r&&r.trim())return r.trim()}return""})(e);t&&(e.imageSearchQuery=t)}Object.values(e).forEach(a)}};a(t),"cf-mc-compare"===e&&("string"==typeof t.leftImageSearchQuery&&t.leftImageSearchQuery.trim()||(t.leftImageSearchQuery="before comparison"),"string"==typeof t.rightImageSearchQuery&&t.rightImageSearchQuery.trim()||(t.rightImageSearchQuery="after comparison"));let o=new Map,s=e=>{if(Array.isArray(e))e.forEach(s);else if(e&&"object"==typeof e){for(let t of["imageSearchQuery","leftImageSearchQuery","rightImageSearchQuery"]){let r=e[t];if("string"==typeof r&&r.trim()){let e=r.trim(),t=eT(e);t&&o.set(e,t)}}Object.values(e).forEach(s)}};if(s(t),0===o.size)return t;let i=new Set(o.values()),n=new Set,l=new Map;await Promise.all(Array.from(i).slice(0,10).map(async e=>{let t=Math.floor(3*Math.random())+1,a=await eM(e,r,20,t);l.set(e,e$(a))}));let c="cf-mc-gallery"===e?"src":"imageUrl",u=async e=>{let t=o.get(e.trim())||eT(e);if(!t)return;let a=eE(l.get(t)||[],n);if(a)return a;for(let e of l.values()){let t=eE(e,n);if(t)return t}let s=Math.floor(5*Math.random())+4,i=await eM(t,r,20,s);return l.set(t,e$(i)),eE(i,n)},d=async t=>{if(Array.isArray(t))return Promise.all(t.map(d));if(t&&"object"==typeof t){let r={...t};if("string"==typeof r.imageSearchQuery&&r.imageSearchQuery.trim()){let t=await u(r.imageSearchQuery);r[c]=t??("cf-mc-gallery"===e?"":null),delete r.imageSearchQuery}for(let e of Object.keys(r))r[e]=await d(r[e]);return r}return t},m=await d(t);if("cf-mc-compare"===e){let e="string"==typeof m.leftImageSearchQuery?m.leftImageSearchQuery:"",t="string"==typeof m.rightImageSearchQuery?m.rightImageSearchQuery:"";e&&(m.left=await u(e)??m.left),t&&(m.right=await u(t)??m.right),delete m.imageSearchQuery,delete m.leftImageSearchQuery,delete m.rightImageSearchQuery}return m}(m.macroId,r,o)),r},S=await N(y);if(v){let e=v.safeParse(S);for(let t=1;!e.success&&t<3;t++){let t=e.error.issues.map(e=>`${e.path.join(".")}: ${e.message}`).join("; ");l("generating");let r=`${y}

Your previous response failed validation: ${t}
Return a corrected JSON configuration that fixes these issues. Output only the JSON, no markdown or explanation.`;try{S=await N(r)}catch(e){break}e=v.safeParse(S)}e.success&&(S=e.data)}if(p.applyBrandScheme&&r){let e=(0,eb.l8)(r),t=r.guidelines,a=Object.keys(e).length>0,o=t&&Object.keys(t).length>0;if(a||o)try{S=p.applyBrandScheme(S,e,t)}catch{}}(0,x.c)("ai",{action:"generate_macro_complete",feature:ek,type:m.macroId,status:"success"}),(0,ej.M)("macro_ai_generated",{feature:ek,status:"success"}),(0,ej.M)("studio_ai_generated",{macro_key:m.macroId,status:"success",macro_count:1});let k={id:(0,eS.A)(),macroSuffix:m.macroId,macroTitle:p.title,config:S,prompt:e,timestamp:Date.now(),macro:p};u(e=>[k,...e]),l("idle"),g.current?.(k)}catch(t){let e=t instanceof Error?t.message:"Generation failed. Please try again.";(0,x.c)("ai",{action:"generate_macro_complete",feature:ek,status:"failure"}),(0,ej.M)("macro_ai_generated",{feature:ek,status:"failure"}),c&&(0,ej.M)("studio_ai_generated",{macro_key:c,status:"failure",macro_count:0}),m(e),l("idle")}},[n,f,a,o,i]),b=(0,P.useCallback)(e=>{u(e),m(null)},[]),y=(0,P.useCallback)(e=>{u(t=>t.filter(t=>t.id!==e))},[]),w=(0,P.useCallback)(()=>{u([])},[]);return{generate:p,isGenerating:"idle"!==n,phase:n,items:c,error:d,dismiss:y,clearAll:w,moveUp:(0,P.useCallback)(e=>{u(t=>{let r=t.findIndex(t=>t.id===e);if(r<=0)return t;let a=[...t];return[a[r-1],a[r]]=[a[r],a[r-1]],a})},[]),moveDown:(0,P.useCallback)(e=>{u(t=>{let r=t.findIndex(t=>t.id===e);if(r<0||r>=t.length-1)return t;let a=[...t];return[a[r],a[r+1]]=[a[r+1],a[r]],a})},[]),hydrate:b}}(i,{onItemGenerated:e=>w.saveTurn({id:e.id,prompt:e.prompt,result:{macroSuffix:e.macroSuffix,macroId:e.macro.id,macroTitle:e.macroTitle,config:e.config}})}),O=(0,P.useMemo)(()=>e=>{let t=[];for(let r of e){let e=r.result;if(!e||"string"!=typeof e.macroId||"string"!=typeof e.macroSuffix||!e.config||"object"!=typeof e.config)continue;let a=i.find(t=>t.id===e.macroId);a&&t.push({id:r.id,macroSuffix:e.macroSuffix,macroTitle:"string"==typeof e.macroTitle?e.macroTitle:a.title,config:e.config,prompt:r.prompt,timestamp:r.when,macro:a})}return t},[i]);(0,B.u)({threads:w,toItems:O,onRestore:L}),(0,W.v)({threads:w,items:C,toTurn:eL});let A=(0,P.useCallback)(()=>{w.activeThreadId?w.startNewChat():M()},[M,w]),{contentId:_,contentType:D,isPageEditing:Q}=(0,F.Tp)(),{reload:G,closeModal:el}=(0,K.wC)(),{insertMacro:eu,isInserting:ed}=(0,X.NI)(),{replaceMacro:em,isReplacing:eg}=(0,X.KR)(),eh=!!r,[ex,ev]=(0,P.useState)(-2),{adf:eI}=(0,H.mG)(),e_=(0,P.useCallback)(()=>{if(eI&&(0,V.RC)(l))return(0,eo.Y8)(eI,!1,!1,!0)||void 0},[eI,l]),eD=(0,P.useCallback)(()=>{let e=l.trim();if(!e||S)return;let t=e_();j((0,V.NB)(e),t,b??null)},[l,S,j,e_,b]),ez=(0,P.useCallback)(e=>{c(e),j(e,void 0,b??null)},[j,b]);(0,P.useEffect)(()=>{!t||u.current||S||p&&m!==p.id||(u.current=!0,j(t,void 0,b??null))},[t,S,j,b,m,p]);let eJ=(0,P.useCallback)(async()=>{if(ed||eg||!_||0===C.length)return;let e=!!Q;if(eh&&r){let t=await em({contentId:String(_),contentType:D??"page",status:e?"draft":"current",replaceMacroId:r,targets:C.map(e=>({capabilityMacroKey:e.macro.id,macroTitle:e.macro.title,guestParams:e.config,...e.macro.type?{macroType:e.macro.type}:{}}))});t?.success?(en.toast.success(C.length>1?`${C.length} macros inserted`:"Macro inserted",{position:"top-center"}),M(),el?.({}),e||G?.()):en.toast.error("Failed to insert macros",{position:"top-center"});return}let t=0;for(let r of C){let a=await eu({contentId:String(_),macroTitle:r.macro.title,capabilityMacroKey:r.macro.id,guestParams:r.config,macroType:r.macro.type,headingIndex:ex??-1,status:e?"draft":"current"});a?.success&&t++}t>0?(en.toast.success(`${t} macro${t>1?"s":""} inserted`,{position:"top-center"}),M(),el?.({}),e||G?.()):en.toast.error("Failed to insert macros",{position:"top-center"})},[ed,eg,_,C,ex,eu,M,G,eh,r,em,D,Q,el]),eQ=0===C.length&&!I&&!S,eU=(0,P.useMemo)(()=>_?[...eR,"Type /page to build it from this page"]:eR,[_]);return(0,a.jsxs)("div",{className:"flex flex-col h-full min-w-0 overflow-hidden",children:[w.isEnabled&&(0,a.jsx)(Z.p,{threads:w.threads,activeThreadId:w.activeThreadId,isLoading:w.isLoading,onNewChat:w.startNewChat,onSelect:w.openThread,onDelete:w.deleteThread,onRename:w.renameThread,ariaLabel:"Macro Studio chats"}),(0,a.jsxs)(ee.Jo,{active:!eQ,results:(0,a.jsxs)(a.Fragment,{children:[I&&(0,a.jsx)("div",{className:(0,ea.cn)("mt-4 w-full mx-auto rounded-lg border border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-950/30 p-3 text-sm text-red-600 dark:text-red-400 animate-in fade-in duration-300",ee.xY),children:I}),(S||C.length>0)&&(0,a.jsxs)("div",{className:(0,ea.cn)("mt-4 w-full mx-auto space-y-4",ee.xY),children:[S&&!I&&(0,a.jsx)(et.o,{phaseLabel:eO[k]}),C.length>1&&(0,a.jsx)("div",{className:"flex justify-end",children:(0,a.jsxs)(v.$,{variant:"ghost",size:"xs",onClick:A,className:"text-muted-foreground gap-1.5",children:[(0,a.jsx)(N.I,{icon:ei.faTrashCan,size:"xs"}),"Clear all"]})}),C.map((t,r)=>(0,a.jsx)(ef,{macro:t.macro,config:t.config,prompt:t.prompt,canInsert:y,isFirst:0===r,isLast:r===C.length-1,isReplaceMode:eh,onDismiss:()=>T(t.id),onMoveUp:()=>$(t.id),onMoveDown:()=>E(t.id),onEditConfig:e},t.id))]})]}),children:[(0,a.jsx)(ee.eH,{show:eQ,anchor:"bottom",children:(0,a.jsx)(ee.dc,{animation:"studioMacro",title:"Macro Studio",subtitle:"Describe what you want and AI builds the macro, configured and ready to drop on the page."})}),(0,a.jsx)(V.uy,{value:l,onChange:c,onSubmit:eD,isLoading:S,phase:k,phaseLabels:eO,placeholder:"Describe the macro you want...",placeholderHints:eU,pageContextAvailable:!!_}),(0,a.jsx)(ec,{selectedSchemeId:m,onSelectedSchemeIdChange:g}),(0,a.jsx)(ee.eH,{show:eQ,children:(0,a.jsx)(er.L,{suggestions:eA,onSubmit:ez})})]}),y&&_&&C.length>0&&(0,a.jsxs)("div",{className:"border-t border-border px-4 py-2 flex items-center justify-end gap-3 shrink-0",children:[!eh&&(0,a.jsx)("div",{className:"max-w-[200px]",children:(0,a.jsx)(q.R,{value:ex,onChange:ev})}),(0,a.jsxs)(v.$,{onClick:ed||eg?void 0:eJ,disabled:ed||eg,className:"gap-2 shrink-0",size:"sm",children:[eh?eg?"Inserting...":`Insert ${C.length>1?`all ${C.length}`:""}`:ed?"Inserting...":`Insert ${C.length>1?`all ${C.length}`:""}`,(0,a.jsx)(N.I,{icon:es.dm,size:"sm"})]})]})]})}function e_({onEditConfig:e,initialPrompt:t,replaceMacroId:r}){return(0,a.jsx)(G.L,{isEnabled:!0,children:(0,a.jsx)(eP,{onEditConfig:e,initialPrompt:t,replaceMacroId:r})})}var eD=r(36234),ez=r(99176),eJ=r(21741),eQ=r(98902),eU=r(31675),eF=r(12385),eX=r(41498);function eH({title:e,subtitle:t,isAdmin:r,onManage:o}){return(0,a.jsxs)("div",{className:"flex items-start justify-between gap-3 px-4 py-3 border-b border-border flex-shrink-0",children:[(0,a.jsxs)("div",{className:"min-w-0",children:[(0,a.jsx)("div",{className:"text-base font-semibold",children:e}),(0,a.jsx)("div",{className:"text-xs text-muted-foreground",children:t})]}),r&&o&&(0,a.jsxs)(v.$,{type:"button",variant:"outline",size:"sm",className:"gap-1.5 flex-shrink-0",onClick:o,children:[(0,a.jsx)(N.I,{icon:eU.faGear,size:"sm"}),"Manage"]})]})}function eq({icon:e,text:t,isAdmin:r,onManage:o}){return(0,a.jsxs)("div",{className:"flex flex-col items-center justify-center gap-3 py-16 text-center text-muted-foreground",children:[(0,a.jsx)(N.I,{icon:e,size:"xl",className:"opacity-40"}),(0,a.jsx)("p",{className:"text-sm max-w-xs",children:t}),r&&o&&(0,a.jsxs)(v.$,{type:"button",variant:"outline",size:"sm",className:"gap-1.5",onClick:o,children:[(0,a.jsx)(N.I,{icon:eU.faGear,size:"sm"}),"Set up in settings"]})]})}function eG({label:e,hex:t}){let[r,o]=(0,P.useState)(!1),s=(0,P.useRef)(void 0);(0,P.useEffect)(()=>()=>clearTimeout(s.current),[]);let i=(0,P.useCallback)(async()=>{if(t)try{await navigator.clipboard.writeText(t),o(!0),en.toast.success(`Copied ${t}`),clearTimeout(s.current),s.current=setTimeout(()=>o(!1),1200)}catch{en.toast.error("Failed to copy")}},[t]);return(0,a.jsxs)("div",{className:"flex flex-col items-center gap-1 flex-1 min-w-0",children:[(0,a.jsx)("button",{type:"button",onClick:i,disabled:!t,"aria-label":t?`Copy ${e} colour ${t}`:e,title:`${e}${t?` — ${t}`:""}`,style:{backgroundColor:t??"#ffffff"},className:"relative flex h-9 w-full items-center justify-center rounded-md border border-neutral-300/90 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)] transition-transform hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:hover:scale-100 dark:border-neutral-600/90 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]",children:r&&(0,a.jsx)(N.I,{icon:eX.e6,size:"sm",className:!function(e){let t=/^#?([0-9a-f]{6})$/i.exec((e??"").trim());if(!t)return!0;let r=parseInt(t[1],16);return(.2126*(r>>16&255)+.7152*(r>>8&255)+.0722*(255&r))/255>=.6}(t)?"text-white":"text-black"})}),(0,a.jsx)("span",{className:"w-full truncate text-center text-[10px] text-muted-foreground",children:e})]})}function eY({isAdmin:e,onManage:t}){let{schemes:r}=(0,U.P)(),{branding:o,isLoading:s}=(0,eD.f)(),i=(o?.brandColors?.schemes??[]).some(e=>(e.colors?.length??0)>0);return(0,a.jsxs)("div",{className:"flex flex-col h-full min-h-0 max-h-full",children:[(0,a.jsx)(eH,{title:"Themes",subtitle:"Your organisation's brand colours, used across macro colour pickers.",isAdmin:e,onManage:t}),(0,a.jsx)(ez.O,{}),(0,a.jsx)(eJ.F,{className:"flex-1 min-h-0 overflow-auto",children:s&&!i?(0,a.jsx)(eQ.e,{label:"Loading themes",className:"p-4",cards:4,gridClassName:"grid grid-cols-1 xl:grid-cols-2 gap-3",thumbHeight:44,lines:1}):i?(0,a.jsx)("div",{className:"p-4 grid grid-cols-1 xl:grid-cols-2 gap-3",children:r.map(e=>{let t=(0,eb.l8)(e);return(0,a.jsxs)("div",{className:"rounded-xl border border-border bg-background p-3 flex flex-col gap-2.5",children:[(0,a.jsx)("div",{className:"text-sm font-semibold truncate",children:e.name}),(0,a.jsx)("div",{className:"flex gap-1.5",children:eb.IH.map(e=>(0,a.jsx)(eG,{label:eb.lX[e],hex:t[e]},e))})]},e.id)})}):(0,a.jsx)(eq,{icon:eF.l8,text:"No brand themes yet.",isAdmin:e,onManage:t})})]})}function eB({Render:e,config:t,moduleKey:r}){let o=(0,P.useRef)(null),s=(0,P.useRef)(null),[i,n]=(0,P.useState)(640),[l,c]=(0,P.useState)(1),[u,d]=(0,P.useState)(200),[m,g]=(0,P.useState)(!1);return(0,P.useEffect)(()=>{let e=o.current,t=s.current;if(!e||!t)return;let r=()=>{let r=e.clientWidth;if(!r)return;let a=Math.max(r,640),o=r/a,s=(t.scrollHeight||0)*o;n(a),c(o),d(Math.min(Math.round(s),520)),g(s>521)};r();let a=new ResizeObserver(r);return a.observe(e),a.observe(t),()=>a.disconnect()},[t]),(0,a.jsxs)("div",{ref:o,className:"relative w-full overflow-hidden bg-secondary/20 flex items-start justify-start",style:{height:u},children:[(0,a.jsx)("div",{ref:s,className:"pointer-events-none origin-top-left p-3",style:{width:i,transform:`scale(${l})`},children:e?(0,a.jsx)(ed.tH,{children:(0,a.jsx)(P.Suspense,{fallback:(0,a.jsx)("div",{className:"flex justify-center p-6",children:(0,a.jsx)(w.y,{size:"sm"})}),children:(0,a.jsx)(e,{...t,preview:!0,moduleKey:r})})}):null}),m&&(0,a.jsx)("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-background to-transparent"})]})}function eW({canInsert:e,onEditConfig:t,isAdmin:r,onManage:o}){let s=(0,eu.Je)()?.setSelectedSection,{branding:i,isLoading:n}=(0,eD.f)(),{capabilities:l,isLoading:c}=(0,f.L)(),u=(0,P.useMemo)(()=>{let e=i?.macroPresets?.macros??{};return l.flatMap(e=>e.macros??[]).filter(Boolean).filter(e=>e?.orgPresetsEnabled).map(t=>({macroId:t.id,title:t.title,Render:t.render,presets:e[t.id]?.presets??[]}))},[l,i?.macroPresets]),d=(0,P.useMemo)(()=>u.map(e=>({...e,items:e.presets.map(e=>({id:e.id,name:e.name,config:e.config}))})).filter(e=>e.items.length>0),[u]),m=d.length>0;return(0,a.jsxs)("div",{className:"flex flex-col h-full min-h-0 max-h-full",children:[(0,a.jsx)(eH,{title:"Presets",subtitle:"Macros your organisation has pre-configured, ready to insert.",isAdmin:r,onManage:o}),(0,a.jsx)(ez.O,{}),(0,a.jsx)(eJ.F,{className:"flex-1 min-h-0 overflow-auto",children:(n||c)&&!m?(0,a.jsx)(eQ.e,{label:"Loading presets",className:"p-4",groups:2,cards:2,gridClassName:"grid grid-cols-1 2xl:grid-cols-2 gap-4",thumbHeight:200,lines:1}):m?(0,a.jsx)("div",{className:"p-4 flex flex-col gap-5",children:d.map(r=>{let o=r.Render;return(0,a.jsxs)("div",{className:"flex flex-col gap-2",children:[(0,a.jsx)("div",{className:"text-xs font-semibold text-muted-foreground uppercase tracking-wide",children:r.title}),(0,a.jsx)("div",{className:"grid grid-cols-1 2xl:grid-cols-2 gap-4",children:r.items.map(i=>(0,a.jsxs)("button",{type:"button",onClick:()=>{var e;t(e=r.macroId,i.config),s?.(e)},title:e?`Insert “${i.name}”`:`Open “${i.name}”`,className:"group/preset text-left rounded-xl border border-border bg-background overflow-hidden hover:border-primary/60 hover:shadow-md transition-all",children:[(0,a.jsx)(eB,{Render:o,config:i.config,moduleKey:r.macroId}),(0,a.jsxs)("div",{className:"px-3 py-2 border-t border-border flex items-center justify-between gap-2",children:[(0,a.jsx)("span",{className:"text-sm font-medium truncate",children:i.name}),(0,a.jsx)("span",{className:"flex items-center gap-2 flex-shrink-0",children:(0,a.jsx)("span",{className:"text-[11px] text-primary opacity-0 group-hover/preset:opacity-100 transition-opacity",children:e?"Insert →":"Open →"})})]})]},i.id))})]},r.macroId)})}):(0,a.jsx)(eq,{icon:eF.l8,text:"No organisation presets yet. Ask an admin to add organisation presets.",isAdmin:r,onManage:o})})]})}var eK=r(91385),eV=r(50295),eZ=r(5094);let e0="macros-catalogue-pinned",e1="macros_pinned",e2={content:{icon:{icon:M.bG,color:"green"},title:"Content",color:"green"},layout:{icon:{icon:k.Qy,color:"orange"},title:"Layout",color:"orange"},media:{icon:{icon:C.jb,color:"purple"},title:"Media",color:"purple"},reference:{icon:{icon:T.CQ,color:"blue"},title:"Reference",color:"blue"},tools:{icon:{icon:L.JV,color:"gray"},title:"Tools",color:"gray"}},e5=(e,t)=>t&&t.trim().length>0?e.filter(e=>e.title.toLowerCase().includes(t.toLowerCase())||e.subtitle.toLowerCase().includes(t.toLowerCase())):e;function e3(e,t,r){let[k,C]=(0,P.useState)(""),{macros:T,categories:M,isLoading:L}=(0,o.l)(),D=(0,P.useMemo)(()=>new Set((T??[]).map(e=>e.id)),[T]),z=(0,P.useMemo)(()=>k&&D.has(k)?(0,s.Ck)(k):[],[D,k]),J=(0,f.G)({only:z,progressive:!0}),[U,F]=(0,P.useState)(e??""),{location:X}=(0,R.k)(),{dismissKey:H,keyIsDismissed:q,isLoading:G}=(0,i.a)("macros-getting-started"),{scope:Y}=(0,n.CE)(),{data:B}=(0,l.Ub)(Y),{pinnedMacros:W,pinMacro:K,unpinMacro:V,isPinned:Z,canPin:ee}=function(){let{data:e,isLoading:t,set:r}=(0,eK.i)((0,eV.y)("capable")),a=(0,P.useRef)(!1);(0,P.useEffect)(()=>{if(!e||a.current)return;let t=e.mru?.[e1]??[];if(t.length>0){(0,eZ.Yz)(e0,t),a.current=!0;return}let o=(0,eZ.zM)(e0)??[];if(0===o.length){a.current=!0;return}let s=o.slice(0,5),i={mru:{...e.mru??{},[e1]:s},updatedAt:e?Date.now():void 0};a.current=!0,r(i).catch(e=>{a.current=!1})},[e,r]);let o=(0,P.useMemo)(()=>{let t=e?.mru?.[e1]??[];return t.length>0?t:(0,eZ.zM)(e0)??[]},[e?.mru]),s=(0,P.useCallback)(async t=>{let a={mru:{...e?.mru??{},[e1]:t},updatedAt:e?Date.now():void 0};(0,eZ.Yz)(e0,t),await r(a)},[e?.mru,r]),i=(0,P.useCallback)(e=>{t||o.includes(e)||o.length>=5||(s([...o,e]),(0,x.c)("macro",{action:"pinned",macro_key:e}))},[t,o,s]),n=(0,P.useCallback)(e=>{t||(s(o.filter(t=>t!==e)),(0,x.c)("macro",{action:"unpinned",macro_key:e}))},[t,o,s]),l=(0,P.useCallback)(e=>o.includes(e),[o]),c=(0,P.useMemo)(()=>o.length<5,[o]);return{pinnedMacros:o,pinMacro:i,unpinMacro:n,isPinned:l,canPin:c}}(),{flags:et}=(0,p.LK)(),{isAdmin:er}=(0,c.I)(),ea=X?.pathname?.startsWith("/conf/modal/content")??!1,eo=(0,A.Z)(),es=(0,u.Jd)("macros",{enabled:!ea}),ei=es?.id,en=(0,P.useMemo)(()=>ei?()=>eo({search:e=>({...e,selectedId:ei}),replace:!0}):void 0,[ei,eo]),{data:el}=b.rP.accessor.confluence.appsettings.get.useQuery(null,{refetchOnReconnect:!1,refetchOnMount:!0,refetchOnWindowFocus:!1}),{aiBlocked:ec}=(0,d.L)(),{aiEnabled:eu}=(0,m.H)(),[ed,em]=(0,P.useState)(void 0),eg=(0,P.useRef)(void 0);(0,P.useEffect)(()=>{eg.current&&k!==eg.current&&(em(void 0),eg.current=void 0)},[k]);let eh=(0,P.useCallback)((e,t)=>{eg.current=e,em(t),C(e)},[]),ef=(0,P.useMemo)(()=>(0,a.jsx)(g.G,{selectedId:k,capabilities:J,isConfigOnBottom:X?.pathname?.startsWith("/conf/modal/content"),canInsert:X?.pathname?.startsWith("/conf/modal/content"),initialConfig:k===eg.current?ed:void 0,replaceMacroId:r}),[J,X?.pathname,k,ed,r]),ep=(0,P.useMemo)(()=>{let e=[];return Array.from(M.entries()).forEach(([t,r])=>{let a=e2[t];(U&&U.trim().length>0?e5(r,U):r).forEach(r=>{e.push({...r,category:a?.title||t,categoryColor:a?.color||"red"})})}),e},[M,U]),eb=(0,P.useMemo)(()=>{let e=[];return M.forEach((t,r)=>{(U&&U.trim().length>0?e5(t,U):t).forEach(t=>{e.push({macro:t,category:r})})}),e.sort((e,t)=>e.macro.title.localeCompare(t.macro.title)),{..._.Kr,defaultExpanded:!0,pendingSubSections:6*!!L,view:{type:"custom",view:(0,a.jsx)(_.Xp,{query:U,onQueryChange:F})},subSections:e.map(({macro:e,category:t})=>{let r=`macro = "${e.id}"`,a=`type in ("page", "blogpost") AND ${r}`,o=B?.key?["catalogue-count",e.id,a,B.key]:["catalogue-count",e.id,a],s=Z(e.id);return{id:e.id,title:e.title,description:e.subtitle,name:e.title,icon:{icon:e.icon},beta:e.beta,badgeCountQueryKey:o,onClick:()=>{(0,x.c)("macro",{action:"catalogue_selected",macro_key:e.id,category:t}),C(e.id)},actions:[{type:y.X2.MENUITEM,id:s?"unpin":"pin",icon:s?O.faXmark:E.vJ,label:s?"Unpin":"Pin",color:"ghost",disabled:!s&&!ee,onClick:t=>{t.stopPropagation(),s?V(e.id):K(e.id)}}],view:{type:"custom",hasNavExpander:!0,view:ef}}})}},[M,U,ef,B?.key,Z,ee,K,V,L]),ex=(0,P.useMemo)(()=>({...Q,view:{type:"custom",view:(0,a.jsx)(e_,{onEditConfig:eh,initialPrompt:t,replaceMacroId:r})}}),[eh,t,r]),ey=(0,P.useMemo)(()=>({..._.FL,action:G?(0,a.jsx)(w.y,{inline:!0,size:"sm"}):(0,a.jsx)(j.S,{content:"Dismiss",children:(0,a.jsx)(v.$,{className:"text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-all duration-300",size:"compactIcon",variant:"ghost",onClick:e=>{e.preventDefault(),e.stopPropagation(),H()},children:(0,a.jsx)(N.I,{icon:O.faXmark,size:"sm"})})})}),[H,G]),ew=(0,P.useMemo)(()=>{if(0===W.length)return null;let e=[];M.forEach(t=>{t.forEach(t=>{W.includes(t.id)&&e.push(t)})});let t=W.map(t=>e.find(e=>e.id===t)).filter(e=>void 0!==e).map(e=>{let t=`macro = "${e.id}"`,r=`type in ("page", "blogpost") AND ${t}`,a=B?.key?["catalogue-count",e.id,r,B.key]:["catalogue-count",e.id,r];return{id:e.id,title:e.title,description:e.subtitle,name:e.title,icon:{icon:e.icon},beta:e.beta,badgeCountQueryKey:a,onClick:()=>C(e.id),actions:[{type:y.X2.MENUITEM,id:"unpin",icon:O.faXmark,label:"Unpin",color:"ghost",onClick:t=>{t.stopPropagation(),V(e.id)}}],view:{type:"custom",hasNavExpander:!0,view:ef}}});return{..._.DJ,pendingSubSections:L?Math.max(W.length-t.length,0):0,subSections:t}},[W,M,ef,B?.key,V,C,L]),ej=(0,P.useMemo)(()=>({id:"macros-catalogue-color-schemes",title:"Themes",description:"Organisation brand colours",icon:{icon:$.l8,color:"gray"},view:{type:"custom",view:(0,a.jsx)(eY,{isAdmin:er,onManage:en})}}),[er,en]),ev=(0,P.useMemo)(()=>({id:"macros-catalogue-presets",title:"Presets",description:"Organisation macro presets",icon:{icon:I.qI,color:"gray"},view:{type:"custom",view:(0,a.jsx)(eW,{canInsert:ea,onEditConfig:eh,isAdmin:er,onManage:en})}}),[ea,eh,er,en]),eN=(0,P.useMemo)(()=>(0,h.f)({id:"macros-roadmap",config:{capabilityKey:"macros",changelogTagSlug:"macros",roadmapColumnTitle:"Macros"}}),[]);return(0,P.useMemo)(()=>({query:U,sections:[...q?[]:[ey],...eu?[ex]:[],...(0,S.q)("Customize",[ej,ev]),...(0,S.q)("Macros",[ew,eb]),...(0,S.q)("Manage",[es]),...(0,S.q)("About",[eN])],selectedView:k,setQuery:F,setSelectedView:C,gettingStartedDismissed:q,dismissalLoading:G,flattenedMacros:ep,categoryOptions:e2,macrosLoading:L}),[eu,eb,ex,ey,G,q,U,k,ep,L,ew,ej,ev,es,eN])}},32814(e,t,r){var a=r(28533),o=r(39582),s=r(88259),i=r(58682);let n=["cf-mc-search"];r.d(t,{},{l:function(){let{appKey:e}=(0,a.LK)(),{capabilities:t,isLoading:r}=(0,o.L)({progressive:!0}),l=(0,i.useMemo)(()=>{let r=(0,s.NG)(e);return t.flatMap(e=>e.macros??[]).filter(Boolean).filter(e=>e?.isVisible!==!1).filter(e=>r||!n.includes(e.id.substring(7))).sort((e,t)=>e&&t?e?.title?.localeCompare(t.title):0)},[e,t]),c=(0,i.useMemo)(()=>{let e=new Map;return l?.forEach(t=>{let r=t.category??"Other";e.has(r)||e.set(r,[]),e.get(r)?.push(t)}),new Map(Array.from(e.entries()).sort((e,t)=>e[0].localeCompare(t[0])))},[l]);return{macros:l,categories:c,isLoading:r}}})},31248(e,t,r){var a=r(26706),o=r(86894),s=r(58682),i=r(87451);let n=s.forwardRef(({className:e,...t},r)=>(0,a.jsx)(o.bL,{className:(0,i.cn)("peer group inline-flex h-5 w-9 shrink-0 cursor-pointer shadow-sm items-center rounded-full border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-[var(--ds-background-accent-gray-subtle)]",e),...t,ref:r,children:(0,a.jsx)(o.zi,{className:(0,i.cn)("group-hover:opacity-80 pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-all data-[state=checked]:translate-x-[1.1rem] data-[state=unchecked]:translate-x-0.5 duration-200")})}));n.displayName=o.bL.displayName,r.d(t,{},{d:n})}}]);