"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},a=(new e.Error).stack;a&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[a]="fcd3d40c-d6f5-415a-ad28-633dd639465e",e._sentryDebugIdIdentifier="sentry-dbid-fcd3d40c-d6f5-415a-ad28-633dd639465e")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[18150],{757893(e,a,t){t.d(a,{DIAGRAMS_TEMPLATE_GALLERY_TYPES:()=>cg});var i=t(926706),d=t(670708),n=t(787451),o=t(476293),l=t(274675),s=t(334588),r=t(412538),c=t(825065),p=t(432177),m=t(749898),b=t(902752),g=t(687202),f=t(122163);t(749485);var h=t(764815);let u=`blockdiag {
   // Set labels to nodes.
   A [label = "foo"];
   B [label = "bar"];
   // And set text-color
   C [label = "baz"];

   // Set labels to edges. (short text only)
   A -> B [label = "click bar", textcolor="red"];
   B -> C [label = "click baz"];
   C -> A;
}`,y="blockdiag-1",w="Block Diagram",x="Visually represent workflows, systems, or processes using blocks and arrows to connect them, illustrating how different components interact with each other.",v={id:y,category:h.qB.blockdiag,data:{...h.vq,id:y,title:w,description:x,data:{data:u,language:"blockdiag"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${y}.svg`}},title:w,description:x},B=`seqdiag {
  browser  -> webserver [label = "GET /seqdiag/svg/base64"];
  webserver  -> processor [label = "Convert text to image"];
  webserver <-- processor;
  browser <-- webserver;
}`,k="blockdiag-2",P="Sequence Diagram",S="Describe how, and in what order, a group of objects works together.",N={id:k,category:h.qB.seqdiag,data:{...h.vq,id:k,title:P,description:S,data:{data:B,language:"seqdiag"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${k}.svg`}},title:P,description:S},M=`actdiag {
  write -> convert -> image

  lane user {
    label = "User"
    write [label = "Writing text"];
    image [label = "Get diagram image"];
  }
  lane Kroki {
    convert [label = "Convert text to image"];
  }
}`,C="blockdiag-3",R="Activity Diagram",E="Create activity diagrams to visualize the steps in a process, including the order of the steps and the decisions that are made.",L={id:C,category:h.qB.actdiag,data:{...h.vq,id:C,title:R,description:E,data:{data:M,language:"actdiag"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${C}.svg`}},title:R,description:E},_=`nwdiag {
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
}`,D="blockdiag-4",F="Network Diagram",z="Visualize the network architecture of a system, including the components and how they interact with each other.",q={id:D,category:h.qB.nwdiag,data:{...h.vq,id:D,title:F,description:z,data:{data:_,language:"nwdiag"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${D}.svg`}},title:F,description:z},I=`packetdiag {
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
}`,A="blockdiag-5",G="Packet Diagram",T="Describe the structure of packets and how they are used to transfer data between systems.",$={id:A,category:h.qB.packetdiag,data:{...h.vq,id:A,title:G,description:T,data:{data:I,language:"packetdiag"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${A}.svg`}},title:G,description:T},W=`rackdiag {
  8U;
  1: UPS [2U];
  3: DB Server;
  4: Web Server;
  5: Web Server;
  6: Web Server;
  7: Load Balancer;
  8: L3 Switch;
}`,K="blockdiag-6",Y="Rack Diagram",X="Visualize the physical arrangement of computer and network equipment, including the servers, switches, and racks.",O={id:K,category:h.qB.rackdiag,data:{...h.vq,id:K,title:Y,description:X,data:{data:W,language:"rackdiag"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${K}.svg`}},title:Y,description:X},U=`diagram admin {
  top_page [label = "Top page"];

  foo_index [label = "List of FOOs"];
  foo_detail [label = "Detail FOO"];
  foo_add [label = "Add FOO"];
  foo_add_confirm [label = "Add FOO (confirm)"];
  foo_edit [label = "Edit FOO"];
  foo_edit_confirm [label = "Edit FOO (confirm)"];
  foo_delete_confirm [label = "Delete FOO (confirm)"];

  bar_detail [label = "Detail of BAR"];
  bar_edit [label = "Edit BAR"];
  bar_edit_confirm [label = "Edit BAR (confirm)"];

  logout;

  top_page -> foo_index;
  top_page -> bar_detail;

  foo_index -> foo_detail;
               foo_detail -> foo_edit;
               foo_detail -> foo_delete_confirm;
  foo_index -> foo_add -> foo_add_confirm -> foo_index;
  foo_index -> foo_edit -> foo_edit_confirm -> foo_index;
  foo_index -> foo_delete_confirm -> foo_index;

  bar_detail -> bar_edit -> bar_edit_confirm -> bar_detail;
}
`,H="blockdiag-7",j="UI Flow Diagram",V="Visualize the flow of a user interface, including the pages and the actions that can be taken on each page.",Q={id:H,category:h.qB.blockdiag,data:{...h.vq,id:H,title:j,description:V,data:{data:U,language:"blockdiag"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${H}.svg`}},title:j,description:V},J=`diagram admin {
  top_page -> config -> config_edit -> config_confirm -> top_page;
}
`,Z="blockdiag-8",ee="Simple User Flow Diagram",ea="Visualize a simple linear user flow on a page.",et={id:Z,category:h.qB.blockdiag,data:{...h.vq,id:Z,title:ee,description:ea,data:{data:J,language:"blockdiag"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${Z}.svg`}},title:ee,description:ea},ei=`<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0" xmlns:color="http://www.omg.org/spec/BPMN/non-normative/color/1.0" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:modeler="http://camunda.org/schema/modeler/1.0" xmlns:zeebe="http://camunda.org/schema/zeebe/1.0" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" id="Definitions_employee_onboarding" targetNamespace="http://bpmn.io/schema/bpmn" exporter="Camunda Web Modeler" exporterVersion="6bc3e34" modeler:executionPlatform="Camunda Cloud" modeler:executionPlatformVersion="8.4.0">
  <bpmn:process id="employee_onboarding" name="Employee Onboarding Process" isExecutable="true">
    <bpmn:startEvent id="NewHireAdded" name="New Hire Added">
      <bpmn:outgoing>Flow_1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:userTask id="ITAccountSetup" name="IT Account Setup">
      <bpmn:incoming>Flow_1</bpmn:incoming>
      <bpmn:outgoing>Flow_2</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="EquipmentProvisioning" name="Equipment Provisioning">
      <bpmn:incoming>Flow_2</bpmn:incoming>
      <bpmn:outgoing>Flow_3</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:exclusiveGateway id="RoleGateway" name="Role-based Path">
      <bpmn:incoming>Flow_3</bpmn:incoming>
      <bpmn:outgoing>Flow_4</bpmn:outgoing>
      <bpmn:outgoing>Flow_5</bpmn:outgoing>
    </bpmn:exclusiveGateway>
    <bpmn:userTask id="EngineerOnboarding" name="Engineer Onboarding">
      <bpmn:incoming>Flow_4</bpmn:incoming>
      <bpmn:outgoing>Flow_6</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="DesignerOnboarding" name="Designer Onboarding">
      <bpmn:incoming>Flow_5</bpmn:incoming>
      <bpmn:outgoing>Flow_7</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:parallelGateway id="MergeGateway" name="Merge">
      <bpmn:incoming>Flow_6</bpmn:incoming>
      <bpmn:incoming>Flow_7</bpmn:incoming>
      <bpmn:outgoing>Flow_8</bpmn:outgoing>
    </bpmn:parallelGateway>
    <bpmn:userTask id="HROrientation" name="HR Orientation">
      <bpmn:incoming>Flow_8</bpmn:incoming>
      <bpmn:outgoing>Flow_9</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="ManagerIntroduction" name="Manager Introduction">
      <bpmn:incoming>Flow_9</bpmn:incoming>
      <bpmn:outgoing>Flow_10</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:endEvent id="EmployeeOnboarded" name="Employee Fully Onboarded">
      <bpmn:incoming>Flow_10</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_1" sourceRef="NewHireAdded" targetRef="ITAccountSetup" />
    <bpmn:sequenceFlow id="Flow_2" sourceRef="ITAccountSetup" targetRef="EquipmentProvisioning" />
    <bpmn:sequenceFlow id="Flow_3" sourceRef="EquipmentProvisioning" targetRef="RoleGateway" />
    <bpmn:sequenceFlow id="Flow_4" name="Engineer" sourceRef="RoleGateway" targetRef="EngineerOnboarding" />
    <bpmn:sequenceFlow id="Flow_5" name="Designer" sourceRef="RoleGateway" targetRef="DesignerOnboarding" />
    <bpmn:sequenceFlow id="Flow_6" sourceRef="EngineerOnboarding" targetRef="MergeGateway" />
    <bpmn:sequenceFlow id="Flow_7" sourceRef="DesignerOnboarding" targetRef="MergeGateway" />
    <bpmn:sequenceFlow id="Flow_8" sourceRef="MergeGateway" targetRef="HROrientation" />
    <bpmn:sequenceFlow id="Flow_9" sourceRef="HROrientation" targetRef="ManagerIntroduction" />
    <bpmn:sequenceFlow id="Flow_10" sourceRef="ManagerIntroduction" targetRef="EmployeeOnboarded" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="employee_onboarding">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="NewHireAdded" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="179" y="99" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="155" y="142" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_1_di" bpmnElement="ITAccountSetup" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="270" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_2_di" bpmnElement="EquipmentProvisioning" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="430" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_1_di" bpmnElement="RoleGateway" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="585" y="92" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_3_di" bpmnElement="EngineerOnboarding" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="690" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_4_di" bpmnElement="DesignerOnboarding" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="690" y="200" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_2_di" bpmnElement="MergeGateway" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="850" y="92" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_5_di" bpmnElement="HROrientation" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="960" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_6_di" bpmnElement="ManagerIntroduction" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="1120" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="EmployeeOnboarded" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="1280" y="99" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="1256" y="142" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="215" y="117" />
        <di:waypoint x="270" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="370" y="117" />
        <di:waypoint x="430" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="530" y="117" />
        <di:waypoint x="585" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_4_di" bpmnElement="Flow_4" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="635" y="117" />
        <di:waypoint x="690" y="117" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="650" y="99" width="50" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_5_di" bpmnElement="Flow_5" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="610" y="142" />
        <di:waypoint x="610" y="240" />
        <di:waypoint x="690" y="240" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="650" y="220" width="50" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_6_di" bpmnElement="Flow_6" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="790" y="117" />
        <di:waypoint x="850" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_7_di" bpmnElement="Flow_7" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="740" y="240" />
        <di:waypoint x="875" y="240" />
        <di:waypoint x="875" y="142" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_8_di" bpmnElement="Flow_8" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="900" y="117" />
        <di:waypoint x="960" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_9_di" bpmnElement="Flow_9" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="1060" y="117" />
        <di:waypoint x="1120" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_10_di" bpmnElement="Flow_10" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="1220" y="117" />
        <di:waypoint x="1280" y="117" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`,ed="bpmn-1",en="Employee Onboarding Process",eo="Standard HR workflow for welcoming new hires with role-based onboarding paths.",el={id:ed,category:h.qB.bpmn,data:{...h.vq,id:ed,title:en,description:eo,data:{data:ei,language:"bpmn"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ed}.svg`}},title:en,description:eo},es=`<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0" xmlns:color="http://www.omg.org/spec/BPMN/non-normative/color/1.0" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:modeler="http://camunda.org/schema/modeler/1.0" xmlns:zeebe="http://camunda.org/schema/zeebe/1.0" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" id="Definitions_purchase_order" targetNamespace="http://bpmn.io/schema/bpmn" exporter="Camunda Web Modeler" exporterVersion="6bc3e34" modeler:executionPlatform="Camunda Cloud" modeler:executionPlatformVersion="8.4.0">
  <bpmn:process id="purchase_order_approval" name="Purchase Order Approval Process" isExecutable="true">
    <bpmn:startEvent id="PORequestSubmitted" name="PO Request Submitted">
      <bpmn:outgoing>Flow_1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:exclusiveGateway id="BudgetCheck" name="Check Budget">
      <bpmn:incoming>Flow_1</bpmn:incoming>
      <bpmn:outgoing>Flow_2</bpmn:outgoing>
      <bpmn:outgoing>Flow_3</bpmn:outgoing>
    </bpmn:exclusiveGateway>
    <bpmn:userTask id="ManagerReview" name="Manager Review">
      <bpmn:incoming>Flow_2</bpmn:incoming>
      <bpmn:outgoing>Flow_4</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="FinanceApproval" name="Finance Approval">
      <bpmn:incoming>Flow_4</bpmn:incoming>
      <bpmn:outgoing>Flow_5</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="VendorNotification" name="Vendor Notification">
      <bpmn:incoming>Flow_5</bpmn:incoming>
      <bpmn:outgoing>Flow_6</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:intermediateCatchEvent id="PaymentProcessingDelay" name="Payment Processing">
      <bpmn:incoming>Flow_6</bpmn:incoming>
      <bpmn:outgoing>Flow_7</bpmn:outgoing>
      <bpmn:timerEventDefinition id="TimerEventDefinition_1">
        <bpmn:timeDuration xsi:type="bpmn:tFormalExpression">P3D</bpmn:timeDuration>
      </bpmn:timerEventDefinition>
    </bpmn:intermediateCatchEvent>
    <bpmn:endEvent id="OrderFulfilled" name="Order Fulfilled">
      <bpmn:incoming>Flow_7</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:endEvent id="RequestRejected" name="Request Rejected">
      <bpmn:incoming>Flow_3</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_1" sourceRef="PORequestSubmitted" targetRef="BudgetCheck" />
    <bpmn:sequenceFlow id="Flow_2" name="Within Budget" sourceRef="BudgetCheck" targetRef="ManagerReview" />
    <bpmn:sequenceFlow id="Flow_3" name="Over Budget" sourceRef="BudgetCheck" targetRef="RequestRejected" />
    <bpmn:sequenceFlow id="Flow_4" sourceRef="ManagerReview" targetRef="FinanceApproval" />
    <bpmn:sequenceFlow id="Flow_5" sourceRef="FinanceApproval" targetRef="VendorNotification" />
    <bpmn:sequenceFlow id="Flow_6" sourceRef="VendorNotification" targetRef="PaymentProcessingDelay" />
    <bpmn:sequenceFlow id="Flow_7" sourceRef="PaymentProcessingDelay" targetRef="OrderFulfilled" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="purchase_order_approval">
      <bpmndi:BPMNShape id="Activity_1_di" bpmnElement="ManagerReview" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="380" y="59" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_2_di" bpmnElement="FinanceApproval" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="540" y="59" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_3_di" bpmnElement="VendorNotification" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="700" y="59" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Event_1_di" bpmnElement="PaymentProcessingDelay" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="860" y="81" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="836" y="124" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="OrderFulfilled" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="972" y="81" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="955" y="124" width="70" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_2_di" bpmnElement="RequestRejected" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="412" y="200" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="386" y="243" width="88" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="PORequestSubmitted" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="122" y="81" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="110" y="124" width="60" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_1_di" bpmnElement="BudgetCheck" isMarkerVisible="true" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="205" y="74" width="50" height="50" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="195" y="53" width="70" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="158" y="99" />
        <di:waypoint x="205" y="99" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="255" y="99" />
        <di:waypoint x="380" y="99" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="285" y="83" width="69" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="230" y="124" />
        <di:waypoint x="230" y="218" />
        <di:waypoint x="412" y="218" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="289" y="203" width="62" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_4_di" bpmnElement="Flow_4" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="480" y="99" />
        <di:waypoint x="540" y="99" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_5_di" bpmnElement="Flow_5" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="640" y="99" />
        <di:waypoint x="700" y="99" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_6_di" bpmnElement="Flow_6" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="800" y="99" />
        <di:waypoint x="860" y="99" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_7_di" bpmnElement="Flow_7" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="896" y="99" />
        <di:waypoint x="972" y="99" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`,er="bpmn-2",ec="Purchase Order Approval",ep="Streamlines procurement requests and budget approvals with automated workflow.",em={id:er,category:h.qB.bpmn,data:{...h.vq,id:er,title:ec,description:ep,data:{data:es,language:"bpmn"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${er}.svg`}},title:ec,description:ep},eb=`<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0" xmlns:color="http://www.omg.org/spec/BPMN/non-normative/color/1.0" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:modeler="http://camunda.org/schema/modeler/1.0" xmlns:zeebe="http://camunda.org/schema/zeebe/1.0" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" id="Definitions_customer_support" targetNamespace="http://bpmn.io/schema/bpmn" exporter="Camunda Web Modeler" exporterVersion="6bc3e34" modeler:executionPlatform="Camunda Cloud" modeler:executionPlatformVersion="8.4.0">
  <bpmn:process id="customer_support_ticket" name="Customer Support Ticket Handling" isExecutable="true">
    <bpmn:startEvent id="TicketReceived" name="Ticket Received">
      <bpmn:outgoing>Flow_1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:userTask id="CategorizeTicket" name="Categorize Ticket">
      <bpmn:incoming>Flow_1</bpmn:incoming>
      <bpmn:outgoing>Flow_2</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="AssignTicket" name="Assign Ticket">
      <bpmn:incoming>Flow_2</bpmn:incoming>
      <bpmn:outgoing>Flow_3</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="InvestigateIssue" name="Investigate Issue">
      <bpmn:incoming>Flow_3</bpmn:incoming>
      <bpmn:outgoing>Flow_4</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:exclusiveGateway id="ResolutionGateway" name="Can Resolve?">
      <bpmn:incoming>Flow_4</bpmn:incoming>
      <bpmn:outgoing>Flow_5</bpmn:outgoing>
      <bpmn:outgoing>Flow_6</bpmn:outgoing>
    </bpmn:exclusiveGateway>
    <bpmn:userTask id="ResolveIssue" name="Resolve Issue">
      <bpmn:incoming>Flow_5</bpmn:incoming>
      <bpmn:outgoing>Flow_7</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="EscalateTicket" name="Escalate Ticket">
      <bpmn:incoming>Flow_6</bpmn:incoming>
      <bpmn:outgoing>Flow_8</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="SeniorAgentReview" name="Senior Agent Review">
      <bpmn:incoming>Flow_8</bpmn:incoming>
      <bpmn:outgoing>Flow_9</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="FinalResolution" name="Final Resolution">
      <bpmn:incoming>Flow_9</bpmn:incoming>
      <bpmn:outgoing>Flow_10</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:endEvent id="TicketClosed" name="Ticket Closed">
      <bpmn:incoming>Flow_7</bpmn:incoming>
      <bpmn:incoming>Flow_10</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_1" sourceRef="TicketReceived" targetRef="CategorizeTicket" />
    <bpmn:sequenceFlow id="Flow_2" sourceRef="CategorizeTicket" targetRef="AssignTicket" />
    <bpmn:sequenceFlow id="Flow_3" sourceRef="AssignTicket" targetRef="InvestigateIssue" />
    <bpmn:sequenceFlow id="Flow_4" sourceRef="InvestigateIssue" targetRef="ResolutionGateway" />
    <bpmn:sequenceFlow id="Flow_5" name="Yes" sourceRef="ResolutionGateway" targetRef="ResolveIssue" />
    <bpmn:sequenceFlow id="Flow_6" name="No" sourceRef="ResolutionGateway" targetRef="EscalateTicket" />
    <bpmn:sequenceFlow id="Flow_7" sourceRef="ResolveIssue" targetRef="TicketClosed" />
    <bpmn:sequenceFlow id="Flow_8" sourceRef="EscalateTicket" targetRef="SeniorAgentReview" />
    <bpmn:sequenceFlow id="Flow_9" sourceRef="SeniorAgentReview" targetRef="FinalResolution" />
    <bpmn:sequenceFlow id="Flow_10" sourceRef="FinalResolution" targetRef="TicketClosed" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="customer_support_ticket">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="TicketReceived" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="179" y="99" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="155" y="142" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_1_di" bpmnElement="CategorizeTicket" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="270" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_2_di" bpmnElement="AssignTicket" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="430" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_3_di" bpmnElement="InvestigateIssue" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="590" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_1_di" bpmnElement="ResolutionGateway" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="750" y="92" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_4_di" bpmnElement="ResolveIssue" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="860" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_5_di" bpmnElement="EscalateTicket" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="860" y="200" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_6_di" bpmnElement="SeniorAgentReview" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="1020" y="200" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_7_di" bpmnElement="FinalResolution" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="1180" y="200" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="TicketClosed" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="1020" y="99" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="996" y="142" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="215" y="117" />
        <di:waypoint x="270" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="370" y="117" />
        <di:waypoint x="430" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="530" y="117" />
        <di:waypoint x="590" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_4_di" bpmnElement="Flow_4" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="690" y="117" />
        <di:waypoint x="750" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_5_di" bpmnElement="Flow_5" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="800" y="117" />
        <di:waypoint x="860" y="117" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="820" y="99" width="20" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_6_di" bpmnElement="Flow_6" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="775" y="142" />
        <di:waypoint x="775" y="240" />
        <di:waypoint x="860" y="240" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="820" y="220" width="20" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_7_di" bpmnElement="Flow_7" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="960" y="117" />
        <di:waypoint x="1020" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_8_di" bpmnElement="Flow_8" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="960" y="240" />
        <di:waypoint x="1020" y="240" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_9_di" bpmnElement="Flow_9" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="1120" y="240" />
        <di:waypoint x="1180" y="240" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_10_di" bpmnElement="Flow_10" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="1230" y="240" />
        <di:waypoint x="1230" y="135" />
        <di:waypoint x="1020" y="135" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`,eg="bpmn-3",ef="Customer Support Ticket Handling",eh="Manage customer issues efficiently with escalation paths for complex problems.",eu={id:eg,category:h.qB.bpmn,data:{...h.vq,id:eg,title:ef,description:eh,data:{data:eb,language:"bpmn"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${eg}.svg`}},title:ef,description:eh},ey=`<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0" xmlns:color="http://www.omg.org/spec/BPMN/non-normative/color/1.0" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:modeler="http://camunda.org/schema/modeler/1.0" xmlns:zeebe="http://camunda.org/schema/zeebe/1.0" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" id="Definitions_sales_lead" targetNamespace="http://bpmn.io/schema/bpmn" exporter="Camunda Web Modeler" exporterVersion="6bc3e34" modeler:executionPlatform="Camunda Cloud" modeler:executionPlatformVersion="8.4.0">
  <bpmn:process id="sales_lead_qualification" name="Sales Lead Qualification Process" isExecutable="true">
    <bpmn:startEvent id="NewLead" name="New Lead">
      <bpmn:outgoing>Flow_1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:userTask id="ContactLead" name="Contact Lead">
      <bpmn:incoming>Flow_1</bpmn:incoming>
      <bpmn:outgoing>Flow_2</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="QualifyLead" name="Qualify Lead">
      <bpmn:incoming>Flow_2</bpmn:incoming>
      <bpmn:outgoing>Flow_3</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:exclusiveGateway id="QualificationGateway" name="Qualified?">
      <bpmn:incoming>Flow_3</bpmn:incoming>
      <bpmn:outgoing>Flow_4</bpmn:outgoing>
      <bpmn:outgoing>Flow_5</bpmn:outgoing>
    </bpmn:exclusiveGateway>
    <bpmn:userTask id="ScheduleDemo" name="Schedule Demo">
      <bpmn:incoming>Flow_4</bpmn:incoming>
      <bpmn:outgoing>Flow_6</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="CreateProposal" name="Create Proposal">
      <bpmn:incoming>Flow_6</bpmn:incoming>
      <bpmn:outgoing>Flow_7</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="CloseDeal" name="Close Deal">
      <bpmn:incoming>Flow_7</bpmn:incoming>
      <bpmn:outgoing>Flow_8</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:endEvent id="LeadConverted" name="Lead Converted">
      <bpmn:incoming>Flow_8</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:endEvent id="LeadArchived" name="Lead Archived">
      <bpmn:incoming>Flow_5</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_1" sourceRef="NewLead" targetRef="ContactLead" />
    <bpmn:sequenceFlow id="Flow_2" sourceRef="ContactLead" targetRef="QualifyLead" />
    <bpmn:sequenceFlow id="Flow_3" sourceRef="QualifyLead" targetRef="QualificationGateway" />
    <bpmn:sequenceFlow id="Flow_4" name="Yes" sourceRef="QualificationGateway" targetRef="ScheduleDemo" />
    <bpmn:sequenceFlow id="Flow_5" name="No" sourceRef="QualificationGateway" targetRef="LeadArchived" />
    <bpmn:sequenceFlow id="Flow_6" sourceRef="ScheduleDemo" targetRef="CreateProposal" />
    <bpmn:sequenceFlow id="Flow_7" sourceRef="CreateProposal" targetRef="CloseDeal" />
    <bpmn:sequenceFlow id="Flow_8" sourceRef="CloseDeal" targetRef="LeadConverted" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="sales_lead_qualification">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="NewLead" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="179" y="99" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="155" y="142" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_1_di" bpmnElement="ContactLead" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="270" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_2_di" bpmnElement="QualifyLead" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="430" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_1_di" bpmnElement="QualificationGateway" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="590" y="92" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_3_di" bpmnElement="ScheduleDemo" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="700" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_4_di" bpmnElement="CreateProposal" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="860" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_5_di" bpmnElement="CloseDeal" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="1020" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="LeadConverted" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="1180" y="99" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="1156" y="142" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_2_di" bpmnElement="LeadArchived" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="640" y="200" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="616" y="243" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="215" y="117" />
        <di:waypoint x="270" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="370" y="117" />
        <di:waypoint x="430" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="530" y="117" />
        <di:waypoint x="590" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_4_di" bpmnElement="Flow_4" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="640" y="117" />
        <di:waypoint x="700" y="117" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="660" y="99" width="20" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_5_di" bpmnElement="Flow_5" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="615" y="142" />
        <di:waypoint x="615" y="200" />
        <di:waypoint x="640" y="200" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="620" y="170" width="20" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_6_di" bpmnElement="Flow_6" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="800" y="117" />
        <di:waypoint x="860" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_7_di" bpmnElement="Flow_7" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="960" y="117" />
        <di:waypoint x="1020" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_8_di" bpmnElement="Flow_8" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="1120" y="117" />
        <di:waypoint x="1180" y="117" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`,ew="bpmn-4",ex="Sales Lead Qualification",ev="Standardize lead follow-up and conversion tracking with qualification gates.",eB={id:ew,category:h.qB.bpmn,data:{...h.vq,id:ew,title:ex,description:ev,data:{data:ey,language:"bpmn"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ew}.svg`}},title:ex,description:ev},ek=`<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0" xmlns:color="http://www.omg.org/spec/BPMN/non-normative/color/1.0" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:modeler="http://camunda.org/schema/modeler/1.0" xmlns:zeebe="http://camunda.org/schema/zeebe/1.0" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" id="Definitions_expense_reimbursement" targetNamespace="http://bpmn.io/schema/bpmn" exporter="Camunda Web Modeler" exporterVersion="6bc3e34" modeler:executionPlatform="Camunda Cloud" modeler:executionPlatformVersion="8.4.0">
  <bpmn:process id="expense_reimbursement" name="Expense Reimbursement Workflow" isExecutable="true">
    <bpmn:startEvent id="ExpenseSubmitted" name="Expense Submitted">
      <bpmn:outgoing>Flow_1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:userTask id="ManagerApproval" name="Manager Approval">
      <bpmn:incoming>Flow_1</bpmn:incoming>
      <bpmn:outgoing>Flow_2</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:exclusiveGateway id="ComplianceGateway" name="Compliant?">
      <bpmn:incoming>Flow_2</bpmn:incoming>
      <bpmn:outgoing>Flow_3</bpmn:outgoing>
      <bpmn:outgoing>Flow_4</bpmn:outgoing>
    </bpmn:exclusiveGateway>
    <bpmn:userTask id="FinanceAudit" name="Finance Audit">
      <bpmn:incoming>Flow_3</bpmn:incoming>
      <bpmn:outgoing>Flow_5</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="PaymentProcessing" name="Payment Processing">
      <bpmn:incoming>Flow_5</bpmn:incoming>
      <bpmn:outgoing>Flow_6</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:endEvent id="ReimbursementCompleted" name="Reimbursement Completed">
      <bpmn:incoming>Flow_6</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:endEvent id="RequestRejected" name="Request Rejected">
      <bpmn:incoming>Flow_4</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_1" sourceRef="ExpenseSubmitted" targetRef="ManagerApproval" />
    <bpmn:sequenceFlow id="Flow_2" sourceRef="ManagerApproval" targetRef="ComplianceGateway" />
    <bpmn:sequenceFlow id="Flow_3" name="Yes" sourceRef="ComplianceGateway" targetRef="FinanceAudit" />
    <bpmn:sequenceFlow id="Flow_4" name="No" sourceRef="ComplianceGateway" targetRef="RequestRejected" />
    <bpmn:sequenceFlow id="Flow_5" sourceRef="FinanceAudit" targetRef="PaymentProcessing" />
    <bpmn:sequenceFlow id="Flow_6" sourceRef="PaymentProcessing" targetRef="ReimbursementCompleted" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="expense_reimbursement">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="ExpenseSubmitted" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="179" y="99" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="155" y="142" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_1_di" bpmnElement="ManagerApproval" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="270" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_1_di" bpmnElement="ComplianceGateway" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="430" y="92" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_2_di" bpmnElement="FinanceAudit" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="540" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Activity_3_di" bpmnElement="PaymentProcessing" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="700" y="77" width="100" height="80" />
        <bpmndi:BPMNLabel />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="ReimbursementCompleted" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="860" y="99" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="836" y="142" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_2_di" bpmnElement="RequestRejected" bioc:stroke="#000000" bioc:fill="#ffffff" color:background-color="#ffffff" color:border-color="#000000">
        <dc:Bounds x="480" y="200" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="456" y="243" width="84" height="27" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="215" y="117" />
        <di:waypoint x="270" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="370" y="117" />
        <di:waypoint x="430" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="480" y="117" />
        <di:waypoint x="540" y="117" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="500" y="99" width="20" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_4_di" bpmnElement="Flow_4" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="455" y="142" />
        <di:waypoint x="455" y="200" />
        <di:waypoint x="480" y="200" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="460" y="170" width="20" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_5_di" bpmnElement="Flow_5" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="640" y="117" />
        <di:waypoint x="700" y="117" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_6_di" bpmnElement="Flow_6" bioc:stroke="#000000" color:border-color="#000000">
        <di:waypoint x="800" y="117" />
        <di:waypoint x="860" y="117" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`,eP="bpmn-5",eS="Expense Reimbursement Workflow",eN="Automate employee expense claims with compliance checks and approval workflows.",eM={id:eP,category:h.qB.bpmn,data:{...h.vq,id:eP,title:eS,description:eN,data:{data:ek,language:"bpmn"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${eP}.svg`}},title:eS,description:eN},eC=`<?xml version="1.0" encoding="UTF-8"?>
<bpmn2:definitions xmlns:bpmn2="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="empty-definitions" targetNamespace="http://bpmn.io/schema/bpmn"><bpmn2:collaboration id="Collaboration_id-2e5a16c5-238c-47ab-866d-f295f761c3d9"><bpmn2:participant id="id-fb7cb09e-845e-48c8-8be2-eb55d4045520" name="Employee selection and project staffing" processRef="Process_id-fb7cb09e-845e-48c8-8be2-eb55d4045520" /><bpmn2:participant id="id-369bb9cf-d28a-4e54-9be1-d32dfa36c5ec" name="Specialist interviews" processRef="Process_id-369bb9cf-d28a-4e54-9be1-d32dfa36c5ec" /><bpmn2:participant id="id-d48c21e3-9430-4dd7-9583-6973335ff37f" name="Reject specialist" processRef="Process_id-d48c21e3-9430-4dd7-9583-6973335ff37f" /><bpmn2:messageFlow id="id-a150dc7a-2607-4f38-8dab-daae132eed65" name="" sourceRef="id-8644b3c7-b3dd-494c-abf4-4a64cfa2e175" targetRef="id-c2f1e73d-b055-467a-94aa-57c01ceda591" /></bpmn2:collaboration><bpmn2:process id="Process_id-fb7cb09e-845e-48c8-8be2-eb55d4045520" name="Employee selection and project staffing"><bpmn2:startEvent id="id-69d8b306-5479-4a0c-a445-45250693b7a0" name="Start"><bpmn2:outgoing>id-4a54500f-e485-4c86-8c29-cba517cfc8c2</bpmn2:outgoing></bpmn2:startEvent><bpmn2:userTask id="id-4d16e620-4f14-4ec5-b081-6dc81d6e3dfb" name="Open position"><bpmn2:incoming>id-4a54500f-e485-4c86-8c29-cba517cfc8c2</bpmn2:incoming><bpmn2:outgoing>id-cb7ce75f-85aa-4995-8176-96f24f090707</bpmn2:outgoing></bpmn2:userTask><bpmn2:parallelGateway id="id-21bca78f-3a82-46f9-9947-46a1c0a4a47c" name="Offer dispatch"><bpmn2:incoming>id-cb7ce75f-85aa-4995-8176-96f24f090707</bpmn2:incoming><bpmn2:outgoing>id-c68b950a-1b66-4660-a3cb-d773006b397b</bpmn2:outgoing><bpmn2:outgoing>id-7116b549-de91-49dd-a645-dc99ff78f65a</bpmn2:outgoing><bpmn2:outgoing>id-c0eed1b3-eee0-4448-aa9d-587456145c25</bpmn2:outgoing></bpmn2:parallelGateway><bpmn2:serviceTask id="id-a9ca0391-024c-4dca-acb5-d02bdda1f05f" name="Publish "><bpmn2:incoming>id-c68b950a-1b66-4660-a3cb-d773006b397b</bpmn2:incoming><bpmn2:outgoing>id-741bd80f-588c-4f61-96a2-7046986110dc</bpmn2:outgoing></bpmn2:serviceTask><bpmn2:serviceTask id="id-af37ee81-cb65-47a0-85b5-a0f3d865f084" name="Distribute on job boards"><bpmn2:incoming>id-7116b549-de91-49dd-a645-dc99ff78f65a</bpmn2:incoming><bpmn2:outgoing>id-07ff4e65-7f26-45f0-922c-f87c2755f471</bpmn2:outgoing></bpmn2:serviceTask><bpmn2:serviceTask id="id-f22603db-dfa4-41f7-b3da-ff67c9c09c4d" name="Advertise on social media"><bpmn2:incoming>id-c0eed1b3-eee0-4448-aa9d-587456145c25</bpmn2:incoming><bpmn2:outgoing>id-c4a3c3e9-c7f6-4ae4-a842-d9cd7f33fac7</bpmn2:outgoing></bpmn2:serviceTask><bpmn2:parallelGateway id="id-71ba616b-99b1-4f55-80c7-4e451bf53c11" name=""><bpmn2:incoming>id-07ff4e65-7f26-45f0-922c-f87c2755f471</bpmn2:incoming><bpmn2:incoming>id-c4a3c3e9-c7f6-4ae4-a842-d9cd7f33fac7</bpmn2:incoming><bpmn2:incoming>id-741bd80f-588c-4f61-96a2-7046986110dc</bpmn2:incoming><bpmn2:outgoing>id-6324d8c6-d69a-4a96-bcbf-431b8ed8b98c</bpmn2:outgoing></bpmn2:parallelGateway><bpmn2:userTask id="id-d6f84f70-5591-4e82-92a9-9711ed0c5a60" name="Retrieve applications"><bpmn2:incoming>id-f8a2a7d7-f49a-401e-8ce1-9da701330acd</bpmn2:incoming><bpmn2:incoming>id-6324d8c6-d69a-4a96-bcbf-431b8ed8b98c</bpmn2:incoming><bpmn2:incoming>id-5350cff1-f007-4cbf-8e00-2d6a9c432c90</bpmn2:incoming><bpmn2:outgoing>id-ff4e9914-f8e7-43df-b970-ccfcc82c0a93</bpmn2:outgoing></bpmn2:userTask><bpmn2:userTask id="id-37f29b9b-66e2-4370-bc04-44db6161b9d3" name="Pre-select specialists for interview"><bpmn2:incoming>id-ff4e9914-f8e7-43df-b970-ccfcc82c0a93</bpmn2:incoming><bpmn2:incoming>id-3b361775-e493-4e7b-8ea5-4249d30bcd59</bpmn2:incoming><bpmn2:outgoing>id-18a1f83f-54b1-4fc6-bf6d-974c3fe30f0f</bpmn2:outgoing></bpmn2:userTask><bpmn2:task id="id-379a29b2-d868-41a6-80b8-fca4cad50095" name="Interview pre-selected specialists"><bpmn2:incoming>id-18a1f83f-54b1-4fc6-bf6d-974c3fe30f0f</bpmn2:incoming><bpmn2:outgoing>id-ff2572a7-0357-4cee-806d-b149a3156fab</bpmn2:outgoing><bpmn2:multiInstanceLoopCharacteristics id="id-fa98c2d6-2eab-4ec2-8825-63704a961891" /></bpmn2:task><bpmn2:exclusiveGateway id="id-b1968396-1739-4d70-9396-172d6a744231" name="Specialists selected after interview process ?" default="id-5350cff1-f007-4cbf-8e00-2d6a9c432c90"><bpmn2:incoming>id-ff2572a7-0357-4cee-806d-b149a3156fab</bpmn2:incoming><bpmn2:outgoing>id-5350cff1-f007-4cbf-8e00-2d6a9c432c90</bpmn2:outgoing><bpmn2:outgoing>id-bfebe3d5-9cc6-4deb-a3bc-975b8843336e</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:userTask id="id-b856f1b2-65a4-4e8f-9972-d8ed37cd39ca" name="Select specialist for offer"><bpmn2:incoming>id-bfebe3d5-9cc6-4deb-a3bc-975b8843336e</bpmn2:incoming><bpmn2:incoming>id-4deab5a6-0bc6-4484-a664-2eb3bdd484e3</bpmn2:incoming><bpmn2:outgoing>id-db075595-80ce-47aa-a5d1-3018886aeb1f</bpmn2:outgoing></bpmn2:userTask><bpmn2:userTask id="id-0a0069d9-d0da-49aa-a171-5fede30a754a" name="Prepare offer"><bpmn2:incoming>id-db075595-80ce-47aa-a5d1-3018886aeb1f</bpmn2:incoming><bpmn2:outgoing>id-89f7a9e3-2e79-4ae9-b861-67e8b7da6c23</bpmn2:outgoing></bpmn2:userTask><bpmn2:serviceTask id="id-b625211a-d45f-48e0-b444-d825179ccdae" name="Send offer to specialist"><bpmn2:incoming>id-89f7a9e3-2e79-4ae9-b861-67e8b7da6c23</bpmn2:incoming><bpmn2:outgoing>id-597a6d67-d86f-4396-8b54-67e686aeb930</bpmn2:outgoing></bpmn2:serviceTask><bpmn2:userTask id="id-95d09649-5a7f-49a5-8220-f914051e4a52" name="Get specialist reply"><bpmn2:incoming>id-597a6d67-d86f-4396-8b54-67e686aeb930</bpmn2:incoming><bpmn2:outgoing>id-72e538b2-63f2-430c-b51a-8049c283cc79</bpmn2:outgoing></bpmn2:userTask><bpmn2:exclusiveGateway id="id-2ddad46a-befc-4ddf-9054-57c4d5940886" name="is offer validated" default="id-759f1e13-4f98-4820-9d06-7e1ad7d044d5"><bpmn2:incoming>id-72e538b2-63f2-430c-b51a-8049c283cc79</bpmn2:incoming><bpmn2:outgoing>id-759f1e13-4f98-4820-9d06-7e1ad7d044d5</bpmn2:outgoing><bpmn2:outgoing>id-a884acd9-facc-4491-834a-881ab35db5cc</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:exclusiveGateway id="id-b3475dab-facb-4077-9124-9fde8751d2b0" name="Other specialists selected?" default="id-3b361775-e493-4e7b-8ea5-4249d30bcd59"><bpmn2:incoming>id-759f1e13-4f98-4820-9d06-7e1ad7d044d5</bpmn2:incoming><bpmn2:outgoing>id-4deab5a6-0bc6-4484-a664-2eb3bdd484e3</bpmn2:outgoing><bpmn2:outgoing>id-3b361775-e493-4e7b-8ea5-4249d30bcd59</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:parallelGateway id="id-ed7995a4-30d6-4a8d-aa48-0edb0b5b64cc" name=""><bpmn2:incoming>id-a884acd9-facc-4491-834a-881ab35db5cc</bpmn2:incoming><bpmn2:outgoing>id-6394af08-7a67-4700-9632-ffe01f43f89a</bpmn2:outgoing><bpmn2:outgoing>id-c1cf237b-ad59-4407-b77e-5a9d5c9602ee</bpmn2:outgoing></bpmn2:parallelGateway><bpmn2:serviceTask id="id-39decd7e-5c1c-4440-bcc2-c42a3136374f" name="Congratulate new hre"><bpmn2:incoming>id-6394af08-7a67-4700-9632-ffe01f43f89a</bpmn2:incoming><bpmn2:outgoing>id-5ce71617-4a62-4c92-b0d9-651dc476f55d</bpmn2:outgoing></bpmn2:serviceTask><bpmn2:sendTask id="id-0d164b5e-7b1e-4f9c-896c-5e98af366e49" name="Informe other specialists"><bpmn2:incoming>id-c1cf237b-ad59-4407-b77e-5a9d5c9602ee</bpmn2:incoming><bpmn2:outgoing>id-8dd904c9-c1a2-4549-a442-0d307a0c0112</bpmn2:outgoing></bpmn2:sendTask><bpmn2:parallelGateway id="id-dbd5b071-0e7d-4360-af30-e5fd04580f2a" name=""><bpmn2:incoming>id-8dd904c9-c1a2-4549-a442-0d307a0c0112</bpmn2:incoming><bpmn2:incoming>id-5ce71617-4a62-4c92-b0d9-651dc476f55d</bpmn2:incoming><bpmn2:outgoing>id-85513a9c-b05c-49e4-83b1-75d11e7d6972</bpmn2:outgoing></bpmn2:parallelGateway><bpmn2:endEvent id="id-7248be03-6d61-4867-923f-fc22c3f6527e" name="End"><bpmn2:incoming>id-85513a9c-b05c-49e4-83b1-75d11e7d6972</bpmn2:incoming></bpmn2:endEvent><bpmn2:dataObjectReference id="id-9ae9abe0-329c-4e71-825d-9f994aa1dbaf" name="applications" /><bpmn2:sequenceFlow id="id-4a54500f-e485-4c86-8c29-cba517cfc8c2" name="" sourceRef="id-69d8b306-5479-4a0c-a445-45250693b7a0" targetRef="id-4d16e620-4f14-4ec5-b081-6dc81d6e3dfb" /><bpmn2:sequenceFlow id="id-cb7ce75f-85aa-4995-8176-96f24f090707" name="" sourceRef="id-4d16e620-4f14-4ec5-b081-6dc81d6e3dfb" targetRef="id-21bca78f-3a82-46f9-9947-46a1c0a4a47c" /><bpmn2:sequenceFlow id="id-c68b950a-1b66-4660-a3cb-d773006b397b" name="" sourceRef="id-21bca78f-3a82-46f9-9947-46a1c0a4a47c" targetRef="id-a9ca0391-024c-4dca-acb5-d02bdda1f05f" /><bpmn2:sequenceFlow id="id-7116b549-de91-49dd-a645-dc99ff78f65a" name="" sourceRef="id-21bca78f-3a82-46f9-9947-46a1c0a4a47c" targetRef="id-af37ee81-cb65-47a0-85b5-a0f3d865f084" /><bpmn2:sequenceFlow id="id-c0eed1b3-eee0-4448-aa9d-587456145c25" name="" sourceRef="id-21bca78f-3a82-46f9-9947-46a1c0a4a47c" targetRef="id-f22603db-dfa4-41f7-b3da-ff67c9c09c4d" /><bpmn2:sequenceFlow id="id-07ff4e65-7f26-45f0-922c-f87c2755f471" name="" sourceRef="id-af37ee81-cb65-47a0-85b5-a0f3d865f084" targetRef="id-71ba616b-99b1-4f55-80c7-4e451bf53c11" /><bpmn2:sequenceFlow id="id-c4a3c3e9-c7f6-4ae4-a842-d9cd7f33fac7" name="" sourceRef="id-f22603db-dfa4-41f7-b3da-ff67c9c09c4d" targetRef="id-71ba616b-99b1-4f55-80c7-4e451bf53c11" /><bpmn2:sequenceFlow id="id-741bd80f-588c-4f61-96a2-7046986110dc" name="" sourceRef="id-a9ca0391-024c-4dca-acb5-d02bdda1f05f" targetRef="id-71ba616b-99b1-4f55-80c7-4e451bf53c11" /><bpmn2:sequenceFlow id="id-f8a2a7d7-f49a-401e-8ce1-9da701330acd" sourceRef="id-9ae9abe0-329c-4e71-825d-9f994aa1dbaf" targetRef="id-d6f84f70-5591-4e82-92a9-9711ed0c5a60" /><bpmn2:sequenceFlow id="id-6324d8c6-d69a-4a96-bcbf-431b8ed8b98c" name="" sourceRef="id-71ba616b-99b1-4f55-80c7-4e451bf53c11" targetRef="id-d6f84f70-5591-4e82-92a9-9711ed0c5a60" /><bpmn2:sequenceFlow id="id-ff4e9914-f8e7-43df-b970-ccfcc82c0a93" name="" sourceRef="id-d6f84f70-5591-4e82-92a9-9711ed0c5a60" targetRef="id-37f29b9b-66e2-4370-bc04-44db6161b9d3" /><bpmn2:sequenceFlow id="id-18a1f83f-54b1-4fc6-bf6d-974c3fe30f0f" name="" sourceRef="id-37f29b9b-66e2-4370-bc04-44db6161b9d3" targetRef="id-379a29b2-d868-41a6-80b8-fca4cad50095" /><bpmn2:sequenceFlow id="id-ff2572a7-0357-4cee-806d-b149a3156fab" name="" sourceRef="id-379a29b2-d868-41a6-80b8-fca4cad50095" targetRef="id-b1968396-1739-4d70-9396-172d6a744231" /><bpmn2:sequenceFlow id="id-5350cff1-f007-4cbf-8e00-2d6a9c432c90" name="no" sourceRef="id-b1968396-1739-4d70-9396-172d6a744231" targetRef="id-d6f84f70-5591-4e82-92a9-9711ed0c5a60" /><bpmn2:sequenceFlow id="id-bfebe3d5-9cc6-4deb-a3bc-975b8843336e" name="yes" sourceRef="id-b1968396-1739-4d70-9396-172d6a744231" targetRef="id-b856f1b2-65a4-4e8f-9972-d8ed37cd39ca" /><bpmn2:sequenceFlow id="id-db075595-80ce-47aa-a5d1-3018886aeb1f" name="" sourceRef="id-b856f1b2-65a4-4e8f-9972-d8ed37cd39ca" targetRef="id-0a0069d9-d0da-49aa-a171-5fede30a754a" /><bpmn2:sequenceFlow id="id-89f7a9e3-2e79-4ae9-b861-67e8b7da6c23" name="" sourceRef="id-0a0069d9-d0da-49aa-a171-5fede30a754a" targetRef="id-b625211a-d45f-48e0-b444-d825179ccdae" /><bpmn2:sequenceFlow id="id-597a6d67-d86f-4396-8b54-67e686aeb930" name="" sourceRef="id-b625211a-d45f-48e0-b444-d825179ccdae" targetRef="id-95d09649-5a7f-49a5-8220-f914051e4a52" /><bpmn2:sequenceFlow id="id-72e538b2-63f2-430c-b51a-8049c283cc79" name="" sourceRef="id-95d09649-5a7f-49a5-8220-f914051e4a52" targetRef="id-2ddad46a-befc-4ddf-9054-57c4d5940886" /><bpmn2:sequenceFlow id="id-759f1e13-4f98-4820-9d06-7e1ad7d044d5" name="" sourceRef="id-2ddad46a-befc-4ddf-9054-57c4d5940886" targetRef="id-b3475dab-facb-4077-9124-9fde8751d2b0" /><bpmn2:sequenceFlow id="id-4deab5a6-0bc6-4484-a664-2eb3bdd484e3" name="yes" sourceRef="id-b3475dab-facb-4077-9124-9fde8751d2b0" targetRef="id-b856f1b2-65a4-4e8f-9972-d8ed37cd39ca" /><bpmn2:sequenceFlow id="id-3b361775-e493-4e7b-8ea5-4249d30bcd59" name="no" sourceRef="id-b3475dab-facb-4077-9124-9fde8751d2b0" targetRef="id-37f29b9b-66e2-4370-bc04-44db6161b9d3" /><bpmn2:sequenceFlow id="id-a884acd9-facc-4491-834a-881ab35db5cc" name="yes" sourceRef="id-2ddad46a-befc-4ddf-9054-57c4d5940886" targetRef="id-ed7995a4-30d6-4a8d-aa48-0edb0b5b64cc" /><bpmn2:sequenceFlow id="id-6394af08-7a67-4700-9632-ffe01f43f89a" name="" sourceRef="id-ed7995a4-30d6-4a8d-aa48-0edb0b5b64cc" targetRef="id-39decd7e-5c1c-4440-bcc2-c42a3136374f" /><bpmn2:sequenceFlow id="id-c1cf237b-ad59-4407-b77e-5a9d5c9602ee" name="" sourceRef="id-ed7995a4-30d6-4a8d-aa48-0edb0b5b64cc" targetRef="id-0d164b5e-7b1e-4f9c-896c-5e98af366e49" /><bpmn2:sequenceFlow id="id-8dd904c9-c1a2-4549-a442-0d307a0c0112" name="" sourceRef="id-0d164b5e-7b1e-4f9c-896c-5e98af366e49" targetRef="id-dbd5b071-0e7d-4360-af30-e5fd04580f2a" /><bpmn2:sequenceFlow id="id-5ce71617-4a62-4c92-b0d9-651dc476f55d" name="" sourceRef="id-39decd7e-5c1c-4440-bcc2-c42a3136374f" targetRef="id-dbd5b071-0e7d-4360-af30-e5fd04580f2a" /><bpmn2:sequenceFlow id="id-85513a9c-b05c-49e4-83b1-75d11e7d6972" name="" sourceRef="id-dbd5b071-0e7d-4360-af30-e5fd04580f2a" targetRef="id-7248be03-6d61-4867-923f-fc22c3f6527e" /></bpmn2:process><bpmn2:process id="Process_id-369bb9cf-d28a-4e54-9be1-d32dfa36c5ec" name="Specialist interviews"><bpmn2:laneSet id="id-369bb9cf-d28a-4e54-9be1-d32dfa36c5ec_laneset"><bpmn2:lane id="id-c232accf-5d4b-45ff-a91b-0ad113d08837" name="Manager"><bpmn2:flowNodeRef>id-864433e7-17e8-4669-a044-79b7cf6b5e4d</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-f6b299b1-ded6-4848-9e8f-348dc8824c8e</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-1ad1bf4a-0dba-4a1d-919a-bfcf409d91f5</bpmn2:flowNodeRef></bpmn2:lane><bpmn2:lane id="id-1e710dc7-9d43-4985-904d-741d2b63fa2e" name="HR"><bpmn2:flowNodeRef>id-e4e68370-43bb-457a-a54f-ddb17e5f0b1d</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-697c2d3c-a514-4a53-bbcd-53081b47e4b4</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-8deb1743-3e44-4f62-919e-fff0a92733a4</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-8644b3c7-b3dd-494c-abf4-4a64cfa2e175</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-a227bc8f-414e-4f1f-8bfd-5ae014bcf70b</bpmn2:flowNodeRef></bpmn2:lane></bpmn2:laneSet><bpmn2:startEvent id="id-e4e68370-43bb-457a-a54f-ddb17e5f0b1d" name="Start"><bpmn2:outgoing>id-aadaaf7c-9876-4fd6-9923-26bb8698851f</bpmn2:outgoing></bpmn2:startEvent><bpmn2:userTask id="id-697c2d3c-a514-4a53-bbcd-53081b47e4b4" name="Perform HR interview"><bpmn2:incoming>id-aadaaf7c-9876-4fd6-9923-26bb8698851f</bpmn2:incoming><bpmn2:outgoing>id-81e75ade-5d49-4f77-92fa-0c731fcd5782</bpmn2:outgoing></bpmn2:userTask><bpmn2:exclusiveGateway id="id-8deb1743-3e44-4f62-919e-fff0a92733a4" name="HR interview passed" default="id-ea7c7ac1-051d-47de-bf29-6ce154b1d8e9"><bpmn2:incoming>id-81e75ade-5d49-4f77-92fa-0c731fcd5782</bpmn2:incoming><bpmn2:outgoing>id-8018c93e-7b38-4e65-a825-ff2987fa09f7</bpmn2:outgoing><bpmn2:outgoing>id-ea7c7ac1-051d-47de-bf29-6ce154b1d8e9</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:userTask id="id-864433e7-17e8-4669-a044-79b7cf6b5e4d" name="Perform Manager interview"><bpmn2:incoming>id-8018c93e-7b38-4e65-a825-ff2987fa09f7</bpmn2:incoming><bpmn2:outgoing>id-d0826582-bf9a-4590-b42d-75302171bb74</bpmn2:outgoing></bpmn2:userTask><bpmn2:exclusiveGateway id="id-f6b299b1-ded6-4848-9e8f-348dc8824c8e" name="Manager interview passed?" default="id-2200f1cb-5bae-41a5-b9d9-c77a6f3cb1a5"><bpmn2:incoming>id-d0826582-bf9a-4590-b42d-75302171bb74</bpmn2:incoming><bpmn2:outgoing>id-551667ad-63c7-48ff-82f3-a34eab6e8602</bpmn2:outgoing><bpmn2:outgoing>id-2200f1cb-5bae-41a5-b9d9-c77a6f3cb1a5</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:endEvent id="id-1ad1bf4a-0dba-4a1d-919a-bfcf409d91f5" name="End passed"><bpmn2:incoming>id-551667ad-63c7-48ff-82f3-a34eab6e8602</bpmn2:incoming></bpmn2:endEvent><bpmn2:sendTask id="id-8644b3c7-b3dd-494c-abf4-4a64cfa2e175" name="Inform rejection"><bpmn2:incoming>id-ea7c7ac1-051d-47de-bf29-6ce154b1d8e9</bpmn2:incoming><bpmn2:incoming>id-2200f1cb-5bae-41a5-b9d9-c77a6f3cb1a5</bpmn2:incoming><bpmn2:outgoing>id-5216275a-8aad-4560-8c02-1ea63ce5ba09</bpmn2:outgoing></bpmn2:sendTask><bpmn2:endEvent id="id-a227bc8f-414e-4f1f-8bfd-5ae014bcf70b" name=""><bpmn2:incoming>id-5216275a-8aad-4560-8c02-1ea63ce5ba09</bpmn2:incoming></bpmn2:endEvent><bpmn2:sequenceFlow id="id-aadaaf7c-9876-4fd6-9923-26bb8698851f" name="" sourceRef="id-e4e68370-43bb-457a-a54f-ddb17e5f0b1d" targetRef="id-697c2d3c-a514-4a53-bbcd-53081b47e4b4" /><bpmn2:sequenceFlow id="id-81e75ade-5d49-4f77-92fa-0c731fcd5782" name="" sourceRef="id-697c2d3c-a514-4a53-bbcd-53081b47e4b4" targetRef="id-8deb1743-3e44-4f62-919e-fff0a92733a4" /><bpmn2:sequenceFlow id="id-8018c93e-7b38-4e65-a825-ff2987fa09f7" name="" sourceRef="id-8deb1743-3e44-4f62-919e-fff0a92733a4" targetRef="id-864433e7-17e8-4669-a044-79b7cf6b5e4d" /><bpmn2:sequenceFlow id="id-d0826582-bf9a-4590-b42d-75302171bb74" name="" sourceRef="id-864433e7-17e8-4669-a044-79b7cf6b5e4d" targetRef="id-f6b299b1-ded6-4848-9e8f-348dc8824c8e" /><bpmn2:sequenceFlow id="id-551667ad-63c7-48ff-82f3-a34eab6e8602" name="yes" sourceRef="id-f6b299b1-ded6-4848-9e8f-348dc8824c8e" targetRef="id-1ad1bf4a-0dba-4a1d-919a-bfcf409d91f5" /><bpmn2:sequenceFlow id="id-ea7c7ac1-051d-47de-bf29-6ce154b1d8e9" name="" sourceRef="id-8deb1743-3e44-4f62-919e-fff0a92733a4" targetRef="id-8644b3c7-b3dd-494c-abf4-4a64cfa2e175" /><bpmn2:sequenceFlow id="id-2200f1cb-5bae-41a5-b9d9-c77a6f3cb1a5" name="no" sourceRef="id-f6b299b1-ded6-4848-9e8f-348dc8824c8e" targetRef="id-8644b3c7-b3dd-494c-abf4-4a64cfa2e175" /><bpmn2:sequenceFlow id="id-5216275a-8aad-4560-8c02-1ea63ce5ba09" name="" sourceRef="id-8644b3c7-b3dd-494c-abf4-4a64cfa2e175" targetRef="id-a227bc8f-414e-4f1f-8bfd-5ae014bcf70b" /></bpmn2:process><bpmn2:process id="Process_id-d48c21e3-9430-4dd7-9583-6973335ff37f" name="Reject specialist"><bpmn2:startEvent id="id-c2f1e73d-b055-467a-94aa-57c01ceda591" name="Start rejection"><bpmn2:outgoing>id-907f834e-c1c1-4afe-abfb-764d11aacefe</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-25a55978-c9f7-4822-b242-345cb07f5aa6" /></bpmn2:startEvent><bpmn2:serviceTask id="id-72cd77ca-8cfb-4e2c-9c12-89acc414e60a" name="Send rejection message"><bpmn2:incoming>id-907f834e-c1c1-4afe-abfb-764d11aacefe</bpmn2:incoming><bpmn2:outgoing>id-97040a5e-bf35-4245-ac59-5f6397e4fd10</bpmn2:outgoing></bpmn2:serviceTask><bpmn2:endEvent id="id-3541f4d0-09f6-42de-ae27-59613581ec6e" name="End"><bpmn2:incoming>id-97040a5e-bf35-4245-ac59-5f6397e4fd10</bpmn2:incoming></bpmn2:endEvent><bpmn2:sequenceFlow id="id-907f834e-c1c1-4afe-abfb-764d11aacefe" name="" sourceRef="id-c2f1e73d-b055-467a-94aa-57c01ceda591" targetRef="id-72cd77ca-8cfb-4e2c-9c12-89acc414e60a" /><bpmn2:sequenceFlow id="id-97040a5e-bf35-4245-ac59-5f6397e4fd10" name="" sourceRef="id-72cd77ca-8cfb-4e2c-9c12-89acc414e60a" targetRef="id-3541f4d0-09f6-42de-ae27-59613581ec6e" /></bpmn2:process><bpmndi:BPMNDiagram id="id-2e5a16c5-238c-47ab-866d-f295f761c3d9di"><bpmndi:BPMNPlane id="id-2e5a16c5-238c-47ab-866d-f295f761c3d9_plane" bpmnElement="Collaboration_id-2e5a16c5-238c-47ab-866d-f295f761c3d9"><bpmndi:BPMNShape id="id-fb7cb09e-845e-48c8-8be2-eb55d4045520_shape" bpmnElement="id-fb7cb09e-845e-48c8-8be2-eb55d4045520" isHorizontal="true"><dc:Bounds x="20" y="0" width="1260" height="870" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-369bb9cf-d28a-4e54-9be1-d32dfa36c5ec_shape" bpmnElement="id-369bb9cf-d28a-4e54-9be1-d32dfa36c5ec" isHorizontal="true"><dc:Bounds x="20" y="890" width="833" height="331" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-d48c21e3-9430-4dd7-9583-6973335ff37f_shape" bpmnElement="id-d48c21e3-9430-4dd7-9583-6973335ff37f" isHorizontal="true"><dc:Bounds x="880" y="890" width="400" height="165.5" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-69d8b306-5479-4a0c-a445-45250693b7a0_shape" bpmnElement="id-69d8b306-5479-4a0c-a445-45250693b7a0"><dc:Bounds x="79.5" y="139.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="47.5" y="173.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-4d16e620-4f14-4ec5-b081-6dc81d6e3dfb_shape" bpmnElement="id-4d16e620-4f14-4ec5-b081-6dc81d6e3dfb"><dc:Bounds x="165" y="120" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-21bca78f-3a82-46f9-9947-46a1c0a4a47c_shape" bpmnElement="id-21bca78f-3a82-46f9-9947-46a1c0a4a47c"><dc:Bounds x="315" y="135" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="290" y="183" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-a9ca0391-024c-4dca-acb5-d02bdda1f05f_shape" bpmnElement="id-a9ca0391-024c-4dca-acb5-d02bdda1f05f"><dc:Bounds x="445" y="30" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-af37ee81-cb65-47a0-85b5-a0f3d865f084_shape" bpmnElement="id-af37ee81-cb65-47a0-85b5-a0f3d865f084"><dc:Bounds x="445" y="120" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-f22603db-dfa4-41f7-b3da-ff67c9c09c4d_shape" bpmnElement="id-f22603db-dfa4-41f7-b3da-ff67c9c09c4d"><dc:Bounds x="445" y="210" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-71ba616b-99b1-4f55-80c7-4e451bf53c11_shape" bpmnElement="id-71ba616b-99b1-4f55-80c7-4e451bf53c11"><dc:Bounds x="625" y="135" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="600" y="183" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-d6f84f70-5591-4e82-92a9-9711ed0c5a60_shape" bpmnElement="id-d6f84f70-5591-4e82-92a9-9711ed0c5a60"><dc:Bounds x="705" y="120" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-37f29b9b-66e2-4370-bc04-44db6161b9d3_shape" bpmnElement="id-37f29b9b-66e2-4370-bc04-44db6161b9d3"><dc:Bounds x="200" y="400" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-379a29b2-d868-41a6-80b8-fca4cad50095_shape" bpmnElement="id-379a29b2-d868-41a6-80b8-fca4cad50095"><dc:Bounds x="340" y="410" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b1968396-1739-4d70-9396-172d6a744231_shape" bpmnElement="id-b1968396-1739-4d70-9396-172d6a744231"><dc:Bounds x="485" y="425" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="460" y="473" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b856f1b2-65a4-4e8f-9972-d8ed37cd39ca_shape" bpmnElement="id-b856f1b2-65a4-4e8f-9972-d8ed37cd39ca"><dc:Bounds x="590" y="410" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-0a0069d9-d0da-49aa-a171-5fede30a754a_shape" bpmnElement="id-0a0069d9-d0da-49aa-a171-5fede30a754a"><dc:Bounds x="920" y="410" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b625211a-d45f-48e0-b444-d825179ccdae_shape" bpmnElement="id-b625211a-d45f-48e0-b444-d825179ccdae"><dc:Bounds x="920" y="520" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-95d09649-5a7f-49a5-8220-f914051e4a52_shape" bpmnElement="id-95d09649-5a7f-49a5-8220-f914051e4a52"><dc:Bounds x="705" y="520" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-2ddad46a-befc-4ddf-9054-57c4d5940886_shape" bpmnElement="id-2ddad46a-befc-4ddf-9054-57c4d5940886"><dc:Bounds x="505" y="705" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="480" y="753" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b3475dab-facb-4077-9124-9fde8751d2b0_shape" bpmnElement="id-b3475dab-facb-4077-9124-9fde8751d2b0"><dc:Bounds x="305" y="565" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="280" y="613" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-ed7995a4-30d6-4a8d-aa48-0edb0b5b64cc_shape" bpmnElement="id-ed7995a4-30d6-4a8d-aa48-0edb0b5b64cc"><dc:Bounds x="605" y="695" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="580" y="743" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-39decd7e-5c1c-4440-bcc2-c42a3136374f_shape" bpmnElement="id-39decd7e-5c1c-4440-bcc2-c42a3136374f"><dc:Bounds x="920" y="630" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-0d164b5e-7b1e-4f9c-896c-5e98af366e49_shape" bpmnElement="id-0d164b5e-7b1e-4f9c-896c-5e98af366e49"><dc:Bounds x="920" y="770" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-dbd5b071-0e7d-4360-af30-e5fd04580f2a_shape" bpmnElement="id-dbd5b071-0e7d-4360-af30-e5fd04580f2a"><dc:Bounds x="1125" y="715" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="1100" y="763" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-7248be03-6d61-4867-923f-fc22c3f6527e_shape" bpmnElement="id-7248be03-6d61-4867-923f-fc22c3f6527e"><dc:Bounds x="1132" y="812" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1100" y="846" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-9ae9abe0-329c-4e71-825d-9f994aa1dbaf_shape" bpmnElement="id-9ae9abe0-329c-4e71-825d-9f994aa1dbaf"><dc:Bounds x="805" y="45" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="780" y="93" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-c232accf-5d4b-45ff-a91b-0ad113d08837_shape" bpmnElement="id-c232accf-5d4b-45ff-a91b-0ad113d08837"><dc:Bounds x="50" y="890" width="803" height="155.39906103286384" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-1e710dc7-9d43-4985-904d-741d2b63fa2e_shape" bpmnElement="id-1e710dc7-9d43-4985-904d-741d2b63fa2e"><dc:Bounds x="50" y="1045.3990610328638" width="803" height="175.60093896713616" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-e4e68370-43bb-457a-a54f-ddb17e5f0b1d_shape" bpmnElement="id-e4e68370-43bb-457a-a54f-ddb17e5f0b1d"><dc:Bounds x="99.5" y="1109.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="67.5" y="1143.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-697c2d3c-a514-4a53-bbcd-53081b47e4b4_shape" bpmnElement="id-697c2d3c-a514-4a53-bbcd-53081b47e4b4"><dc:Bounds x="215" y="1087" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-8deb1743-3e44-4f62-919e-fff0a92733a4_shape" bpmnElement="id-8deb1743-3e44-4f62-919e-fff0a92733a4"><dc:Bounds x="355" y="1102" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="330" y="1150" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-864433e7-17e8-4669-a044-79b7cf6b5e4d_shape" bpmnElement="id-864433e7-17e8-4669-a044-79b7cf6b5e4d"><dc:Bounds x="330" y="905" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-f6b299b1-ded6-4848-9e8f-348dc8824c8e_shape" bpmnElement="id-f6b299b1-ded6-4848-9e8f-348dc8824c8e"><dc:Bounds x="485" y="920" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="460" y="968" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-1ad1bf4a-0dba-4a1d-919a-bfcf409d91f5_shape" bpmnElement="id-1ad1bf4a-0dba-4a1d-919a-bfcf409d91f5"><dc:Bounds x="619.5" y="919.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="587.5" y="953.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-8644b3c7-b3dd-494c-abf4-4a64cfa2e175_shape" bpmnElement="id-8644b3c7-b3dd-494c-abf4-4a64cfa2e175"><dc:Bounds x="545" y="1090" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-a227bc8f-414e-4f1f-8bfd-5ae014bcf70b_shape" bpmnElement="id-a227bc8f-414e-4f1f-8bfd-5ae014bcf70b"><dc:Bounds x="732" y="1159.6009389671362" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="700" y="1193.6009389671362" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-c2f1e73d-b055-467a-94aa-57c01ceda591_shape" bpmnElement="id-c2f1e73d-b055-467a-94aa-57c01ceda591"><dc:Bounds x="959.5" y="959.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="927.5" y="993.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-72cd77ca-8cfb-4e2c-9c12-89acc414e60a_shape" bpmnElement="id-72cd77ca-8cfb-4e2c-9c12-89acc414e60a"><dc:Bounds x="1065" y="940" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-3541f4d0-09f6-42de-ae27-59613581ec6e_shape" bpmnElement="id-3541f4d0-09f6-42de-ae27-59613581ec6e"><dc:Bounds x="1219.5" y="959.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1187.5" y="993.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNEdge id="id-a150dc7a-2607-4f38-8dab-daae132eed65_shape" bpmnElement="id-a150dc7a-2607-4f38-8dab-daae132eed65"><di:waypoint x="645" y="1130" /><di:waypoint x="980" y="1130" /><di:waypoint x="980" y="995.5" /><bpmndi:BPMNLabel><dc:Bounds x="762.5" y="1118" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-4a54500f-e485-4c86-8c29-cba517cfc8c2_shape" bpmnElement="id-4a54500f-e485-4c86-8c29-cba517cfc8c2"><di:waypoint x="115.5" y="157.5" /><di:waypoint x="165" y="157.5" /><bpmndi:BPMNLabel><dc:Bounds x="90.25" y="145.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-cb7ce75f-85aa-4995-8176-96f24f090707_shape" bpmnElement="id-cb7ce75f-85aa-4995-8176-96f24f090707"><di:waypoint x="265" y="160" /><di:waypoint x="315" y="160" /><bpmndi:BPMNLabel><dc:Bounds x="240" y="148" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c68b950a-1b66-4660-a3cb-d773006b397b_shape" bpmnElement="id-c68b950a-1b66-4660-a3cb-d773006b397b"><di:waypoint x="340" y="135" /><di:waypoint x="340" y="70" /><di:waypoint x="445" y="70" /><bpmndi:BPMNLabel><dc:Bounds x="342.5" y="58" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-7116b549-de91-49dd-a645-dc99ff78f65a_shape" bpmnElement="id-7116b549-de91-49dd-a645-dc99ff78f65a"><di:waypoint x="365" y="160" /><di:waypoint x="445" y="160" /><bpmndi:BPMNLabel><dc:Bounds x="355" y="148" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c0eed1b3-eee0-4448-aa9d-587456145c25_shape" bpmnElement="id-c0eed1b3-eee0-4448-aa9d-587456145c25"><di:waypoint x="340" y="185" /><di:waypoint x="340" y="250" /><di:waypoint x="445" y="250" /><bpmndi:BPMNLabel><dc:Bounds x="342.5" y="238" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-07ff4e65-7f26-45f0-922c-f87c2755f471_shape" bpmnElement="id-07ff4e65-7f26-45f0-922c-f87c2755f471"><di:waypoint x="545" y="160" /><di:waypoint x="625" y="160" /><bpmndi:BPMNLabel><dc:Bounds x="535" y="148" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c4a3c3e9-c7f6-4ae4-a842-d9cd7f33fac7_shape" bpmnElement="id-c4a3c3e9-c7f6-4ae4-a842-d9cd7f33fac7"><di:waypoint x="545" y="250" /><di:waypoint x="650" y="250" /><di:waypoint x="650" y="185" /><bpmndi:BPMNLabel><dc:Bounds x="547.5" y="238" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-741bd80f-588c-4f61-96a2-7046986110dc_shape" bpmnElement="id-741bd80f-588c-4f61-96a2-7046986110dc"><di:waypoint x="545" y="70" /><di:waypoint x="650" y="70" /><di:waypoint x="650" y="135" /><bpmndi:BPMNLabel><dc:Bounds x="547.5" y="58" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-f8a2a7d7-f49a-401e-8ce1-9da701330acd_shape" bpmnElement="id-f8a2a7d7-f49a-401e-8ce1-9da701330acd"><di:waypoint x="805" y="70" /><di:waypoint x="755" y="70" /><di:waypoint x="755" y="120" /><bpmndi:BPMNLabel><dc:Bounds x="730" y="42" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-6324d8c6-d69a-4a96-bcbf-431b8ed8b98c_shape" bpmnElement="id-6324d8c6-d69a-4a96-bcbf-431b8ed8b98c"><di:waypoint x="675" y="160" /><di:waypoint x="705" y="160" /><bpmndi:BPMNLabel><dc:Bounds x="640" y="148" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-ff4e9914-f8e7-43df-b970-ccfcc82c0a93_shape" bpmnElement="id-ff4e9914-f8e7-43df-b970-ccfcc82c0a93"><di:waypoint x="739" y="200" /><di:waypoint x="739" y="320" /><di:waypoint x="250" y="320" /><di:waypoint x="250" y="400" /><bpmndi:BPMNLabel><dc:Bounds x="444.5" y="292" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-18a1f83f-54b1-4fc6-bf6d-974c3fe30f0f_shape" bpmnElement="id-18a1f83f-54b1-4fc6-bf6d-974c3fe30f0f"><di:waypoint x="300" y="440" /><di:waypoint x="340" y="440" /><bpmndi:BPMNLabel><dc:Bounds x="270" y="428" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-ff2572a7-0357-4cee-806d-b149a3156fab_shape" bpmnElement="id-ff2572a7-0357-4cee-806d-b149a3156fab"><di:waypoint x="440" y="450" /><di:waypoint x="485" y="450" /><bpmndi:BPMNLabel><dc:Bounds x="412.5" y="438" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-5350cff1-f007-4cbf-8e00-2d6a9c432c90_shape" bpmnElement="id-5350cff1-f007-4cbf-8e00-2d6a9c432c90"><di:waypoint x="510" y="425" /><di:waypoint x="510" y="350" /><di:waypoint x="771" y="350" /><di:waypoint x="771" y="200" /></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-bfebe3d5-9cc6-4deb-a3bc-975b8843336e_shape" bpmnElement="id-bfebe3d5-9cc6-4deb-a3bc-975b8843336e"><di:waypoint x="535" y="450" /><di:waypoint x="590" y="450" /></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-db075595-80ce-47aa-a5d1-3018886aeb1f_shape" bpmnElement="id-db075595-80ce-47aa-a5d1-3018886aeb1f"><di:waypoint x="690" y="450" /><di:waypoint x="920" y="450" /><bpmndi:BPMNLabel><dc:Bounds x="755" y="438" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-89f7a9e3-2e79-4ae9-b861-67e8b7da6c23_shape" bpmnElement="id-89f7a9e3-2e79-4ae9-b861-67e8b7da6c23"><di:waypoint x="970" y="490" /><di:waypoint x="970" y="520" /><bpmndi:BPMNLabel><dc:Bounds x="920" y="477" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-597a6d67-d86f-4396-8b54-67e686aeb930_shape" bpmnElement="id-597a6d67-d86f-4396-8b54-67e686aeb930"><di:waypoint x="920" y="560" /><di:waypoint x="805" y="560" /><bpmndi:BPMNLabel><dc:Bounds x="812.5" y="532" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-72e538b2-63f2-430c-b51a-8049c283cc79_shape" bpmnElement="id-72e538b2-63f2-430c-b51a-8049c283cc79"><di:waypoint x="705" y="560" /><di:waypoint x="530" y="560" /><di:waypoint x="530" y="705" /><bpmndi:BPMNLabel><dc:Bounds x="567.5" y="532" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-759f1e13-4f98-4820-9d06-7e1ad7d044d5_shape" bpmnElement="id-759f1e13-4f98-4820-9d06-7e1ad7d044d5"><di:waypoint x="505" y="730" /><di:waypoint x="330" y="730" /><di:waypoint x="330" y="615" /><bpmndi:BPMNLabel><dc:Bounds x="367.5" y="702" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-4deab5a6-0bc6-4484-a664-2eb3bdd484e3_shape" bpmnElement="id-4deab5a6-0bc6-4484-a664-2eb3bdd484e3"><di:waypoint x="330" y="565" /><di:waypoint x="330" y="530" /><di:waypoint x="640" y="530" /><di:waypoint x="640" y="490" /></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-3b361775-e493-4e7b-8ea5-4249d30bcd59_shape" bpmnElement="id-3b361775-e493-4e7b-8ea5-4249d30bcd59"><di:waypoint x="305" y="590" /><di:waypoint x="250" y="590" /><di:waypoint x="250" y="480" /></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-a884acd9-facc-4491-834a-881ab35db5cc_shape" bpmnElement="id-a884acd9-facc-4491-834a-881ab35db5cc"><di:waypoint x="555" y="730" /><di:waypoint x="605" y="730" /></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-6394af08-7a67-4700-9632-ffe01f43f89a_shape" bpmnElement="id-6394af08-7a67-4700-9632-ffe01f43f89a"><di:waypoint x="630" y="695" /><di:waypoint x="630" y="660" /><di:waypoint x="920" y="660" /><bpmndi:BPMNLabel><dc:Bounds x="725" y="648" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c1cf237b-ad59-4407-b77e-5a9d5c9602ee_shape" bpmnElement="id-c1cf237b-ad59-4407-b77e-5a9d5c9602ee"><di:waypoint x="630" y="745" /><di:waypoint x="630" y="810" /><di:waypoint x="920" y="810" /><bpmndi:BPMNLabel><dc:Bounds x="725" y="798" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-8dd904c9-c1a2-4549-a442-0d307a0c0112_shape" bpmnElement="id-8dd904c9-c1a2-4549-a442-0d307a0c0112"><di:waypoint x="940" y="770" /><di:waypoint x="940" y="740" /><di:waypoint x="1125" y="740" /><bpmndi:BPMNLabel><dc:Bounds x="982.5" y="728" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-5ce71617-4a62-4c92-b0d9-651dc476f55d_shape" bpmnElement="id-5ce71617-4a62-4c92-b0d9-651dc476f55d"><di:waypoint x="970" y="710" /><di:waypoint x="970" y="740" /><di:waypoint x="1125" y="740" /><bpmndi:BPMNLabel><dc:Bounds x="997.5" y="728" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-85513a9c-b05c-49e4-83b1-75d11e7d6972_shape" bpmnElement="id-85513a9c-b05c-49e4-83b1-75d11e7d6972"><di:waypoint x="1150" y="765" /><di:waypoint x="1150" y="812" /><bpmndi:BPMNLabel><dc:Bounds x="1100" y="760.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-aadaaf7c-9876-4fd6-9923-26bb8698851f_shape" bpmnElement="id-aadaaf7c-9876-4fd6-9923-26bb8698851f"><di:waypoint x="135.5" y="1127.5" /><di:waypoint x="215" y="1127.5" /><bpmndi:BPMNLabel><dc:Bounds x="125.25" y="1115.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-81e75ade-5d49-4f77-92fa-0c731fcd5782_shape" bpmnElement="id-81e75ade-5d49-4f77-92fa-0c731fcd5782"><di:waypoint x="315" y="1127" /><di:waypoint x="355" y="1127" /><bpmndi:BPMNLabel><dc:Bounds x="285" y="1115" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-8018c93e-7b38-4e65-a825-ff2987fa09f7_shape" bpmnElement="id-8018c93e-7b38-4e65-a825-ff2987fa09f7"><di:waypoint x="380" y="1102" /><di:waypoint x="380" y="985" /><bpmndi:BPMNLabel><dc:Bounds x="330" y="1031.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-d0826582-bf9a-4590-b42d-75302171bb74_shape" bpmnElement="id-d0826582-bf9a-4590-b42d-75302171bb74"><di:waypoint x="430" y="945" /><di:waypoint x="485" y="945" /><bpmndi:BPMNLabel><dc:Bounds x="407.5" y="933" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-551667ad-63c7-48ff-82f3-a34eab6e8602_shape" bpmnElement="id-551667ad-63c7-48ff-82f3-a34eab6e8602"><di:waypoint x="535" y="945" /><di:waypoint x="619.5" y="945" /></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-ea7c7ac1-051d-47de-bf29-6ce154b1d8e9_shape" bpmnElement="id-ea7c7ac1-051d-47de-bf29-6ce154b1d8e9"><di:waypoint x="405" y="1127" /><di:waypoint x="545" y="1127" /><bpmndi:BPMNLabel><dc:Bounds x="425" y="1115" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-2200f1cb-5bae-41a5-b9d9-c77a6f3cb1a5_shape" bpmnElement="id-2200f1cb-5bae-41a5-b9d9-c77a6f3cb1a5"><di:waypoint x="510" y="970" /><di:waypoint x="510" y="1130" /><di:waypoint x="545" y="1130" /></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-5216275a-8aad-4560-8c02-1ea63ce5ba09_shape" bpmnElement="id-5216275a-8aad-4560-8c02-1ea63ce5ba09"><di:waypoint x="595" y="1170" /><di:waypoint x="595" y="1177.6009389671362" /><di:waypoint x="732" y="1177.6009389671362" /><bpmndi:BPMNLabel><dc:Bounds x="613.5" y="1165.6009389671362" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-907f834e-c1c1-4afe-abfb-764d11aacefe_shape" bpmnElement="id-907f834e-c1c1-4afe-abfb-764d11aacefe"><di:waypoint x="995.5" y="977.5" /><di:waypoint x="1065" y="977.5" /><bpmndi:BPMNLabel><dc:Bounds x="980.25" y="965.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-97040a5e-bf35-4245-ac59-5f6397e4fd10_shape" bpmnElement="id-97040a5e-bf35-4245-ac59-5f6397e4fd10"><di:waypoint x="1165" y="980" /><di:waypoint x="1219.5" y="980" /><bpmndi:BPMNLabel><dc:Bounds x="1142.25" y="968" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge></bpmndi:BPMNPlane></bpmndi:BPMNDiagram></bpmn2:definitions>`,eR="bpmn-6",eE="Project Staffing",eL="Employee selection and project staffing with interviews, offers, and rejections across pools.",e_={id:eR,category:h.qB.bpmn,data:{...h.vq,id:eR,title:eE,description:eL,data:{data:eC,language:"bpmn"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${eR}.svg`}},title:eE,description:eL},eD=`<?xml version="1.0" encoding="UTF-8"?>
<bpmn2:definitions xmlns:bpmn2="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="empty-definitions" targetNamespace="http://bpmn.io/schema/bpmn"><bpmn2:collaboration id="Collaboration_id-12a40ec6-9fc5-4b12-aaa1-d8f8bc718b41"><bpmn2:participant id="id-54d8a5a1-c344-492c-bf9f-b29ad9662303" name="Customer" processRef="Process_id-54d8a5a1-c344-492c-bf9f-b29ad9662303" /><bpmn2:participant id="id-ba446fe3-fc5a-468a-879f-636efa8ae458" name="Car Wash Machine" processRef="Process_id-ba446fe3-fc5a-468a-879f-636efa8ae458"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation></bpmn2:participant><bpmn2:messageFlow id="id-4d638cc4-851d-4b91-b5af-9e6957efa908" name="" sourceRef="id-f8d9d1e1-c93c-4092-bebb-038274d493b7" targetRef="id-394d3246-4552-4999-b0f4-2c11960a843e" /><bpmn2:messageFlow id="id-9ab5afb1-3d22-4a19-8630-b1231247348d" name="" sourceRef="id-5953c915-9df3-4c62-b85e-5ac1aa52a21b" targetRef="id-c14199c8-b786-4fa5-b985-bbb856303824" /><bpmn2:messageFlow id="id-cfeb8788-b62b-4cf5-8592-1fce0893264f" name="" sourceRef="id-de9b2fec-0186-4892-aefa-b6a905e4db1e" targetRef="id-394d3246-4552-4999-b0f4-2c11960a843e" /></bpmn2:collaboration><bpmn2:process id="Process_id-54d8a5a1-c344-492c-bf9f-b29ad9662303" name="Customer"><bpmn2:task id="id-c14199c8-b786-4fa5-b985-bbb856303824" name="Drives away"><bpmn2:outgoing>id-c25381f4-76c6-4098-885a-8fc28c7c6d05</bpmn2:outgoing></bpmn2:task><bpmn2:endEvent id="id-d4d348ba-02b9-4f83-8106-257e0e1a5500" name=""><bpmn2:incoming>id-c25381f4-76c6-4098-885a-8fc28c7c6d05</bpmn2:incoming></bpmn2:endEvent><bpmn2:task id="id-3921bc36-892b-410f-a1c6-2a043833d753" name="Pulls car up to pet grooming"><bpmn2:incoming>id-1258cd0e-8bc5-4c52-85b8-567500708524</bpmn2:incoming><bpmn2:outgoing>id-25164739-c8de-4780-8bca-9a02c2340979</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-91a31efc-38eb-4075-ba95-8eecebe90a48" name="Chooses wash "><bpmn2:incoming>id-25164739-c8de-4780-8bca-9a02c2340979</bpmn2:incoming><bpmn2:outgoing>id-c9a4b533-5a8b-4a30-b9c4-bf300bd9f6e4</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-f8d9d1e1-c93c-4092-bebb-038274d493b7" name="Pay 8"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation><bpmn2:incoming>id-205183a7-69dd-425b-af32-cbfcd0b7c740</bpmn2:incoming></bpmn2:task><bpmn2:exclusiveGateway id="id-6bd3013b-8646-4137-ade7-499b31893131" name="Which wash program?"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation><bpmn2:incoming>id-c9a4b533-5a8b-4a30-b9c4-bf300bd9f6e4</bpmn2:incoming><bpmn2:outgoing>id-88ed032f-2ad4-4688-987e-77b41bb11ede</bpmn2:outgoing><bpmn2:outgoing>id-205183a7-69dd-425b-af32-cbfcd0b7c740</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:task id="id-de9b2fec-0186-4892-aefa-b6a905e4db1e" name="Pays 15"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation><bpmn2:incoming>id-88ed032f-2ad4-4688-987e-77b41bb11ede</bpmn2:incoming></bpmn2:task><bpmn2:startEvent id="id-add7903c-fc54-40ce-9fa5-d7f5894d584c" name=""><bpmn2:outgoing>id-1258cd0e-8bc5-4c52-85b8-567500708524</bpmn2:outgoing></bpmn2:startEvent><bpmn2:sequenceFlow id="id-c25381f4-76c6-4098-885a-8fc28c7c6d05" name="" sourceRef="id-c14199c8-b786-4fa5-b985-bbb856303824" targetRef="id-d4d348ba-02b9-4f83-8106-257e0e1a5500" /><bpmn2:sequenceFlow id="id-88ed032f-2ad4-4688-987e-77b41bb11ede" name="Polish Plus" sourceRef="id-6bd3013b-8646-4137-ade7-499b31893131" targetRef="id-de9b2fec-0186-4892-aefa-b6a905e4db1e" /><bpmn2:sequenceFlow id="id-1258cd0e-8bc5-4c52-85b8-567500708524" name="" sourceRef="id-add7903c-fc54-40ce-9fa5-d7f5894d584c" targetRef="id-3921bc36-892b-410f-a1c6-2a043833d753" /><bpmn2:sequenceFlow id="id-205183a7-69dd-425b-af32-cbfcd0b7c740" name="ECO" sourceRef="id-6bd3013b-8646-4137-ade7-499b31893131" targetRef="id-f8d9d1e1-c93c-4092-bebb-038274d493b7" /><bpmn2:sequenceFlow id="id-25164739-c8de-4780-8bca-9a02c2340979" name="" sourceRef="id-3921bc36-892b-410f-a1c6-2a043833d753" targetRef="id-91a31efc-38eb-4075-ba95-8eecebe90a48" /><bpmn2:sequenceFlow id="id-c9a4b533-5a8b-4a30-b9c4-bf300bd9f6e4" name="" sourceRef="id-91a31efc-38eb-4075-ba95-8eecebe90a48" targetRef="id-6bd3013b-8646-4137-ade7-499b31893131" /></bpmn2:process><bpmn2:process id="Process_id-ba446fe3-fc5a-468a-879f-636efa8ae458" name="Car Wash Machine"><bpmn2:task id="id-6d5ef94f-fbf3-4a8a-b2ae-d456469c1895" name="Double Polish"><bpmn2:incoming>id-de245238-6e8a-4d57-b623-72f986474d09</bpmn2:incoming><bpmn2:outgoing>id-8a6a0d49-851e-465d-9659-f592a8a5c9be</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-5953c915-9df3-4c62-b85e-5ac1aa52a21b" name="Dry"><bpmn2:incoming>id-79bb7477-c416-4163-9f93-7888a2dba8eb</bpmn2:incoming><bpmn2:incoming>id-9b9aa774-0225-4a45-b8a5-0a4060c75cc2</bpmn2:incoming></bpmn2:task><bpmn2:task id="id-740aff66-728c-497b-81e8-cfcdf074d3de" name="Wheel Luster Wheel Clean"><bpmn2:incoming>id-ad7f7a53-cfc9-433e-834b-265393ef2cc3</bpmn2:incoming><bpmn2:outgoing>id-9b9aa774-0225-4a45-b8a5-0a4060c75cc2</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-394d3246-4552-4999-b0f4-2c11960a843e" name="Soft Cloth Wash"><bpmn2:outgoing>id-661afac8-579e-4dc0-9b7a-5f5dd50b96eb</bpmn2:outgoing></bpmn2:task><bpmn2:exclusiveGateway id="id-eb413d52-5649-47d4-9c0a-1fe4b0fdbf98" name="Which wash program?"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation><bpmn2:incoming>id-661afac8-579e-4dc0-9b7a-5f5dd50b96eb</bpmn2:incoming><bpmn2:outgoing>id-7297e7a8-c9b6-4154-93e0-02fec7ce9b85</bpmn2:outgoing><bpmn2:outgoing>id-de245238-6e8a-4d57-b623-72f986474d09</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:task id="id-e5d2c95a-7d1d-450a-bc94-7fadc95d356c" name="Wheel Clean"><bpmn2:incoming>id-7297e7a8-c9b6-4154-93e0-02fec7ce9b85</bpmn2:incoming><bpmn2:outgoing>id-79bb7477-c416-4163-9f93-7888a2dba8eb</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-b069b6b0-8929-4de3-bb09-b5719c98c5a7" name="Clear Coat Protection"><bpmn2:incoming>id-8a6a0d49-851e-465d-9659-f592a8a5c9be</bpmn2:incoming><bpmn2:outgoing>id-ad7f7a53-cfc9-433e-834b-265393ef2cc3</bpmn2:outgoing></bpmn2:task><bpmn2:sequenceFlow id="id-8a6a0d49-851e-465d-9659-f592a8a5c9be" name="" sourceRef="id-6d5ef94f-fbf3-4a8a-b2ae-d456469c1895" targetRef="id-b069b6b0-8929-4de3-bb09-b5719c98c5a7" /><bpmn2:sequenceFlow id="id-79bb7477-c416-4163-9f93-7888a2dba8eb" name="" sourceRef="id-e5d2c95a-7d1d-450a-bc94-7fadc95d356c" targetRef="id-5953c915-9df3-4c62-b85e-5ac1aa52a21b" /><bpmn2:sequenceFlow id="id-ad7f7a53-cfc9-433e-834b-265393ef2cc3" name="" sourceRef="id-b069b6b0-8929-4de3-bb09-b5719c98c5a7" targetRef="id-740aff66-728c-497b-81e8-cfcdf074d3de" /><bpmn2:sequenceFlow id="id-7297e7a8-c9b6-4154-93e0-02fec7ce9b85" name="ECO" sourceRef="id-eb413d52-5649-47d4-9c0a-1fe4b0fdbf98" targetRef="id-e5d2c95a-7d1d-450a-bc94-7fadc95d356c" /><bpmn2:sequenceFlow id="id-de245238-6e8a-4d57-b623-72f986474d09" name="Polish Plus" sourceRef="id-eb413d52-5649-47d4-9c0a-1fe4b0fdbf98" targetRef="id-6d5ef94f-fbf3-4a8a-b2ae-d456469c1895" /><bpmn2:sequenceFlow id="id-9b9aa774-0225-4a45-b8a5-0a4060c75cc2" name="" sourceRef="id-740aff66-728c-497b-81e8-cfcdf074d3de" targetRef="id-5953c915-9df3-4c62-b85e-5ac1aa52a21b" /><bpmn2:sequenceFlow id="id-661afac8-579e-4dc0-9b7a-5f5dd50b96eb" name="" sourceRef="id-394d3246-4552-4999-b0f4-2c11960a843e" targetRef="id-eb413d52-5649-47d4-9c0a-1fe4b0fdbf98" /></bpmn2:process><bpmndi:BPMNDiagram id="id-12a40ec6-9fc5-4b12-aaa1-d8f8bc718b41di"><bpmndi:BPMNPlane id="id-12a40ec6-9fc5-4b12-aaa1-d8f8bc718b41_plane" bpmnElement="Collaboration_id-12a40ec6-9fc5-4b12-aaa1-d8f8bc718b41"><bpmndi:BPMNShape id="id-54d8a5a1-c344-492c-bf9f-b29ad9662303_shape" bpmnElement="id-54d8a5a1-c344-492c-bf9f-b29ad9662303" isHorizontal="true"><dc:Bounds x="20" y="0" width="910" height="250" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-ba446fe3-fc5a-468a-879f-636efa8ae458_shape" bpmnElement="id-ba446fe3-fc5a-468a-879f-636efa8ae458" isHorizontal="true"><dc:Bounds x="20" y="280" width="910" height="250" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-c14199c8-b786-4fa5-b985-bbb856303824_shape" bpmnElement="id-c14199c8-b786-4fa5-b985-bbb856303824"><dc:Bounds x="780" y="85" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-6d5ef94f-fbf3-4a8a-b2ae-d456469c1895_shape" bpmnElement="id-6d5ef94f-fbf3-4a8a-b2ae-d456469c1895"><dc:Bounds x="470" y="429" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-d4d348ba-02b9-4f83-8106-257e0e1a5500_shape" bpmnElement="id-d4d348ba-02b9-4f83-8106-257e0e1a5500"><dc:Bounds x="872" y="22" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="840" y="56" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-5953c915-9df3-4c62-b85e-5ac1aa52a21b_shape" bpmnElement="id-5953c915-9df3-4c62-b85e-5ac1aa52a21b"><dc:Bounds x="780" y="310" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-740aff66-728c-497b-81e8-cfcdf074d3de_shape" bpmnElement="id-740aff66-728c-497b-81e8-cfcdf074d3de"><dc:Bounds x="780" y="429" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-3921bc36-892b-410f-a1c6-2a043833d753_shape" bpmnElement="id-3921bc36-892b-410f-a1c6-2a043833d753"><dc:Bounds x="120" y="35" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-91a31efc-38eb-4075-ba95-8eecebe90a48_shape" bpmnElement="id-91a31efc-38eb-4075-ba95-8eecebe90a48"><dc:Bounds x="250" y="30" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-f8d9d1e1-c93c-4092-bebb-038274d493b7_shape" bpmnElement="id-f8d9d1e1-c93c-4092-bebb-038274d493b7"><dc:Bounds x="481" y="20" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-394d3246-4552-4999-b0f4-2c11960a843e_shape" bpmnElement="id-394d3246-4552-4999-b0f4-2c11960a843e"><dc:Bounds x="351" y="310" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-eb413d52-5649-47d4-9c0a-1fe4b0fdbf98_shape" bpmnElement="id-eb413d52-5649-47d4-9c0a-1fe4b0fdbf98"><dc:Bounds x="495" y="325" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="470" y="290" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-6bd3013b-8646-4137-ade7-499b31893131_shape" bpmnElement="id-6bd3013b-8646-4137-ade7-499b31893131"><dc:Bounds x="385" y="50" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="360" y="10" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-de9b2fec-0186-4892-aefa-b6a905e4db1e_shape" bpmnElement="id-de9b2fec-0186-4892-aefa-b6a905e4db1e"><dc:Bounds x="360" y="140" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-add7903c-fc54-40ce-9fa5-d7f5894d584c_shape" bpmnElement="id-add7903c-fc54-40ce-9fa5-d7f5894d584c"><dc:Bounds x="72" y="137" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="40" y="171" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-e5d2c95a-7d1d-450a-bc94-7fadc95d356c_shape" bpmnElement="id-e5d2c95a-7d1d-450a-bc94-7fadc95d356c"><dc:Bounds x="630" y="310" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b069b6b0-8929-4de3-bb09-b5719c98c5a7_shape" bpmnElement="id-b069b6b0-8929-4de3-bb09-b5719c98c5a7"><dc:Bounds x="630" y="429" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNEdge id="id-4d638cc4-851d-4b91-b5af-9e6957efa908_shape" bpmnElement="id-4d638cc4-851d-4b91-b5af-9e6957efa908"><di:waypoint x="531" y="100" /><di:waypoint x="531" y="290" /><di:waypoint x="470" y="290" /><di:waypoint x="470" y="330" /><di:waypoint x="451" y="330" /><bpmndi:BPMNLabel><dc:Bounds x="481" y="167" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-8a6a0d49-851e-465d-9659-f592a8a5c9be_shape" bpmnElement="id-8a6a0d49-851e-465d-9659-f592a8a5c9be"><di:waypoint x="570" y="469" /><di:waypoint x="630" y="469" /><bpmndi:BPMNLabel><dc:Bounds x="550" y="457" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-79bb7477-c416-4163-9f93-7888a2dba8eb_shape" bpmnElement="id-79bb7477-c416-4163-9f93-7888a2dba8eb"><di:waypoint x="730" y="350" /><di:waypoint x="780" y="350" /><bpmndi:BPMNLabel><dc:Bounds x="705" y="338" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-ad7f7a53-cfc9-433e-834b-265393ef2cc3_shape" bpmnElement="id-ad7f7a53-cfc9-433e-834b-265393ef2cc3"><di:waypoint x="730" y="469" /><di:waypoint x="780" y="469" /><bpmndi:BPMNLabel><dc:Bounds x="705" y="457" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c25381f4-76c6-4098-885a-8fc28c7c6d05_shape" bpmnElement="id-c25381f4-76c6-4098-885a-8fc28c7c6d05"><di:waypoint x="830" y="85" /><di:waypoint x="830" y="40" /><di:waypoint x="872" y="40" /><bpmndi:BPMNLabel><dc:Bounds x="780" y="50.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-9ab5afb1-3d22-4a19-8630-b1231247348d_shape" bpmnElement="id-9ab5afb1-3d22-4a19-8630-b1231247348d"><di:waypoint x="830" y="310" /><di:waypoint x="830" y="165" /><bpmndi:BPMNLabel><dc:Bounds x="780" y="225.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-88ed032f-2ad4-4688-987e-77b41bb11ede_shape" bpmnElement="id-88ed032f-2ad4-4688-987e-77b41bb11ede"><di:waypoint x="410" y="100" /><di:waypoint x="410" y="140" /><bpmndi:BPMNLabel><dc:Bounds x="330" y="90" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-1258cd0e-8bc5-4c52-85b8-567500708524_shape" bpmnElement="id-1258cd0e-8bc5-4c52-85b8-567500708524"><di:waypoint x="108" y="155" /><di:waypoint x="170" y="155" /><di:waypoint x="170" y="115" /><bpmndi:BPMNLabel><dc:Bounds x="89" y="143" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-7297e7a8-c9b6-4154-93e0-02fec7ce9b85_shape" bpmnElement="id-7297e7a8-c9b6-4154-93e0-02fec7ce9b85"><di:waypoint x="545" y="350" /><di:waypoint x="630" y="350" /><bpmndi:BPMNLabel><dc:Bounds x="540" y="350" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-205183a7-69dd-425b-af32-cbfcd0b7c740_shape" bpmnElement="id-205183a7-69dd-425b-af32-cbfcd0b7c740"><di:waypoint x="435" y="75" /><di:waypoint x="481" y="75" /><bpmndi:BPMNLabel><dc:Bounds x="410" y="70" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-de245238-6e8a-4d57-b623-72f986474d09_shape" bpmnElement="id-de245238-6e8a-4d57-b623-72f986474d09"><di:waypoint x="520" y="375" /><di:waypoint x="520" y="429" /><bpmndi:BPMNLabel><dc:Bounds x="500" y="370" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-25164739-c8de-4780-8bca-9a02c2340979_shape" bpmnElement="id-25164739-c8de-4780-8bca-9a02c2340979"><di:waypoint x="220" y="75" /><di:waypoint x="250" y="75" /><bpmndi:BPMNLabel><dc:Bounds x="185" y="63" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-9b9aa774-0225-4a45-b8a5-0a4060c75cc2_shape" bpmnElement="id-9b9aa774-0225-4a45-b8a5-0a4060c75cc2"><di:waypoint x="830" y="429" /><di:waypoint x="830" y="390" /><bpmndi:BPMNLabel><dc:Bounds x="780" y="397.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-661afac8-579e-4dc0-9b7a-5f5dd50b96eb_shape" bpmnElement="id-661afac8-579e-4dc0-9b7a-5f5dd50b96eb"><di:waypoint x="451" y="350" /><di:waypoint x="495" y="350" /><bpmndi:BPMNLabel><dc:Bounds x="423" y="338" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-cfeb8788-b62b-4cf5-8592-1fce0893264f_shape" bpmnElement="id-cfeb8788-b62b-4cf5-8592-1fce0893264f"><di:waypoint x="410" y="220" /><di:waypoint x="410" y="310" /><bpmndi:BPMNLabel><dc:Bounds x="360" y="237" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c9a4b533-5a8b-4a30-b9c4-bf300bd9f6e4_shape" bpmnElement="id-c9a4b533-5a8b-4a30-b9c4-bf300bd9f6e4"><di:waypoint x="350" y="70" /><di:waypoint x="385" y="70" /><bpmndi:BPMNLabel><dc:Bounds x="317.5" y="58" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge></bpmndi:BPMNPlane></bpmndi:BPMNDiagram></bpmn2:definitions>`,eF="bpmn-7",ez="Pet Grooming Salon",eq="Customer and wash-machine collaboration with program choice and payment.",eI={id:eF,category:h.qB.bpmn,data:{...h.vq,id:eF,title:ez,description:eq,data:{data:eD,language:"bpmn"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${eF}.svg`}},title:ez,description:eq},eA=`<?xml version="1.0" encoding="UTF-8"?>
<bpmn2:definitions xmlns:bpmn2="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="empty-definitions" targetNamespace="http://bpmn.io/schema/bpmn"><bpmn2:collaboration id="Collaboration_id-039353ff-e371-42c5-9ada-3e2984f41557"><bpmn2:participant id="id-6b414d17-b5b4-41a0-a9ea-a96c679f3972" name="Guest food consumption" processRef="Process_id-6b414d17-b5b4-41a0-a9ea-a96c679f3972"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation></bpmn2:participant><bpmn2:participant id="id-d08faf44-e0ea-4342-909b-833af68fbc58" name="Employee order processing" processRef="Process_id-d08faf44-e0ea-4342-909b-833af68fbc58"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation></bpmn2:participant><bpmn2:participant id="id-59784928-c98c-4c8d-8303-5d410e7c9aef" name="Chef meal preparation" processRef="Process_id-59784928-c98c-4c8d-8303-5d410e7c9aef"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation></bpmn2:participant><bpmn2:messageFlow id="id-7cae2e50-cdf7-46f1-8864-cd5d016a1450" sourceRef="id-78fa0441-37de-46cb-b011-50196db349ef" targetRef="id-b6322b94-c9d8-457f-8cb8-335b7fcab8ac" /><bpmn2:messageFlow id="id-75dfaba3-6ed0-4ef2-8675-27c88e71cc42" sourceRef="id-6873e511-4928-4089-8bd2-b88b099693f8" targetRef="id-718971fc-5c11-4a2e-8172-4634513b599e" /><bpmn2:messageFlow id="id-6926c699-3745-4b55-8690-44deeaf5f120" sourceRef="id-718971fc-5c11-4a2e-8172-4634513b599e" targetRef="id-6873e511-4928-4089-8bd2-b88b099693f8" /><bpmn2:messageFlow id="id-92a80d31-760d-4e9f-8691-13259578ae4a" sourceRef="id-2d915c15-4a6d-4a97-b25e-d5b13c7d9470" targetRef="id-6a725c06-8437-4c22-b670-24ec6dea1272" /><bpmn2:messageFlow id="id-d149b701-890e-4de7-9ee8-4a573c74160a" sourceRef="id-b4182704-022a-4761-a1ee-1435a8fc7cf3" targetRef="id-51ed9935-91dd-497d-b825-fa0d2660c099" /><bpmn2:messageFlow id="id-fa6ffb98-e5ed-4d28-830a-0676f1956026" sourceRef="id-2715bd4e-4239-4f70-afe7-f072716d6e2d" targetRef="id-edea0391-4c39-42e9-bcb7-5f2507d257b8" /><bpmn2:messageFlow id="id-bf99e14a-c118-4a8e-8987-7525fe0c3220" sourceRef="id-ae4e3d9e-2004-4592-b8b8-3f32b0c55ed4" targetRef="id-2715bd4e-4239-4f70-afe7-f072716d6e2d" /><bpmn2:messageFlow id="id-f25aee61-0b10-44d2-b536-09608bc80baa" sourceRef="id-e37b4ef6-003c-4662-b1d2-b3fe6282ae05" targetRef="id-9ad63176-7c7c-4220-923a-dbcca3999ef6" /><bpmn2:messageFlow id="id-8457aafc-e6cf-4ebd-9a0c-4ff7a648b6ee" sourceRef="id-1b7f6105-de84-4743-b61b-369e15b0f81b" targetRef="id-cda2aa95-2fb9-4d34-9b2e-05e35a9b869a" /><bpmn2:messageFlow id="id-68a6139f-524e-4321-aec8-586e657ace5e" sourceRef="id-06e95f20-f539-4ede-9803-88e5ae01e25e" targetRef="id-6b414d17-b5b4-41a0-a9ea-a96c679f3972" /></bpmn2:collaboration><bpmn2:process id="Process_id-6b414d17-b5b4-41a0-a9ea-a96c679f3972" name="Guest food consumption"><bpmn2:startEvent id="id-3a525c58-f13c-4e1b-bdbd-0b04084a4eec" name="Hunger noticed"><bpmn2:outgoing>id-67d7737c-58a3-4558-96f9-335bc6dee1e2</bpmn2:outgoing><bpmn2:conditionalEventDefinition id="id-9e1d7d74-f39a-44f9-90d5-9f892ad80788" /></bpmn2:startEvent><bpmn2:task id="id-da388a97-9fbf-4177-a6da-7422eaafa126" name="Enter cafe"><bpmn2:incoming>id-67d7737c-58a3-4558-96f9-335bc6dee1e2</bpmn2:incoming><bpmn2:outgoing>id-c8e8f687-7dac-4188-a9bd-52cf396442a1</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-28831900-e8e2-4ccd-ba3d-9ac2e5401a52" name="Choose dish"><bpmn2:incoming>id-c8e8f687-7dac-4188-a9bd-52cf396442a1</bpmn2:incoming><bpmn2:outgoing>id-61adc544-7568-4e83-8a71-4c87459cd35d</bpmn2:outgoing></bpmn2:task><bpmn2:intermediateCatchEvent id="id-4dad88ad-587d-4670-9e81-92b820b9bd02" name="wait for turn"><bpmn2:incoming>id-61adc544-7568-4e83-8a71-4c87459cd35d</bpmn2:incoming><bpmn2:outgoing>id-8cbe055b-0ebc-4401-ac98-10307f175b2e</bpmn2:outgoing><bpmn2:conditionalEventDefinition id="id-dee5bcf5-2812-4eac-b7ed-8180dc075a4c" /></bpmn2:intermediateCatchEvent><bpmn2:task id="id-78fa0441-37de-46cb-b011-50196db349ef" name="Place order"><bpmn2:incoming>id-8cbe055b-0ebc-4401-ac98-10307f175b2e</bpmn2:incoming><bpmn2:outgoing>id-6fc992bf-7339-460c-b901-e7ae4997aa1a</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-718971fc-5c11-4a2e-8172-4634513b599e" name="Pay money"><bpmn2:incoming>id-6fc992bf-7339-460c-b901-e7ae4997aa1a</bpmn2:incoming><bpmn2:outgoing>id-70b1f6ac-12f5-402b-8372-70af6bc339f0</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-6a725c06-8437-4c22-b670-24ec6dea1272" name="Take buzzer"><bpmn2:incoming>id-70b1f6ac-12f5-402b-8372-70af6bc339f0</bpmn2:incoming><bpmn2:outgoing>id-f369d3e9-9b90-4072-8b22-832e4485f47e</bpmn2:outgoing></bpmn2:task><bpmn2:intermediateCatchEvent id="id-51ed9935-91dd-497d-b825-fa0d2660c099" name="Meal ready"><bpmn2:incoming>id-f369d3e9-9b90-4072-8b22-832e4485f47e</bpmn2:incoming><bpmn2:outgoing>id-e198c564-82b2-4800-8063-8e8410395190</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-8d332477-2aa2-4363-a641-1977dd795d95" /></bpmn2:intermediateCatchEvent><bpmn2:task id="id-2715bd4e-4239-4f70-afe7-f072716d6e2d" name="Get meal"><bpmn2:incoming>id-e198c564-82b2-4800-8063-8e8410395190</bpmn2:incoming><bpmn2:outgoing>id-acada9ff-a49a-4d87-b0c9-43a382d88177</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-1e26a7ea-4031-47bd-9a20-7afdbfb3197e" name="Eat meal"><bpmn2:incoming>id-acada9ff-a49a-4d87-b0c9-43a382d88177</bpmn2:incoming><bpmn2:outgoing>id-02ef73ee-260d-44e4-9a7d-394b8b408c07</bpmn2:outgoing></bpmn2:task><bpmn2:endEvent id="id-72d0752a-138d-46af-96b5-2473882c7010" name="Not hungry anymore"><bpmn2:incoming>id-02ef73ee-260d-44e4-9a7d-394b8b408c07</bpmn2:incoming></bpmn2:endEvent><bpmn2:sequenceFlow id="id-67d7737c-58a3-4558-96f9-335bc6dee1e2" sourceRef="id-3a525c58-f13c-4e1b-bdbd-0b04084a4eec" targetRef="id-da388a97-9fbf-4177-a6da-7422eaafa126" /><bpmn2:sequenceFlow id="id-c8e8f687-7dac-4188-a9bd-52cf396442a1" sourceRef="id-da388a97-9fbf-4177-a6da-7422eaafa126" targetRef="id-28831900-e8e2-4ccd-ba3d-9ac2e5401a52" /><bpmn2:sequenceFlow id="id-61adc544-7568-4e83-8a71-4c87459cd35d" sourceRef="id-28831900-e8e2-4ccd-ba3d-9ac2e5401a52" targetRef="id-4dad88ad-587d-4670-9e81-92b820b9bd02" /><bpmn2:sequenceFlow id="id-8cbe055b-0ebc-4401-ac98-10307f175b2e" sourceRef="id-4dad88ad-587d-4670-9e81-92b820b9bd02" targetRef="id-78fa0441-37de-46cb-b011-50196db349ef" /><bpmn2:sequenceFlow id="id-6fc992bf-7339-460c-b901-e7ae4997aa1a" sourceRef="id-78fa0441-37de-46cb-b011-50196db349ef" targetRef="id-718971fc-5c11-4a2e-8172-4634513b599e" /><bpmn2:sequenceFlow id="id-70b1f6ac-12f5-402b-8372-70af6bc339f0" sourceRef="id-718971fc-5c11-4a2e-8172-4634513b599e" targetRef="id-6a725c06-8437-4c22-b670-24ec6dea1272" /><bpmn2:sequenceFlow id="id-f369d3e9-9b90-4072-8b22-832e4485f47e" sourceRef="id-6a725c06-8437-4c22-b670-24ec6dea1272" targetRef="id-51ed9935-91dd-497d-b825-fa0d2660c099" /><bpmn2:sequenceFlow id="id-e198c564-82b2-4800-8063-8e8410395190" sourceRef="id-51ed9935-91dd-497d-b825-fa0d2660c099" targetRef="id-2715bd4e-4239-4f70-afe7-f072716d6e2d" /><bpmn2:sequenceFlow id="id-acada9ff-a49a-4d87-b0c9-43a382d88177" sourceRef="id-2715bd4e-4239-4f70-afe7-f072716d6e2d" targetRef="id-1e26a7ea-4031-47bd-9a20-7afdbfb3197e" /><bpmn2:sequenceFlow id="id-02ef73ee-260d-44e4-9a7d-394b8b408c07" sourceRef="id-1e26a7ea-4031-47bd-9a20-7afdbfb3197e" targetRef="id-72d0752a-138d-46af-96b5-2473882c7010" /></bpmn2:process><bpmn2:process id="Process_id-d08faf44-e0ea-4342-909b-833af68fbc58" name="Employee order processing"><bpmn2:startEvent id="id-b6322b94-c9d8-457f-8cb8-335b7fcab8ac" name="Order received"><bpmn2:outgoing>id-0ef18caa-bd33-478c-b8a3-74a79811e945</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-182e6601-45f3-42b1-bf53-fb3a83d76a7d" /></bpmn2:startEvent><bpmn2:task id="id-6a5e8d03-ba5e-4fda-af8d-31c6abb5a78c" name="Enter order"><bpmn2:incoming>id-0ef18caa-bd33-478c-b8a3-74a79811e945</bpmn2:incoming><bpmn2:outgoing>id-914cbab3-e283-4b73-9652-e8c2c8bd9cbe</bpmn2:outgoing><bpmn2:outgoing>id-64fd6e54-8762-46c5-827d-ebe341244ddf</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-6873e511-4928-4089-8bd2-b88b099693f8" name="Collect money"><bpmn2:incoming>id-914cbab3-e283-4b73-9652-e8c2c8bd9cbe</bpmn2:incoming><bpmn2:outgoing>id-1556853e-428c-460b-9ace-647e2854db3f</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-0375941a-0e67-4d2e-a3c3-2e9eb9c71184" name="Set up buzzer"><bpmn2:incoming>id-1556853e-428c-460b-9ace-647e2854db3f</bpmn2:incoming><bpmn2:outgoing>id-d31cb384-52ff-4306-b144-34e546c9804d</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-2d915c15-4a6d-4a97-b25e-d5b13c7d9470" name="Hand over buzzer"><bpmn2:incoming>id-d31cb384-52ff-4306-b144-34e546c9804d</bpmn2:incoming><bpmn2:outgoing>id-d71264cd-e2e5-43e9-8988-8d3bee5d651d</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-e37b4ef6-003c-4662-b1d2-b3fe6282ae05" name="Inform chef"><bpmn2:incoming>id-d71264cd-e2e5-43e9-8988-8d3bee5d651d</bpmn2:incoming><bpmn2:outgoing>id-66d7255f-7305-4e34-bd71-16ddb1923635</bpmn2:outgoing></bpmn2:task><bpmn2:intermediateCatchEvent id="id-cda2aa95-2fb9-4d34-9b2e-05e35a9b869a" name="Meal ready"><bpmn2:incoming>id-66d7255f-7305-4e34-bd71-16ddb1923635</bpmn2:incoming><bpmn2:outgoing>id-a2d5e38b-a142-4412-9986-7fe1c34f14f8</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-8033f28e-3b80-4fe6-b4f5-81e0198b97f2" /></bpmn2:intermediateCatchEvent><bpmn2:task id="id-b4182704-022a-4761-a1ee-1435a8fc7cf3" name="Set off buzzer"><bpmn2:incoming>id-a2d5e38b-a142-4412-9986-7fe1c34f14f8</bpmn2:incoming><bpmn2:outgoing>id-2a4a3ece-8950-47bb-8c30-384e75a9d80d</bpmn2:outgoing></bpmn2:task><bpmn2:eventBasedGateway id="id-1715dc82-a53c-4467-8c25-2364db724508"><bpmn2:incoming>id-2a4a3ece-8950-47bb-8c30-384e75a9d80d</bpmn2:incoming><bpmn2:incoming>id-1db233a9-381d-4f89-9fb5-d0a0e819f241</bpmn2:incoming><bpmn2:outgoing>id-745cff29-a3e8-41a9-8ea9-eb49386eaa3a</bpmn2:outgoing><bpmn2:outgoing>id-82d9a940-6393-47a1-b315-cdd12d2a2e2a</bpmn2:outgoing></bpmn2:eventBasedGateway><bpmn2:intermediateCatchEvent id="id-edea0391-4c39-42e9-bcb7-5f2507d257b8" name="Guest &#10;appears"><bpmn2:incoming>id-745cff29-a3e8-41a9-8ea9-eb49386eaa3a</bpmn2:incoming><bpmn2:outgoing>id-96d1feae-1d4c-4f5e-befa-08eb4eed4f7f</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-243e0c2e-1ab4-4dd8-92a1-91eaa12284ec" /></bpmn2:intermediateCatchEvent><bpmn2:task id="id-ae4e3d9e-2004-4592-b8b8-3f32b0c55ed4" name="Hand over meal"><bpmn2:incoming>id-96d1feae-1d4c-4f5e-befa-08eb4eed4f7f</bpmn2:incoming><bpmn2:outgoing>id-67e9300f-18aa-4ba9-96ea-1365975583cd</bpmn2:outgoing></bpmn2:task><bpmn2:endEvent id="id-28f0891b-a407-4fc4-8193-7b6cf1ea181d" name="Order processed"><bpmn2:incoming>id-67e9300f-18aa-4ba9-96ea-1365975583cd</bpmn2:incoming></bpmn2:endEvent><bpmn2:intermediateCatchEvent id="id-8226db75-c227-44c8-95da-21981b264b54" name="5 minutes"><bpmn2:incoming>id-82d9a940-6393-47a1-b315-cdd12d2a2e2a</bpmn2:incoming><bpmn2:outgoing>id-569e353f-73e3-4c05-a313-a1978913c4b4</bpmn2:outgoing><bpmn2:timerEventDefinition id="id-49f0b90a-6338-4a69-81dd-a6219aea38a2" /></bpmn2:intermediateCatchEvent><bpmn2:task id="id-06e95f20-f539-4ede-9803-88e5ae01e25e" name="Call guest"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation><bpmn2:incoming>id-569e353f-73e3-4c05-a313-a1978913c4b4</bpmn2:incoming><bpmn2:outgoing>id-1db233a9-381d-4f89-9fb5-d0a0e819f241</bpmn2:outgoing></bpmn2:task><bpmn2:textAnnotation id="id-04528e67-891e-4385-98e8-57573e9a6c2f"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation><bpmn2:text>POS system</bpmn2:text></bpmn2:textAnnotation><bpmn2:sequenceFlow id="id-0ef18caa-bd33-478c-b8a3-74a79811e945" sourceRef="id-b6322b94-c9d8-457f-8cb8-335b7fcab8ac" targetRef="id-6a5e8d03-ba5e-4fda-af8d-31c6abb5a78c" /><bpmn2:sequenceFlow id="id-914cbab3-e283-4b73-9652-e8c2c8bd9cbe" sourceRef="id-6a5e8d03-ba5e-4fda-af8d-31c6abb5a78c" targetRef="id-6873e511-4928-4089-8bd2-b88b099693f8" /><bpmn2:sequenceFlow id="id-1556853e-428c-460b-9ace-647e2854db3f" sourceRef="id-6873e511-4928-4089-8bd2-b88b099693f8" targetRef="id-0375941a-0e67-4d2e-a3c3-2e9eb9c71184" /><bpmn2:sequenceFlow id="id-d31cb384-52ff-4306-b144-34e546c9804d" sourceRef="id-0375941a-0e67-4d2e-a3c3-2e9eb9c71184" targetRef="id-2d915c15-4a6d-4a97-b25e-d5b13c7d9470" /><bpmn2:sequenceFlow id="id-d71264cd-e2e5-43e9-8988-8d3bee5d651d" sourceRef="id-2d915c15-4a6d-4a97-b25e-d5b13c7d9470" targetRef="id-e37b4ef6-003c-4662-b1d2-b3fe6282ae05" /><bpmn2:sequenceFlow id="id-66d7255f-7305-4e34-bd71-16ddb1923635" sourceRef="id-e37b4ef6-003c-4662-b1d2-b3fe6282ae05" targetRef="id-cda2aa95-2fb9-4d34-9b2e-05e35a9b869a" /><bpmn2:sequenceFlow id="id-a2d5e38b-a142-4412-9986-7fe1c34f14f8" sourceRef="id-cda2aa95-2fb9-4d34-9b2e-05e35a9b869a" targetRef="id-b4182704-022a-4761-a1ee-1435a8fc7cf3" /><bpmn2:sequenceFlow id="id-2a4a3ece-8950-47bb-8c30-384e75a9d80d" sourceRef="id-b4182704-022a-4761-a1ee-1435a8fc7cf3" targetRef="id-1715dc82-a53c-4467-8c25-2364db724508" /><bpmn2:sequenceFlow id="id-745cff29-a3e8-41a9-8ea9-eb49386eaa3a" sourceRef="id-1715dc82-a53c-4467-8c25-2364db724508" targetRef="id-edea0391-4c39-42e9-bcb7-5f2507d257b8" /><bpmn2:sequenceFlow id="id-96d1feae-1d4c-4f5e-befa-08eb4eed4f7f" sourceRef="id-edea0391-4c39-42e9-bcb7-5f2507d257b8" targetRef="id-ae4e3d9e-2004-4592-b8b8-3f32b0c55ed4" /><bpmn2:sequenceFlow id="id-67e9300f-18aa-4ba9-96ea-1365975583cd" sourceRef="id-ae4e3d9e-2004-4592-b8b8-3f32b0c55ed4" targetRef="id-28f0891b-a407-4fc4-8193-7b6cf1ea181d" /><bpmn2:sequenceFlow id="id-82d9a940-6393-47a1-b315-cdd12d2a2e2a" sourceRef="id-1715dc82-a53c-4467-8c25-2364db724508" targetRef="id-8226db75-c227-44c8-95da-21981b264b54" /><bpmn2:sequenceFlow id="id-569e353f-73e3-4c05-a313-a1978913c4b4" sourceRef="id-8226db75-c227-44c8-95da-21981b264b54" targetRef="id-06e95f20-f539-4ede-9803-88e5ae01e25e" /><bpmn2:sequenceFlow id="id-1db233a9-381d-4f89-9fb5-d0a0e819f241" sourceRef="id-06e95f20-f539-4ede-9803-88e5ae01e25e" targetRef="id-1715dc82-a53c-4467-8c25-2364db724508" /><bpmn2:sequenceFlow id="id-64fd6e54-8762-46c5-827d-ebe341244ddf" sourceRef="id-6a5e8d03-ba5e-4fda-af8d-31c6abb5a78c" targetRef="id-04528e67-891e-4385-98e8-57573e9a6c2f" /></bpmn2:process><bpmn2:process id="Process_id-59784928-c98c-4c8d-8303-5d410e7c9aef" name="Chef meal preparation"><bpmn2:startEvent id="id-9ad63176-7c7c-4220-923a-dbcca3999ef6" name="Meal needed"><bpmn2:outgoing>id-c9a695fc-3429-4c1d-b106-a47b8b5ad0c8</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-2192a21c-532b-4c79-8fa5-31fdb3076777" /></bpmn2:startEvent><bpmn2:task id="id-d2a28110-15cd-416a-9550-9728cafb212b" name="Prepare meal"><bpmn2:incoming>id-c9a695fc-3429-4c1d-b106-a47b8b5ad0c8</bpmn2:incoming><bpmn2:outgoing>id-539190be-e3a0-469c-9d8e-71302be48a98</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-3b77b2c3-da75-49e8-8cea-6471d00cbdfc" name="Place meal in hatch"><bpmn2:incoming>id-539190be-e3a0-469c-9d8e-71302be48a98</bpmn2:incoming><bpmn2:outgoing>id-87235cae-f40c-4f49-91af-55a4214a1dc7</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-1b7f6105-de84-4743-b61b-369e15b0f81b" name="Inform employee"><bpmn2:incoming>id-87235cae-f40c-4f49-91af-55a4214a1dc7</bpmn2:incoming><bpmn2:outgoing>id-1351dce4-5459-4c68-b8e6-8b7f31556a98</bpmn2:outgoing></bpmn2:task><bpmn2:endEvent id="id-e41c2b56-469c-400c-96f4-89076b810676" name="Meal prepared"><bpmn2:incoming>id-1351dce4-5459-4c68-b8e6-8b7f31556a98</bpmn2:incoming></bpmn2:endEvent><bpmn2:sequenceFlow id="id-c9a695fc-3429-4c1d-b106-a47b8b5ad0c8" sourceRef="id-9ad63176-7c7c-4220-923a-dbcca3999ef6" targetRef="id-d2a28110-15cd-416a-9550-9728cafb212b" /><bpmn2:sequenceFlow id="id-539190be-e3a0-469c-9d8e-71302be48a98" sourceRef="id-d2a28110-15cd-416a-9550-9728cafb212b" targetRef="id-3b77b2c3-da75-49e8-8cea-6471d00cbdfc" /><bpmn2:sequenceFlow id="id-87235cae-f40c-4f49-91af-55a4214a1dc7" sourceRef="id-3b77b2c3-da75-49e8-8cea-6471d00cbdfc" targetRef="id-1b7f6105-de84-4743-b61b-369e15b0f81b" /><bpmn2:sequenceFlow id="id-1351dce4-5459-4c68-b8e6-8b7f31556a98" sourceRef="id-1b7f6105-de84-4743-b61b-369e15b0f81b" targetRef="id-e41c2b56-469c-400c-96f4-89076b810676" /></bpmn2:process><bpmndi:BPMNDiagram id="id-039353ff-e371-42c5-9ada-3e2984f41557di"><bpmndi:BPMNPlane id="id-039353ff-e371-42c5-9ada-3e2984f41557_plane" bpmnElement="Collaboration_id-039353ff-e371-42c5-9ada-3e2984f41557"><bpmndi:BPMNShape id="id-6b414d17-b5b4-41a0-a9ea-a96c679f3972_shape" bpmnElement="id-6b414d17-b5b4-41a0-a9ea-a96c679f3972"><dc:Bounds x="100" y="10" width="1530" height="250" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-d08faf44-e0ea-4342-909b-833af68fbc58_shape" bpmnElement="id-d08faf44-e0ea-4342-909b-833af68fbc58"><dc:Bounds x="100" y="300" width="1530" height="280" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-59784928-c98c-4c8d-8303-5d410e7c9aef_shape" bpmnElement="id-59784928-c98c-4c8d-8303-5d410e7c9aef"><dc:Bounds x="100" y="620" width="751" height="254" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-3a525c58-f13c-4e1b-bdbd-0b04084a4eec_shape" bpmnElement="id-3a525c58-f13c-4e1b-bdbd-0b04084a4eec"><dc:Bounds x="170" y="100" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="138" y="134" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-da388a97-9fbf-4177-a6da-7422eaafa126_shape" bpmnElement="id-da388a97-9fbf-4177-a6da-7422eaafa126"><dc:Bounds x="264" y="78" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-28831900-e8e2-4ccd-ba3d-9ac2e5401a52_shape" bpmnElement="id-28831900-e8e2-4ccd-ba3d-9ac2e5401a52"><dc:Bounds x="411" y="78" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-4dad88ad-587d-4670-9e81-92b820b9bd02_shape" bpmnElement="id-4dad88ad-587d-4670-9e81-92b820b9bd02"><dc:Bounds x="563" y="100" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="531" y="134" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-78fa0441-37de-46cb-b011-50196db349ef_shape" bpmnElement="id-78fa0441-37de-46cb-b011-50196db349ef"><dc:Bounds x="654" y="78" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-718971fc-5c11-4a2e-8172-4634513b599e_shape" bpmnElement="id-718971fc-5c11-4a2e-8172-4634513b599e"><dc:Bounds x="809" y="78" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-6a725c06-8437-4c22-b670-24ec6dea1272_shape" bpmnElement="id-6a725c06-8437-4c22-b670-24ec6dea1272"><dc:Bounds x="962" y="78" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-51ed9935-91dd-497d-b825-fa0d2660c099_shape" bpmnElement="id-51ed9935-91dd-497d-b825-fa0d2660c099"><dc:Bounds x="1111" y="100" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1079" y="134" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-2715bd4e-4239-4f70-afe7-f072716d6e2d_shape" bpmnElement="id-2715bd4e-4239-4f70-afe7-f072716d6e2d"><dc:Bounds x="1199" y="78" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-1e26a7ea-4031-47bd-9a20-7afdbfb3197e_shape" bpmnElement="id-1e26a7ea-4031-47bd-9a20-7afdbfb3197e"><dc:Bounds x="1344" y="78" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-72d0752a-138d-46af-96b5-2473882c7010_shape" bpmnElement="id-72d0752a-138d-46af-96b5-2473882c7010"><dc:Bounds x="1507" y="100" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1475" y="134" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b6322b94-c9d8-457f-8cb8-335b7fcab8ac_shape" bpmnElement="id-b6322b94-c9d8-457f-8cb8-335b7fcab8ac"><dc:Bounds x="172" y="444" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="140" y="478" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-6a5e8d03-ba5e-4fda-af8d-31c6abb5a78c_shape" bpmnElement="id-6a5e8d03-ba5e-4fda-af8d-31c6abb5a78c"><dc:Bounds x="258" y="422" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-6873e511-4928-4089-8bd2-b88b099693f8_shape" bpmnElement="id-6873e511-4928-4089-8bd2-b88b099693f8"><dc:Bounds x="414" y="422" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-0375941a-0e67-4d2e-a3c3-2e9eb9c71184_shape" bpmnElement="id-0375941a-0e67-4d2e-a3c3-2e9eb9c71184"><dc:Bounds x="561" y="422" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-2d915c15-4a6d-4a97-b25e-d5b13c7d9470_shape" bpmnElement="id-2d915c15-4a6d-4a97-b25e-d5b13c7d9470"><dc:Bounds x="692" y="422" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-e37b4ef6-003c-4662-b1d2-b3fe6282ae05_shape" bpmnElement="id-e37b4ef6-003c-4662-b1d2-b3fe6282ae05"><dc:Bounds x="830" y="422" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-cda2aa95-2fb9-4d34-9b2e-05e35a9b869a_shape" bpmnElement="id-cda2aa95-2fb9-4d34-9b2e-05e35a9b869a"><dc:Bounds x="1003" y="444" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="971" y="478" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b4182704-022a-4761-a1ee-1435a8fc7cf3_shape" bpmnElement="id-b4182704-022a-4761-a1ee-1435a8fc7cf3"><dc:Bounds x="1078" y="422" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-1715dc82-a53c-4467-8c25-2364db724508_shape" bpmnElement="id-1715dc82-a53c-4467-8c25-2364db724508"><dc:Bounds x="1222" y="437" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="1197" y="485" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-edea0391-4c39-42e9-bcb7-5f2507d257b8_shape" bpmnElement="id-edea0391-4c39-42e9-bcb7-5f2507d257b8"><dc:Bounds x="1277" y="356" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1245" y="390" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-ae4e3d9e-2004-4592-b8b8-3f32b0c55ed4_shape" bpmnElement="id-ae4e3d9e-2004-4592-b8b8-3f32b0c55ed4"><dc:Bounds x="1339" y="334" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-28f0891b-a407-4fc4-8193-7b6cf1ea181d_shape" bpmnElement="id-28f0891b-a407-4fc4-8193-7b6cf1ea181d"><dc:Bounds x="1480" y="356" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1448" y="390" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-8226db75-c227-44c8-95da-21981b264b54_shape" bpmnElement="id-8226db75-c227-44c8-95da-21981b264b54"><dc:Bounds x="1277" y="494" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1245" y="528" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-06e95f20-f539-4ede-9803-88e5ae01e25e_shape" bpmnElement="id-06e95f20-f539-4ede-9803-88e5ae01e25e"><dc:Bounds x="1380" y="480" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-04528e67-891e-4385-98e8-57573e9a6c2f_shape" bpmnElement="id-04528e67-891e-4385-98e8-57573e9a6c2f"><dc:Bounds x="267.5" y="335" width="99" height="50" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-9ad63176-7c7c-4220-923a-dbcca3999ef6_shape" bpmnElement="id-9ad63176-7c7c-4220-923a-dbcca3999ef6"><dc:Bounds x="178" y="729" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="146" y="763" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-d2a28110-15cd-416a-9550-9728cafb212b_shape" bpmnElement="id-d2a28110-15cd-416a-9550-9728cafb212b"><dc:Bounds x="256.9571428571428" y="707" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-3b77b2c3-da75-49e8-8cea-6471d00cbdfc_shape" bpmnElement="id-3b77b2c3-da75-49e8-8cea-6471d00cbdfc"><dc:Bounds x="387.9571428571428" y="707" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-1b7f6105-de84-4743-b61b-369e15b0f81b_shape" bpmnElement="id-1b7f6105-de84-4743-b61b-369e15b0f81b"><dc:Bounds x="520.9571428571428" y="707" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-e41c2b56-469c-400c-96f4-89076b810676_shape" bpmnElement="id-e41c2b56-469c-400c-96f4-89076b810676"><dc:Bounds x="664.9571428571428" y="729" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="632.9571428571428" y="763" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNEdge id="id-7cae2e50-cdf7-46f1-8864-cd5d016a1450_shape" bpmnElement="id-7cae2e50-cdf7-46f1-8864-cd5d016a1450"><di:waypoint x="704" y="158" /><di:waypoint x="704" y="188" /><di:waypoint x="190" y="188" /><di:waypoint x="190" y="444" /><bpmndi:BPMNLabel><dc:Bounds x="397" y="160" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-75dfaba3-6ed0-4ef2-8675-27c88e71cc42_shape" bpmnElement="id-75dfaba3-6ed0-4ef2-8675-27c88e71cc42"><di:waypoint x="464" y="422" /><di:waypoint x="464" y="228" /><di:waypoint x="875" y="228" /><di:waypoint x="875" y="158" /><bpmndi:BPMNLabel><dc:Bounds x="619.5" y="216" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-6926c699-3745-4b55-8690-44deeaf5f120_shape" bpmnElement="id-6926c699-3745-4b55-8690-44deeaf5f120"><di:waypoint x="843" y="158" /><di:waypoint x="843" y="198" /><di:waypoint x="417" y="198" /><di:waypoint x="417" y="422" /><bpmndi:BPMNLabel><dc:Bounds x="580" y="170" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-92a80d31-760d-4e9f-8691-13259578ae4a_shape" bpmnElement="id-92a80d31-760d-4e9f-8691-13259578ae4a"><di:waypoint x="742" y="422" /><di:waypoint x="742" y="238" /><di:waypoint x="1012" y="238" /><di:waypoint x="1012" y="158" /><bpmndi:BPMNLabel><dc:Bounds x="827" y="226" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-d149b701-890e-4de7-9ee8-4a573c74160a_shape" bpmnElement="id-d149b701-890e-4de7-9ee8-4a573c74160a"><di:waypoint x="1128" y="422" /><di:waypoint x="1128" y="136" /><bpmndi:BPMNLabel><dc:Bounds x="1078" y="267" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-fa6ffb98-e5ed-4d28-830a-0676f1956026_shape" bpmnElement="id-fa6ffb98-e5ed-4d28-830a-0676f1956026"><di:waypoint x="1249" y="158" /><di:waypoint x="1249" y="374" /><di:waypoint x="1277" y="374" /><bpmndi:BPMNLabel><dc:Bounds x="1199" y="238" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-bf99e14a-c118-4a8e-8987-7525fe0c3220_shape" bpmnElement="id-bf99e14a-c118-4a8e-8987-7525fe0c3220"><di:waypoint x="1339" y="358" /><di:waypoint x="1319" y="358" /><di:waypoint x="1319" y="102" /><di:waypoint x="1299" y="102" /><bpmndi:BPMNLabel><dc:Bounds x="1269" y="218" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-f25aee61-0b10-44d2-b536-09608bc80baa_shape" bpmnElement="id-f25aee61-0b10-44d2-b536-09608bc80baa"><di:waypoint x="880" y="502" /><di:waypoint x="880" y="530" /><di:waypoint x="196" y="530" /><di:waypoint x="196" y="729" /><bpmndi:BPMNLabel><dc:Bounds x="488" y="502" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-8457aafc-e6cf-4ebd-9a0c-4ff7a648b6ee_shape" bpmnElement="id-8457aafc-e6cf-4ebd-9a0c-4ff7a648b6ee"><di:waypoint x="570.9571428571428" y="707" /><di:waypoint x="570.9571428571428" y="670" /><di:waypoint x="780" y="670" /><di:waypoint x="780" y="550" /><di:waypoint x="1021" y="550" /><di:waypoint x="1021" y="480" /><bpmndi:BPMNLabel><dc:Bounds x="850.5" y="538" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-68a6139f-524e-4321-aec8-586e657ace5e_shape" bpmnElement="id-68a6139f-524e-4321-aec8-586e657ace5e"><di:waypoint x="1480" y="520" /><di:waypoint x="1590" y="520" /><di:waypoint x="1590" y="280" /><di:waypoint x="865" y="280" /><di:waypoint x="865" y="260" /><bpmndi:BPMNLabel><dc:Bounds x="1177.5" y="252" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-67d7737c-58a3-4558-96f9-335bc6dee1e2_shape" bpmnElement="id-67d7737c-58a3-4558-96f9-335bc6dee1e2"><di:waypoint x="206" y="118" /><di:waypoint x="264" y="118" /><bpmndi:BPMNLabel><dc:Bounds x="185" y="106" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c8e8f687-7dac-4188-a9bd-52cf396442a1_shape" bpmnElement="id-c8e8f687-7dac-4188-a9bd-52cf396442a1"><di:waypoint x="364" y="118" /><di:waypoint x="411" y="118" /><bpmndi:BPMNLabel><dc:Bounds x="337.5" y="106" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-61adc544-7568-4e83-8a71-4c87459cd35d_shape" bpmnElement="id-61adc544-7568-4e83-8a71-4c87459cd35d"><di:waypoint x="511" y="118" /><di:waypoint x="563" y="118" /><bpmndi:BPMNLabel><dc:Bounds x="487" y="106" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-8cbe055b-0ebc-4401-ac98-10307f175b2e_shape" bpmnElement="id-8cbe055b-0ebc-4401-ac98-10307f175b2e"><di:waypoint x="599" y="118" /><di:waypoint x="654" y="118" /><bpmndi:BPMNLabel><dc:Bounds x="576.5" y="106" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-6fc992bf-7339-460c-b901-e7ae4997aa1a_shape" bpmnElement="id-6fc992bf-7339-460c-b901-e7ae4997aa1a"><di:waypoint x="754" y="118" /><di:waypoint x="809" y="118" /><bpmndi:BPMNLabel><dc:Bounds x="731.5" y="106" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-70b1f6ac-12f5-402b-8372-70af6bc339f0_shape" bpmnElement="id-70b1f6ac-12f5-402b-8372-70af6bc339f0"><di:waypoint x="909" y="118" /><di:waypoint x="962" y="118" /><bpmndi:BPMNLabel><dc:Bounds x="885.5" y="106" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-f369d3e9-9b90-4072-8b22-832e4485f47e_shape" bpmnElement="id-f369d3e9-9b90-4072-8b22-832e4485f47e"><di:waypoint x="1062" y="118" /><di:waypoint x="1111" y="118" /><bpmndi:BPMNLabel><dc:Bounds x="1036.5" y="106" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-e198c564-82b2-4800-8063-8e8410395190_shape" bpmnElement="id-e198c564-82b2-4800-8063-8e8410395190"><di:waypoint x="1147" y="118" /><di:waypoint x="1199" y="118" /><bpmndi:BPMNLabel><dc:Bounds x="1123" y="106" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-acada9ff-a49a-4d87-b0c9-43a382d88177_shape" bpmnElement="id-acada9ff-a49a-4d87-b0c9-43a382d88177"><di:waypoint x="1299" y="134" /><di:waypoint x="1344" y="134" /><bpmndi:BPMNLabel><dc:Bounds x="1271.5" y="122" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-02ef73ee-260d-44e4-9a7d-394b8b408c07_shape" bpmnElement="id-02ef73ee-260d-44e4-9a7d-394b8b408c07"><di:waypoint x="1444" y="118" /><di:waypoint x="1507" y="118" /><bpmndi:BPMNLabel><dc:Bounds x="1425.5" y="106" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-0ef18caa-bd33-478c-b8a3-74a79811e945_shape" bpmnElement="id-0ef18caa-bd33-478c-b8a3-74a79811e945"><di:waypoint x="208" y="462" /><di:waypoint x="258" y="462" /><bpmndi:BPMNLabel><dc:Bounds x="183" y="450" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-914cbab3-e283-4b73-9652-e8c2c8bd9cbe_shape" bpmnElement="id-914cbab3-e283-4b73-9652-e8c2c8bd9cbe"><di:waypoint x="358" y="462" /><di:waypoint x="414" y="462" /><bpmndi:BPMNLabel><dc:Bounds x="336" y="450" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-1556853e-428c-460b-9ace-647e2854db3f_shape" bpmnElement="id-1556853e-428c-460b-9ace-647e2854db3f"><di:waypoint x="514" y="462" /><di:waypoint x="561" y="462" /><bpmndi:BPMNLabel><dc:Bounds x="487.5" y="450" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-d31cb384-52ff-4306-b144-34e546c9804d_shape" bpmnElement="id-d31cb384-52ff-4306-b144-34e546c9804d"><di:waypoint x="661" y="462" /><di:waypoint x="692" y="462" /><bpmndi:BPMNLabel><dc:Bounds x="626.5" y="450" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-d71264cd-e2e5-43e9-8988-8d3bee5d651d_shape" bpmnElement="id-d71264cd-e2e5-43e9-8988-8d3bee5d651d"><di:waypoint x="792" y="462" /><di:waypoint x="830" y="462" /><bpmndi:BPMNLabel><dc:Bounds x="761" y="450" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-66d7255f-7305-4e34-bd71-16ddb1923635_shape" bpmnElement="id-66d7255f-7305-4e34-bd71-16ddb1923635"><di:waypoint x="930" y="462" /><di:waypoint x="1003" y="462" /><bpmndi:BPMNLabel><dc:Bounds x="916.5" y="450" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-a2d5e38b-a142-4412-9986-7fe1c34f14f8_shape" bpmnElement="id-a2d5e38b-a142-4412-9986-7fe1c34f14f8"><di:waypoint x="1039" y="462" /><di:waypoint x="1078" y="462" /><bpmndi:BPMNLabel><dc:Bounds x="1008.5" y="450" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-2a4a3ece-8950-47bb-8c30-384e75a9d80d_shape" bpmnElement="id-2a4a3ece-8950-47bb-8c30-384e75a9d80d"><di:waypoint x="1178" y="462" /><di:waypoint x="1222" y="462" /><bpmndi:BPMNLabel><dc:Bounds x="1150" y="450" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-745cff29-a3e8-41a9-8ea9-eb49386eaa3a_shape" bpmnElement="id-745cff29-a3e8-41a9-8ea9-eb49386eaa3a"><di:waypoint x="1272" y="462" /><di:waypoint x="1295" y="462" /><di:waypoint x="1295" y="392" /><bpmndi:BPMNLabel><dc:Bounds x="1245" y="415" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-96d1feae-1d4c-4f5e-befa-08eb4eed4f7f_shape" bpmnElement="id-96d1feae-1d4c-4f5e-befa-08eb4eed4f7f"><di:waypoint x="1313" y="374" /><di:waypoint x="1339" y="374" /><bpmndi:BPMNLabel><dc:Bounds x="1276" y="362" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-67e9300f-18aa-4ba9-96ea-1365975583cd_shape" bpmnElement="id-67e9300f-18aa-4ba9-96ea-1365975583cd"><di:waypoint x="1439" y="374" /><di:waypoint x="1480" y="374" /><bpmndi:BPMNLabel><dc:Bounds x="1409.5" y="362" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-82d9a940-6393-47a1-b315-cdd12d2a2e2a_shape" bpmnElement="id-82d9a940-6393-47a1-b315-cdd12d2a2e2a"><di:waypoint x="1272" y="462" /><di:waypoint x="1295" y="462" /><di:waypoint x="1295" y="494" /><bpmndi:BPMNLabel><dc:Bounds x="1245" y="450" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-569e353f-73e3-4c05-a313-a1978913c4b4_shape" bpmnElement="id-569e353f-73e3-4c05-a313-a1978913c4b4"><di:waypoint x="1313" y="512" /><di:waypoint x="1380" y="512" /><bpmndi:BPMNLabel><dc:Bounds x="1296.5" y="500" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-1db233a9-381d-4f89-9fb5-d0a0e819f241_shape" bpmnElement="id-1db233a9-381d-4f89-9fb5-d0a0e819f241"><di:waypoint x="1430" y="480" /><di:waypoint x="1430" y="462" /><di:waypoint x="1272" y="462" /><bpmndi:BPMNLabel><dc:Bounds x="1301" y="434" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-64fd6e54-8762-46c5-827d-ebe341244ddf_shape" bpmnElement="id-64fd6e54-8762-46c5-827d-ebe341244ddf"><di:waypoint x="308" y="422" /><di:waypoint x="308" y="385" /><bpmndi:BPMNLabel><dc:Bounds x="258" y="391.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c9a695fc-3429-4c1d-b106-a47b8b5ad0c8_shape" bpmnElement="id-c9a695fc-3429-4c1d-b106-a47b8b5ad0c8"><di:waypoint x="214" y="747" /><di:waypoint x="256.9571428571428" y="747" /><bpmndi:BPMNLabel><dc:Bounds x="185.4785714285714" y="735" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-539190be-e3a0-469c-9d8e-71302be48a98_shape" bpmnElement="id-539190be-e3a0-469c-9d8e-71302be48a98"><di:waypoint x="356.9571428571428" y="747" /><di:waypoint x="387.9571428571428" y="747" /><bpmndi:BPMNLabel><dc:Bounds x="322.4571428571428" y="735" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-87235cae-f40c-4f49-91af-55a4214a1dc7_shape" bpmnElement="id-87235cae-f40c-4f49-91af-55a4214a1dc7"><di:waypoint x="487.9571428571428" y="747" /><di:waypoint x="520.9571428571428" y="747" /><bpmndi:BPMNLabel><dc:Bounds x="454.4571428571428" y="735" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-1351dce4-5459-4c68-b8e6-8b7f31556a98_shape" bpmnElement="id-1351dce4-5459-4c68-b8e6-8b7f31556a98"><di:waypoint x="620.9571428571428" y="747" /><di:waypoint x="664.9571428571428" y="747" /><bpmndi:BPMNLabel><dc:Bounds x="592.9571428571428" y="735" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge></bpmndi:BPMNPlane></bpmndi:BPMNDiagram></bpmn2:definitions>`,eG="bpmn-8",eT="Neighborhood Cafe",e$="Guest, employee, and chef collaboration for ordering, preparing, and serving meals.",eW={id:eG,category:h.qB.bpmn,data:{...h.vq,id:eG,title:eT,description:e$,data:{data:eA,language:"bpmn"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${eG}.svg`}},title:eT,description:e$},eK=`<?xml version="1.0" encoding="UTF-8"?>
<bpmn2:definitions xmlns:bpmn2="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="empty-definitions" targetNamespace="http://bpmn.io/schema/bpmn"><bpmn2:collaboration id="Collaboration_id-cbbcf8b8-34bf-4eee-9a24-d3a2fdc230f8"><bpmn2:participant id="id-b4f2b221-f282-4363-88c6-9d058e0b1824" name="Meal kit customer" processRef="Process_id-b4f2b221-f282-4363-88c6-9d058e0b1824" /><bpmn2:participant id="id-faefcc69-77a6-4248-9872-f9c33fce5055" name="Meal kit vendor" processRef="Process_id-faefcc69-77a6-4248-9872-f9c33fce5055" /><bpmn2:messageFlow id="id-c2fa4a37-2b8b-4e24-8d04-5b557aa7e96d" name="meal kit order" sourceRef="id-9beace69-e74d-4696-8aff-3072e4447ca8" targetRef="id-82f345c2-dc3a-4956-93fd-9d663bbb9341" /><bpmn2:messageFlow id="id-bfb3f44f-cbb8-4b76-b337-249156559d8e" name="" sourceRef="id-4d1bc201-9ac8-486b-8b12-5a5d442b1afc" targetRef="id-1766613b-52d0-4d37-9a9b-2df94cd341c7" /><bpmn2:messageFlow id="id-e129b166-c042-479a-ba0c-3770a12c301a" name="" sourceRef="id-d97f268d-d744-43ae-a03b-aaafab9c699e" targetRef="id-4d1bc201-9ac8-486b-8b12-5a5d442b1afc" /><bpmn2:messageFlow id="id-498da7c4-05cd-42b0-80ff-f4930650cb22" name="" sourceRef="id-cdca9070-9378-4907-8151-9d97b49b155f" targetRef="id-b3e8f1ed-3869-4176-bde1-05bc1db10e5d" /><bpmn2:messageFlow id="id-0848149b-66d7-4d98-a7ce-43be9bad1dac" name="money" sourceRef="id-0197ac77-5fef-42cc-a4a4-5947d2df8d09" targetRef="id-d12aa91b-aeaa-4122-834b-a8b7f4333cbf" /><bpmn2:messageFlow id="id-87407cbe-d9af-42d2-96a7-cbbf5070010b" name="receipt" sourceRef="id-d12aa91b-aeaa-4122-834b-a8b7f4333cbf" targetRef="id-0197ac77-5fef-42cc-a4a4-5947d2df8d09" /></bpmn2:collaboration><bpmn2:process id="Process_id-b4f2b221-f282-4363-88c6-9d058e0b1824" name="Meal kit customer"><bpmn2:startEvent id="id-b851067f-7b6d-44a4-974b-24e2aa8ef1c0" name="Hungry for meal kit"><bpmn2:outgoing>id-ef82c6af-a239-45bb-9e4b-fc2c8fa8299f</bpmn2:outgoing></bpmn2:startEvent><bpmn2:task id="id-303e96ab-970e-4454-ab71-9e6f053197b0" name="Select a meal kit"><bpmn2:incoming>id-ef82c6af-a239-45bb-9e4b-fc2c8fa8299f</bpmn2:incoming><bpmn2:outgoing>id-70fcb38f-03bf-49d3-90a1-e09b1fd79133</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-9beace69-e74d-4696-8aff-3072e4447ca8" name="Order a meal kit"><bpmn2:incoming>id-70fcb38f-03bf-49d3-90a1-e09b1fd79133</bpmn2:incoming><bpmn2:outgoing>id-324c2202-75b8-4bc6-8859-37dc8573d57b</bpmn2:outgoing></bpmn2:task><bpmn2:eventBasedGateway id="id-47ca6bc5-0ab5-4403-afd4-ccd31976defe" name=""><bpmn2:incoming>id-324c2202-75b8-4bc6-8859-37dc8573d57b</bpmn2:incoming><bpmn2:incoming>id-8815c7a7-4933-4831-b2d8-528e25192231</bpmn2:incoming><bpmn2:outgoing>id-d6905eed-2870-422a-af05-456c0bb91908</bpmn2:outgoing><bpmn2:outgoing>id-853169ff-dcc2-45d7-bdcb-6604f54b8d12</bpmn2:outgoing></bpmn2:eventBasedGateway><bpmn2:intermediateCatchEvent id="id-ae419819-4312-445c-b377-c908ad7c5a49" name="60 minutes"><bpmn2:incoming>id-d6905eed-2870-422a-af05-456c0bb91908</bpmn2:incoming><bpmn2:outgoing>id-6d3f0265-2690-4fb3-aa8a-b05c0651cf79</bpmn2:outgoing><bpmn2:timerEventDefinition id="id-18bf477d-bb54-45eb-b055-908940b67c11" /></bpmn2:intermediateCatchEvent><bpmn2:intermediateThrowEvent id="id-b3e8f1ed-3869-4176-bde1-05bc1db10e5d" name="meal kit received"><bpmn2:incoming>id-853169ff-dcc2-45d7-bdcb-6604f54b8d12</bpmn2:incoming><bpmn2:outgoing>id-47a92446-7ab4-4ea9-a78e-324f8a65c02f</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-2328f01e-be5f-4711-8fa3-21a8393fa309" /></bpmn2:intermediateThrowEvent><bpmn2:task id="id-4d1bc201-9ac8-486b-8b12-5a5d442b1afc" name="Ask for the meal kit"><bpmn2:incoming>id-6d3f0265-2690-4fb3-aa8a-b05c0651cf79</bpmn2:incoming><bpmn2:outgoing>id-8815c7a7-4933-4831-b2d8-528e25192231</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-0197ac77-5fef-42cc-a4a4-5947d2df8d09" name="Pay the meal kit"><bpmn2:incoming>id-47a92446-7ab4-4ea9-a78e-324f8a65c02f</bpmn2:incoming><bpmn2:outgoing>id-0239523d-15a5-45e7-8bb2-edca3673ad22</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-342b63f5-53be-48de-b703-73e7db85ef35" name="Eat the meal kit"><bpmn2:incoming>id-0239523d-15a5-45e7-8bb2-edca3673ad22</bpmn2:incoming><bpmn2:outgoing>id-42917593-9bce-48c2-87c4-f2dacc54f8e4</bpmn2:outgoing></bpmn2:task><bpmn2:endEvent id="id-b6eb8e6c-d230-44b0-8020-a1c2a7e82c66" name="Hunger satisfied"><bpmn2:incoming>id-42917593-9bce-48c2-87c4-f2dacc54f8e4</bpmn2:incoming></bpmn2:endEvent><bpmn2:dataStoreReference id="id-ee1f1e11-b138-4f5f-95ac-f28937782fb4" name="Database" /><bpmn2:sequenceFlow id="id-ef82c6af-a239-45bb-9e4b-fc2c8fa8299f" name="" sourceRef="id-b851067f-7b6d-44a4-974b-24e2aa8ef1c0" targetRef="id-303e96ab-970e-4454-ab71-9e6f053197b0" /><bpmn2:sequenceFlow id="id-70fcb38f-03bf-49d3-90a1-e09b1fd79133" name="" sourceRef="id-303e96ab-970e-4454-ab71-9e6f053197b0" targetRef="id-9beace69-e74d-4696-8aff-3072e4447ca8" /><bpmn2:sequenceFlow id="id-324c2202-75b8-4bc6-8859-37dc8573d57b" name="" sourceRef="id-9beace69-e74d-4696-8aff-3072e4447ca8" targetRef="id-47ca6bc5-0ab5-4403-afd4-ccd31976defe" /><bpmn2:sequenceFlow id="id-d6905eed-2870-422a-af05-456c0bb91908" name="" sourceRef="id-47ca6bc5-0ab5-4403-afd4-ccd31976defe" targetRef="id-ae419819-4312-445c-b377-c908ad7c5a49" /><bpmn2:sequenceFlow id="id-6d3f0265-2690-4fb3-aa8a-b05c0651cf79" name="" sourceRef="id-ae419819-4312-445c-b377-c908ad7c5a49" targetRef="id-4d1bc201-9ac8-486b-8b12-5a5d442b1afc" /><bpmn2:sequenceFlow id="id-8815c7a7-4933-4831-b2d8-528e25192231" name="" sourceRef="id-4d1bc201-9ac8-486b-8b12-5a5d442b1afc" targetRef="id-47ca6bc5-0ab5-4403-afd4-ccd31976defe" /><bpmn2:sequenceFlow id="id-853169ff-dcc2-45d7-bdcb-6604f54b8d12" name="" sourceRef="id-47ca6bc5-0ab5-4403-afd4-ccd31976defe" targetRef="id-b3e8f1ed-3869-4176-bde1-05bc1db10e5d" /><bpmn2:sequenceFlow id="id-47a92446-7ab4-4ea9-a78e-324f8a65c02f" name="" sourceRef="id-b3e8f1ed-3869-4176-bde1-05bc1db10e5d" targetRef="id-0197ac77-5fef-42cc-a4a4-5947d2df8d09" /><bpmn2:sequenceFlow id="id-0239523d-15a5-45e7-8bb2-edca3673ad22" name="" sourceRef="id-0197ac77-5fef-42cc-a4a4-5947d2df8d09" targetRef="id-342b63f5-53be-48de-b703-73e7db85ef35" /><bpmn2:sequenceFlow id="id-42917593-9bce-48c2-87c4-f2dacc54f8e4" name="" sourceRef="id-342b63f5-53be-48de-b703-73e7db85ef35" targetRef="id-b6eb8e6c-d230-44b0-8020-a1c2a7e82c66" /></bpmn2:process><bpmn2:process id="Process_id-faefcc69-77a6-4248-9872-f9c33fce5055" name="Meal kit vendor"><bpmn2:laneSet id="id-faefcc69-77a6-4248-9872-f9c33fce5055_laneset"><bpmn2:lane id="id-9874db61-4bcb-4c85-b5dc-3a5a55e184ea" name="clerk"><bpmn2:flowNodeRef>id-82f345c2-dc3a-4956-93fd-9d663bbb9341</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-6ad309ef-7f6c-412d-9e94-c14e6c278dd7</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-1766613b-52d0-4d37-9a9b-2df94cd341c7</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-d97f268d-d744-43ae-a03b-aaafab9c699e</bpmn2:flowNodeRef></bpmn2:lane><bpmn2:lane id="id-1e3c32ca-a639-472a-8347-2ea10a2a6f5e" name="meal kit chef"><bpmn2:flowNodeRef>id-b2bb4769-2584-4639-8373-f6cb839b5317</bpmn2:flowNodeRef></bpmn2:lane><bpmn2:lane id="id-bc8cc27e-5c90-4c18-8afd-dc13df9581c0" name="Delivery boy"><bpmn2:flowNodeRef>id-cdca9070-9378-4907-8151-9d97b49b155f</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-d12aa91b-aeaa-4122-834b-a8b7f4333cbf</bpmn2:flowNodeRef><bpmn2:flowNodeRef>id-eb2d3d69-ee58-4e0e-97f0-c1a193b49cf0</bpmn2:flowNodeRef></bpmn2:lane></bpmn2:laneSet><bpmn2:startEvent id="id-82f345c2-dc3a-4956-93fd-9d663bbb9341" name="Order received"><bpmn2:outgoing>id-fbfd797f-daf0-47bf-9abb-295e01dd8a1f</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-7958366c-dd65-46fe-9edf-47ed310a7ad0" /></bpmn2:startEvent><bpmn2:parallelGateway id="id-6ad309ef-7f6c-412d-9e94-c14e6c278dd7" name=""><bpmn2:incoming>id-fbfd797f-daf0-47bf-9abb-295e01dd8a1f</bpmn2:incoming><bpmn2:outgoing>id-5358e3f9-87e5-45f3-9f41-afdc44ca7727</bpmn2:outgoing><bpmn2:outgoing>id-6689cf21-72d5-4722-9865-386bbb3ae274</bpmn2:outgoing></bpmn2:parallelGateway><bpmn2:intermediateCatchEvent id="id-1766613b-52d0-4d37-9a9b-2df94cd341c7" name="Where is my meal kit?"><bpmn2:incoming>id-5358e3f9-87e5-45f3-9f41-afdc44ca7727</bpmn2:incoming><bpmn2:incoming>id-97c0645f-e728-4b38-8906-6943cb74b481</bpmn2:incoming><bpmn2:outgoing>id-05267917-a788-4936-80ba-5eec7978d225</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-599e7d69-13f1-401b-8ba0-5edc2bd864c8" /></bpmn2:intermediateCatchEvent><bpmn2:task id="id-d97f268d-d744-43ae-a03b-aaafab9c699e" name="Calm customer"><bpmn2:incoming>id-05267917-a788-4936-80ba-5eec7978d225</bpmn2:incoming><bpmn2:outgoing>id-97c0645f-e728-4b38-8906-6943cb74b481</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-b2bb4769-2584-4639-8373-f6cb839b5317" name="Bake the meal kit"><bpmn2:incoming>id-6689cf21-72d5-4722-9865-386bbb3ae274</bpmn2:incoming><bpmn2:outgoing>id-67c90744-05d5-4eed-abd3-e506ace97b84</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-cdca9070-9378-4907-8151-9d97b49b155f" name="Deliver the meal kit"><bpmn2:incoming>id-67c90744-05d5-4eed-abd3-e506ace97b84</bpmn2:incoming><bpmn2:outgoing>id-30803168-6d75-46c4-878b-fce11e7e2e57</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-d12aa91b-aeaa-4122-834b-a8b7f4333cbf" name="Receive payment"><bpmn2:incoming>id-30803168-6d75-46c4-878b-fce11e7e2e57</bpmn2:incoming><bpmn2:outgoing>id-31f84cea-b315-4bff-ba9b-7e2d9bf1d483</bpmn2:outgoing></bpmn2:task><bpmn2:endEvent id="id-eb2d3d69-ee58-4e0e-97f0-c1a193b49cf0" name="End"><bpmn2:documentation>&lt;p class="m-0 mb-[8px] relative last:mb-0"&gt;&lt;br&gt;&lt;/p&gt;</bpmn2:documentation><bpmn2:incoming>id-31f84cea-b315-4bff-ba9b-7e2d9bf1d483</bpmn2:incoming><bpmn2:terminateEventDefinition id="id-3ed242fb-8bab-4dc1-8b2c-1e5f18eae008" /></bpmn2:endEvent><bpmn2:sequenceFlow id="id-fbfd797f-daf0-47bf-9abb-295e01dd8a1f" name="" sourceRef="id-82f345c2-dc3a-4956-93fd-9d663bbb9341" targetRef="id-6ad309ef-7f6c-412d-9e94-c14e6c278dd7" /><bpmn2:sequenceFlow id="id-5358e3f9-87e5-45f3-9f41-afdc44ca7727" name="" sourceRef="id-6ad309ef-7f6c-412d-9e94-c14e6c278dd7" targetRef="id-1766613b-52d0-4d37-9a9b-2df94cd341c7" /><bpmn2:sequenceFlow id="id-05267917-a788-4936-80ba-5eec7978d225" name="" sourceRef="id-1766613b-52d0-4d37-9a9b-2df94cd341c7" targetRef="id-d97f268d-d744-43ae-a03b-aaafab9c699e" /><bpmn2:sequenceFlow id="id-97c0645f-e728-4b38-8906-6943cb74b481" name="" sourceRef="id-d97f268d-d744-43ae-a03b-aaafab9c699e" targetRef="id-1766613b-52d0-4d37-9a9b-2df94cd341c7" /><bpmn2:sequenceFlow id="id-6689cf21-72d5-4722-9865-386bbb3ae274" name="" sourceRef="id-6ad309ef-7f6c-412d-9e94-c14e6c278dd7" targetRef="id-b2bb4769-2584-4639-8373-f6cb839b5317" /><bpmn2:sequenceFlow id="id-67c90744-05d5-4eed-abd3-e506ace97b84" name="" sourceRef="id-b2bb4769-2584-4639-8373-f6cb839b5317" targetRef="id-cdca9070-9378-4907-8151-9d97b49b155f" /><bpmn2:sequenceFlow id="id-30803168-6d75-46c4-878b-fce11e7e2e57" name="" sourceRef="id-cdca9070-9378-4907-8151-9d97b49b155f" targetRef="id-d12aa91b-aeaa-4122-834b-a8b7f4333cbf" /><bpmn2:sequenceFlow id="id-31f84cea-b315-4bff-ba9b-7e2d9bf1d483" name="" sourceRef="id-d12aa91b-aeaa-4122-834b-a8b7f4333cbf" targetRef="id-eb2d3d69-ee58-4e0e-97f0-c1a193b49cf0" /></bpmn2:process><bpmndi:BPMNDiagram id="id-cbbcf8b8-34bf-4eee-9a24-d3a2fdc230f8di"><bpmndi:BPMNPlane id="id-cbbcf8b8-34bf-4eee-9a24-d3a2fdc230f8_plane" bpmnElement="Collaboration_id-cbbcf8b8-34bf-4eee-9a24-d3a2fdc230f8"><bpmndi:BPMNShape id="id-b4f2b221-f282-4363-88c6-9d058e0b1824_shape" bpmnElement="id-b4f2b221-f282-4363-88c6-9d058e0b1824" isHorizontal="true"><dc:Bounds x="40" y="120" width="1333" height="292" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-faefcc69-77a6-4248-9872-f9c33fce5055_shape" bpmnElement="id-faefcc69-77a6-4248-9872-f9c33fce5055" isHorizontal="true"><dc:Bounds x="40" y="522" width="1333" height="448" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b851067f-7b6d-44a4-974b-24e2aa8ef1c0_shape" bpmnElement="id-b851067f-7b6d-44a4-974b-24e2aa8ef1c0"><dc:Bounds x="99.5" y="189.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="67.5" y="223.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-303e96ab-970e-4454-ab71-9e6f053197b0_shape" bpmnElement="id-303e96ab-970e-4454-ab71-9e6f053197b0"><dc:Bounds x="185" y="170" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-9beace69-e74d-4696-8aff-3072e4447ca8_shape" bpmnElement="id-9beace69-e74d-4696-8aff-3072e4447ca8"><dc:Bounds x="325" y="170" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-47ca6bc5-0ab5-4403-afd4-ccd31976defe_shape" bpmnElement="id-47ca6bc5-0ab5-4403-afd4-ccd31976defe"><dc:Bounds x="485" y="185" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="460" y="233" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-ae419819-4312-445c-b377-c908ad7c5a49_shape" bpmnElement="id-ae419819-4312-445c-b377-c908ad7c5a49"><dc:Bounds x="579.5" y="289.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="547.5" y="323.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b3e8f1ed-3869-4176-bde1-05bc1db10e5d_shape" bpmnElement="id-b3e8f1ed-3869-4176-bde1-05bc1db10e5d"><dc:Bounds x="869.5" y="189.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="837.5" y="223.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-4d1bc201-9ac8-486b-8b12-5a5d442b1afc_shape" bpmnElement="id-4d1bc201-9ac8-486b-8b12-5a5d442b1afc"><dc:Bounds x="680" y="270" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-0197ac77-5fef-42cc-a4a4-5947d2df8d09_shape" bpmnElement="id-0197ac77-5fef-42cc-a4a4-5947d2df8d09"><dc:Bounds x="1005" y="170" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-342b63f5-53be-48de-b703-73e7db85ef35_shape" bpmnElement="id-342b63f5-53be-48de-b703-73e7db85ef35"><dc:Bounds x="1145" y="170" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b6eb8e6c-d230-44b0-8020-a1c2a7e82c66_shape" bpmnElement="id-b6eb8e6c-d230-44b0-8020-a1c2a7e82c66"><dc:Bounds x="1289.5" y="189.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1257.5" y="223.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-ee1f1e11-b138-4f5f-95ac-f28937782fb4_shape" bpmnElement="id-ee1f1e11-b138-4f5f-95ac-f28937782fb4"><dc:Bounds x="415" y="277.5" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="390" y="325.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-9874db61-4bcb-4c85-b5dc-3a5a55e184ea_shape" bpmnElement="id-9874db61-4bcb-4c85-b5dc-3a5a55e184ea"><dc:Bounds x="70" y="522" width="1303" height="141.77215189873417" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-1e3c32ca-a639-472a-8347-2ea10a2a6f5e_shape" bpmnElement="id-1e3c32ca-a639-472a-8347-2ea10a2a6f5e"><dc:Bounds x="70" y="663.7721518987341" width="1303" height="144.60759493670886" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-bc8cc27e-5c90-4c18-8afd-dc13df9581c0_shape" bpmnElement="id-bc8cc27e-5c90-4c18-8afd-dc13df9581c0"><dc:Bounds x="70" y="808.379746835443" width="1303" height="161.62025316455697" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-82f345c2-dc3a-4956-93fd-9d663bbb9341_shape" bpmnElement="id-82f345c2-dc3a-4956-93fd-9d663bbb9341"><dc:Bounds x="149.5" y="569.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="117.5" y="603.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-6ad309ef-7f6c-412d-9e94-c14e6c278dd7_shape" bpmnElement="id-6ad309ef-7f6c-412d-9e94-c14e6c278dd7"><dc:Bounds x="275" y="567" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="250" y="615" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-1766613b-52d0-4d37-9a9b-2df94cd341c7_shape" bpmnElement="id-1766613b-52d0-4d37-9a9b-2df94cd341c7"><dc:Bounds x="449.5" y="569.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="417.5" y="603.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-d97f268d-d744-43ae-a03b-aaafab9c699e_shape" bpmnElement="id-d97f268d-d744-43ae-a03b-aaafab9c699e"><dc:Bounds x="560" y="550" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b2bb4769-2584-4639-8373-f6cb839b5317_shape" bpmnElement="id-b2bb4769-2584-4639-8373-f6cb839b5317"><dc:Bounds x="495" y="732" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-cdca9070-9378-4907-8151-9d97b49b155f_shape" bpmnElement="id-cdca9070-9378-4907-8151-9d97b49b155f"><dc:Bounds x="815" y="872" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-d12aa91b-aeaa-4122-834b-a8b7f4333cbf_shape" bpmnElement="id-d12aa91b-aeaa-4122-834b-a8b7f4333cbf"><dc:Bounds x="1005" y="872" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-eb2d3d69-ee58-4e0e-97f0-c1a193b49cf0_shape" bpmnElement="id-eb2d3d69-ee58-4e0e-97f0-c1a193b49cf0"><dc:Bounds x="1272" y="897.620253164557" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1240" y="930" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNEdge id="id-c2fa4a37-2b8b-4e24-8d04-5b557aa7e96d_shape" bpmnElement="id-c2fa4a37-2b8b-4e24-8d04-5b557aa7e96d"><di:waypoint x="375" y="250" /><di:waypoint x="375" y="371" /><di:waypoint x="169" y="371" /><di:waypoint x="169" y="569.5" /><bpmndi:BPMNLabel><dc:Bounds x="222" y="343" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-bfb3f44f-cbb8-4b76-b337-249156559d8e_shape" bpmnElement="id-bfb3f44f-cbb8-4b76-b337-249156559d8e"><di:waypoint x="723" y="350" /><di:waypoint x="723" y="456" /><di:waypoint x="468" y="456" /><di:waypoint x="468" y="569.5" /><bpmndi:BPMNLabel><dc:Bounds x="545.5" y="428" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-e129b166-c042-479a-ba0c-3770a12c301a_shape" bpmnElement="id-e129b166-c042-479a-ba0c-3770a12c301a"><di:waypoint x="610" y="550" /><di:waypoint x="610" y="490" /><di:waypoint x="758" y="490" /><di:waypoint x="758" y="350" /><bpmndi:BPMNLabel><dc:Bounds x="634" y="478" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-498da7c4-05cd-42b0-80ff-f4930650cb22_shape" bpmnElement="id-498da7c4-05cd-42b0-80ff-f4930650cb22"><di:waypoint x="887" y="872" /><di:waypoint x="887" y="225.5" /><bpmndi:BPMNLabel><dc:Bounds x="837" y="536.75" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-0848149b-66d7-4d98-a7ce-43be9bad1dac_shape" bpmnElement="id-0848149b-66d7-4d98-a7ce-43be9bad1dac"><di:waypoint x="1025" y="250" /><di:waypoint x="1025" y="872" /><bpmndi:BPMNLabel><dc:Bounds x="950" y="550" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-87407cbe-d9af-42d2-96a7-cbbf5070010b_shape" bpmnElement="id-87407cbe-d9af-42d2-96a7-cbbf5070010b"><di:waypoint x="1076" y="872" /><di:waypoint x="1076" y="250" /><bpmndi:BPMNLabel><dc:Bounds x="1050" y="550" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-ef82c6af-a239-45bb-9e4b-fc2c8fa8299f_shape" bpmnElement="id-ef82c6af-a239-45bb-9e4b-fc2c8fa8299f"><di:waypoint x="135.5" y="207" /><di:waypoint x="185" y="207" /><bpmndi:BPMNLabel><dc:Bounds x="110.25" y="195" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-70fcb38f-03bf-49d3-90a1-e09b1fd79133_shape" bpmnElement="id-70fcb38f-03bf-49d3-90a1-e09b1fd79133"><di:waypoint x="285" y="210" /><di:waypoint x="325" y="210" /><bpmndi:BPMNLabel><dc:Bounds x="255" y="198" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-324c2202-75b8-4bc6-8859-37dc8573d57b_shape" bpmnElement="id-324c2202-75b8-4bc6-8859-37dc8573d57b"><di:waypoint x="425" y="210" /><di:waypoint x="485" y="210" /><bpmndi:BPMNLabel><dc:Bounds x="405" y="198" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-d6905eed-2870-422a-af05-456c0bb91908_shape" bpmnElement="id-d6905eed-2870-422a-af05-456c0bb91908"><di:waypoint x="535" y="210" /><di:waypoint x="547" y="210" /><di:waypoint x="547" y="312" /><di:waypoint x="579.5" y="312" /><bpmndi:BPMNLabel><dc:Bounds x="497" y="233" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-6d3f0265-2690-4fb3-aa8a-b05c0651cf79_shape" bpmnElement="id-6d3f0265-2690-4fb3-aa8a-b05c0651cf79"><di:waypoint x="615.5" y="307" /><di:waypoint x="680" y="307" /><bpmndi:BPMNLabel><dc:Bounds x="597.75" y="295" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-8815c7a7-4933-4831-b2d8-528e25192231_shape" bpmnElement="id-8815c7a7-4933-4831-b2d8-528e25192231"><di:waypoint x="700" y="350" /><di:waypoint x="700" y="378" /><di:waypoint x="510" y="378" /><di:waypoint x="510" y="235" /><bpmndi:BPMNLabel><dc:Bounds x="555" y="350" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-853169ff-dcc2-45d7-bdcb-6604f54b8d12_shape" bpmnElement="id-853169ff-dcc2-45d7-bdcb-6604f54b8d12"><di:waypoint x="535" y="207" /><di:waypoint x="869.5" y="207" /><bpmndi:BPMNLabel><dc:Bounds x="652.25" y="195" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-47a92446-7ab4-4ea9-a78e-324f8a65c02f_shape" bpmnElement="id-47a92446-7ab4-4ea9-a78e-324f8a65c02f"><di:waypoint x="905.5" y="207" /><di:waypoint x="1005" y="207" /><bpmndi:BPMNLabel><dc:Bounds x="905.25" y="195" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-0239523d-15a5-45e7-8bb2-edca3673ad22_shape" bpmnElement="id-0239523d-15a5-45e7-8bb2-edca3673ad22"><di:waypoint x="1105" y="210" /><di:waypoint x="1145" y="210" /><bpmndi:BPMNLabel><dc:Bounds x="1075" y="198" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-42917593-9bce-48c2-87c4-f2dacc54f8e4_shape" bpmnElement="id-42917593-9bce-48c2-87c4-f2dacc54f8e4"><di:waypoint x="1245" y="207" /><di:waypoint x="1289.5" y="207" /><bpmndi:BPMNLabel><dc:Bounds x="1217.25" y="195" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-fbfd797f-daf0-47bf-9abb-295e01dd8a1f_shape" bpmnElement="id-fbfd797f-daf0-47bf-9abb-295e01dd8a1f"><di:waypoint x="185.5" y="588" /><di:waypoint x="275" y="588" /><bpmndi:BPMNLabel><dc:Bounds x="180.25" y="576" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-5358e3f9-87e5-45f3-9f41-afdc44ca7727_shape" bpmnElement="id-5358e3f9-87e5-45f3-9f41-afdc44ca7727"><di:waypoint x="325" y="588" /><di:waypoint x="449.5" y="588" /><bpmndi:BPMNLabel><dc:Bounds x="337.25" y="576" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-05267917-a788-4936-80ba-5eec7978d225_shape" bpmnElement="id-05267917-a788-4936-80ba-5eec7978d225"><di:waypoint x="485.5" y="587" /><di:waypoint x="560" y="587" /><bpmndi:BPMNLabel><dc:Bounds x="472.75" y="575" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-97c0645f-e728-4b38-8906-6943cb74b481_shape" bpmnElement="id-97c0645f-e728-4b38-8906-6943cb74b481"><di:waypoint x="610" y="630" /><di:waypoint x="610" y="690" /><di:waypoint x="390" y="690" /><di:waypoint x="390" y="590" /><di:waypoint x="449.5" y="590" /><bpmndi:BPMNLabel><dc:Bounds x="450" y="662" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-6689cf21-72d5-4722-9865-386bbb3ae274_shape" bpmnElement="id-6689cf21-72d5-4722-9865-386bbb3ae274"><di:waypoint x="300" y="617" /><di:waypoint x="300" y="769" /><di:waypoint x="495" y="769" /><bpmndi:BPMNLabel><dc:Bounds x="347.5" y="757" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-67c90744-05d5-4eed-abd3-e506ace97b84_shape" bpmnElement="id-67c90744-05d5-4eed-abd3-e506ace97b84"><di:waypoint x="595" y="772" /><di:waypoint x="700" y="772" /><di:waypoint x="700" y="912" /><di:waypoint x="815" y="912" /><bpmndi:BPMNLabel><dc:Bounds x="650" y="814" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-30803168-6d75-46c4-878b-fce11e7e2e57_shape" bpmnElement="id-30803168-6d75-46c4-878b-fce11e7e2e57"><di:waypoint x="915" y="912" /><di:waypoint x="1005" y="912" /><bpmndi:BPMNLabel><dc:Bounds x="910" y="900" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-31f84cea-b315-4bff-ba9b-7e2d9bf1d483_shape" bpmnElement="id-31f84cea-b315-4bff-ba9b-7e2d9bf1d483"><di:waypoint x="1105" y="912" /><di:waypoint x="1272" y="912" /><bpmndi:BPMNLabel><dc:Bounds x="1138.5" y="900" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge></bpmndi:BPMNPlane></bpmndi:BPMNDiagram></bpmn2:definitions>`,eY="bpmn-9",eX="Meal Kit Fulfillment",eO="Customer ordering and vendor fulfillment of a meal kit with delivery and payment.",eU={id:eY,category:h.qB.bpmn,data:{...h.vq,id:eY,title:eX,description:eO,data:{data:eK,language:"bpmn"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${eY}.svg`}},title:eX,description:eO},eH=`<?xml version="1.0" encoding="UTF-8"?>
<bpmn2:definitions xmlns:bpmn2="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="empty-definitions" targetNamespace="http://bpmn.io/schema/bpmn"><bpmn2:collaboration id="Collaboration_id-36c3949f-50fc-4edb-9e86-635ab79028d0"><bpmn2:participant id="id-a7d82f91-6e3f-4669-bcaa-0205033f3f73" name="Motorists" processRef="Process_id-a7d82f91-6e3f-4669-bcaa-0205033f3f73" /><bpmn2:participant id="id-b5f8d48f-0d20-4858-a1a0-e1adf96af5f1" name="Scooter charging Partners" processRef="Process_id-b5f8d48f-0d20-4858-a1a0-e1adf96af5f1" /><bpmn2:participant id="id-ee5d2f00-2963-4335-a56b-47662310bc27" name="Ford Smart Scooter charging system" processRef="Process_id-ee5d2f00-2963-4335-a56b-47662310bc27" /><bpmn2:messageFlow id="id-d75637c3-a0da-4e9d-be91-becbb62c9487" name="" sourceRef="id-7ea48518-5a4c-4983-bd02-c3586b9f7b01" targetRef="id-f1b05233-a2e0-4c9c-afc0-8c165a15d727" /><bpmn2:messageFlow id="id-e16b296f-c7ba-4a99-9ab5-255dedcb5a0d" name="" sourceRef="id-0103c1f7-1da2-4f6a-aba6-608eb4d08a9a" targetRef="id-40fd524b-1e01-476e-a1a2-ae7bccb8916e" /><bpmn2:messageFlow id="id-8afdc5e0-0df9-4061-89a6-79c946e209eb" name="" sourceRef="id-493dfdf2-d50f-4234-aac2-315aa8e8d479" targetRef="id-8559d44f-941d-4264-80c5-905ac98accea" /><bpmn2:messageFlow id="id-50f5df8d-bd6c-4f6d-83aa-d361cb9674ee" name="" sourceRef="id-2fc93190-ce15-46f6-aa31-bd902298d860" targetRef="id-40fd524b-1e01-476e-a1a2-ae7bccb8916e" /><bpmn2:messageFlow id="id-a342f703-d459-4620-899d-35ef8b51d635" name="" sourceRef="id-0fe09098-24ab-4189-8101-2cb26efbc035" targetRef="id-cb8e6109-0c85-45a9-8b5b-aea3abf45230" /><bpmn2:messageFlow id="id-2e05406f-b45f-42f8-82a0-2e31f263a9e5" name="" sourceRef="id-cb8e6109-0c85-45a9-8b5b-aea3abf45230" targetRef="id-56139109-97e5-46de-b44c-5c7a7028f334" /><bpmn2:messageFlow id="id-c8772b34-7f77-40ef-bc0d-57c887650b35" name="" sourceRef="id-f1b05233-a2e0-4c9c-afc0-8c165a15d727" targetRef="id-79a75ec1-1231-4f7f-a0f1-460afbf5efe4" /><bpmn2:messageFlow id="id-c2e57896-49a7-4917-8a05-f8838d19f8f0" name="" sourceRef="id-42c0210e-be1b-4e26-9ff8-11f2a8887aa2" targetRef="id-802d3fe4-6e37-433a-bf67-cccf53ca7943" /></bpmn2:collaboration><bpmn2:process id="Process_id-a7d82f91-6e3f-4669-bcaa-0205033f3f73" name="Motorists"><bpmn2:task id="id-2fc93190-ce15-46f6-aa31-bd902298d860" name="Search scooter charging spaces"><bpmn2:incoming>id-6f5a540a-7a7a-49f6-949b-7af873662d2a</bpmn2:incoming><bpmn2:outgoing>id-6f4aca16-256a-496a-a4ad-0b6bb97d7c1b</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-8ce4d5bc-5cb0-4f35-b6cd-c22442b71c9d" name="Load FSM App"><bpmn2:incoming>id-148e341f-34fc-41c1-b162-0396d0e0384f</bpmn2:incoming><bpmn2:outgoing>id-439f2962-b92a-47d2-b77f-707c3211cb81</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-56139109-97e5-46de-b44c-5c7a7028f334" name="View available spots nearby/ Prices/Competitive rates "><bpmn2:incoming>id-6f4aca16-256a-496a-a4ad-0b6bb97d7c1b</bpmn2:incoming><bpmn2:outgoing>id-b9db0adf-5b49-465c-b2cd-44f66ae7576c</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-24290772-799d-438f-8432-fae184d9b7f6" name="Find their location"><bpmn2:incoming>id-439f2962-b92a-47d2-b77f-707c3211cb81</bpmn2:incoming><bpmn2:outgoing>id-4f57ca6c-5ca9-4793-90a3-b6086de83338</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-0103c1f7-1da2-4f6a-aba6-608eb4d08a9a" name="Call or online chat/FAQs"><bpmn2:incoming>id-c83c032d-d230-49be-a2fc-7f8ec86b9553</bpmn2:incoming><bpmn2:outgoing>id-4cae0c43-4563-4792-8473-2efbcfbf6b35</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-313a7323-9c36-4834-b636-a9d94ff47350" name="Pay by My Wallet (online)"><bpmn2:incoming>id-33549e49-e2a5-4b28-b53c-a29d04ca6d24</bpmn2:incoming><bpmn2:outgoing>id-375b9eac-9474-434f-a2df-99d5e877d7f2</bpmn2:outgoing></bpmn2:task><bpmn2:exclusiveGateway id="id-2ecaef98-07f1-4519-88f6-f3b7e8a7dad9"><bpmn2:incoming>id-4f57ca6c-5ca9-4793-90a3-b6086de83338</bpmn2:incoming><bpmn2:outgoing>id-6f5a540a-7a7a-49f6-949b-7af873662d2a</bpmn2:outgoing><bpmn2:outgoing>id-c83c032d-d230-49be-a2fc-7f8ec86b9553</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:task id="id-f2555395-6b91-4501-bb39-56dbdb66d319" name="Park in scooter charging space"><bpmn2:incoming>id-b402cfa3-6673-4a9a-b0f6-051918dc4b9c</bpmn2:incoming><bpmn2:outgoing>id-33549e49-e2a5-4b28-b53c-a29d04ca6d24</bpmn2:outgoing></bpmn2:task><bpmn2:endEvent id="id-7e3b8bbc-77e4-4520-8d5e-590ba1c3ae42" name="End"><bpmn2:incoming>id-375b9eac-9474-434f-a2df-99d5e877d7f2</bpmn2:incoming></bpmn2:endEvent><bpmn2:exclusiveGateway id="id-6bca15d3-cf2e-4696-847c-fd22d4cb3951"><bpmn2:incoming>id-4cae0c43-4563-4792-8473-2efbcfbf6b35</bpmn2:incoming><bpmn2:incoming>id-b9db0adf-5b49-465c-b2cd-44f66ae7576c</bpmn2:incoming><bpmn2:outgoing>id-8c434626-6865-469b-a454-a2b8e187414a</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:startEvent id="id-996cb378-d615-4a25-86d9-d18cd1723aef" name="Find a scooter charging space"><bpmn2:outgoing>id-148e341f-34fc-41c1-b162-0396d0e0384f</bpmn2:outgoing></bpmn2:startEvent><bpmn2:task id="id-7ea48518-5a4c-4983-bd02-c3586b9f7b01" name="Book a space"><bpmn2:incoming>id-8c434626-6865-469b-a454-a2b8e187414a</bpmn2:incoming><bpmn2:outgoing>id-b402cfa3-6673-4a9a-b0f6-051918dc4b9c</bpmn2:outgoing></bpmn2:task><bpmn2:sequenceFlow id="id-148e341f-34fc-41c1-b162-0396d0e0384f" name="" sourceRef="id-996cb378-d615-4a25-86d9-d18cd1723aef" targetRef="id-8ce4d5bc-5cb0-4f35-b6cd-c22442b71c9d" /><bpmn2:sequenceFlow id="id-6f5a540a-7a7a-49f6-949b-7af873662d2a" name="Search by App" sourceRef="id-2ecaef98-07f1-4519-88f6-f3b7e8a7dad9" targetRef="id-2fc93190-ce15-46f6-aa31-bd902298d860" /><bpmn2:sequenceFlow id="id-c83c032d-d230-49be-a2fc-7f8ec86b9553" name="Call Centre" sourceRef="id-2ecaef98-07f1-4519-88f6-f3b7e8a7dad9" targetRef="id-0103c1f7-1da2-4f6a-aba6-608eb4d08a9a" /><bpmn2:sequenceFlow id="id-4cae0c43-4563-4792-8473-2efbcfbf6b35" name="" sourceRef="id-0103c1f7-1da2-4f6a-aba6-608eb4d08a9a" targetRef="id-6bca15d3-cf2e-4696-847c-fd22d4cb3951" /><bpmn2:sequenceFlow id="id-8c434626-6865-469b-a454-a2b8e187414a" name="" sourceRef="id-6bca15d3-cf2e-4696-847c-fd22d4cb3951" targetRef="id-7ea48518-5a4c-4983-bd02-c3586b9f7b01" /><bpmn2:sequenceFlow id="id-375b9eac-9474-434f-a2df-99d5e877d7f2" name="" sourceRef="id-313a7323-9c36-4834-b636-a9d94ff47350" targetRef="id-7e3b8bbc-77e4-4520-8d5e-590ba1c3ae42" /><bpmn2:sequenceFlow id="id-33549e49-e2a5-4b28-b53c-a29d04ca6d24" name="" sourceRef="id-f2555395-6b91-4501-bb39-56dbdb66d319" targetRef="id-313a7323-9c36-4834-b636-a9d94ff47350" /><bpmn2:sequenceFlow id="id-b402cfa3-6673-4a9a-b0f6-051918dc4b9c" name="" sourceRef="id-7ea48518-5a4c-4983-bd02-c3586b9f7b01" targetRef="id-f2555395-6b91-4501-bb39-56dbdb66d319" /><bpmn2:sequenceFlow id="id-6f4aca16-256a-496a-a4ad-0b6bb97d7c1b" sourceRef="id-2fc93190-ce15-46f6-aa31-bd902298d860" targetRef="id-56139109-97e5-46de-b44c-5c7a7028f334" /><bpmn2:sequenceFlow id="id-b9db0adf-5b49-465c-b2cd-44f66ae7576c" sourceRef="id-56139109-97e5-46de-b44c-5c7a7028f334" targetRef="id-6bca15d3-cf2e-4696-847c-fd22d4cb3951" /><bpmn2:sequenceFlow id="id-439f2962-b92a-47d2-b77f-707c3211cb81" name="" sourceRef="id-8ce4d5bc-5cb0-4f35-b6cd-c22442b71c9d" targetRef="id-24290772-799d-438f-8432-fae184d9b7f6" /><bpmn2:sequenceFlow id="id-4f57ca6c-5ca9-4793-90a3-b6086de83338" name="" sourceRef="id-24290772-799d-438f-8432-fae184d9b7f6" targetRef="id-2ecaef98-07f1-4519-88f6-f3b7e8a7dad9" /></bpmn2:process><bpmn2:process id="Process_id-b5f8d48f-0d20-4858-a1a0-e1adf96af5f1" name="Scooter charging Partners"><bpmn2:exclusiveGateway id="id-3aafe5fa-eb1f-4739-8ab0-458190472315"><bpmn2:incoming>id-f7835d8d-21c2-4b3f-a36e-8c7c3799514c</bpmn2:incoming><bpmn2:outgoing>id-04b5d110-aacc-4a24-8f10-7d829f45e6e5</bpmn2:outgoing><bpmn2:outgoing>id-95502181-3a06-4830-833f-9c70b8cc748d</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:task id="id-2fbe82a5-7e7d-4984-97db-beff1bc32c09" name="Track car park spaces"><bpmn2:incoming>id-a3dea53c-226e-4249-9606-872da44afbbd</bpmn2:incoming><bpmn2:incoming>id-2d7cce14-6e52-4ae0-9edd-29f65d7fa0a2</bpmn2:incoming><bpmn2:outgoing>id-41f77e43-2f35-4a8a-a6d6-d63e43cbf483</bpmn2:outgoing></bpmn2:task><bpmn2:exclusiveGateway id="id-db80dcff-cc9a-4abc-8c75-c0f71015aa32"><bpmn2:incoming>id-41f77e43-2f35-4a8a-a6d6-d63e43cbf483</bpmn2:incoming><bpmn2:outgoing>id-a3dea53c-226e-4249-9606-872da44afbbd</bpmn2:outgoing><bpmn2:outgoing>id-cd853a9e-5a30-43b4-aa54-6bf5625c9e60</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:intermediateCatchEvent id="id-6903b766-e21d-49bb-b1db-f8f927708585" name="Specific time "><bpmn2:incoming>id-95502181-3a06-4830-833f-9c70b8cc748d</bpmn2:incoming><bpmn2:outgoing>id-217f7941-e5ca-447e-b97d-ea63d117d282</bpmn2:outgoing><bpmn2:timerEventDefinition id="id-6f4b46f0-a5dd-4ee4-adfc-1dbd68977f66" /></bpmn2:intermediateCatchEvent><bpmn2:task id="id-4aefce83-3b49-488b-8a4d-657b95581e3a" name="Reserve scooter charging space in advance"><bpmn2:incoming>id-217f7941-e5ca-447e-b97d-ea63d117d282</bpmn2:incoming><bpmn2:outgoing>id-6996f4a8-60e3-43c8-bb59-4f9fe130f02f</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-e701414d-d465-4ae3-bd26-8d0c495dccb5" name="Reserve realtime scooter charging space"><bpmn2:incoming>id-04b5d110-aacc-4a24-8f10-7d829f45e6e5</bpmn2:incoming><bpmn2:outgoing>id-54f5beb9-bf57-453d-8391-61fcd0bbf8de</bpmn2:outgoing></bpmn2:task><bpmn2:startEvent id="id-8559d44f-941d-4264-80c5-905ac98accea" name="Search scooter charging information"><bpmn2:outgoing>id-2d7cce14-6e52-4ae0-9edd-29f65d7fa0a2</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-f3d8b09c-2226-47e0-a8dd-2b4ad33aaff2" /></bpmn2:startEvent><bpmn2:endEvent id="id-42c0210e-be1b-4e26-9ff8-11f2a8887aa2" name="Scooter charging space reserved"><bpmn2:incoming>id-317dd31e-2486-4841-bf1c-88bd140b296b</bpmn2:incoming><bpmn2:messageEventDefinition id="id-069bc548-38b7-4a14-834d-9594322975f7" /></bpmn2:endEvent><bpmn2:exclusiveGateway id="id-938a9d62-da99-42f1-bcba-1d0eec2b5ad8"><bpmn2:incoming>id-54f5beb9-bf57-453d-8391-61fcd0bbf8de</bpmn2:incoming><bpmn2:incoming>id-6996f4a8-60e3-43c8-bb59-4f9fe130f02f</bpmn2:incoming><bpmn2:outgoing>id-317dd31e-2486-4841-bf1c-88bd140b296b</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:task id="id-79a75ec1-1231-4f7f-a0f1-460afbf5efe4" name="Reserve a place for motorists"><bpmn2:incoming>id-d5a08f49-2b2c-4a14-80a8-26a800c9281e</bpmn2:incoming><bpmn2:outgoing>id-f7835d8d-21c2-4b3f-a36e-8c7c3799514c</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-0fe09098-24ab-4189-8101-2cb26efbc035" name="Provide availability information"><bpmn2:incoming>id-cd853a9e-5a30-43b4-aa54-6bf5625c9e60</bpmn2:incoming><bpmn2:outgoing>id-d5a08f49-2b2c-4a14-80a8-26a800c9281e</bpmn2:outgoing></bpmn2:task><bpmn2:sequenceFlow id="id-04b5d110-aacc-4a24-8f10-7d829f45e6e5" name="" sourceRef="id-3aafe5fa-eb1f-4739-8ab0-458190472315" targetRef="id-e701414d-d465-4ae3-bd26-8d0c495dccb5" /><bpmn2:sequenceFlow id="id-54f5beb9-bf57-453d-8391-61fcd0bbf8de" name="" sourceRef="id-e701414d-d465-4ae3-bd26-8d0c495dccb5" targetRef="id-938a9d62-da99-42f1-bcba-1d0eec2b5ad8" /><bpmn2:sequenceFlow id="id-a3dea53c-226e-4249-9606-872da44afbbd" name="Do not find any places" sourceRef="id-db80dcff-cc9a-4abc-8c75-c0f71015aa32" targetRef="id-2fbe82a5-7e7d-4984-97db-beff1bc32c09" /><bpmn2:sequenceFlow id="id-6996f4a8-60e3-43c8-bb59-4f9fe130f02f" name="" sourceRef="id-4aefce83-3b49-488b-8a4d-657b95581e3a" targetRef="id-938a9d62-da99-42f1-bcba-1d0eec2b5ad8" /><bpmn2:sequenceFlow id="id-f7835d8d-21c2-4b3f-a36e-8c7c3799514c" name="" sourceRef="id-79a75ec1-1231-4f7f-a0f1-460afbf5efe4" targetRef="id-3aafe5fa-eb1f-4739-8ab0-458190472315" /><bpmn2:sequenceFlow id="id-41f77e43-2f35-4a8a-a6d6-d63e43cbf483" name="" sourceRef="id-2fbe82a5-7e7d-4984-97db-beff1bc32c09" targetRef="id-db80dcff-cc9a-4abc-8c75-c0f71015aa32" /><bpmn2:sequenceFlow id="id-cd853a9e-5a30-43b4-aa54-6bf5625c9e60" name="Find a place" sourceRef="id-db80dcff-cc9a-4abc-8c75-c0f71015aa32" targetRef="id-0fe09098-24ab-4189-8101-2cb26efbc035" /><bpmn2:sequenceFlow id="id-95502181-3a06-4830-833f-9c70b8cc748d" name="" sourceRef="id-3aafe5fa-eb1f-4739-8ab0-458190472315" targetRef="id-6903b766-e21d-49bb-b1db-f8f927708585" /><bpmn2:sequenceFlow id="id-d5a08f49-2b2c-4a14-80a8-26a800c9281e" name="" sourceRef="id-0fe09098-24ab-4189-8101-2cb26efbc035" targetRef="id-79a75ec1-1231-4f7f-a0f1-460afbf5efe4" /><bpmn2:sequenceFlow id="id-317dd31e-2486-4841-bf1c-88bd140b296b" name="" sourceRef="id-938a9d62-da99-42f1-bcba-1d0eec2b5ad8" targetRef="id-42c0210e-be1b-4e26-9ff8-11f2a8887aa2" /><bpmn2:sequenceFlow id="id-2d7cce14-6e52-4ae0-9edd-29f65d7fa0a2" sourceRef="id-8559d44f-941d-4264-80c5-905ac98accea" targetRef="id-2fbe82a5-7e7d-4984-97db-beff1bc32c09" /><bpmn2:sequenceFlow id="id-217f7941-e5ca-447e-b97d-ea63d117d282" name="" sourceRef="id-6903b766-e21d-49bb-b1db-f8f927708585" targetRef="id-4aefce83-3b49-488b-8a4d-657b95581e3a" /></bpmn2:process><bpmn2:process id="Process_id-ee5d2f00-2963-4335-a56b-47662310bc27" name="Ford Smart Scooter charging system"><bpmn2:exclusiveGateway id="id-a3e22ff7-5ad1-44fe-920f-32303b0cb1f9"><bpmn2:incoming>id-b52c65c8-96a1-470a-8c37-ef6c86af8748</bpmn2:incoming><bpmn2:incoming>id-40edced3-c3b5-4ac4-bb1b-35acde76e514</bpmn2:incoming><bpmn2:outgoing>id-28ae61ce-daf5-41ca-8cee-5e7c50e13326</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:intermediateThrowEvent id="id-cb8e6109-0c85-45a9-8b5b-aea3abf45230" name="Recieve  availability information"><bpmn2:incoming>id-95c969b2-d74a-4ee8-8d2a-b5458d49f7a3</bpmn2:incoming><bpmn2:outgoing>id-27d27b8c-ec67-40f4-a7fb-3333e92dc2ef</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-7ca2dfa5-7ad8-4f2c-b0db-12707e5b2303" /></bpmn2:intermediateThrowEvent><bpmn2:task id="id-478738d4-e522-4c54-9ada-2f6f62515315" name=" Chat/Answer FAQs"><bpmn2:incoming>id-66930d3c-f25c-4b48-adbc-497a3aba1b0d</bpmn2:incoming><bpmn2:outgoing>id-b52c65c8-96a1-470a-8c37-ef6c86af8748</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-493dfdf2-d50f-4234-aac2-315aa8e8d479" name="Send requirements to scooter charging partners"><bpmn2:incoming>id-28ae61ce-daf5-41ca-8cee-5e7c50e13326</bpmn2:incoming><bpmn2:outgoing>id-95c969b2-d74a-4ee8-8d2a-b5458d49f7a3</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-802d3fe4-6e37-433a-bf67-cccf53ca7943" name="Help motorists navigate to avaliable space"><bpmn2:incoming>id-c31fbb43-eea1-4959-bd29-12f68985ebe0</bpmn2:incoming><bpmn2:outgoing>id-bd9fa9eb-204c-4cc2-a27b-a93cd6061a20</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-f1b05233-a2e0-4c9c-afc0-8c165a15d727" name="Help motorists book space"><bpmn2:incoming>id-27d27b8c-ec67-40f4-a7fb-3333e92dc2ef</bpmn2:incoming><bpmn2:outgoing>id-c31fbb43-eea1-4959-bd29-12f68985ebe0</bpmn2:outgoing></bpmn2:task><bpmn2:endEvent id="id-a53e10a3-39de-4b59-9814-32cee5769e41" name="End"><bpmn2:incoming>id-5eccee4b-009d-44e7-9c2c-03e61e9ee5ef</bpmn2:incoming></bpmn2:endEvent><bpmn2:startEvent id="id-40fd524b-1e01-476e-a1a2-ae7bccb8916e" name="Order received"><bpmn2:outgoing>id-07de7876-2027-4c71-9e5b-b4a3547b5a68</bpmn2:outgoing><bpmn2:messageEventDefinition id="id-6e30d63d-cbfe-411c-bb54-382def3091ee" /></bpmn2:startEvent><bpmn2:exclusiveGateway id="id-fae86732-b0fe-4a73-acc4-5d4446794022"><bpmn2:incoming>id-07de7876-2027-4c71-9e5b-b4a3547b5a68</bpmn2:incoming><bpmn2:outgoing>id-5fc6b16c-4fe4-4f29-9a77-fa1c65cce5ab</bpmn2:outgoing><bpmn2:outgoing>id-66930d3c-f25c-4b48-adbc-497a3aba1b0d</bpmn2:outgoing></bpmn2:exclusiveGateway><bpmn2:task id="id-6d9af76c-1da9-4369-903f-9e353580bd2c" name="Received money"><bpmn2:incoming>id-bd9fa9eb-204c-4cc2-a27b-a93cd6061a20</bpmn2:incoming><bpmn2:outgoing>id-5eccee4b-009d-44e7-9c2c-03e61e9ee5ef</bpmn2:outgoing></bpmn2:task><bpmn2:task id="id-022c19cd-fd58-4c78-893e-69e0e224e1dc" name="Receive requirements from motorists"><bpmn2:incoming>id-5fc6b16c-4fe4-4f29-9a77-fa1c65cce5ab</bpmn2:incoming><bpmn2:outgoing>id-40edced3-c3b5-4ac4-bb1b-35acde76e514</bpmn2:outgoing></bpmn2:task><bpmn2:sequenceFlow id="id-28ae61ce-daf5-41ca-8cee-5e7c50e13326" name="" sourceRef="id-a3e22ff7-5ad1-44fe-920f-32303b0cb1f9" targetRef="id-493dfdf2-d50f-4234-aac2-315aa8e8d479" /><bpmn2:sequenceFlow id="id-5fc6b16c-4fe4-4f29-9a77-fa1c65cce5ab" name="Application" sourceRef="id-fae86732-b0fe-4a73-acc4-5d4446794022" targetRef="id-022c19cd-fd58-4c78-893e-69e0e224e1dc" /><bpmn2:sequenceFlow id="id-c31fbb43-eea1-4959-bd29-12f68985ebe0" name="" sourceRef="id-f1b05233-a2e0-4c9c-afc0-8c165a15d727" targetRef="id-802d3fe4-6e37-433a-bf67-cccf53ca7943" /><bpmn2:sequenceFlow id="id-27d27b8c-ec67-40f4-a7fb-3333e92dc2ef" name="" sourceRef="id-cb8e6109-0c85-45a9-8b5b-aea3abf45230" targetRef="id-f1b05233-a2e0-4c9c-afc0-8c165a15d727" /><bpmn2:sequenceFlow id="id-66930d3c-f25c-4b48-adbc-497a3aba1b0d" name="Call Centre" sourceRef="id-fae86732-b0fe-4a73-acc4-5d4446794022" targetRef="id-478738d4-e522-4c54-9ada-2f6f62515315" /><bpmn2:sequenceFlow id="id-b52c65c8-96a1-470a-8c37-ef6c86af8748" name="" sourceRef="id-478738d4-e522-4c54-9ada-2f6f62515315" targetRef="id-a3e22ff7-5ad1-44fe-920f-32303b0cb1f9" /><bpmn2:sequenceFlow id="id-bd9fa9eb-204c-4cc2-a27b-a93cd6061a20" name="" sourceRef="id-802d3fe4-6e37-433a-bf67-cccf53ca7943" targetRef="id-6d9af76c-1da9-4369-903f-9e353580bd2c" /><bpmn2:sequenceFlow id="id-95c969b2-d74a-4ee8-8d2a-b5458d49f7a3" name="" sourceRef="id-493dfdf2-d50f-4234-aac2-315aa8e8d479" targetRef="id-cb8e6109-0c85-45a9-8b5b-aea3abf45230" /><bpmn2:sequenceFlow id="id-40edced3-c3b5-4ac4-bb1b-35acde76e514" name="" sourceRef="id-022c19cd-fd58-4c78-893e-69e0e224e1dc" targetRef="id-a3e22ff7-5ad1-44fe-920f-32303b0cb1f9" /><bpmn2:sequenceFlow id="id-5eccee4b-009d-44e7-9c2c-03e61e9ee5ef" name="" sourceRef="id-6d9af76c-1da9-4369-903f-9e353580bd2c" targetRef="id-a53e10a3-39de-4b59-9814-32cee5769e41" /><bpmn2:sequenceFlow id="id-07de7876-2027-4c71-9e5b-b4a3547b5a68" name="" sourceRef="id-40fd524b-1e01-476e-a1a2-ae7bccb8916e" targetRef="id-fae86732-b0fe-4a73-acc4-5d4446794022" /></bpmn2:process><bpmndi:BPMNDiagram id="id-36c3949f-50fc-4edb-9e86-635ab79028d0di"><bpmndi:BPMNPlane id="id-36c3949f-50fc-4edb-9e86-635ab79028d0_plane" bpmnElement="Collaboration_id-36c3949f-50fc-4edb-9e86-635ab79028d0"><bpmndi:BPMNShape id="id-a7d82f91-6e3f-4669-bcaa-0205033f3f73_shape" bpmnElement="id-a7d82f91-6e3f-4669-bcaa-0205033f3f73" isHorizontal="true"><dc:Bounds x="0" y="0" width="1143" height="306.5" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-b5f8d48f-0d20-4858-a1a0-e1adf96af5f1_shape" bpmnElement="id-b5f8d48f-0d20-4858-a1a0-e1adf96af5f1" isHorizontal="true"><dc:Bounds x="0" y="600" width="1143" height="247" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-ee5d2f00-2963-4335-a56b-47662310bc27_shape" bpmnElement="id-ee5d2f00-2963-4335-a56b-47662310bc27" isHorizontal="true"><dc:Bounds x="0" y="330" width="1143" height="242" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-a3e22ff7-5ad1-44fe-920f-32303b0cb1f9_shape" bpmnElement="id-a3e22ff7-5ad1-44fe-920f-32303b0cb1f9"><dc:Bounds x="335" y="420" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="310" y="468" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-cb8e6109-0c85-45a9-8b5b-aea3abf45230_shape" bpmnElement="id-cb8e6109-0c85-45a9-8b5b-aea3abf45230"><dc:Bounds x="549.5" y="427.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="490" y="475.1545330731076" width="100" height="71.69093385378483" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-478738d4-e522-4c54-9ada-2f6f62515315_shape" bpmnElement="id-478738d4-e522-4c54-9ada-2f6f62515315"><dc:Bounds x="216" y="337" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-3aafe5fa-eb1f-4739-8ab0-458190472315_shape" bpmnElement="id-3aafe5fa-eb1f-4739-8ab0-458190472315"><dc:Bounds x="834" y="690" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="809" y="738" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-2fc93190-ce15-46f6-aa31-bd902298d860_shape" bpmnElement="id-2fc93190-ce15-46f6-aa31-bd902298d860"><dc:Bounds x="414" y="176" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-2fbe82a5-7e7d-4984-97db-beff1bc32c09_shape" bpmnElement="id-2fbe82a5-7e7d-4984-97db-beff1bc32c09"><dc:Bounds x="288" y="670" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-db80dcff-cc9a-4abc-8c75-c0f71015aa32_shape" bpmnElement="id-db80dcff-cc9a-4abc-8c75-c0f71015aa32"><dc:Bounds x="439" y="688" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="414" y="736" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-8ce4d5bc-5cb0-4f35-b6cd-c22442b71c9d_shape" bpmnElement="id-8ce4d5bc-5cb0-4f35-b6cd-c22442b71c9d"><dc:Bounds x="101" y="100" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-6903b766-e21d-49bb-b1db-f8f927708585_shape" bpmnElement="id-6903b766-e21d-49bb-b1db-f8f927708585"><dc:Bounds x="841.5" y="772.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="809.5" y="806.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-493dfdf2-d50f-4234-aac2-315aa8e8d479_shape" bpmnElement="id-493dfdf2-d50f-4234-aac2-315aa8e8d479"><dc:Bounds x="414" y="405" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-802d3fe4-6e37-433a-bf67-cccf53ca7943_shape" bpmnElement="id-802d3fe4-6e37-433a-bf67-cccf53ca7943"><dc:Bounds x="792" y="407" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-4aefce83-3b49-488b-8a4d-657b95581e3a_shape" bpmnElement="id-4aefce83-3b49-488b-8a4d-657b95581e3a"><dc:Bounds x="891" y="751" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-e701414d-d465-4ae3-bd26-8d0c495dccb5_shape" bpmnElement="id-e701414d-d465-4ae3-bd26-8d0c495dccb5"><dc:Bounds x="891" y="602" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-8559d44f-941d-4264-80c5-905ac98accea_shape" bpmnElement="id-8559d44f-941d-4264-80c5-905ac98accea"><dc:Bounds x="40.5" y="692.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="35" y="730" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-56139109-97e5-46de-b44c-5c7a7028f334_shape" bpmnElement="id-56139109-97e5-46de-b44c-5c7a7028f334"><dc:Bounds x="540" y="176" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-24290772-799d-438f-8432-fae184d9b7f6_shape" bpmnElement="id-24290772-799d-438f-8432-fae184d9b7f6"><dc:Bounds x="216" y="100" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-0103c1f7-1da2-4f6a-aba6-608eb4d08a9a_shape" bpmnElement="id-0103c1f7-1da2-4f6a-aba6-608eb4d08a9a"><dc:Bounds x="414" y="2" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-313a7323-9c36-4834-b636-a9d94ff47350_shape" bpmnElement="id-313a7323-9c36-4834-b636-a9d94ff47350"><dc:Bounds x="959" y="100" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-f1b05233-a2e0-4c9c-afc0-8c165a15d727_shape" bpmnElement="id-f1b05233-a2e0-4c9c-afc0-8c165a15d727"><dc:Bounds x="631" y="406" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-a53e10a3-39de-4b59-9814-32cee5769e41_shape" bpmnElement="id-a53e10a3-39de-4b59-9814-32cee5769e41"><dc:Bounds x="1069.5" y="428.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1037.5" y="462.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-40fd524b-1e01-476e-a1a2-ae7bccb8916e_shape" bpmnElement="id-40fd524b-1e01-476e-a1a2-ae7bccb8916e"><dc:Bounds x="39.5" y="426.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="35" y="457" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-2ecaef98-07f1-4519-88f6-f3b7e8a7dad9_shape" bpmnElement="id-2ecaef98-07f1-4519-88f6-f3b7e8a7dad9"><dc:Bounds x="335" y="115" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="310" y="163" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-fae86732-b0fe-4a73-acc4-5d4446794022_shape" bpmnElement="id-fae86732-b0fe-4a73-acc4-5d4446794022"><dc:Bounds x="125" y="420" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="100" y="468" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-f2555395-6b91-4501-bb39-56dbdb66d319_shape" bpmnElement="id-f2555395-6b91-4501-bb39-56dbdb66d319"><dc:Bounds x="835" y="100" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-42c0210e-be1b-4e26-9ff8-11f2a8887aa2_shape" bpmnElement="id-42c0210e-be1b-4e26-9ff8-11f2a8887aa2"><dc:Bounds x="1074" y="697" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1042" y="731" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-938a9d62-da99-42f1-bcba-1d0eec2b5ad8_shape" bpmnElement="id-938a9d62-da99-42f1-bcba-1d0eec2b5ad8"><dc:Bounds x="996" y="691" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="971" y="739" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-79a75ec1-1231-4f7f-a0f1-460afbf5efe4_shape" bpmnElement="id-79a75ec1-1231-4f7f-a0f1-460afbf5efe4"><dc:Bounds x="723" y="675" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-6d9af76c-1da9-4369-903f-9e353580bd2c_shape" bpmnElement="id-6d9af76c-1da9-4369-903f-9e353580bd2c"><dc:Bounds x="928" y="407" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-7e3b8bbc-77e4-4520-8d5e-590ba1c3ae42_shape" bpmnElement="id-7e3b8bbc-77e4-4520-8d5e-590ba1c3ae42"><dc:Bounds x="1091.5" y="122.5" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="1059.5" y="156.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-0fe09098-24ab-4189-8101-2cb26efbc035_shape" bpmnElement="id-0fe09098-24ab-4189-8101-2cb26efbc035"><dc:Bounds x="548" y="673" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-6bca15d3-cf2e-4696-847c-fd22d4cb3951_shape" bpmnElement="id-6bca15d3-cf2e-4696-847c-fd22d4cb3951"><dc:Bounds x="645" y="115" width="50" height="50" /><bpmndi:BPMNLabel><dc:Bounds x="620" y="163" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-996cb378-d615-4a25-86d9-d18cd1723aef_shape" bpmnElement="id-996cb378-d615-4a25-86d9-d18cd1723aef"><dc:Bounds x="57" y="24" width="36" height="36" /><bpmndi:BPMNLabel><dc:Bounds x="90" y="22" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-022c19cd-fd58-4c78-893e-69e0e224e1dc_shape" bpmnElement="id-022c19cd-fd58-4c78-893e-69e0e224e1dc"><dc:Bounds x="216" y="471" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNShape id="id-7ea48518-5a4c-4983-bd02-c3586b9f7b01_shape" bpmnElement="id-7ea48518-5a4c-4983-bd02-c3586b9f7b01"><dc:Bounds x="710" y="100" width="100" height="80" /></bpmndi:BPMNShape><bpmndi:BPMNEdge id="id-04b5d110-aacc-4a24-8f10-7d829f45e6e5_shape" bpmnElement="id-04b5d110-aacc-4a24-8f10-7d829f45e6e5"><di:waypoint x="849" y="690" /><di:waypoint x="849" y="642" /><di:waypoint x="891" y="642" /><bpmndi:BPMNLabel><dc:Bounds x="799" y="654" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-54f5beb9-bf57-453d-8391-61fcd0bbf8de_shape" bpmnElement="id-54f5beb9-bf57-453d-8391-61fcd0bbf8de"><di:waypoint x="991" y="642" /><di:waypoint x="1011" y="642" /><di:waypoint x="1011" y="691" /><bpmndi:BPMNLabel><dc:Bounds x="961" y="638.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-148e341f-34fc-41c1-b162-0396d0e0384f_shape" bpmnElement="id-148e341f-34fc-41c1-b162-0396d0e0384f"><di:waypoint x="75" y="60" /><di:waypoint x="75" y="139" /><di:waypoint x="101" y="139" /><bpmndi:BPMNLabel><dc:Bounds x="25" y="71.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-6f5a540a-7a7a-49f6-949b-7af873662d2a_shape" bpmnElement="id-6f5a540a-7a7a-49f6-949b-7af873662d2a"><di:waypoint x="360" y="165" /><di:waypoint x="360" y="216" /><di:waypoint x="414" y="216" /><bpmndi:BPMNLabel><dc:Bounds x="337" y="204" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c83c032d-d230-49be-a2fc-7f8ec86b9553_shape" bpmnElement="id-c83c032d-d230-49be-a2fc-7f8ec86b9553"><di:waypoint x="360" y="115" /><di:waypoint x="360" y="42" /><di:waypoint x="414" y="42" /><bpmndi:BPMNLabel><dc:Bounds x="310" y="66.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-4cae0c43-4563-4792-8473-2efbcfbf6b35_shape" bpmnElement="id-4cae0c43-4563-4792-8473-2efbcfbf6b35"><di:waypoint x="514" y="42" /><di:waypoint x="670" y="42" /><di:waypoint x="670" y="115" /><bpmndi:BPMNLabel><dc:Bounds x="542" y="30" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-8c434626-6865-469b-a454-a2b8e187414a_shape" bpmnElement="id-8c434626-6865-469b-a454-a2b8e187414a"><di:waypoint x="695" y="140" /><di:waypoint x="710" y="140" /><bpmndi:BPMNLabel><dc:Bounds x="652.5" y="128" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-375b9eac-9474-434f-a2df-99d5e877d7f2_shape" bpmnElement="id-375b9eac-9474-434f-a2df-99d5e877d7f2"><di:waypoint x="1059" y="140" /><di:waypoint x="1091.5" y="140" /><bpmndi:BPMNLabel><dc:Bounds x="1025.25" y="128" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-33549e49-e2a5-4b28-b53c-a29d04ca6d24_shape" bpmnElement="id-33549e49-e2a5-4b28-b53c-a29d04ca6d24"><di:waypoint x="935" y="140" /><di:waypoint x="959" y="140" /><bpmndi:BPMNLabel><dc:Bounds x="897" y="128" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-b402cfa3-6673-4a9a-b0f6-051918dc4b9c_shape" bpmnElement="id-b402cfa3-6673-4a9a-b0f6-051918dc4b9c"><di:waypoint x="810" y="140" /><di:waypoint x="835" y="140" /><bpmndi:BPMNLabel><dc:Bounds x="772.5" y="128" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-6f4aca16-256a-496a-a4ad-0b6bb97d7c1b_shape" bpmnElement="id-6f4aca16-256a-496a-a4ad-0b6bb97d7c1b"><di:waypoint x="514" y="216" /><di:waypoint x="540" y="216" /><bpmndi:BPMNLabel><dc:Bounds x="477" y="204" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-b9db0adf-5b49-465c-b2cd-44f66ae7576c_shape" bpmnElement="id-b9db0adf-5b49-465c-b2cd-44f66ae7576c"><di:waypoint x="640" y="216" /><di:waypoint x="670" y="216" /><di:waypoint x="670" y="165" /><bpmndi:BPMNLabel><dc:Bounds x="620" y="178.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-439f2962-b92a-47d2-b77f-707c3211cb81_shape" bpmnElement="id-439f2962-b92a-47d2-b77f-707c3211cb81"><di:waypoint x="201" y="140" /><di:waypoint x="216" y="140" /><bpmndi:BPMNLabel><dc:Bounds x="158.5" y="128" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-4f57ca6c-5ca9-4793-90a3-b6086de83338_shape" bpmnElement="id-4f57ca6c-5ca9-4793-90a3-b6086de83338"><di:waypoint x="316" y="140" /><di:waypoint x="335" y="140" /><bpmndi:BPMNLabel><dc:Bounds x="275.5" y="128" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-a3dea53c-226e-4249-9606-872da44afbbd_shape" bpmnElement="id-a3dea53c-226e-4249-9606-872da44afbbd"><di:waypoint x="454" y="738" /><di:waypoint x="454" y="807" /><di:waypoint x="326" y="807" /><di:waypoint x="326" y="750" /><bpmndi:BPMNLabel><dc:Bounds x="340" y="760" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-6996f4a8-60e3-43c8-bb59-4f9fe130f02f_shape" bpmnElement="id-6996f4a8-60e3-43c8-bb59-4f9fe130f02f"><di:waypoint x="991" y="791" /><di:waypoint x="1011" y="791" /><di:waypoint x="1011" y="741" /><bpmndi:BPMNLabel><dc:Bounds x="961" y="754" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-f7835d8d-21c2-4b3f-a36e-8c7c3799514c_shape" bpmnElement="id-f7835d8d-21c2-4b3f-a36e-8c7c3799514c"><di:waypoint x="823" y="715" /><di:waypoint x="834" y="715" /><bpmndi:BPMNLabel><dc:Bounds x="778.5" y="703" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-41f77e43-2f35-4a8a-a6d6-d63e43cbf483_shape" bpmnElement="id-41f77e43-2f35-4a8a-a6d6-d63e43cbf483"><di:waypoint x="388" y="713" /><di:waypoint x="439" y="713" /><bpmndi:BPMNLabel><dc:Bounds x="363.5" y="701" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-cd853a9e-5a30-43b4-aa54-6bf5625c9e60_shape" bpmnElement="id-cd853a9e-5a30-43b4-aa54-6bf5625c9e60"><di:waypoint x="489" y="713" /><di:waypoint x="548" y="713" /><bpmndi:BPMNLabel><dc:Bounds x="459" y="715" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-95502181-3a06-4830-833f-9c70b8cc748d_shape" bpmnElement="id-95502181-3a06-4830-833f-9c70b8cc748d"><di:waypoint x="849" y="740" /><di:waypoint x="849" y="772.5" /><bpmndi:BPMNLabel><dc:Bounds x="799" y="728.25" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-d5a08f49-2b2c-4a14-80a8-26a800c9281e_shape" bpmnElement="id-d5a08f49-2b2c-4a14-80a8-26a800c9281e"><di:waypoint x="648" y="713" /><di:waypoint x="688" y="714" /><di:waypoint x="723" y="714" /><bpmndi:BPMNLabel><dc:Bounds x="618" y="701.497501171265" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-317dd31e-2486-4841-bf1c-88bd140b296b_shape" bpmnElement="id-317dd31e-2486-4841-bf1c-88bd140b296b"><di:waypoint x="1046" y="715" /><di:waypoint x="1074" y="715" /><bpmndi:BPMNLabel><dc:Bounds x="1010" y="703" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-2d7cce14-6e52-4ae0-9edd-29f65d7fa0a2_shape" bpmnElement="id-2d7cce14-6e52-4ae0-9edd-29f65d7fa0a2"><di:waypoint x="76.5" y="710" /><di:waypoint x="288" y="710" /><bpmndi:BPMNLabel><dc:Bounds x="132.25" y="698" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-217f7941-e5ca-447e-b97d-ea63d117d282_shape" bpmnElement="id-217f7941-e5ca-447e-b97d-ea63d117d282"><di:waypoint x="877.5" y="790" /><di:waypoint x="891" y="791" /><bpmndi:BPMNLabel><dc:Bounds x="834.25" y="778.4781420356537" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-28ae61ce-daf5-41ca-8cee-5e7c50e13326_shape" bpmnElement="id-28ae61ce-daf5-41ca-8cee-5e7c50e13326"><di:waypoint x="385" y="445" /><di:waypoint x="414" y="445" /><bpmndi:BPMNLabel><dc:Bounds x="349.5" y="433" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-5fc6b16c-4fe4-4f29-9a77-fa1c65cce5ab_shape" bpmnElement="id-5fc6b16c-4fe4-4f29-9a77-fa1c65cce5ab"><di:waypoint x="160" y="470" /><di:waypoint x="160" y="511" /><di:waypoint x="216" y="511" /><bpmndi:BPMNLabel><dc:Bounds x="138" y="499" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c31fbb43-eea1-4959-bd29-12f68985ebe0_shape" bpmnElement="id-c31fbb43-eea1-4959-bd29-12f68985ebe0"><di:waypoint x="731" y="446" /><di:waypoint x="792" y="446" /><bpmndi:BPMNLabel><dc:Bounds x="711.5" y="434" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-d75637c3-a0da-4e9d-be91-becbb62c9487_shape" bpmnElement="id-d75637c3-a0da-4e9d-be91-becbb62c9487"><di:waypoint x="720" y="180" /><di:waypoint x="720" y="406" /><bpmndi:BPMNLabel><dc:Bounds x="670" y="265" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-e16b296f-c7ba-4a99-9ab5-255dedcb5a0d_shape" bpmnElement="id-e16b296f-c7ba-4a99-9ab5-255dedcb5a0d"><di:waypoint x="464" y="82" /><di:waypoint x="464" y="160" /><di:waypoint x="390" y="160" /><di:waypoint x="390" y="210" /><di:waypoint x="68" y="210" /><di:waypoint x="68" y="426.5" /><bpmndi:BPMNLabel><dc:Bounds x="179" y="182" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-8afdc5e0-0df9-4061-89a6-79c946e209eb_shape" bpmnElement="id-8afdc5e0-0df9-4061-89a6-79c946e209eb"><di:waypoint x="464" y="485" /><di:waypoint x="464" y="630" /><di:waypoint x="58" y="630" /><di:waypoint x="58" y="692.5" /><bpmndi:BPMNLabel><dc:Bounds x="211" y="602" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-50f5df8d-bd6c-4f6d-83aa-d361cb9674ee_shape" bpmnElement="id-50f5df8d-bd6c-4f6d-83aa-d361cb9674ee"><di:waypoint x="414" y="246" /><di:waypoint x="68" y="246" /><di:waypoint x="68" y="426.5" /><bpmndi:BPMNLabel><dc:Bounds x="191" y="218" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-a342f703-d459-4620-899d-35ef8b51d635_shape" bpmnElement="id-a342f703-d459-4620-899d-35ef8b51d635"><di:waypoint x="643" y="673" /><di:waypoint x="643" y="560" /><di:waypoint x="578" y="560" /><di:waypoint x="578" y="463.5" /><bpmndi:BPMNLabel><dc:Bounds x="593" y="604.5" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-27d27b8c-ec67-40f4-a7fb-3333e92dc2ef_shape" bpmnElement="id-27d27b8c-ec67-40f4-a7fb-3333e92dc2ef"><di:waypoint x="585.5" y="445.5" /><di:waypoint x="595" y="445" /><di:waypoint x="631" y="445" /><bpmndi:BPMNLabel><dc:Bounds x="563" y="433" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-66930d3c-f25c-4b48-adbc-497a3aba1b0d_shape" bpmnElement="id-66930d3c-f25c-4b48-adbc-497a3aba1b0d"><di:waypoint x="160" y="420" /><di:waypoint x="160" y="377" /><di:waypoint x="216" y="377" /><bpmndi:BPMNLabel><dc:Bounds x="138" y="365" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-b52c65c8-96a1-470a-8c37-ef6c86af8748_shape" bpmnElement="id-b52c65c8-96a1-470a-8c37-ef6c86af8748"><di:waypoint x="316" y="377" /><di:waypoint x="370" y="377" /><di:waypoint x="370" y="420" /><bpmndi:BPMNLabel><dc:Bounds x="293" y="365" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-2e05406f-b45f-42f8-82a0-2e31f263a9e5_shape" bpmnElement="id-2e05406f-b45f-42f8-82a0-2e31f263a9e5"><di:waypoint x="570" y="427.5" /><di:waypoint x="570" y="256" /><bpmndi:BPMNLabel><dc:Bounds x="520" y="329.75" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c8772b34-7f77-40ef-bc0d-57c887650b35_shape" bpmnElement="id-c8772b34-7f77-40ef-bc0d-57c887650b35"><di:waypoint x="691" y="486" /><di:waypoint x="691" y="567" /><di:waypoint x="783" y="567" /><di:waypoint x="783" y="675" /><bpmndi:BPMNLabel><dc:Bounds x="733" y="593" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-bd9fa9eb-204c-4cc2-a27b-a93cd6061a20_shape" bpmnElement="id-bd9fa9eb-204c-4cc2-a27b-a93cd6061a20"><di:waypoint x="892" y="447" /><di:waypoint x="928" y="447" /><bpmndi:BPMNLabel><dc:Bounds x="860" y="435" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-95c969b2-d74a-4ee8-8d2a-b5458d49f7a3_shape" bpmnElement="id-95c969b2-d74a-4ee8-8d2a-b5458d49f7a3"><di:waypoint x="514" y="445" /><di:waypoint x="549.5" y="445" /><bpmndi:BPMNLabel><dc:Bounds x="481.75" y="433" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-40edced3-c3b5-4ac4-bb1b-35acde76e514_shape" bpmnElement="id-40edced3-c3b5-4ac4-bb1b-35acde76e514"><di:waypoint x="316" y="511" /><di:waypoint x="370" y="511" /><di:waypoint x="370" y="470" /><bpmndi:BPMNLabel><dc:Bounds x="293" y="499" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-5eccee4b-009d-44e7-9c2c-03e61e9ee5ef_shape" bpmnElement="id-5eccee4b-009d-44e7-9c2c-03e61e9ee5ef"><di:waypoint x="1028" y="447" /><di:waypoint x="1033" y="446" /><di:waypoint x="1069.5" y="446" /><bpmndi:BPMNLabel><dc:Bounds x="1001.25" y="434" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-c2e57896-49a7-4917-8a05-f8838d19f8f0_shape" bpmnElement="id-c2e57896-49a7-4917-8a05-f8838d19f8f0"><di:waypoint x="1092" y="697" /><di:waypoint x="1092" y="540" /><di:waypoint x="842" y="540" /><di:waypoint x="842" y="487" /><bpmndi:BPMNLabel><dc:Bounds x="917" y="512" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge><bpmndi:BPMNEdge id="id-07de7876-2027-4c71-9e5b-b4a3547b5a68_shape" bpmnElement="id-07de7876-2027-4c71-9e5b-b4a3547b5a68"><di:waypoint x="75.5" y="444.5" /><di:waypoint x="85" y="444" /><di:waypoint x="125" y="444" /><bpmndi:BPMNLabel><dc:Bounds x="55" y="432" width="100" height="40" /></bpmndi:BPMNLabel></bpmndi:BPMNEdge></bpmndi:BPMNPlane></bpmndi:BPMNDiagram></bpmn2:definitions>`,ej="bpmn-10",eV="EV Scooter Hub",eQ="Motorists reserving scooter charging spaces via app, call centre, and charging partners.",eJ={id:ej,category:h.qB.bpmn,data:{...h.vq,id:ej,title:eV,description:eQ,data:{data:eH,language:"bpmn"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ej}.svg`}},title:eV,description:eQ},eZ=`(defattrs :bg-green {:fill "#a0ffa0"})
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
(draw-bottom)`,e0="bytefield",e1=`${e0}-1`,e4="Byte Field",e2="Design network protocols, memory layouts, and similar binary structures.",e5={id:e1,category:h.qB[e0],data:{...h.vq,id:e1,title:e4,description:e2,data:{data:eZ,language:e0},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${e1}.svg`}},title:e4,description:e2},e9=`(draw-column-headers)
(draw-box "Version" {:span 1})
(draw-box "Type" {:span 1})
(draw-box "Length" {:span 2})
(draw-related-boxes [0x00 0x01 0x02 0x03 0x04 0x05 0x06 0x07])
(draw-box "Checksum" {:span 2})
(draw-gap "Payload")
(draw-bottom)`,e3="bytefield",e8=`${e3}-2`,e7="Simple Protocol Header",e6="Basic packet header with column headers, multi-byte fields, related boxes, and a variable payload section.",ae={id:e8,category:h.qB[e3],data:{...h.vq,id:e8,title:e7,description:e6,data:{data:e9,language:e3},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${e8}.svg`}},title:e7,description:e6},aa=`(defattrs :src-port {:fill "#a0ffa0"})
(defattrs :dst-port {:fill "#ffffa0"})
(defattrs :seq {:fill "#a0fafa"})
(defattrs :flags {:fill "#ffb0a0"})

(draw-column-headers)
(draw-box "Source Port" [:src-port {:span 2}])
(draw-box "Dest Port" [:dst-port {:span 2}])
(draw-box "Sequence" [:seq {:span 4}])
(draw-box "Ack Number" [:seq {:span 4}])
(draw-box "Offset" {:span 1})
(draw-box "Flags" [:flags {:span 1}])
(draw-box "Window" {:span 2})
(draw-box "Checksum" {:span 2})
(draw-box "Urgent" {:span 2})
(draw-bottom)`,at="bytefield",ai=`${at}-3`,ad="TCP Header",an="Standard 20-byte TCP header layout with colored field groups using defattrs.",ao={id:ai,category:h.qB[at],data:{...h.vq,id:ai,title:ad,description:an,data:{data:aa,language:at},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ai}.svg`}},title:ad,description:an},al=`(draw-column-headers)
(draw-box "Address" {:span 4})
(draw-box "Size" {:span 2})
(draw-box 0 {:span 2})
(draw-gap "Variable-length data")
(draw-box nil :box-below)
(draw-box "Next Address" {:span 4})
(draw-box "Block Size" {:span 2})
(draw-gap "Optional extension" {:min-label-columns 6})
(draw-bottom)`,as="bytefield",ar=`${as}-4`,ac="Memory Layout",ap="Memory or buffer layout with address/size fields and variable-length sections using draw-gap.",am={id:ar,category:h.qB[as],data:{...h.vq,id:ar,title:ac,description:ap,data:{data:al,language:as},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ar}.svg`}},title:ac,description:ap},ab=`(defattrs :hdr {:fill "#e4b5f7"})
(defattrs :body {:fill "#a0fafa"})

(defn draw-group-label-header [span label]
  (draw-box (text label [:math {:font-size 12}]) {:span span :borders #{} :height 14}))

(draw-column-headers)
(draw-group-label-header 4 "Magic")
(draw-group-label-header 2 "Version")
(draw-group-label-header 2 "Type")
(draw-group-label-header 4 "Length")
(next-row 14)
(draw-box (hex-text 0xCAFEBABE 4 :bold) [:hdr {:span 4}])
(draw-box (hex-text 1 2 :bold) [:hdr {:span 2}])
(draw-box (hex-text 0x0A 2 :bold) [:hdr {:span 2}])
(draw-box (hex-text 256 4 :bold) [:hdr {:span 4}])
(draw-gap "Payload" {:min-label-columns 4})
(draw-bottom)`,ag="bytefield",af=`${ag}-5`,ah="Nested Structure",au="Structured header with group labels, hex-text for numeric fields, and defattrs for styling.",ay={id:af,category:h.qB[ag],data:{...h.vq,id:af,title:ah,description:au,data:{data:ab,language:ag},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${af}.svg`}},title:ah,description:au},aw=`@startuml
!include C4_Context.puml

LAYOUT_WITH_LEGEND()

title System Context diagram for Internet Banking System

Person(customer, "Personal Banking Customer", "A customer of the bank, with personal bank accounts.")
System(banking_system, "Internet Banking System", "Allows customers to view information about their bank accounts, and make payments.")

System_Ext(mail_system, "E-mail system", "The internal Microsoft Exchange e-mail system.")
System_Ext(mainframe, "Mainframe Banking System", "Stores all of the core banking information about customers, accounts, transactions, etc.")

Rel(customer, banking_system, "Uses")
Rel_Back(customer, mail_system, "Sends e-mails to")
Rel_Neighbor(banking_system, mail_system, "Sends e-mails", "SMTP")
Rel(banking_system, mainframe, "Uses")
@enduml`,ax="c4plantuml-1",av="Context Diagram",aB="Sample C4 Context diagram for an Internet Banking System.",ak={id:ax,category:{...h.qB.plantuml,documentation:"https://c4model.com/#coreDiagrams"},data:{...h.vq,id:ax,title:av,description:aB,data:{data:aw,language:"c4plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ax}.svg`}},title:av,description:aB},aP=`@startuml
!include C4_Container.puml
LAYOUT_WITH_LEGEND()

title Container diagram for Internet Banking System

Person(customer, Customer, "A customer of the bank, with personal bank accounts")

System_Boundary(c1, "Internet Banking") {
    Container(web_app, "Web Application", "Java, Spring MVC", "Delivers the static content and the Internet banking SPA")
    Container(spa, "Single-Page App", "JavaScript, Angular", "Provides all the Internet banking functionality to customers via their web browser")
    Container(mobile_app, "Mobile App", "C#, Xamarin", "Provides a limited subset of the Internet banking functionality to customers via their mobile device")
    ContainerDb(database, "Database", "SQL Database", "Stores user registration information, hashed auth credentials, access logs, etc.")
    Container(backend_api, "API Application", "Java, Docker Container", "Provides Internet banking functionality via API")
}

System_Ext(email_system, "E-Mail System", "The internal Microsoft Exchange system")
System_Ext(banking_system, "Mainframe Banking System", "Stores all of the core banking information about customers, accounts, transactions, etc.")

Rel(customer, web_app, "Uses", "HTTPS")
Rel(customer, spa, "Uses", "HTTPS")
Rel(customer, mobile_app, "Uses")

Rel_Neighbor(web_app, spa, "Delivers")
Rel(spa, backend_api, "Uses", "async, JSON/HTTPS")
Rel(mobile_app, backend_api, "Uses", "async, JSON/HTTPS")
Rel_Back_Neighbor(database, backend_api, "Reads from and writes to", "sync, JDBC")

Rel_Back(customer, email_system, "Sends e-mails to")
Rel_Back(email_system, backend_api, "Sends e-mails using", "sync, SMTP")
Rel_Neighbor(backend_api, banking_system, "Uses", "sync/async, XML/HTTPS")
@enduml`,aS="c4plantuml-2",aN="Container Diagram",aM="Sample C4 Container diagram for an Internet Banking System.",aC={id:aS,category:{...h.qB.plantuml,documentation:"https://c4model.com/#coreDiagrams"},data:{...h.vq,id:aS,title:aN,description:aM,data:{data:aP,language:"c4plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${aS}.svg`}},title:aN,description:aM},aR=`@startuml
!include C4_Component.puml

LAYOUT_WITH_LEGEND()

title Component diagram for Internet Banking System - API Application

Container(spa, "Single Page Application", "javascript and angular", "Provides all the internet banking functionality to customers via their web browser.")
Container(ma, "Mobile App", "Xamarin", "Provides a limited subset ot the internet banking functionality to customers via their mobile mobile device.")
ContainerDb(db, "Database", "Relational Database Schema", "Stores user registration information, hashed authentication credentials, access logs, etc.")
System_Ext(mbs, "Mainframe Banking System", "Stores all of the core banking information about customers, accounts, transactions, etc.")

Container_Boundary(api, "API Application") {
    Component(sign, "Sign In Controller", "MVC Rest Controller", "Allows users to sign in to the internet banking system")
    Component(accounts, "Accounts Summary Controller", "MVC Rest Controller", "Provides customers with a summary of their bank accounts")
    Component(security, "Security Component", "Spring Bean", "Provides functionality related to singing in, changing passwords, etc.")
    Component(mbsfacade, "Mainframe Banking System Facade", "Spring Bean", "A facade onto the mainframe banking system.")

    Rel(sign, security, "Uses")
    Rel(accounts, mbsfacade, "Uses")
    Rel(security, db, "Read & write to", "JDBC")
    Rel(mbsfacade, mbs, "Uses", "XML/HTTPS")
}

Rel(spa, sign, "Uses", "JSON/HTTPS")
Rel(spa, accounts, "Uses", "JSON/HTTPS")

Rel(ma, sign, "Uses", "JSON/HTTPS")
Rel(ma, accounts, "Uses", "JSON/HTTPS")
@enduml`,aE="c4plantuml-3",aL="API Component Diagram",a_="Sample C4 Component diagram for an Internet Banking System API.",aD={id:aE,category:{...h.qB.plantuml,documentation:"https://c4model.com/#coreDiagrams"},data:{...h.vq,id:aE,title:aL,description:a_,data:{data:aR,language:"c4plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${aE}.svg`}},title:aL,description:a_},aF=`costumes: {
    shape: sql_table
    id: int {constraint: primary_key}
    silliness: int
    monster: int
    last_updated: timestamp
  }

  monsters: {
    shape: sql_table
    id: int {constraint: primary_key}
    movie: string
    weight: int
    last_updated: timestamp
  }

  costumes.monster -> monsters.id
`,az="d2-1",aq="SQL Schema Diagram",aI="Show the structure of a SQL database, including the tables, columns, and relationships.",aA={id:az,category:h.qB.d2,data:{...h.vq,id:az,title:aq,description:aI,data:{data:aF,language:"d2"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${az}.svg`}},title:aq,description:aI},aG=`D2 Parser: {
  shape: class

  +reader: io.RuneReader
  # Default visibility is + so no need to specify.
  readerPos: d2ast.Position

  # Private field.
  -lookahead: "[]rune"

  # Escape the # to prevent being parsed as comment
  # lookaheadPos: d2ast.Position
  # Or just wrap in quotes
  "#peekn(n int)": (s string, eof bool)

  +peek(): (r rune, eof bool)
  rewind()
  commit()
}`,aT="d2-2",a$="UML Class Diagram",aW="Show the data structure and methods of a class, including the fields, methods, and relationships.",aK={id:aT,category:h.qB.d2,data:{...h.vq,id:aT,title:a$,description:aW,data:{data:aG,language:"d2"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${aT}.svg`}},title:a$,description:aW},aY=`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/icons`,aX=`timeline mixer: "" {
  explanation: |md
    ## **Timeline mixer**
    - Inject ads, who-to-follow, onboarding
    - Conversation module
    - Cursoring,pagination
    - Tweat deduplication
    - Served data logging
  |
}
People discovery: "People discovery \\nservice"
admixer: Ad mixer {
  style.fill: "#c1a2f3"
}

onboarding service: "Onboarding \\nservice"
timeline mixer -> People discovery
timeline mixer -> onboarding service
timeline mixer -> admixer
container0: "" {
  graphql
  comment
  tlsapi
}
container0.graphql: GraphQL\\nFederated Strato Column {
  shape: image
  icon: ${aY}/graphql.svg
}
container0.comment: |md
  ## Tweet/user content hydration, visibility filtering
|
container0.tlsapi: TLS-API (being deprecated)
container0.graphql -> timeline mixer
timeline mixer <- container0.tlsapi
twitter fe: "Twitter Frontend " {
  icon: ${aY}/twitter.svg
  shape: image
}
twitter fe -> container0.graphql: iPhone web
twitter fe -> container0.tlsapi: HTTP Android
web: Web {
  icon: ${aY}/azure-app-service-domains.svg
  shape: image
}

Iphone: {
  icon: ${aY}/apple.svg
  shape: image
}
Android: {
  icon: ${aY}/android.svg
  shape: image
}

web -> twitter fe
timeline scorer: "Timeline\\nScorer" {
  style.fill: "#ffdef1"
}
home ranker: Home Ranker

timeline service: Timeline Service
timeline mixer -> timeline scorer: Thrift RPC
timeline mixer -> home ranker: {
  style.stroke-dash: 4
  style.stroke: "#000E3D"
}
timeline mixer -> timeline service
home mixer: Home mixer {
  # style.fill: "#c1a2f3"
}
container0.graphql -> home mixer: {
  style.stroke-dash: 4
  style.stroke: "#000E3D"
}
home mixer -> timeline scorer
home mixer -> home ranker: {
  style.stroke-dash: 4
  style.stroke: "#000E3D"
}
home mixer -> timeline service
manhattan 2: Manhattan
gizmoduck: Gizmoduck
socialgraph: Social graph
tweetypie: Tweety Pie
home mixer -> manhattan 2
home mixer -> gizmoduck
home mixer -> socialgraph
home mixer -> tweetypie
Iphone -> twitter fe
Android -> twitter fe
prediction service2: Prediction Service {
  shape: image
  icon: ${aY}/tensorflow.svg
}
home scorer: Home Scorer {
  style.fill: "#ffdef1"
}
manhattan: Manhattan
memcache: Memcache {
  icon: ${aY}/memcached.svg
}

fetch: Fetch {
  style.multiple: true
  shape: step
}

feature: Feature {
  style.multiple: true
  shape: step
}
scoring: Scoring {
  style.multiple: true
  shape: step
}
fetch -> feature
feature -> scoring

prediction service: Prediction Service {
  shape: image
  icon: ${aY}/tensorflow.svg
}
scoring -> prediction service
fetch -> container2.crmixer

home scorer -> manhattan: ""

home scorer -> memcache: ""
home scorer -> prediction service2
home ranker -> home scorer
home ranker -> container2.crmixer: Candidate Fetch
container2: "" {
  style.stroke: "#000E3D"
  style.fill: "#ffffff"
  crmixer: CrMixer {
    style.fill: "#F7F8FE"
  }
  earlybird: EarlyBird
  utag: Utag
  space: Space
  communities: Communities
}
etc: ...etc

home scorer -> etc: Feature Hydration

feature -> manhattan
feature -> memcache
feature -> etc: Candidate sources`,aO="d2-3",aU="Architecture Diagram",aH="Visualize the structure of a software system, including the components, connections, and relationships.",aj={id:aO,category:h.qB.d2,data:{...h.vq,id:aO,title:aU,description:aH,data:{data:aX,language:"d2"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${aO}.svg`}},title:aU,description:aH},aV=`api sequence: {
  shape: sequence_diagram
  client
  api
  db

  client -> api: GET /users
  api -> db: SELECT * FROM users
  db -> api: rows
  api -> client: 200 OK
}`,aQ="d2-4",aJ="Sequence Diagram",aZ="Sequence diagram with actors and messages; order of definition sets visual order.",a0={id:aQ,category:h.qB.d2,data:{...h.vq,id:aQ,title:aJ,description:aZ,data:{data:aV,language:"d2"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${aQ}.svg`}},title:aJ,description:aZ},a1=`Start: Begin {
  shape: oval
  style.fill: "#e8f5e9"
}
Process: Do work {
  shape: hexagon
  style.fill: "#e3f2fd"
}
Decision: Check {
  shape: diamond
  style.fill: "#fff3e0"
}
Step1: First step {
  shape: step
}
Step2: Second step {
  shape: step
}
End: Done {
  shape: circle
  style.fill: "#ffebee"
}

Start -> Process -> Decision
Decision -> Step1: yes
Decision -> End: no
Step1 -> Step2 -> Process`,a4="d2-5",a2="Shape Variations",a5="Oval, hexagon, diamond, circle, and step shapes with fill styling.",a9={id:a4,category:h.qB.d2,data:{...h.vq,id:a4,title:a2,description:a5,data:{data:a1,language:"d2"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${a4}.svg`}},title:a2,description:a5},a3=`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/icons`,a8=`services: "" {
  api: API Server {
    icon: ${a3}/aws-ec2.svg
    shape: image
  }
  db: Database {
    icon: ${a3}/aws-rds.svg
    shape: image
  }
  cache: Cache {
    icon: ${a3}/aws-elasticache.svg
    shape: image
  }
  api -> db: query
  api -> cache: get
}

client: Client
client -> services.api: request`,a7="d2-6",a6="Containers & Icons",te="Nested containers with icon URLs and shape: image for icon-only nodes.",ta={id:a7,category:h.qB.d2,data:{...h.vq,id:a7,title:a6,description:te,data:{data:a8,language:"d2"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${a7}.svg`}},title:a6,description:te},tt=`Table follows {
  following_user_id integer
  followed_user_id integer
  created_at timestamp
}

Table users {
  id integer [primary key]
  username varchar
  role varchar
  created_at timestamp
}

Table posts {
  id integer [primary key]
  title varchar
  body text [note: 'Content of the post']
  user_id integer
  status varchar
  created_at timestamp
}

Ref: posts.user_id > users.id // many-to-one

Ref: users.id < follows.following_user_id

Ref: users.id < follows.followed_user_id`,ti="dbml",td=`${ti}-1`,tn="Social media database",to="A simple database schema for a social media platform.",tl={id:td,category:h.qB[ti],data:{...h.vq,id:td,title:tn,description:to,data:{data:tt,language:ti},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${td}.svg`}},title:tn,description:to},ts=`Table suppliers {
  id int [pk, increment]
  name varchar
  contact_email varchar
}

Table products {
  id int [pk, increment]
  name varchar
  supplier_id int
  price decimal
  stock int
}

Table inventory_log {
  id int [pk, increment]
  product_id int
  quantity int
  change_date datetime
}

Ref: products.supplier_id > suppliers.id
Ref: inventory_log.product_id > products.id`,tr="dbml",tc=`${tr}-2`,tp="Inventory management",tm="A simple database schema for an inventory management system.",tb={id:tc,category:h.qB[tr],data:{...h.vq,id:tc,title:tp,description:tm,data:{data:ts,language:tr},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${tc}.svg`}},title:tp,description:tm},tg=`Table ecommerce_merchants {
  id int
  country_code int
  merchant_name varchar
  created_at varchar
  admin_id int

  Indexes {
    (id, country_code) [pk]
  }
}

Table users {
  id int [pk, increment]
  full_name varchar
  created_at timestamp
  country_code int
}

Table countries {
  code int [pk]
  name varchar
  continent_name varchar
}

Table ecommerce_order_items {
  order_id int
  product_id int
  quantity int [default: 1]
}

Table ecommerce_orders {
  id int [pk]
  user_id int [not null, unique]
  status varchar
  created_at varchar
}

Enum ecommerce_products_status {
  out_of_stock
  in_stock
  running_low
}

Table ecommerce_products {
  id int [pk]
  name varchar
  merchant_id int [not null]
  price int
  status ecommerce_products_status
  created_at datetime [default: \`now()\`]

  Indexes {
    (merchant_id, status) [name: 'product_status']
    id [unique]
  }
}

Table ecommerce_product_tags {
  id int [pk]
  name varchar
}

Table ecommerce_merchant_periods {
  id int [pk]
  merchant_id int
  country_code int
  start_date datetime
  end_date datetime
}

Ref: users.country_code > countries.code
Ref: ecommerce_merchants.country_code > countries.code
Ref: ecommerce_merchants.admin_id > users.id
Ref: ecommerce_order_items.order_id > ecommerce_orders.id
Ref: ecommerce_order_items.product_id > ecommerce_products.id
Ref: ecommerce_products.merchant_id > ecommerce_merchants.id
Ref: ecommerce_merchant_periods.merchant_id > ecommerce_merchants.id
Ref: ecommerce_merchant_periods.country_code > ecommerce_merchants.country_code
`,tf="dbml",th=`${tf}-3`,tu="E-commerce database",ty="A simplified database schema for an e-commerce platform.",tw={id:th,category:h.qB[tf],data:{...h.vq,id:th,title:tu,description:ty,data:{data:tg,language:tf},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${th}.svg`}},title:tu,description:ty},tx="dbml";h.qB[tx],h.vq,h.vq.metaData,(0,o.Rk)();let tv="dbml";h.qB[tv],h.vq,h.vq.metaData,(0,o.Rk)();let tB=`<mxfile host="app.diagrams.net" agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36" version="28.2.7">
  <diagram name="Page-1" id="kMybgzbb-90DF3X2COW0">
    <mxGraphModel dx="1334" dy="1164" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="0" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="gopseGetYKLD6zI4RpsX-162" value="" style="edgeStyle=none;rounded=0;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;endArrow=classic;endFill=1;jettySize=auto;orthogonalLoop=1;strokeColor=#2F5B7C;strokeWidth=3;fontFamily=Helvetica;fontSize=16;fontColor=#23445D;spacing=5;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-166" target="gopseGetYKLD6zI4RpsX-181">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-163" value="" style="edgeStyle=none;rounded=0;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;endArrow=classic;endFill=1;jettySize=auto;orthogonalLoop=1;strokeColor=#2F5B7C;strokeWidth=3;fontFamily=Helvetica;fontSize=16;fontColor=#23445D;spacing=5;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-166" target="gopseGetYKLD6zI4RpsX-188">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-164" value="" style="edgeStyle=none;rounded=0;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;endArrow=classic;endFill=1;jettySize=auto;orthogonalLoop=1;strokeColor=#2F5B7C;strokeWidth=3;fontFamily=Helvetica;fontSize=16;fontColor=#23445D;spacing=5;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-166" target="gopseGetYKLD6zI4RpsX-177">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-165" value="" style="edgeStyle=none;rounded=0;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;endArrow=classic;endFill=1;jettySize=auto;orthogonalLoop=1;strokeColor=#2F5B7C;strokeWidth=3;fontFamily=Helvetica;fontSize=16;fontColor=#23445D;spacing=5;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-166" target="gopseGetYKLD6zI4RpsX-170">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-166" value="Advertising" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#2F5B7C;fontFamily=Helvetica;fontSize=16;fontColor=#FFFFFF;align=center;fontStyle=1;spacing=5;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="501" y="350" width="150" height="70" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-167" value="" style="edgeStyle=none;rounded=1;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;jettySize=auto;orthogonalLoop=1;strokeColor=#E85642;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;fontStyle=1;fillColor=#b0e3e6;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-170" target="gopseGetYKLD6zI4RpsX-173">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-168" value="" style="edgeStyle=none;rounded=1;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;jettySize=auto;orthogonalLoop=1;strokeColor=#E85642;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;fontStyle=1;fillColor=#b0e3e6;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-170" target="gopseGetYKLD6zI4RpsX-172">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-169" value="" style="edgeStyle=none;rounded=1;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;jettySize=auto;orthogonalLoop=1;strokeColor=#E85642;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;fontStyle=1;fillColor=#b0e3e6;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-170" target="gopseGetYKLD6zI4RpsX-171">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-170" value="Embassy" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#e85642;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=1;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="221" y="355" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-171" value="Theories" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#f08e81;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=0;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="71" y="474" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-172" value="Appeal" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#f08e81;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=0;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="20" y="355" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-173" value="Layout" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#f08e81;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=0;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="71" y="224" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-174" value="" style="edgeStyle=none;rounded=0;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;endArrow=classic;endFill=1;jettySize=auto;orthogonalLoop=1;strokeColor=#1699D3;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-177" target="gopseGetYKLD6zI4RpsX-180">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-175" value="" style="edgeStyle=none;rounded=0;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;endArrow=classic;endFill=1;jettySize=auto;orthogonalLoop=1;strokeColor=#1699D3;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-177" target="gopseGetYKLD6zI4RpsX-179">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-176" value="" style="edgeStyle=none;rounded=0;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;endArrow=classic;endFill=1;jettySize=auto;orthogonalLoop=1;strokeColor=#1699D3;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-177" target="gopseGetYKLD6zI4RpsX-178">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-177" value="Organization" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#1699d3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=1;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="501" y="540" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-178" value="Content" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#64bbe2;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="701" y="620" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-179" value="Budget" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#64bbe2;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="501" y="686" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-180" value="Analysis" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#64bbe2;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="301" y="620" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-181" value="Marketing" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#F08705;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=1;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="501" y="170" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-182" value="Aims&lt;br&gt;" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#f5af58;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="701" y="80" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-183" value="" style="edgeStyle=none;rounded=0;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;endArrow=classic;endFill=1;jettySize=auto;orthogonalLoop=1;strokeColor=#F08705;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-181" target="gopseGetYKLD6zI4RpsX-182">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-184" value="Instruments" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#f5af58;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="501" y="20" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-185" value="" style="edgeStyle=none;rounded=0;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;endArrow=classic;endFill=1;jettySize=auto;orthogonalLoop=1;strokeColor=#F08705;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-181" target="gopseGetYKLD6zI4RpsX-184">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-186" value="Segmentation" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#f5af58;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="301" y="80" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-187" value="" style="edgeStyle=none;rounded=0;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;endArrow=classic;endFill=1;jettySize=auto;orthogonalLoop=1;strokeColor=#F08705;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-181" target="gopseGetYKLD6zI4RpsX-186">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-188" value="Communication" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#12aab5;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=1;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="801" y="354.9999999999999" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-189" value="Events" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#61c6ce;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=0;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="881" y="494" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-190" value="" style="edgeStyle=none;rounded=1;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;jettySize=auto;orthogonalLoop=1;strokeColor=#12AAB5;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;fontStyle=1;fillColor=#b0e3e6;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-188" target="gopseGetYKLD6zI4RpsX-189">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-191" value="Media" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#61c6ce;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=0;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="1011" y="404" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-192" value="" style="edgeStyle=none;rounded=1;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;jettySize=auto;orthogonalLoop=1;strokeColor=#12AAB5;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;fontStyle=1;fillColor=#b0e3e6;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-188" target="gopseGetYKLD6zI4RpsX-191">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-193" value="Sponsoring" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#61c6ce;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=0;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="1011" y="294" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-194" value="" style="edgeStyle=none;rounded=1;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;jettySize=auto;orthogonalLoop=1;strokeColor=#12AAB5;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;fontStyle=1;fillColor=#b0e3e6;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-188" target="gopseGetYKLD6zI4RpsX-193">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-195" value="PR" style="rounded=1;whiteSpace=wrap;html=1;shadow=0;labelBackgroundColor=none;strokeColor=none;strokeWidth=3;fillColor=#61c6ce;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;align=center;spacing=5;fontStyle=0;arcSize=7;perimeterSpacing=2;" vertex="1" parent="1">
          <mxGeometry x="881" y="214" width="150" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-196" value="" style="edgeStyle=none;rounded=1;jumpStyle=none;html=1;shadow=0;labelBackgroundColor=none;startArrow=none;startFill=0;jettySize=auto;orthogonalLoop=1;strokeColor=#12AAB5;strokeWidth=3;fontFamily=Helvetica;fontSize=14;fontColor=#FFFFFF;spacing=5;fontStyle=1;fillColor=#b0e3e6;startSize=8;endSize=8;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-188" target="gopseGetYKLD6zI4RpsX-195">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,tk="drawio",tP=`${tk}-1`,tS="Advertising Mindmap",tN="A mindmap diagram showing advertising strategy components including marketing, organization, communication, and embassy",tM={id:tP,category:h.qB[tk],data:{...h.vq,id:tP,title:tS,description:tN,data:{data:tB,language:tk},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${tP}.svg`}},title:tS,description:tN},tC=`<mxfile host="app.diagrams.net" agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36" version="28.2.7">
  <diagram name="Page-1" id="kMybgzbb-90DF3X2COW0">
    <mxGraphModel dx="1334" dy="1164" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="gopseGetYKLD6zI4RpsX-99" value="" style="html=1;shadow=0;dashed=0;align=center;verticalAlign=middle;shape=mxgraph.arrows2.arrow;dy=0.6;dx=40;direction=north;notch=0;strokeWidth=2;fillColor=#CCCCCC;fontSize=14;fontColor=#000000;strokeColor=none;" vertex="1" parent="1">
          <mxGeometry x="125" y="560" width="160" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-100" value="2017" style="verticalLabelPosition=bottom;verticalAlign=top;html=1;shape=mxgraph.infographic.shadedCube;isoAngle=15;fillColor=#10739E;strokeColor=none;fontFamily=Helvetica;fontSize=20;align=center;strokeWidth=2;" vertex="1" parent="1">
          <mxGeometry x="145" y="410" width="120" height="110" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-101" value="2018" style="verticalLabelPosition=bottom;verticalAlign=top;html=1;shape=mxgraph.infographic.shadedCube;isoAngle=15;fillColor=#F2931E;strokeColor=none;fontFamily=Helvetica;fontSize=20;align=center;strokeWidth=2;" vertex="1" parent="1">
          <mxGeometry x="345" y="380" width="120" height="140" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-102" value="2019" style="verticalLabelPosition=bottom;verticalAlign=top;html=1;shape=mxgraph.infographic.shadedCube;isoAngle=15;fillColor=#AE4132;strokeColor=none;fontFamily=Helvetica;fontSize=20;align=center;strokeWidth=2;" vertex="1" parent="1">
          <mxGeometry x="545" y="330" width="120" height="190" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-103" value="2020" style="verticalLabelPosition=bottom;verticalAlign=top;html=1;shape=mxgraph.infographic.shadedCube;isoAngle=15;fillColor=#23445D;strokeColor=none;fontFamily=Helvetica;fontSize=20;align=center;strokeWidth=2;" vertex="1" parent="1">
          <mxGeometry x="745" y="239.9999999999999" width="120" height="280" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-104" value="2021" style="verticalLabelPosition=bottom;verticalAlign=top;html=1;shape=mxgraph.infographic.shadedCube;isoAngle=15;fillColor=#12AAB5;strokeColor=none;fontFamily=Helvetica;fontSize=20;align=center;strokeWidth=2;" vertex="1" parent="1">
          <mxGeometry x="945" y="149.99999999999986" width="120" height="370" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-105" value="&lt;h1&gt;Heading&lt;/h1&gt;&lt;p&gt;Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.&lt;/p&gt;" style="text;html=1;spacing=5;spacingTop=-20;whiteSpace=wrap;overflow=hidden;strokeWidth=2;fillColor=none;gradientColor=none;fontSize=14;align=center;" vertex="1" parent="1">
          <mxGeometry x="70" y="620" width="270" height="140" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-106" value="&lt;h1&gt;Heading&lt;/h1&gt;&lt;p&gt;Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.&lt;/p&gt;" style="text;html=1;spacing=5;spacingTop=-20;whiteSpace=wrap;overflow=hidden;strokeWidth=2;fillColor=none;gradientColor=none;fontSize=14;align=center;" vertex="1" parent="1">
          <mxGeometry x="267" y="170" width="270" height="140" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-107" value="&lt;h1&gt;Heading&lt;/h1&gt;&lt;p&gt;Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.&lt;/p&gt;" style="text;html=1;spacing=5;spacingTop=-20;whiteSpace=wrap;overflow=hidden;strokeWidth=2;fillColor=none;gradientColor=none;fontSize=14;align=center;" vertex="1" parent="1">
          <mxGeometry x="471" y="620" width="270" height="140" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-108" value="&lt;h1&gt;Heading&lt;/h1&gt;&lt;p&gt;Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.&lt;/p&gt;" style="text;html=1;spacing=5;spacingTop=-20;whiteSpace=wrap;overflow=hidden;strokeWidth=2;fillColor=none;gradientColor=none;fontSize=14;align=center;" vertex="1" parent="1">
          <mxGeometry x="871" y="620" width="270" height="140" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-109" value="&lt;h1&gt;Heading&lt;/h1&gt;&lt;p&gt;Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.&lt;/p&gt;" style="text;html=1;spacing=5;spacingTop=-20;whiteSpace=wrap;overflow=hidden;strokeWidth=2;fillColor=none;gradientColor=none;fontSize=14;align=center;" vertex="1" parent="1">
          <mxGeometry x="665" y="20" width="270" height="140" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-110" value="" style="html=1;shadow=0;dashed=0;align=center;verticalAlign=middle;shape=mxgraph.arrows2.arrow;dy=0.6;dx=40;direction=north;notch=0;strokeWidth=2;fillColor=#CCCCCC;fontSize=14;fontColor=#000000;strokeColor=none;" vertex="1" parent="1">
          <mxGeometry x="526" y="560" width="160" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-111" value="" style="html=1;shadow=0;dashed=0;align=center;verticalAlign=middle;shape=mxgraph.arrows2.arrow;dy=0.6;dx=40;direction=north;notch=0;strokeWidth=2;fillColor=#CCCCCC;fontSize=14;fontColor=#000000;strokeColor=none;" vertex="1" parent="1">
          <mxGeometry x="926" y="560" width="160" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-112" value="" style="html=1;shadow=0;dashed=0;align=center;verticalAlign=middle;shape=mxgraph.arrows2.arrow;dy=0.6;dx=40;direction=north;notch=0;strokeWidth=2;fillColor=#CCCCCC;fontSize=14;fontColor=#000000;strokeColor=none;flipV=1;" vertex="1" parent="1">
          <mxGeometry x="327" y="305" width="160" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-113" value="" style="html=1;shadow=0;dashed=0;align=center;verticalAlign=middle;shape=mxgraph.arrows2.arrow;dy=0.6;dx=40;direction=north;notch=0;strokeWidth=2;fillColor=#CCCCCC;fontSize=14;fontColor=#000000;strokeColor=none;flipV=1;" vertex="1" parent="1">
          <mxGeometry x="725" y="160" width="160" height="60" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,tR="drawio",tE=`${tR}-2`,tL="Timeline Growth Chart",t_="A timeline diagram showing growth metrics from 2017 to 2021 with ascending bars",tD={id:tE,category:h.qB[tR],data:{...h.vq,id:tE,title:tL,description:t_,data:{data:tC,language:tR},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${tE}.svg`}},title:tL,description:t_},tF=`<mxfile host="app.diagrams.net" agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36" version="28.2.7">
  <diagram name="Page-1" id="kMybgzbb-90DF3X2COW0">
    <mxGraphModel dx="1067" dy="931" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="gopseGetYKLD6zI4RpsX-70" value="" style="whiteSpace=wrap;html=1;rounded=1;shadow=0;strokeWidth=8;fontSize=20;align=center;fillColor=#FED217;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="77" y="20" width="280" height="430" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-71" value="ATTRACT" style="text;html=1;strokeColor=none;fillColor=none;align=center;verticalAlign=middle;whiteSpace=wrap;rounded=0;shadow=0;fontSize=27;fontColor=#FFFFFF;fontStyle=1" vertex="1" parent="1">
          <mxGeometry x="77" y="40" width="280" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-72" value="Blog&lt;div&gt;Keywords&lt;/div&gt;&lt;div&gt;Social Media&lt;/div&gt;" style="text;html=1;strokeColor=none;fillColor=none;align=center;verticalAlign=middle;whiteSpace=wrap;rounded=0;shadow=0;fontSize=14;fontColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="77" y="340" width="280" height="90" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-73" value="" style="line;strokeWidth=2;html=1;rounded=0;shadow=0;fontSize=27;align=center;fillColor=none;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="97" y="100" width="240" height="10" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-74" value="" style="line;strokeWidth=2;html=1;rounded=0;shadow=0;fontSize=27;align=center;fillColor=none;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="97" y="320" width="240" height="10" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-75" value="STRANGERS" style="ellipse;whiteSpace=wrap;html=1;rounded=0;shadow=0;strokeWidth=6;fontSize=14;align=center;fillColor=#BFB4A9;strokeColor=#FFFFFF;fontColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="20" y="160" width="115" height="115" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-76" value="" style="html=1;shadow=0;dashed=0;align=center;verticalAlign=middle;shape=mxgraph.arrows2.stylisedArrow;dy=0.6;dx=40;notch=15;feather=0.4;rounded=0;strokeWidth=1;fontSize=27;strokeColor=none;fillColor=#fff2cc;" vertex="1" parent="1">
          <mxGeometry x="167" y="188" width="100" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-77" value="" style="whiteSpace=wrap;html=1;rounded=1;shadow=0;strokeWidth=8;fontSize=20;align=center;fillColor=#FFC001;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="357" y="20" width="280" height="430" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-78" value="CONVERT" style="text;html=1;strokeColor=none;fillColor=none;align=center;verticalAlign=middle;whiteSpace=wrap;rounded=0;shadow=0;fontSize=27;fontColor=#FFFFFF;fontStyle=1" vertex="1" parent="1">
          <mxGeometry x="357" y="40" width="280" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-79" value="Forms&lt;div&gt;Calls-to-Action&lt;/div&gt;&lt;div&gt;Landing Pages&lt;/div&gt;" style="text;html=1;strokeColor=none;fillColor=none;align=center;verticalAlign=middle;whiteSpace=wrap;rounded=0;shadow=0;fontSize=14;fontColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="357" y="340" width="280" height="90" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-80" value="" style="line;strokeWidth=2;html=1;rounded=0;shadow=0;fontSize=27;align=center;fillColor=none;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="377" y="100" width="240" height="10" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-81" value="" style="line;strokeWidth=2;html=1;rounded=0;shadow=0;fontSize=27;align=center;fillColor=none;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="377" y="320" width="240" height="10" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-82" value="VISITORS" style="ellipse;whiteSpace=wrap;html=1;rounded=0;shadow=0;strokeWidth=6;fontSize=14;align=center;fillColor=#397DAA;strokeColor=#FFFFFF;fontColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="300" y="160" width="115" height="115" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-83" value="" style="html=1;shadow=0;dashed=0;align=center;verticalAlign=middle;shape=mxgraph.arrows2.stylisedArrow;dy=0.6;dx=40;notch=15;feather=0.4;rounded=0;strokeWidth=1;fontSize=27;strokeColor=none;fillColor=#fff2cc;" vertex="1" parent="1">
          <mxGeometry x="447" y="188" width="100" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-84" value="" style="whiteSpace=wrap;html=1;rounded=1;shadow=0;strokeWidth=8;fontSize=20;align=center;fillColor=#FFB001;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="637" y="20" width="280" height="430" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-85" value="CLOSE" style="text;html=1;strokeColor=none;fillColor=none;align=center;verticalAlign=middle;whiteSpace=wrap;rounded=0;shadow=0;fontSize=27;fontColor=#FFFFFF;fontStyle=1" vertex="1" parent="1">
          <mxGeometry x="637" y="40" width="280" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-86" value="Email&lt;div&gt;Signals&lt;/div&gt;&lt;div&gt;Workflows&lt;/div&gt;" style="text;html=1;strokeColor=none;fillColor=none;align=center;verticalAlign=middle;whiteSpace=wrap;rounded=0;shadow=0;fontSize=14;fontColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="637" y="340" width="280" height="90" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-87" value="" style="line;strokeWidth=2;html=1;rounded=0;shadow=0;fontSize=27;align=center;fillColor=none;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="657" y="100" width="240" height="10" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-88" value="" style="line;strokeWidth=2;html=1;rounded=0;shadow=0;fontSize=27;align=center;fillColor=none;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="657" y="320" width="240" height="10" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-89" value="LEADS" style="ellipse;whiteSpace=wrap;html=1;rounded=0;shadow=0;strokeWidth=6;fontSize=14;align=center;fillColor=#EF9353;strokeColor=#FFFFFF;fontColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="580" y="160" width="115" height="115" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-90" value="" style="html=1;shadow=0;dashed=0;align=center;verticalAlign=middle;shape=mxgraph.arrows2.stylisedArrow;dy=0.6;dx=40;notch=15;feather=0.4;rounded=0;strokeWidth=1;fontSize=27;strokeColor=none;fillColor=#fff2cc;" vertex="1" parent="1">
          <mxGeometry x="727" y="188" width="100" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-91" value="" style="whiteSpace=wrap;html=1;rounded=1;shadow=0;strokeWidth=8;fontSize=20;align=center;fillColor=#FE9900;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="917" y="20" width="280" height="430" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-92" value="DELIGHT" style="text;html=1;strokeColor=none;fillColor=none;align=center;verticalAlign=middle;whiteSpace=wrap;rounded=0;shadow=0;fontSize=27;fontColor=#FFFFFF;fontStyle=1" vertex="1" parent="1">
          <mxGeometry x="917" y="40" width="280" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-93" value="Events&lt;div&gt;Social Inbox&lt;/div&gt;&lt;div&gt;Smart Content&lt;/div&gt;" style="text;html=1;strokeColor=none;fillColor=none;align=center;verticalAlign=middle;whiteSpace=wrap;rounded=0;shadow=0;fontSize=14;fontColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="917" y="340" width="280" height="90" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-94" value="" style="line;strokeWidth=2;html=1;rounded=0;shadow=0;fontSize=27;align=center;fillColor=none;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="937" y="100" width="240" height="10" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-95" value="" style="line;strokeWidth=2;html=1;rounded=0;shadow=0;fontSize=27;align=center;fillColor=none;strokeColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="937" y="320" width="240" height="10" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-96" value="CUSTOMERS" style="ellipse;whiteSpace=wrap;html=1;rounded=0;shadow=0;strokeWidth=6;fontSize=14;align=center;fillColor=#68B85C;strokeColor=#FFFFFF;fontColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="860" y="160" width="115" height="115" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-97" value="" style="html=1;shadow=0;dashed=0;align=center;verticalAlign=middle;shape=mxgraph.arrows2.stylisedArrow;dy=0.6;dx=40;notch=15;feather=0.4;rounded=0;strokeWidth=1;fontSize=27;strokeColor=none;fillColor=#fff2cc;" vertex="1" parent="1">
          <mxGeometry x="1007" y="188" width="100" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-98" value="PROMOTERS" style="ellipse;whiteSpace=wrap;html=1;rounded=0;shadow=0;strokeWidth=6;fontSize=14;align=center;fillColor=#BF639A;strokeColor=#FFFFFF;fontColor=#FFFFFF;" vertex="1" parent="1">
          <mxGeometry x="1140" y="160" width="115" height="115" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,tz="drawio",tq=`${tz}-3`,tI="Customer Journey Process",tA="A process diagram showing customer journey from strangers to promoters through attract, convert, close, and delight stages",tG={id:tq,category:h.qB[tz],data:{...h.vq,id:tq,title:tI,description:tA,data:{data:tF,language:tz},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${tq}.svg`}},title:tI,description:tA},tT=`<mxfile host="app.diagrams.net" agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36" version="28.2.7">
  <diagram name="Page-1" id="kMybgzbb-90DF3X2COW0">
    <mxGraphModel dx="1067" dy="931" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="gopseGetYKLD6zI4RpsX-59" value="" style="rounded=0;html=1;jettySize=auto;orthogonalLoop=1;fontSize=11;endArrow=block;endFill=0;endSize=8;strokeWidth=1;shadow=0;labelBackgroundColor=none;edgeStyle=orthogonalEdgeStyle;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-60" target="gopseGetYKLD6zI4RpsX-63">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-60" value="Lamp doesn&#39;t work" style="rounded=1;whiteSpace=wrap;html=1;fontSize=12;glass=0;strokeWidth=1;shadow=0;" vertex="1" parent="1">
          <mxGeometry x="274" y="70" width="120" height="40" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-61" value="Yes" style="rounded=0;html=1;jettySize=auto;orthogonalLoop=1;fontSize=11;endArrow=block;endFill=0;endSize=8;strokeWidth=1;shadow=0;labelBackgroundColor=none;edgeStyle=orthogonalEdgeStyle;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-63" target="gopseGetYKLD6zI4RpsX-67">
          <mxGeometry y="20" relative="1" as="geometry">
            <mxPoint as="offset" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-62" value="No" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;jettySize=auto;orthogonalLoop=1;fontSize=11;endArrow=block;endFill=0;endSize=8;strokeWidth=1;shadow=0;labelBackgroundColor=none;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-63" target="gopseGetYKLD6zI4RpsX-64">
          <mxGeometry y="10" relative="1" as="geometry">
            <mxPoint as="offset" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-63" value="Lamp&lt;br&gt;plugged in?" style="rhombus;whiteSpace=wrap;html=1;shadow=0;fontFamily=Helvetica;fontSize=12;align=center;strokeWidth=1;spacing=6;spacingTop=-4;" vertex="1" parent="1">
          <mxGeometry x="284" y="160" width="100" height="80" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-64" value="Plug in lamp" style="rounded=1;whiteSpace=wrap;html=1;fontSize=12;glass=0;strokeWidth=1;shadow=0;" vertex="1" parent="1">
          <mxGeometry x="434" y="180" width="120" height="40" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-65" value="No" style="rounded=0;html=1;jettySize=auto;orthogonalLoop=1;fontSize=11;endArrow=block;endFill=0;endSize=8;strokeWidth=1;shadow=0;labelBackgroundColor=none;edgeStyle=orthogonalEdgeStyle;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-67" target="gopseGetYKLD6zI4RpsX-68">
          <mxGeometry x="0.3333" y="20" relative="1" as="geometry">
            <mxPoint as="offset" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-66" value="Yes" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;jettySize=auto;orthogonalLoop=1;fontSize=11;endArrow=block;endFill=0;endSize=8;strokeWidth=1;shadow=0;labelBackgroundColor=none;curved=1;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-67" target="gopseGetYKLD6zI4RpsX-69">
          <mxGeometry y="10" relative="1" as="geometry">
            <mxPoint as="offset" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-67" value="Bulb&lt;br&gt;burned out?" style="rhombus;whiteSpace=wrap;html=1;shadow=0;fontFamily=Helvetica;fontSize=12;align=center;strokeWidth=1;spacing=6;spacingTop=-4;" vertex="1" parent="1">
          <mxGeometry x="284" y="280" width="100" height="80" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-68" value="Repair Lamp" style="rounded=1;whiteSpace=wrap;html=1;fontSize=12;glass=0;strokeWidth=1;shadow=0;" vertex="1" parent="1">
          <mxGeometry x="274" y="420" width="120" height="40" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-69" value="Replace Bulb" style="rounded=1;whiteSpace=wrap;html=1;fontSize=12;glass=0;strokeWidth=1;shadow=0;" vertex="1" parent="1">
          <mxGeometry x="434" y="300" width="120" height="40" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,t$="drawio",tW=`${t$}-4`,tK="Lamp Troubleshooting Flowchart",tY="A flowchart diagram showing decision tree for troubleshooting a non-working lamp",tX={id:tW,category:h.qB[t$],data:{...h.vq,id:tW,title:tK,description:tY,data:{data:tT,language:t$},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${tW}.svg`}},title:tK,description:tY},tO=`<mxfile host="app.diagrams.net" agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36" version="28.2.7">
  <diagram name="Page-1" id="kMybgzbb-90DF3X2COW0">
    <mxGraphModel dx="1067" dy="931" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="gopseGetYKLD6zI4RpsX-39" value="Pool" style="swimlane;html=1;childLayout=stackLayout;resizeParent=1;resizeParentMax=0;horizontal=0;startSize=20;horizontalStack=0;" vertex="1" parent="1">
          <mxGeometry x="189" y="40" width="450" height="360" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-40" value="" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;dashed=1;endArrow=none;endFill=0;fontSize=12;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-39" source="gopseGetYKLD6zI4RpsX-47" target="gopseGetYKLD6zI4RpsX-53">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-41" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;endArrow=classic;endFill=1;fontSize=12;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-39" source="gopseGetYKLD6zI4RpsX-54" target="gopseGetYKLD6zI4RpsX-49">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-42" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;endArrow=classic;endFill=1;fontSize=12;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-39" source="gopseGetYKLD6zI4RpsX-54" target="gopseGetYKLD6zI4RpsX-57">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-43" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;endArrow=classic;endFill=1;fontSize=12;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-39" source="gopseGetYKLD6zI4RpsX-53" target="gopseGetYKLD6zI4RpsX-58">
          <mxGeometry relative="1" as="geometry">
            <Array as="points">
              <mxPoint x="180" y="340" />
              <mxPoint x="400" y="340" />
            </Array>
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-44" value="Lane 1" style="swimlane;html=1;startSize=20;horizontal=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-39">
          <mxGeometry x="20" width="430" height="120" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-45" value="" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;fontSize=12;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-44" source="gopseGetYKLD6zI4RpsX-46" target="gopseGetYKLD6zI4RpsX-47">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-46" value="" style="ellipse;whiteSpace=wrap;html=1;" vertex="1" parent="gopseGetYKLD6zI4RpsX-44">
          <mxGeometry x="40" y="40" width="40" height="40" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-47" value="" style="rounded=0;whiteSpace=wrap;html=1;fontFamily=Helvetica;fontSize=12;fontColor=#000000;align=center;" vertex="1" parent="gopseGetYKLD6zI4RpsX-44">
          <mxGeometry x="120" y="30" width="80" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-48" value="" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;endArrow=classic;endFill=1;fontSize=12;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-44" source="gopseGetYKLD6zI4RpsX-49" target="gopseGetYKLD6zI4RpsX-50">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-49" value="" style="rounded=0;whiteSpace=wrap;html=1;fontFamily=Helvetica;fontSize=12;fontColor=#000000;align=center;" vertex="1" parent="gopseGetYKLD6zI4RpsX-44">
          <mxGeometry x="240" y="30" width="80" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-50" value="" style="ellipse;whiteSpace=wrap;html=1;" vertex="1" parent="gopseGetYKLD6zI4RpsX-44">
          <mxGeometry x="360" y="40" width="40" height="40" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-51" value="Lane 2" style="swimlane;html=1;startSize=20;horizontal=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-39">
          <mxGeometry x="20" y="120" width="430" height="120" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-52" value="" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;endArrow=classic;endFill=1;fontSize=12;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-51" source="gopseGetYKLD6zI4RpsX-53" target="gopseGetYKLD6zI4RpsX-54">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-53" value="" style="rounded=0;whiteSpace=wrap;html=1;fontFamily=Helvetica;fontSize=12;fontColor=#000000;align=center;" vertex="1" parent="gopseGetYKLD6zI4RpsX-51">
          <mxGeometry x="120" y="30" width="80" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-54" value="" style="rhombus;whiteSpace=wrap;html=1;fontFamily=Helvetica;fontSize=12;fontColor=#000000;align=center;" vertex="1" parent="gopseGetYKLD6zI4RpsX-51">
          <mxGeometry x="260" y="40" width="40" height="40" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-55" value="Lane 3" style="swimlane;html=1;startSize=20;horizontal=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-39">
          <mxGeometry x="20" y="240" width="430" height="120" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-56" value="" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;endArrow=classic;endFill=1;fontSize=12;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-55" source="gopseGetYKLD6zI4RpsX-57" target="gopseGetYKLD6zI4RpsX-58">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-57" value="" style="rounded=0;whiteSpace=wrap;html=1;fontFamily=Helvetica;fontSize=12;fontColor=#000000;align=center;" vertex="1" parent="gopseGetYKLD6zI4RpsX-55">
          <mxGeometry x="240" y="20" width="80" height="60" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-58" value="" style="rhombus;whiteSpace=wrap;html=1;fontFamily=Helvetica;fontSize=12;fontColor=#000000;align=center;" vertex="1" parent="gopseGetYKLD6zI4RpsX-55">
          <mxGeometry x="360" y="30" width="40" height="40" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,tU="drawio",tH=`${tU}-5`,tj="Swimlane Process Diagram",tV="A swimlane diagram showing process flow across three lanes with decision points",tQ={id:tH,category:h.qB[tU],data:{...h.vq,id:tH,title:tj,description:tV,data:{data:tO,language:tU},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${tH}.svg`}},title:tj,description:tV},tJ=`<mxfile host="app.diagrams.net" agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36" version="28.2.7">
  <diagram name="Page-1" id="kMybgzbb-90DF3X2COW0">
    <mxGraphModel dx="1067" dy="931" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="gopseGetYKLD6zI4RpsX-31" value="Orgchart" style="swimlane;html=1;startSize=20;horizontal=1;containerType=tree;glass=0;" vertex="1" parent="1">
          <mxGeometry x="59" y="80" width="710" height="290" as="geometry" />
        </mxCell>
        <UserObject label="Tessa Miller&lt;br&gt;&lt;i style=&quot;color: gray&quot;&gt;CFO&lt;/i&gt;&lt;br&gt;&lt;a href=&quot;mailto:me@example.com&quot;&gt;Email&lt;/a&gt;" name="Tessa Miller" position="CFO" location="Office 1" email="me@example.com" placeholders="1" link="https://www.draw.io" id="gopseGetYKLD6zI4RpsX-32">
          <mxCell style="label;image=https://cdn3.iconfinder.com/data/icons/user-avatars-1/512/users-3-128.png;whiteSpace=wrap;html=1;rounded=0;glass=0;treeMoving=1;treeFolding=1;" vertex="1" parent="gopseGetYKLD6zI4RpsX-31">
            <mxGeometry x="260" y="50" width="180" height="70" as="geometry" />
          </mxCell>
        </UserObject>
        <mxCell id="gopseGetYKLD6zI4RpsX-33" value="" style="endArrow=blockThin;endFill=1;fontSize=11;edgeStyle=elbowEdgeStyle;elbow=vertical;rounded=0;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-31" source="gopseGetYKLD6zI4RpsX-32" target="gopseGetYKLD6zI4RpsX-34">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <UserObject label="Edward Morrison&lt;br&gt;&lt;i style=&quot;color: gray&quot;&gt;Brand Manager&lt;/i&gt;&lt;br&gt;&lt;a href=&quot;mailto:me@example.com&quot;&gt;Email&lt;/a&gt;" name="Edward Morrison" position="Brand Manager" location="Office 2" email="me@example.com" placeholders="1" link="https://www.draw.io" id="gopseGetYKLD6zI4RpsX-34">
          <mxCell style="label;image=https://cdn3.iconfinder.com/data/icons/user-avatars-1/512/users-10-3-128.png;whiteSpace=wrap;html=1;rounded=0;glass=0;treeFolding=1;treeMoving=1;" vertex="1" parent="gopseGetYKLD6zI4RpsX-31">
            <mxGeometry x="40" y="180" width="180" height="80" as="geometry" />
          </mxCell>
        </UserObject>
        <mxCell id="gopseGetYKLD6zI4RpsX-35" value="" style="endArrow=blockThin;endFill=1;fontSize=11;edgeStyle=elbowEdgeStyle;elbow=vertical;rounded=0;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-31" source="gopseGetYKLD6zI4RpsX-32" target="gopseGetYKLD6zI4RpsX-36">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <UserObject label="Evan Valet&lt;br&gt;&lt;i style=&quot;color: gray&quot;&gt;HR Director&lt;/i&gt;&lt;br&gt;&lt;a href=&quot;mailto:me@example.com&quot;&gt;Email&lt;/a&gt;" name="Evan Valet" position="HR Director" location="Office 4" email="me@example.com" placeholders="1" link="https://www.draw.io" id="gopseGetYKLD6zI4RpsX-36">
          <mxCell style="label;image=https://cdn3.iconfinder.com/data/icons/user-avatars-1/512/users-9-2-128.png;whiteSpace=wrap;html=1;rounded=0;glass=0;treeFolding=1;treeMoving=1;" vertex="1" parent="gopseGetYKLD6zI4RpsX-31">
            <mxGeometry x="260" y="180" width="180" height="80" as="geometry" />
          </mxCell>
        </UserObject>
        <mxCell id="gopseGetYKLD6zI4RpsX-37" value="" style="endArrow=blockThin;endFill=1;fontSize=11;edgeStyle=elbowEdgeStyle;elbow=vertical;rounded=0;startSize=8;endSize=8;curved=1;" edge="1" parent="gopseGetYKLD6zI4RpsX-31" source="gopseGetYKLD6zI4RpsX-32" target="gopseGetYKLD6zI4RpsX-38">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <UserObject label="Alison Donovan&lt;br&gt;&lt;i style=&quot;color: gray&quot;&gt;System Admin&lt;/i&gt;&lt;br&gt;&lt;a href=&quot;mailto:me@example.com&quot;&gt;Email&lt;/a&gt;" name="Alison Donovan" position="System Admin" location="Office 3" email="me@example.com" placeholders="1" link="https://www.draw.io" id="gopseGetYKLD6zI4RpsX-38">
          <mxCell style="label;image=https://cdn3.iconfinder.com/data/icons/user-avatars-1/512/users-2-128.png;whiteSpace=wrap;html=1;rounded=0;glass=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-31">
            <mxGeometry x="490" y="180" width="180" height="80" as="geometry" />
          </mxCell>
        </UserObject>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,tZ="drawio",t0=`${tZ}-6`,t1="Organization Chart",t4="An organization chart showing hierarchical structure with CFO and three direct reports",t2={id:t0,category:h.qB[tZ],data:{...h.vq,id:t0,title:t1,description:t4,data:{data:tJ,language:tZ},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${t0}.svg`}},title:t1,description:t4},t5=`<mxfile host="app.diagrams.net" agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36" version="28.2.7">
  <diagram name="Page-1" id="kMybgzbb-90DF3X2COW0">
    <mxGraphModel dx="1067" dy="931" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="gopseGetYKLD6zI4RpsX-1" value="Person" style="swimlane;fontStyle=2;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=26;horizontalStack=0;resizeParent=1;resizeLast=0;collapsible=1;marginBottom=0;rounded=0;shadow=0;strokeWidth=1;" vertex="1" parent="1">
          <mxGeometry x="240" y="80" width="160" height="138" as="geometry">
            <mxRectangle x="230" y="140" width="160" height="26" as="alternateBounds" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-2" value="Name" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-1">
          <mxGeometry y="26" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-3" value="Phone Number" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;rounded=0;shadow=0;html=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-1">
          <mxGeometry y="52" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-4" value="Email Address" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;rounded=0;shadow=0;html=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-1">
          <mxGeometry y="78" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-5" value="" style="line;html=1;strokeWidth=1;align=left;verticalAlign=middle;spacingTop=-1;spacingLeft=3;spacingRight=3;rotatable=0;labelPosition=right;points=[];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-1">
          <mxGeometry y="104" width="160" height="8" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-6" value="Purchase Parking Pass" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-1">
          <mxGeometry y="112" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-7" value="Student" style="swimlane;fontStyle=0;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=26;horizontalStack=0;resizeParent=1;resizeLast=0;collapsible=1;marginBottom=0;rounded=0;shadow=0;strokeWidth=1;" vertex="1" parent="1">
          <mxGeometry x="140" y="320" width="160" height="138" as="geometry">
            <mxRectangle x="130" y="380" width="160" height="26" as="alternateBounds" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-8" value="Student Number" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-7">
          <mxGeometry y="26" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-9" value="Average Mark" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;rounded=0;shadow=0;html=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-7">
          <mxGeometry y="52" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-10" value="" style="line;html=1;strokeWidth=1;align=left;verticalAlign=middle;spacingTop=-1;spacingLeft=3;spacingRight=3;rotatable=0;labelPosition=right;points=[];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-7">
          <mxGeometry y="78" width="160" height="8" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-11" value="Is Eligible To Enroll" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;fontStyle=4" vertex="1" parent="gopseGetYKLD6zI4RpsX-7">
          <mxGeometry y="86" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-12" value="Get Seminars Taken" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-7">
          <mxGeometry y="112" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-13" value="" style="endArrow=block;endSize=10;endFill=0;shadow=0;strokeWidth=1;rounded=0;curved=0;edgeStyle=elbowEdgeStyle;elbow=vertical;fontSize=12;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-7" target="gopseGetYKLD6zI4RpsX-1">
          <mxGeometry width="160" relative="1" as="geometry">
            <mxPoint x="220" y="163" as="sourcePoint" />
            <mxPoint x="220" y="163" as="targetPoint" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-14" value="Professor" style="swimlane;fontStyle=0;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=26;horizontalStack=0;resizeParent=1;resizeLast=0;collapsible=1;marginBottom=0;rounded=0;shadow=0;strokeWidth=1;" vertex="1" parent="1">
          <mxGeometry x="350" y="320" width="160" height="70" as="geometry">
            <mxRectangle x="340" y="380" width="170" height="26" as="alternateBounds" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-15" value="Salary" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-14">
          <mxGeometry y="26" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-16" value="" style="line;html=1;strokeWidth=1;align=left;verticalAlign=middle;spacingTop=-1;spacingLeft=3;spacingRight=3;rotatable=0;labelPosition=right;points=[];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-14">
          <mxGeometry y="52" width="160" height="8" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-17" value="" style="endArrow=block;endSize=10;endFill=0;shadow=0;strokeWidth=1;rounded=0;curved=0;edgeStyle=elbowEdgeStyle;elbow=vertical;fontSize=12;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-14" target="gopseGetYKLD6zI4RpsX-1">
          <mxGeometry width="160" relative="1" as="geometry">
            <mxPoint x="230" y="333" as="sourcePoint" />
            <mxPoint x="330" y="231" as="targetPoint" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-18" value="Address" style="swimlane;fontStyle=0;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=26;horizontalStack=0;resizeParent=1;resizeLast=0;collapsible=1;marginBottom=0;rounded=0;shadow=0;strokeWidth=1;" vertex="1" parent="1">
          <mxGeometry x="528" y="80" width="160" height="216" as="geometry">
            <mxRectangle x="550" y="140" width="160" height="26" as="alternateBounds" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-19" value="Street" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-18">
          <mxGeometry y="26" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-20" value="City" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;rounded=0;shadow=0;html=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-18">
          <mxGeometry y="52" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-21" value="State" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;rounded=0;shadow=0;html=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-18">
          <mxGeometry y="78" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-22" value="Postal Code" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;rounded=0;shadow=0;html=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-18">
          <mxGeometry y="104" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-23" value="Country" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;rounded=0;shadow=0;html=0;" vertex="1" parent="gopseGetYKLD6zI4RpsX-18">
          <mxGeometry y="130" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-24" value="" style="line;html=1;strokeWidth=1;align=left;verticalAlign=middle;spacingTop=-1;spacingLeft=3;spacingRight=3;rotatable=0;labelPosition=right;points=[];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-18">
          <mxGeometry y="156" width="160" height="8" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-25" value="Validate" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-18">
          <mxGeometry y="164" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-26" value="Output As Label" style="text;align=left;verticalAlign=top;spacingLeft=4;spacingRight=4;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;" vertex="1" parent="gopseGetYKLD6zI4RpsX-18">
          <mxGeometry y="190" width="160" height="26" as="geometry" />
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-27" value="" style="endArrow=open;shadow=0;strokeWidth=1;rounded=0;curved=0;endFill=1;edgeStyle=elbowEdgeStyle;elbow=vertical;fontSize=12;startSize=8;endSize=8;" edge="1" parent="1" source="gopseGetYKLD6zI4RpsX-1" target="gopseGetYKLD6zI4RpsX-18">
          <mxGeometry x="0.5" y="41" relative="1" as="geometry">
            <mxPoint x="400" y="152" as="sourcePoint" />
            <mxPoint x="560" y="152" as="targetPoint" />
            <mxPoint x="-40" y="32" as="offset" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-28" value="0..1" style="resizable=0;align=left;verticalAlign=bottom;labelBackgroundColor=none;fontSize=12;" connectable="0" vertex="1" parent="gopseGetYKLD6zI4RpsX-27">
          <mxGeometry x="-1" relative="1" as="geometry">
            <mxPoint y="4" as="offset" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-29" value="1" style="resizable=0;align=right;verticalAlign=bottom;labelBackgroundColor=none;fontSize=12;" connectable="0" vertex="1" parent="gopseGetYKLD6zI4RpsX-27">
          <mxGeometry x="1" relative="1" as="geometry">
            <mxPoint x="-7" y="4" as="offset" />
          </mxGeometry>
        </mxCell>
        <mxCell id="gopseGetYKLD6zI4RpsX-30" value="lives at" style="text;html=1;resizable=0;points=[];align=center;verticalAlign=middle;labelBackgroundColor=none;rounded=0;shadow=0;strokeWidth=1;fontSize=12;" vertex="1" connectable="0" parent="gopseGetYKLD6zI4RpsX-27">
          <mxGeometry x="0.5" y="49" relative="1" as="geometry">
            <mxPoint x="-38" y="40" as="offset" />
          </mxGeometry>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,t9="drawio",t3=`${t9}-7`,t8="UML Class Diagram",t7="A UML class diagram showing Person, Student, Professor, and Address classes with inheritance and associations",t6={id:t3,category:h.qB[t9],data:{...h.vq,id:t3,title:t8,description:t7,data:{data:t5,language:t9},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${t3}.svg`}},title:t8,description:t7},ie=`title {label: "nfldb Entity-Relationship diagram (condensed)", size: "20"}

# Entities

[player] {bgcolor: "#d0e0d0"}
  *player_id {label: "varchar, not null"}
  full_name {label: "varchar, null"}
  team {label: "varchar, not null"}
  position {label: "player_pos, not null"}
  status {label: "player_status, not null"}

[team] {bgcolor: "#d0e0d0"}
  *team_id {label: "varchar, not null"}
  city {label: "varchar, not null"}
  name {label: "varchar, not null"}

[game] {bgcolor: "#ececfc"}
  *gsis_id {label: "gameid, not null"}
  start_time {label: "utctime, not null"}
  week {label: "usmallint, not null"}
  season_year {label: "usmallint, not null"}
  season_type {label: "season_phase, not null"}
  finished {label: "boolean, not null"}
  home_team {label: "varchar, not null"}
  home_score {label: "usmallint, not null"}
  away_team {label: "varchar, not null"}
  away_score {label: "usmallint, not null"}

[drive] {bgcolor: "#ececfc"}
  *+gsis_id {label: "gameid, not null"}
  *drive_id {label: "usmallint, not null"}
  start_field {label: "field_pos, null"}
  start_time {label: "game_time, not null"}
  end_field {label: "field_pos, null"}
  end_time {label: "game_time, not null"}
  pos_team {label: "varchar, not null"}
  pos_time {label: "pos_period, null"}

[play] {bgcolor: "#ececfc"}
  *+gsis_id {label: "gameid, not null"}
  *+drive_id {label: "usmallint, not null"}
  *play_id {label: "usmallint, not null"}
  time {label: "game_time, not null"}
  pos_team {label: "varchar, not null"}
  yardline {label: "field_pos, null"}
  down {label: "smallint, null"}
  yards_to_go {label: "smallint, null"}

[play_player] {bgcolor: "#ececfc"}
  *+gsis_id {label: "gameid, not null"}
  *+drive_id {label: "usmallint, not null"}
  *+play_id {label: "usmallint, not null"}
  *+player_id {label: "varchar, not null"}
  team {label: "varchar, not null"}

[meta] {bgcolor: "#fcecec"}
  version {label: "smallint, null"}
  season_type {label: "season_phase, null"}
  season_year {label: "usmallint, null"}
  week {label: "usmallint, null"}

# Relationships

player      *--1 team
game        *--1 team {label: "home"}
game        *--1 team {label: "away"}
drive       *--1 team
play        *--1 team
play_player *--1 team

game        1--* drive
game        1--* play
game        1--* play_player

drive       1--* play
drive       1--* play_player

play        1--* play_player

player      1--* play_player`,ia="erd-1",it="Entity-Relationship Diagram",ii="Show the structure of a database, including the tables, columns, and relationships.",id={id:ia,category:h.qB.erd,data:{...h.vq,id:ia,title:it,description:ii,data:{data:ie,language:"erd"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ia}.svg`}},title:it,description:ii},io=`title {label: "E-commerce schema", size: "16"}

[Customer] {bgcolor: "#d0e0d0"}
  *customer_id {label: "int, not null"}
  name {label: "varchar, null"}
  email {label: "varchar, not null"}

[Product] {bgcolor: "#d0e0d0"}
  *product_id {label: "int, not null"}
  name {label: "varchar, not null"}
  price {label: "decimal, not null"}

[Order] {bgcolor: "#ececfc"}
  *order_id {label: "int, not null"}
  +customer_id {label: "int, not null"}
  order_date {label: "date, not null"}
  total {label: "decimal, null"}

[OrderItem] {bgcolor: "#ececfc"}
  *+order_id {label: "int, not null"}
  *+product_id {label: "int, not null"}
  quantity {label: "int, not null"}
  price {label: "decimal, not null"}

Customer 1--* Order
Order 1--* OrderItem
Product 1--* OrderItem`,il="erd-2",is="Simple E-commerce",ir="Basic e-commerce schema with Customer, Product, Order, and one-to-many relationships.",ic={id:il,category:h.qB.erd,data:{...h.vq,id:il,title:is,description:ir,data:{data:io,language:"erd"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${il}.svg`}},title:is,description:ir},ip=`title {label: "Many-to-many via junction", size: "16"}

[Student] {bgcolor: "#d0e0d0"}
  *student_id {label: "int, not null"}
  name {label: "varchar, not null"}

[Course] {bgcolor: "#d0e0d0"}
  *course_id {label: "int, not null"}
  title {label: "varchar, not null"}
  credits {label: "int, null"}

[Enrollment] {bgcolor: "#fcecec"}
  *+student_id {label: "int, not null"}
  *+course_id {label: "int, not null"}
  enrolled_at {label: "date, not null"}
  grade {label: "varchar, null"}

Student 1--* Enrollment
Course 1--* Enrollment`,im="erd-3",ib="Many-to-Many",ig="Junction table pattern: Students and Courses linked via Enrollment for many-to-many.",ih={id:im,category:h.qB.erd,data:{...h.vq,id:im,title:ib,description:ig,data:{data:ip,language:"erd"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${im}.svg`}},title:ib,description:ig},iu=`title {label: "Styled entities and attributes", size: "16"}

[User] {bgcolor: "#e8f5e9"}
  *id {label: "uuid, PK"}
  email {label: "varchar(255), unique, not null"}
  created_at {label: "timestamptz, default now()"}

[Profile] {bgcolor: "#e3f2fd"}
  *user_id {label: "uuid, FK"}
  display_name {label: "varchar(100), null"}
  avatar_url {label: "text, null"}

[Session] {bgcolor: "#fff3e0"}
  *id {label: "uuid, PK"}
  +user_id {label: "uuid, FK, not null"}
  expires_at {label: "timestamptz, not null"}

User *--1 Profile {label: "has one"}
User 1--* Session {label: "has many"}`,iy="erd-4",iw="Attribute Styling",ix="Entities with bgcolor, attribute labels with types and constraints (PK, FK, unique).",iv={id:iy,category:h.qB.erd,data:{...h.vq,id:iy,title:iw,description:ix,data:{data:iu,language:"erd"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${iy}.svg`}},title:iw,description:ix},iB=`{
    "type": "excalidraw",
    "version": 2,
    "source": "https://excalidraw.com",
    "elements": [
      {
        "type": "rectangle",
        "version": 175,
        "versionNonce": 279344008,
        "isDeleted": false,
        "id": "2ZYh24ed28FJ0yE-S3YNY",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 580,
        "y": 140,
        "strokeColor": "#000000",
        "backgroundColor": "#15aabf",
        "width": 80,
        "height": 19.999999999999996,
        "seed": 521916552,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "Be1y2yzhV3Zd4nwCro__8"
        ]
      },
      {
        "type": "rectangle",
        "version": 180,
        "versionNonce": 164784376,
        "isDeleted": false,
        "id": "bO0OVt6m7LowYpq22ePCA",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 660,
        "y": 140,
        "strokeColor": "#000000",
        "backgroundColor": "#4c6ef5",
        "width": 120,
        "height": 19.999999999999996,
        "seed": 1303206904,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "KaCO9-QjUenSyCuuanoTo"
        ]
      },
      {
        "type": "rectangle",
        "version": 183,
        "versionNonce": 27181704,
        "isDeleted": false,
        "id": "jz0Huq9-s6pNxDw0RqHcR",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 780,
        "y": 140,
        "strokeColor": "#000000",
        "backgroundColor": "#fab005",
        "width": 180,
        "height": 19.999999999999996,
        "seed": 861962120,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "74ifmqmu0vN0NK0_0FwPm"
        ]
      },
      {
        "type": "rectangle",
        "version": 192,
        "versionNonce": 2123008504,
        "isDeleted": false,
        "id": "UnmNTmwJtm6moubcGtSgB",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 960,
        "y": 140,
        "strokeColor": "#000000",
        "backgroundColor": "#fa5252",
        "width": 80,
        "height": 19.999999999999996,
        "seed": 277814520,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "1v60NED2criGG-wo9-oQL"
        ]
      },
      {
        "type": "rectangle",
        "version": 202,
        "versionNonce": 1823814024,
        "isDeleted": false,
        "id": "of76J4WOJHnHi0L61Vst_",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 1040,
        "y": 140,
        "strokeColor": "#000000",
        "backgroundColor": "#be4bdb",
        "width": 180,
        "height": 19.999999999999996,
        "seed": 1496796808,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "jjuPzyRneMv3f65lps_6a"
        ]
      },
      {
        "type": "rectangle",
        "version": 193,
        "versionNonce": 1234602744,
        "isDeleted": false,
        "id": "SlvbjeV-9lXbcrlKib-hj",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 1220,
        "y": 140,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 60,
        "height": 19.999999999999996,
        "seed": 1938865656,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "5QQzhw_uqk_rBaW2wMriT"
        ]
      },
      {
        "type": "text",
        "version": 81,
        "versionNonce": 1188901129,
        "isDeleted": false,
        "id": "vrdt3JfbD2Xwz4K4TWScI",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 840,
        "y": -60,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 190,
        "height": 45,
        "seed": 1499217288,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [],
        "fontSize": 36,
        "fontFamily": 1,
        "text": "JavaScript",
        "baseline": 32,
        "textAlign": "left",
        "verticalAlign": "top"
      },
      {
        "type": "arrow",
        "version": 343,
        "versionNonce": 1369065096,
        "isDeleted": false,
        "id": "Be1y2yzhV3Zd4nwCro__8",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 597.5075333823274,
        "y": 299,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 40,
        "height": 139,
        "seed": 666255096,
        "groupIds": [],
        "strokeSharpness": "round",
        "boundElementIds": [],
        "startBinding": {
          "focus": -0.41953339688473495,
          "gap": 1,
          "elementId": "UxgtvUBaIPnDWJZ9kUQH8"
        },
        "endBinding": {
          "focus": -0.11111111111111113,
          "gap": 1,
          "elementId": "2ZYh24ed28FJ0yE-S3YNY"
        },
        "points": [
          [
            0,
            0
          ],
          [
            -17.507533382327438,
            -59
          ],
          [
            22.492466617672562,
            -139
          ]
        ],
        "lastCommittedPoint": null,
        "startArrowhead": null,
        "endArrowhead": "arrow"
      },
      {
        "type": "text",
        "version": 81,
        "versionNonce": 690339976,
        "isDeleted": false,
        "id": "UxgtvUBaIPnDWJZ9kUQH8",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 580,
        "y": 300,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 94,
        "height": 45,
        "seed": 84626568,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "Be1y2yzhV3Zd4nwCro__8"
        ],
        "fontSize": 36,
        "fontFamily": 1,
        "text": "Fetch",
        "baseline": 32,
        "textAlign": "left",
        "verticalAlign": "top"
      },
      {
        "type": "rectangle",
        "version": 60,
        "versionNonce": 897215480,
        "isDeleted": false,
        "id": "-Lq0agjWQ31TR_Av5Z4HW",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 520,
        "y": -60,
        "strokeColor": "#000000",
        "backgroundColor": "transparent",
        "width": 820,
        "height": 540,
        "seed": 495165432,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "jjuPzyRneMv3f65lps_6a"
        ]
      },
      {
        "type": "arrow",
        "version": 537,
        "versionNonce": 1626949112,
        "isDeleted": false,
        "id": "KaCO9-QjUenSyCuuanoTo",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 721.0588599991052,
        "y": 60.17790458606555,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 1.0588599991051524,
        "height": 79.82209541393445,
        "seed": 637565832,
        "groupIds": [],
        "strokeSharpness": "round",
        "boundElementIds": [],
        "startBinding": null,
        "endBinding": {
          "focus": 0,
          "gap": 1,
          "elementId": "bO0OVt6m7LowYpq22ePCA"
        },
        "points": [
          [
            0,
            0
          ],
          [
            -1.0588599991051524,
            39.82209541393445
          ],
          [
            -1.0588599991051524,
            79.82209541393445
          ]
        ],
        "lastCommittedPoint": null,
        "startArrowhead": null,
        "endArrowhead": "arrow"
      },
      {
        "type": "text",
        "version": 112,
        "versionNonce": 358083143,
        "isDeleted": false,
        "id": "4hEOdlcwK6AHyVhjc-MXS",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 660,
        "y": 20,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 103,
        "height": 45,
        "seed": 352116984,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [],
        "fontSize": 36,
        "fontFamily": 1,
        "text": "Parse",
        "baseline": 32,
        "textAlign": "left",
        "verticalAlign": "top"
      },
      {
        "type": "arrow",
        "version": 534,
        "versionNonce": 983577992,
        "isDeleted": false,
        "id": "74ifmqmu0vN0NK0_0FwPm",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 841.6574209245741,
        "y": 219,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 43.15128973100309,
        "height": 59.174989629909305,
        "seed": 1853344392,
        "groupIds": [],
        "strokeSharpness": "round",
        "boundElementIds": [],
        "startBinding": {
          "focus": 0.09211398277003865,
          "gap": 1,
          "elementId": "K4so-arfr0JX0NJx8vd7T"
        },
        "endBinding": {
          "focus": -0.2163077865936296,
          "gap": 1,
          "elementId": "jz0Huq9-s6pNxDw0RqHcR"
        },
        "points": [
          [
            0,
            0
          ],
          [
            -1.6574209245741258,
            1
          ],
          [
            41.493868806428964,
            -58.174989629909305
          ]
        ],
        "lastCommittedPoint": null,
        "startArrowhead": null,
        "endArrowhead": "arrow"
      },
      {
        "type": "text",
        "version": 118,
        "versionNonce": 1185705864,
        "isDeleted": false,
        "id": "K4so-arfr0JX0NJx8vd7T",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 640,
        "y": 220,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 366,
        "height": 45,
        "seed": 765854200,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "74ifmqmu0vN0NK0_0FwPm"
        ],
        "fontSize": 36,
        "fontFamily": 1,
        "text": "Compile and Optimize",
        "baseline": 32,
        "textAlign": "left",
        "verticalAlign": "top"
      },
      {
        "type": "arrow",
        "version": 791,
        "versionNonce": 1724761848,
        "isDeleted": false,
        "id": "1v60NED2criGG-wo9-oQL",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 960,
        "y": 320,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 80,
        "height": 160,
        "seed": 1764571528,
        "groupIds": [],
        "strokeSharpness": "round",
        "boundElementIds": [],
        "startBinding": {
          "focus": -0.1637630662020906,
          "gap": 1,
          "elementId": "dviXudWNxiHYQMZfqHWsH"
        },
        "endBinding": {
          "focus": 0.07692307692307691,
          "gap": 1,
          "elementId": "UnmNTmwJtm6moubcGtSgB"
        },
        "points": [
          [
            0,
            0
          ],
          [
            80,
            -40
          ],
          [
            40,
            -160
          ]
        ],
        "lastCommittedPoint": null,
        "startArrowhead": null,
        "endArrowhead": "arrow"
      },
      {
        "type": "text",
        "version": 194,
        "versionNonce": 473574648,
        "isDeleted": false,
        "id": "dviXudWNxiHYQMZfqHWsH",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 720,
        "y": 320,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 484,
        "height": 45,
        "seed": 1988297464,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "1v60NED2criGG-wo9-oQL"
        ],
        "fontSize": 36,
        "fontFamily": 1,
        "text": "Re-optimize and Deoptimize",
        "baseline": 32,
        "textAlign": "left",
        "verticalAlign": "top"
      },
      {
        "type": "arrow",
        "version": 708,
        "versionNonce": 185615496,
        "isDeleted": false,
        "id": "jjuPzyRneMv3f65lps_6a",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 1140,
        "y": 80,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 20,
        "height": 60,
        "seed": 1767688328,
        "groupIds": [],
        "strokeSharpness": "round",
        "boundElementIds": [],
        "startBinding": {
          "focus": -0.3021784319542362,
          "gap": 14.800415739789742,
          "elementId": "qhkjvI1VmWZdnKvU5QKZK"
        },
        "endBinding": {
          "focus": 0.15789473684210528,
          "gap": 1,
          "elementId": "of76J4WOJHnHi0L61Vst_"
        },
        "points": [
          [
            0,
            0
          ],
          [
            -20,
            20
          ],
          [
            0,
            60
          ]
        ],
        "lastCommittedPoint": null,
        "startArrowhead": null,
        "endArrowhead": "arrow"
      },
      {
        "type": "text",
        "version": 213,
        "versionNonce": 2105884296,
        "isDeleted": false,
        "id": "qhkjvI1VmWZdnKvU5QKZK",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 1080,
        "y": 20.19958426021026,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 139,
        "height": 45,
        "seed": 2115494904,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "jjuPzyRneMv3f65lps_6a"
        ],
        "fontSize": 36,
        "fontFamily": 1,
        "text": "Execute",
        "baseline": 32,
        "textAlign": "left",
        "verticalAlign": "top"
      },
      {
        "type": "arrow",
        "version": 707,
        "versionNonce": 543827960,
        "isDeleted": false,
        "id": "5QQzhw_uqk_rBaW2wMriT",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 1220,
        "y": 240,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 20,
        "height": 80,
        "seed": 2059564936,
        "groupIds": [],
        "strokeSharpness": "round",
        "boundElementIds": [],
        "startBinding": {
          "focus": 0.7391304347826086,
          "gap": 2,
          "elementId": "C6fyzTg2FHAmrRYfC_THm"
        },
        "endBinding": {
          "focus": 0.3333333333333333,
          "gap": 1,
          "elementId": "SlvbjeV-9lXbcrlKib-hj"
        },
        "points": [
          [
            0,
            0
          ],
          [
            20,
            -40
          ],
          [
            20,
            -80
          ]
        ],
        "lastCommittedPoint": null,
        "startArrowhead": null,
        "endArrowhead": "arrow"
      },
      {
        "type": "text",
        "version": 227,
        "versionNonce": 2002374136,
        "isDeleted": false,
        "id": "C6fyzTg2FHAmrRYfC_THm",
        "fillStyle": "hachure",
        "strokeWidth": 1,
        "strokeStyle": "solid",
        "roughness": 1,
        "opacity": 100,
        "angle": 0,
        "x": 1160,
        "y": 220,
        "strokeColor": "#000000",
        "backgroundColor": "#868e96",
        "width": 58,
        "height": 45,
        "seed": 1651025144,
        "groupIds": [],
        "strokeSharpness": "sharp",
        "boundElementIds": [
          "5QQzhw_uqk_rBaW2wMriT"
        ],
        "fontSize": 36,
        "fontFamily": 1,
        "text": "GC",
        "baseline": 32,
        "textAlign": "left",
        "verticalAlign": "top"
      }
    ],
    "appState": {
      "viewBackgroundColor": "#ffffff",
      "gridSize": 20
    }
  }`,ik="excalidraw",iP=`${ik}-1`,iS="Simple profiling diagram",iN="A simple diagram showing the steps of profiling a JavaScript application",iM={id:iP,category:h.qB[ik],data:{...h.vq,id:iP,title:iS,description:iN,data:{data:iB,language:ik},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${iP}.svg`}},title:iS,description:iN},iC="excalidraw",iR=`${iC}-2`,iE="Wireframe",iL="A simple wireframe template to get you started.",i_={id:iR,category:h.qB[iC],data:{...h.vq,id:iR,title:iE,description:iL,data:{data:'{"type":"excalidraw/clipboard","elements":[{"type":"rectangle","version":320,"versionNonce":1012071937,"index":"bNy","isDeleted":false,"id":"WyvNtQjkNMZjV9Bmg_yxD","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":8428.394374821333,"y":2029.438400225859,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":1321.5763991135034,"height":1140.0942896434804,"seed":2072052847,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[],"updated":1724170810559,"link":null,"locked":false},{"type":"rectangle","version":495,"versionNonce":2463201,"index":"bO0","isDeleted":false,"id":"P4W9MDdOrfoUfD2w6Npd1","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":8456.448351310177,"y":2059.71272370898,"strokeColor":"#1e1e1e","backgroundColor":"#a5d8ff","width":1266.296225986107,"height":135.152305973921,"seed":618962575,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"type":"text","id":"YcNczNJxmRqoVHnN4PbQo"}],"updated":1724170810559,"link":null,"locked":false},{"type":"text","version":244,"versionNonce":746059425,"index":"bO0V","isDeleted":false,"id":"YcNczNJxmRqoVHnN4PbQo","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":2,"opacity":100,"angle":0,"x":9030.68247249434,"y":2104.7888766959404,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":117.82798361778259,"height":45,"seed":148008993,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165893516,"link":null,"locked":false,"fontSize":36,"fontFamily":5,"text":"Header","textAlign":"center","verticalAlign":"middle","containerId":"P4W9MDdOrfoUfD2w6Npd1","originalText":"Header","autoResize":true,"lineHeight":1.25},{"type":"rectangle","version":498,"versionNonce":26882497,"index":"bO1","isDeleted":false,"id":"4jf2Ie86hO06be2NaBZ1C","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":8451.451492734708,"y":3040.3128061558537,"strokeColor":"#1e1e1e","backgroundColor":"#a5d8ff","width":1266.296225986107,"height":100.93740549513305,"seed":789574831,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"id":"UQL18HVwjMcqmsWdjYibm","type":"text"}],"updated":1724170810559,"link":null,"locked":false},{"type":"text","version":172,"versionNonce":470909537,"index":"bO1V","isDeleted":false,"id":"UQL18HVwjMcqmsWdjYibm","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":2,"opacity":100,"angle":0,"x":9024.047625589938,"y":3068.28150890342,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":121.10396027565002,"height":45,"seed":876993249,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165893516,"link":null,"locked":false,"fontSize":36,"fontFamily":5,"text":"Footer","textAlign":"center","verticalAlign":"middle","containerId":"4jf2Ie86hO06be2NaBZ1C","originalText":"Footer","autoResize":true,"lineHeight":1.25},{"type":"rectangle","version":701,"versionNonce":1171280289,"index":"bO3","isDeleted":false,"id":"JxFgmui3Tw8K-DwjluKXK","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":8507.369746163373,"y":2240.824056787725,"strokeColor":"#1e1e1e","backgroundColor":"#b2f2bb","width":454.4511378109968,"height":364.0506799935536,"seed":564889295,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"type":"text","id":"EA0ISyg1W7ft80Ev4og_0"}],"updated":1724170810559,"link":null,"locked":false},{"type":"text","version":458,"versionNonce":1745559073,"index":"bO4","isDeleted":false,"id":"EA0ISyg1W7ft80Ev4og_0","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":2,"opacity":100,"angle":0,"x":8667.941330999047,"y":2400.349396784502,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":133.30796813964844,"height":45,"seed":619374465,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165893516,"link":null,"locked":false,"fontSize":36,"fontFamily":5,"text":"Image 1","textAlign":"center","verticalAlign":"middle","containerId":"JxFgmui3Tw8K-DwjluKXK","originalText":"Image 1","autoResize":true,"lineHeight":1.25},{"type":"rectangle","version":782,"versionNonce":32994689,"index":"bO5","isDeleted":false,"id":"hOcbOF3J-s_Cnr8gXCKB7","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":9197.375987623447,"y":2635.0542104898877,"strokeColor":"#1e1e1e","backgroundColor":"#b2f2bb","width":454.4511378109968,"height":364.0506799935536,"seed":2068829423,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"type":"text","id":"nOPocgq8_k2iA__E5JVCT"}],"updated":1724170810559,"link":null,"locked":false},{"type":"text","version":539,"versionNonce":1671481825,"index":"bO6","isDeleted":false,"id":"nOPocgq8_k2iA__E5JVCT","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":2,"opacity":100,"angle":0,"x":9353.033570994277,"y":2794.5795504866646,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":143.13597106933594,"height":45,"seed":809248367,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165893516,"link":null,"locked":false,"fontSize":36,"fontFamily":5,"text":"Image 2","textAlign":"center","verticalAlign":"middle","containerId":"hOcbOF3J-s_Cnr8gXCKB7","originalText":"Image 2","autoResize":true,"lineHeight":1.25},{"type":"rectangle","version":856,"versionNonce":424615265,"index":"bO7","isDeleted":false,"id":"fBAtpzxwzIkbxOl3NDZFX","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":9026.897779333765,"y":2319.083743467533,"strokeColor":"#1e1e1e","backgroundColor":"#e9ecef","width":246.27312816901696,"height":81.32937029131146,"seed":1401249551,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"type":"text","id":"7gbqmkuDPiURirilbhDQJ"}],"updated":1724170810559,"link":null,"locked":false},{"type":"text","version":630,"versionNonce":1125025185,"index":"bO8","isDeleted":false,"id":"7gbqmkuDPiURirilbhDQJ","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":2,"opacity":100,"angle":0,"x":9091.120364841614,"y":2337.248428613189,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":117.82795715332031,"height":45,"seed":2034280225,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165893516,"link":null,"locked":false,"fontSize":36,"fontFamily":5,"text":"Title 1","textAlign":"center","verticalAlign":"middle","containerId":"fBAtpzxwzIkbxOl3NDZFX","originalText":"Title 1","autoResize":true,"lineHeight":1.25},{"type":"rectangle","version":1025,"versionNonce":1529268545,"index":"bOB","isDeleted":false,"id":"wgbVU3TthOAzMvpDzPQNd","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":9025.996706475895,"y":2418.6156477585246,"strokeColor":"#1e1e1e","backgroundColor":"#e9ecef","width":507.0841399588096,"height":110.6207052022091,"seed":1019520303,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"type":"text","id":"rZkwF8FtoEgSd68ABCu4L"}],"updated":1724170810559,"link":null,"locked":false},{"type":"text","version":796,"versionNonce":1536184673,"index":"bOC","isDeleted":false,"id":"rZkwF8FtoEgSd68ABCu4L","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":2,"opacity":100,"angle":0,"x":9220.408802090065,"y":2451.426000359629,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":118.25994873046875,"height":45,"seed":1135857487,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165893516,"link":null,"locked":false,"fontSize":36,"fontFamily":5,"text":"Text 1","textAlign":"center","verticalAlign":"middle","containerId":"wgbVU3TthOAzMvpDzPQNd","originalText":"Text 1","autoResize":true,"lineHeight":1.25},{"type":"rectangle","version":903,"versionNonce":14547233,"index":"bOD","isDeleted":false,"id":"D2Szbqg1LELXBgcE5jD00","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":8641.215712061052,"y":2704.208318816469,"strokeColor":"#1e1e1e","backgroundColor":"#e9ecef","width":246.27312816901696,"height":81.32937029131146,"seed":1719019343,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"type":"text","id":"0Jh2rdTAwC85vgItRsxtU"}],"updated":1724170810559,"link":null,"locked":false},{"type":"text","version":674,"versionNonce":1667378465,"index":"bOE","isDeleted":false,"id":"0Jh2rdTAwC85vgItRsxtU","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":2,"opacity":100,"angle":0,"x":8700.524296104057,"y":2722.3730039621246,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":127.65596008300781,"height":45,"seed":1716215247,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165893516,"link":null,"locked":false,"fontSize":36,"fontFamily":5,"text":"Title 2","textAlign":"center","verticalAlign":"middle","containerId":"D2Szbqg1LELXBgcE5jD00","originalText":"Title 2","autoResize":true,"lineHeight":1.25},{"type":"rectangle","version":1072,"versionNonce":1810115841,"index":"bOF","isDeleted":false,"id":"W_ufQDGsnhvZZLqDaLe-C","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":8640.31463920318,"y":2803.74022310746,"strokeColor":"#1e1e1e","backgroundColor":"#e9ecef","width":507.0841399588096,"height":110.6207052022091,"seed":2129814895,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"type":"text","id":"EL0Cn9MqIEbtsVoD3TKc2"}],"updated":1724170810559,"link":null,"locked":false},{"type":"text","version":845,"versionNonce":834672865,"index":"bOG","isDeleted":false,"id":"EL0Cn9MqIEbtsVoD3TKc2","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":2,"opacity":100,"angle":0,"x":8829.812733352506,"y":2836.550575708565,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":128.08795166015625,"height":45,"seed":895186447,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165893516,"link":null,"locked":false,"fontSize":36,"fontFamily":5,"text":"Text 2","textAlign":"center","verticalAlign":"middle","containerId":"W_ufQDGsnhvZZLqDaLe-C","originalText":"Text 2","autoResize":true,"lineHeight":1.25}],"files":{}}',language:iC},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${iR}.svg`}},title:iE,description:iL},iD="excalidraw",iF=`${iD}-3`,iz="Mobile Wireframe",iq="A mobile wireframe template to get you started with your next mobile app design.",iI={id:iF,category:h.qB[iD],data:{...h.vq,id:iF,title:iz,description:iq,data:{data:'{"type":"excalidraw/clipboard","elements":[{"type":"rectangle","version":268,"versionNonce":2030396513,"index":"bYz","isDeleted":false,"id":"SETkAdkPgaGOnD-_JIrVi","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7222.7060286934275,"y":2064.377990004568,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":918.4872657925924,"height":1570.188315061035,"seed":418457903,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170823084,"link":null,"locked":false},{"type":"rectangle","version":228,"versionNonce":630469921,"index":"bZ0","isDeleted":false,"id":"tlVA0Q3xyXAG2p8LvWyYs","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7222.5691691032935,"y":2059.53694630281,"strokeColor":"#1e1e1e","backgroundColor":"#ffec99","width":918.6241253827261,"height":188.35931846501748,"seed":309472079,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170818008,"link":null,"locked":false},{"type":"rectangle","version":464,"versionNonce":1475706273,"index":"bZ1","isDeleted":false,"id":"pBh-M7Ge_f9RojCyi9KDS","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7259.645279991343,"y":2812.3413658756526,"strokeColor":"#1e1e1e","backgroundColor":"#ffec99","width":842.4613987003512,"height":565.9293869854246,"seed":1422780783,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170841098,"link":null,"locked":false},{"type":"rectangle","version":267,"versionNonce":1596168655,"index":"bZ2","isDeleted":false,"id":"wvy8dG5m_UekWoQgjmmvS","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7368.7955251976955,"y":3443.3366332192213,"strokeColor":"#1e1e1e","backgroundColor":"#a5d8ff","width":646.1509065106904,"height":118.29482330613234,"seed":1833755535,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"type":"text","id":"Zqlw6lL7lJOP5YQRFThwm"}],"updated":1724170835261,"link":null,"locked":false},{"type":"text","version":104,"versionNonce":1211664559,"index":"bZ2V","isDeleted":false,"id":"Zqlw6lL7lJOP5YQRFThwm","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":2,"opacity":100,"angle":0,"x":7603.3109949611435,"y":3478.1840448722874,"strokeColor":"#1e1e1e","backgroundColor":"#a5d8ff","width":177.11996698379517,"height":48.6,"seed":1518293569,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170839837,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"BUY NOW","textAlign":"center","verticalAlign":"middle","containerId":"wvy8dG5m_UekWoQgjmmvS","originalText":"BUY NOW","autoResize":true,"lineHeight":1.35},{"type":"ellipse","version":277,"versionNonce":1056660673,"index":"bZ3","isDeleted":false,"id":"FWs0ho7yityYMyRnHcxlF","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7503.539530436083,"y":2708.280363889651,"strokeColor":"#1e1e1e","backgroundColor":"#b2f2bb","width":69.0055336639241,"height":58.40309286109546,"seed":740792751,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170818008,"link":null,"locked":false},{"type":"ellipse","version":309,"versionNonce":869538977,"index":"bZ4","isDeleted":false,"id":"zbC1HeJYj4Q6VQk548cHq","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7613.948384298366,"y":2708.9596792292896,"strokeColor":"#1e1e1e","backgroundColor":"#b2f2bb","width":69.0055336639241,"height":58.40309286109546,"seed":1183222735,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170818008,"link":null,"locked":false},{"type":"ellipse","version":326,"versionNonce":860479617,"index":"bZ5","isDeleted":false,"id":"RHBx85LXJgwK5U6DZqQnw","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7730.337689666421,"y":2705.859884448185,"strokeColor":"#1e1e1e","backgroundColor":"#b2f2bb","width":69.0055336639241,"height":58.40309286109546,"seed":948058607,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170818008,"link":null,"locked":false},{"type":"ellipse","version":358,"versionNonce":1797007457,"index":"bZ6","isDeleted":false,"id":"3UYK9LOy9tnT_ILmKRzlL","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7840.746543528705,"y":2706.5391997878232,"strokeColor":"#1e1e1e","backgroundColor":"#b2f2bb","width":69.0055336639241,"height":58.40309286109546,"seed":1730356239,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170818008,"link":null,"locked":false},{"type":"text","version":508,"versionNonce":622490689,"index":"bZ7","isDeleted":false,"id":"hVrdQ1W17fhuVRtXJvhKj","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7447.8462316330115,"y":2390.7847606148043,"strokeColor":"#1e1e1e","backgroundColor":"#ffec99","width":524.1180419921875,"height":97.64631925153863,"seed":39963183,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170818008,"link":null,"locked":false,"fontSize":78.1170554012309,"fontFamily":1,"text":"Fancy T-Shirt","textAlign":"left","verticalAlign":"top","containerId":null,"originalText":"Fancy T-Shirt","autoResize":true,"lineHeight":1.25},{"type":"text","version":592,"versionNonce":1160004641,"index":"bZ8","isDeleted":false,"id":"DDmNNQee9dCRVOxTazLr5","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7477.6717382772185,"y":2514.6211889093356,"strokeColor":"#1e1e1e","backgroundColor":"#ffec99","width":435.77654695510864,"height":151.44907128012943,"seed":656845903,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170818008,"link":null,"locked":false,"fontSize":121.15925702410355,"fontFamily":1,"text":"$127.12","textAlign":"left","verticalAlign":"top","containerId":null,"originalText":"$127.12","autoResize":true,"lineHeight":1.25},{"type":"ellipse","version":383,"versionNonce":120133633,"index":"bZ9","isDeleted":false,"id":"JdJPN-rVaXKTCKwebAZTM","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7473.795210557748,"y":2290.7996537840527,"strokeColor":"#1e1e1e","backgroundColor":"#a5d8ff","width":48.40256477802091,"height":57.54249693096325,"seed":1095387759,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170818008,"link":null,"locked":false},{"type":"ellipse","version":421,"versionNonce":2099802081,"index":"bZA","isDeleted":false,"id":"2GPSdWN8uYEdVvDQyqru6","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7612.176779801099,"y":2290.7996537840527,"strokeColor":"#1e1e1e","backgroundColor":"#b2f2bb","width":48.40256477802091,"height":57.54249693096325,"seed":764748943,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170818008,"link":null,"locked":false},{"type":"ellipse","version":432,"versionNonce":1295109057,"index":"bZB","isDeleted":false,"id":"vcPlv7kLGX5NTylzHYsjB","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7750.55834904445,"y":2290.7996537840527,"strokeColor":"#1e1e1e","backgroundColor":"#ffc9c9","width":48.40256477802091,"height":57.54249693096325,"seed":465549999,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170818008,"link":null,"locked":false},{"type":"ellipse","version":393,"versionNonce":795126689,"index":"bZC","isDeleted":false,"id":"TfAFbX88_AMKfhvuxCdfY","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7888.9399182878005,"y":2290.7996537840527,"strokeColor":"#1e1e1e","backgroundColor":"#a5d8ff","width":48.40256477802091,"height":57.54249693096325,"seed":812813519,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170818008,"link":null,"locked":false},{"type":"text","version":307,"versionNonce":1124284719,"index":"bZD","isDeleted":false,"id":"Pk8qcLG8gROcQ3wxSj4IS","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7295.752978895525,"y":2895.495205182636,"strokeColor":"#1e1e1e","backgroundColor":"#ffc9c9","width":322.27813720703125,"height":75.74640032679868,"seed":1732647663,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170845965,"link":null,"locked":false,"fontSize":60.597120261438945,"fontFamily":1,"text":"Description","textAlign":"left","verticalAlign":"top","containerId":null,"originalText":"Description","autoResize":true,"lineHeight":1.25},{"type":"text","version":495,"versionNonce":420804449,"index":"bZE","isDeleted":false,"id":"x2ixMw_B8LqkKHGLkV1zJ","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7300.126454279805,"y":3019.164111455014,"strokeColor":"#1e1e1e","backgroundColor":"#ffc9c9","width":695.566162109375,"height":124.4896122755872,"seed":885187855,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170818008,"link":null,"locked":false,"fontSize":49.795844910234884,"fontFamily":1,"text":"This is an amazing T-Shirt, \\nyou should buy it now!","textAlign":"left","verticalAlign":"top","containerId":null,"originalText":"This is an amazing T-Shirt, \\nyou should buy it now!","autoResize":true,"lineHeight":1.25},{"type":"ellipse","version":253,"versionNonce":1495360321,"index":"bZF","isDeleted":false,"id":"GeCsPXOQ-UVdZW7kjB9cu","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7969.55470286251,"y":2094.028604976996,"strokeColor":"#1e1e1e","backgroundColor":"#ffc9c9","width":129.9214815284086,"height":121.92187643310665,"seed":1751214895,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170818008,"link":null,"locked":false},{"type":"diamond","version":350,"versionNonce":1484084001,"index":"bZG","isDeleted":false,"id":"7bo8bYH5--_1SXxDeLlUf","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":7250.818557153436,"y":2084.9546727369334,"strokeColor":"#1e1e1e","backgroundColor":"#ffc9c9","width":157.91756841680092,"height":143.4383425723255,"seed":1317678415,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170818008,"link":null,"locked":false}],"files":{}}',language:iD},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${iF}.svg`}},title:iz,description:iq},iA="excalidraw",iG=`${iA}-4`,iT="Mindmap",i$="A mindmap template to help you organize your thoughts and ideas.",iW={id:iG,category:h.qB[iA],data:{...h.vq,id:iG,title:iT,description:i$,data:{data:'{"type":"excalidraw/clipboard","elements":[{"type":"text","version":625,"versionNonce":146476961,"index":"bNk","isDeleted":false,"id":"uG-Ymbl_Rr-w9b9cAzktf","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":6122.065585345317,"y":2059.9083887458532,"strokeColor":"#1e1e1e","backgroundColor":"#868e96","width":177.08395624160767,"height":48.6,"seed":1704517391,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724171088895,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Blog Posts","textAlign":"center","verticalAlign":"top","containerId":null,"originalText":"Blog Posts","autoResize":true,"lineHeight":1.35},{"type":"line","version":1070,"versionNonce":1625473999,"index":"bNl","isDeleted":false,"id":"BQhKyIYYqPaG2TDGNg_JA","fillStyle":"hachure","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0.07720194452324769,"x":6213.217578099979,"y":2465.608779669428,"strokeColor":"#1e1e1e","backgroundColor":"#228be6","width":28.91868418863214,"height":344.4678206991798,"seed":1080567087,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170887226,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":null,"points":[[0,0],[-28.91868418863214,-344.4678206991798]]},{"type":"text","version":570,"versionNonce":1070628426,"index":"bNm","isDeleted":false,"id":"WYKZmQjs7PdVNXbFjagVm","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":6525.993457848175,"y":2267.432602810528,"strokeColor":"#1e1e1e","backgroundColor":"#868e96","width":268.2359428405762,"height":48.6,"seed":698984271,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724186432466,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Medium Articles","textAlign":"center","verticalAlign":"top","containerId":null,"originalText":"Medium Articles","autoResize":true,"lineHeight":1.35},{"type":"line","version":911,"versionNonce":714568175,"index":"bNn","isDeleted":false,"id":"iZDC--OlZwAiblcJs2scg","fillStyle":"hachure","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":6336.844351925688,"y":2468.3301277654546,"strokeColor":"#1e1e1e","backgroundColor":"#228be6","width":222.72642756108507,"height":138.3658965396629,"seed":263578991,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170887226,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":null,"points":[[0,0],[222.72642756108507,-138.3658965396629]]},{"type":"text","version":561,"versionNonce":870467393,"index":"bNo","isDeleted":false,"id":"nkqTYcdt-4_E-1jex37O3","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":5670.987117673313,"y":2252.723399888474,"strokeColor":"#1e1e1e","backgroundColor":"#333","width":266.07589960098267,"height":48.6,"seed":30760847,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724171088895,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"LinkedIn Groups","textAlign":"center","verticalAlign":"top","containerId":null,"originalText":"LinkedIn Groups","autoResize":true,"lineHeight":1.35},{"type":"line","version":916,"versionNonce":1372675087,"index":"bNp","isDeleted":false,"id":"U4X1vtfefyBe49DqPcn3_","fillStyle":"hachure","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":6107.159556365354,"y":2466.5994840919993,"strokeColor":"#1e1e1e","backgroundColor":"#228be6","width":273.083164023933,"height":154.0686745474277,"seed":306222511,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170887226,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":null,"points":[[0,0],[-273.083164023933,-154.0686745474277]]},{"type":"line","version":1136,"versionNonce":1938649185,"index":"bNr","isDeleted":false,"id":"mpqhu25fdUfcELHEKeA1E","fillStyle":"hachure","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":5881.441188841355,"y":2784.252093344247,"strokeColor":"#1e1e1e","backgroundColor":"#be4bdb","width":220.90470823673604,"height":243.53734326786434,"seed":1429261231,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170887226,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":null,"points":[[0,0],[220.90470823673604,-243.53734326786434]]},{"type":"line","version":1084,"versionNonce":1787363887,"index":"bNs","isDeleted":false,"id":"sy3liMpi-z8jE3M_aT2Nt","fillStyle":"hachure","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":6296.83212185674,"y":2845.4441633934175,"strokeColor":"#1e1e1e","backgroundColor":"#be4bdb","width":61.30966607150003,"height":296.03074127659147,"seed":463044047,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170887226,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":null,"points":[[0,0],[-61.30966607150003,-296.03074127659147]]},{"type":"text","version":1106,"versionNonce":1165592431,"index":"bNt","isDeleted":false,"id":"dU01gFOCX4hrEa_Sz05H3","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":6254.577337122714,"y":2871.1086803516314,"strokeColor":"#1e1e1e","backgroundColor":"#e64980","width":149.54392194747925,"height":48.6,"seed":308734959,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724171088895,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"ChatGPT","textAlign":"right","verticalAlign":"top","containerId":null,"originalText":"ChatGPT","autoResize":true,"lineHeight":1.35},{"type":"line","version":1131,"versionNonce":1973871695,"index":"bNu","isDeleted":false,"id":"mkPHkStWZ3wQUS2qp1NUO","fillStyle":"hachure","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":6546.635864447775,"y":2765.0817436388993,"strokeColor":"#1e1e1e","backgroundColor":"#be4bdb","width":209.8563436493605,"height":218.41108513063227,"seed":1168217615,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170887226,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":null,"points":[[0,0],[-209.8563436493605,-218.41108513063227]]},{"type":"text","version":1099,"versionNonce":318579425,"index":"bNv","isDeleted":false,"id":"rQ7wUJsjm_q2_AaE5lYv6","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":6505.870305749223,"y":2789.7940415347066,"strokeColor":"#1e1e1e","backgroundColor":"#e64980","width":208.1519341468811,"height":48.6,"seed":742521903,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724171088895,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"HackerNews","textAlign":"right","verticalAlign":"top","containerId":null,"originalText":"HackerNews","autoResize":true,"lineHeight":1.35},{"type":"text","version":1171,"versionNonce":640608719,"index":"bNw","isDeleted":false,"id":"OTB3iPTScPzgtN4fsGWmm","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":5807.031075744006,"y":2803.1003430395945,"strokeColor":"#1e1e1e","backgroundColor":"#e64980","width":175.64395380020142,"height":48.6,"seed":1007166817,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724171088895,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"RSS Feeds","textAlign":"right","verticalAlign":"top","containerId":null,"originalText":"RSS Feeds","autoResize":true,"lineHeight":1.35},{"type":"rectangle","version":881,"versionNonce":291613505,"index":"bOI","isDeleted":false,"id":"us_dfMugwAo58r6e0XtD9","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":6098.6924457514,"y":2463.7683941811174,"strokeColor":"#1e1e1e","backgroundColor":"#e9ecef","width":246.27312816901696,"height":81.32937029131146,"seed":983807905,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"type":"text","id":"rzlcPPrLDUw4BZxq7YFRx"}],"updated":1724170896625,"link":null,"locked":false},{"type":"text","version":667,"versionNonce":1867670863,"index":"bOJ","isDeleted":false,"id":"rzlcPPrLDUw4BZxq7YFRx","fillStyle":"solid","strokeWidth":4,"strokeStyle":"solid","roughness":2,"opacity":100,"angle":0,"x":6137.715033118913,"y":2480.133079326773,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":168.22795343399048,"height":48.6,"seed":449351937,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170896625,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Resources","textAlign":"center","verticalAlign":"middle","containerId":"us_dfMugwAo58r6e0XtD9","originalText":"Resources","autoResize":true,"lineHeight":1.35}],"files":{}}',language:iA},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${iG}.svg`}},title:iT,description:i$},iK="excalidraw",iY=`${iK}-5`,iX="Sequence diagram",iO="A Sequence diagram to show the sequence of interactions between agents and entities in a system.",iU={id:iY,category:h.qB[iK],data:{...h.vq,id:iY,title:iX,description:iO,data:{data:'{"type":"excalidraw/clipboard","elements":[{"type":"rectangle","version":360,"versionNonce":1100617226,"index":"bN9","isDeleted":false,"id":"Em3VpyGzZalQ3LNTgWdp-","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3548.66327749797,"y":2027.7097511549123,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":240.64160654113869,"height":120.89426835565341,"seed":19714639,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"kHfFcoze5AxHZp_pwZx1q"}],"updated":1724175737425,"link":null,"locked":false},{"type":"rectangle","version":283,"versionNonce":183371343,"index":"bNA","isDeleted":false,"id":"dZcNCF7ci66poj-C9aAHH","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3547.9302826288463,"y":2542.9053255320814,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":240.64160654113869,"height":120.89426835565341,"seed":60534895,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"6uqiTqtLpwHl3pjoq4KPJ"}],"updated":1724170945227,"link":null,"locked":false},{"type":"rectangle","version":284,"versionNonce":1217597130,"index":"bNB","isDeleted":false,"id":"0GkAM9ujTYhmlnjxzOKt8","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3890.3852990083133,"y":2027.7097511549123,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":240.64160654113869,"height":120.89426835565341,"seed":751422095,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"dgxTDvs79xuwFIobqLkgJ"}],"updated":1724181438352,"link":null,"locked":false},{"type":"rectangle","version":283,"versionNonce":1354557135,"index":"bNC","isDeleted":false,"id":"9_4FTLrjz3neV1MMnx8e-","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3889.6413639172633,"y":2542.9053255320814,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":240.64160654113869,"height":120.89426835565341,"seed":1500487855,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"qKz16IZmYa9yYs5aGcgJu"}],"updated":1724170945227,"link":null,"locked":false},{"type":"rectangle","version":283,"versionNonce":901693199,"index":"bND","isDeleted":false,"id":"Qhjel9FnbzEyJzHD4GM9c","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":4210.496839305448,"y":2027.7097511549123,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":240.64160654113869,"height":120.89426835565341,"seed":993374927,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"zW3EqStl6OTFEM3-J_9W9"}],"updated":1724170945227,"link":null,"locked":false},{"type":"rectangle","version":283,"versionNonce":1373079375,"index":"bNE","isDeleted":false,"id":"S6mGQ1iMw2hpVn1P5p206","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":4210.496839305448,"y":2542.9053255320814,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":240.64160654113869,"height":120.89426835565341,"seed":984908015,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"OZBXHsqY7rJXtBDNrRruP"}],"updated":1724170945227,"link":null,"locked":false},{"type":"line","version":283,"versionNonce":537608079,"index":"bNF","isDeleted":false,"id":"2vJAx4iC19MqIJYNvkMFi","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3668.2510858994156,"y":2148.6040195105656,"strokeColor":"#999","backgroundColor":"transparent","width":0,"height":394.3013060215157,"seed":427068175,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170945227,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":null,"points":[[0,0],[0,394.3013060215157]]},{"type":"line","version":283,"versionNonce":783971759,"index":"bNG","isDeleted":false,"id":"7DMZBvGwtwx4l4lyiSvf1","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":4009.9621671878326,"y":2148.6040195105656,"strokeColor":"#999","backgroundColor":"transparent","width":0,"height":394.3013060215157,"seed":1408127279,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170945227,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":null,"points":[[0,0],[0,394.3013060215157]]},{"type":"line","version":283,"versionNonce":710797263,"index":"bNH","isDeleted":false,"id":"NkUKenpXP3VpFGVxQyyQt","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":4330.8176425760175,"y":2148.6040195105656,"strokeColor":"#999","backgroundColor":"transparent","width":0,"height":394.3013060215157,"seed":1133138767,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170945227,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":null,"points":[[0,0],[0,394.3013060215157]]},{"type":"arrow","version":283,"versionNonce":1628313071,"index":"bNI","isDeleted":false,"id":"UeP7ulCPjlRVPBflqbUsF","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3670.657501964827,"y":2219.2806687031016,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":332.0854170267714,"height":0,"seed":10555759,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[{"type":"text","id":"Yb5bzlTXeG-YvaYnTx9zf"}],"updated":1724170945227,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":"arrow","points":[[0,0],[332.0854170267714,0]],"elbowed":false},{"type":"arrow","version":283,"versionNonce":1238597647,"index":"bNJ","isDeleted":false,"id":"W_z6AveOZp0paPgOh87u1","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":4012.368583253244,"y":2308.5564361041993,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":311.2298111265394,"height":0,"seed":75172751,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[{"type":"text","id":"rSFQxRwsb-I0HD1VVn_oQ"}],"updated":1724170945227,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":"arrow","points":[[0,0],[311.2298111265394,0]],"elbowed":false},{"type":"arrow","version":283,"versionNonce":1722197551,"index":"bNK","isDeleted":false,"id":"Rq5CXvgmxOkxT-5YR7I-6","fillStyle":"solid","strokeWidth":2,"strokeStyle":"dotted","roughness":1,"opacity":100,"angle":0,"x":4328.411226510607,"y":2397.8322035052975,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":311.2298111265394,"height":0,"seed":189841839,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[{"type":"text","id":"Pp3yCkvf2m-CnFVGc5Br5"}],"updated":1724170945227,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":"arrow","points":[[0,0],[-311.2298111265394,0]],"elbowed":false},{"type":"arrow","version":283,"versionNonce":1718618191,"index":"bNL","isDeleted":false,"id":"hezCDOXxoLKv8nnvN5Ml4","fillStyle":"solid","strokeWidth":2,"strokeStyle":"dotted","roughness":1,"opacity":100,"angle":0,"x":4007.555751122421,"y":2487.107970906395,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":332.0854170267714,"height":0,"seed":910865359,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[{"type":"text","id":"K9WMk-f7xJed7Mc4mYUH_"}],"updated":1724170945227,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":"arrow","points":[[0,0],[-332.0854170267714,0]],"elbowed":false},{"type":"text","version":365,"versionNonce":1296148374,"index":"bNM","isDeleted":false,"id":"kHfFcoze5AxHZp_pwZx1q","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3638.338096953346,"y":2069.256885332739,"strokeColor":"#000","backgroundColor":"transparent","width":61.29196763038635,"height":37.800000000000004,"seed":1837195759,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724175737425,"link":null,"locked":false,"fontSize":28,"fontFamily":6,"text":"User","textAlign":"center","verticalAlign":"middle","containerId":"Em3VpyGzZalQ3LNTgWdp-","originalText":"User","autoResize":true,"lineHeight":1.35},{"type":"text","version":288,"versionNonce":1426736943,"index":"bNN","isDeleted":false,"id":"6uqiTqtLpwHl3pjoq4KPJ","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3637.6051020842224,"y":2584.452459709908,"strokeColor":"#000","backgroundColor":"transparent","width":61.29196763038635,"height":37.800000000000004,"seed":33377295,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170946643,"link":null,"locked":false,"fontSize":28,"fontFamily":6,"text":"User","textAlign":"center","verticalAlign":"middle","containerId":"dZcNCF7ci66poj-C9aAHH","originalText":"User","autoResize":true,"lineHeight":1.35},{"type":"text","version":289,"versionNonce":899327370,"index":"bNO","isDeleted":false,"id":"dgxTDvs79xuwFIobqLkgJ","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3968.706114617044,"y":2069.256885332739,"strokeColor":"#000","backgroundColor":"transparent","width":83.99997532367706,"height":37.800000000000004,"seed":263647791,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724181438352,"link":null,"locked":false,"fontSize":28,"fontFamily":6,"text":"Server","textAlign":"center","verticalAlign":"middle","containerId":"0GkAM9ujTYhmlnjxzOKt8","originalText":"Server","autoResize":true,"lineHeight":1.35},{"type":"text","version":288,"versionNonce":1773635919,"index":"bNP","isDeleted":false,"id":"qKz16IZmYa9yYs5aGcgJu","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3967.962179525994,"y":2584.452459709908,"strokeColor":"#000","backgroundColor":"transparent","width":83.99997532367706,"height":37.800000000000004,"seed":529978447,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170946643,"link":null,"locked":false,"fontSize":28,"fontFamily":6,"text":"Server","textAlign":"center","verticalAlign":"middle","containerId":"9_4FTLrjz3neV1MMnx8e-","originalText":"Server","autoResize":true,"lineHeight":1.35},{"type":"text","version":288,"versionNonce":1448851233,"index":"bNQ","isDeleted":false,"id":"zW3EqStl6OTFEM3-J_9W9","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":4269.8756665056135,"y":2069.256885332739,"strokeColor":"#000","backgroundColor":"transparent","width":121.8839521408081,"height":37.800000000000004,"seed":158691951,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170946643,"link":null,"locked":false,"fontSize":28,"fontFamily":6,"text":"Database","textAlign":"center","verticalAlign":"middle","containerId":"Qhjel9FnbzEyJzHD4GM9c","originalText":"Database","autoResize":true,"lineHeight":1.35},{"type":"text","version":288,"versionNonce":397903727,"index":"bNR","isDeleted":false,"id":"OZBXHsqY7rJXtBDNrRruP","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":4269.8756665056135,"y":2584.452459709908,"strokeColor":"#000","backgroundColor":"transparent","width":121.8839521408081,"height":37.800000000000004,"seed":370887823,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170946643,"link":null,"locked":false,"fontSize":28,"fontFamily":6,"text":"Database","textAlign":"center","verticalAlign":"middle","containerId":"S6mGQ1iMw2hpVn1P5p206","originalText":"Database","autoResize":true,"lineHeight":1.35},{"type":"text","version":10,"versionNonce":117058305,"index":"bNS","isDeleted":false,"id":"Yb5bzlTXeG-YvaYnTx9zf","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3750.4042533897423,"y":2200.3806687031015,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":172.59191417694092,"height":37.800000000000004,"seed":1631642287,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170946643,"link":null,"locked":false,"fontSize":28,"fontFamily":6,"text":"Request Data","textAlign":"center","verticalAlign":"middle","containerId":"UeP7ulCPjlRVPBflqbUsF","originalText":"Request Data","autoResize":true,"lineHeight":1.35},{"type":"text","version":10,"versionNonce":491962767,"index":"bNT","isDeleted":false,"id":"rSFQxRwsb-I0HD1VVn_oQ","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":4094.9875171368267,"y":2289.656436104199,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":145.991943359375,"height":37.800000000000004,"seed":2072949967,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170946643,"link":null,"locked":false,"fontSize":28,"fontFamily":6,"text":"Query Data","textAlign":"center","verticalAlign":"middle","containerId":"W_z6AveOZp0paPgOh87u1","originalText":"Query Data","autoResize":true,"lineHeight":1.35},{"type":"text","version":10,"versionNonce":660546273,"index":"bNU","isDeleted":false,"id":"Pp3yCkvf2m-CnFVGc5Br5","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":4095.782361539531,"y":2378.9322035052974,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":154.0279188156128,"height":37.800000000000004,"seed":1285374703,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170946643,"link":null,"locked":false,"fontSize":28,"fontFamily":6,"text":"Return Data","textAlign":"center","verticalAlign":"middle","containerId":"Rq5CXvgmxOkxT-5YR7I-6","originalText":"Return Data","autoResize":true,"lineHeight":1.35},{"type":"text","version":11,"versionNonce":1539422127,"index":"bNV","isDeleted":false,"id":"K9WMk-f7xJed7Mc4mYUH_","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3698.6291033428306,"y":2468.207970906395,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":285.76787853240967,"height":37.800000000000004,"seed":888474895,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170946643,"link":null,"locked":false,"fontSize":28,"fontFamily":6,"text":"Return Data Response","textAlign":"center","verticalAlign":"middle","containerId":"hezCDOXxoLKv8nnvN5Ml4","originalText":"Return Data Response","autoResize":true,"lineHeight":1.35}],"files":{}}',language:iK},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${iY}.svg`}},title:iX,description:iO},iH="excalidraw";h.qB[iH],h.vq;let ij="excalidraw",iV=`${ij}-7`,iQ="Bar Chart",iJ="A simple bar chart",iZ={id:iV,category:h.qB[ij],data:{...h.vq,id:iV,title:iQ,description:iJ,data:{data:'{"type":"excalidraw/clipboard","elements":[{"type":"rectangle","version":1047,"versionNonce":1800028047,"index":"b4Y","isDeleted":false,"id":"qnsJQLmFc5WUbQQ3KurqQ","fillStyle":"hachure","strokeWidth":1,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":4750.2671951166885,"y":2093.978201024247,"strokeColor":"#000000","backgroundColor":"#ced4da","width":512.5390931532435,"height":411.5635310861691,"seed":236782159,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170934025,"link":null,"locked":false},{"type":"line","version":2050,"versionNonce":2100059873,"index":"b5n","isDeleted":false,"id":"s-4iLtW4ocNXSvGQJyBhp","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":1.581177229097685,"x":4605.487539211442,"y":2303.0062321771634,"strokeColor":"#000000","backgroundColor":"#ced4da","width":355.52734375,"height":5.64453125,"seed":1382138767,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724165070942,"link":null,"locked":false,"startBinding":null,"endBinding":null,"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":null,"points":[[0,0],[355.52734375,-5.64453125]]},{"type":"rectangle","version":2075,"versionNonce":1437531471,"index":"b5o","isDeleted":false,"id":"MpaK-zgLGmUQpwP-dCu0K","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":1.581177229097685,"x":4893.581013169998,"y":2064.9204430881623,"strokeColor":"#000000","backgroundColor":"#82c91e","width":82.548828125,"height":302.46027356700375,"seed":1537243567,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165260487,"link":null,"locked":false},{"type":"rectangle","version":2142,"versionNonce":611900065,"index":"b5p","isDeleted":false,"id":"dQddLEto4rnjLGWBzksyL","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":1.581177229097685,"x":4824.47274264464,"y":2247.529443629162,"strokeColor":"#000000","backgroundColor":"#fa5252","width":65.90820312500003,"height":143.9501953125,"seed":1407413199,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165070942,"link":null,"locked":false},{"type":"rectangle","version":2301,"versionNonce":1822875265,"index":"b5q","isDeleted":false,"id":"2WyavINR4WNsrASovf6IM","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":1.581177229097685,"x":4793.062580438689,"y":2379.1585191749377,"strokeColor":"#000000","backgroundColor":"#4c6ef5","width":61.42089843750004,"height":78.4814453125,"seed":1195579887,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724165070942,"link":null,"locked":false},{"type":"text","version":1986,"versionNonce":1373097313,"index":"b5r","isDeleted":false,"id":"7zr6D6h4v2dQJShQPBTEd","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":6.281574192062125,"x":4975.164596344696,"y":2193.8673816607197,"strokeColor":"#000000","backgroundColor":"transparent","width":86.51679992675781,"height":45.133515219551,"seed":717751311,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170912893,"link":null,"locked":false,"fontSize":33.4322334959637,"fontFamily":6,"text":"green","textAlign":"left","verticalAlign":"top","containerId":null,"originalText":"green","autoResize":true,"lineHeight":1.35},{"type":"text","version":1464,"versionNonce":1150745103,"index":"b62","isDeleted":false,"id":"jk1KwV9NhR1Fgtr-19l6U","fillStyle":"solid","strokeWidth":1,"strokeStyle":"dotted","roughness":1,"opacity":100,"angle":0,"x":5111.976065653111,"y":2207.7066509226433,"strokeColor":"#000000","backgroundColor":"transparent","width":28.67998880147934,"height":27,"seed":1124502383,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170925205,"link":null,"locked":false,"fontSize":20,"fontFamily":6,"text":"8.5","textAlign":"left","verticalAlign":"top","containerId":null,"originalText":"8.5","autoResize":true,"lineHeight":1.35},{"type":"text","version":1512,"versionNonce":282001487,"index":"b63","isDeleted":false,"id":"rpNZ4N5KfZNGg6Eaqrk9a","fillStyle":"solid","strokeWidth":1,"strokeStyle":"dotted","roughness":1,"opacity":100,"angle":0,"x":4952.674559344483,"y":2307.2830733494584,"strokeColor":"#000000","backgroundColor":"transparent","width":12.219999074935913,"height":27,"seed":270615951,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170923544,"link":null,"locked":false,"fontSize":20,"fontFamily":6,"text":"2","textAlign":"left","verticalAlign":"top","containerId":null,"originalText":"2","autoResize":true,"lineHeight":1.35},{"type":"text","version":1590,"versionNonce":2138289935,"index":"b64","isDeleted":false,"id":"-pdLbFlxklAI04CXRXCw9","fillStyle":"solid","strokeWidth":1,"strokeStyle":"dotted","roughness":1,"opacity":100,"angle":0,"x":4884.155556653207,"y":2407.495377012723,"strokeColor":"#000000","backgroundColor":"transparent","width":12.900000810623169,"height":27,"seed":2048900015,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170921475,"link":null,"locked":false,"fontSize":20,"fontFamily":6,"text":"1","textAlign":"left","verticalAlign":"top","containerId":null,"originalText":"1","autoResize":true,"lineHeight":1.35},{"type":"text","version":2091,"versionNonce":812893985,"index":"b7q","isDeleted":false,"id":"NnQC8LjMc-W52y9u2PHmR","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":6.281574192062125,"x":4865.341519121376,"y":2294.9335879032483,"strokeColor":"#000000","backgroundColor":"transparent","width":49.44296097755432,"height":45.133515219551,"seed":1036835183,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170914574,"link":null,"locked":false,"fontSize":33.4322334959637,"fontFamily":6,"text":"red","textAlign":"left","verticalAlign":"top","containerId":null,"originalText":"red","autoResize":true,"lineHeight":1.35},{"type":"text","version":2126,"versionNonce":640103745,"index":"b7r","isDeleted":false,"id":"RNQC_6ArcdGR7wfnKCGhV","fillStyle":"solid","strokeWidth":1,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":6.281574192062125,"x":4793.491265535639,"y":2398.652645190379,"strokeColor":"#000000","backgroundColor":"transparent","width":67.52857041358948,"height":45.133515219551,"seed":955110287,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170917009,"link":null,"locked":false,"fontSize":33.4322334959637,"fontFamily":6,"text":"blue","textAlign":"left","verticalAlign":"top","containerId":null,"originalText":"blue","autoResize":true,"lineHeight":1.35}],"files":{}}',language:ij},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${iV}.svg`}},title:iQ,description:iJ},i0="excalidraw",i1=`${i0}-8`,i4="Flowchart",i2="A simple flowchart diagram showing a process with multiple steps.",i5={id:i1,category:h.qB[i0],data:{...h.vq,id:i1,title:i4,description:i2,data:{data:'{"type":"excalidraw/clipboard","elements":[{"type":"rectangle","version":183,"versionNonce":1316790671,"index":"bMi","isDeleted":false,"id":"D94R28dVzx8P-15GJrb8O","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":2889.325185520151,"y":2012.9800346950256,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":236.08000850802156,"height":83.47452126659728,"seed":1340230401,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"v6WtorgJ7RJyb00bkTDwV"},{"id":"WS5gbHuMBHNrEbX_xy07c","type":"arrow"}],"updated":1724170959956,"link":null,"locked":false},{"type":"rectangle","version":184,"versionNonce":212834223,"index":"bMj","isDeleted":false,"id":"vsnCStAqy9HZEMLqfgGPe","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":2863.9631765740082,"y":2246.3292645993765,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":286.80402640030735,"height":83.47452126659728,"seed":1581466337,"groupIds":[],"frameId":null,"roundness":{"type":3},"boundElements":[{"type":"text","id":"2vMGpd5PelPWreod8xH3i"},{"id":"WS5gbHuMBHNrEbX_xy07c","type":"arrow"},{"id":"ybrvjfOAUjyZosnrb_r9b","type":"arrow"}],"updated":1724170959956,"link":null,"locked":false},{"type":"diamond","version":186,"versionNonce":291424719,"index":"bMk","isDeleted":false,"id":"yUUAzbLj1HcN8fGAo-Wly","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":2816.194603065341,"y":2424.661196396198,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":382.34117341764113,"height":382.52732943352436,"seed":159006401,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"NkPR5YT9YXA_yhxcXY7Dc"},{"id":"ybrvjfOAUjyZosnrb_r9b","type":"arrow"},{"id":"WxQ6wsHpDfc5Cm46HQ9UY","type":"arrow"},{"id":"jSIc2pP_fepALxYMqxInW","type":"arrow"},{"id":"4NKSeebQbILh0SPGqySSM","type":"arrow"}],"updated":1724170959956,"link":null,"locked":false},{"type":"rectangle","version":183,"versionNonce":966965231,"index":"bMl","isDeleted":false,"id":"Ajt1e_sXdvfuXJKjXdQCa","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":2653.4896122619025,"y":2957.0632344674777,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":174.4230685349803,"height":83.47452126659728,"seed":1344716449,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"Aur1WUdNTFhsaPUoLiu0G"},{"id":"WxQ6wsHpDfc5Cm46HQ9UY","type":"arrow"}],"updated":1724170959956,"link":null,"locked":false},{"type":"rectangle","version":183,"versionNonce":730063375,"index":"bMm","isDeleted":false,"id":"HbRJ0a_MLeQ7PBiUl0hdg","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":2922.7239291936785,"y":2957.0632344674777,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":169.28252116096652,"height":83.47452126659728,"seed":821576321,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"9Ou-MstbbOTeC7DdlPR6W"},{"id":"jSIc2pP_fepALxYMqxInW","type":"arrow"}],"updated":1724170959956,"link":null,"locked":false},{"type":"rectangle","version":183,"versionNonce":939182127,"index":"bMn","isDeleted":false,"id":"v5qTXYxelpG5DT9YsgiG_","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":3186.817698751441,"y":2957.0632344674777,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":100.14438111911558,"height":83.47452126659728,"seed":682510945,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"V_DvI-EbZaM7zl0uWrb6J"},{"id":"4NKSeebQbILh0SPGqySSM","type":"arrow"}],"updated":1724170959956,"link":null,"locked":false},{"type":"arrow","version":623,"versionNonce":1663223681,"index":"bMo","isDeleted":false,"id":"WS5gbHuMBHNrEbX_xy07c","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":3007.365012003071,"y":2096.216423113671,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":0.18836618305613229,"height":137.92267491094594,"seed":1880643137,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[{"type":"text","id":"RR7vsQ3CAocVyigUPVNkb"}],"updated":1724170972148,"link":null,"locked":false,"startBinding":{"elementId":"D94R28dVzx8P-15GJrb8O","focus":0.0011013726385730644,"gap":1,"fixedPoint":null},"endBinding":{"elementId":"vsnCStAqy9HZEMLqfgGPe","focus":-0.0009113408339064903,"gap":12.190166574759814,"fixedPoint":null},"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":"arrow","points":[[0,0],[0.18836618305613229,60.14386575894696],[0,137.92267491094594]],"elbowed":false},{"type":"arrow","version":580,"versionNonce":1195100271,"index":"bMp","isDeleted":false,"id":"ybrvjfOAUjyZosnrb_r9b","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":3008.313124487039,"y":2330.752359971276,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":1.145319880633319,"height":83.85584805692876,"seed":2048255521,"groupIds":[],"frameId":null,"roundness":{"type":2},"boundElements":[],"updated":1724170959956,"link":null,"locked":false,"startBinding":{"elementId":"vsnCStAqy9HZEMLqfgGPe","focus":-0.012607332081419903,"gap":1,"fixedPoint":null},"endBinding":{"elementId":"yUUAzbLj1HcN8fGAo-Wly","focus":-0.006588892615217902,"gap":7.2464122946440455,"fixedPoint":null},"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":"arrow","points":[[0,0],[-0.9481124839679582,46.48013115980985],[-1.145319880633319,83.85584805692876]],"elbowed":false},{"type":"arrow","version":584,"versionNonce":66941071,"index":"bMq","isDeleted":false,"id":"WxQ6wsHpDfc5Cm46HQ9UY","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":2906.501326040291,"y":2713.348342455671,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":165.80053505307978,"height":238.71489201180657,"seed":831945217,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"K-J616EysR9KiCmnT5pkf"}],"updated":1724170981219,"link":null,"locked":false,"startBinding":{"elementId":"yUUAzbLj1HcN8fGAo-Wly","focus":-0.023070600812081503,"gap":1,"fixedPoint":null},"endBinding":{"elementId":"Ajt1e_sXdvfuXJKjXdQCa","focus":-0.000004076779342118766,"gap":11.00310390621803,"fixedPoint":null},"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":"arrow","points":[[0,0],[-165.80053505307978,238.71489201180657]],"elbowed":false},{"type":"arrow","version":587,"versionNonce":389973679,"index":"bMr","isDeleted":false,"id":"jSIc2pP_fepALxYMqxInW","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":3008.313124487039,"y":2812.097845515802,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":0.9481124839680888,"height":139.96538895167578,"seed":2006553057,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"GaS0X_K83p3ZCGYehzYbR"}],"updated":1724170981219,"link":null,"locked":false,"startBinding":{"elementId":"yUUAzbLj1HcN8fGAo-Wly","focus":-0.018074435928674585,"gap":2.0118654785726733,"fixedPoint":null},"endBinding":{"elementId":"HbRJ0a_MLeQ7PBiUl0hdg","focus":-0.0000021002887912619044,"gap":11.00310390621712,"fixedPoint":null},"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":"arrow","points":[[0,0],[-0.9481124839680888,139.96538895167578]],"elbowed":false},{"type":"arrow","version":584,"versionNonce":1782044879,"index":"bMs","isDeleted":false,"id":"4NKSeebQbILh0SPGqySSM","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":0,"opacity":100,"angle":0,"x":3101.0745967040093,"y":2720.5062826542826,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":135.81517409292837,"height":231.55695181319516,"seed":1630449089,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[{"type":"text","id":"MAuV-XdBKKUjbgV9CsP2S"}],"updated":1724170981219,"link":null,"locked":false,"startBinding":{"elementId":"yUUAzbLj1HcN8fGAo-Wly","focus":0.005925826821056805,"gap":2.0118654785724175,"fixedPoint":null},"endBinding":{"elementId":"v5qTXYxelpG5DT9YsgiG_","focus":-0.0000023668639222123058,"gap":11.00310390621712,"fixedPoint":null},"lastCommittedPoint":null,"startArrowhead":null,"endArrowhead":"arrow","points":[[0,0],[135.81517409292837,231.55695181319516]],"elbowed":false},{"type":"text","version":260,"versionNonce":467356719,"index":"bMt","isDeleted":false,"id":"v6WtorgJ7RJyb00bkTDwV","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":2924.997220499641,"y":2030.4172953283241,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":164.73593854904175,"height":48.6,"seed":2103263873,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170964676,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Christmas","textAlign":"center","verticalAlign":"middle","containerId":"D94R28dVzx8P-15GJrb8O","originalText":"Christmas","autoResize":true,"lineHeight":1.35},{"type":"text","version":260,"versionNonce":460460609,"index":"bMu","isDeleted":false,"id":"2vMGpd5PelPWreod8xH3i","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":2904.0812313391034,"y":2263.766525232675,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":206.5679168701172,"height":48.6,"seed":544426593,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170964676,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Go shopping","textAlign":"center","verticalAlign":"middle","containerId":"vsnCStAqy9HZEMLqfgGPe","originalText":"Go shopping","autoResize":true,"lineHeight":1.35},{"type":"text","version":260,"versionNonce":438300239,"index":"bMv","isDeleted":false,"id":"NkPR5YT9YXA_yhxcXY7Dc","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":2946.9619108850834,"y":2567.1930287545792,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":120.63597106933594,"height":97.2,"seed":658331201,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170964676,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Let me \\nthink","textAlign":"center","verticalAlign":"middle","containerId":"yUUAzbLj1HcN8fGAo-Wly","originalText":"Let me think","autoResize":true,"lineHeight":1.35},{"type":"text","version":260,"versionNonce":181936673,"index":"bMw","isDeleted":false,"id":"Aur1WUdNTFhsaPUoLiu0G","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":2683.0291673404736,"y":2974.5004951007763,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":115.34395837783813,"height":48.6,"seed":77260321,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170964676,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Laptop","textAlign":"center","verticalAlign":"middle","containerId":"Ajt1e_sXdvfuXJKjXdQCa","originalText":"Laptop","autoResize":true,"lineHeight":1.35},{"type":"text","version":260,"versionNonce":1204505711,"index":"bMx","isDeleted":false,"id":"9Ou-MstbbOTeC7DdlPR6W","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":2950.9892074896156,"y":2974.5004951007763,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":112.7519645690918,"height":48.6,"seed":595294721,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170964676,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"iPhone","textAlign":"center","verticalAlign":"middle","containerId":"HbRJ0a_MLeQ7PBiUl0hdg","originalText":"iPhone","autoResize":true,"lineHeight":1.35},{"type":"text","version":260,"versionNonce":1722889729,"index":"bMy","isDeleted":false,"id":"V_DvI-EbZaM7zl0uWrb6J","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3207.891901802225,"y":2974.5004951007763,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":57.99597501754761,"height":48.6,"seed":1692307937,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170964676,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Car","textAlign":"center","verticalAlign":"middle","containerId":"v5qTXYxelpG5DT9YsgiG_","originalText":"Car","autoResize":true,"lineHeight":1.35},{"type":"text","version":84,"versionNonce":10872463,"index":"bMz","isDeleted":false,"id":"RR7vsQ3CAocVyigUPVNkb","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":2918.1750365029643,"y":2147.0919102804996,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":178.37995100021362,"height":48.6,"seed":1574153665,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170964676,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Get money","textAlign":"center","verticalAlign":"middle","containerId":"WS5gbHuMBHNrEbX_xy07c","originalText":"Get money","autoResize":true,"lineHeight":1.35},{"type":"text","version":84,"versionNonce":838651361,"index":"bN0","isDeleted":false,"id":"K-J616EysR9KiCmnT5pkf","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":2706.5727966882764,"y":2857.826235863888,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":68.25598859786987,"height":48.6,"seed":1434078625,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170964676,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"One","textAlign":"center","verticalAlign":"middle","containerId":"WxQ6wsHpDfc5Cm46HQ9UY","originalText":"One","autoResize":true,"lineHeight":1.35},{"type":"text","version":84,"versionNonce":325598383,"index":"bN1","isDeleted":false,"id":"GaS0X_K83p3ZCGYehzYbR","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":2972.6250293980906,"y":2857.826235863889,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":69.47996520996094,"height":48.6,"seed":50459009,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170964676,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Two","textAlign":"center","verticalAlign":"middle","containerId":"jSIc2pP_fepALxYMqxInW","originalText":"Two","autoResize":true,"lineHeight":1.35},{"type":"text","version":85,"versionNonce":1674209729,"index":"bN2","isDeleted":false,"id":"MAuV-XdBKKUjbgV9CsP2S","fillStyle":"solid","strokeWidth":2,"strokeStyle":"solid","roughness":1,"opacity":100,"angle":0,"x":3189.423782637758,"y":2857.826235863889,"strokeColor":"#1e1e1e","backgroundColor":"transparent","width":94.93197631835938,"height":48.6,"seed":195696993,"groupIds":[],"frameId":null,"roundness":null,"boundElements":[],"updated":1724170964676,"link":null,"locked":false,"fontSize":36,"fontFamily":6,"text":"Three","textAlign":"center","verticalAlign":"middle","containerId":"4NKSeebQbILh0SPGqySSM","originalText":"Three","autoResize":true,"lineHeight":1.35}],"files":{}}',language:i0},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${i1}.svg`}},title:i4,description:i2},i9=`digraph finite_state_machine {
	rankdir=LR;
	size="8,5"
	node [shape = doublecircle]; Start EndA EndB Final;
	node [shape = circle];
	Start -> Choice1 [label = "SS(B)"];
	Start -> Choice2 [label = "SS(S)"];
	Choice2 -> EndA [label = "S($end)"];
	Choice1 -> State1 [label = "SS(b)"];
	Choice1 -> State2 [label = "SS(a)"];
	Choice1 -> EndB [label = "S(A)"];
	State2 -> State3 [label = "S(b)"];
	State2 -> State2 [label = "S(a)"];
	State1 -> State1 [label = "S(b)"];
	State1 -> State2 [label = "S(a)"];
	State3 -> Final [label = "S(b)"];
	State3 -> State2 [label = "S(a)"];
	Final -> State1 [label = "S(b)"];
	Final -> State2 [label = "S(a)"];
}`,i3="graphviz",i8=`${i3}-1`,i7="State Diagram",i6="Show the transitions between states in a finite state machine.",de={id:i8,category:h.qB[i3],data:{...h.vq,id:i8,title:i7,description:i6,data:{data:i9,language:i3},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${i8}.svg`}},title:i7,description:i6},da=`digraph D {
  subgraph cluster_frontend {
    label = "Frontend";
    subgraph cluster_ui {
      label = "UI Layer";
      React;
      Components;
    }
    subgraph cluster_state {
      label = "State";
      Redux;
      Hooks;
    }
  }
  subgraph cluster_backend {
    label = "Backend";
    subgraph cluster_api {
      label = "API";
      REST;
      GraphQL;
    }
    subgraph cluster_db {
      label = "Data";
      PostgreSQL;
      Redis;
    }
  }
  React -> Redux;
  REST -> PostgreSQL;
  GraphQL -> Redis;
}`,dt="graphviz",di=`${dt}-2`,dd="Subgraph / Cluster",dn="Hierarchical grouping with nested clusters and labeled subgraphs.",dl={id:di,category:h.qB[dt],data:{...h.vq,id:di,title:dd,description:dn,data:{data:da,language:dt},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${di}.svg`}},title:dd,description:dn},ds=`digraph struct {
  rankdir=LR;
  node [shape=record];
  User [label="<f0> id |<f1> name |<f2> email"];
  Order [label="<f0> order_id |<f1> user_id |<f2> total |<f3> status"];
  Item [label="<f0> item_id |<f1> order_id |<f2> product |<f3> qty"];
  User:f0 -> Order:f1;
  Order:f0 -> Item:f1;
}`,dr="graphviz",dc=`${dr}-3`,dp="Record / Struct",dm="Record-based nodes with fields and port-based edges for struct or schema layout.",db={id:dc,category:h.qB[dr],data:{...h.vq,id:dc,title:dp,description:dm,data:{data:ds,language:dr},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${dc}.svg`}},title:dp,description:dm},dg=`graph G {
  layout=fdp;
  A -- B [label="2"];
  A -- C [label="1"];
  B -- C [label="4"];
  B -- D [label="3"];
  C -- D [label="1"];
  D -- E [label="2"];
  C -- E [label="5"];
}`,df="graphviz",dh=`${df}-4`,du="Undirected Graph",dy="Undirected graph with edge labels; use with neato or fdp layout for network-style diagrams.",dw={id:dh,category:h.qB[df],data:{...h.vq,id:dh,title:du,description:dy,data:{data:dg,language:df},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${dh}.svg`}},title:du,description:dy},dx=`digraph shapes {
  node [style=filled];
  Start [shape=box, fillcolor=lightblue];
  Process [shape=ellipse, fillcolor=lightgreen];
  Decision [shape=diamond, fillcolor=lightyellow];
  End [shape=doublecircle, fillcolor=lightcoral];
  Input [shape=trapezium, fillcolor=lavender];
  Start -> Input -> Process -> Decision;
  Decision -> Process [label="yes"];
  Decision -> End [label="no"];
}`,dv="graphviz",dB=`${dv}-5`,dk="Node Shapes",dP="Various node shapes (box, ellipse, diamond, trapezium) with style=filled and colors.",dS={id:dB,category:h.qB[dv],data:{...h.vq,id:dB,title:dk,description:dP,data:{data:dx,language:dv},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${dB}.svg`}},title:dk,description:dP},dN=`journey
    title My working day
    section Go to work
      Make tea: 5: Me
      Go upstairs: 3: Me
      Do work: 1: Me, Cat
    section Go home
      Go downstairs: 5: Me
      Sit down: 3: Me
`,dM="mermaid-1",dC="User Journey",dR="Show the steps in a user journey, including the time and people involved.",dE={id:dM,category:h.qB.mermaid,data:{...h.vq,id:dM,title:dC,description:dR,data:{data:dN,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${dM}.svg`}},title:dC,description:dR},dL=`stateDiagram-v2
    [*] --\x3e Still
    Still --\x3e [*]
    Still --\x3e Moving
    Moving --\x3e Still
    Moving --\x3e Crash
    Crash --\x3e [*]
`,d_="mermaid-2",dD="State Diagram",dF="Show the transitions between states in a state diagram.",dz={id:d_,category:h.qB.mermaid,data:{...h.vq,id:d_,title:dD,description:dF,data:{data:dL,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${d_}.svg`}},title:dD,description:dF},dq=`graph TD
A[You] --\x3e|Decide to explore| B(Magical Garden Entrance)
B --\x3e C{Choose a Path}
C --\x3e|Left Path| D[Talking Flowers]
C --\x3e|Right Path| E[Whispering Trees]
D --\x3e F[Tea Party with the Flowers]
E --\x3e G[Secret Treehouse Meeting]
F --\x3e H{Find a Hidden Key?}
G --\x3e I{Discover a Map?}
H --\x3e|Yes| J[Unlock the Treasure Chest]
I --\x3e|Yes| K[Follow the Map to a Hidden Glade]
J --\x3e L[Discover Ancient Artifacts]
K --\x3e M[Find the Legendary Gemstone]
`,dI="mermaid-3",dA="Flowchart",dG="Show the flow of a process or system.",dT={id:dI,category:h.qB.mermaid,data:{...h.vq,id:dI,title:dA,description:dG,data:{data:dq,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${dI}.svg`}},title:dA,description:dG},d$=`sequenceDiagram
    Alice->>+John: Hello John, how are you?
    Alice->>+John: John, can you hear me?
    John--\x3e>-Alice: Hi Alice, I can hear you!
    John--\x3e>-Alice: I feel great!
`,dW="mermaid-4",dK="Sequence Diagram",dY="Show the interactions between objects in a sequence diagram.",dX={id:dW,category:h.qB.mermaid,data:{...h.vq,id:dW,title:dK,description:dY,data:{data:d$,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${dW}.svg`}},title:dK,description:dY},dO=`classDiagram
    Animal <|-- Duck
    Animal <|-- Fish
    Animal <|-- Zebra
    Animal : +int age
    Animal : +String gender
    Animal: +isMammal()
    Animal: +mate()
    class Duck{
      +String beakColor
      +swim()
      +quack()
    }
    class Fish{
      -int sizeInFeet
      -canEat()
    }
    class Zebra{
      +bool is_wild
      +run()
    }
`,dU="mermaid-5",dH="Class Diagram",dj="Show the relationships between classes in a class diagram.",dV={id:dU,category:h.qB.mermaid,data:{...h.vq,id:dU,title:dH,description:dj,data:{data:dO,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${dU}.svg`}},title:dH,description:dj},dQ=`erDiagram
    CUSTOMER }|..|{ DELIVERY-ADDRESS : has
    CUSTOMER ||--o{ ORDER : places
    CUSTOMER ||--o{ INVOICE : "liable for"
    DELIVERY-ADDRESS ||--o{ ORDER : receives
    INVOICE ||--|{ ORDER : covers
    ORDER ||--|{ ORDER-ITEM : includes
    PRODUCT-CATEGORY ||--|{ PRODUCT : contains
    PRODUCT ||--o{ ORDER-ITEM : "ordered in"
`,dJ="mermaid-6",dZ="Entity Relationship Diagram",d0="Show the relationships between entities in an entity relationship diagram.",d1={id:dJ,category:h.qB.mermaid,data:{...h.vq,id:dJ,title:dZ,description:d0,data:{data:dQ,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${dJ}.svg`}},title:dZ,description:d0},d4=`gantt
    title A Gantt Diagram
    dateFormat  YYYY-MM-DD
    section Section
    A task           :a1, 2014-01-01, 30d
    Another task     :after a1  , 20d
    section Another
    Task in sec      :2014-01-12  , 12d
    another task      : 24d
`,d2="mermaid-7",d5="Gantt Diagram",d9="Show the tasks and their schedule in a Gantt diagram.",d3={id:d2,category:h.qB.mermaid,data:{...h.vq,id:d2,title:d5,description:d9,data:{data:d4,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${d2}.svg`}},title:d5,description:d9},d8=`pie title Pets adopted by volunteers
    "Dogs" : 386
    "Cats" : 85
    "Rats" : 15
`,d7="mermaid-8",d6="Pie Chart",ne="Show the distribution of data in a pie chart.",na={id:d7,category:h.qB.mermaid,data:{...h.vq,id:d7,title:d6,description:ne,data:{data:d8,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${d7}.svg`}},title:d6,description:ne},nt=`mindmap
  root((mindmap))
    Origins
      Long history
      ::icon(fa fa-book)
      Popularisation
        British popular psychology author Tony Buzan
    Research
      On effectivness<br/>and features
      On Automatic creation
        Uses
            Creative techniques
            Strategic planning
            Argument mapping
    Tools
      Pen and paper
      Mermaid
`,ni="mermaid-9",nd="Mindmap",nn="Show hierarchical data in a mindmap.",no={id:ni,category:h.qB.mermaid,data:{...h.vq,id:ni,title:nd,description:nn,data:{data:nt,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ni}.svg`}},title:nd,description:nn},nl=`quadrantChart
    title Reach and engagement of campaigns
    x-axis Low Reach --\x3e High Reach
    y-axis Low Engagement --\x3e High Engagement
    quadrant-1 We should expand
    quadrant-2 Need to promote
    quadrant-3 Re-evaluate
    quadrant-4 May be improved
    Campaign A: [0.3, 0.6]
    Campaign B: [0.45, 0.23]
    Campaign C: [0.57, 0.69]
    Campaign D: [0.78, 0.34]
    Campaign E: [0.40, 0.34]
    Campaign F: [0.35, 0.78]
`,ns="mermaid-10",nr="Quadrant Chart",nc="Plot data in 4 quadrants to show relationships between two sets of data.",np={id:ns,category:h.qB.mermaid,data:{...h.vq,id:ns,title:nr,description:nc,data:{data:nl,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ns}.svg`}},title:nr,description:nc},nm=`gitGraph
    commit
    commit
    branch develop
    checkout develop
    commit
    commit
    checkout main
    merge develop
    commit
    commit
`,nb="mermaid-11",ng="Git Graph",nf="Show the relationship between branches and commits in a Git repository.",nh={id:nb,category:h.qB.mermaid,data:{...h.vq,id:nb,title:ng,description:nf,data:{data:nm,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${nb}.svg`}},title:ng,description:nf},nu=`xychart-beta
    title "Sales Revenue"
    x-axis [jan, feb, mar, apr, may, jun, jul, aug, sep, oct, nov, dec]
    y-axis "Revenue (in $)" 4000 --\x3e 11000
    bar [5000, 6000, 7500, 8200, 9500, 10500, 11000, 10200, 9200, 8500, 7000, 6000]
    line [5000, 6000, 7500, 8200, 9500, 10500, 11000, 10200, 9200, 8500, 7000, 6000]`,ny="mermaid-12",nw="XY Chart",nx="Plot data in a XY chart to show relationships between two sets of data.",nv={id:ny,category:h.qB.mermaid,data:{...h.vq,id:ny,title:nw,description:nx,data:{data:nu,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ny}.svg`}},title:nw,description:nx},nB=`block-beta
columns 3
doc>"Document"]:3
space down1<[" "]>(down) space

block:e:3
      l["left"]
      m("A wide one in the middle")
      r["right"]
end
space down2<[" "]>(down) space
db[("DB")]:3
space:3
D space C
db --\x3e D
C --\x3e db
D --\x3e C
style m fill:#d6d,stroke:#333,stroke-width:4px
`,nk="mermaid-13",nP="Block Diagram",nS="Show a block diagram with multiple columns and blocks.",nN={id:nk,category:h.qB.mermaid,data:{...h.vq,id:nk,title:nP,description:nS,data:{data:nB,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${nk}.svg`}},title:nP,description:nS},nM=`---
config:
  sankey:
    showValues: false
---
sankey-beta

%% source,target,value
Electricity grid,Over generation / exports,104.453
Electricity grid,Heating and cooling - homes,113.726
Electricity grid,H2 conversion,27.14
`,nC="mermaid-14",nR="Sankey",nE="Show a Sankey diagram with multiple columns and blocks.",nL={id:nC,category:h.qB.mermaid,data:{...h.vq,id:nC,title:nR,description:nE,data:{data:nM,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${nC}.svg`}},title:nR,description:nE},n_=`flowchart TD
    A[Christmas] --\x3e|Get money| B(Go shopping)
    B --\x3e C{Let me think}
    C --\x3e|One| D[Laptop]
    C --\x3e|Two| E[iPhone]
    C --\x3e|Three| F[fa:fa-car Car]
`,nD="mermaid-15",nF="Flowchart",nz="Show the flow of a process in a flowchart.",nq={id:nD,category:h.qB.mermaid,data:{...h.vq,id:nD,title:nF,description:nz,data:{data:n_,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${nD}.svg`}},title:nF,description:nz};h.qB.mermaid,h.vq,h.vq.metaData,(0,o.Rk)();h.qB.mermaid,h.vq,h.vq.metaData,(0,o.Rk)();let nI=`requirementDiagram

    requirement test_req {
    id: 1
    text: the test text.
    risk: high
    verifymethod: test
    }

    functionalRequirement test_req2 {
    id: 1.1
    text: the second test text.
    risk: low
    verifymethod: inspection
    }

    performanceRequirement test_req3 {
    id: 1.2
    text: the third test text.
    risk: medium
    verifymethod: demonstration
    }

    interfaceRequirement test_req4 {
    id: 1.2.1
    text: the fourth test text.
    risk: medium
    verifymethod: analysis
    }

    physicalRequirement test_req5 {
    id: 1.2.2
    text: the fifth test text.
    risk: medium
    verifymethod: analysis
    }

    designConstraint test_req6 {
    id: 1.2.3
    text: the sixth test text.
    risk: medium
    verifymethod: analysis
    }

    element test_entity {
    type: simulation
    }

    element test_entity2 {
    type: word doc
    docRef: reqs/test_entity
    }

    element test_entity3 {
    type: "test suite"
    docRef: github.com/all_the_tests
    }


    test_entity - satisfies -> test_req2
    test_req - traces -> test_req2
    test_req - contains -> test_req3
    test_req3 - contains -> test_req4
    test_req4 - derives -> test_req5
    test_req5 - refines -> test_req6
    test_entity3 - verifies -> test_req5
    test_req <- copies - test_entity2`,nA="mermaid-18",nG="Requirements Diagram",nT="Define requirements and their relationships.",n$={id:nA,category:h.qB.mermaid,data:{...h.vq,id:nA,title:nG,description:nT,data:{data:nI,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${nA}.svg`}},title:nG,description:nT},nW=`---
title: "Grades"
---
radar-beta
  axis m["Math"], s["Science"], e["English"]
  axis h["History"], g["Geography"], a["Art"]
  curve a["Alice"]{85, 90, 80, 70, 75, 90}
  curve b["Bob"]{70, 75, 85, 80, 90, 85}

  max 100
  min 0`,nK="mermaid-19",nY="Radar Chart",nX="Compare multiple data points across different axes.",nO={id:nK,category:h.qB.mermaid,data:{...h.vq,id:nK,title:nY,description:nX,data:{data:nW,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${nK}.svg`}},title:nY,description:nX},nU=`---
title: "TCP Packet"
---
packet
0-15: "Source Port"
16-31: "Destination Port"
32-63: "Sequence Number"
64-95: "Acknowledgment Number"
96-99: "Data Offset"
100-105: "Reserved"
106: "URG"
107: "ACK"
108: "PSH"
109: "RST"
110: "SYN"
111: "FIN"
112-127: "Window"
128-143: "Checksum"
144-159: "Urgent Pointer"
160-191: "(Options and Padding)"
192-255: "Data (variable length)"`,nH="mermaid-20",nj="Packet Diagram",nV="Visualize network packet structures and their fields.",nQ={id:nH,category:h.qB.mermaid,data:{...h.vq,id:nH,title:nj,description:nV,data:{data:nU,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${nH}.svg`}},title:nj,description:nV},nJ=`graph TB
    sq[Square shape] --\x3e ci((Circle shape))

    subgraph A
        od>Odd shape]-- Two line<br/>edge comment --\x3e ro
        di{Diamond with <br/> line break} -.-> ro(Rounded<br>square<br>shape)
        di==>ro2(Rounded square shape)
    end

    %% Notice that no text in shape are added here instead that is appended further down
    e --\x3e od3>Really long text with linebreak<br>in an Odd shape]

    %% Comments after double percent signs
    e((Inner / circle<br>and some odd <br>special characters)) --\x3e f(,.?!+-*ز)

    cyr[Cyrillic]--\x3ecyr2((Circle shape Начало));

     classDef green fill:#9f6,stroke:#333,stroke-width:2px;
     classDef orange fill:#f96,stroke:#333,stroke-width:4px;
     class sq,e green
     class di orange`,nZ="mermaid-21",n0="Styled Flowchart",n1="A larger flowchart with subgraphs, styled nodes, and multiple edge types.",n4={id:nZ,category:h.qB.mermaid,data:{...h.vq,id:nZ,title:n0,description:n1,data:{data:nJ,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${nZ}.svg`}},title:n0,description:n1},n2=`wardley-beta
title Tea Shop Value Chain

anchor Business [0.95, 0.63]
component Cup of Tea [0.79, 0.61]
component Tea [0.63, 0.81]
component Hot Water [0.52, 0.80]
component Kettle [0.43, 0.35]
component Power [0.10, 0.70]

Business -> Cup of Tea
Cup of Tea -> Tea
Cup of Tea -> Hot Water
Hot Water -> Kettle
Kettle -> Power

evolve Kettle 0.62
evolve Power 0.89

note "Standardising power allows Kettles to evolve faster" [0.30, 0.49]`,n5="mermaid-22",n9="Wardley Map",n3="Map a value chain against evolution to guide strategy.",n8={id:n5,category:h.qB.mermaid,data:{...h.vq,id:n5,title:n9,description:n3,data:{data:n2,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${n5}.svg`}},title:n9,description:n3},n7=`ishikawa-beta
    Blurry Photo
    Process
        Out of focus
        Shutter speed too slow
        Protective film not removed
        Beautification filter applied
    User
        Shaky hands
    Equipment
        LENS
            Inappropriate lens
            Damaged lens
            Dirty lens
        SENSOR
            Damaged sensor
            Dirty sensor
    Environment
        Subject moved too quickly
        Too dark`,n6="mermaid-23",oe="Ishikawa Diagram",oa="Fishbone cause-and-effect analysis to find root causes.",ot={id:n6,category:h.qB.mermaid,data:{...h.vq,id:n6,title:oe,description:oa,data:{data:n7,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${n6}.svg`}},title:oe,description:oa},oi=`venn-beta
  set A["Frontend"]
    text A1["React"]
    text A2["Design Systems"]
  set B["Backend"]
    text B1["API"]
  union A,B["Shared"]
    text AB1["OpenAPI"]`,od="mermaid-24",on="Venn Diagram",oo="Show overlapping sets and what they share.",ol={id:od,category:h.qB.mermaid,data:{...h.vq,id:od,title:on,description:oo,data:{data:oi,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${od}.svg`}},title:on,description:oo},os=`eventmodeling

timeframe 01 ui CartUI
timeframe 02 command AddItem
timeframe 03 event ItemAdded

resetframe 04 event External.InventoryChanged
timeframe 05 processor InventoryProcessor
timeframe 06 command ChangeInventory
timeframe 07 event Cart.InventoryChanged`,or="mermaid-25",oc="Event Modelling",op="Model a system as UI interactions, commands, and events over time.",om={id:or,category:h.qB.mermaid,data:{...h.vq,id:or,title:oc,description:op,data:{data:os,language:"mermaid"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${or}.svg`}},title:oc,description:op},ob=`@startuml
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
@enduml`,og="plantuml-1",of="Sequence Diagram",oh="Show the interactions between objects in a sequence diagram.",ou={id:og,category:{...h.qB.plantuml,documentation:"https://plantuml.com/en/sequence-diagram"},data:{...h.vq,id:og,title:of,description:oh,data:{data:ob,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${og}.svg`}},title:of,description:oh},oy=`@startuml
skin rose

:Main Admin: as Admin
(Use the application) as (Use)

User -> (Start)
User --\x3e (Use)

Admin ---\x3e (Use)

note right of Admin : This is an example.

note right of (Use)
  A note can also
  be on several lines
end note

note "This note is connected to several objects." as N2
(Start) .. N2
N2 .. (Use)
@enduml`,ow="plantuml-2",ox="Use Case Diagram",ov="Show different use cases.",oB={id:ow,category:{...h.qB.plantuml,documentation:"https://plantuml.com/en/use-case-diagram"},data:{...h.vq,id:ow,title:ox,description:ov,data:{data:oy,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ow}.svg`}},title:ox,description:ov},ok=`@startuml
skin rose

abstract class AbstractList
abstract AbstractCollection
interface List
interface Collection

List <|-- AbstractList
Collection <|-- AbstractCollection

Collection <|- List
AbstractCollection <|- AbstractList
AbstractList <|-- ArrayList

class ArrayList {
  Object[] elementData
  size()
}

enum TimeUnit {
  DAYS
  HOURS
  MINUTES
}

annotation SuppressWarnings

annotation Annotation {
  annotation with members
  String foo()
  String bar()
}


@enduml`,oP="plantuml-3",oS="Class Diagram",oN="Show the static structure of a system, including classes, their attributes and methods, and the relationships between objects.",oM={id:oP,category:{...h.qB.plantuml,documentation:"https://plantuml.com/en/class-diagram"},data:{...h.vq,id:oP,title:oS,description:oN,data:{data:ok,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${oP}.svg`}},title:oS,description:oN},oC=`@startuml
skin rose

object London
object Washington
object Berlin
object NewYork

map CapitalCity {
 UK *-> London
 USA *--\x3e Washington
 Germany *---\x3e Berlin
}

NewYork --\x3e CapitalCity::USA
@enduml`,oR="plantuml-4",oE="Object Diagram",oL="Show a snapshot of the objects in a system and the relationships between the objects.",o_={id:oR,category:{...h.qB.plantuml,documentation:"https://plantuml.com/en/object-diagram"},data:{...h.vq,id:oR,title:oE,description:oL,data:{data:oC,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${oR}.svg`}},title:oE,description:oL},oD=`@startuml
skin rose

start
:ClickServlet.handleRequest();
:new page;
if (Page.onSecurityCheck) then (true)
  :Page.onInit();
  if (isForward?) then (no)
    :Process controls;
    if (continue processing?) then (no)
      stop
    endif

    if (isPost?) then (yes)
      :Page.onPost();
    else (no)
      :Page.onGet();
    endif
    :Page.onRender();
  endif
else (false)
endif

if (do redirect?) then (yes)
  :redirect process;
else
  if (do forward?) then (yes)
    :Forward request;
  else (no)
    :Render page template;
  endif
endif

stop
@enduml`,oF="plantuml-5",oz="Activity Diagram",oq="Show the flow from one activity to another.",oI={id:oF,category:{...h.qB.plantuml,documentation:"https://plantuml.com/en/activity-diagram"},data:{...h.vq,id:oF,title:oz,description:oq,data:{data:oD,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${oF}.svg`}},title:oz,description:oq},oA=`@startuml
skin rose
skinparam packageBackgroundColor #ffffff
skinparam packageBorderColor #333333

package "Some Group" {
  HTTP - [First Component]
  [Another Component]
}

node "Other Groups" {
  FTP - [Second Component]
  [First Component] --\x3e FTP
}

cloud {
  [Example 1]
}


database "MySql" {
  folder "This is my folder" {
    [Folder 3]
  }
  frame "Foo" {
    [Frame 4]
  }
}


[Another Component] --\x3e [Example 1]
[Example 1] --\x3e [Folder 3]
[Folder 3] --\x3e [Frame 4]

@enduml`,oG="plantuml-6",oT="Component Diagram",o$="Show the components of a system and the dependencies between the components.",oW={id:oG,category:{...h.qB.plantuml,documentation:"https://plantuml.com/en/component-diagram"},data:{...h.vq,id:oG,title:oT,description:o$,data:{data:oA,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${oG}.svg`}},title:oT,description:o$},oK=`@startuml
skin rose

actor foo1
actor foo2
foo1 <-0-> foo2
foo1 <-(0)-> foo2

(ac1) -le(0)-> left1
ac1 -ri(0)-> right1
ac1 .up(0).> up1
ac1 ~up(0)~> up2
ac1 -do(0)-> down1
ac1 -do(0)-> down2

actor1 -0)- actor2

component comp1
component comp2
comp1 *-0)-+ comp2
[comp3] <--\x3e> [comp4]

boundary b1
control c1
b1 -(0)- c1

component comp1
interface interf1
comp1 #~~( interf1

:mode1actor: -0)- fooa1
:mode1actorl: -ri0)- foo1l

[component1] 0)-(0-(0 [componentC]
() component3 )-0-(0 "foo" [componentC]

[aze1] #--\x3e> [aze2]
@enduml`,oY="plantuml-7",oX="Deployment Diagram",oO="Show the physical deployment of artifacts on nodes.",oU={id:oY,category:{...h.qB.plantuml,documentation:"https://plantuml.com/en/deployment-diagram"},data:{...h.vq,id:oY,title:oX,description:oO,data:{data:oK,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${oY}.svg`}},title:oX,description:oO},oH=`@startuml
robust "Web Browser" as WB
concise "Web User" as WU

WB is Initializing
WU is Absent

@WB
0 is idle
+200 is Processing
+100 is Waiting
WB@0 <-> @50 : {50 ms lag}

@WU
0 is Waiting
+500 is ok
@200 <-> @+150 : {150 ms}
@enduml`,oj="plantuml-8",oV="Timing Diagram",oQ="Show the interactions between objects in a timing diagram.",oJ={id:oj,category:{...h.qB.plantuml,documentation:"https://plantuml.com/en/timing-diagram"},data:{...h.vq,id:oj,title:oV,description:oQ,data:{data:oH,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${oj}.svg`}},title:oV,description:oQ},oZ=`@startnwdiag
nwdiag {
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
}
@endnwdiag`,o0="plantuml-9",o1="Network Diagram",o4="Show the interactions between objects in a network diagram.",o2={id:o0,category:{...h.qB.plantuml,documentation:"https://plantuml.com/en/nwdiag"},data:{...h.vq,id:o0,title:o1,description:o4,data:{data:oZ,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${o0}.svg`}},title:o1,description:o4},o5=`@startmindmap
*[#Orange] root node
 *[#lightgreen] some first level node
  *[#FFBBCC] second level node
  *[#lightblue] another second level node
 *[#lightgreen] another first level node
@endmindmap`,o9="plantuml-10",o3="Mindmap",o8="Display a tree-like structure of ideas, words, or concepts.",o7={id:o9,category:{...h.qB.plantuml,documentation:"https://plantuml.com/mindmap-diagram"},data:{...h.vq,id:o9,title:o3,description:o8,data:{data:o5,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${o9}.svg`}},title:o3,description:o8},o6=`@startjson
{
  "firstName": "John",
  "lastName": "Smith",
  "isAlive": true,
  "age": 27,
  "address": {
    "streetAddress": "21 2nd Street",
    "city": "New York",
    "state": "NY",
    "postalCode": "10021-3100"
  },
  "phoneNumbers": [
    {
      "type": "home",
      "number": "212 555-1234"
    },
    {
      "type": "office",
      "number": "646 555-4567"
    }
  ],
  "children": [],
  "spouse": null
}
@endjson`,le="plantuml-11",la="JSON Structure",lt="Show a JSON object structure in a graphical way.",li={id:le,category:{...h.qB.plantuml,documentation:"https://plantuml.com/json"},data:{...h.vq,id:le,title:la,description:lt,data:{data:o6,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${le}.svg`}},title:la,description:lt},ld=`@startsalt
{+
{/ <b>General | Fullscreen | Behavior | Saving }
{
{ Open image in: | ^Smart Mode^ }
[X] Smooth images when zoomed
[X] Confirm image deletion
[ ] Show hidden images
}
[Close]
}
@endsalt
`,ln="plantuml-12",lo="Wireframe",ll="Render a basic representation of a user interface.",ls={id:ln,category:{...h.qB.plantuml,documentation:"https://plantuml.com/salt"},data:{...h.vq,id:ln,title:lo,description:ll,data:{data:ld,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ln}.svg`}},title:lo,description:ll},lr=`@startuml
title Simple Order Fulfilment Flow

[*] --\x3e Cart_Empty

state Cart_Empty {
  [*] --\x3e Idle
  Idle --\x3e Item_Added : add item
}

Cart_Empty --\x3e Checking_Out : proceed to checkout

state Checking_Out {
  [*] --\x3e Collecting_Details
  Collecting_Details --\x3e Payment_Processing : submit payment
  Payment_Processing --\x3e Payment_Failed : payment error
  Payment_Processing --\x3e Order_Placed : payment OK
  Payment_Failed --\x3e Collecting_Details : retry
}

Checking_Out --\x3e Order_Fulfilled : ship order
Order_Fulfilled --\x3e Completed

Completed --\x3e [*]
@enduml
`,lc="plantuml-13",lp="State diagram",lm="A simple example diagram showing a state flow for order fulfilment.",lb={id:lc,category:{...h.qB.plantuml,documentation:"https://plantuml.com/salt"},data:{...h.vq,id:lc,title:lp,description:lm,data:{data:lr,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${lc}.svg`}},title:lp,description:lm},lg=`@startuml
!include <awslib/AWSCommon>
!include <awslib/AWSSimplified>
!include <awslib/General/Users>
!include <awslib/NetworkingContentDelivery/CloudFront>
!include <awslib/Storage/SimpleStorageService>
!include <awslib/ApplicationIntegration/APIGateway>
!include <awslib/Compute/Lambda>
!include <awslib/Database/DynamoDB>
!include <awslib/ApplicationIntegration/SimpleQueueService>

left to right direction
skinparam shadowing false
title Serverless checkout on AWS

Users(users, "Shoppers", "")
CloudFront(cdn, "Edge CDN", "CloudFront")
SimpleStorageService(web, "Storefront", "S3")
APIGateway(api, "Checkout API", "API Gateway")
Lambda(checkout, "Checkout", "Lambda")
Lambda(fulfil, "Fulfilment", "Lambda")
DynamoDB(orders, "Orders", "DynamoDB")
SimpleQueueService(queue, "Order queue", "SQS")

users --\x3e cdn
cdn --\x3e web
cdn --\x3e api
api --\x3e checkout
checkout --\x3e orders
checkout --\x3e queue
queue --\x3e fulfil
@enduml`,lf="plantuml-14",lh="Serverless Checkout on AWS",lu="Shoppers hit CloudFront and S3 for the storefront, then API Gateway and Lambda write orders to DynamoDB and enqueue fulfilment.",ly={id:lf,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#awslib"},data:{...h.vq,id:lf,title:lh,description:lu,data:{data:lg,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${lf}.svg`}},title:lh,description:lu},lw=`@startuml
!include <azure/AzureCommon>
!include <azure/AzureSimplified>
!include <azure/Compute/AzureAppService>
!include <azure/Compute/AzureFunction>
!include <azure/Analytics/AzureEventHub>
!include <azure/Databases/AzureCosmosDb>
!include <azure/Storage/AzureBlobStorage>
!include <azure/Integration/AzureServiceBus>

left to right direction
skinparam shadowing false
title Event-driven order processing on Azure

AzureAppService(web, "Storefront", "App Service")
AzureEventHub(hub, "Order events", "Event Hubs")
AzureFunction(processor, "Order processor", "Functions")
AzureCosmosDb(db, "Orders", "Cosmos DB")
AzureBlobStorage(receipts, "Receipts", "Blob Storage")
AzureServiceBus(notify, "Notify sellers", "Service Bus")

web --\x3e hub : place order
hub --\x3e processor
processor --\x3e db : persist
processor --\x3e receipts : store PDF
processor --\x3e notify : fan out
@enduml`,lx="plantuml-15",lv="Event-Driven Orders on Azure",lB="A storefront publishes order events to Event Hubs; Functions persist to Cosmos DB, store receipts in Blob Storage, and notify sellers.",lk={id:lx,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#azure"},data:{...h.vq,id:lx,title:lv,description:lB,data:{data:lw,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${lx}.svg`}},title:lv,description:lB},lP=`@startuml
!include <gcp/GCPCommon>
!include <gcp/GCPSimplified>
!include <gcp/Networking/Cloud_Load_Balancing>
!include <gcp/Compute/Cloud_Run>
!include <gcp/Data_Analytics/Cloud_PubSub>
!include <gcp/Databases/Cloud_SQL>
!include <gcp/Storage/Cloud_Storage>
!include <gcp/Security/Cloud_IAM>

left to right direction
skinparam shadowing false
title Public API on Google Cloud

Cloud_Load_Balancing(lb, "HTTPS load balancer", "Global LB")
Cloud_Run(api, "Orders API", "Cloud Run")
Cloud_SQL(db, "Orders DB", "Cloud SQL")
Cloud_Storage(uploads, "Customer uploads", "Cloud Storage")
Cloud_PubSub(events, "Order placed", "Pub/Sub")
Cloud_IAM(iam, "Service accounts", "IAM")

lb --\x3e api : /v1/*
api --\x3e db : read/write
api --\x3e uploads : store files
api --\x3e events : publish
iam .. api
@enduml`,lS="plantuml-16",lN="Public API on Google Cloud",lM="HTTPS load balancing fronts a Cloud Run API that writes to Cloud SQL, stores uploads in Cloud Storage, and publishes order events.",lC={id:lS,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#gcp"},data:{...h.vq,id:lS,title:lN,description:lM,data:{data:lP,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${lS}.svg`}},title:lN,description:lM},lR=`@startuml
!include <k8s/Common>
!include <k8s/Simplified>
!include <k8s/OSS/KubernetesIng>
!include <k8s/OSS/KubernetesSvc>
!include <k8s/OSS/KubernetesDeploy>
!include <k8s/OSS/KubernetesPod>
!include <k8s/OSS/KubernetesHpa>
!include <k8s/OSS/KubernetesSecret>
!include <k8s/OSS/KubernetesNs>

left to right direction
skinparam shadowing false
title Web service deployment on Kubernetes

actor Browser
KubernetesIng(ing, "api.example.com", "")
KubernetesNs(ns, "checkout", "")

package "checkout namespace" {
  KubernetesSvc(svc, "checkout-svc", "")
  KubernetesDeploy(deploy, "checkout", "3 replicas")
  KubernetesPod(pod1, "pod-a", "")
  KubernetesPod(pod2, "pod-b", "")
  KubernetesHpa(hpa, "CPU HPA", "2-10")
  KubernetesSecret(secret, "db-credentials", "")
}

Browser --\x3e ing : HTTPS
ing --\x3e svc
svc --\x3e deploy
deploy --\x3e pod1
deploy --\x3e pod2
hpa --\x3e deploy
pod1 --\x3e secret
pod2 --\x3e secret
@enduml`,lE="plantuml-17",lL="Kubernetes Web Service Deployment",l_="Ingress routes traffic to a Service backed by a Deployment, with HPA scaling pods that mount database credentials from a Secret.",lD={id:lE,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#k8s"},data:{...h.vq,id:lE,title:lL,description:l_,data:{data:lR,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${lE}.svg`}},title:lL,description:l_},lF=`@startuml
!include <tupadr3/common>
!include <tupadr3/font-awesome-5/users>
!include <tupadr3/font-awesome-5/server>
!include <tupadr3/font-awesome-5/database>
!include <tupadr3/font-awesome-5/cogs>
!include <tupadr3/devicons2/react_original>
!include <tupadr3/devicons2/nodejs>

left to right direction
skinparam shadowing false
title Full-stack SaaS request path

FA5_USERS(users, "Customers")
DEV2_REACT_ORIGINAL(spa, "React SPA", rectangle, #61DAFB)
DEV2_NODEJS(api, "Node API", rectangle, #43853D)
FA5_COGS(worker, "Job worker")
FA5_DATABASE(db, "Postgres")
FA5_SERVER(cache, "Redis cache")

users --\x3e spa : browse
spa --\x3e api : REST / GraphQL
api --\x3e db : queries
api --\x3e cache : session
api --\x3e worker : enqueue jobs
worker --\x3e db
@enduml`,lz="plantuml-18",lq="Full-Stack SaaS Request Path",lI="Customers use a React SPA that calls a Node API, which reads Postgres and Redis and hands background work to a job worker.",lA={id:lz,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#tupadr3"},data:{...h.vq,id:lz,title:lq,description:lI,data:{data:lF,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${lz}.svg`}},title:lq,description:lI},lG=`@startuml
!include <logos/github-icon>
!include <logos/docker-icon>
!include <logos/kubernetes>
!include <logos/nodejs>
!include <logos/postgresql>
!include <logos/redis>

left to right direction
skinparam shadowing false
title Continuous delivery of a Node API

rectangle "<$github-icon>\\nGitHub\\nmain branch" as gh
rectangle "<$docker-icon>\\nBuild image\\nCI pipeline" as dk
rectangle "<$kubernetes>\\nDeploy\\nstaging / prod" as k8s
rectangle "<$nodejs>\\nNode API\\nrolling update" as api
rectangle "<$postgresql>\\nPostgres\\nmigrate + serve" as pg
rectangle "<$redis>\\nRedis\\nsessions / cache" as rd

gh --\x3e dk : push triggers build
dk --\x3e k8s : publish image
k8s --\x3e api : rollout
api --\x3e pg
api --\x3e rd
@enduml`,lT="plantuml-19",l$="Continuous Delivery of a Node API",lW="A GitHub push builds a Docker image, Kubernetes rolls out the Node API, and the service talks to Postgres and Redis.",lK={id:lT,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#logos"},data:{...h.vq,id:lT,title:l$,description:lW,data:{data:lG,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${lT}.svg`}},title:l$,description:lW},lY=`@startuml
!include <material/common>
!include <material/cellphone>
!include <material/laptop>
!include <material/cloud>
!include <material/database>
!include <material/bell_ring>
!include <material/email>

left to right direction
hide stereotype
skinparam shadowing false
title Multi-device order notifications

MA_CELLPHONE(#546E7A, 1, mobile, rectangle, "Mobile app")
MA_LAPTOP(#546E7A, 1, desktop, rectangle, "Desktop app")
MA_CLOUD(#1E88E5, 1, api, rectangle, "Orders API")
MA_DATABASE(#43A047, 1, store, rectangle, "Orders DB")
MA_BELL_RING(#FB8C00, 1, push, rectangle, "Push notify")
MA_EMAIL(#8E24AA, 1, mail, rectangle, "Email receipt")

mobile --\x3e api : place order
desktop --\x3e api : place order
api --\x3e store : save
api --\x3e push : status update
api --\x3e mail : send receipt
@enduml`,lX="plantuml-20",lO="Multi-Device Order Notifications",lU="Mobile and desktop clients place orders through a shared API that persists state and fans out push and email notifications.",lH={id:lX,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#material"},data:{...h.vq,id:lX,title:lO,description:lU,data:{data:lY,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${lX}.svg`}},title:lO,description:lU},lj=`@startuml
!include <bootstrap/bootstrap>

left to right direction
skinparam shadowing false
title User signup and welcome email

rectangle "<$bi-person-plus>\\nNew user" as user
rectangle "<$bi-window>\\nSignup form" as form
rectangle "<$bi-shield-lock>\\nAuth service" as auth
rectangle "<$bi-database>\\nUser store" as db
rectangle "<$bi-envelope-check>\\nWelcome email" as mail
rectangle "<$bi-journal-text>\\nAudit log" as audit

user --\x3e form : submit details
form --\x3e auth : create account
auth --\x3e db : persist user
auth --\x3e mail : queue welcome
auth --\x3e audit : record signup
@enduml`,lV="plantuml-21",lQ="User Signup and Welcome Email",lJ="A new user submits signup, the auth service stores the account, queues a welcome email, and writes an audit entry.",lZ={id:lV,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#bootstrap"},data:{...h.vq,id:lV,title:lQ,description:lJ,data:{data:lj,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${lV}.svg`}},title:lQ,description:lJ},l0=`@startuml
!include <office/Users/user>
!include <office/Devices/device_laptop>
!include <office/Concepts/firewall_orange>
!include <office/Servers/application_server>
!include <office/Servers/database_server>
!include <office/Servers/web_server>
!include <office/Security/key_permissions>
!include <office/Users/administrator>

left to right direction
skinparam shadowing false
title Corporate remote access to ERP

rectangle "<$user>\\nEmployee" as employee
rectangle "<$device_laptop>\\nLaptop\\nVPN client" as laptop
rectangle "<$firewall_orange>\\nPerimeter\\nfirewall" as firewall
rectangle "<$web_server>\\nVPN gateway" as vpn
rectangle "<$administrator>\\nIdentity\\nprovider" as idp
rectangle "<$key_permissions>\\nAccess\\npolicy" as policy
rectangle "<$application_server>\\nERP app" as app
rectangle "<$database_server>\\nERP database" as db

employee --\x3e laptop
laptop --\x3e firewall : outbound VPN
firewall --\x3e vpn
vpn --\x3e idp : authenticate
idp --\x3e policy : authorise
vpn --\x3e app : authorised session
app --\x3e db
@enduml`,l1="plantuml-22",l4="Corporate Remote Access to ERP",l2="An employee VPN session crosses the perimeter firewall, authenticates with Active Directory, then reaches the ERP app and database.",l5={id:l1,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#office"},data:{...h.vq,id:l1,title:l4,description:l2,data:{data:l0,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${l1}.svg`}},title:l4,description:l2},l9=`@startuml
!include <cloudinsight/nginx>
!include <cloudinsight/tomcat>
!include <cloudinsight/kafka>
!include <cloudinsight/postgresql>
!include <cloudinsight/redis>
!include <cloudinsight/java>

left to right direction
skinparam shadowing false
title Classic Java order service stack

rectangle "<$nginx>\\nNginx\\nTLS terminate" as nginx
rectangle "<$tomcat>\\nTomcat\\nOrder API" as tomcat
rectangle "<$java>\\nWorkers\\nfulfilment" as workers
rectangle "<$kafka>\\nKafka\\norder events" as kafka
rectangle "<$postgresql>\\nPostgreSQL\\norders" as postgres
rectangle "<$redis>\\nRedis\\ncatalog cache" as redis

nginx --\x3e tomcat : HTTPS
tomcat --\x3e postgres : CRUD
tomcat --\x3e redis : cache hit/miss
tomcat --\x3e kafka : publish OrderPlaced
kafka --\x3e workers : consume
workers --\x3e postgres : update status
@enduml`,l3="plantuml-23",l8="Classic Java Order Service Stack",l7="Nginx fronts a Tomcat order API that uses Postgres and Redis, publishes to Kafka, and fulfilment workers update order status.",l6={id:l3,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#cloudinsight"},data:{...h.vq,id:l3,title:l8,description:l7,data:{data:l9,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${l3}.svg`}},title:l8,description:l7},se=`@startuml
!include <elastic/common>
!include <elastic/beats/beats>
!include <elastic/logstash/logstash>
!include <elastic/apm/apm>
!include <elastic/elasticsearch/elasticsearch>
!include <elastic/kibana/kibana>

left to right direction
hide stereotype
skinparam shadowing false
title Centralized logging and APM

package "Application hosts" {
  BEATS(filebeat, "Filebeat\\napp logs")
  APM(apm, "APM agents\\ntrace spans")
}

LOGSTASH(logstash, "Logstash\\nparse + enrich")
ELASTICSEARCH(es, "Elasticsearch\\nindexes")
KIBANA(kibana, "Kibana\\ndashboards")

filebeat --\x3e logstash : ship logs
logstash --\x3e es : index
apm --\x3e es : store traces
es --\x3e kibana : query / alert
@enduml`,sa="plantuml-24",st="Centralized Logging and APM",si="Filebeat and APM agents feed Logstash and Elasticsearch so operators can search logs and traces in Kibana.",sd={id:sa,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#elastic"},data:{...h.vq,id:sa,title:st,description:si,data:{data:se,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${sa}.svg`}},title:st,description:si},sn=`@startuml
!include <osa/vpn/vpn>
!include <osa/firewall/firewall>
!include <osa/database/database>
!include <osa/padlock/padlock>
!include <osa/hub/hub>
!include <osa/contract/contract>
!include <osa/laptop/laptop>

left to right direction
skinparam shadowing false
title Remote worker access to customer data

rectangle "<$laptop>\\nRemote worker" as worker
rectangle "<$vpn>\\nVPN gateway" as vpn
rectangle "<$firewall>\\nPerimeter\\nfirewall" as firewall
rectangle "<$hub>\\nCRM app" as crm
rectangle "<$database>\\nCustomer\\nrecords" as db
rectangle "<$padlock>\\nEncryption\\nat rest" as encryption
rectangle "<$contract>\\nAccess policy\\n+ audit trail" as policy

worker --\x3e vpn : MFA session
vpn --\x3e firewall
firewall --\x3e crm : allowlisted apps
crm --\x3e db : authorised queries
db .. encryption
crm --\x3e policy : enforce + log
@enduml`,so="plantuml-25",sl="Remote Worker Access to Customer Data",ss="A remote worker reaches CRM through VPN and a perimeter firewall; customer records stay encrypted and every access is audited.",sr={id:so,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#osa"},data:{...h.vq,id:so,title:sl,description:ss,data:{data:sn,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${so}.svg`}},title:sl,description:ss},sc=`@startuml
!include <archimate/Archimate>

title Order placement across enterprise layers

Business_Actor(customer, "Customer")
Business_Process(placeOrder, "Place order")
Business_Service(ordering, "Ordering service")

Application_Service(orderApi, "Order API")
Application_Component(orderApp, "Order application")
Application_DataObject(orderData, "Order data")

Technology_Service(hosting, "Container hosting")
Technology_Node(cluster, "Kubernetes cluster")
Technology_Artifact(db, "Orders database")

Rel_Triggering_Right(customer, placeOrder, "starts")
Rel_Flow_Right(placeOrder, ordering, "uses")
Rel_Serving_Up(orderApi, ordering, "exposes")
Rel_Realization_Up(orderApp, orderApi, "implements")
Rel_Access_Right(orderApp, orderData, "R/W")
Rel_Serving_Up(hosting, orderApp, "runs")
Rel_Assignment_Up(cluster, hosting, "provides")
Rel_Realization_Up(db, orderData, "stores")
@enduml`,sp="plantuml-26",sm="Order Placement Across Enterprise Layers",sb="An ArchiMate view linking the customer place-order process to the Order API, application, hosting cluster and database.",sg={id:sp,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#archimate"},data:{...h.vq,id:sp,title:sm,description:sb,data:{data:sc,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${sp}.svg`}},title:sm,description:sb},sf=`@startuml
!include <eip/EIP-PlantUML>

left to right direction
skinparam shadowing false
title Regional order routing to warehouses

MsgChannel(intake, "Incoming orders")
ContentBasedRouter(router, "Route by region")
MsgChannel(eu, "EU warehouse queue")
MsgChannel(us, "US warehouse queue")
Filter(filter, "Drop invalid")
MessageTranslator(normalise, "Normalise SKU")
MsgChannel(warehouse, "Warehouse WMS")

Send(intake, router)
Send(router, eu)
Send(router, us)
Send(eu, filter)
Send(us, filter)
Send(filter, normalise)
Send(normalise, warehouse)
@enduml`,sh="plantuml-27",su="Regional Order Routing to Warehouses",sy="Incoming orders are routed by region, filtered, normalised, then handed to the warehouse management system.",sw={id:sh,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#eip"},data:{...h.vq,id:sh,title:su,description:sy,data:{data:sf,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${sh}.svg`}},title:su,description:sy},sx=`@startuml
!include <domainstory/domainStory>

left to right direction
skinparam shadowing false
title Domain story: customer places an order

Person(customer, "Customer")
Document(cart, "Shopping cart")
System(shop, "Web shop")
Document(order, "Order")
Document(invoice, "Invoice")
Person(warehouse, "Warehouse clerk")
System(wms, "Warehouse system")

customer --\x3e cart : 1: fills
cart --\x3e shop : 2: submits to
shop --\x3e order : 3: creates
shop --\x3e invoice : 4: issues
invoice --\x3e customer : 5: emailed to
shop --\x3e wms : 6: notifies
wms --\x3e warehouse : 7: shown to
@enduml`,sv="plantuml-28",sB="Customer Places an Order",sk="A domain story of a customer submitting a cart, the shop creating an order and invoice, and the warehouse picking it up.",sP={id:sv,category:{...h.qB.plantuml,documentation:"https://plantuml.com/stdlib#domainstory"},data:{...h.vq,id:sv,title:sB,description:sk,data:{data:sx,language:"plantuml"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${sv}.svg`}},title:sB,description:sk};h.qB.tikz,h.vq,h.vq.metaData,(0,o.Rk)();let sS=`% Author: Izaak Neutelings (Februari 2023)
% Description: Decay of the Z boson to leptons.
\\documentclass[border=3pt,tikz]{standalone}
\\usetikzlibrary{calc}
\\usetikzlibrary{math} % for \\tikzmath
\\usetikzlibrary{arrows.meta} % for arrow size
\\usetikzlibrary{decorations.pathmorphing} % for snakes
\\tikzset{>=latex} % for LaTeX arrow head

\\colorlet{myred}{red!75!black}
\\colorlet{myblue}{blue!70!black}
%\\colorlet{mydarkblue}{blue!50!black}
\\colorlet{mygreen}{green!60!black}
\\colorlet{myorange}{orange!75!yellow!90!black}
\\colorlet{isocol}{blue!70!black} % color isolation cone
\\colorlet{sigcol}{red!90!black} % color isolation cone
\\tikzstyle{track}=[->,line width=0.6,myred]
\\tikzstyle{dashed track}=[->,mygreen,line width=0.6,line cap=round,
                          dash pattern=on 2.3 off 2.0]
\\tikzstyle{part}=[circle,ball color=#1,text=#1!30!black,
                  postaction={fill=#1!77,fill opacity=0.8,
                  draw=#1!60!black!90,thin}]
\\tikzstyle{mysmallarrow}=[-{Latex[length=4.2,width=3.5]},mygreen,thick]

% JET CONE
\\newcommand\\jetcone[6][sigcol]{{
  \\pgfmathanglebetweenpoints{\\pgfpointanchor{#2}{center}}{\\pgfpointanchor{#3}{center}}
  \\pgfmathsetmacro\\oang{#4/2} % half-opening angle
  \\edef\\e{#5} % ratio a/b ("eccentricity") of cone top
  \\def\\tmpL{tmpL-#2-#3} % unique coordinate name
  \\edef\\vang{\\pgfmathresult} % angle of vector OV
  \\tikzmath{
    coordinate \\C;
    \\C = (#2)-(#3); % vector OV
    \\x = veclen(\\Cx,\\Cy)*\\e*sin(\\oang)^2; % x coordinate P
    \\y = tan(\\oang)*(veclen(\\Cx,\\Cy)-\\x); % y coordinate P
    \\a = veclen(\\Cx,\\Cy)*sqrt(\\e)*sin(\\oang); % vertical radius
    \\b = veclen(\\Cx,\\Cy)*tan(\\oang)*sqrt(1-\\e*sin(\\oang)^2); % horizontal radius
    \\angb = acos(sqrt(\\e)*sin(\\oang)); % angle of P in ellipse
  }
  \\coordinate (\\tmpL) at ($(#3)-(\\vang:\\x pt)+(\\vang+90:\\y pt)$); % tangency
  \\draw[thin,#1!50!black,fill=#1!80!black!50,line cap=round,rotate=\\vang] % cone back
    (#2) -- (\\tmpL) arc(180-\\angb:180+\\angb:{\\a pt} and {\\b pt}) -- (#2); %-- cycle;
  \\draw[thin,#1!50!black,rotate=\\vang, % cone inside
        top color=#1!60!black!60,bottom color=#1!50!black!75,shading angle=\\vang]
    (#3) ellipse({\\a pt} and {\\b pt});
  #6 % extra tracks
  \\draw[thin,#1!50!black,rotate=\\vang,fill opacity=0.80, % cone front
        top color=#1!90!black!20,bottom color=#1!50!black!50,line cap=round,shading angle=\\vang]
    (#2) -- (\\tmpL) arc(180-\\angb:180+\\angb:{\\a pt} and {\\b pt}) -- (#2); %-- cycle;
}}


\\begin{document}


% Z -> mumu
\\begin{tikzpicture}[
    scale=2.4, % set scale for all figures
  ]

  % Z BOSON
  \\node[circle,part=myorange,inner sep=1.8pt,scale=1.1]
    (Z) at (0,0) {\\textbf{Z}};

  % MUONS
  \\draw[track] (Z) to[bend right=12] (70:1.0)
    node[anchor=-80,inner sep=0pt] {$\\mu$}; %^-
  \\draw[track] (Z) to[bend left=12] (30:1.1)
    node[anchor=-160,inner sep=1pt] {$\\mu$}; %^+

\\end{tikzpicture}


% TAU JET - THREE PRONG, PI ZERO\\small
\\def\\angiso{45} % opening angle of isolation cone (CMS: DR = 0.4 => 0.8*180/pi = 45.8)
\\def\\angsig{12} % opening angle of signal cone (CMS: 0.05 <= DR <= 0.1 => 0.1*180/pi = 11.4)
\\def\\e{0.11}    % a/b ratio of ellipse minor and major radii
\\begin{tikzpicture}[
    scale=2.4, % set scale for all figures
    every node/.style={inner sep=1,circle} %,draw=black!9,very thin}
  ]

  % Z BOSON
  \\node[part=myorange,inner sep=1.8pt,scale=1.1]
    (Z) at (0,0) {\\textbf{Z}};

  % TAUS
  \\node[part=mygreen,minimum size=8pt,scale=0.7]
    (T1) at (50:0.3) {};
  \\node[part=mygreen,minimum size=8pt,scale=0.7]
    (T2) at (-20:0.3) {};
  \\node[mygreen!80!black,anchor=-50,inner sep=1pt,scale=0.9]
    at (T1) {$\\tau^+$};
  \\node[mygreen!80!black,anchor=60,inner sep=1pt,scale=0.9]
    at (T2) {$\\tau^-$};
  \\draw[mysmallarrow] (Z) -- (T1);
  \\draw[mysmallarrow] (Z) -- (T2);

  % MUONS
  \\draw[track] (T1) to[out=20,in=-138] ++(32:1.22)
    node[anchor=-160,inner sep=0pt] {$\\mu^+$};

  % NEUTRINOS
  \\begin{scope}[dashed track,opacity=0.4,thin]
    \\draw
      (T1) --++ (80:0.64)
      node[anchor=-110,inner sep=0pt,scale=0.8] {$\\overline{\\nu}_\\tau$};
    \\draw
      (T1) --++ (50:0.84)
      node[anchor=-150,inner sep=0pt,scale=0.8] {$\\nu_\\mu$};
    \\draw
      (T2) --++ (-29:0.84)
      node[anchor=160,inner sep=1pt,scale=0.8] {$\\nu_\\tau$};
  \\end{scope}

  % TAUH
  \\begin{scope}[rotate around={-85:(T2)}]
    \\coordinate (T2') at ($(T2)+(0,1pt)$); % isolation cone
    \\coordinate (I) at ($(T2)+(0,0.92)$); % isolation cone
    \\coordinate (S) at ($(T2)+(0,1.00)$); % signal cone
    \\coordinate (T) at ($(T2')+(0,0.02)$); % tau vertex
    %\\jetcone[isocol]{T2'}{I}{\\angiso}{\\e}{ % isolation cone
      \\jetcone[sigcol]{T2'}{S}{\\angsig}{\\e}{ % signal cone
        \\draw[dashed track] (T) --++ (92:1.18);
          %node[anchor=-85+\\anang,inner sep=0.5] {$\\pi^0$};
        \\draw[track] (T) to[out=90,in=-55] ++(100:1.18);
          %node[anchor=-70+\\anang,inner sep={2.5*cos(\\ang)^2-1.5}] {$\\pi^-$};
        \\draw[track] (T) to[out=93,in=-110] ++(85:1.26);
          %node[anchor=-110+\\anang,inner sep={0.6*sin(\\ang)^2}] {$\\pi^+$};
        \\draw[track] (T) to[out=88,in=-117] ++(83:1.11);
          %node[anchor=-145+\\anang,inner sep={0.6*sin(\\ang)^2}] {$\\pi^+$};
      }
    %}
    \\node[myblue!80!black,anchor=-140,inner sep=0pt]
      at ($(T2)+(0,1.3)$) {$\\tau_\\mathrm{h}$};
  \\end{scope}

\\end{tikzpicture}


\\end{document}`,sN="tikz-2",sM="Particle Decay Diagram",sC="Show the decay of a particle into other particles.",sR={id:sN,category:h.qB.tikz,data:{...h.vq,id:sN,title:sM,description:sC,data:{data:sS,language:"tikz"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${sN}.svg`}},title:sM,description:sC},sE=`\\documentclass{standalone}

\\usepackage{tikz}
\\usetikzlibrary{automata, positioning, arrows, calc}

\\tikzset{
	->,  % makes the edges directed
	>=stealth, % makes the arrow heads bold
	shorten >=2pt, shorten <=2pt, % shorten the arrow
	node distance=3cm, % specifies the minimum distance between two nodes. Change if n
	every state/.style={draw=blue!55,very thick,fill=blue!20}, % sets the properties for each ’state’ n
	initial text=$ $, % sets the text that appears on the start arrow
 }

\\begin{document}
	\\begin{tikzpicture}
		\\node[state, initial] (s0) {$S_0$};
		\\node[state, right of=s0] (s1) {$S_1$};
		\\node[state, right of=s1] (s2) {$S_2$};
		\\node[state, right of=s2] (s3) {$S_3$};
		\\node[state, right of=s3] (s4) {$S_4$};
		
		\\draw (s0) edge[loop above] node{$0,0$} (s0)
			  (s0) edge[bend left] node[above]{$1,0$} (s1)
			  %
			  (s1) edge[bend left] node[above]{$0,0$} (s2)
			  (s1) edge[bend left] node[above]{$1,0$} (s0)
			  %
			  (s2) edge[bend left] node[above]{$0,0$} (s3)
			  (s2) edge[bend left=40] node[above]{$1,0$} (s0)
			  %
			  (s3) edge[bend left=50] node[above]{$0,0$} (s0)
			  (s3) edge[bend left] node[above]{$1,0$} (s4)
			  %
			  (s4) edge[bend right=50] node[above]{$0,1$} (s0)
			  (s4) edge[bend left=60] node[above]{$1,0$} (s0)
		;
	\\end{tikzpicture}
\\end{document}`,sL="tikz-3",s_="State Transition Diagram",sD="Show the transitions between states in a state machine.",sF={id:sL,category:h.qB.tikz,data:{...h.vq,id:sL,title:s_,description:sD,data:{data:sE,language:"tikz"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${sL}.svg`}},title:s_,description:sD};h.qB.tikz,h.vq,h.vq.metaData,(0,o.Rk)();h.qB.tikz,h.vq,h.vq.metaData,(0,o.Rk)();h.qB.tikz,h.vq,h.vq.metaData,(0,o.Rk)();let sz=`% 18W MOSFET amplifier, with npn transistor.
% Author: Ram\xf3n Jaramillo.
\\documentclass[margin=10pt]{standalone}
\\usepackage[siunitx]{circuitikz}
\\begin{document}
\\begin{tikzpicture}[scale=2]
  \\draw[color=black, thick]
    (0,0) to [short,o-] (6,0){} % Baseline for connection to ground
    % Input and ground
    (0,1) node[]{\\large{\\textbf{INPUT}}}
    % Connection of passive components
    (5,0) node[ground]{} node[circ](4.5,0){}
    (0,2) to [pC, l=$C_1$, o-] (0.5,2)
    to [R,l=$R_1$,](1.5,2)
    to node[short]{}(2.6,2)
    (1.5,2) to [C, l=$C_2$, *-] (1.5,3) -| (5,3)
    (2.2,2) to [R, l=$R_2$, *-*] (2.2,3)
    (2.2,3) to [pC, l=$C_3$, *-] (2.2,5) -| (3,5)
    % Transistor Bipolar Q1
    (3,0) to [R,l=$R_5$,-*] (3,1.5)
    to [Tnpn,n=npn1] (3,2.5)
    (npn1.E) node[right=3mm, above=5mm]{$Q_1$} % Labelling the NPN transistor
    (4,0) to [pC, l_=$C_4$, *-] (4, 1.5)--(3,1.5)
    (2.2,0) to [vR, l=$R_3$, *-*] (2.2,2)
    (3,2.5) to node[short]{}(3,3)
    (3,5) to [pR, n=pot1, l_=$R_4$, *-] (3,3)
    (3,5) to [R, l=$R_6$, *-] (5,5)
    to [short,*-o](5,5.5) node[right]{$V_S=40 V$}
    % Mosfet Transistors
    (5,3) to [Tnigfetd,n=mos1] (5,5)
    (mos1.B) node[anchor=west]{$Q_2$} % Labelling MOSFET Q2 Transistor
    (pot1.wiper)  to [R, l=$R_7$] (4.5,4) -| (mos1.G)
    (5,1.5) to [Tpigfetd,n=mos2] (5,2.5)
    (5,0) to (mos2.S)
    (3,2.5) to [R, l=$R_8$, *-] (4.5,2.5)
    -| (mos2.G)
    (mos2.B) node[anchor=west]{$Q_3$} % Labelling MOSFET Q3 Transistor
    % Output
    (6,3) to [pC, l=$C_5$,-*](5,3)
    (6,3) to [short,-o] (6,2){}
    (mos1.S)--(mos2.D)
    (6,0) to [short,-o] (6,1){} node[above=7mm]{\\large{\\textbf{SPEAKER}}}
    ;
\\end{tikzpicture}
\\end{document}`,sq="tikz-7",sI="MOSFET Amplifier",sA="Show the connections and components of a MOSFET amplifier.",sG={id:sq,category:h.qB.tikz,data:{...h.vq,id:sq,title:sI,description:sA,data:{data:sz,language:"tikz"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${sq}.svg`}},title:sI,description:sA},sT=`% A Venn diagram with transparent fills
% Adapted from Stefan Kottwitz
% https://www.packtpub.com/hardware-and-creative/latex-cookbook
\\documentclass[border=10pt]{standalone}
\\usepackage{tikz}
\\begin{document}
\\begin{tikzpicture}
  \\begin{scope}[fill opacity=0.5]
    \\fill[red!60!white]   ( 90:1.2) circle (2);
    \\fill[green!60!white] (210:1.2) circle (2);
    \\fill[blue!60!white]  (330:1.2) circle (2);
  \\end{scope}
  \\node at ( 90:2)    {Typography};
  \\node at ( 210:2)   {Design};
  \\node at ( 330:2)   {Coding};
  \\node [font=\\Large] {\\LaTeX};
\\end{tikzpicture}
\\end{document}`,s$="tikz-8",sW="Venn Diagram",sK="Show the relationships between sets with a Venn diagram.",sY={id:s$,category:h.qB.tikz,data:{...h.vq,id:s$,title:sW,description:sK,data:{data:sT,language:"tikz"},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${s$}.svg`}},title:sW,description:sK};h.qB.tikz,h.vq,h.vq.metaData,(0,o.Rk)();h.qB.tikz,h.vq,h.vq.metaData,(0,o.Rk)();let sX=`{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "description": "A simple pie chart with embedded data.",
  "width": 400,
  "height": 400,
  "autosize": "none",

  "data": [
    {
      "name": "table",
      "values": [
        {"category": "A", "amount": 28},
        {"category": "B", "amount": 55},
        {"category": "C", "amount": 43},
        {"category": "D", "amount": 91},
        {"category": "E", "amount": 81},
        {"category": "F", "amount": 53},
        {"category": "G", "amount": 19},
        {"category": "H", "amount": 87}
      ],
      "transform": [
        {
          "type": "pie",
          "field": "amount"
        }
      ]
    }
  ],

  "scales": [
    {
      "name": "color",
      "type": "ordinal",
      "domain": {"data": "table", "field": "category"},
      "range": {"scheme": "category20"}
    }
  ],

  "marks": [
    {
      "type": "arc",
      "from": {"data": "table"},
      "encode": {
        "enter": {
          "fill": {"scale": "color", "field": "category"},
          "x": {"signal": "width / 2"},
          "y": {"signal": "height / 2"},
          "startAngle": {"field": "startAngle"},
          "endAngle": {"field": "endAngle"},
          "innerRadius": {"value": 0},
          "outerRadius": {"signal": "width / 2"}
        }
      }
    }
  ]
}
`,sO="vega",sU=`${sO}-1`,sH="Pie chart",sj="A simple pie chart with embedded data.",sV={id:sU,category:h.qB[sO],data:{...h.vq,id:sU,title:sH,description:sj,data:{data:sX,language:sO},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${sU}.svg`}},title:sH,description:sj},sQ=`{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "description": "A scatter plot showing correlation between two variables.",
  "width": 400,
  "height": 200,
  "padding": 5,

  "data": [
    {
      "name": "table",
      "values": [
        {"x": 1, "y": 28},
        {"x": 2, "y": 55},
        {"x": 3, "y": 43},
        {"x": 4, "y": 91},
        {"x": 5, "y": 81},
        {"x": 6, "y": 53},
        {"x": 7, "y": 19},
        {"x": 8, "y": 87}
      ]
    }
  ],

  "scales": [
    {
      "name": "xscale",
      "type": "linear",
      "domain": {"data": "table", "field": "x"},
      "range": "width"
    },
    {
      "name": "yscale",
      "type": "linear",
      "domain": {"data": "table", "field": "y"},
      "nice": true,
      "range": "height"
    }
  ],

  "axes": [
    {"orient": "bottom", "scale": "xscale"},
    {"orient": "left", "scale": "yscale"}
  ],

  "marks": [
    {
      "type": "symbol",
      "from": {"data": "table"},
      "encode": {
        "enter": {
          "x": {"scale": "xscale", "field": "x"},
          "y": {"scale": "yscale", "field": "y"},
          "size": {"value": 100},
          "stroke": {"value": "steelblue"},
          "fill": {"value": "transparent"}
        },
        "update": {
          "fill": {"value": "steelblue"}
        },
        "hover": {
          "fill": {"value": "red"}
        }
      }
    }
  ]
}
`,sJ="vega",sZ=`${sJ}-2`,s0="Scatter plot",s1="A scatter plot showing correlation between two variables.",s4={id:sZ,category:h.qB[sJ],data:{...h.vq,id:sZ,title:s0,description:s1,data:{data:sQ,language:sJ},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${sZ}.svg`}},title:s0,description:s1},s2=`{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "description": "A stacked bar chart example.",
  "width": 400,
  "height": 200,
  "padding": 5,

  "data": [
    {
      "name": "table",
      "values": [
        {"category": "A", "type": "X", "amount": 28},
        {"category": "A", "type": "Y", "amount": 55},
        {"category": "B", "type": "X", "amount": 43},
        {"category": "B", "type": "Y", "amount": 91},
        {"category": "C", "type": "X", "amount": 81},
        {"category": "C", "type": "Y", "amount": 53}
      ]
    }
  ],

  "scales": [
    {
      "name": "xscale",
      "type": "band",
      "domain": {"data": "table", "field": "category"},
      "range": "width",
      "padding": 0.05
    },
    {
      "name": "yscale",
      "type": "linear",
      "domain": {"data": "table", "field": "amount"},
      "nice": true,
      "range": "height"
    },
    {
      "name": "color",
      "type": "ordinal",
      "domain": {"data": "table", "field": "type"},
      "range": {"scheme": "category10"}
    }
  ],

  "axes": [
    {"orient": "bottom", "scale": "xscale"},
    {"orient": "left", "scale": "yscale"}
  ],

  "marks": [
    {
      "type": "rect",
      "from": {"data": "table"},
      "encode": {
        "enter": {
          "x": {"scale": "xscale", "field": "category"},
          "width": {"scale": "xscale", "band": 1},
          "y": {"scale": "yscale", "field": "amount"},
          "y2": {"scale": "yscale", "value": 0},
          "fill": {"scale": "color", "field": "type"}
        },
        "update": {
          "fillOpacity": {"value": 1}
        },
        "hover": {
          "fillOpacity": {"value": 0.5}
        }
      }
    }
  ]
}
`,s5="vega",s9=`${s5}-3`,s3="Stacked bar chart",s8="A simple stacked bar chart with embedded data.",s7={id:s9,category:h.qB[s5],data:{...h.vq,id:s9,title:s3,description:s8,data:{data:s2,language:s5},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${s9}.svg`}},title:s3,description:s8},s6=`{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "description": "An area chart example.",
  "width": 400,
  "height": 200,
  "padding": 5,

  "data": [
    {
      "name": "table",
      "values": [
        {"date": "2024-01-01", "value": 28},
        {"date": "2024-02-01", "value": 55},
        {"date": "2024-03-01", "value": 43},
        {"date": "2024-04-01", "value": 91},
        {"date": "2024-05-01", "value": 81},
        {"date": "2024-06-01", "value": 53},
        {"date": "2024-07-01", "value": 19},
        {"date": "2024-08-01", "value": 87}
      ],
      "transform": [
        {
          "type": "formula",
          "expr": "toDate(datum.date)",
          "as": "date"
        }
      ]
    }
  ],

  "scales": [
    {
      "name": "xscale",
      "type": "time",
      "domain": {"data": "table", "field": "date"},
      "range": "width"
    },
    {
      "name": "yscale",
      "type": "linear",
      "domain": {"data": "table", "field": "value"},
      "nice": true,
      "range": "height"
    }
  ],

  "axes": [
    {"orient": "bottom", "scale": "xscale", "format": "%b %Y"},
    {"orient": "left", "scale": "yscale"}
  ],

  "marks": [
    {
      "type": "area",
      "from": {"data": "table"},
      "encode": {
        "enter": {
          "x": {"scale": "xscale", "field": "date"},
          "y": {"scale": "yscale", "field": "value"},
          "y2": {"scale": "yscale", "value": 0},
          "fill": {"value": "steelblue"},
          "fillOpacity": {"value": 0.5}
        }
      }
    }
  ]
}
`,re="vega",ra=`${re}-4`,rt="Area chart",ri="A simple area chart with embedded data.",rd={id:ra,category:h.qB[re],data:{...h.vq,id:ra,title:rt,description:ri,data:{data:s6,language:re},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ra}.svg`}},title:rt,description:ri},rn=`{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "description": "A simple bar chart with embedded data.",
  "width": 400,
  "height": 200,
  "padding": 5,

  "data": [
    {
      "name": "table",
      "values": [
        {"category": "A", "amount": 28},
        {"category": "B", "amount": 55},
        {"category": "C", "amount": 43},
        {"category": "D", "amount": 91},
        {"category": "E", "amount": 81},
        {"category": "F", "amount": 53},
        {"category": "G", "amount": 19},
        {"category": "H", "amount": 87}
      ]
    }
  ],

  "scales": [
    {
      "name": "xscale",
      "type": "band",
      "domain": {"data": "table", "field": "category"},
      "range": "width",
      "padding": 0.05
    },
    {
      "name": "yscale",
      "type": "linear",
      "domain": {"data": "table", "field": "amount"},
      "nice": true,
      "range": "height"
    }
  ],

  "axes": [
    {"orient": "bottom", "scale": "xscale"},
    {"orient": "left", "scale": "yscale"}
  ],

  "marks": [
    {
      "type": "rect",
      "from": {"data": "table"},
      "encode": {
        "enter": {
          "x": {"scale": "xscale", "field": "category"},
          "width": {"scale": "xscale", "band": 1},
          "y": {"scale": "yscale", "field": "amount"},
          "y2": {"scale": "yscale", "value": 0}
        },
        "update": {
          "fill": {"value": "steelblue"}
        },
        "hover": {
          "fill": {"value": "red"}
        }
      }
    }
  ]
}
`,ro="vega",rl=`${ro}-5`,rs="Bar chart",rr="A simple bar chart with embedded data.",rc={id:rl,category:h.qB[ro],data:{...h.vq,id:rl,title:rs,description:rr,data:{data:rn,language:ro},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${rl}.svg`}},title:rs,description:rr},rp=`{
    "$schema": "https://vega.github.io/schema/vega/v5.json",
    "description": "A radar chart example, showing multiple dimensions in a radial layout.",
    "width": 400,
    "height": 400,
    "padding": 40,
    "autosize": {"type": "none", "contains": "padding"},

    "signals": [
      {"name": "radius", "update": "width / 2"}
    ],

    "data": [
      {
        "name": "table",
        "values": [
          {"key": "key-0", "value": 19, "category": 0},
          {"key": "key-1", "value": 22, "category": 0},
          {"key": "key-2", "value": 14, "category": 0},
          {"key": "key-3", "value": 38, "category": 0},
          {"key": "key-4", "value": 23, "category": 0},
          {"key": "key-5", "value": 5, "category": 0},
          {"key": "key-6", "value": 27, "category": 0},
          {"key": "key-0", "value": 13, "category": 1},
          {"key": "key-1", "value": 12, "category": 1},
          {"key": "key-2", "value": 42, "category": 1},
          {"key": "key-3", "value": 13, "category": 1},
          {"key": "key-4", "value": 6, "category": 1},
          {"key": "key-5", "value": 15, "category": 1},
          {"key": "key-6", "value": 8, "category": 1}
        ]
      },
      {
        "name": "keys",
        "source": "table",
        "transform": [
          {
            "type": "aggregate",
            "groupby": ["key"]
          }
        ]
      }
    ],

    "scales": [
      {
        "name": "angular",
        "type": "point",
        "range": {"signal": "[-PI, PI]"},
        "padding": 0.5,
        "domain": {"data": "table", "field": "key"}
      },
      {
        "name": "radial",
        "type": "linear",
        "range": {"signal": "[0, radius]"},
        "zero": true,
        "nice": false,
        "domain": {"data": "table", "field": "value"},
        "domainMin": 0
      },
      {
        "name": "color",
        "type": "ordinal",
        "domain": {"data": "table", "field": "category"},
        "range": {"scheme": "category10"}
      }
    ],

    "encode": {
      "enter": {
        "x": {"signal": "radius"},
        "y": {"signal": "radius"}
      }
    },

    "marks": [
      {
        "type": "group",
        "name": "categories",
        "zindex": 1,
        "from": {
          "facet": {"data": "table", "name": "facet", "groupby": ["category"]}
        },
        "marks": [
          {
            "type": "line",
            "name": "category-line",
            "from": {"data": "facet"},
            "encode": {
              "enter": {
                "interpolate": {"value": "linear-closed"},
                "x": {"signal": "scale('radial', datum.value) * cos(scale('angular', datum.key))"},
                "y": {"signal": "scale('radial', datum.value) * sin(scale('angular', datum.key))"},
                "stroke": {"scale": "color", "field": "category"},
                "strokeWidth": {"value": 1},
                "fill": {"scale": "color", "field": "category"},
                "fillOpacity": {"value": 0.1}
              }
            }
          },
          {
            "type": "text",
            "name": "value-text",
            "from": {"data": "category-line"},
            "encode": {
              "enter": {
                "x": {"signal": "datum.x"},
                "y": {"signal": "datum.y"},
                "text": {"signal": "datum.datum.value"},
                "align": {"value": "center"},
                "baseline": {"value": "middle"},
                "fill": {"value": "black"}
              }
            }
          }
        ]
      },
      {
        "type": "rule",
        "name": "radial-grid",
        "from": {"data": "keys"},
        "zindex": 0,
        "encode": {
          "enter": {
            "x": {"value": 0},
            "y": {"value": 0},
            "x2": {"signal": "radius * cos(scale('angular', datum.key))"},
            "y2": {"signal": "radius * sin(scale('angular', datum.key))"},
            "stroke": {"value": "lightgray"},
            "strokeWidth": {"value": 1}
          }
        }
      },
      {
        "type": "text",
        "name": "key-label",
        "from": {"data": "keys"},
        "zindex": 1,
        "encode": {
          "enter": {
            "x": {"signal": "(radius + 5) * cos(scale('angular', datum.key))"},
            "y": {"signal": "(radius + 5) * sin(scale('angular', datum.key))"},
            "text": {"field": "key"},
            "align": [
              {
                "test": "abs(scale('angular', datum.key)) > PI / 2",
                "value": "right"
              },
              {
                "value": "left"
              }
            ],
            "baseline": [
              {
                "test": "scale('angular', datum.key) > 0", "value": "top"
              },
              {
                "test": "scale('angular', datum.key) == 0", "value": "middle"
              },
              {
                "value": "bottom"
              }
            ],
            "fill": {"value": "black"},
            "fontWeight": {"value": "bold"}
          }
        }
      },
      {
        "type": "line",
        "name": "outer-line",
        "from": {"data": "radial-grid"},
        "encode": {
          "enter": {
            "interpolate": {"value": "linear-closed"},
            "x": {"field": "x2"},
            "y": {"field": "y2"},
            "stroke": {"value": "lightgray"},
            "strokeWidth": {"value": 1}
          }
        }
      }
    ]
  }`,rm="vega",rb=`${rm}-6`,rg="Radar Diagram",rf="A radar chart example, showing multiple dimensions in a radial layout.",rh={id:rb,category:h.qB[rm],data:{...h.vq,id:rb,title:rg,description:rf,data:{data:rp,language:rm},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${rb}.svg`}},title:rg,description:rf},ru=`{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "description": "A word cloud visualization depicting Vega research paper abstracts.",
  "width": 800,
  "height": 400,
  "padding": 0,

  "data": [
    {
      "name": "table",
      "values": [
        "Declarative visualization grammars can accelerate development, facilitate retargeting across platforms, and allow language-level optimizations. However, existing declarative visualization languages are primarily concerned with visual encoding, and rely on imperative event handlers for interactive behaviors. In response, we introduce a model of declarative interaction design for data visualizations. Adopting methods from reactive programming, we model low-level events as composable data streams from which we form higher-level semantic signals. Signals feed predicates and scale inversions, which allow us to generalize interactive selections at the level of item geometry (pixels) into interactive queries over the data domain. Production rules then use these queries to manipulate the visualization’s appearance. To facilitate reuse and sharing, these constructs can be encapsulated as named interactors: standalone, purely declarative specifications of interaction techniques. We assess our model’s feasibility and expressivity by instantiating it with extensions to the Vega visualization grammar. Through a diverse range of examples, we demonstrate coverage over an established taxonomy of visualization interaction techniques.",
        "We present Reactive Vega, a system architecture that provides the first robust and comprehensive treatment of declarative visual and interaction design for data visualization. Starting from a single declarative specification, Reactive Vega constructs a dataflow graph in which input data, scene graph elements, and interaction events are all treated as first-class streaming data sources. To support expressive interactive visualizations that may involve time-varying scalar, relational, or hierarchical data, Reactive Vega’s dataflow graph can dynamically re-write itself at runtime by extending or pruning branches in a data-driven fashion. We discuss both compile- and run-time optimizations applied within Reactive Vega, and share the results of benchmark studies that indicate superior interactive performance to both D3 and the original, non-reactive Vega system.",
        "We present Vega-Lite, a high-level grammar that enables rapid specification of interactive data visualizations. Vega-Lite combines a traditional grammar of graphics, providing visual encoding rules and a composition algebra for layered and multi-view displays, with a novel grammar of interaction. Users specify interactive semantics by composing selections. In Vega-Lite, a selection is an abstraction that defines input event processing, points of interest, and a predicate function for inclusion testing. Selections parameterize visual encodings by serving as input data, defining scale extents, or by driving conditional logic. The Vega-Lite compiler automatically synthesizes requisite data flow and event handling logic, which users can override for further customization. In contrast to existing reactive specifications, Vega-Lite selections decompose an interaction design into concise, enumerable semantic units. We evaluate Vega-Lite through a range of examples, demonstrating succinct specification of both customized interaction methods and common techniques such as panning, zooming, and linked selection."
      ],
      "transform": [
        {
          "type": "countpattern",
          "field": "data",
          "case": "upper",
          "pattern": "[\\\\w']{3,}",
          "stopwords": "(i|me|my|myself|we|us|our|ours|ourselves|you|your|yours|yourself|yourselves|he|him|his|himself|she|her|hers|herself|it|its|itself|they|them|their|theirs|themselves|what|which|who|whom|whose|this|that|these|those|am|is|are|was|were|be|been|being|have|has|had|having|do|does|did|doing|will|would|should|can|could|ought|i'm|you're|he's|she's|it's|we're|they're|i've|you've|we've|they've|i'd|you'd|he'd|she'd|we'd|they'd|i'll|you'll|he'll|she'll|we'll|they'll|isn't|aren't|wasn't|weren't|hasn't|haven't|hadn't|doesn't|don't|didn't|won't|wouldn't|shan't|shouldn't|can't|cannot|couldn't|mustn't|let's|that's|who's|what's|here's|there's|when's|where's|why's|how's|a|an|the|and|but|if|or|because|as|until|while|of|at|by|for|with|about|against|between|into|through|during|before|after|above|below|to|from|up|upon|down|in|out|on|off|over|under|again|further|then|once|here|there|when|where|why|how|all|any|both|each|few|more|most|other|some|such|no|nor|not|only|own|same|so|than|too|very|say|says|said|shall)"
        },
        {
          "type": "formula", "as": "angle",
          "expr": "[-45, 0, 45][~~(random() * 3)]"
        },
        {
          "type": "formula", "as": "weight",
          "expr": "if(datum.text=='VEGA', 600, 300)"
        }
      ]
    }
  ],

  "scales": [
    {
      "name": "color",
      "type": "ordinal",
      "domain": {"data": "table", "field": "text"},
      "range": ["#d5a928", "#652c90", "#939597"]
    }
  ],

  "marks": [
    {
      "type": "text",
      "from": {"data": "table"},
      "encode": {
        "enter": {
          "text": {"field": "text"},
          "align": {"value": "center"},
          "baseline": {"value": "alphabetic"},
          "fill": {"scale": "color", "field": "text"}
        },
        "update": {
          "fillOpacity": {"value": 1}
        },
        "hover": {
          "fillOpacity": {"value": 0.5}
        }
      },
      "transform": [
        {
          "type": "wordcloud",
          "size": [800, 400],
          "text": {"field": "text"},
          "rotate": {"field": "datum.angle"},
          "font": "Helvetica Neue, Arial",
          "fontSize": {"field": "datum.count"},
          "fontWeight": {"field": "datum.weight"},
          "fontSizeRange": [12, 56],
          "padding": 2
        }
      ]
    }
  ]
}`,ry="vega",rw=`${ry}-7`,rx="Word Cloud",rv="A word cloud visualization depicting Vega research paper abstracts.",rB={id:rw,category:h.qB[ry],data:{...h.vq,id:rw,title:rx,description:rv,data:{data:ru,language:ry},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${rw}.svg`}},title:rx,description:rv},rk=`{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "description": "A packed bubble chart.",
  "usermeta": {
    "author": "David Bacci",
    "github": "https://github.com/PBI-David/Deneb-Showcase"
  },
  "width": 800,
  "height": 500,
  "padding": {"left": 5, "right": 5, "top": 20, "bottom": 0},
  "autosize": "none",
  "signals": [
    {"name": "cx", "update": "width / 2"},
    {"name": "cy", "update": "height / 2"},
    {
      "name": "gravityX",
      "value": 0.2,
      "bind": {"input": "range", "min": 0, "max": 1}
    },
    {
      "name": "gravityY",
      "value": 0.1,
      "bind": {"input": "range", "min": 0, "max": 1}
    }
  ],
  "data": [
    {
      "name": "table",
      "values": [
        {"category": "A", "amount": 0.28},
        {"category": "B", "amount": 0.55},
        {"category": "C", "amount": 0.43},
        {"category": "D", "amount": 0.91},
        {"category": "E", "amount": 0.81},
        {"category": "F", "amount": 0.53},
        {"category": "G", "amount": 0.19},
        {"category": "H", "amount": 0.87},
        {"category": "I", "amount": 0.28},
        {"category": "J", "amount": 0.55},
        {"category": "K", "amount": 0.43},
        {"category": "L", "amount": 0.91},
        {"category": "M", "amount": 0.81},
        {"category": "N", "amount": 0.53},
        {"category": "O", "amount": 0.19},
        {"category": "P", "amount": 0.87}
      ]
    }
  ],
  "scales": [
    {
      "name": "size",
      "domain": {"data": "table", "field": "amount"},
      "range": [0, 10000]
    },
    {
      "name": "color",
      "type": "ordinal",
      "domain": {"data": "table", "field": "category"},
      "range": "ramp"
    }
  ],
  "marks": [
    {
      "name": "nodes",
      "type": "symbol",
      "from": {"data": "table"},
      "encode": {
        "enter": {
          "fill": {"scale": "color", "field": "category"},
          "xfocus": {"signal": "cx"},
          "yfocus": {"signal": "cy"}
        },
        "update": {
          "size": {"signal": "datum.amount", "scale": "size"},
          "stroke": {"value": "white"},
          "strokeWidth": {"value": 1},
          "tooltip": {"signal": "datum"}
        }
      },
      "transform": [
        {
          "type": "force",
          "iterations": 100,
          "static": false,
          "forces": [
            {
              "force": "collide",
              "iterations": 2,
              "radius": {"expr": "sqrt(datum.size)/2"}
            },
            {"force": "center", "x": {"signal": "cx"}, "y": {"signal": "cy"}},
            {"force": "x", "x": "xfocus", "strength": {"signal": "gravityX"}},
            {"force": "y", "y": "yfocus", "strength": {"signal": "gravityY"}}
          ]
        }
      ]
    },
    {
      "type": "text",
      "from": {"data": "nodes"},
      "encode": {
        "enter": {
          "align": {"value": "center"},
          "baseline": {"value": "middle"},
          "fontSize": {"value": 15},
          "fontWeight": {"value": "bold"},
          "fill": {"value": "white"},
          "text": {"field": "datum.category"}
        },
        "update": {"x": {"field": "x"}, "y": {"field": "y"}}
      }
    }
  ]
}`,rP="vega",rS=`${rP}-8`,rN="Bubble chart",rM="A packed bubble chart.",rC={id:rS,category:h.qB[rP],data:{...h.vq,id:rS,title:rN,description:rM,data:{data:rk,language:rP},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${rS}.svg`}},title:rN,description:rM},rR=`{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "description": "A dot plot example depicting the distribution of animal sleep times.",
  "width": 300,
  "padding": 5,

  "signals": [
    {
      "name": "step", "value": 0.65,
      "bind": {"input": "range", "min": 0.1, "max": 2, "step": 0.01}
    },
    {
      "name": "offset", "value": "zero",
      "bind": {"input": "radio", "options": ["zero", "center"]}
    },
    {
      "name": "smooth", "value": true,
      "bind": {"input": "checkbox"}
    },
    {"name": "size", "update": "scale('x', step) - scale('x', 0)"},
    {"name": "area", "update": "size * size"},
    {"name": "ddh", "update": "(span(ddext) + 1) * size"},
    {"name": "hdh", "update": "(span(hdext) + 1) * size"},
    {"name": "height", "update": "max(ddh, hdh)"}
  ],

  "data": [
    {
      "name": "points",
      "values": [
        6.3, 2.1, 9.1, 15.8, 5.2, 10.9, 8.3, 11.0, 3.2, 7.6, 6.3, 8.6, 6.6,
        9.5, 4.8, 12.0, 3.3, 11.0, 4.7, 10.4, 7.4, 2.1, 7.7, 17.9, 6.1, 8.2,
        8.4, 11.9, 10.8, 13.8, 14.3, 15.2, 10.0, 11.9, 6.5, 7.5, 10.6, 7.4,
        8.4, 5.7, 4.9, 3.2, 8.1, 11.0, 4.9, 13.2, 9.7, 12.8
      ],
      "transform": [
        {
          "type": "dotbin",
          "field": "data",
          "smooth": {"signal": "smooth"},
          "step": {"signal": "step"}
        },
        {
          "type": "stack",
          "groupby": ["bin"],
          "offset": {"signal": "offset"},
          "as": ["d0", "d1"]
        },
        {
          "type": "extent",
          "field": "d1",
          "signal": "ddext"
        },
        {
          "type": "extent",
          "field": "data",
          "signal": "ext"
        },
        {
          "type": "bin",
          "field": "data",
          "step": {"signal": "step"},
          "extent": {"signal": "ext"}
        },
        {
          "type": "stack",
          "offset": {"signal": "offset"},
          "groupby": ["bin0"]
        },
        {
          "type": "extent",
          "field": "y0",
          "signal": "hdext"
        }
      ]
    }
  ],

  "scales": [
    {
      "name": "x",
      "domain": [0, 20],
      "range": "width"
    },
    {
      "name": "ddy",
      "domain": {"signal": "[0, ddh / size]"},
      "range": {"signal": "[height, height - ddh]"}
    },
    {
      "name": "hdy",
      "domain": {"signal": "[0, hdh / size]"},
      "range": {"signal": "[height, height - hdh]"}
    }
  ],

  "marks": [
    {
      "type": "group",
      "encode": {
        "update": {
          "width": {"signal": "width"},
          "height": {"signal": "height"}
        }
      },
      "axes": [
        {"scale": "x", "orient": "bottom", "tickCount": 5, "title": "Density Dot Plot"}
      ],
      "marks": [
        {
          "type": "symbol",
          "from": {"data": "points"},
          "encode": {
            "update": {
              "x": {"scale": "x", "field": "bin"},
              "y": {"scale": "ddy", "signal": "datum.d0 + 0.5"},
              "size": {"signal": "area"},
              "fill": {"value": "steelblue"}
            }
          }
        }
      ]
    },
    {
      "type": "group",
      "encode": {
        "update": {
          "x": {"signal": "width + 10"},
          "width": {"signal": "width"},
          "height": {"signal": "height"}
        }
      },
      "axes": [
        {"scale": "x", "orient": "bottom", "tickCount": 5, "title": "Histogram Dot Plot"}
      ],
      "marks": [
        {
          "type": "symbol",
          "from": {"data": "points"},
          "encode": {
            "update": {
              "x": {"scale": "x", "signal": "(datum.bin0 + datum.bin1) / 2"},
              "y": {"scale": "hdy", "signal": "datum.y0 + 0.5"},
              "size": {"signal": "area"},
              "fill": {"value": "steelblue"}
            }
          }
        }
      ]
    }
  ]
}`,rE="vega",rL=`${rE}-9`,r_="Dot plot",rD="A dot plot example depicting the distribution of animal sleep times.",rF={id:rL,category:h.qB[rE],data:{...h.vq,id:rL,title:r_,description:rD,data:{data:rR,language:rE},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${rL}.svg`}},title:r_,description:rD},rz=`{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "description": "Plots two functions using a generated sequence.",
  "width": 300,
  "height": 150,
  "data": {
    "sequence": {
      "start": 0,
      "stop": 12.7,
      "step": 0.1,
      "as": "x"
    }
  },
  "transform": [
    {
      "calculate": "sin(datum.x)",
      "as": "sin(x)"
    },
    {
      "calculate": "cos(datum.x)",
      "as": "cos(x)"
    },
    {
      "fold": ["sin(x)", "cos(x)"]
    }
  ],
  "mark": "line",
  "encoding": {
    "x": {
      "type": "quantitative",
      "field": "x"
    },
    "y": {
      "field": "value",
      "type": "quantitative"
    },
    "color": {
      "field": "key",
      "type": "nominal",
      "title": null
    }
  }
}`,rq="vegalite",rI=`${rq}-1`,rA="Sine/Cosine plot",rG="Plots two functions using a generated sequence.",rT={id:rI,category:h.qB[rq],data:{...h.vq,id:rI,title:rA,description:rG,data:{data:rz,language:rq},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${rI}.svg`}},title:rA,description:rG},r$=`{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
   "title": "Body Mass of Penguin Species (g)",
  "data": {
    "values": [{
      "Species": "Adelie",
      "lower": 2850,
      "q1": 3350,
      "median": 3700,
      "q3": 4000,
      "upper": 4775,
      "outliers": []
    },{
      "Species": "Chinstrap",
      "lower": 2700,
      "q1": 3487.5,
      "median": 3700,
      "q3": 3950,
      "upper": 4800,
      "outliers": [2700,4800]
    },{
      "Species": "Gentoo",
      "lower": 3950,
      "q1": 4700,
      "median": 5000,
      "q3": 5500,
      "upper": 6300,
      "outliers": []
    }]
  },
  "encoding": {"y": {"field": "Species", "type": "nominal", "title": null}},
  "layer": [
    {
      "mark": {"type": "rule"},
      "encoding": {
        "x": {"field": "lower", "type": "quantitative","scale": {"zero": false}, "title": null},
        "x2": {"field": "upper"}
      }
    },
    {
      "mark": {"type": "bar", "size": 14},
      "encoding": {
        "x": {"field": "q1", "type": "quantitative"},
        "x2": {"field": "q3"},
        "color": {"field": "Species", "type": "nominal", "legend": null}
      }
    },
    {
      "mark": {"type": "tick", "color": "white", "size": 14},
      "encoding": {
        "x": {"field": "median", "type": "quantitative"}
      }
    },
    {
      "transform": [{"flatten": ["outliers"]}],
      "mark": {"type": "point", "style": "boxplot-outliers"},
      "encoding": {
        "x": {"field": "outliers", "type": "quantitative"}
      }
    }
  ]
}`,rW="vegalite",rK=`${rW}-2`,rY="Box-diagram",rX="A distribution diagram showing the body mass of penguin species.",rO={id:rK,category:h.qB[rW],data:{...h.vq,id:rK,title:rY,description:rX,data:{data:r$,language:rW},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${rK}.svg`}},title:rY,description:rX},rU=`{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "data": {
    "values": [
      {"actual": "A", "predicted": "A", "count": 13},
      {"actual": "A", "predicted": "B", "count": 0},
      {"actual": "A", "predicted": "C", "count": 0},
      {"actual": "B", "predicted": "A", "count": 0},
      {"actual": "B", "predicted": "B", "count": 10},
      {"actual": "B", "predicted": "C", "count": 6},
      {"actual": "C", "predicted": "A", "count": 0},
      {"actual": "C", "predicted": "B", "count": 0},
      {"actual": "C", "predicted": "C", "count": 9}
    ]
  },
  "params": [{"name": "highlight", "select": "point"}],
  "mark": {"type": "rect", "strokeWidth": 2},
  "encoding": {
    "y": {
      "field": "actual",
      "type": "nominal"
    },
    "x": {
      "field": "predicted",
      "type": "nominal"
    },
    "fill": {
      "field": "count",
      "type": "quantitative"
    },
    "stroke": {
      "condition": {
        "param": "highlight",
        "empty": false,
        "value": "black"
      },
      "value": null
    },
    "opacity": {
      "condition": {"param": "highlight", "value": 1},
      "value": 0.5
    },
    "order": {"condition": {"param": "highlight", "value": 1}, "value": 0}
  },
  "config": {
    "scale": {
      "bandPaddingInner": 0,
      "bandPaddingOuter": 0
    },
    "view": {"step": 40},
    "range": {
      "ramp": {
        "scheme": "yellowgreenblue"
      }
    },
    "axis": {
      "domain": false
    }
  }
}`,rH="vegalite",rj=`${rH}-3`,rV="Heatmap",rQ="A simple prediction matrix heatmap.",rJ={id:rj,category:h.qB[rH],data:{...h.vq,id:rj,title:rV,description:rQ,data:{data:rU,language:rH},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${rj}.svg`}},title:rV,description:rQ},rZ=`{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "title": "Stacked Bar Chart",
  "width": 300,
  "height": 180,
  "data": {
    "values": [
      {"region": "A", "category": "X", "value": 28},
      {"region": "A", "category": "Y", "value": 55},
      {"region": "B", "category": "X", "value": 43},
      {"region": "B", "category": "Y", "value": 91},
      {"region": "C", "category": "X", "value": 81},
      {"region": "C", "category": "Y", "value": 53}
    ]
  },
  "mark": "bar",
  "encoding": {
    "x": {"field": "region", "type": "nominal", "title": "Region"},
    "y": {"field": "value", "type": "quantitative", "title": "Value"},
    "color": {"field": "category", "type": "nominal", "title": "Category"}
  }
}`,r0="vegalite",r1=`${r0}-4`,r4="Stacked Bar",r2="Stacked bar chart with encoding.color for grouped segments by category.",r5={id:r1,category:h.qB[r0],data:{...h.vq,id:r1,title:r4,description:r2,data:{data:rZ,language:r0},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${r1}.svg`}},title:r4,description:r2},r9=`{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "title": "Scatter with Size and Shape",
  "width": 300,
  "height": 200,
  "data": {
    "values": [
      {"x": 1, "y": 28, "size": 100, "cat": "A"},
      {"x": 2, "y": 55, "size": 200, "cat": "B"},
      {"x": 3, "y": 43, "size": 150, "cat": "A"},
      {"x": 4, "y": 91, "size": 300, "cat": "B"},
      {"x": 5, "y": 81, "size": 120, "cat": "A"},
      {"x": 6, "y": 53, "size": 250, "cat": "B"}
    ]
  },
  "mark": "point",
  "encoding": {
    "x": {"field": "x", "type": "quantitative"},
    "y": {"field": "y", "type": "quantitative"},
    "size": {"field": "size", "type": "quantitative"},
    "shape": {"field": "cat", "type": "nominal"},
    "color": {"field": "cat", "type": "nominal"}
  }
}`,r3="vegalite",r8=`${r3}-5`,r7="Scatter with Size",r6="Scatter plot with size and shape encodings for an extra dimension.",ce={id:r8,category:h.qB[r3],data:{...h.vq,id:r8,title:r7,description:r6,data:{data:r9,language:r3},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${r8}.svg`}},title:r7,description:r6},ca=`{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "title": "Area and Line",
  "width": 300,
  "height": 160,
  "data": {
    "values": [
      {"x": 0, "y": 4}, {"x": 1, "y": 6}, {"x": 2, "y": 7}, {"x": 3, "y": 8},
      {"x": 4, "y": 5}, {"x": 5, "y": 9}, {"x": 6, "y": 11}, {"x": 7, "y": 10},
      {"x": 8, "y": 12}, {"x": 9, "y": 14}
    ]
  },
  "layer": [
    {
      "mark": {"type": "area", "opacity": 0.4},
      "encoding": {
        "x": {"field": "x", "type": "quantitative"},
        "y": {"field": "y", "type": "quantitative"}
      }
    },
    {
      "mark": "line",
      "encoding": {
        "x": {"field": "x", "type": "quantitative"},
        "y": {"field": "y", "type": "quantitative"}
      }
    }
  ]
}`,ct="vegalite",ci=`${ct}-6`,cd="Area Chart",cn="Layered area and line marks for trend with filled region.",co={id:ci,category:h.qB[ct],data:{...h.vq,id:ci,title:cd,description:cn,data:{data:ca,language:ct},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${ci}.svg`}},title:cd,description:cn},cl=`{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "title": "Pie Chart",
  "width": 200,
  "height": 200,
  "data": {
    "values": [
      {"category": "A", "value": 28},
      {"category": "B", "value": 55},
      {"category": "C", "value": 43},
      {"category": "D", "value": 34}
    ]
  },
  "mark": {"type": "arc", "innerRadius": 40},
  "encoding": {
    "theta": {"field": "value", "type": "quantitative"},
    "color": {"field": "category", "type": "nominal"}
  }
}`,cs="vegalite",cr=`${cs}-7`,cc="Pie / Donut",cp="Arc mark with theta encoding; innerRadius for donut style.",cm={id:cr,category:h.qB[cs],data:{...h.vq,id:cr,title:cc,description:cp,data:{data:cl,language:cs},metaData:{...h.vq.metaData,thumbnailURL:`https://static.app.${(0,o.Rk)()}/capability/diagrams/client/assets/included-diagrams/${cr}.svg`}},title:cc,description:cp};function cb(e){let{id:a,title:t,description:i,data:d}=e;return{...e,get title(){return(0,g.OE)(a,"title",t??"")},get description(){return(0,g.OE)(a,"description",i??"")},data:d&&{...d,get title(){return(0,g.OE)(a,"title",d.title??"")},get description(){return(0,g.OE)(a,"description",d.description??"")}}}}let cg={id:"diagram-types",get name(){return(0,f.l)("templates.gallery.name")},help:{get text(){return(0,f.l)("templates.gallery.help")}},items:[],folders:[{id:"excalidraw",get name(){return(0,f.l)("templates.gallery.folders.excalidraw")},icon:(0,i.jsx)(d.I,{icon:c.Jt,size:"sm",color:"purple"}),items:[cb(iM),cb(i_),cb(iI),cb(iW),cb(iU),cb(iZ),cb(i5)]},{id:"drawio",get name(){return(0,f.l)("templates.gallery.folders.drawio")},icon:(0,i.jsx)(d.I,{icon:r.Q7,size:"sm",color:"blue"}),items:[cb(tM),cb(tD),cb(tG),cb(tX),cb(tQ),cb(t2),cb(t6)]},{id:"mermaid",get name(){return(0,f.l)("templates.gallery.folders.mermaid")},icon:(0,i.jsx)(d.I,{icon:p.vm,size:"sm",color:"purple"}),items:[cb(dE),cb(dz),cb(dT),cb(dX),cb(dV),cb(d1),cb(d3),cb(na),cb(no),cb(np),cb(nh),cb(nv),cb(nN),cb(nL),cb(nq),cb(n$),cb(nO),cb(nQ),cb(n4),cb(n8),cb(ot),cb(ol),cb(om)]},{id:"bpmn",get name(){return(0,f.l)("templates.gallery.folders.bpmn")},icon:(0,i.jsx)(d.I,{icon:s.CL,size:"sm",color:"blue"}),items:[cb(el),cb(em),cb(eu),cb(eB),cb(eM),cb(e_),cb(eI),cb(eW),cb(eU),cb(eJ)]},{id:"plantuml",get name(){return(0,f.l)("templates.gallery.folders.plantuml")},icon:(0,i.jsx)("img",{alt:"plantUml",src:`https://static.app.${(0,o.Rk)()}/images/logos/plantuml.svg`,height:16,width:16}),items:[cb(ou),cb(oB),cb(oM),cb(o_),cb(oI),cb(oW),cb(oU),cb(oJ),cb(o2),cb(o7),cb(li),cb(ls),cb(lb),cb(ly),cb(lk),cb(lC),cb(lD),cb(lA),cb(lK),cb(lH),cb(lZ),cb(l5),cb(l6),cb(sd),cb(sr),cb(sg),cb(sw),cb(sP)]},{id:"c4plantuml",get name(){return(0,f.l)("templates.gallery.folders.c4plantuml")},icon:(0,i.jsx)("div",{className:(0,n.cn)("min-h-4 min-w-4 bg-orange-400 rounded-default flex flex-row items-center justify-center","font-semibold text-[0.6rem] text-ds-text-inverse leading-2"),children:"C4"}),items:[cb(ak),cb(aC),cb(aD)]},{id:"blockdiag",get name(){return(0,f.l)("templates.gallery.folders.blockdiag")},icon:(0,i.jsx)(d.I,{icon:s.CL,size:"sm",color:"cyan"}),items:[cb(v),cb(N),cb(L),cb(q),cb($),cb(O),cb(Q),cb(et)]},{id:"tikz",get name(){return(0,f.l)("templates.gallery.folders.tikz")},icon:(0,i.jsx)(d.I,{icon:m.CO,size:"sm",color:"orange"}),items:[cb(sR),cb(sF),cb(sG),cb(sY)]},{id:"d2",get name(){return(0,f.l)("templates.gallery.folders.d2")},icon:(0,i.jsx)(d.I,{icon:r.Q7,size:"sm",color:"orange"}),items:[cb(aA),cb(aK),cb(aj),cb(a0),cb(a9),cb(ta)]},{id:"dbml",get name(){return(0,f.l)("templates.gallery.folders.dbml")},icon:(0,i.jsx)(d.I,{icon:r.Q7,size:"sm",color:"green"}),items:[cb(tl),cb(tb),cb(tw)]},{id:"vega",get name(){return(0,f.l)("templates.gallery.folders.vega")},icon:(0,i.jsx)(d.I,{icon:b.Ct,size:"sm",color:"yellow"}),items:[cb(sV),cb(s4),cb(s7),cb(rd),cb(rc),cb(rh),cb(rB),cb(rC),cb(rF)]},{id:"vegalite",get name(){return(0,f.l)("templates.gallery.folders.vegalite")},icon:(0,i.jsx)(d.I,{icon:b.Ct,size:"sm",color:"yellow"}),items:[cb(rT),cb(rO),cb(rJ),cb(r5),cb(ce),cb(co),cb(cm)]},{id:"erd",get name(){return(0,f.l)("templates.gallery.folders.erd")},icon:(0,i.jsx)(d.I,{icon:c.Jt,size:"sm",color:"yellow"}),items:[cb(id),cb(ic),cb(ih),cb(iv)]},{id:"graphviz",get name(){return(0,f.l)("templates.gallery.folders.graphviz")},icon:(0,i.jsx)(d.I,{icon:l.vd,size:"sm",color:"green"}),items:[cb(de),cb(dl),cb(db),cb(dw),cb(dS)]},{id:"bytefield",get name(){return(0,f.l)("templates.gallery.folders.bytefield")},icon:(0,i.jsx)(d.I,{icon:s.CL,size:"sm",color:"blue"}),items:[cb(e5),cb(ae),cb(ao),cb(am),cb(ay)]}]}},687202(e,a,t){var i=t(995932),d=t(777213),n=t(146685);let o=(0,i.Hx)("diagrams",{templateGallery:n},{de:()=>t.e(8927).then(t.bind(t,492504)).then(e=>e.DIAGRAMS_DE),nl:()=>t.e(95722).then(t.bind(t,377530)).then(e=>e.DIAGRAMS_NL),es:()=>t.e(31812).then(t.bind(t,134274)).then(e=>e.DIAGRAMS_ES),fr:()=>t.e(5644).then(t.bind(t,266110)).then(e=>e.DIAGRAMS_FR)});t.d(a,{},{OE:function(e,a,t){return e&&e&&Object.prototype.hasOwnProperty.call(n,e)?(0,d.J8)(o)(`templateGallery.${e}.${a}`):t}})},274675(e,a){a.mw={prefix:"far",iconName:"g",icon:[448,512,[103],"47","M224 80C126.8 80 48 158.8 48 256s78.8 176 176 176c89.1 0 162.7-66.2 174.4-152l-149 0c-13.3 0-24-10.7-24-24s10.7-24 24-24L408 232c21.6 0 41.2 17.9 39.3 41.9-9.1 115.4-105.6 206.1-223.3 206.1-123.7 0-224-100.3-224-224S100.3 32 224 32c57.4 0 109.7 21.6 149.3 57 9.9 8.8 10.7 24 1.9 33.9s-24 10.7-33.9 1.9C310.2 96.9 269.1 80 224 80z"]},a.vd=a.mw},334588(e,a){a.mw={prefix:"fas",iconName:"b",icon:[320,512,[98],"42","M32 32C14.3 32 0 46.3 0 64L0 448c0 17.7 14.3 32 32 32l160 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM160 224l-96 0 0-128 96 0c35.3 0 64 28.7 64 64s-28.7 64-64 64zM64 288l128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0 0-128z"]},a.CL=a.mw},412538(e,a){a.mw={prefix:"fas",iconName:"d",icon:[384,512,[100],"44","M0 64C0 46.3 14.3 32 32 32l128 0c123.7 0 224 100.3 224 224S283.7 480 160 480L32 480c-17.7 0-32-14.3-32-32L0 64zM64 96l0 320 96 0c88.4 0 160-71.6 160-160S248.4 96 160 96L64 96z"]},a.Q7=a.mw},825065(e,a){a.mw={prefix:"fas",iconName:"e",icon:[320,512,[101],"45","M32 32C14.3 32 0 46.3 0 64L0 448c0 17.7 14.3 32 32 32l256 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-224 0 0-128 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-128 224 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32z"]},a.Jt=a.mw},432177(e,a){a.mw={prefix:"fas",iconName:"m",icon:[448,512,[109],"4d","M22.7 33.4c13.5-4.1 28.1 1.1 35.9 12.9L224 294.3 389.4 46.3c7.8-11.7 22.4-17 35.9-12.9S448 49.9 448 64l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-278.3-133.4 200.1c-5.9 8.9-15.9 14.2-26.6 14.2s-20.7-5.3-26.6-14.2L64 169.7 64 448c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 49.9 9.2 37.5 22.7 33.4z"]},a.vm=a.mw},749898(e,a){a.mw={prefix:"fas",iconName:"t",icon:[384,512,[116],"54","M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l128 0 0 352c0 17.7 14.3 32 32 32s32-14.3 32-32l0-352 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32z"]},a.CO=a.mw},902752(e,a){a.mw={prefix:"fas",iconName:"v",icon:[384,512,[118],"56","M19.7 34.5c16.3-6.8 35 .9 41.8 17.2L192 364.8 322.5 51.7c6.8-16.3 25.5-24 41.8-17.2s24 25.5 17.2 41.8l-160 384c-5 11.9-16.6 19.7-29.5 19.7s-24.6-7.8-29.5-19.7L2.5 76.3c-6.8-16.3 .9-35 17.2-41.8z"]},a.Ct=a.mw},146685(e){e.exports=JSON.parse('{"excalidraw-1":{"title":"Simple profiling diagram","description":"A simple diagram showing the steps of profiling a JavaScript application"},"excalidraw-2":{"title":"Wireframe","description":"A simple wireframe template to get you started."},"excalidraw-3":{"title":"Mobile Wireframe","description":"A mobile wireframe template to get you started with your next mobile app design."},"excalidraw-4":{"title":"Mindmap","description":"A mindmap template to help you organize your thoughts and ideas."},"excalidraw-5":{"title":"Sequence diagram","description":"A Sequence diagram to show the sequence of interactions between agents and entities in a system."},"excalidraw-7":{"title":"Bar Chart","description":"A simple bar chart"},"excalidraw-8":{"title":"Flowchart","description":"A simple flowchart diagram showing a process with multiple steps."},"drawio-1":{"title":"Advertising Mindmap","description":"A mindmap diagram showing advertising strategy components including marketing, organization, communication, and embassy"},"drawio-2":{"title":"Timeline Growth Chart","description":"A timeline diagram showing growth metrics from 2017 to 2021 with ascending bars"},"drawio-3":{"title":"Customer Journey Process","description":"A process diagram showing customer journey from strangers to promoters through attract, convert, close, and delight stages"},"drawio-4":{"title":"Lamp Troubleshooting Flowchart","description":"A flowchart diagram showing decision tree for troubleshooting a non-working lamp"},"drawio-5":{"title":"Swimlane Process Diagram","description":"A swimlane diagram showing process flow across three lanes with decision points"},"drawio-6":{"title":"Organization Chart","description":"An organization chart showing hierarchical structure with CFO and three direct reports"},"drawio-7":{"title":"UML Class Diagram","description":"A UML class diagram showing Person, Student, Professor, and Address classes with inheritance and associations"},"mermaid-1":{"title":"User Journey","description":"Show the steps in a user journey, including the time and people involved."},"mermaid-2":{"title":"State Diagram","description":"Show the transitions between states in a state diagram."},"mermaid-3":{"title":"Flowchart","description":"Show the flow of a process or system."},"mermaid-4":{"title":"Sequence Diagram","description":"Show the interactions between objects in a sequence diagram."},"mermaid-5":{"title":"Class Diagram","description":"Show the relationships between classes in a class diagram."},"mermaid-6":{"title":"Entity Relationship Diagram","description":"Show the relationships between entities in an entity relationship diagram."},"mermaid-7":{"title":"Gantt Diagram","description":"Show the tasks and their schedule in a Gantt diagram."},"mermaid-8":{"title":"Pie Chart","description":"Show the distribution of data in a pie chart."},"mermaid-9":{"title":"Mindmap","description":"Show hierarchical data in a mindmap."},"mermaid-10":{"title":"Quadrant Chart","description":"Plot data in 4 quadrants to show relationships between two sets of data."},"mermaid-11":{"title":"Git Graph","description":"Show the relationship between branches and commits in a Git repository."},"mermaid-12":{"title":"XY Chart","description":"Plot data in a XY chart to show relationships between two sets of data."},"mermaid-13":{"title":"Block Diagram","description":"Show a block diagram with multiple columns and blocks."},"mermaid-14":{"title":"Sankey","description":"Show a Sankey diagram with multiple columns and blocks."},"mermaid-15":{"title":"Flowchart","description":"Show the flow of a process in a flowchart."},"mermaid-18":{"title":"Requirements Diagram","description":"Define requirements and their relationships."},"mermaid-19":{"title":"Radar Chart","description":"Compare multiple data points across different axes."},"mermaid-20":{"title":"Packet Diagram","description":"Visualize network packet structures and their fields."},"mermaid-21":{"title":"Styled Flowchart","description":"A larger flowchart with subgraphs, styled nodes, and multiple edge types."},"mermaid-22":{"title":"Wardley Map","description":"Map a value chain against evolution to guide strategy."},"mermaid-23":{"title":"Ishikawa Diagram","description":"Fishbone cause-and-effect analysis to find root causes."},"mermaid-24":{"title":"Venn Diagram","description":"Show overlapping sets and what they share."},"mermaid-25":{"title":"Event Modelling","description":"Model a system as UI interactions, commands, and events over time."},"bpmn-1":{"title":"Employee Onboarding Process","description":"Standard HR workflow for welcoming new hires with role-based onboarding paths."},"bpmn-2":{"title":"Purchase Order Approval","description":"Streamlines procurement requests and budget approvals with automated workflow."},"bpmn-3":{"title":"Customer Support Ticket Handling","description":"Manage customer issues efficiently with escalation paths for complex problems."},"bpmn-4":{"title":"Sales Lead Qualification","description":"Standardize lead follow-up and conversion tracking with qualification gates."},"bpmn-5":{"title":"Expense Reimbursement Workflow","description":"Automate employee expense claims with compliance checks and approval workflows."},"bpmn-6":{"title":"Project Staffing","description":"Employee selection and project staffing with interviews, offers, and rejections across pools."},"bpmn-7":{"title":"Pet Grooming Salon","description":"Customer and wash-machine collaboration with program choice and payment."},"bpmn-8":{"title":"Neighborhood Cafe","description":"Guest, employee, and chef collaboration for ordering, preparing, and serving meals."},"bpmn-9":{"title":"Meal Kit Fulfillment","description":"Customer ordering and vendor fulfillment of a meal kit with delivery and payment."},"bpmn-10":{"title":"EV Scooter Hub","description":"Motorists reserving scooter charging spaces via app, call centre, and charging partners."},"plantuml-1":{"title":"Sequence Diagram","description":"Show the interactions between objects in a sequence diagram."},"plantuml-2":{"title":"Use Case Diagram","description":"Show different use cases."},"plantuml-3":{"title":"Class Diagram","description":"Show the static structure of a system, including classes, their attributes and methods, and the relationships between objects."},"plantuml-4":{"title":"Object Diagram","description":"Show a snapshot of the objects in a system and the relationships between the objects."},"plantuml-5":{"title":"Activity Diagram","description":"Show the flow from one activity to another."},"plantuml-6":{"title":"Component Diagram","description":"Show the components of a system and the dependencies between the components."},"plantuml-7":{"title":"Deployment Diagram","description":"Show the physical deployment of artifacts on nodes."},"plantuml-8":{"title":"Timing Diagram","description":"Show the interactions between objects in a timing diagram."},"plantuml-9":{"title":"Network Diagram","description":"Show the interactions between objects in a network diagram."},"plantuml-10":{"title":"Mindmap","description":"Display a tree-like structure of ideas, words, or concepts."},"plantuml-11":{"title":"JSON Structure","description":"Show a JSON object structure in a graphical way."},"plantuml-12":{"title":"Wireframe","description":"Render a basic representation of a user interface."},"plantuml-13":{"title":"State diagram","description":"A simple example diagram showing a state flow for order fulfilment."},"plantuml-14":{"title":"Serverless Checkout on AWS","description":"Shoppers hit CloudFront and S3 for the storefront, then API Gateway and Lambda write orders to DynamoDB and enqueue fulfilment."},"plantuml-15":{"title":"Event-Driven Orders on Azure","description":"A storefront publishes order events to Event Hubs; Functions persist to Cosmos DB, store receipts in Blob Storage, and notify sellers."},"plantuml-16":{"title":"Public API on Google Cloud","description":"HTTPS load balancing fronts a Cloud Run API that writes to Cloud SQL, stores uploads in Cloud Storage, and publishes order events."},"plantuml-17":{"title":"Kubernetes Web Service Deployment","description":"Ingress routes traffic to a Service backed by a Deployment, with HPA scaling pods that mount database credentials from a Secret."},"plantuml-18":{"title":"Full-Stack SaaS Request Path","description":"Customers use a React SPA that calls a Node API, which reads Postgres and Redis and hands background work to a job worker."},"plantuml-19":{"title":"Continuous Delivery of a Node API","description":"A GitHub push builds a Docker image, Kubernetes rolls out the Node API, and the service talks to Postgres and Redis."},"plantuml-20":{"title":"Multi-Device Order Notifications","description":"Mobile and desktop clients place orders through a shared API that persists state and fans out push and email notifications."},"plantuml-21":{"title":"User Signup and Welcome Email","description":"A new user submits signup, the auth service stores the account, queues a welcome email, and writes an audit entry."},"plantuml-22":{"title":"Corporate Remote Access to ERP","description":"An employee VPN session crosses the perimeter firewall, authenticates with Active Directory, then reaches the ERP app and database."},"plantuml-23":{"title":"Classic Java Order Service Stack","description":"Nginx fronts a Tomcat order API that uses Postgres and Redis, publishes to Kafka, and fulfilment workers update order status."},"plantuml-24":{"title":"Centralized Logging and APM","description":"Filebeat and APM agents feed Logstash and Elasticsearch so operators can search logs and traces in Kibana."},"plantuml-25":{"title":"Remote Worker Access to Customer Data","description":"A remote worker reaches CRM through VPN and a perimeter firewall; customer records stay encrypted and every access is audited."},"plantuml-26":{"title":"Order Placement Across Enterprise Layers","description":"An ArchiMate view linking the customer place-order process to the Order API, application, hosting cluster and database."},"plantuml-27":{"title":"Regional Order Routing to Warehouses","description":"Incoming orders are routed by region, filtered, normalised, then handed to the warehouse management system."},"plantuml-28":{"title":"Customer Places an Order","description":"A domain story of a customer submitting a cart, the shop creating an order and invoice, and the warehouse picking it up."},"c4plantuml-1":{"title":"Context Diagram","description":"Sample C4 Context diagram for an Internet Banking System."},"c4plantuml-2":{"title":"Container Diagram","description":"Sample C4 Container diagram for an Internet Banking System."},"c4plantuml-3":{"title":"API Component Diagram","description":"Sample C4 Component diagram for an Internet Banking System API."},"blockdiag-1":{"title":"Block Diagram","description":"Visually represent workflows, systems, or processes using blocks and arrows to connect them, illustrating how different components interact with each other."},"blockdiag-2":{"title":"Sequence Diagram","description":"Describe how, and in what order, a group of objects works together."},"blockdiag-3":{"title":"Activity Diagram","description":"Create activity diagrams to visualize the steps in a process, including the order of the steps and the decisions that are made."},"blockdiag-4":{"title":"Network Diagram","description":"Visualize the network architecture of a system, including the components and how they interact with each other."},"blockdiag-5":{"title":"Packet Diagram","description":"Describe the structure of packets and how they are used to transfer data between systems."},"blockdiag-6":{"title":"Rack Diagram","description":"Visualize the physical arrangement of computer and network equipment, including the servers, switches, and racks."},"blockdiag-7":{"title":"UI Flow Diagram","description":"Visualize the flow of a user interface, including the pages and the actions that can be taken on each page."},"blockdiag-8":{"title":"Simple User Flow Diagram","description":"Visualize a simple linear user flow on a page."},"tikz-2":{"title":"Particle Decay Diagram","description":"Show the decay of a particle into other particles."},"tikz-3":{"title":"State Transition Diagram","description":"Show the transitions between states in a state machine."},"tikz-7":{"title":"MOSFET Amplifier","description":"Show the connections and components of a MOSFET amplifier."},"tikz-8":{"title":"Venn Diagram","description":"Show the relationships between sets with a Venn diagram."},"d2-1":{"title":"SQL Schema Diagram","description":"Show the structure of a SQL database, including the tables, columns, and relationships."},"d2-2":{"title":"UML Class Diagram","description":"Show the data structure and methods of a class, including the fields, methods, and relationships."},"d2-3":{"title":"Architecture Diagram","description":"Visualize the structure of a software system, including the components, connections, and relationships."},"d2-4":{"title":"Sequence Diagram","description":"Sequence diagram with actors and messages; order of definition sets visual order."},"d2-5":{"title":"Shape Variations","description":"Oval, hexagon, diamond, circle, and step shapes with fill styling."},"d2-6":{"title":"Containers & Icons","description":"Nested containers with icon URLs and shape: image for icon-only nodes."},"dbml-1":{"title":"Social media database","description":"A simple database schema for a social media platform."},"dbml-2":{"title":"Inventory management","description":"A simple database schema for an inventory management system."},"dbml-3":{"title":"E-commerce database","description":"A simplified database schema for an e-commerce platform."},"vega-1":{"title":"Pie chart","description":"A simple pie chart with embedded data."},"vega-2":{"title":"Scatter plot","description":"A scatter plot showing correlation between two variables."},"vega-3":{"title":"Stacked bar chart","description":"A simple stacked bar chart with embedded data."},"vega-4":{"title":"Area chart","description":"A simple area chart with embedded data."},"vega-5":{"title":"Bar chart","description":"A simple bar chart with embedded data."},"vega-6":{"title":"Radar Diagram","description":"A radar chart example, showing multiple dimensions in a radial layout."},"vega-7":{"title":"Word Cloud","description":"A word cloud visualization depicting Vega research paper abstracts."},"vega-8":{"title":"Bubble chart","description":"A packed bubble chart."},"vega-9":{"title":"Dot plot","description":"A dot plot example depicting the distribution of animal sleep times."},"vegalite-1":{"title":"Sine/Cosine plot","description":"Plots two functions using a generated sequence."},"vegalite-2":{"title":"Box-diagram","description":"A distribution diagram showing the body mass of penguin species."},"vegalite-3":{"title":"Heatmap","description":"A simple prediction matrix heatmap."},"vegalite-4":{"title":"Stacked Bar","description":"Stacked bar chart with encoding.color for grouped segments by category."},"vegalite-5":{"title":"Scatter with Size","description":"Scatter plot with size and shape encodings for an extra dimension."},"vegalite-6":{"title":"Area Chart","description":"Layered area and line marks for trend with filled region."},"vegalite-7":{"title":"Pie / Donut","description":"Arc mark with theta encoding; innerRadius for donut style."},"erd-1":{"title":"Entity-Relationship Diagram","description":"Show the structure of a database, including the tables, columns, and relationships."},"erd-2":{"title":"Simple E-commerce","description":"Basic e-commerce schema with Customer, Product, Order, and one-to-many relationships."},"erd-3":{"title":"Many-to-Many","description":"Junction table pattern: Students and Courses linked via Enrollment for many-to-many."},"erd-4":{"title":"Attribute Styling","description":"Entities with bgcolor, attribute labels with types and constraints (PK, FK, unique)."},"graphviz-1":{"title":"State Diagram","description":"Show the transitions between states in a finite state machine."},"graphviz-2":{"title":"Subgraph / Cluster","description":"Hierarchical grouping with nested clusters and labeled subgraphs."},"graphviz-3":{"title":"Record / Struct","description":"Record-based nodes with fields and port-based edges for struct or schema layout."},"graphviz-4":{"title":"Undirected Graph","description":"Undirected graph with edge labels; use with neato or fdp layout for network-style diagrams."},"graphviz-5":{"title":"Node Shapes","description":"Various node shapes (box, ellipse, diamond, trapezium) with style=filled and colors."},"bytefield-1":{"title":"Byte Field","description":"Design network protocols, memory layouts, and similar binary structures."},"bytefield-2":{"title":"Simple Protocol Header","description":"Basic packet header with column headers, multi-byte fields, related boxes, and a variable payload section."},"bytefield-3":{"title":"TCP Header","description":"Standard 20-byte TCP header layout with colored field groups using defattrs."},"bytefield-4":{"title":"Memory Layout","description":"Memory or buffer layout with address/size fields and variable-length sections using draw-gap."},"bytefield-5":{"title":"Nested Structure","description":"Structured header with group labels, hex-text for numeric fields, and defattrs for styling."}}')}}]);