"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},a=(new e.Error).stack;a&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[a]="e55f6dfb-35fe-4ab5-a2b0-050abe698207",e._sentryDebugIdIdentifier="sentry-dbid-e55f6dfb-35fe-4ab5-a2b0-050abe698207")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[13240],{792900(e,a,t){var r=t(770050);let o=new Set(["rendered","section_viewed","item_clicked","fallback_used","visual_editor_open","visual_editor_close","ai_open","ai_close","catalogue_selected","pinned","unpinned","modal_opened","advanced_promo_clicked","editor_used","cache_cleared"]);t.d(a,{},{c:function(e,a,t){try{if(a?.action&&o.has(a.action))return;(0,r.TR)()?.count(e,t??1,{attributes:a})}catch{}}})},101257(e,a,t){var r=t(258682),o=t(434492),n=t(834581);t.d(a,{},{t:function(e){let{type:a,externalRendering:i}=e,{generate:s,isReady:l}=(0,n.$l)(),d=(0,r.useCallback)(async(e,t,r)=>{let n=o.x[e]??o.x.mermaid,l=await s({feature:"copilot",meta:{language:e,externalRendering:!0===i},messages:[{role:"system",content:n},{role:"user",content:t}],onProgress:r,timeoutMs:13e4});if("diagram"!==a)return l;let d=l;return(d=d.replace(/```mermaid\n/g,"").replace(/\n```/g,"")).replace(/```/g,"")},[s,a,i]);return{createDiagramFromText:(0,r.useCallback)(async(e,a,r,o,n,i)=>{if(!e||0===e.trim().length)return Promise.reject(Error("Input is empty"));let s=function(e,a){let t=e.trim();if(a){let e=Math.max(0,8192-t.length-100);e>0&&(t=`Page context:
${a.substring(0,e)}

${t}`)}return t.substring(0,8192)}(e,r);if(i){let e=s,t="The generated diagram was invalid.";for(let r=0;r<=2;r++){o?.(0===r?"Generating diagram...":`Fixing diagram (attempt ${r+1}/3)...`);let n=await d(a,e,o);o?.("Validating diagram...");let l=await i(n);if(l.ok)return o?.("Diagram generated successfully!"),l.value??n;t=l.error,e=`${s}

The ${a} you produced was invalid: ${t}
Return corrected ${a} that fixes this. Output only the diagram.`}throw Error(t)}if("drawio"===a){let e;for(let a=0;a<=2;a++){o?.(0===a?"Generating diagram...":`Retrying generation (attempt ${a+1}/3)...`);let r=(await d("drawio",s,o)).trim();if(!r){if(e="Generated Mermaid code is empty",2===a)throw Error("Failed to generate diagram. Please try again with simpler text or create a diagram manually.");continue}o?.("Converting...");let{convertMermaidToDrawio:n}=await t.e(93590).then(t.bind(t,568661)),i=await n(r);if(i.includes('<mxCell id="0"')&&i.includes('<mxCell id="1"')&&!i.includes('<mxCell id="2"')){if(e=`Conversion failed - returned blank diagram (attempt ${a+1}/3)`,2===a)throw Error("Failed to generate diagram. The AI-generated diagram code could not be converted. Please try again with simpler text or create a diagram manually.");continue}return i}throw Error(`Failed after 3 attempts: ${e}`)}o?.("Generating diagram...");let l=await d(a,s,o);return o?.("Diagram generated successfully!"),l},[d]),isReady:l}}})},434492(e,a,t){let r={actdiag:`You are an ActDiag programmer. Produce ActDiag syntax only—no explanations.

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
    
    E --\x3e F`};t.d(a,{},{x:r})},500955(e,a,t){var r=t(926706),o=t(141498),n=t(823759),i=t(696789),s=t(353722),l=t(258682),d=t(787451),c=t(670708),m=t(207959);let u=s.bL,p=s.l9,g=s.YJ;s.ZL;let h=s.Pb,b=s.z6,f=l.forwardRef(({className:e,inset:a,children:t,...o},i)=>(0,r.jsxs)(s.ZP,{ref:i,className:(0,d.cn)("flex cursor-default select-none items-center rounded-ds-medium px-ds-100 py-ds-075 text-sm outline-none focus:bg-ds-background-neutral data-[highlighted]:bg-ds-background-neutral data-[state=open]:bg-ds-background-neutral",a&&"pl-ds-400",e),...o,children:[t,(0,r.jsx)("div",{className:"ml-auto",children:(0,r.jsx)(c.I,{icon:n.Xk,size:"xs"})})]}));f.displayName=s.ZP.displayName;let y=l.forwardRef(({className:e,...a},t)=>(0,r.jsx)(s.G5,{ref:t,className:(0,d.cn)("z-50 min-w-[8rem] overflow-hidden rounded-ds-large border border-ds-border bg-ds-surface-overlay p-ds-050 text-ds-text shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",e),...a}));y.displayName=s.G5.displayName;let x=l.forwardRef(({className:e,sideOffset:a=4,onCloseAutoFocus:t,...o},n)=>(0,r.jsx)(s.ZL,{children:(0,r.jsx)(s.UC,{ref:n,onCloseAutoFocus:(0,m.Q)(t),sideOffset:a,className:(0,d.cn)("z-50 min-w-[8rem] overflow-hidden rounded-ds-large border border-ds-border bg-ds-surface-overlay p-ds-050 text-ds-text shadow-md","data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",e),...o})}));x.displayName=s.UC.displayName;let w=l.forwardRef(({className:e,inset:a,...t},o)=>(0,r.jsx)(s.q7,{ref:o,className:(0,d.cn)("relative flex cursor-pointer gap-ds-075 select-none items-center rounded-ds-medium px-ds-100 py-ds-100 text-sm outline-none transition-colors focus:bg-ds-background-neutral data-[highlighted]:bg-ds-background-neutral focus:text-ds-text data-[disabled]:pointer-events-none data-[disabled]:opacity-50",a&&"pl-ds-400",e),...t}));w.displayName=s.q7.displayName;let k=l.forwardRef(({className:e,children:a,checked:t,...n},i)=>(0,r.jsxs)(s.H_,{ref:i,className:(0,d.cn)("relative flex cursor-pointer select-none items-center rounded-ds-medium py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-ds-background-neutral data-[highlighted]:bg-ds-background-neutral focus:text-ds-text data-[disabled]:pointer-events-none data-[disabled]:opacity-50",e),checked:t,...n,children:[(0,r.jsx)("span",{className:"absolute left-2 flex h-3.5 w-3.5 items-center justify-center",children:(0,r.jsx)(s.VF,{children:(0,r.jsx)(c.I,{icon:o.e6,size:"xs"})})}),a]}));k.displayName=s.H_.displayName;let v=l.forwardRef(({className:e,children:a,...t},o)=>(0,r.jsxs)(s.hN,{ref:o,className:(0,d.cn)("relative flex cursor-pointer select-none items-center rounded-ds-medium py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-ds-background-neutral data-[highlighted]:bg-ds-background-neutral focus:text-ds-text data-[disabled]:pointer-events-none data-[disabled]:opacity-50",e),...t,children:[(0,r.jsx)("span",{className:"absolute left-2 flex h-3.5 w-3.5 items-center justify-center",children:(0,r.jsx)(s.VF,{children:(0,r.jsx)(c.I,{icon:i.RV,size:"xs"})})}),a]}));v.displayName=s.hN.displayName;let D=l.forwardRef(({className:e,inset:a,...t},o)=>(0,r.jsx)(s.JU,{ref:o,className:(0,d.cn)("px-2 py-1.5 text-sm font-semibold select-none",a&&"pl-8",e),...t}));D.displayName=s.JU.displayName;let E=l.forwardRef(({className:e,...a},t)=>(0,r.jsx)(s.wv,{ref:t,className:(0,d.cn)("mx-ds-negative-050 my-ds-050 h-px bg-ds-border",e),...a}));E.displayName=s.wv.displayName,t.d(a,{},{Hr:b,Ht:v,I:g,M5:y,SQ:x,_2:w,hO:k,lp:D,lv:h,mB:E,nV:f,rI:u,ty:p})},207959(e,a,t){t.d(a,{},{Q:function(e){return a=>{let t,r;e?.(a),a.defaultPrevented||(t=document.activeElement,r=a.currentTarget instanceof Node?a.currentTarget:null,t&&t!==document.body&&!r?.contains(t)&&a.preventDefault())}}})},434533(e,a,t){var r=t(258682);let o=()=>!("u"<typeof document)&&("dark"===document.documentElement.getAttribute("data-color-mode")||document.body?.getAttribute("data-color-mode")==="dark"||document.documentElement.classList.contains("dark")||document.body?.classList.contains("dark")===!0);t.d(a,{},{D:()=>{let[e,a]=(0,r.useState)(o);return(0,r.useEffect)(()=>{if("u"<typeof document)return;let e=()=>a(o());e();let t=new MutationObserver(e);return t.observe(document.documentElement,{attributes:!0,attributeFilter:["data-color-mode","class"]}),document.body&&t.observe(document.body,{attributes:!0,attributeFilter:["data-color-mode","class"]}),()=>t.disconnect()},[]),e}})},146794(e,a,t){t.d(a,{M:()=>n});var r=t(995932),o=JSON.parse('{"command":{"bold":"Bold","italic":"Italic","strikethrough":"Strikethrough","horizontalRule":"Horizontal rule","title":"Title","title1":"Title1","link":"Link","quote":"Quote","code":"Code","codeBlock":"Code block","comment":"Comment","imageFromWeb":"Image from Web","uploadImage":"Upload Image","table":"Table","unorderedList":"Unordered list","orderedList":"Ordered list","checkedList":"Checked list","diagram":"Diagram","insert":"Insert","help":"Help","editor":"Editor","liveEditor":"Live editor","preview":"Preview","maximize":"Maximize"},"insert":{"label":"Insert","fromUpload":"From upload","fromWeb":"From web","fromCode":"From code","group":{"image":"Image","diagram":"Diagram","other":"Other"}},"editor":{"placeholder":"Write your markdown here..."},"invalid":{"title":"Invalid markdown provided","description":"The provided markdown is not in a valid format. We detected the language as {{language}}."},"viewer":{"emptyTitle":"Empty markdown document","emptyDescription":"Choose from a URL, blank document, or a pre-designed template","selectSource":"Select source","loading":"Loading markdown"},"comment":{"mentionSomeone":"Mention someone","linkPage":"Link a page","mentionMatching":"Mention someone matching “{{query}}”","linkPageMatching":"Link a page matching “{{query}}”","people":"People","pages":"Pages","noPeople":"No people found","noPages":"No pages found","typeToSearchPages":"Type to search pages","modKey":"Ctrl","boldShortcut":"Bold ({{key}}+B)","italicShortcut":"Italic ({{key}}+I)","linkShortcut":"Link ({{key}}+K)","mentionShortcut":"Mention someone (@)","pageShortcut":"Link a page (/)","submitHint":"{{key}}+Enter","submitTooltip":"{{label}} ({{key}}+Enter)","placeholder":"Add a comment…","submit":"Comment","label":"Comment","cancel":"Cancel"},"inline":{"codeLabel":"{{language}} code"},"image":{"signInToView":"Sign in to view this image","unavailable":"Image unavailable","timedOut":"[Image load timed out: {{name}}]","failed":"[Image failed to load: {{name}}]"},"diagram":{"title":"Diagram","copied":"Copied to clipboard","decreaseSize":"Decrease size","increaseSize":"Increase size","openInModal":"Open in modal","copySource":"Copy diagram source","failed":"Diagram failed to render","rendering":"Rendering diagram","failedStatus":"Diagram rendering failed ({{status, raw}})","failedDetail":"Diagram rendering failed"},"link":{"invalidAnchor":"Invalid anchor","invalidUrl":"Invalid URL"}}');let n=(0,r.Hx)("uiMarkdown",{markdown:o},{de:()=>t.e(50741).then(t.bind(t,734568)).then(e=>e.UI_MARKDOWN_DE),nl:()=>t.e(87324).then(t.bind(t,624498)).then(e=>e.UI_MARKDOWN_NL),es:()=>t.e(68566).then(t.bind(t,83673)).then(e=>e.UI_MARKDOWN_ES),fr:()=>t.e(19866).then(t.bind(t,899335)).then(e=>e.UI_MARKDOWN_FR)})},588585(e,a,t){t.d(a,{T:()=>c});var r=t(926706),o=t(787451),n=t(777213),i=t(258682),s=t(433859),l=t(146794);function d({language:e}){let{t:a}=(0,n.DU)(l.M);return(0,r.jsx)(r.Fragment,{children:a("markdown.inline.codeLabel",{language:e})})}function c(e){let{text:a="",isLoading:t,openUrl:n}=e,l=(0,i.useMemo)(()=>({p:({node:e,...a})=>(0,r.jsx)("p",{className:"inline",...a,children:a.children}),a:({node:e,...a})=>(0,r.jsx)("a",{className:"inline underline",...a,onClick:e=>{if(e.preventDefault(),a.href){let e=function(e){try{let a=e.match(/^https?:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/(.+?)(?:\?.*)?$/);if(a){let[,e,t,r,o]=a;return`https://github.com/${e}/${t}/blob/${r}/${o}`}}catch{}return e}(a.href);n?.(e)}},children:a.children}),code:({node:e,inline:a,className:t,children:n,...i})=>{if(a)return(0,r.jsx)("code",{className:"inline whitespace-pre-wrap",...i,children:n});let s=/language-(\w+)/.exec(t??"");return(0,r.jsxs)("div",{className:"inline-block m-0 px-[0.4em] py-[0.2em] bg-[rgba(175,184,193,0.2)] text-[85%] rounded-default",children:[s&&(0,r.jsx)("div",{className:"p-0.5 text-[0.72rem] underline font-sans font-semibold dark:text-white select-none capitalize",style:{fontSize:"0.5rem"},children:(0,r.jsx)(d,{language:s[1]})}),!a&&s?(0,r.jsx)("pre",{className:(0,o.cn)("whitespace-pre-wrap","border-gray-500",t),children:(0,r.jsx)("code",{className:`language-${s[1]} whitespace-pre-wrap`,...i,children:n})}):(0,r.jsx)("code",{className:t+" whitespace-pre-wrap",...i,children:n})]})}}),[n]);return(0,r.jsx)("div",{className:(0,o.cn)("markdown-body inline",t&&"respondingBubble"),children:(0,r.jsx)(s.oz,{children:a,components:l,skipHtml:!0,disallowedElements:["img"]})})}},172604(e,a,t){var r=t(89407);t.d(a,{},{I:function(e){let a=new TextEncoder().encode(e),t=(0,r.Kc)(a,{level:9});return btoa(String.fromCharCode.apply(null,[...new Uint8Array(t)])).replace(/\+/g,"-").replace(/\//g,"_")}})}}]);