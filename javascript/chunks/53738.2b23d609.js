"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},a=(new e.Error).stack;a&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[a]="83ea67da-1dbc-473d-afd7-846269b7cff4",e._sentryDebugIdIdentifier="sentry-dbid-83ea67da-1dbc-473d-afd7-846269b7cff4")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[53738],{92900(e,a,t){var r=t(70050);let n=new Set(["rendered","section_viewed","item_clicked","fallback_used","visual_editor_open","visual_editor_close","ai_open","ai_close","catalogue_selected","pinned","unpinned","modal_opened","advanced_promo_clicked","editor_used","cache_cleared"]);t.d(a,{},{c:function(e,a,t){try{if(a?.action&&n.has(a.action))return;(0,r.TR)()?.count(e,t??1,{attributes:a})}catch{}}})},89325(e,a,t){var r=t(546);t.d(a,{},{M:function(e,a){try{let t=(0,r.Ty)(),n=t.accessor?.shared?.analytics?.activation?.mutate;if(!n)return;n({key:e,props:a}).catch(()=>void 0)}catch{}}})},1257(e,a,t){var r=t(58682),n=t(34492),o=t(75859);t.d(a,{},{t:function(e){let{type:a,externalRendering:i}=e,{generate:s,isReady:l}=(0,o.$l)(),c=(0,r.useCallback)(async(e,t,r)=>{let o=n.x[e]??n.x.mermaid,l=await s({feature:"copilot",meta:{language:e,externalRendering:!0===i},messages:[{role:"system",content:o},{role:"user",content:t}],onProgress:r,timeoutMs:13e4});if("diagram"!==a)return l;let c=l;return(c=c.replace(/```mermaid\n/g,"").replace(/\n```/g,"")).replace(/```/g,"")},[s,a,i]);return{createDiagramFromText:(0,r.useCallback)(async(e,a,r,n,o,i)=>{if(!e||0===e.trim().length)return Promise.reject(Error("Input is empty"));let s=function(e,a){let t=e.trim();if(a){let e=Math.max(0,8192-t.length-100);e>0&&(t=`Page context:
${a.substring(0,e)}

${t}`)}return t.substring(0,8192)}(e,r);if(i){let e=s,t="The generated diagram was invalid.";for(let r=0;r<=2;r++){n?.(0===r?"Generating diagram...":`Fixing diagram (attempt ${r+1}/3)...`);let o=await c(a,e,n);n?.("Validating diagram...");let l=await i(o);if(l.ok)return n?.("Diagram generated successfully!"),l.value??o;t=l.error,e=`${s}

The ${a} you produced was invalid: ${t}
Return corrected ${a} that fixes this. Output only the diagram.`}throw Error(t)}if("drawio"===a){let e;for(let a=0;a<=2;a++){n?.(0===a?"Generating diagram...":`Retrying generation (attempt ${a+1}/3)...`);let r=(await c("drawio",s,n)).trim();if(!r){if(e="Generated Mermaid code is empty",2===a)throw Error("Failed to generate diagram. Please try again with simpler text or create a diagram manually.");continue}n?.("Converting...");let{convertMermaidToDrawio:o}=await t.e(93590).then(t.bind(t,68661)),i=await o(r);if(i.includes('<mxCell id="0"')&&i.includes('<mxCell id="1"')&&!i.includes('<mxCell id="2"')){if(e=`Conversion failed - returned blank diagram (attempt ${a+1}/3)`,2===a)throw Error("Failed to generate diagram. The AI-generated diagram code could not be converted. Please try again with simpler text or create a diagram manually.");continue}return i}throw Error(`Failed after 3 attempts: ${e}`)}n?.("Generating diagram...");let l=await c(a,s,n);return n?.("Diagram generated successfully!"),l},[c]),isReady:l}}})},34492(e,a,t){let r={actdiag:`You are an ActDiag programmer. Produce ActDiag syntax only—no explanations.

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
    
    E --\x3e F`};t.d(a,{},{x:r})},88169(e,a,t){var r=t(26706),n=t(64149),o=t(92820),i=t(23759),s=t(32972),l=t(55936),c=t(58682),d=t(10383),u=t(87451),m=t(70708);let p=(0,c.forwardRef)(({className:e,direction:a,...t},n)=>(0,r.jsx)(d.YJ,{groupRef:n,orientation:a,className:(0,u.cn)("flex h-full w-full","vertical"===a&&"flex-col",e),...t})),g=(0,c.forwardRef)(({onCollapse:e,onExpand:a,onReset:t,order:n,onResize:o,...i},s)=>{let l=(0,c.useRef)(null),u=(0,c.useCallback)((t,r,n)=>{o?.(t,r,n);let i=t.asPercentage<=.01,s=l.current;null!==s&&(!s&&i?e?.():s&&!i&&a?.()),l.current=i},[e,a,o]);return(0,r.jsx)(d.Zk,{panelRef:s,onResize:e||a?u:o,...i})}),h={left:i.Xk,right:o.Wz,up:n.Jt,down:s.w2},b={left:o.Wz,right:i.Xk,up:s.w2,down:n.Jt};t.d(a,{},{HK:p,WM:({withHandle:e,onDoubleClick:a,className:t,...n})=>(0,r.jsx)(d.wv,{className:(0,u.cn)("relative flex w-px items-center justify-center","bg-border hover:bg-primary dark:hover:bg-slate-200 hover:border-x-primary dark:hover:border-x-slate-200 border-none","after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:outline-none","focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1","aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full","aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1","aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:-translate-y-1/2","aria-[orientation=horizontal]:after:translate-x-0 [&[aria-orientation=horizontal]>div]:rotate-90","transitionable",t),...n,children:e&&(0,r.jsx)("div",{className:"z-[50] flex h-6 w-3 bg-slate-200 dark:bg-slate-600 items-center justify-center rounded-default border border-slate-200 dark:border-slate-600",children:(0,r.jsx)(m.I,{icon:l.Qy,size:"xxs"})})}),d:function(e,a,t,r=300,n=30){let o=e.current;if(!o)return;let i=Object.keys(a),s=1e3/n,l=performance.now(),c=l;requestAnimationFrame(function e(n){let d=Math.min((n-l)/r,1),u={};for(let e of i){let r=t[e]??0,n=a[e]??0;u[e]=Math.floor(100*(r+(n-r)*d))/100}try{o?.setLayout(u)}catch{}d<1&&(n-c>=s&&(c=n),requestAnimationFrame(e))})},w7:({className:e,onClick:a,open:t,direction:n,...o})=>{let i="left"===n||"right"===n,s=(0,c.useMemo)(()=>{switch(n){case"left":return(0,u.cn)("absolute top-1/2 z-[999]",t?"":"-left-6","translate-y-[-50%]");case"right":return(0,u.cn)("absolute top-1/2 z-[999]",t?"":"-right-6","translate-y-[-50%]");case"up":return(0,u.cn)("absolute left-1/2 z-[999]",t?"":"-top-6","translate-x-[-50%]");case"down":return(0,u.cn)("absolute left-1/2 z-[999]",t?"":"-bottom-6","translate-x-[-50%]");default:return""}},[n,t]),l=(0,c.useMemo)(()=>(0,u.cn)("border border-ds-border bg-ds-surface shadow-sm","hover:bg-ds-surface-hovered hover:text-ds-text hover:ring-1 hover:ring-ds-border-focused","transition-all duration-200","rounded-ds-medium","text-sm font-medium"),[]);return(0,r.jsxs)(d.wv,{className:(0,u.cn)("group relative flex items-center justify-center","border-none","after:absolute after:inset-y-0 focus-visible:outline-none","focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1","aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full","aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1","aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:-translate-y-1/2","aria-[orientation=horizontal]:after:translate-x-0","transitionable",e),...o,children:[(0,r.jsx)("div",{className:(0,u.cn)("pointer-events-none absolute bg-border group-hover:bg-primary",i?"left-1/2 -translate-x-1/2 inset-y-0 w-px":"inset-x-0 top-1/2 -translate-y-1/2 w-full h-px")}),(0,r.jsx)("div",{className:(0,u.cn)(s,"pointer-events-none","up"!==n&&"down"!==n&&"[&[aria-orientation=horizontal]>div>&]:rotate-90"),children:(0,r.jsx)("button",{className:(0,u.cn)("px-1 py-1",l,"!cursor-pointer pointer-events-auto"),onClick:a,onMouseDown:e=>e.stopPropagation(),onMouseEnter:e=>{e.currentTarget.style.cursor="pointer";let a=e.currentTarget.parentElement?.parentElement??null;a&&(a.style.cursor="pointer")},onMouseLeave:e=>{let a=e.currentTarget.parentElement?.parentElement??null;a&&(a.style.cursor="")},children:(0,r.jsx)(m.I,{icon:t?h[n]:b[n],size:"sm"})})})]})},wV:g})},88585(e,a,t){t.d(a,{T:()=>s});var r=t(26706),n=t(87451),o=t(58682),i=t(88338);function s(e){let{text:a="",isLoading:t,openUrl:s}=e,l=(0,o.useMemo)(()=>({p:({node:e,...a})=>(0,r.jsx)("p",{className:"inline",...a,children:a.children}),a:({node:e,...a})=>(0,r.jsx)("a",{className:"inline underline",...a,onClick:e=>{if(e.preventDefault(),a.href){let e=function(e){try{let a=e.match(/^https?:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/(.+?)(?:\?.*)?$/);if(a){let[,e,t,r,n]=a;return`https://github.com/${e}/${t}/blob/${r}/${n}`}}catch{}return e}(a.href);s?.(e)}},children:a.children}),code:({node:e,inline:a,className:t,children:o,...i})=>{if(a)return(0,r.jsx)("code",{className:"inline whitespace-pre-wrap",...i,children:o});let s=/language-(\w+)/.exec(t??"");return(0,r.jsxs)("div",{className:"inline-block m-0 px-[0.4em] py-[0.2em] bg-[rgba(175,184,193,0.2)] text-[85%] rounded-default",children:[s&&(0,r.jsx)("div",{className:"p-0.5 text-[0.72rem] underline font-sans font-semibold dark:text-white select-none capitalize",style:{fontSize:"0.5rem"},children:`${s[1]} code`}),!a&&s?(0,r.jsx)("pre",{className:(0,n.cn)("whitespace-pre-wrap","border-gray-500",t),children:(0,r.jsx)("code",{className:`language-${s[1]} whitespace-pre-wrap`,...i,children:o})}):(0,r.jsx)("code",{className:t+" whitespace-pre-wrap",...i,children:o})]})}}),[s]);return(0,r.jsx)("div",{className:(0,n.cn)("markdown-body inline",t&&"respondingBubble"),children:(0,r.jsx)(i.oz,{children:a,components:l,skipHtml:!0,disallowedElements:["img"]})})}},72604(e,a,t){var r=t(11788);t.d(a,{},{I:function(e){let a=new TextEncoder().encode(e),t=(0,r.Kc)(a,{level:9});return btoa(String.fromCharCode.apply(null,[...new Uint8Array(t)])).replace(/\+/g,"-").replace(/\//g,"_")}})}}]);