"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},a=(new e.Error).stack;a&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[a]="b20a5e84-626c-4b9d-ac3f-39f05ec06a18",e._sentryDebugIdIdentifier="sentry-dbid-b20a5e84-626c-4b9d-ac3f-39f05ec06a18")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[97868],{28261(e,a,t){t.r(a);var r=t(26706),n=t(50010),s=t(84766),o=t(28533),i=t(1257),l=t(34220),d=t(89325),c=t(15908),m=t(76242),u=t(5338),p=t(95755),g=t(94568),f=t(58682),h=t(50429),b=t(66551),y=t(16334);t.d(a,{},{default:function(){let{selectedText:e}=(0,n.Tp)(),{openModal:a,closeModal:t,openUrl:w}=(0,s.wC)(),{flags:x}=(0,o.LK)(),{createDiagramFromText:v,isReady:k}=(0,i.t)({type:"diagram",externalRendering:(0,y.a)()}),{jwt:E}=(0,l.iu)(),[A,D]=(0,f.useState)("Connecting to diagram generation service..."),[I,N]=(0,f.useState)(!1),[L,C]=(0,f.useState)(!1),R=x?.includes("websockets:enabled");(0,f.useEffect)(()=>{if(!I&&e&&0!==e.trim().length&&E){if(!R){C(!0),D("AI features are disabled");return}if(!k)return void D("Connecting...");N(!0),D("Generating diagram..."),C(!1),(async()=>{try{if(!e||0===e.trim().length)throw Error("No text selected. Please select some text on the page first.");let r=e.trim(),n=await v(r,"drawio",void 0,e=>{D(e||"Generating diagram...")},E);(0,d.M)("ai_diagram_generated",{feature:"diagram",status:"success"});let s=(0,b.A)();a?.({path:`/conf/modal/content/diagrams/select?source=context&disableNav=true&pageTitle=${encodeURIComponent("Edit Diagram")}`,size:"max",data:{template:{assetValidationID:s,diagram:n,language:"drawio",title:"Flowchart from selection"}},onClose:()=>{t?.({})}})}catch(a){(0,d.M)("ai_diagram_generated",{feature:"diagram",status:"failure"});let e=a instanceof Error?a.message:"Failed to generate diagram";C(!0),e.includes("WebSocket is not ready")||e.includes("not ready")?D("WebSocket connection not available. Please ensure the diagram generation service is enabled."):e.includes("Failed to generate")||e.includes("could not be converted")?D("Failed to generate diagram. Please try again with simpler text or create a diagram manually."):D(`Failed to generate diagram: ${e}`),h.toast.error("Failed to generate diagram",{description:"Please try again or create a diagram manually."})}})()}},[I,e,v,E,a,R,k]);let O=(0,f.useMemo)(()=>[],[]),P=(0,f.useMemo)(()=>e&&0!==e.trim().length?L?(0,r.jsx)("div",{className:"flex flex-col items-center justify-center gap-3 py-8 px-6",children:(0,r.jsx)("div",{className:"text-center w-full",children:(0,r.jsx)("div",{className:"text-sm font-medium text-destructive",children:A})})}):(0,r.jsxs)("div",{className:"flex flex-col items-center justify-center gap-4 py-8 px-6",children:[(0,r.jsx)(c.y,{size:"md"}),(0,r.jsx)("div",{className:"text-sm text-muted-foreground text-center",children:A})]}):(0,r.jsx)("div",{className:"flex items-center justify-center py-8 px-6",children:(0,r.jsx)("div",{className:"text-sm text-muted-foreground text-center",children:"Please select some text on the page to generate a diagram."})}),[e,A,L]),T=(0,f.useMemo)(()=>({title:"Generate diagram",actions:[{id:"help",icon:g.Ev,label:"Help",type:m.X2.ICON,onClick:()=>{w?.("https://help.gocapable.com/diagrams/create-a-diagram-with-ai-in-confluence.html")}},{id:"close",icon:p.faXmark,label:"Close",type:m.X2.ICON,onClick:()=>{t?.({})}}],visibleActions:2}),[t]);return(0,r.jsx)(u.Z,{id:"diagrams-context-view",header:T,prefix:P,sections:O,emptyState:{noItems:{hidden:!0}}})}})},16334(e,a,t){var r=t(31542),n=t(19296),s=t(60072);function o(){let{settings:e,isError:a,isSettled:t}=(0,s.k)();return(0,r.Rd)()||a?"off":t?(0,n.n1)(e)?"on":"off":"pending"}t.d(a,{},{a:function(){return"on"===o()},g:o})},89325(e,a,t){var r=t(546);t.d(a,{},{M:function(e,a){try{let t=(0,r.Ty)(),n=t.accessor?.shared?.analytics?.activation?.mutate;if(!n)return;n({key:e,props:a}).catch(()=>void 0)}catch{}}})},75859(e,a,t){let r;t.d(a,{$l:()=>p});var n=t(58682),s=t(66551),o=t(16300),i=t(43089),l=t(546),d=t(61843),c=t(37758),m=t(12120);function u(e,a){let t=`${e}:${a}`;r!==t&&(r=t)}function p(){let{sendJsonMessage:e,addSubscription:a,removeSubscription:t,isReady:r,enable:p,transportDisabled:g}=(0,i.b5)(),{subscribe:f}=(0,o.qh)(),h=(0,d.OX)(),[b,y]=(0,n.useState)(()=>(0,c.mO)()),[w,x]=(0,n.useState)(()=>(0,c.cl)());(0,n.useEffect)(()=>{let e=!0;return(0,c.Ne)().then(a=>{e&&(y(a),x((0,c.cl)()))},a=>{e&&y("error")}),()=>{e=!1}},[]);let v=l.rP.useUtils(),k=l.rP.ai.available.useQuery(void 0,{staleTime:6e5,gcTime:18e5,retry:1,refetchOnWindowFocus:!1}),{mutateAsync:E}=l.rP.ai.prepare.useMutation(),{mutateAsync:A}=l.rP.ai.start.useMutation(),D=k.data?.available===!0;(0,n.useEffect)(()=>{!k.isLoading&&D&&u("forge","Forge LLMs answered for this installation")},[k.isLoading,D]);let I=!k.isLoading&&void 0!==b,N="function"==typeof e&&"function"==typeof a,L="refused"!==b&&!(0,c.pR)(),C=h.ready&&h.closed,R=D?C?"unavailable":"forge":L?"disabled"===b||"needs-key"===b||C?"unavailable":"remote":!N||g||C?"unavailable":"websocket",O="unavailable"!==R||"needs-key"!==b||C?void 0:"needs-own-key",P=(0,n.useRef)(h);(0,n.useLayoutEffect)(()=>{P.current=h},[h]);let T=()=>{if(!P.current.ready)throw new m.E("unavailable","AI service is not ready. Please wait a moment and try again.");if(P.current.closed)throw new m.E("unavailable","AI is turned off for this site.")},S=(0,n.useCallback)(async()=>{if(!P.current.ready){let e=Date.now()+15e3;for(;!P.current.ready&&Date.now()<e;)await new Promise(e=>setTimeout(e,200))}T()},[]),B=(0,n.useRef)(new Map),M=(0,n.useRef)(r);M.current=r;let U=(0,n.useCallback)(async()=>{if(M.current)return!0;p?.();let e=Date.now()+15e3;for(;Date.now()<e;)if(await new Promise(e=>setTimeout(e,200)),M.current)return!0;return!1},[p]),_=(0,n.useCallback)(async r=>{let n=await U();return new Promise((o,i)=>{if(!n||!e||!a)return void i(new m.E("unavailable","AI service is not ready. Please wait a moment and try again."));let l=(0,s.A)(),d=B.current,c=!1,u=[],p=()=>{for(let e of(d.delete(l),u))e();window.clearTimeout(h)},g=e=>{c||(c=!0,p(),o(e))},f=e=>{c||(c=!0,p(),i(e))},h=window.setTimeout(()=>f(new m.E("timeout","The AI request timed out. Please try again.")),r.timeoutMs??13e4);d.set(l,{message:"",resolve:g});let b=a("reply",e=>{if(e.requestId!==l)return;let a=d.get(l);a&&(a.message+=e.chunk.delta,e.chunk.finish&&g(a.message))});u.push(()=>t?.("reply",b));let y=a("ai_error",e=>{e.requestId===l&&f(new m.E(e.code,e.message))});u.push(()=>t?.("ai_error",y));let w=a("rate_limited",e=>{e.requestId===l&&f(new m.E("budget_exceeded",e.message??"This site has reached its AI usage limit. Please try again later."))});u.push(()=>t?.("rate_limited",w)),e({action:"message",requestId:l,feature:r.feature,...r.meta?{meta:r.meta}:{},messages:r.messages})})},[U,e,a,t]),F=(0,n.useCallback)(async e=>{let a=(0,s.A)(),{channel:t,token:r}=await E({requestId:a});if(!r)throw new m.E("internal","Could not open a channel for the AI response. Please try again.");return await new Promise((n,s)=>{let o=!1,i=[],l=e=>{if(!o){for(let e of(o=!0,window.clearTimeout(d),i))e();s(e)}},d=window.setTimeout(()=>l(new m.E("timeout","The AI request timed out. Please try again.")),e.timeoutMs??13e4),c=f(t,t=>{if(t&&t.requestId===a)switch(t.action){case"reply":var r=t.chunk.delta;if(!o){for(let e of(o=!0,window.clearTimeout(d),i))e();n(r)}break;case"progress":e.onProgress?.(t.message);break;case"ai_error":l(new m.E(t.code,t.message));break;case"rate_limited":l(new m.E("budget_exceeded",t.message))}},{token:r,replaySeconds:120,global:!0});i.push(c),A({requestId:a,feature:e.feature,messages:e.messages,meta:e.meta}).then(e=>{e.accepted||l(new m.E("budget_exceeded"===e.code?"budget_exceeded":"invalid_request",e.message??"The AI could not accept this request."))}).catch(e=>{l(new m.E("internal",e instanceof Error?e.message:"The AI request failed to start."))})})},[E,A,f]),j=(0,n.useCallback)(async()=>{if(k.data){let e=!0===k.data.available;return e&&u("forge","Forge LLMs answered for this installation"),e}try{let e=await Promise.race([v.ai.available.fetch(),new Promise((e,a)=>setTimeout(()=>a(Error("availability probe timed out")),5e3))]),a=e?.available===!0;return a&&u("forge","Forge LLMs answered for this installation"),a}catch(e){return!1}},[k.data,v]),q=(0,n.useCallback)(async e=>{let a;try{a=await (0,c.Ne)()}catch{a="error"}if("refused"!==a){if("disabled"===a)throw new m.E("unavailable","AI is not available for this site yet.");if(T(),"needs-key"===a){let e="byok_key_missing"===(0,c.ky)()?"Your AI key is missing or invalid. An administrator can update it in Capable settings > AI.":"Built-in AI isn't available in your region. An administrator can add your own OpenAI or Anthropic key in Capable settings > AI.";throw new m.E("unavailable",e)}try{let a=await (0,c.mj)(e,e.timeoutMs??13e4);return u("remote","this app runs AI on its regional Forge Remote API"),a}catch(e){if(!(e instanceof c.PG))throw e;throw new m.E("internal","The AI request could not be started. Please try again.")}}},[]),Y=(0,n.useCallback)(async e=>{await S();let a=await j();if(T(),a)return F(e);if(!(0,c.pR)()){let a=await q(e);if(void 0!==a)return a}return T(),u("websocket","Forge refused the capable-client remote: this install is on an older app major"),_(e)},[S,j,F,_,q]);return(0,n.useMemo)(()=>({generate:Y,isReady:"unavailable"!==R,lane:R,isResolved:I,unavailableReason:O,keyMode:w.mode,keyProvider:w.provider}),[Y,R,I,O,w.mode,w.provider])}},1257(e,a,t){var r=t(58682),n=t(34492),s=t(75859);t.d(a,{},{t:function(e){let{type:a,externalRendering:o}=e,{generate:i,isReady:l}=(0,s.$l)(),d=(0,r.useCallback)(async(e,t,r)=>{let s=n.x[e]??n.x.mermaid,l=await i({feature:"copilot",meta:{language:e,externalRendering:!0===o},messages:[{role:"system",content:s},{role:"user",content:t}],onProgress:r,timeoutMs:13e4});if("diagram"!==a)return l;let d=l;return(d=d.replace(/```mermaid\n/g,"").replace(/\n```/g,"")).replace(/```/g,"")},[i,a,o]);return{createDiagramFromText:(0,r.useCallback)(async(e,a,r,n,s,o)=>{if(!e||0===e.trim().length)return Promise.reject(Error("Input is empty"));let i=function(e,a){let t=e.trim();if(a){let e=Math.max(0,8192-t.length-100);e>0&&(t=`Page context:
${a.substring(0,e)}

${t}`)}return t.substring(0,8192)}(e,r);if(o){let e=i,t="The generated diagram was invalid.";for(let r=0;r<=2;r++){n?.(0===r?"Generating diagram...":`Fixing diagram (attempt ${r+1}/3)...`);let s=await d(a,e,n);n?.("Validating diagram...");let l=await o(s);if(l.ok)return n?.("Diagram generated successfully!"),l.value??s;t=l.error,e=`${i}

The ${a} you produced was invalid: ${t}
Return corrected ${a} that fixes this. Output only the diagram.`}throw Error(t)}if("drawio"===a){let e;for(let a=0;a<=2;a++){n?.(0===a?"Generating diagram...":`Retrying generation (attempt ${a+1}/3)...`);let r=(await d("drawio",i,n)).trim();if(!r){if(e="Generated Mermaid code is empty",2===a)throw Error("Failed to generate diagram. Please try again with simpler text or create a diagram manually.");continue}n?.("Converting...");let{convertMermaidToDrawio:s}=await t.e(93590).then(t.bind(t,68661)),o=await s(r);if(o.includes('<mxCell id="0"')&&o.includes('<mxCell id="1"')&&!o.includes('<mxCell id="2"')){if(e=`Conversion failed - returned blank diagram (attempt ${a+1}/3)`,2===a)throw Error("Failed to generate diagram. The AI-generated diagram code could not be converted. Please try again with simpler text or create a diagram manually.");continue}return o}throw Error(`Failed after 3 attempts: ${e}`)}n?.("Generating diagram...");let l=await d(a,i,n);return n?.("Diagram generated successfully!"),l},[d]),isReady:l}}})},34492(e,a,t){let r={actdiag:`You are an ActDiag programmer. Produce ActDiag syntax only—no explanations.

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
    
    E --\x3e F`};t.d(a,{},{x:r})},955(e,a,t){var r=t(26706),n=t(41498),s=t(23759),o=t(96789),i=t(38287),l=t(58682),d=t(87451),c=t(70708);let m=i.bL,u=i.l9,p=i.YJ;i.ZL;let g=i.Pb,f=i.z6,h=l.forwardRef(({className:e,inset:a,children:t,...n},o)=>(0,r.jsxs)(i.ZP,{ref:o,className:(0,d.cn)("flex cursor-default select-none items-center rounded-ds-medium px-ds-100 py-ds-075 text-sm outline-none focus:bg-ds-background-neutral-subtle data-[state=open]:bg-ds-background-neutral-subtle",a&&"pl-ds-400",e),...n,children:[t,(0,r.jsx)("div",{className:"ml-auto",children:(0,r.jsx)(c.I,{icon:s.Xk,size:"xs"})})]}));h.displayName=i.ZP.displayName;let b=l.forwardRef(({className:e,...a},t)=>(0,r.jsx)(i.G5,{ref:t,className:(0,d.cn)("z-50 min-w-[8rem] overflow-hidden rounded-ds-large border border-ds-border bg-ds-surface-overlay text-ds-text shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",e),...a}));b.displayName=i.G5.displayName;let y=l.forwardRef(({className:e,sideOffset:a=4,...t},n)=>(0,r.jsx)(i.ZL,{children:(0,r.jsx)(i.UC,{ref:n,sideOffset:a,className:(0,d.cn)("z-50 min-w-[8rem] overflow-hidden rounded-ds-large border border-ds-border bg-ds-surface-overlay text-ds-text shadow-md","data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",e),...t})}));y.displayName=i.UC.displayName;let w=l.forwardRef(({className:e,inset:a,...t},n)=>(0,r.jsx)(i.q7,{ref:n,className:(0,d.cn)("relative flex cursor-pointer gap-ds-075 select-none items-center px-ds-100 py-ds-100 text-sm outline-none transition-colors focus:bg-ds-background-neutral-subtle hover:text-ds-text-brand focus:text-ds-text-brand data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",a&&"pl-ds-400",e),...t}));w.displayName=i.q7.displayName;let x=l.forwardRef(({className:e,children:a,checked:t,...s},o)=>(0,r.jsxs)(i.H_,{ref:o,className:(0,d.cn)("relative flex cursor-pointer select-none items-center py-1.5 pl-8 pr-2 text-sm outline-none transition-colors hover:text-primary focus:text-primary data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",e),checked:t,...s,children:[(0,r.jsx)("span",{className:"absolute left-2 flex h-3.5 w-3.5 items-center justify-center",children:(0,r.jsx)(i.VF,{children:(0,r.jsx)(c.I,{icon:n.e6,size:"xs"})})}),a]}));x.displayName=i.H_.displayName;let v=l.forwardRef(({className:e,children:a,...t},n)=>(0,r.jsxs)(i.hN,{ref:n,className:(0,d.cn)("relative flex cursor-pointer select-none items-center py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent hover:text-primary focus:text-accent-foreground data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",e),...t,children:[(0,r.jsx)("span",{className:"absolute left-2 flex h-3.5 w-3.5 items-center justify-center",children:(0,r.jsx)(i.VF,{children:(0,r.jsx)(c.I,{icon:o.RV,size:"xs"})})}),a]}));v.displayName=i.hN.displayName;let k=l.forwardRef(({className:e,inset:a,...t},n)=>(0,r.jsx)(i.JU,{ref:n,className:(0,d.cn)("px-2 py-1.5 text-sm font-semibold select-none",a&&"pl-8",e),...t}));k.displayName=i.JU.displayName;let E=l.forwardRef(({className:e,...a},t)=>(0,r.jsx)(i.wv,{ref:t,className:(0,d.cn)("-mx-1 my-1 h-px bg-muted",e),...a}));E.displayName=i.wv.displayName,t.d(a,{},{Hr:f,Ht:v,I:p,M5:b,SQ:y,_2:w,hO:x,lp:k,lv:g,mB:E,nV:h,rI:m,ty:u})}}]);