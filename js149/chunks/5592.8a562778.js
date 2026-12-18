"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},a=(new e.Error).stack;a&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[a]="65d146f3-d4a4-48cd-a58f-04bb4bb42f68",e._sentryDebugIdIdentifier="sentry-dbid-65d146f3-d4a4-48cd-a58f-04bb4bb42f68")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[5592],{305411(e,a,t){t.r(a);var r=t(926706),n=t(884766),o=t(47407),i=t(154581);t.d(a,{},{default:function({onSelect:e}){let{context:a}=(0,n.wC)(),t=a?.extension?.space?.id;return(0,r.jsx)(i.v,{mode:i.z.INSERT,referenceOnly:!0,defaultSection:t?o.X:o.I,spaceId:t,onSelect:a=>e({id:a.id,title:a.title}),onSelectionCleared:()=>e(void 0)})}})},645791(e,a,t){t.d(a,{y:()=>s});var r=t(884766),n=t(276239),o=t(920239),i=t(750010),l=t(497015);function s(){let{accountId:e}=(0,r.wC)(),{fetch:a}=(0,i.Tp)(),t=(0,n.ws)(e),{data:s,isLoading:c}=(0,o.I)({queryKey:["conf-is-site-admin",e],queryFn:async()=>{let t=await (0,l.im)(e,a);return t?.operations?.some(e=>"administer"===e.operation&&"application"===e.targetType)??!1},enabled:t,staleTime:6e5});return{isSiteAdmin:!0===s,isLoading:t&&c,isResolved:void 0!==s}}},792900(e,a,t){var r=t(770050);let n=new Set(["rendered","section_viewed","item_clicked","fallback_used","visual_editor_open","visual_editor_close","ai_open","ai_close","catalogue_selected","pinned","unpinned","modal_opened","advanced_promo_clicked","editor_used","cache_cleared"]);t.d(a,{},{c:function(e,a,t){try{if(a?.action&&n.has(a.action))return;(0,r.TR)()?.count(e,t??1,{attributes:a})}catch{}}})},101257(e,a,t){var r=t(258682),n=t(434492),o=t(834581);t.d(a,{},{t:function(e){let{type:a,externalRendering:i}=e,{generate:l,isReady:s}=(0,o.$l)(),c=(0,r.useCallback)(async(e,t,r)=>{let o=n.x[e]??n.x.mermaid,s=await l({feature:"copilot",meta:{language:e,externalRendering:!0===i},messages:[{role:"system",content:o},{role:"user",content:t}],onProgress:r,timeoutMs:13e4});if("diagram"!==a)return s;let c=s;return(c=c.replace(/```mermaid\n/g,"").replace(/\n```/g,"")).replace(/```/g,"")},[l,a,i]);return{createDiagramFromText:(0,r.useCallback)(async(e,a,r,n,o,i)=>{if(!e||0===e.trim().length)return Promise.reject(Error("Input is empty"));let l=function(e,a){let t=e.trim();if(a){let e=Math.max(0,8192-t.length-100);e>0&&(t=`Page context:
${a.substring(0,e)}

${t}`)}return t.substring(0,8192)}(e,r);if(i){let e=l,t="The generated diagram was invalid.";for(let r=0;r<=2;r++){n?.(0===r?"Generating diagram...":`Fixing diagram (attempt ${r+1}/3)...`);let o=await c(a,e,n);n?.("Validating diagram...");let s=await i(o);if(s.ok)return n?.("Diagram generated successfully!"),s.value??o;t=s.error,e=`${l}

The ${a} you produced was invalid: ${t}
Return corrected ${a} that fixes this. Output only the diagram.`}throw Error(t)}if("drawio"===a){let e;for(let a=0;a<=2;a++){n?.(0===a?"Generating diagram...":`Retrying generation (attempt ${a+1}/3)...`);let r=(await c("drawio",l,n)).trim();if(!r){if(e="Generated Mermaid code is empty",2===a)throw Error("Failed to generate diagram. Please try again with simpler text or create a diagram manually.");continue}n?.("Converting...");let{convertMermaidToDrawio:o}=await t.e(93590).then(t.bind(t,568661)),i=await o(r);if(i.includes('<mxCell id="0"')&&i.includes('<mxCell id="1"')&&!i.includes('<mxCell id="2"')){if(e=`Conversion failed - returned blank diagram (attempt ${a+1}/3)`,2===a)throw Error("Failed to generate diagram. The AI-generated diagram code could not be converted. Please try again with simpler text or create a diagram manually.");continue}return i}throw Error(`Failed after 3 attempts: ${e}`)}n?.("Generating diagram...");let s=await c(a,l,n);return n?.("Diagram generated successfully!"),s},[c]),isReady:s}}})},148247(e,a,t){t.d(a,{},{M:{prefix:"fac",iconName:"mcp",icon:[24,24,[],"","M15.688 2.343a2.588 2.588 0 00-3.61 0l-9.626 9.44a.863.863 0 01-1.203 0 .823.823 0 010-1.18l9.626-9.44a4.313 4.313 0 016.016 0 4.116 4.116 0 011.204 3.54 4.3 4.3 0 013.609 1.18l.05.05a4.115 4.115 0 010 5.9l-8.706 8.537a.274.274 0 000 .393l1.788 1.754a.823.823 0 010 1.18.863.863 0 01-1.203 0l-1.788-1.753a1.92 1.92 0 010-2.754l8.706-8.538a2.47 2.47 0 000-3.54l-.05-.049a2.588 2.588 0 00-3.607-.003l-7.172 7.034-.002.002-.098.097a.863.863 0 01-1.204 0 .823.823 0 010-1.18l7.273-7.133a2.47 2.47 0 00-.003-3.537z M14.485 4.703a.823.823 0 000-1.18.863.863 0 00-1.204 0l-7.119 6.982a4.115 4.115 0 000 5.9 4.314 4.314 0 006.016 0l7.12-6.982a.823.823 0 000-1.18.863.863 0 00-1.204 0l-7.119 6.982a2.588 2.588 0 01-3.61 0 2.47 2.47 0 010-3.54l7.12-6.982z"]}})},434492(e,a,t){let r={actdiag:`You are an ActDiag programmer. Produce ActDiag syntax only—no explanations.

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
    
    E --\x3e F`};t.d(a,{},{x:r})},31196(e,a,t){t.d(a,{K:()=>i});var r=t(926706),n=t(258682),o=t(135170);let i=({id:e,actions:a})=>a?(0,r.jsx)("div",{id:e,className:"flex flex-row space-x-2 items-center",children:a.map(e=>e&&!n.isValidElement(e)&&"object"==typeof e&&e.type?(0,n.createElement)(o.r,{...e,key:e.key??e.id}):e)},e):null},45296(e,a,t){t.d(a,{u:()=>o});var r=t(995932),n=JSON.parse('{"beta":"Beta","more":"More","advanced":"Advanced","advancedOnly":"Available on the Advanced edition","advancedUpgrade":"Advanced upgrade","capabilities":"Capabilities","keyboardHintReorder":"Use the Left and Right arrow keys to move between navigation items, Home and End to jump to the first or last. Press Alt plus Left or Right arrow to reorder.","keyboardHint":"Use the Left and Right arrow keys to move between navigation items, Home and End to jump to the first or last.","settings":"Settings","label":"Capable navigation","close":"Close","search":"Search","ctrlShortcut":"Ctrl K","loading":"Loading…","unknown":"Unknown","navigation":"Navigation","settingsSections":"Settings sections","openFullscreen":"Open Capable Fullscreen"}');let o=(0,r.Hx)("layout",{nav:n},{de:()=>t.e(58843).then(t.bind(t,370616)).then(e=>e.LAYOUT_DE),nl:()=>t.e(29622).then(t.bind(t,233669)).then(e=>e.LAYOUT_NL),es:()=>t.e(75816).then(t.bind(t,685250)).then(e=>e.LAYOUT_ES),fr:()=>t.e(4528).then(t.bind(t,93865)).then(e=>e.LAYOUT_FR)})},146794(e,a,t){t.d(a,{M:()=>o});var r=t(995932),n=JSON.parse('{"command":{"bold":"Bold","italic":"Italic","strikethrough":"Strikethrough","horizontalRule":"Horizontal rule","title":"Title","title1":"Title1","link":"Link","quote":"Quote","code":"Code","codeBlock":"Code block","comment":"Comment","imageFromWeb":"Image from Web","uploadImage":"Upload Image","table":"Table","unorderedList":"Unordered list","orderedList":"Ordered list","checkedList":"Checked list","diagram":"Diagram","insert":"Insert","help":"Help","editor":"Editor","liveEditor":"Live editor","preview":"Preview","maximize":"Maximize"},"insert":{"label":"Insert","fromUpload":"From upload","fromWeb":"From web","fromCode":"From code","group":{"image":"Image","diagram":"Diagram","other":"Other"}},"editor":{"placeholder":"Write your markdown here..."},"invalid":{"title":"Invalid markdown provided","description":"The provided markdown is not in a valid format. We detected the language as {{language}}."},"viewer":{"emptyTitle":"Empty markdown document","emptyDescription":"Choose from a URL, blank document, or a pre-designed template","selectSource":"Select source","loading":"Loading markdown"},"comment":{"mentionSomeone":"Mention someone","linkPage":"Link a page","mentionMatching":"Mention someone matching “{{query}}”","linkPageMatching":"Link a page matching “{{query}}”","people":"People","pages":"Pages","noPeople":"No people found","noPages":"No pages found","typeToSearchPages":"Type to search pages","modKey":"Ctrl","boldShortcut":"Bold ({{key}}+B)","italicShortcut":"Italic ({{key}}+I)","linkShortcut":"Link ({{key}}+K)","mentionShortcut":"Mention someone (@)","pageShortcut":"Link a page (/)","submitHint":"{{key}}+Enter","submitTooltip":"{{label}} ({{key}}+Enter)","placeholder":"Add a comment…","submit":"Comment","label":"Comment","cancel":"Cancel"},"inline":{"codeLabel":"{{language}} code"},"image":{"signInToView":"Sign in to view this image","unavailable":"Image unavailable","timedOut":"[Image load timed out: {{name}}]","failed":"[Image failed to load: {{name}}]"},"diagram":{"title":"Diagram","copied":"Copied to clipboard","decreaseSize":"Decrease size","increaseSize":"Increase size","openInModal":"Open in modal","copySource":"Copy diagram source","failed":"Diagram failed to render","rendering":"Rendering diagram","failedStatus":"Diagram rendering failed ({{status, raw}})","failedDetail":"Diagram rendering failed"},"link":{"invalidAnchor":"Invalid anchor","invalidUrl":"Invalid URL"}}');let o=(0,r.Hx)("uiMarkdown",{markdown:n},{de:()=>t.e(50741).then(t.bind(t,734568)).then(e=>e.UI_MARKDOWN_DE),nl:()=>t.e(87324).then(t.bind(t,624498)).then(e=>e.UI_MARKDOWN_NL),es:()=>t.e(68566).then(t.bind(t,83673)).then(e=>e.UI_MARKDOWN_ES),fr:()=>t.e(19866).then(t.bind(t,899335)).then(e=>e.UI_MARKDOWN_FR)})},588585(e,a,t){t.d(a,{T:()=>d});var r=t(926706),n=t(787451),o=t(777213),i=t(258682),l=t(433859),s=t(146794);function c({language:e}){let{t:a}=(0,o.DU)(s.M);return(0,r.jsx)(r.Fragment,{children:a("markdown.inline.codeLabel",{language:e})})}function d(e){let{text:a="",isLoading:t,openUrl:o}=e,s=(0,i.useMemo)(()=>({p:({node:e,...a})=>(0,r.jsx)("p",{className:"inline",...a,children:a.children}),a:({node:e,...a})=>(0,r.jsx)("a",{className:"inline underline",...a,onClick:e=>{if(e.preventDefault(),a.href){let e=function(e){try{let a=e.match(/^https?:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/(.+?)(?:\?.*)?$/);if(a){let[,e,t,r,n]=a;return`https://github.com/${e}/${t}/blob/${r}/${n}`}}catch{}return e}(a.href);o?.(e)}},children:a.children}),code:({node:e,inline:a,className:t,children:o,...i})=>{if(a)return(0,r.jsx)("code",{className:"inline whitespace-pre-wrap",...i,children:o});let l=/language-(\w+)/.exec(t??"");return(0,r.jsxs)("div",{className:"inline-block m-0 px-[0.4em] py-[0.2em] bg-[rgba(175,184,193,0.2)] text-[85%] rounded-default",children:[l&&(0,r.jsx)("div",{className:"p-0.5 text-[0.72rem] underline font-sans font-semibold dark:text-white select-none capitalize",style:{fontSize:"0.5rem"},children:(0,r.jsx)(c,{language:l[1]})}),!a&&l?(0,r.jsx)("pre",{className:(0,n.cn)("whitespace-pre-wrap","border-gray-500",t),children:(0,r.jsx)("code",{className:`language-${l[1]} whitespace-pre-wrap`,...i,children:o})}):(0,r.jsx)("code",{className:t+" whitespace-pre-wrap",...i,children:o})]})}}),[o]);return(0,r.jsx)("div",{className:(0,n.cn)("markdown-body inline",t&&"respondingBubble"),children:(0,r.jsx)(l.oz,{children:a,components:s,skipHtml:!0,disallowedElements:["img"]})})}},172604(e,a,t){var r=t(89407);t.d(a,{},{I:function(e){let a=new TextEncoder().encode(e),t=(0,r.Kc)(a,{level:9});return btoa(String.fromCharCode.apply(null,[...new Uint8Array(t)])).replace(/\+/g,"-").replace(/\//g,"_")}})},609124(e,a){a.mw={prefix:"far",iconName:"dash",icon:[512,512,["minus-large"],"e404","M0 256c0-13.3 10.7-24 24-24l464 0c13.3 0 24 10.7 24 24s-10.7 24-24 24L24 280c-13.3 0-24-10.7-24-24z"]},a.AJ=a.mw},168130(e,a,t){var r=t(258682);function n(e,a,t,n){var o=this,i=(0,r.useRef)(null),l=(0,r.useRef)(0),s=(0,r.useRef)(0),c=(0,r.useRef)(null),d=(0,r.useRef)([]),u=(0,r.useRef)(),m=(0,r.useRef)(),p=(0,r.useRef)(e),g=(0,r.useRef)(!0),h=(0,r.useRef)(),b=(0,r.useRef)();p.current=e;var f="u">typeof window,y=!a&&0!==a&&f;if("function"!=typeof e)throw TypeError("Expected a function");a=+a||0;var w=!!(t=t||{}).leading,v=!("trailing"in t)||!!t.trailing,k=!!t.flushOnExit&&v,x="maxWait"in t,D="debounceOnServer"in t&&!!t.debounceOnServer,E=x?Math.max(+t.maxWait||0,a):null,L=(0,r.useMemo)(function(){var e=function(e){var a=d.current,t=u.current;return d.current=u.current=null,l.current=e,s.current=s.current||e,m.current=p.current.apply(t,a)},t=function(e,a){y&&cancelAnimationFrame(c.current),c.current=y?requestAnimationFrame(e):setTimeout(e,a)},r=function(e){if(!g.current)return!1;var t=e-i.current;return!i.current||t>=a||t<0||x&&e-l.current>=E},L=function(a){return c.current=null,v&&d.current?e(a):(d.current=u.current=null,m.current)},A=function e(){var n=Date.now();if(w&&s.current===l.current&&I(),r(n))return L(n);if(g.current){var o=a-(n-i.current);t(e,x?Math.min(o,E-(n-l.current)):o)}},I=function(){n&&n({})},O=function(){if(f||D){var n,s=Date.now(),p=r(s);if(d.current=[].slice.call(arguments),u.current=o,i.current=s,k&&!h.current&&(h.current=function(){var e;"hidden"===(null==(e=globalThis.document)?void 0:e.visibilityState)&&b.current.flush()},null==(n=globalThis.document)||null==n.addEventListener||n.addEventListener("visibilitychange",h.current)),p){if(!c.current&&g.current)return l.current=i.current,t(A,a),w?e(i.current):m.current;if(x)return t(A,a),e(i.current)}return c.current||t(A,a),m.current}};return O.cancel=function(){var e=c.current;e&&(y?cancelAnimationFrame(c.current):clearTimeout(c.current)),l.current=0,d.current=i.current=u.current=c.current=null,e&&n&&n({})},O.isPending=function(){return!!c.current},O.flush=function(){return c.current?L(Date.now()):m.current},O},[w,x,a,E,v,k,y,f,D,n]);return b.current=L,(0,r.useEffect)(function(){return g.current=!0,function(){var e;k&&b.current.flush(),h.current&&(null==(e=globalThis.document)||null==e.removeEventListener||e.removeEventListener("visibilitychange",h.current),h.current=null),g.current=!1}},[k]),L}function o(e,a){return e===a}t.d(a,{},{YQ:n,d7:function(e,a,t){var i=t&&t.equalityFn||o,l=(0,r.useRef)(e),s=(0,r.useState)({})[1],c=n((0,r.useCallback)(function(e){l.current=e,s({})},[s]),a,t,s),d=(0,r.useRef)(e);return i(d.current,e)||(c(e),d.current=e),[l.current,c]}})}}]);