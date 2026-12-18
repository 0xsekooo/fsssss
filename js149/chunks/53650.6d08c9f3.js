"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="f5a88827-0909-4665-90b6-c0bb5ef6499b",e._sentryDebugIdIdentifier="sentry-dbid-f5a88827-0909-4665-90b6-c0bb5ef6499b")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[53650],{286445(e,t,r){r.d(t,{},{s:function(e,t){let r=new Map,a=new Map,l=e=>"en"===e?void 0:t[e],i=(e,t)=>{r.set(e,void 0)};function s(e){var t;let s;if(r.has(e))return{value:r.get(e)};let n=a.get(e);if(n)return{load:n};let o=l(e);if(!o)return{};try{s=o()}catch(t){return{value:i(e,t)}}if(!((t=s)&&"function"==typeof t.then))return r.set(e,s),{value:s};let d=s.then(t=>(r.set(e,t),t),t=>i(e,t));return a.set(e,d),d.finally(()=>a.delete(e)),{load:d}}return{name:e,supports:e=>!!l(e),settled:e=>r.has(e)||!l(e),get:e=>s(e).value,async load(e){let t=s(e);return t.load??t.value}}}})},127325(e,t,r){let a=`<mxfile host="app.diagrams.net" version="28.2.7">
  <diagram name="Page-1" id="page1">
    <mxGraphModel dx="1068" dy="879" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,l=e=>e.replace(/\s+/g," ").trim();r.d(t,{},{a:function(e){if(!e||!e.trim())return!0;let t=e.trim();return l(t)===l(a)||!!t.includes("<mxfile")&&!!t.includes("<root>")&&!(/<(?:object|UserObject)\b/i.test(t)||/<mxCell\b[^>]*\b(?:vertex|edge)\s*=\s*"1"/i.test(t))},n:a})}}]);