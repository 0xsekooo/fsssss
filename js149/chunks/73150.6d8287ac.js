"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="9c68c657-5f30-4da5-977c-28bb1d2e0518",e._sentryDebugIdIdentifier="sentry-dbid-9c68c657-5f30-4da5-977c-28bb1d2e0518")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[73150],{764815(e,t,a){var i=a(340425),n=a(606138),o=a(690489),r=a(346485),d=a(875369),l=a(278914),s=a(375934),m=a(122163);let c={id:"included-default",capability:o.dI.DIAGRAMS,feature:"templates",searchTags:["included","diagram","template"],storageType:o.GI.BUILT_IN,description:"",ownerType:o.eP.BUILT_IN,ownerId:"built_in",assetStorageId:"built_in",assetStorageType:o.GI.BUILT_IN,tags:[],storageParentId:"built_in",storageParentType:"built_in",title:"",type:"asset",metaData:{space:{},created:new Date(171e10),createdBy:"Capable"}},p=async(e,t,a)=>{if(!a.jwt||!e?.category)return s.toast.error((0,m.l)("templates.errors.downloadUrl")),"";let d=e?.data?.data?.data;if(!d&&e.data?.assetStorageType===o.GI.URL){let t=e.data.url;if(t&&a.jwt)try{d=await (0,n.c)({url:t,jwt:a.jwt})}catch(e){return s.toast.error((0,m.l)("templates.errors.fetchFromUrl")),""}}if(!d)return s.toast.error((0,m.l)("templates.errors.contentUnavailable")),"";let l=(0,i.z1)({download:!0,filename:`${e.title}.${t}`,jwt:a.jwt,lang:e.category.id,value:d});if(!l||!(0,r.zd)()||!(0,r.k9)(l))return l;try{let e=await (0,r.wM)(l);if(!e.ok)throw Error(`Kroki export failed (${e.status})`);return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(await e.text())}`}catch(e){return s.toast.error((0,m.l)("templates.errors.downloadUrl")),""}},g={excalidraw:{id:"excalidraw",name:"Excalidraw",color:"green",icon:d.zt,documentation:"https://docs.excalidraw.com",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},drawio:{id:"drawio",name:"Capable",color:"blue",icon:d.zt,documentation:"https://app.diagrams.net/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:async(e,t,a)=>{let i=e?.data?.data?.data;if(!i&&e.data?.assetStorageType===o.GI.URL){let t=e.data.url;if(t&&a.jwt)try{i=await (0,n.c)({url:t,jwt:a.jwt})}catch(e){return s.toast.error((0,m.l)("templates.errors.fetchFromUrl")),""}}if(!i)return s.toast.error((0,m.l)("templates.errors.contentUnavailable")),"";try{let e=`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="white"/>
        <text x="400" y="300" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="black">
          Capable Diagram
        </text>
        <text x="400" y="330" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="gray">
          Export functionality coming soon
        </text>
      </svg>
    `;return`data:image/svg+xml;base64,${btoa(e)}`}catch(e){return s.toast.error((0,m.l)("templates.errors.createExport")),""}}}}},bytefield:{id:"bytefield",name:"ByteField",color:"cyan",documentation:"https://ctan.org/pkg/bytefield?lang=en",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},erd:{id:"erd",name:"ERD",color:"slate",documentation:"https://github.com/BurntSushi/erd",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},mermaid:{id:"mermaid",name:"Mermaid",color:"purple",documentation:"https://mermaid-js.github.io/mermaid/#/user-journey",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},symbolator:{id:"symbolator",name:"Symbolator",color:"red",documentation:"https://kevinpt.github.io/symbolator/",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},c4plantuml:{id:"c4plantuml",name:"C4",color:"blue",documentation:"https://c4model.com",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},blockdiag:{id:"blockdiag",name:"BlockDiag",documentation:"http://blockdiag.com/en/blockdiag/index.html",color:"teal",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},dbml:{id:"dbml",name:"DBML",color:"gray",icon:d.zt,documentation:"https://www.dbml.org/docs/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},actdiag:{id:"actdiag",name:"ActDiag",color:"pink",icon:d.zt,documentation:"http://blockdiag.com/en/actdiag/index.html",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},seqdiag:{id:"seqdiag",name:"SeqDiag",color:"indigo",documentation:"http://blockdiag.com/en/seqdiag/introduction.html",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},packetdiag:{id:"packetdiag",name:"PacketDiag",color:"blue",documentation:"http://blockdiag.com/en/nwdiag/index.html",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},nwdiag:{id:"nwdiag",name:"NWDiag",color:"yellow",documentation:"http://blockdiag.com/en/nwdiag/index.html",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},rackdiag:{id:"rackdiag",name:"RackDiag",color:"cyan",documentation:"http://blockdiag.com/en/nwdiag/index.html",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},plantuml:{id:"plantuml",name:"PlantUML",color:"green",documentation:"https://plantuml.com/en/component-diagram",icon:d.zt,metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},tikz:{id:"tikz",name:"TikZ",color:"orange",icon:d.zt,documentation:"https://tikz.net/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},vega:{id:"vega",name:"Vega",color:"yellow",icon:d.zt,documentation:"https://vega.github.io/vega/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},vegalite:{id:"vegalite",name:"Vega-Lite",color:"orange",icon:d.zt,documentation:"https://vega.github.io/vega-lite-v1/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},d2:{id:"d2",name:"D2",color:"purple",icon:d.zt,documentation:"https://d2lang.com/tour/shapes",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},bpmn:{id:"bpmn",name:"BPMN",color:"blue",icon:d.zt,documentation:"https://bpmn.io/toolkit/bpmn-js/walkthrough/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},dmn:{id:"dmn",name:"DMN",color:"indigo",icon:d.zt,documentation:"https://github.com/bpmn-io/dmn-js",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},wireviz:{id:"wireviz",name:"WireViz",color:"teal",icon:d.zt,documentation:"https://github.com/wireviz/WireViz",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},graphviz:{id:"graphviz",name:"GraphViz",color:"green",icon:d.zt,documentation:"https://graphviz.org/gallery/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},ditaa:{id:"ditaa",name:"Ditaa",color:"slate",icon:d.zt,documentation:"http://ditaa.sourceforge.net/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},nomnoml:{id:"nomnoml",name:"Nomnoml",color:"indigo",icon:d.zt,documentation:"https://github.com/skanaar/nomnoml",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},wavedrom:{id:"wavedrom",name:"WaveDrom",color:"pink",icon:l.wS,documentation:"https://wavedrom.com/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},pikchr:{id:"pikchr",name:"Pikchr",color:"cyan",icon:d.zt,documentation:"https://pikchr.org/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},structurizr:{id:"structurizr",name:"Structurizr",color:"blue",icon:d.zt,documentation:"https://structurizr.com/",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}},svgbob:{id:"svgbob",name:"Svgbob",color:"teal",icon:d.zt,documentation:"https://github.com/ivanceras/svgbob",metadata:{export:{fileExtensions:["svg","png"],exportURLFunction:p}}}};a.d(t,{},{qB:g,vq:c})},749485(e,t,a){a.r(t),a.d(t,{BASE_TEMPLATES:()=>ty,DIAGRAMS_BASE_MERMAID:()=>es,DIAGRAMS_BASE_PLANTUML:()=>eX});var i=a(122163),n=a(764815);let o=`actdiag {
  write -> convert -> image

  lane user {
    label = "User"
    write [label = "Writing text"];
    image [label = "Get diagram image"];
  }
  lane Kroki {
    convert [label = "Convert text to image"];
  }
}`,r="actdiag",d=`base-${r}`,l="ActDiag",s={id:d,category:n.qB[r],data:{...n.vq,id:d,title:l,data:{data:o,language:r}},title:l,get description(){return(0,i.l)("templates.base.description",{title:l})}},m=`blockdiag {
  Capable -> Write -> "Block diagrams";
  Capable -> is -> "very useful!";

  Capable [color = "blue"];
  "Block diagrams" [color = "pink"];
  "very useful!" [color = "green"];
}`,c="blockdiag",p=`base-${c}`,g="BlockDiag",b={id:p,category:n.qB[c],data:{...n.vq,id:p,title:g,data:{data:m,language:c}},title:g,get description(){return(0,i.l)("templates.base.description",{title:g})}},u=`<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0" xmlns:color="http://www.omg.org/spec/BPMN/non-normative/color/1.0" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:modeler="http://camunda.org/schema/modeler/1.0" xmlns:zeebe="http://camunda.org/schema/zeebe/1.0" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" id="Definitions_0zs23xl" targetNamespace="http://bpmn.io/schema/bpmn" exporter="Camunda Web Modeler" exporterVersion="6bc3e34" modeler:executionPlatform="Camunda Cloud" modeler:executionPlatformVersion="8.4.0" camunda:diagramRelationId="b71876bd-b49d-44df-ab35-7ca911533dad">
  <bpmn:process id="template-enforcing-sla" name="Enforcing SLA Example" isExecutable="true">
    <bpmn:startEvent id="InquiryFromUserReceivedStartEvent" name="Inquiry from user received">
      <bpmn:outgoing>Flow_14lnez5</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:sequenceFlow id="Flow_14lnez5" sourceRef="InquiryFromUserReceivedStartEvent" targetRef="AnswerInquireTask" />
    <bpmn:userTask id="AnswerInquireTask" name="Answer inquiry">
      <bpmn:incoming>Flow_14lnez5</bpmn:incoming>
      <bpmn:outgoing>Flow_0y68b2d</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:sequenceFlow id="Flow_0y68b2d" sourceRef="AnswerInquireTask" targetRef="SendResponseTask" />
    <bpmn:sequenceFlow id="Flow_0wpqg90" sourceRef="SendResponseTask" targetRef="Gateway_17pv522" />
    <bpmn:sequenceFlow id="Flow_1mx0msm" sourceRef="RetractionReceivedEvent" targetRef="Event_0mvom7y" />
    <bpmn:eventBasedGateway id="Gateway_17pv522">
      <bpmn:incoming>Flow_0wpqg90</bpmn:incoming>
      <bpmn:outgoing>Flow_1m81m17</bpmn:outgoing>
      <bpmn:outgoing>Flow_10zyhsd</bpmn:outgoing>
    </bpmn:eventBasedGateway>
    <bpmn:intermediateCatchEvent id="OneDayTimer" name="1 day">
      <bpmn:incoming>Flow_1m81m17</bpmn:incoming>
      <bpmn:outgoing>Flow_1n9j4kd</bpmn:outgoing>
      <bpmn:timerEventDefinition id="TimerEventDefinition_10wslmh">
        <bpmn:timeDuration xsi:type="bpmn:tFormalExpression">P1D</bpmn:timeDuration>
      </bpmn:timerEventDefinition>
    </bpmn:intermediateCatchEvent>
    <bpmn:sequenceFlow id="Flow_1m81m17" sourceRef="Gateway_17pv522" targetRef="OneDayTimer" />
    <bpmn:intermediateCatchEvent id="ReplyReceivedMessage" name="Reply received">
      <bpmn:incoming>Flow_10zyhsd</bpmn:incoming>
      <bpmn:outgoing>Flow_1jz5jec</bpmn:outgoing>
      <bpmn:messageEventDefinition id="MessageEventDefinition_17auy5p" messageRef="Message_2ks70it" />
    </bpmn:intermediateCatchEvent>
    <bpmn:sequenceFlow id="Flow_10zyhsd" sourceRef="Gateway_17pv522" targetRef="ReplyReceivedMessage" />
    <bpmn:endEvent id="ReplyNotReceivedEvent" name="Reply not received">
      <bpmn:incoming>Flow_1n9j4kd</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_1n9j4kd" sourceRef="OneDayTimer" targetRef="ReplyNotReceivedEvent" />
    <bpmn:sequenceFlow id="Flow_1jz5jec" sourceRef="ReplyReceivedMessage" targetRef="LogReplyTask" />
    <bpmn:endEvent id="ReplyLoggedEvent" name="Reply logged">
      <bpmn:incoming>Flow_0vrum88</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_0vrum88" sourceRef="LogReplyTask" targetRef="ReplyLoggedEvent" />
    <bpmn:userTask id="LogReplyTask" name="Log reply">
      <bpmn:incoming>Flow_1jz5jec</bpmn:incoming>
      <bpmn:outgoing>Flow_0vrum88</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:endEvent id="Event_0mvom7y" name="Inquiry retracted">
      <bpmn:incoming>Flow_1mx0msm</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:boundaryEvent id="RetractionReceivedEvent" name="Retraction received" attachedToRef="AnswerInquireTask">
      <bpmn:outgoing>Flow_1mx0msm</bpmn:outgoing>
      <bpmn:messageEventDefinition id="MessageEventDefinition_0r37972" messageRef="Message_39pjslo" />
    </bpmn:boundaryEvent>
    <bpmn:serviceTask id="SendResponseTask" name="Send response" zeebe:modelerTemplate="io.camunda.connectors.HttpJson.v2" zeebe:modelerTemplateIcon="data:image/svg+xml;utf8,%3Csvg%20width%3D%2218%22%20height%3D%2218%22%20viewBox%3D%220%200%2018%2018%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20d%3D%22M17.0335%208.99997C17.0335%2013.4475%2013.4281%2017.0529%208.98065%2017.0529C4.53316%2017.0529%200.927765%2013.4475%200.927765%208.99997C0.927765%204.55248%204.53316%200.947083%208.98065%200.947083C13.4281%200.947083%2017.0335%204.55248%2017.0335%208.99997Z%22%20fill%3D%22%23505562%22%2F%3E%0A%3Cpath%20d%3D%22M4.93126%2014.1571L6.78106%203.71471H10.1375C11.1917%203.71471%2011.9824%203.98323%2012.5095%204.52027C13.0465%205.04736%2013.315%205.73358%2013.315%206.57892C13.315%207.44414%2013.0714%208.15522%2012.5841%208.71215C12.1067%209.25913%2011.4553%209.63705%2010.6298%209.8459L12.0619%2014.1571H10.3315L9.03364%2010.0249H7.24351L6.51254%2014.1571H4.93126ZM7.49711%208.59281H9.24248C9.99832%208.59281%2010.5901%208.42374%2011.0177%208.08561C11.4553%207.73753%2011.6741%207.26513%2011.6741%206.66842C11.6741%206.19106%2011.5249%205.81811%2011.2265%205.54959C10.9282%205.27113%2010.4558%205.1319%209.80936%205.1319H8.10874L7.49711%208.59281Z%22%20fill%3D%22white%22%2F%3E%0A%3C%2Fsvg%3E%0A">
      <bpmn:incoming>Flow_0y68b2d</bpmn:incoming>
      <bpmn:outgoing>Flow_0wpqg90</bpmn:outgoing>
    </bpmn:serviceTask>
  </bpmn:process>
  <bpmn:message id="Message_39pjslo" name="Retraction">
  </bpmn:message>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="template-enforcing-sla-0v4ei9w">
      <bpmndi:BPMNShape id="_BPMNShape_StartEvent_2" bpmnElement="InquiryFromUserReceivedStartEvent" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="189" y="209" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="165" y="173" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_1pq1cou_di" bpmnElement="AnswerInquireTask" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="280" y="187" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_0td1pv1_di" bpmnElement="Gateway_17pv522" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="595" y="202" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Event_0e51pxu_di" bpmnElement="OneDayTimer" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="702" y="209" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="707" y="252" width="28" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Event_0g3ltw4_di" bpmnElement="ReplyReceivedMessage" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="702" y="322" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="684" y="365" width="73" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Event_0pzry63_di" bpmnElement="ReplyNotReceivedEvent" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="962" y="209" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="957" y="252" width="48" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Event_1h3k0ue_di" bpmnElement="ReplyLoggedEvent" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="962" y="322" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="948" y="365" width="65" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_1132rrj_di" bpmnElement="LogReplyTask" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="800" y="300" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Event_0bhahlx_di" bpmnElement="Event_0mvom7y">
        <dc:Bounds x="472" y="82" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="450" y="125" width="80" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_1uy7y7e_di" bpmnElement="SendResponseTask" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="440" y="187" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Event_0l687re_di" bpmnElement="RetractionReceivedEvent">
        <dc:Bounds x="322" y="169" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="354" y="156" width="51" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_14lnez5_di" bpmnElement="Flow_14lnez5" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="225" y="227" />
        <di:waypoint x="280" y="227" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_0y68b2d_di" bpmnElement="Flow_0y68b2d" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="380" y="227" />
        <di:waypoint x="440" y="227" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_0wpqg90_di" bpmnElement="Flow_0wpqg90" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="540" y="227" />
        <di:waypoint x="595" y="227" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_1mx0msm_di" bpmnElement="Flow_1mx0msm">
        <di:waypoint x="340" y="169" />
        <di:waypoint x="340" y="100" />
        <di:waypoint x="472" y="100" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_1m81m17_di" bpmnElement="Flow_1m81m17" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="645" y="227" />
        <di:waypoint x="702" y="227" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_10zyhsd_di" bpmnElement="Flow_10zyhsd" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="620" y="252" />
        <di:waypoint x="620" y="340" />
        <di:waypoint x="702" y="340" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_1n9j4kd_di" bpmnElement="Flow_1n9j4kd" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="738" y="227" />
        <di:waypoint x="962" y="227" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_1jz5jec_di" bpmnElement="Flow_1jz5jec" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="738" y="340" />
        <di:waypoint x="800" y="340" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_0vrum88_di" bpmnElement="Flow_0vrum88" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="900" y="340" />
        <di:waypoint x="962" y="340" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`,w="bpmn",x=`base-${w}`,h="BPMN",f={id:x,category:n.qB[w],data:{...n.vq,id:x,title:h,data:{data:u,language:w}},title:h,get description(){return(0,i.l)("templates.base.description",{title:h})}},y=`(defattrs :bg-green {:fill "#a0ffa0"})
(defattrs :bg-yellow {:fill "#ffffa0"})
(defattrs :bg-pink {:fill "#ffb0a0"})
(defattrs :bg-cyan {:fill "#a0fafa"})
(defattrs :bg-purple {:fill "#e4b5f7"})

(defn draw-group-label-header
  [span label]
  (draw-box (text label [:math {:font-size 12}]) {:span span :borders #{} :height 14}))

(defn draw-remotedb-header
  [kind args]
  (draw-column-headers)
  (draw-group-label-header 5 "start")
  (draw-group-label-header 5 "TxID")
  (draw-group-label-header 3 "type")
  (draw-group-label-header 2 "args")
  (draw-group-label-header 1 "tags")
  (next-row 18)

  (draw-box 0x11 :bg-green)
  (draw-box 0x872349ae [{:span 4} :bg-green])
  (draw-box 0x11 :bg-yellow)
  (draw-box (text "TxID" :math) [{:span 4} :bg-yellow])
  (draw-box 0x10 :bg-pink)
  (draw-box (hex-text kind 4 :bold) [{:span 2} :bg-pink])
  (draw-box 0x0f :bg-cyan)
  (draw-box (hex-text args 2 :bold) :bg-cyan)
  (draw-box 0x14 :bg-purple)

  (draw-box (text "0000000c" :hex [[:plain {:font-weight "light" :font-size 16}] " (12)"]) [{:span 4} :bg-purple])
  (draw-box (hex-text 6 2 :bold) [:box-first :bg-purple])
  (doseq [val [6 6 3 6 6 6 6 3]]
    (draw-box (hex-text val 2 :bold) [:box-related :bg-purple]))
  (doseq [val [0 0]]
    (draw-box val [:box-related :bg-purple]))
  (draw-box 0 [:box-last :bg-purple]))

(draw-remotedb-header 0x4702 9)

(draw-box 0x11)
(draw-box 0x2104 {:span 4})
(draw-box 0x11)
(draw-box 0 {:span 4})
(draw-box 0x11)
(draw-box (text "length" [:math] [:sub 1]) {:span 4})
(draw-box 0x14)

(draw-box (text "length" [:math] [:sub 1]) {:span 4})
(draw-gap "Cue and loop point bytes")

(draw-box nil :box-below)
(draw-box 0x11)
(draw-box 0x36 {:span 4})
(draw-box 0x11)
(draw-box (text "num" [:math] [:sub "hot"]) {:span 4})
(draw-box 0x11)
(draw-box (text "num" [:math] [:sub "cue"]) {:span 4})

(draw-box 0x11)
(draw-box (text "length" [:math] [:sub 2]) {:span 4})
(draw-box 0x14)
(draw-box (text "length" [:math] [:sub 2]) {:span 4})
(draw-gap "Unknown bytes" {:min-label-columns 6})
(draw-bottom)
`,v="bytefield",_=`base-${v}`,E="ByteField",k={id:_,category:n.qB[v],data:{...n.vq,id:_,title:E,data:{data:y,language:v}},title:E,get description(){return(0,i.l)("templates.base.description",{title:E})}},B=`!include <C4/C4_Context>

title System Context diagram for Internet Banking System

Person(customer, "Banking Customer", "A customer of the bank, with personal bank accounts.")
System(banking_system, "Internet Banking System", "Allows customers to check their accounts.")

System_Ext(mail_system, "E-mail system", "The internal Microsoft Exchange e-mail system.")
System_Ext(mainframe, "Mainframe Banking System", "Stores all of the core banking information.")

Rel(customer, banking_system, "Uses")
Rel_Back(customer, mail_system, "Sends e-mails to")
Rel_Neighbor(banking_system, mail_system, "Sends e-mails", "SMTP")
Rel(banking_system, mainframe, "Uses")`,D="c4plantuml",M=`base-${D}`,P={id:M,category:n.qB[D],data:{...n.vq,id:M,title:"C4",data:{data:B,language:D}},title:"C4",get description(){return(0,i.l)("templates.base.description",{title:"C4"})}},S="base-d2",C={id:S,category:n.qB.d2,data:{...n.vq,id:S,title:"D2",data:{data:"x -> y",language:"d2"}},title:"D2",get description(){return(0,i.l)("templates.base.description",{title:"D2"})}},N=`Table users {
  id integer
  username varchar
  role varchar
  created_at timestamp
}

Table posts {
  id integer [primary key]
  title varchar
  body text [note: 'Content of the post']
  user_id integer
  status post_status
  created_at timestamp
}

Enum post_status {
  draft
  published
  private [note: 'visible via URL only']
}

Ref: posts.user_id > users.id // many-to-one`,R="dbml",q=`base-${R}`,z="DBML",T={id:q,category:n.qB[R],data:{...n.vq,id:q,title:z,data:{data:N,language:R}},title:z,get description(){return(0,i.l)("templates.base.description",{title:z})}},F=`      +--------+
      |        |
      |  User  |
      |        |
      +--------+
          ^
  request |
          v
  +------------+
  |            |
  |   Capable  |
  |            |----+
  +------------+    |
       ^  ^         | inflate
       |  |         |
       v  +---------+
  +-------------+
  |             |
  |    Ditaa    |
  |             |----+
  +-------------+    |
             ^       | process
             |       |
             +-------+
`,I="ditaa",A=`base-${I}`,L="Ditaa",$={id:A,category:n.qB[I],data:{...n.vq,id:A,title:L,data:{data:F,language:I}},title:L,get description(){return(0,i.l)("templates.base.description",{title:L})}},U=`<?xml version="1.0" encoding="UTF-8"?>
<definitions xmlns="https://www.omg.org/spec/DMN/20191111/MODEL/"
             xmlns:dmndi="https://www.omg.org/spec/DMN/20191111/DMNDI/"
             xmlns:dc="http://www.omg.org/spec/DMN/20180521/DC/"
             xmlns:di="http://www.omg.org/spec/DMN/20180521/DI/"
             id="definitions_included_dmn"
             name="Decision"
             namespace="http://capable.included-template/dmn-base">
  <decision id="Decision_1" name="Decision 1">
    <decisionTable id="DecisionTable_1" hitPolicy="UNIQUE">
      <input id="Input_1">
        <inputExpression id="InputExpression_1" typeRef="string">
          <text></text>
        </inputExpression>
      </input>
      <output id="Output_1" name="" typeRef="string" />
    </decisionTable>
  </decision>
  <dmndi:DMNDI>
    <dmndi:DMNDiagram id="DMNDiagram_1">
      <dmndi:DMNShape id="DMNShape_Decision_1" dmnElementRef="Decision_1">
        <dc:Bounds height="80" width="180" x="160" y="100" />
      </dmndi:DMNShape>
    </dmndi:DMNDiagram>
  </dmndi:DMNDI>
</definitions>`,G="base-dmn",j={id:G,category:n.qB.dmn,data:{...n.vq,id:G,title:"DMN",data:{data:U,language:"dmn"}},title:"DMN",get description(){return(0,i.l)("templates.base.decisionModel",{title:"DMN"})}},X="drawio",H="drawio-base",W="Capable",Z={id:H,title:W,get description(){return(0,i.l)("templates.base.drawio")},category:n.qB[X],data:{...n.vq,id:H,title:W,data:{language:X,data:`<mxfile host="app.diagrams.net" version="28.2.7">
  <diagram name="Page-1" id="99Ml48pg5rgnL8ajAosN">
    <mxGraphModel dx="1068" dy="879" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="ZHDeEl9enlRYPXXEe9tU-1" value="Start" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#d5e8d4;strokeColor=#82b366;" vertex="1" parent="1">
          <mxGeometry x="360" y="40" width="100" height="40" as="geometry" />
        </mxCell>
        <mxCell id="ZHDeEl9enlRYPXXEe9tU-2" value="Process" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;" vertex="1" parent="1">
          <mxGeometry x="360" y="120" width="100" height="40" as="geometry" />
        </mxCell>
        <mxCell id="ZHDeEl9enlRYPXXEe9tU-3" value="End" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#f8cecc;strokeColor=#b85450;" vertex="1" parent="1">
          <mxGeometry x="360" y="200" width="100" height="40" as="geometry" />
        </mxCell>
        <mxCell id="ZHDeEl9enlRYPXXEe9tU-4" value="" style="endArrow=classic;html=1;rounded=0;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=0.5;entryY=0;entryDx=0;entryDy=0;" edge="1" parent="1" source="ZHDeEl9enlRYPXXEe9tU-1" target="ZHDeEl9enlRYPXXEe9tU-2">
          <mxGeometry width="50" height="50" relative="1" as="geometry">
            <mxPoint x="410" y="90" as="sourcePoint" />
            <mxPoint x="410" y="130" as="targetPoint" />
          </mxGeometry>
        </mxCell>
        <mxCell id="ZHDeEl9enlRYPXXEe9tU-5" value="" style="endArrow=classic;html=1;rounded=0;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=0.5;entryY=0;entryDx=0;entryDy=0;" edge="1" parent="1" source="ZHDeEl9enlRYPXXEe9tU-2" target="ZHDeEl9enlRYPXXEe9tU-3">
          <mxGeometry width="50" height="50" relative="1" as="geometry">
            <mxPoint x="410" y="170" as="sourcePoint" />
            <mxPoint x="410" y="210" as="targetPoint" />
          </mxGeometry>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`}}},O=`{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [],
  "appState": {
    "gridSize": 20,
    "gridStep": 5,
    "gridModeEnabled": false,
    "viewBackgroundColor": "#ffffff"
  },
  "files": {},
  "scrollToContent": true
}`,V="excalidraw",Y=`base-${V}`,Q="Excalidraw",K={id:Y,category:n.qB[V],data:{...n.vq,id:Y,title:Q,data:{data:O,language:V}},title:Q,get description(){return(0,i.l)("templates.base.description",{title:Q})}},J=`digraph D {
  subgraph cluster_p {
    label = "Kroki";
    subgraph cluster_c1 {
      label = "Server";
      Filebeat;
      subgraph cluster_gc_1 {
        label = "Docker/Server";
        Java;
      }
      subgraph cluster_gc_2 {
        label = "Docker/Mermaid";
        "Node.js";
        "Puppeteer";
        "Chrome";
      }
    }
    subgraph cluster_c2 {
      label = "CLI";
      Golang;
    }
  }
}`,ee="graphviz",et=`base-${ee}`,ea="GraphViz",ei={id:et,category:n.qB[ee],data:{...n.vq,id:et,title:ea,data:{data:J,language:ee}},title:ea,get description(){return(0,i.l)("templates.base.description",{title:ea})}};var en=a(735050);let eo=`journey
title My working day
section Go to work
  Make tea: 5: Me
  Go upstairs: 3: Me
  Do work: 1: Me, Cat
section Go home
  Go downstairs: 5: Me
  Sit down: 5: Me`,er="mermaid",ed=`base-${er}`,el=(0,en.Zr)(er),es={id:ed,category:n.qB[er],data:{...n.vq,id:ed,title:el,data:{data:eo,language:er}},title:el,get description(){return(0,i.l)("templates.base.description",{title:el})}},em=`[<frame>Collections|
        [Iterable] <:- [Collection]
        [Collection] <:-- [AbstractCollection]
        [Collection] <:- [Set]
        [Collection] <:- [List]
        [Collection] <:- [Queue]
        
        [AbstractCollection] <:- [AbstractSet]
        [AbstractCollection] <:- [AbstractList]
        [AbstractCollection] <:- [AbstractQueue]
        
        [Set] <:-- [AbstractSet]
        [List] <:-- [AbstractList]
        [Queue] <:-- [AbstractQueue]
      ]`,ec="nomnoml",ep=`base-${ec}`,eg="Nomnoml",eb={id:ep,category:n.qB[ec],data:{...n.vq,id:ep,title:eg,data:{data:em,language:ec}},title:eg,get description(){return(0,i.l)("templates.base.description",{title:eg})}},eu=`rackdiag {
  16U;
  1: UPS [2U];
  3: DB Server;
  4: Web Server;
  5: Web Server;
  6: Web Server;
  7: Load Balancer;
  8: L3 Switch;
}`,ew="rackdiag",ex=`base-${ew}`,eh="RackDiag",ef={id:ex,category:n.qB[ew],data:{...n.vq,id:ex,title:eh,data:{data:eu,language:ew}},title:eh,get description(){return(0,i.l)("templates.base.description",{title:eh})}},ey=`seqdiag {
  browser  -> webserver [label = "GET /seqdiag/svg/base64"];
  webserver  -> processor [label = "Convert text to image"];
  webserver <-- processor;
  browser <-- webserver;
}`,ev="seqdiag",e_=`base-${ev}`,eE="SeqDiag",ek={id:e_,category:n.qB[ev],data:{...n.vq,id:e_,title:eE,data:{data:ey,language:ev}},title:eE,get description(){return(0,i.l)("templates.base.description",{title:eE})}},eB=`nwdiag {
  network dmz {
    address = "210.x.x.x/24"

    web01 [address = "210.x.x.1"];
    web02 [address = "210.x.x.2"];
  }
  network internal {
    address = "172.x.x.x/24";

    web01 [address = "172.x.x.1"];
    web02 [address = "172.x.x.2"];
    db01;
    db02;
  }
}`,eD="nwdiag",eM=`base-${eD}`,eP="NWDiag",eS={id:eM,category:n.qB[eD],data:{...n.vq,id:eM,title:eP,data:{data:eB,language:eD}},title:eP,get description(){return(0,i.l)("templates.base.description",{title:eP})}},eC=`packetdiag {
  colwidth = 32;
  node_height = 72;

  0-15: Source Port;
  16-31: Destination Port;
  32-63: Sequence Number;
  64-95: Acknowledgment Number;
  96-99: Data Offset;
  100-105: Reserved;
  106: URG [rotate = 270];
  107: ACK [rotate = 270];
  108: PSH [rotate = 270];
  109: RST [rotate = 270];
  110: SYN [rotate = 270];
  111: FIN [rotate = 270];
  112-127: Window;
  128-143: Checksum;
  144-159: Urgent Pointer;
  160-191: (Options and Padding);
  192-223: data [colheight = 3];
}`,eN="packetdiag",eR=`base-${eN}`,eq="PacketDiag",ez={id:eR,category:n.qB[eN],data:{...n.vq,id:eR,title:eq,data:{data:eC,language:eN}},title:eq,get description(){return(0,i.l)("templates.base.description",{title:eq})}},eT=`    lineht *= 0.4
    $margin = lineht*2.5
    scale = 0.75
    fontscale = 1.1
    charht *= 1.15
    down
In: box "Interface" wid 150% ht 75% fill white
    arrow
CP: box same "SQL Command" "Processor"
    arrow
VM: box same "Virtual Machine"
    arrow down 1.25*$margin
BT: box same "B-Tree"
    arrow
    box same "Pager"
    arrow
OS: box same "OS Interface"
    box same with .w at 1.25*$margin east of 1st box.e "Tokenizer"
    arrow
    box same "Parser"
    arrow
CG: box same ht 200% "Code" "Generator"
UT: box same as 1st box at (Tokenizer,Pager) "Utilities"
    move lineht
TC: box same "Test Code"
    arrow from CP to 1/4<Tokenizer.sw,Tokenizer.nw> chop
    arrow from 1/3<CG.nw,CG.sw> to CP chop

    box ht (In.n.y-VM.s.y)+$margin wid In.wid+$margin \
       at CP fill 0xd8ecd0 behind In
    line invis from 0.25*$margin east of last.sw up last.ht \
        "Core" italic aligned

    box ht (BT.n.y-OS.s.y)+$margin wid In.wid+$margin \
       at Pager fill 0xd0ece8 behind In
    line invis from 0.25*$margin east of last.sw up last.ht \
       "Backend" italic aligned

    box ht (Tokenizer.n.y-CG.s.y)+$margin wid In.wid+$margin \
       at 1/2<Tokenizer.n,CG.s> fill 0xe8d8d0 behind In
    line invis from 0.25*$margin west of last.se up last.ht \
       "SQL Compiler" italic aligned

    box ht (UT.n.y-TC.s.y)+$margin wid In.wid+$margin \
       at 1/2<UT,TC> fill 0xe0ecc8 behind In
    line invis from 0.25*$margin west of last.se up last.ht \
      "Accessories" italic aligned
`,eF="pikchr",eI=`base-${eF}`,eA="Pikchr",eL={id:eI,category:n.qB[eF],data:{...n.vq,id:eI,title:eA,data:{data:eT,language:eF}},title:eA,get description(){return(0,i.l)("templates.base.description",{title:eA})}},e$=`@startuml
skin rose
participant User

User -> A: DoWork
activate A #FFBBBB

A -> A: Internal call
activate A #DarkSalmon

A -> B: << createRequest >>
activate B

B --\x3e A: RequestCreated
deactivate B
deactivate A
A -> User: Done
deactivate A
@enduml`,eU="plantuml",eG=`base-${eU}`,ej="PlantUML",eX={id:eG,category:n.qB[eU],data:{...n.vq,id:eG,title:ej,data:{data:e$,language:eU}},title:ej,get description(){return(0,i.l)("templates.base.description",{title:ej})}},eH=`workspace {
    model {
        user = person "User"
        softwareSystem = softwareSystem "Software System" {
            webapp = container "Web Application"
        }
        user -> webapp "Uses"
    }
    views {
        systemContext softwareSystem {
            include *
            autolayout
        }
    }
}`,eW="structurizr",eZ=`base-${eW}`,eO="Structurizr",eV={id:eZ,category:n.qB[eW],data:{...n.vq,id:eZ,title:eO,data:{data:eH,language:eW}},title:eO,get description(){return(0,i.l)("templates.base.description",{title:eO})}},eY=`                  .-,(  ),-.
   ___  _      .-(          )-.
  [___]|=| --\x3e(                )      __________
  /::/ |_|     '-(          ).-' ---\x3e[_...__... ]
                  '-.( ).-'
                          \\      ____   __
                           '---\x3e|    | |==|
                                |____| |  |
                                /::::/ |__|`,eQ="svgbob",eK=`base-${eQ}`,eJ="Svgbob",e0={id:eK,category:n.qB[eQ],data:{...n.vq,id:eK,title:eJ,data:{data:eY,language:eQ}},title:eJ,get description(){return(0,i.l)("templates.base.description",{title:eJ})}},e1=`module demo_device #(
    //# {{}}
    parameter SIZE = 8,
    parameter RESET_ACTIVE_LEVEL = 1
) (
    //# {{clocks|Clocking}}
    input wire clock,
    //# {{control|Control signals}}
    input wire reset,
    input wire enable,
    //# {{data|Data ports}}
    input wire [SIZE-1:0] data_in,
    output wire [SIZE-1:0] data_out
);
  // ...
endmodule`,e2="symbolator",e5=`base-${e2}`,e4="Symbolator",e3={id:e5,category:n.qB[e2],data:{...n.vq,id:e5,title:e4,data:{data:e1,language:e2}},title:e4,get description(){return(0,i.l)("templates.base.description",{title:e4})}},e7=`\\documentclass{standalone}

\\usepackage[edges]{forest}

\\begin{document}
	\\begin{forest}
		for tree={
			draw,
			fill=gray!30,
			s sep+=3ex,
			l sep+=4ex,
			math content,
			edge={semithick},
			where n children={0}{}{label={}}}
		 [{
		 	a_{0}~~
		 	a_{2}~~
		  }
		  [{
		  	a_{0}~~
		   }
		  ]
		  [{
		  	a_{2}~~
		   }
		  ]
		];
	\\end{forest}
\\end{document}`,e8="tikz",e9=`base-${e8}`,e6="TikZ",te={id:e9,category:n.qB[e8],data:{...n.vq,id:e9,title:e6,data:{data:e7,language:e8}},title:e6,get description(){return(0,i.l)("templates.base.description",{title:e6})}},tt=`{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "description": "A basic line chart example.",
  "width": 500,
  "height": 200,
  "padding": 5,

  "signals": [
    {
      "name": "interpolate",
      "value": "linear",
      "bind": {
        "input": "select",
        "options": [
          "basis",
          "cardinal",
          "catmull-rom",
          "linear",
          "monotone",
          "natural",
          "step",
          "step-after",
          "step-before"
        ]
      }
    }
  ],

  "data": [
    {
      "name": "table",
      "values": [
        {"x": 0, "y": 28, "c":0}, {"x": 0, "y": 20, "c":1},
        {"x": 1, "y": 43, "c":0}, {"x": 1, "y": 35, "c":1},
        {"x": 2, "y": 81, "c":0}, {"x": 2, "y": 10, "c":1},
        {"x": 3, "y": 19, "c":0}, {"x": 3, "y": 15, "c":1},
        {"x": 4, "y": 52, "c":0}, {"x": 4, "y": 48, "c":1},
        {"x": 5, "y": 24, "c":0}, {"x": 5, "y": 28, "c":1},
        {"x": 6, "y": 87, "c":0}, {"x": 6, "y": 66, "c":1},
        {"x": 7, "y": 17, "c":0}, {"x": 7, "y": 27, "c":1},
        {"x": 8, "y": 68, "c":0}, {"x": 8, "y": 16, "c":1},
        {"x": 9, "y": 49, "c":0}, {"x": 9, "y": 25, "c":1}
      ]
    }
  ],

  "scales": [
    {
      "name": "x",
      "type": "point",
      "range": "width",
      "domain": {"data": "table", "field": "x"}
    },
    {
      "name": "y",
      "type": "linear",
      "range": "height",
      "nice": true,
      "zero": true,
      "domain": {"data": "table", "field": "y"}
    },
    {
      "name": "color",
      "type": "ordinal",
      "range": "category",
      "domain": {"data": "table", "field": "c"}
    }
  ],

  "axes": [
    {"orient": "bottom", "scale": "x"},
    {"orient": "left", "scale": "y"}
  ],

  "marks": [
    {
      "type": "group",
      "from": {
        "facet": {
          "name": "series",
          "data": "table",
          "groupby": "c"
        }
      },
      "marks": [
        {
          "type": "line",
          "from": {"data": "series"},
          "encode": {
            "enter": {
              "x": {"scale": "x", "field": "x"},
              "y": {"scale": "y", "field": "y"},
              "stroke": {"scale": "color", "field": "c"},
              "strokeWidth": {"value": 2}
            },
            "update": {
              "interpolate": {"signal": "interpolate"},
              "strokeOpacity": {"value": 1}
            },
            "hover": {
              "strokeOpacity": {"value": 0.5}
            }
          }
        }
      ]
    }
  ]
}`,ta="vega",ti=`base-${ta}`,tn="Vega",to={id:ti,category:n.qB[ta],data:{...n.vq,id:ti,title:tn,data:{data:tt,language:ta}},title:tn,get description(){return(0,i.l)("templates.base.description",{title:tn})}},tr=`{
  "data": {
    "values": [
      {"a": "A", "b": 28}, {"a": "B", "b": 55}, {"a": "C", "b": 43},
      {"a": "D", "b": 91}, {"a": "E", "b": 81}, {"a": "F", "b": 53},
      {"a": "G", "b": 19}, {"a": "H", "b": 87}, {"a": "I", "b": 52}
    ]
  },
  "mark": "bar",
  "encoding": {
    "x": {"field": "a", "type": "nominal", "axis": {"labelAngle": 0}},
    "y": {"field": "b", "type": "quantitative"}
  }
}`,td="vegalite",tl=`base-${td}`,ts="Vega-Lite",tm={id:tl,category:n.qB[td],data:{...n.vq,id:tl,title:ts,data:{data:tr,language:td}},title:ts,get description(){return(0,i.l)("templates.base.description",{title:ts})}},tc=`{ "signal": [
  { "name": "clk",  "wave": "p.....|..." },
  { "name": "Data", "wave": "x.345x|=.x", "data": ["A", "B", "C", "D"] },
  { "name": "Req",  "wave": "0.1..0|1.0" }
]}`,tp="wavedrom",tg=`base-${tp}`,tb="WaveDrom",tu={id:tg,category:n.qB[tp],data:{...n.vq,id:tg,title:tb,data:{data:tc,language:tp}},title:tb,get description(){return(0,i.l)("templates.base.description",{title:tb})}},tw=`connectors:
  X1:
    type: D-Sub
    subtype: female
    pinlabels: [DCD, RX, TX, DTR, GND, DSR, RTS, CTS, RI]
  X2:
    type: Molex KK 254
    subtype: female
    pinlabels: [GND, RX, TX]

cables:
  W1:
    gauge: 0.25 mm2
    length: 0.2
    color_code: DIN
    wirecount: 3
    shield: true

connections:
  -
    - X1: [5,2,3]
    - W1: [1,2,3]
    - X2: [1,3,2]
  -
    - X1: 5
    - W1: s`,tx="wireviz",th=`base-${tx}`,tf="WireViz",ty={actdiag:s,blockdiag:b,bytefield:k,c4plantuml:P,dbml:T,ditaa:$,drawio:Z,excalidraw:K,graphviz:ei,mermaid:es,nomnoml:eb,nwdiag:eS,packetdiag:ez,pikchr:eL,plantuml:eX,rackdiag:ef,seqdiag:ek,structurizr:eV,symbolator:e3,svgbob:e0,tikz:te,vega:to,vegalite:tm,d2:C,bpmn:f,dmn:j,wavedrom:tu,wireviz:{id:th,category:n.qB[tx],data:{...n.vq,id:th,title:tf,data:{data:tw,language:tx},metaData:{...n.vq.metaData}},title:tf,get description(){return(0,i.l)("templates.base.description",{title:tf})}}}},340425(e,t,a){var i=a(524076),n=a(172604),o=a(531542);let r=["drawio","excalidraw",...a(467921).F];function d(e){if((0,o.L)(e))throw Error(`Pinned ${e} diagrams are drawn in the browser`)}let l=(e,t,a)=>{let i=new URLSearchParams;i.set("token",e),t&&a&&i.set("download",a);let n=i.toString();return n?`?${n}`:""};a.d(t,{},{OY:({download:e,filename:t,forcePost:a,jwt:o,lang:r,value:s,serverSide:m})=>{let c,p,g;d(r);let b=m?(0,i.kf)():(0,i.H8)(),u=new Headers,w="GET",x=!1;try{(g=(0,n.I)(s)).length<4300&&(x=!0)}catch(e){}return x&&g&&!a?c=`${b}/${r}/svg/${g}${l(o,e,t)}`:(p={diagram_source:s,diagram_type:r,output_format:"svg"},c=`${b}/${r}/svg${l(o,e,t)}`,w="POST",u.append("content-type","application/json")),{url:c,payload:p,method:w,headers:u}},e7:function(e){return!(0,o.L)(e)&&!(e&&r.includes(e))},z1:({download:e,filename:t,jwt:a,lang:o,value:r,forcePost:s})=>{if(d(o),!(r.length>1024e3))try{let d=(0,n.I)(r);return`${(0,i.H8)()}/${o}/svg/${d}${l(a,e,t)}`}catch(e){return}}})},606138(e,t,a){var i=a(233515),n=a(458834),o=a(524076);a.d(t,{},{c:async({url:e,jwt:t,useProxy:a=!0})=>{let r=a&&!(0,o.M)(e)?await (0,n.x)(`${(0,o.QD)()}/url/proxy?token=${t}&url=${btoa(e)}`,{method:"GET",headers:{"Content-Type":"text/plain",Accept:"text/plain"}}):await (0,n.x)(e,{method:"GET",headers:{Accept:"text/plain, */*"}});if(!r.ok)throw new i.r({message:`Failed to fetch asset from url: ${e} ${r.statusText}`,status:r.status,method:"url"});return await r.text()}})},233515(e,t,a){a.d(t,{},{r:class extends Error{status=0;method="url";constructor({message:e,status:t,method:a}){super(e),this.name="AssetFetchError",this.status=t,this.method=a}get isUrl(){return"url"===this.method}get isCustomContent(){return"customcontent"===this.method}get isAttachment(){return"attachment"===this.method}}})},458834(e,t,a){var i=a(346485),n=a(770050);let o=new Set(["GET","HEAD"]);a.d(t,{},{O:function(e,t){return(0,i.wM)(e,t)},x:async function(e,t,a){let r=(t?.method??"GET").toUpperCase();if(!(a?.propagateTrace??!o.has(r)))return(0,i.wM)(e,t);let d=(0,n.f5)(),l=new Headers(t?.headers);return d?.["sentry-trace"]&&l.set("sentry-trace",d["sentry-trace"]),d?.baggage&&l.set("baggage",d.baggage),(0,i.wM)(e,{...t,headers:l})}})},172604(e,t,a){var i=a(89407);a.d(t,{},{I:function(e){let t=new TextEncoder().encode(e),a=(0,i.Kc)(t,{level:9});return btoa(String.fromCharCode.apply(null,[...new Uint8Array(a)])).replace(/\+/g,"-").replace(/\//g,"_")}})}}]);