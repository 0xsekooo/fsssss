"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="d16cd7b3-1e55-4ef7-a7ed-32ef640d26b2",e._sentryDebugIdIdentifier="sentry-dbid-d16cd7b3-1e55-4ef7-a7ed-32ef640d26b2")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[85645],{328261(e,t,a){a.r(t);var o=a(926706),i=a(750010),r=a(884766),n=a(828533),s=a(101257),l=a(434220),d=a(189325),c=a(915908),m=a(76242),p=a(796285),g=a(777213),u=a(595755),h=a(794568),b=a(258682),f=a(375934),y=a(666551),x=a(62536),v=a(916334),w=a(768249);a.d(t,{},{default:function(){let{t:e}=(0,g.DU)(x.y),{selectedText:t}=(0,i.Tp)(),{openModal:a,closeModal:D,openUrl:k}=(0,r.wC)(),{flags:C}=(0,n.LK)(),{createDiagramFromText:A,isReady:S}=(0,s.t)({type:"diagram",externalRendering:(0,v.a)()}),{jwt:E}=(0,l.iu)(),[I,N]=(0,b.useState)(()=>(0,w.x)("page.context.connectingService")),[R,L]=(0,b.useState)(!1),[T,F]=(0,b.useState)(!1),O=C?.includes("websockets:enabled");(0,b.useEffect)(()=>{if(!R&&t&&0!==t.trim().length&&E){if(!O){F(!0),N((0,w.x)("page.context.aiDisabled"));return}if(!S)return void N((0,w.x)("page.context.connecting"));L(!0),N((0,w.x)("page.context.generating")),F(!1),(async()=>{try{if(!t||0===t.trim().length)throw Error((0,w.x)("page.context.noTextSelected"));let e=t.trim(),o=await A(e,"drawio",void 0,e=>{N(e||(0,w.x)("page.context.generating"))},E);(0,d.M)("ai_diagram_generated",{feature:"diagram",status:"success"});let i=(0,y.A)();a?.({path:`/conf/modal/content/diagrams/select?source=context&disableNav=true&pageTitle=${encodeURIComponent((0,w.x)("page.context.editDiagram"))}`,size:"max",data:{template:{assetValidationID:i,diagram:o,language:"drawio",title:(0,w.x)("page.context.defaultTitle")}},onClose:()=>{D?.({})}})}catch(t){(0,d.M)("ai_diagram_generated",{feature:"diagram",status:"failure"});let e=t instanceof Error?t.message:(0,w.x)("page.context.failed");F(!0),e.includes("WebSocket is not ready")||e.includes("not ready")?N((0,w.x)("page.context.wsUnavailable")):e.includes("Failed to generate")||e.includes("could not be converted")?N((0,w.x)("page.context.generationFailedSimple")):N((0,w.x)("page.context.generationFailedReason",{reason:e})),f.toast.error((0,w.x)("page.context.failed"),{description:(0,w.x)("page.context.failedDescription")})}})()}},[R,t,A,E,a,O,S]);let M=(0,b.useMemo)(()=>[],[]),B=(0,b.useMemo)(()=>t&&0!==t.trim().length?T?(0,o.jsx)("div",{className:"flex flex-col items-center justify-center gap-3 py-8 px-6",children:(0,o.jsx)("div",{className:"text-center w-full",children:(0,o.jsx)("div",{className:"text-sm font-medium text-destructive",children:I})})}):(0,o.jsxs)("div",{className:"flex flex-col items-center justify-center gap-4 py-8 px-6",children:[(0,o.jsx)(c.y,{size:"md"}),(0,o.jsx)("div",{className:"text-sm text-muted-foreground text-center",children:I})]}):(0,o.jsx)("div",{className:"flex items-center justify-center py-8 px-6",children:(0,o.jsx)("div",{className:"text-sm text-muted-foreground text-center",children:e("page.context.selectText")})}),[t,I,T,e]),P=(0,b.useMemo)(()=>({title:e("page.context.title"),actions:[{id:"help",icon:h.Ev,label:e("page.context.help"),type:m.X2.ICON,onClick:()=>{k?.("https://help.gocapable.com/diagrams/create-a-diagram-with-ai-in-confluence.html")}},{id:"close",icon:u.faXmark,label:e("page.context.close"),type:m.X2.ICON,onClick:()=>{D?.({})}}],visibleActions:2}),[D,e]);return(0,o.jsx)(p.Z,{id:"diagrams-context-view",header:P,prefix:B,sections:M,emptyState:{noItems:{hidden:!0}}})}})},916334(e,t,a){var o=a(531542),i=a(719296),r=a(860072);function n(){let{settings:e,isError:t,isSettled:a}=(0,r.k)();return(0,o.Rd)()||t?"off":a?(0,i.n1)(e)?"on":"off":"pending"}a.d(t,{},{a:function(){return"on"===n()},g:n})},768249(e,t,a){var o=a(777213),i=a(15960),r=a(62536);a.d(t,{},{J:function(e,t){return(0,o.J8)(i.k)(e,t)},x:function(e,t){return(0,o.J8)(r.y)(e,t)}})},15960(e,t,a){a.d(t,{k:()=>r});var o=a(995932),i=JSON.parse('{"empty":{"mine":{"title":"No diagrams found","description":"You haven\'t inserted any diagrams on pages in this space"},"all":{"title":"No diagrams found","description":"No diagrams have been inserted on pages in this space"},"spaceTemplates":{"title":"No space templates found","description":"Create diagram templates to easily share diagrams with your team"},"globalTemplates":{"title":"No global templates found","description":"Create diagram templates to easily share diagrams with your company"},"collection":{"title":"This collection is empty","description":"In Diagrams on pages, drag diagrams onto this collection in the sidebar, or add them from a diagram\'s right-click menu or its Details panel. New additions can take a moment to appear after a reload."},"apiError":{"title":"Confluence API Failure","description":"We encountered an error while fetching data from Confluence. Please try refreshing the page or contact support if the issue persists."}},"collectionsRoot":{"intro":{"space":"Collections gather related diagrams in one place without moving them off their pages.","global":"Global collections gather related diagrams from any space without moving them off their pages."},"create":{"title":{"space":"Group diagrams into collections","global":"Group diagrams across spaces"},"hint":"Create a collection, then drag diagrams on pages into it."},"browse":{"title":{"space":"Browse this space\'s collections","global":"Browse global collections"},"hint":"Choose a collection in the sidebar to see its diagrams."},"readOnly":{"title":{"space":"No collections in this space yet","global":"No global collections yet"},"hint":"Creating one needs permission to create content here."}},"item":{"deleted":"Deleted diagram","recentlyDeleted":"Recently deleted","moved":"Moved diagram","recentlyMoved":"Recently moved","untitled":"Untitled diagram","noDescription":"no description","deletedToast":"Diagram deleted","deleteFailed":"Failed to delete diagram"},"table":{"renaming":"Renaming diagram...","fetchFailed":"Could not fetch diagram data","renamed":"Diagram renamed to \\"{{title}}\\"","unexpectedError":"An unexpected error occurred","updatingTo":"Updating to \\"{{title}}\\"","renameFailed":"Failed to rename diagram","column":{"name":"Name","title":"Title","type":"Type","description":"Description","page":"Page","lastUpdated":"Last Updated","updatedBy":"Updated By","created":"Created","createdBy":"Created By"}},"help":{"welcome":"Welcome to Capable Diagrams","docs":"View full documentation"},"overlay":{"saving":"Saving, please wait...","renameFailedFolder":"Failed to rename folder","renameFailedCollection":"Failed to rename collection","unknownError":"An unknown error occurred","confirm":"Confirm","renameFolder":"Rename folder","renameCollection":"Rename collection","name":"Name","namePlaceholder":"Enter a new name","cancel":"Cancel","save":"Save"},"collections":{"deleteDescription":"The diagrams in it are not deleted: they stay on their pages and in any other collections.","folderDescription":"A collection","scope":{"thisSpace":"This space","global":"Global"},"updateFailed":"Failed to update collections","removedFrom":"Removed from {{title}}","addedTo":"Added to {{title}}","loading":"Loading collections","loadFailedRetry":"Couldn\'t load collections. Retry","none":"No collections yet","removedFromCurrent":"Removed from this collection","menu":"Collections","removeFromCurrent":"Remove from this collection","createFailed":"Failed to create collection","nameRequired":"Enter a name for the collection","space":{"title":"Space collections","description":"Collections created in this space"},"global":{"title":"Global collections","description":"Collections shared across every space"}},"theme":{"showLight":"Show thumbnails in light mode","switchLight":"Switch to light thumbnails","showDark":"Show thumbnails in dark mode","switchDark":"Switch to dark thumbnails"},"sections":{"fromScratch":{"title":"Start from scratch","description":"Create a new diagram from scratch"},"dismiss":"Dismiss","spaceSettings":{"title":"Space settings","loading":"Loading space settings","description":"Configure diagram settings for this space"},"roadmapColumn":"Diagrams"},"headings":{"content":"Diagrams on pages","collections":"Collections","templates":"Templates","create":"Create","manage":"Manage","about":"About"},"search":{"placeholder":"Search diagrams","byType":"Search by type","types":"Search types","noResults":"No results","clearFilter":"Clear filter","allTypes":"All types","typesCount_one":"{{count}} type","typesCount_other":"{{count}} types","anyPage":"Any page","pageFilter":"Page filter"},"templates":{"create":"Create","newDiagram":"New diagram","tooltip":{"noGlobalSpace":"Global space not found or no access","preparing":"Preparing storage node...","noGlobalPermission":"You do not have permission to create global templates","noSpacePermission":"You do not have permission to create space templates"},"empty":{"noGlobalAccess":"You don\'t have access to global templates","noSpaceAccess":"You don\'t have access to this space\'s templates","askAdmin":"Ask a space admin for access, or navigate to a different space.","getHelp":"Get help","folderTitle":"No templates in this folder","folderDescription":"Create a template here or drag templates from another folder"},"deleteRefused":"You do not have permission to delete this template","importedToRoot":"Imported to library root","moveFailed":"Moving \\"{{title}}\\" into the folder failed","folderDescription":"A folder","space":"Space templates","global":"Global templates","galleryFolderDescription":"{{name}} templates","createTemplate":"Create template","assetType":"Diagram template"},"dashboard":{"loading":"Loading your diagrams","failed":"Diagrams could not be loaded","empty":"No diagrams yet"}}');let r=(0,o.Hx)("diagrams",{catalogue:i},{de:()=>a.e(8927).then(a.bind(a,492504)).then(e=>e.DIAGRAMS_DE),nl:()=>a.e(95722).then(a.bind(a,377530)).then(e=>e.DIAGRAMS_NL),es:()=>a.e(31812).then(a.bind(a,134274)).then(e=>e.DIAGRAMS_ES),fr:()=>a.e(5644).then(a.bind(a,266110)).then(e=>e.DIAGRAMS_FR)})},62536(e,t,a){a.d(t,{y:()=>r});var o=a(995932),i=JSON.parse('{"sections":{"gettingStarted":{"title":"Getting started","description":"Learn how to get started with diagrams"},"content":{"title":"Diagrams on pages","description":"View diagrams that have been added on pages and other content","mine":{"title":"My diagrams","description":"Diagram assets that you have added to pages"},"all":{"title":"All diagrams","description":"All Diagram assets that have been added to pages"}},"collections":{"title":"Collections","description":"Group diagrams on pages into collections for later reference","space":{"title":"Space collections","description":"Collections created in this space"},"global":{"title":"Global collections","description":"Collections shared across every space"}},"templates":{"title":"Templates","space":{"title":"Space templates","description":"Templates you have created in this space"},"global":{"title":"Global templates","description":"Templates that have been created in the global space"},"description":"View diagrams that have been added on pages and other content"},"examples":{"title":"Examples","description":"A collection of starter templates to help you get started"}},"help":{"mermaidGraph":{"title":"Flowchart","text1":"Flowcharts are powerful visual tools used to illustrate processes or workflows.","text2":"They help clarify complex processes, making it easy to follow from start to finish."},"mermaidSequence":{"title":"Sequence Diagram","text1":"Sequence diagrams are used to visualize the interactions between objects in a system.","text2":"They show the sequence of messages exchanged between the objects."},"mermaidGantt":{"title":"Gantt Chart","text1":"Gantt charts are used to visualize project schedules.","text2":"They show the start and finish dates of the elements of a project."},"mermaidPie":{"title":"Pie Chart","text1":"Pie charts are used to represent data in a circular graph.","text2":"They are useful for showing proportions of a whole."},"mermaidClass":{"title":"Class Diagram","text1":"Class diagrams are used to visualize the structure of a system.","text2":"They show the classes and the relationships between them."},"mermaidState":{"title":"State Diagram","text1":"State diagrams are used to visualize the states of an object.","text2":"They show the transitions between the states."},"mermaidEntity":{"title":"Entity Relationship Diagram","text1":"Entity relationship diagrams are used to visualize the relationships between entities.","text2":"They show the entities and the relationships between them."},"mermaidUserJourney":{"title":"User Journey","text1":"User journey diagrams are used to visualize the steps a user takes to achieve a goal.","text2":"They show the user interactions with a system."},"mermiadBlockDiagram":{"title":"Block Diagram","text1":"Block diagrams are used to visualize the components of a system.","text2":"They show the components and the connections between them."},"mermaidMindmap":{"title":"Mindmap","text1":"Mindmaps are used to visualize information hierarchically.","text2":"They show the relationships between ideas."}},"errors":{"storageNodeLoad":"Failed to load storage node for diagrams","copyMissingSource":"Failed to copy, missing source asset","updateSourceNotLoaded":"Failed to update diagram, source asset not loaded","updateNoLanguage":"Failed to update diagram, language not set","resetNoOriginal":"No original asset to reset to","nameInUse":"Name is already in use","saveMissingData":"Failed to save diagram, missing data or language","saveMissingTitle":"Failed to save diagram, missing title","saveMissingSpace":"Failed to save diagram, missing spaceId from assetContext","saveSourceNotLoaded":"Failed to save diagram, source asset not loaded","saveAssetMissing":"Failed to save diagram, asset is missing","saveFailed":"Failed to save diagram","stillLoading":"Diagram is still loading","stillLoadingDescription":"Please try saving again in a moment. Your changes have not been saved.","conflict":"Diagram was changed by someone else","conflictDescription":"Reopen the diagram to see their version. Your changes have not been saved.","invalidPageContent":"Invalid page content, please save the page and try again","missingIds":"Unable to save change as the macro failed to find the page id or macro id","wrongPage":"Unable to save changes as the loaded diagram is not associated with the current page","draftCannotSave":"Cannot save diagram draft","draftMissingInstance":"Missing instance ID"},"config":{"saved":"Configuration saved","savedDescription":"The configuration has been saved successfully","saveFailed":"Failed to save configuration","cannotSave":"Cannot save configuration","missingSpace":"Missing source space ID"},"viewDiagramTitle":"View Capable Diagram","notice":{"publishedBy":"{{name}} published a new version of this diagram","publishedAnonymous":"A collaborator published a new version of this diagram","editorUpdated":"Your editor has been updated to show it."},"context":{"connectingService":"Connecting to diagram generation service...","aiDisabled":"AI features are disabled","connecting":"Connecting...","generating":"Generating diagram...","noTextSelected":"No text selected. Please select some text on the page first.","editDiagram":"Edit Diagram","defaultTitle":"Flowchart from selection","wsUnavailable":"WebSocket connection not available. Please ensure the diagram generation service is enabled.","generationFailedSimple":"Failed to generate diagram. Please try again with simpler text or create a diagram manually.","generationFailedReason":"Failed to generate diagram: {{reason}}","failed":"Failed to generate diagram","failedDescription":"Please try again or create a diagram manually.","selectText":"Please select some text on the page to generate a diagram.","title":"Generate diagram","help":"Help","close":"Close"},"customContent":{"viewTitle":"View diagram: {{title}}","untitled":"Diagram","loadFailed":"Failed to load diagram data"},"byline":{"insertTitle":"Insert Capable Diagram","menuSubtitle":"Add diagrams by typing /diagram in the editor.","emptySubtitle":"Insert flowcharts, org charts, and more to help visualize your content.","emptyTitle":"Visualize your content","asset":{"title":"Diagrams","search":"Search diagrams","insert":"Insert diagram","cannotAdd":"You can\'t add diagrams to this page","create":"Create diagram","untitledItem":"Diagram {{position}}"}}}');let r=(0,o.Hx)("diagrams",{page:i},{de:()=>a.e(8927).then(a.bind(a,492504)).then(e=>e.DIAGRAMS_DE),nl:()=>a.e(95722).then(a.bind(a,377530)).then(e=>e.DIAGRAMS_NL),es:()=>a.e(31812).then(a.bind(a,134274)).then(e=>e.DIAGRAMS_ES),fr:()=>a.e(5644).then(a.bind(a,266110)).then(e=>e.DIAGRAMS_FR)})},189325(e,t,a){var o=a(900546);a.d(t,{},{M:function(e,t){try{let a=(0,o.Ty)(),i=a.accessor?.shared?.analytics?.activation?.mutate;if(!i)return;i({key:e,props:t}).catch(()=>void 0)}catch{}}})},101257(e,t,a){var o=a(258682),i=a(434492),r=a(834581);a.d(t,{},{t:function(e){let{type:t,externalRendering:n}=e,{generate:s,isReady:l}=(0,r.$l)(),d=(0,o.useCallback)(async(e,a,o)=>{let r=i.x[e]??i.x.mermaid,l=await s({feature:"copilot",meta:{language:e,externalRendering:!0===n},messages:[{role:"system",content:r},{role:"user",content:a}],onProgress:o,timeoutMs:13e4});if("diagram"!==t)return l;let d=l;return(d=d.replace(/```mermaid\n/g,"").replace(/\n```/g,"")).replace(/```/g,"")},[s,t,n]);return{createDiagramFromText:(0,o.useCallback)(async(e,t,o,i,r,n)=>{if(!e||0===e.trim().length)return Promise.reject(Error("Input is empty"));let s=function(e,t){let a=e.trim();if(t){let e=Math.max(0,8192-a.length-100);e>0&&(a=`Page context:
${t.substring(0,e)}

${a}`)}return a.substring(0,8192)}(e,o);if(n){let e=s,a="The generated diagram was invalid.";for(let o=0;o<=2;o++){i?.(0===o?"Generating diagram...":`Fixing diagram (attempt ${o+1}/3)...`);let r=await d(t,e,i);i?.("Validating diagram...");let l=await n(r);if(l.ok)return i?.("Diagram generated successfully!"),l.value??r;a=l.error,e=`${s}

The ${t} you produced was invalid: ${a}
Return corrected ${t} that fixes this. Output only the diagram.`}throw Error(a)}if("drawio"===t){let e;for(let t=0;t<=2;t++){i?.(0===t?"Generating diagram...":`Retrying generation (attempt ${t+1}/3)...`);let o=(await d("drawio",s,i)).trim();if(!o){if(e="Generated Mermaid code is empty",2===t)throw Error("Failed to generate diagram. Please try again with simpler text or create a diagram manually.");continue}i?.("Converting...");let{convertMermaidToDrawio:r}=await a.e(93590).then(a.bind(a,568661)),n=await r(o);if(n.includes('<mxCell id="0"')&&n.includes('<mxCell id="1"')&&!n.includes('<mxCell id="2"')){if(e=`Conversion failed - returned blank diagram (attempt ${t+1}/3)`,2===t)throw Error("Failed to generate diagram. The AI-generated diagram code could not be converted. Please try again with simpler text or create a diagram manually.");continue}return n}throw Error(`Failed after 3 attempts: ${e}`)}i?.("Generating diagram...");let l=await d(t,s,i);return i?.("Diagram generated successfully!"),l},[d]),isReady:l}}})},434492(e,t,a){let o={actdiag:`You are an ActDiag programmer. Produce ActDiag syntax only—no explanations.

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
    
    E --\x3e F`};a.d(t,{},{x:o})},837778(e,t,a){a.d(t,{y:()=>b});var o=a(926706),i=a(777213),r=a(184751),n=a(258682),s=a(575174),l=a(787451),d=a(500955),c=a(413040),m=a(91816),p=a(670708),g=a(72181),u=a(135170);let h=(0,l.cn)("flex h-6 w-6 shrink-0 items-center justify-center rounded-ds-small text-ds-icon-subtle cursor-pointer","hover:bg-ds-background-neutral-subtle-hovered active:bg-ds-background-neutral-subtle-pressed","data-[state=open]:bg-ds-background-selected data-[state=open]:text-ds-icon-selected","disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-transparent","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-border-focused");function b(e){let{actions:t=[],appearance:a="default",className:b,containerClassName:f,disabled:y,id:x,label:v,placement:w="end",size:D="sm",triggerProps:k,triggerVariant:C="glyph",visible:A=0}=e,{t:S}=(0,i.DU)(s.J),E="glyph"!==C,I=(0,n.useMemo)(()=>t.slice(0,A),[t,A]),N=(0,n.useMemo)(()=>t.slice(A),[t,A]),R="subtle"===a,L=R?(0,o.jsx)(p.I,{className:b,icon:r.Dw,size:D,color:"inherit"}):E?(0,o.jsx)(p.I,{icon:r.Dw,size:"xs"}):(0,o.jsx)(p.I,{className:(0,l.cn)(b,y?"opacity-50 cursor-not-allowed hover:bg-[var(--ds-shadow-overflow-perimeter)]":"pointer-events-auto cursor-pointer hover:bg-ds-background-selected-hovered hover:text-primary","max-h-4 px-1 py-1 rounded-default"),icon:r.Dw,size:D});return(0,o.jsx)(m.w,{children:(0,o.jsxs)("div",{"data-testid":`actions-${x}`,className:(0,l.cn)("flex","gap-4",f),children:[I.map(e=>(0,o.jsx)(u.r,{...e},e.id)),N.length>0&&(0,o.jsxs)(d.rI,{children:[(0,o.jsx)(d.ty,{asChild:!0,disabled:y,children:(0,o.jsx)("button",{...k,type:"button","aria-label":v??S("controls.moreActions"),className:R?h:E?(0,l.cn)((0,c.r)({variant:C,size:"icon"}),b):"rounded-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-border-focused",children:L})}),(0,o.jsx)(d.SQ,{sideOffset:5,align:w,children:N.map(e=>(0,o.jsx)(d._2,{asChild:!0,disabled:e.disabled,className:"w-full h-8",children:(0,o.jsx)(g.X,{...e,type:"menuitem"})},e.id))})]})]})})}},92173(e,t,a){a.d(t,{Y:()=>d});var o=a(926706),i=a(609124),r=a(141498),n=a(787451),s=a(915908),l=a(670708);function d(e){let{isSelected:t,isLoading:a,isDisabled:d}=e;return(0,o.jsxs)("div",{className:(0,n.cn)("group-hover/check:border-primary","mr-1 flex max-w-4 min-w-4 h-4 w-4 items-center justify-center",a?"":"rounded-default border border-border",a?"":t?"bg-primary text-white":"[&_svg]:invisible",d&&"opacity-50 pointer-events-none cursor-default"),children:[a&&(0,o.jsx)(s.y,{inline:!0,id:"check-indicator-spinner",size:"xs"}),!a&&(0,o.jsx)(l.I,{icon:"indeterminate"===t?i.AJ:r.e6,size:"xs"})]})}},66561(e,t,a){var o=a(926706),i=a(126341),r=a(258682),n=a(787451);let s=i.bL,l=i.l9,d=i.Mz;i.i3;let c=r.forwardRef(({className:e,align:t="center",sideOffset:a=4,container:r,...s},l)=>(0,o.jsx)(i.ZL,{container:r,children:(0,o.jsx)(i.UC,{ref:l,align:t,sideOffset:a,className:(0,n.cn)("z-[99999] rounded-ds-large border border-ds-border bg-ds-surface-overlay text-ds-text shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",e),...s})}));c.displayName=i.UC.displayName,a.d(t,{},{AM:s,Wv:l,dT:d,hl:c})},575174(e,t,a){var o=a(995932),i=a(378825);let r=(0,o.Hx)("ui",{controls:i},{de:()=>a.e(82543).then(a.bind(a,15984)).then(e=>e.UI_DE),nl:()=>a.e(7994).then(a.bind(a,905525)).then(e=>e.UI_NL),es:()=>a.e(23316).then(a.bind(a,416311)).then(e=>e.UI_ES),fr:()=>a.e(39676).then(a.bind(a,710823)).then(e=>e.UI_FR)});a.d(t,{},{J:r})}}]);