"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="710865c8-08f5-4529-b94d-5c5e7f2231f5",e._sentryDebugIdIdentifier="sentry-dbid-710865c8-08f5-4529-b94d-5c5e7f2231f5")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[73919],{927248(e,t,a){a.r(t),a.d(t,{default:()=>F});var r=a(926706),i=a(450249),s=a(56622),l=a(216835),n=a(990276),o=a(133494),d=a(520272),c=a(984043),u=a(609531),p=a(902919),x=a(787451),m=a(670708),f=a(413040),h=a(500955),g=a(995932),b=a(594834),v=a(777213),w=a(264149),y=a(1447),k=a(140603),j=a(258682),N=a(764387),C=a(794833);let S=[{id:"cards",code:`<section class="bg-white dark:bg-gray-900">
   <div class="py-8 px-4 mx-auto max-w-screen-xl">
      <div class="grid gap-8 lg:grid-cols-2">
         <article class="p-6 bg-white rounded-md border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700">
            <div class="flex justify-between items-center mb-5 text-gray-500">
               <span class="bg-primary-100 text-primary-800 text-xs font-medium inline-flex items-center py-0.5 rounded dark:bg-primary-200 dark:text-primary-800">
               Fun Fact
               </span>
               <span class="text-sm">14 days ago</span>
            </div>
            <h2 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white"><a href="https://www.google.com">Unicorns Are Real</a></h2>
            <p class="mb-5 font-light text-gray-500 dark:text-gray-400">According to Scottish lore, unicorns have been galloping around the highlands for centuries. They are even the country's national animal!</p>
            <div class="flex justify-end items-center">
               <a href="https://www.google.com" class="inline-flex items-center font-medium text-primary-600 dark:text-primary-500 hover:underline">
                  Discover More
                  <svg class="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                     <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                  </svg>
               </a>
            </div>
         </article>
         <article class="p-6 bg-white rounded-md border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700">
            <div class="flex justify-between items-center mb-5 text-gray-500">
               <span class="bg-primary-100 text-primary-800 text-xs font-medium inline-flex items-center py-0.5 rounded dark:bg-primary-200 dark:text-primary-800">
               Amazing Fact
               </span>
               <span class="text-sm">14 days ago</span>
            </div>
            <h2 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white"><a href="https://www.google.com">Bananas Are Berries</a></h2>
            <p class="mb-5 font-light text-gray-500 dark:text-gray-400">Did you know? Botanically speaking, bananas are classified as berries, while strawberries are not!</p>
            <div class="flex justify-end items-center">
               <a href="https://www.google.com" target="_blank" class="inline-flex items-center font-medium text-primary-600 dark:text-primary-500 hover:underline">
                  Learn More
                  <svg class="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                     <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                  </svg>
               </a>
            </div>
         </article>
      </div>
   </div>
</section>`},{id:"progressTracker",code:`Start
<div class="mt-2 flex items-center gap-2 w-full">
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-transparent text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-transparent text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-transparent text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-transparent text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="ms-1">
      <span class="shrink-0 ms-auto size-4 flex justify-center items-center rounded-full bg-teal-500 text-white opacity-0">
         <svg class="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
         </svg>
      </span>
   </div>
</div>
Step 1
<div class="mt-2 flex items-center gap-2 w-full">
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-transparent text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-transparent text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-transparent text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="ms-1">
      <span class="shrink-0 ms-auto size-4 flex justify-center items-center rounded-full bg-teal-500 text-white opacity-0">
         <svg class="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
         </svg>
      </span>
   </div>
</div>
Step 2
<div class="mt-2 flex items-center gap-2 w-full">
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-transparent text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-transparent text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="ms-1">
      <span class="shrink-0 ms-auto size-4 flex justify-center items-center rounded-full bg-teal-500 text-white opacity-0">
         <svg class="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
         </svg>
      </span>
   </div>
</div>
Step 3
<div class="mt-2 flex items-center gap-2 w-full">
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-transparent text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="ms-1">
      <span class="shrink-0 ms-auto size-4 flex justify-center items-center rounded-full bg-teal-500 text-white opacity-0">
         <svg class="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
         </svg>
      </span>
   </div>
</div>
Step 4
<div class="mt-2 flex items-center gap-2 w-full">
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="w-full h-2.5 flex flex-col justify-center overflow-hidden bg-teal-500 text-xs text-white text-center whitespace-nowrap transition duration-500" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
   <div class="ms-1">
      <span class="shrink-0 ms-auto size-4 flex justify-center items-center rounded-full bg-teal-500 text-white">
         <svg class="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
         </svg>
      </span>
   </div>
</div>
Finish`},{id:"alerts",code:`<div class="mt-2 bg-gray-800 text-sm text-white rounded-md p-4 dark:bg-white dark:text-neutral-800" role="alert" tabindex="-1" aria-labelledby="hs-solid-color-dark-label">
  <span id="hs-solid-color-dark-label" class="font-bold">Dark</span> alert! You should check in on some of those fields below.
</div>
<div class="mt-2 bg-gray-500 text-sm text-white rounded-md p-4" role="alert" tabindex="-1" aria-labelledby="hs-solid-color-secondary-label">
  <span id="hs-solid-color-secondary-label" class="font-bold">Secondary</span> alert! You should check in on some of those fields below.
</div>
<div class="mt-2 bg-blue-600 text-sm text-white rounded-md p-4 dark:bg-blue-500" role="alert" tabindex="-1" aria-labelledby="hs-solid-color-info-label">
  <span id="hs-solid-color-info-label" class="font-bold">Info</span> alert! You should check in on some of those fields below.
</div>
<div class="mt-2 bg-teal-500 text-sm text-white rounded-md p-4" role="alert" tabindex="-1" aria-labelledby="hs-solid-color-success-label">
  <span id="hs-solid-color-success-label" class="font-bold">Success</span> alert! You should check in on some of those fields below.
</div>
<div class="mt-2 bg-red-500 text-sm text-white rounded-md p-4" role="alert" tabindex="-1" aria-labelledby="hs-solid-color-danger-label">
  <span id="hs-solid-color-danger-label" class="font-bold">Danger</span> alert! You should check in on some of those fields below.
</div>
<div class="mt-2 bg-yellow-500 text-sm text-white rounded-md p-4" role="alert" tabindex="-1" aria-labelledby="hs-solid-color-warning-label">
  <span id="hs-solid-color-warning-label" class="font-bold">Warning</span> alert! You should check in on some of those fields below.
</div>
<div class="mt-2 bg-white text-sm text-gray-600 rounded-lg p-4" role="alert" tabindex="-1" aria-labelledby="hs-solid-color-light-label">
  <span id="hs-solid-color-light-label" class="font-bold">Light</span> alert! You should check in on some of those fields below.
</div>`},{id:"badgeExample",code:`<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-gray-800 text-white dark:bg-white dark:text-neutral-800">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-gray-500 text-white">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-teal-500 text-white">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-blue-600 text-white dark:bg-blue-500">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-red-500 text-white">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-yellow-500 text-white">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-white text-gray-600">Badge</span>`},{id:"timeline",code:`\x3c!-- Timeline --\x3e
<div>
  \x3c!-- Heading --\x3e
  <div class="ps-2 my-2 first:mt-0">
    <h3 class="text-xs font-medium uppercase text-gray-500 dark:text-neutral-400">
      1 Aug, 2023
    </h3>
  </div>
  \x3c!-- End Heading --\x3e

  \x3c!-- Item --\x3e
  <div class="flex gap-x-3">
    \x3c!-- Icon --\x3e
    <div class="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-neutral-700">
      <div class="relative z-10 size-7 flex justify-center items-center">
        <div class="size-2 rounded-full bg-gray-400 dark:bg-neutral-600"></div>
      </div>
    </div>
    \x3c!-- End Icon --\x3e

    \x3c!-- Right Content --\x3e
    <div class="grow pt-0.5 pb-8">
      <h3 class="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
        <svg class="shrink-0 size-4 mt-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" x2="8" y1="13" y2="13"></line>
          <line x1="16" x2="8" y1="17" y2="17"></line>
          <line x1="10" x2="8" y1="9" y2="9"></line>
        </svg>
        Created "Preline in React" task
      </h3>
      <p class="mt-1 text-sm text-gray-600 dark:text-neutral-400">
        Find more detailed insctructions here.
      </p>
      <button type="button" class="mt-1 -ms-1 p-1 inline-flex items-center gap-x-2 text-xs rounded-lg border border-transparent text-gray-500 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-neutral-400 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
        <img class="shrink-0 size-4 rounded-full" src="https://images.unsplash.com/photo-1659482633369-9fe69af50bfb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8auto=format&fit=facearea&facepad=3&w=320&h=320&q=80" alt="Avatar">
        James Collins
      </button>
    </div>
    \x3c!-- End Right Content --\x3e
  </div>
  \x3c!-- End Item --\x3e

  \x3c!-- Item --\x3e
  <div class="flex gap-x-3">
    \x3c!-- Icon --\x3e
    <div class="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-neutral-700">
      <div class="relative z-10 size-7 flex justify-center items-center">
        <div class="size-2 rounded-full bg-gray-400 dark:bg-neutral-600"></div>
      </div>
    </div>
    \x3c!-- End Icon --\x3e

    \x3c!-- Right Content --\x3e
    <div class="grow pt-0.5 pb-8">
      <h3 class="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
        Release v5.2.0 quick bug fix 🐞
      </h3>
      <button type="button" class="mt-1 -ms-1 p-1 inline-flex items-center gap-x-2 text-xs rounded-lg border border-transparent text-gray-500 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-neutral-400 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
        <span class="flex shrink-0 justify-center items-center size-4 bg-white border border-gray-200 text-[10px] font-semibold uppercase text-gray-600 rounded-full dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-400">
          A
        </span>
        Alex Gregarov
      </button>
    </div>
    \x3c!-- End Right Content --\x3e
  </div>
  \x3c!-- End Item --\x3e

  \x3c!-- Item --\x3e
  <div class="flex gap-x-3">
    \x3c!-- Icon --\x3e
    <div class="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-neutral-700">
      <div class="relative z-10 size-7 flex justify-center items-center">
        <div class="size-2 rounded-full bg-gray-400 dark:bg-neutral-600"></div>
      </div>
    </div>
    \x3c!-- End Icon --\x3e

    \x3c!-- Right Content --\x3e
    <div class="grow pt-0.5 pb-8">
      <h3 class="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
        Marked "Install Charts" completed
      </h3>
      <p class="mt-1 text-sm text-gray-600 dark:text-neutral-400">
        Finally! You can check it out here.
      </p>
      <button type="button" class="mt-1 -ms-1 p-1 inline-flex items-center gap-x-2 text-xs rounded-lg border border-transparent text-gray-500 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-neutral-400 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
        <img class="shrink-0 size-4 rounded-full" src="https://images.unsplash.com/photo-1659482633369-9fe69af50bfb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=3&w=320&h=320&q=80" alt="Avatar">
        James Collins
      </button>
    </div>
    \x3c!-- End Right Content --\x3e
  </div>
  \x3c!-- End Item --\x3e

  \x3c!-- Heading --\x3e
  <div class="ps-2 my-2 first:mt-0">
    <h3 class="text-xs font-medium uppercase text-gray-500 dark:text-neutral-400">
      31 Jul, 2023
    </h3>
  </div>
  \x3c!-- End Heading --\x3e

  \x3c!-- Item --\x3e
  <div class="flex gap-x-3">
    \x3c!-- Icon --\x3e
    <div class="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-neutral-700">
      <div class="relative z-10 size-7 flex justify-center items-center">
        <div class="size-2 rounded-full bg-gray-400 dark:bg-neutral-600"></div>
      </div>
    </div>
    \x3c!-- End Icon --\x3e

    \x3c!-- Right Content --\x3e
    <div class="grow pt-0.5 pb-8">
      <h3 class="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
        Take a break ⛳️
      </h3>
      <p class="mt-1 text-sm text-gray-600 dark:text-neutral-400">
        Just chill for now... 😉
      </p>
    </div>
    \x3c!-- End Right Content --\x3e
  </div>
  \x3c!-- End Item --\x3e
</div>
\x3c!-- End Timeline --\x3e`},{id:"chat",code:`<div class="chat-area flex-1 flex flex-col">
   <div class="messages flex-1 overflow-auto">
      <div class="message mb-4 flex">
         <div class="flex-2">
         </div>
         <div class="flex-1 px-2">
            <div class="inline-block bg-gray-300 rounded-full p-2 px-6 text-gray-700">
               <span>Did you know? A group of flamingos is called a 'flamboyance'!</span>
            </div>
            <div class="pl-4"><small class="text-gray-500">15 April</small></div>
         </div>
      </div>
      <div class="message mb-4 flex">
         <div class="flex-1 px-2">
            <div class="inline-block bg-gray-300 rounded-full p-2 px-6 text-gray-700">
               <span>Wow, that's a flamboyant fact indeed! :D</span>
            </div>
            <div class="pl-4"><small class="text-gray-500">15 April</small></div>
         </div>
      </div>
      <div class="message me mb-4 flex text-right">
         <div class="flex-1 px-2">
            <div class="inline-block bg-blue-600 rounded-full p-2 px-6 text-white">
               <span>I love learning quirky facts like these.</span>
            </div>
            <div class="pr-4"><small class="text-gray-500">15 April</small></div>
         </div>
      </div>
      <div class="message me mb-4 flex text-right">
         <div class="flex-1 px-2">
            <div class="inline-block bg-blue-600 rounded-full p-2 px-6 text-white">
               <span>Keep them coming. Thank you!</span>
            </div>
            <div class="pr-4"><small class="text-gray-500">15 April</small></div>
         </div>
      </div>
   </div>
</div>
`}];var T=a(12642),M=a(99560),I=a(124148),z=a(325009),L=a(859202),R=a(834581),D=a(836508),A=a(52764);let E=(0,g.n_)(C.V,N.V);function H(e){let{open:t,onOpenChange:a,onGenerate:i,jsEnabled:s}=e,{t:l}=(0,v.DU)(E),{generateHtml:n,isReady:o}=function(){let{generate:e,isReady:t}=(0,R.$l)(),{t:a}=(0,v.DU)(N.V);return{generateHtml:(0,j.useCallback)(async(t,r)=>{let i=`You are an HTML widget generator for a Confluence macro. You return a self-contained widget as a JSON object.

Return ONLY a JSON object — no markdown, no code fences, no explanation — matching this EXACT structure:
{
  "html": "<the widget markup as an HTML string>",
  "css": "<extra CSS, or an empty string>"${r?',\n  "javascript": "<JavaScript, or an empty string>"':""}
}

STYLING:
- PREFER Tailwind CSS utility classes directly on the HTML (e.g. flex, grid, p-4, bg-blue-500, text-white, rounded-lg, shadow-lg).
- Use the "css" field ONLY for what Tailwind cannot express (e.g. @keyframes, complex selectors, pseudo-elements). Leave "css" as "" when Tailwind is enough.
- Do NOT use @import or external url() references in CSS.
- Do NOT use viewport-height/width units or full-screen sizing (100vh, 100vw, h-screen, min-h-screen, w-screen, 100dvh). The widget renders inline in a page with NO fixed viewport, so these make it grow unbounded. Give containers explicit heights instead (e.g. h-64, min-h-[400px], py-16, aspect-video).

HTML:
- Clean, well-formatted, semantic, responsive, modern markup.
- Do NOT include <form>, <input>, <textarea>, <select>, or <button> elements.
- Do NOT put <script> tags in the HTML${r?' — put any JavaScript in the "javascript" field instead.':"."}

JAVASCRIPT:
${r?`- You MAY add interactivity via the "javascript" field. Unless the user asks otherwise, keep it minimal and only add JS when it genuinely improves the widget; use "" when none is needed.
- It runs in an isolated, null-origin sandbox iframe: no access to the parent page, cookies, storage, or the network, and no external libraries or CDNs. Only the widget's own DOM is available.`:'- JavaScript is disabled for this site. Do NOT return a "javascript" field or any script — produce a static widget only.'}`,s=t.trim().substring(0,2048),l=await e({feature:"macro_html",messages:[{role:"system",content:i},{role:"user",content:s}]});try{let e=l.trim(),t="",a="",i="",s=e.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").trim(),n=null;try{n=JSON.parse(s)}catch{n=null}if(n&&"object"==typeof n&&"string"==typeof n.html)t=n.html,a="string"==typeof n.css?n.css:"",i="string"==typeof n.javascript?n.javascript:"";else{let a=e.match(/```(?:html)?\n?([\s\S]*?)```/);t=a?a[1].trim():e}return{html:A.default.sanitize(t,D.P1),css:a?(0,D.Df)(a):"",javascript:r?i:""}}catch(e){throw Error(a("code.html.ai.error.parse"))}},[e,a]),isReady:t}}(),[d,c]=(0,j.useState)(!1),[u,p]=(0,j.useState)(null),x=(0,L.mN)({defaultValues:{prompt:""}}),m=x.watch("prompt");return(0,r.jsx)(M.lG,{open:t,onOpenChange:a,children:(0,r.jsxs)(M.Cf,{className:"sm:max-w-[500px]",children:[(0,r.jsxs)(M.c7,{children:[(0,r.jsx)(M.L3,{className:"flex items-center gap-2",children:(0,r.jsx)("span",{children:l("code.html.ai.title")})}),(0,r.jsx)(M.rr,{children:s?l("code.html.ai.descriptionWithJs"):l("code.html.ai.description")})]}),(0,r.jsxs)("form",{onSubmit:x.handleSubmit(async e=>{if(!e.prompt.trim())return void p(l("code.html.ai.error.emptyPrompt"));c(!0),p(null);try{let t=await n(e.prompt,s);i(t),x.reset(),a(!1)}catch(e){p(e instanceof Error?e.message:l("code.html.ai.error.failed"))}finally{c(!1)}}),children:[(0,r.jsxs)("div",{className:"grid gap-4 py-4",children:[(0,r.jsxs)("div",{className:"grid gap-2",children:[(0,r.jsx)(I.J,{htmlFor:"prompt",children:l("code.html.ai.prompt.label")}),(0,r.jsx)(z.X,{...x.register("prompt"),id:"prompt",placeholder:l("code.html.ai.prompt.placeholder"),className:"resize-none min-h-24",disabled:d,rows:4})]}),u&&(0,r.jsx)("p",{className:"text-sm text-destructive",children:u}),d&&(0,r.jsx)(T.Cj,{label:l("code.html.ai.generating")})]}),(0,r.jsxs)(M.Es,{children:[(0,r.jsx)(f.$,{type:"button",variant:"outline",onClick:()=>{x.reset(),p(null),a(!1)},disabled:d,children:l("common.action.cancel")}),(0,r.jsxs)(f.$,{type:"submit",disabled:d||!m.trim(),children:[(0,r.jsx)("span",{className:"mr-2",children:"✨"}),l("common.action.generate")]})]})]})]})})}let P=(0,j.lazy)(()=>Promise.all([a.e(29172),a.e(45217),a.e(27627),a.e(33355),a.e(24777),a.e(54899)]).then(a.bind(a,633155))),O=i._J.parse({}),_={enabled:!1,width:1,color:"#00000022"},B=(0,g.n_)(C.V,N.V),J=[{key:"html",label:(0,b.Q)("HTML")},{key:"css",label:(0,b.Q)("CSS")},{key:"javascript",label:(0,b.Q)("JS")},{key:"style",label:null}];function F(e){let{onValueChange:t,data:a}=e,{t:i}=(0,v.DU)(B),{aiEnabled:g}=(0,s.H)(),{appSettings:N}=(0,l.I)(),{schemes:C,allowCustom:T}=(0,n.P)(),M=N?.features?.htmlMacroJavascriptEnabled===!0,[I,z]=(0,j.useState)(!1),[L,R]=(0,j.useState)("html"),D="javascript"!==L||M?L:"html",A=(0,j.useMemo)(()=>{let e=a??{};return{...O,...e}},[a]),[E,F]=(0,j.useState)(()=>A?.html??""),[G,Y]=(0,j.useState)(()=>A?.css??""),[U,W]=(0,j.useState)(()=>A?.javascript??""),[$,V]=(0,j.useState)(()=>A?.cornerRadius??0),[X,Q]=(0,j.useState)(()=>A?.padding??0),[q,Z]=(0,j.useState)(()=>A?.shadow??"none"),[K,ee]=(0,j.useState)(()=>A?.border??_);(0,j.useEffect)(()=>F(A?.html??""),[A?.html]),(0,j.useEffect)(()=>Y(A?.css??""),[A?.css]),(0,j.useEffect)(()=>W(A?.javascript??""),[A?.javascript]),(0,j.useEffect)(()=>V(A?.cornerRadius??0),[A?.cornerRadius]),(0,j.useEffect)(()=>Q(A?.padding??0),[A?.padding]),(0,j.useEffect)(()=>Z(A?.shadow??"none"),[A?.shadow]),(0,j.useEffect)(()=>{ee(A?.border??_)},[A?.border?.enabled,A?.border?.width,A?.border?.color]);let et=e=>{t({html:e.html??E,css:e.css??G,javascript:e.javascript??U,cornerRadius:e.cornerRadius??$,padding:e.padding??X,shadow:e.shadow??q,border:e.border??K})},ea={html:{value:E,language:"html",placeholder:i("code.html.config.placeholder.html"),onChange:e=>{F(e),et({html:e})}},css:{value:G,language:"css",placeholder:i("code.html.config.placeholder.css"),onChange:e=>{Y(e),et({css:e})}},javascript:{value:U,language:"javascript",placeholder:i("code.html.config.placeholder.javascript"),onChange:e=>{W(e),et({javascript:e})}}},er=e=>{ee(e),et({border:e})};return(0,r.jsxs)(o.tH,{children:[(0,r.jsx)("div",{style:{height:"100%",overflow:"auto"},children:"style"===D?(0,r.jsx)("div",{className:"p-4 pb-16 min-w-0",children:(0,r.jsxs)(d.Z,{title:i("code.html.style.frame"),children:[(0,r.jsx)(c.Ty,{label:i("code.html.style.cornerRadius"),value:$,min:0,max:24,onChange:e=>{V(e),et({cornerRadius:e})}}),(0,r.jsx)(c.Ty,{label:i("code.html.style.padding"),value:X,min:0,max:48,onChange:e=>{Q(e),et({padding:e})}}),(0,r.jsx)(d.s,{label:i("code.html.style.shadow"),children:(0,r.jsx)(c.Iz,{value:q,onChange:e=>{Z(e),et({shadow:e})},options:[{value:"none",label:i("code.html.style.shadowNone")},{value:"sm",label:"S"},{value:"md",label:"M"},{value:"lg",label:"L"}]})}),(0,r.jsx)(c.P8,{label:i("code.html.style.border"),checked:!!K?.enabled,onCheckedChange:e=>er({...K??_,enabled:e})}),K?.enabled&&(0,r.jsxs)("div",{className:"flex items-center gap-3 min-w-0 pl-1",children:[(0,r.jsx)(c.Ty,{className:"flex-1",label:i("code.html.style.borderWidth"),value:K.width,min:0,max:6,onChange:e=>er({...K,width:e})}),(0,r.jsx)(u.$,{value:K.color,category:"border",schemes:C,allowCustom:T,onChange:e=>er({...K,color:e??"#00000022"})})]})]})}):(0,r.jsxs)(r.Fragment,{children:["javascript"===D&&(0,r.jsx)("div",{className:"p-2 pb-0",children:(0,r.jsx)(p.Y,{tone:"information",children:i("code.html.config.jsAnonymousNote")})}),(0,r.jsx)(P,{className:"bg-ds-surface",value:ea[D].value,language:ea[D].language,placeholder:ea[D].placeholder,onChange:e=>ea[D].onChange(e.target.value),padding:15,style:{minHeight:"100%",fontFamily:"ui-monospace,SFMono-Regular,SF Mono,Consolas,Liberation Mono,Menlo,monospace"}},D)]})}),(0,r.jsx)("div",{style:{position:"absolute",bottom:"4px",left:"10px",zIndex:10,display:"flex",alignItems:"center"},children:(0,r.jsx)("div",{className:"inline-flex items-center rounded-md border border-border bg-background overflow-hidden shadow-sm",children:J.map(({key:e,label:t})=>{let a=D===e,s="javascript"===e&&!M;return(0,r.jsxs)("button",{type:"button",disabled:s,title:s?i("code.html.config.jsDisabledHint"):void 0,"aria-pressed":a,onClick:()=>R(e),className:(0,x.cn)("flex items-center gap-1 px-2.5 py-1 text-xs font-medium transition-colors",a?"bg-primary text-primary-foreground":"text-muted-foreground hover:bg-muted",s&&"opacity-40 cursor-not-allowed hover:bg-transparent"),children:[s&&(0,r.jsx)(m.I,{icon:y.DW,size:"xs"}),t??i("code.html.config.panel.style")]},e)})})}),(0,r.jsxs)("div",{style:{position:"absolute",bottom:"4px",right:"10px",zIndex:10,display:"flex",alignItems:"center",gap:"8px"},children:["html"===D&&g&&(0,r.jsxs)(f.$,{type:"button",size:"sm",variant:"outline",className:"flex gap-2",onClick:()=>z(!0),children:[(0,r.jsx)(m.I,{icon:k.p7,size:"sm"}),(0,r.jsx)("div",{children:i("common.action.generate")})]}),"html"===D&&(0,r.jsxs)(h.rI,{children:[(0,r.jsx)(h.ty,{asChild:!0,children:(0,r.jsxs)(f.$,{type:"button",size:"sm",variant:"outline",className:"flex gap-2",children:[(0,r.jsx)("div",{children:i("code.html.config.templates")}),(0,r.jsx)(m.I,{icon:w.Jt,size:"xs"})]})}),(0,r.jsx)(h.SQ,{side:"bottom",align:"end",children:(0,r.jsx)(h.I,{title:(0,b.Q)("Tailwind"),children:S.map(e=>(0,r.jsx)(h._2,{onClick:()=>{F(e.code),et({html:e.code})},children:i(`code.html.config.template.${e.id}`)},e.id))})})]})]}),(0,r.jsx)(H,{open:I,onOpenChange:z,jsEnabled:M,onGenerate:e=>{F(e.html),Y(e.css);let t={html:e.html,css:e.css};M&&(W(e.javascript),t.javascript=e.javascript),et(t)}})]})}},764387(e,t,a){a.d(t,{V:()=>s});var r=a(995932),i=JSON.parse('{"viewer":{"tab":{"content":"Content","style":"Style"},"view":{"copy":"Copy to clipboard","copied":"Copied!"},"config":{"language":{"label":"Language:","auto":"Auto Detect"},"theme":{"label":"Theme:","auto":"Auto (Light/Dark)"},"lineWrapping":"Line Wrapping","lineNumbers":"Line Numbers"},"style":{"frame":"Frame","cornerRadius":"Corner radius","shadow":"Shadow","shadowNone":"None","border":"Border","borderWidth":"Width"},"ai":{"title":"Generate Code with AI","description":"Describe the code you want to generate. AI will create a code snippet for you.","prompt":{"label":"Description","placeholder":"e.g. Create a React component that displays a counter with increment and decrement buttons"},"language":{"label":"Language (optional)","auto":"Auto-detect"},"generating":"Generating your code...","error":{"emptyPrompt":"Please enter a prompt","failed":"Failed to generate code. Please try again."}}},"diff":{"view":{"loading":"Loading diff"},"config":{"before":"Before","after":"After"}},"html":{"view":{"jsOffNote":"This HTML macro has JavaScript that is not running. Turn on JavaScript in HTML macro in the Capable admin settings (Features) to run it. Only site admins see this note.","loading":"Loading HTML","frameTitle":"HTML macro"},"empty":{"title":"Empty HTML Macro","description":"Let\'s get started by adding some HTML content!"},"config":{"panel":{"style":"Style"},"placeholder":{"html":"Please write your HTML code here","css":"Add custom CSS (applied to your HTML)","javascript":"Add JavaScript (runs in an isolated sandbox)"},"jsDisabledHint":"Enable “JavaScript in HTML macro” in Global settings → Features to use JavaScript.","jsAnonymousNote":"Logged-out readers see the HTML and CSS only - this script does not run.","templates":"Templates","template":{"cards":"Cards","progressTracker":"Progress tracker","alerts":"Alerts","badgeExample":"Badge","timeline":"Timeline","chat":"Chat"}},"style":{"frame":"Frame","cornerRadius":"Corner radius","padding":"Padding","shadow":"Shadow","shadowNone":"None","border":"Border","borderWidth":"Width"},"ai":{"title":"Generate HTML with AI","description":"Describe the widget or component you want to create. AI will generate HTML styled with Tailwind CSS (plus custom CSS if needed).","descriptionWithJs":"Describe the widget or component you want to create. AI will generate HTML styled with Tailwind CSS, plus any CSS or JavaScript it needs.","prompt":{"label":"Description","placeholder":"e.g. Create a card component with a title, description, and button using Tailwind CSS"},"generating":"Generating your HTML...","error":{"emptyPrompt":"Please enter a prompt","failed":"Failed to generate HTML. Please try again.","parse":"Failed to parse HTML. Please try again."}}}}');let s=(0,r.Hx)("formattingUi",{code:i},{de:()=>a.e(10426).then(a.bind(a,717454)).then(e=>e.FORMATTING_UI_DE),nl:()=>a.e(97483).then(a.bind(a,88022)).then(e=>e.FORMATTING_UI_NL),es:()=>a.e(77101).then(a.bind(a,445474)).then(e=>e.FORMATTING_UI_ES),fr:()=>a.e(49577).then(a.bind(a,72587)).then(e=>e.FORMATTING_UI_FR)})},794833(e,t,a){a.d(t,{V:()=>s});var r=a(995932),i=JSON.parse('{"action":{"cancel":"Cancel","save":"Save","generate":"Generate","retry":"Retry","apply":"Apply","close":"Close","remove":"Remove","add":"Add","delete":"Delete"},"label":{"dragToReorder":"Drag to reorder"},"state":{"saving":"Saving…","loading":"Loading…"}}');let s=(0,r.Hx)("formattingUi",{common:i},{de:()=>a.e(10426).then(a.bind(a,717454)).then(e=>e.FORMATTING_UI_DE),nl:()=>a.e(97483).then(a.bind(a,88022)).then(e=>e.FORMATTING_UI_NL),es:()=>a.e(77101).then(a.bind(a,445474)).then(e=>e.FORMATTING_UI_ES),fr:()=>a.e(49577).then(a.bind(a,72587)).then(e=>e.FORMATTING_UI_FR)})},12642(e,t,a){var r=a(926706),i=a(670708),s=a(777213),l=a(140603),n=a(258682),o=a(426026);function d(){let{t:e}=(0,s.DU)(o.M);return(0,n.useMemo)(()=>[e("ai.thinking.analyzing"),e("ai.thinking.approach"),e("ai.thinking.crafting"),e("ai.thinking.checking"),e("ai.thinking.almost")],[e])}let c=`
@keyframes aiBorderShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
@keyframes aiGradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
@keyframes aiFloat { 0%, 100% { transform: translateY(0px) scale(1); opacity: 0.3; } 50% { transform: translateY(-12px) scale(1.3); opacity: 0.7; } }
@keyframes aiProgressIndeterminate { 0% { width: 0%; margin-left: 0%; } 50% { width: 60%; margin-left: 20%; } 100% { width: 0%; margin-left: 100%; } }
`;function u(){return(0,r.jsx)("style",{children:c})}function p(e,t=!0,a=3e3){let[r,i]=(0,n.useState)(0);return(0,n.useEffect)(()=>{if(!t||e.length<=1)return;let r=setInterval(()=>i(t=>(t+1)%e.length),a);return()=>clearInterval(r)},[t,e.length,a]),e[r%e.length]??""}function x({children:e,active:t=!0,className:a="",radius:i="xl"}){return(0,r.jsxs)("div",{className:`${"xl"===i?"rounded-xl":"rounded-lg"} p-[1.5px] ${a}`,style:t?{background:"linear-gradient(-45deg, rgba(168,85,247,0.7), rgba(59,130,246,0.7), rgba(16,185,129,0.7), rgba(168,85,247,0.7))",backgroundSize:"300% 300%",animation:"aiBorderShift 6s ease infinite"}:{background:"var(--ds-border, rgba(120,120,120,0.3))"},children:[(0,r.jsx)("div",{className:`${"xl"===i?"rounded-[10px]":"rounded-[7px]"} bg-ds-surface`,children:e}),(0,r.jsx)(u,{})]})}function m({className:e=""}){return(0,r.jsxs)("div",{className:`h-1.5 w-full overflow-hidden rounded-full bg-muted ${e}`,children:[(0,r.jsx)("div",{className:"h-full rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-emerald-500",style:{animation:"aiProgressIndeterminate 2s ease-in-out infinite",backgroundSize:"200% 100%"}}),(0,r.jsx)(u,{})]})}a.d(t,{},{Cj:function({label:e,messages:t,className:a=""}){let s=d(),n=p(t??s,!e),o=e||n;return(0,r.jsx)(x,{radius:"lg",className:`w-full ${a}`,children:(0,r.jsxs)("div",{className:"flex items-center gap-3 px-3 py-2.5",style:{background:"linear-gradient(-45deg, rgba(168,85,247,0.08), rgba(59,130,246,0.08), rgba(16,185,129,0.08), rgba(168,85,247,0.08))",backgroundSize:"400% 400%",animation:"aiGradientShift 6s ease infinite"},children:[(0,r.jsxs)("div",{className:"relative shrink-0",children:[(0,r.jsx)("div",{className:"absolute inset-0 rounded-full bg-purple-500/20 animate-ping",style:{animationDuration:"2s"}}),(0,r.jsx)("div",{className:"relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30",children:(0,r.jsx)(i.I,{icon:l.p7,size:"xs",className:"text-purple-600 dark:text-purple-400"})})]}),(0,r.jsxs)("div",{className:"flex min-w-0 flex-1 flex-col gap-1.5",children:[(0,r.jsx)("p",{className:"truncate text-xs font-medium text-foreground/80",children:o},o),(0,r.jsx)(m,{})]})]})})},JQ:x,Nu:m,OB:d,bS:function({className:e="",size:t="sm"}){return(0,r.jsx)("span",{className:`inline-flex items-center justify-center ${e}`,children:(0,r.jsxs)("span",{className:"relative inline-flex",children:[(0,r.jsx)("span",{className:"absolute inset-0 rounded-full bg-purple-500/25 animate-ping",style:{animationDuration:"1.6s"}}),(0,r.jsx)(i.I,{icon:l.p7,size:t,className:"relative animate-pulse bg-gradient-to-br from-purple-500 to-blue-500 bg-clip-text text-purple-600 dark:text-purple-400"})]})})},r8:p})},520272(e,t,a){var r=a(926706),i=a(823759),s=a(258682),l=a(787451),n=a(670708);a.d(t,{},{Z:function({title:e,icon:t,description:a,children:o,defaultOpen:d=!0,collapsible:c=!0,className:u,headerAction:p}){let[x,m]=s.useState(d),f=!c||x;return(0,r.jsxs)("section",{className:(0,l.cn)("rounded-default border border-border bg-background min-w-0",u),children:[(0,r.jsxs)("div",{className:"flex items-center gap-2 px-3 py-2",children:[(0,r.jsxs)("button",{type:"button",onClick:()=>c&&m(e=>!e),className:(0,l.cn)("flex items-center gap-2 min-w-0 flex-1 text-left",c?"cursor-pointer":"cursor-default"),"aria-expanded":f,children:[c&&(0,r.jsx)(n.I,{icon:i.Xk,size:"xs",className:(0,l.cn)("text-muted-foreground transition-transform flex-shrink-0",f&&"rotate-90")}),t&&(0,r.jsx)(n.I,{icon:t,size:"sm",className:"text-muted-foreground flex-shrink-0"}),(0,r.jsx)("span",{className:"text-sm font-semibold truncate",children:e})]}),p]}),f&&(0,r.jsxs)("div",{className:"px-3 pb-3 pt-0.5 flex flex-col gap-3.5 min-w-0",children:[a&&(0,r.jsx)("p",{className:"text-xs text-muted-foreground leading-snug -mt-1",children:a}),o]})]})},s:function({label:e,children:t,hint:a,className:i}){return(0,r.jsxs)("div",{className:(0,l.cn)("flex flex-col gap-1.5 min-w-0",i),children:[(0,r.jsx)("span",{className:"text-sm select-none",children:e}),t,a&&(0,r.jsx)("span",{className:"text-xs text-muted-foreground leading-snug",children:a})]})}})},325009(e,t,a){var r=a(926706),i=a(258682),s=a(787451),l=a(52718),n=a(576315);let o=i.forwardRef(({className:e,wrapperClassName:t,disabled:a,...o},d)=>{let c=(0,i.useRef)(null),u=(0,i.useCallback)(e=>{c.current=e,"function"==typeof d?d(e):d&&(d.current=e)},[d]);return(0,r.jsxs)("div",{className:(0,s.cn)("relative w-full",t),children:[(0,r.jsx)(l.T,{ref:u,disabled:a,className:(0,s.cn)("pr-10",e),...o}),(0,r.jsx)(n.Y,{targetRef:c,disabled:a||o.readOnly,className:"absolute bottom-1.5 right-1.5"})]})});o.displayName="AiPromptTextarea",a.d(t,{},{X:o})},902919(e,t,a){var r=a(926706),i=a(777213),s=a(362354),l=a(493951),n=a(218528),o=a(793875),d=a(44223),c=a(258682),u=a(792669),p=a(787451),x=a(670708);let m={information:{className:"border-ds-border-information bg-blue-500/10 text-ds-text-information dark:bg-blue-400/15",hoverClassName:"hover:bg-blue-500/20 dark:hover:bg-blue-400/25",icon:n.faCircleInfo},success:{className:"border-ds-border-success bg-green-500/10 text-ds-text-success dark:bg-green-400/15",hoverClassName:"hover:bg-green-500/20 dark:hover:bg-green-400/25",icon:s.faCircleCheck},warning:{className:"border-ds-border-warning bg-amber-500/15 text-ds-text-warning dark:bg-amber-400/20",hoverClassName:"hover:bg-amber-500/25 dark:hover:bg-amber-400/30",icon:o.faTriangleExclamation},danger:{className:"border-ds-border-danger bg-red-500/10 text-ds-text-danger dark:bg-red-400/15",hoverClassName:"hover:bg-red-500/20 dark:hover:bg-red-400/25",icon:l.faCircleExclamation}};a.d(t,{},{Y:function({children:e,className:t,icon:a,onClick:s,onDismiss:l,tone:n="information"}){let o=m[n],{t:f}=(0,i.DU)(u.u),h=(0,c.useId)();return(0,r.jsxs)("div",{className:(0,p.cn)("relative flex w-full min-w-0 items-center justify-center gap-2 rounded-default border px-3 py-1.5","text-sm leading-5",o.className,s&&o.hoverClassName,l&&"pr-8",t),children:[(0,r.jsx)(x.I,{icon:a??o.icon,size:"sm",color:"inherit",className:"shrink-0"}),(0,r.jsx)("span",{id:h,className:"min-w-0 truncate",children:e}),s&&(0,r.jsx)("button",{type:"button","aria-labelledby":h,onClick:s,className:(0,p.cn)("absolute inset-0 cursor-pointer rounded-default","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-border-focused")}),l&&(0,r.jsx)("button",{type:"button","aria-label":f("common.action.dismiss"),className:"absolute inset-y-0 right-2 z-10 flex items-center",onClick:e=>{e.preventDefault(),e.stopPropagation(),l()},children:(0,r.jsx)(x.I,{icon:d.faXmark,size:"sm",color:"inherit"})})]})}})},124148(e,t,a){var r=a(926706),i=a(500023),s=a(797226),l=a(258682),n=a(787451);let o=(0,s.F)("select-none text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"),d=l.forwardRef(({className:e,...t},a)=>(0,r.jsx)(i.b,{ref:a,className:(0,n.cn)(o(),e),...t}));d.displayName=i.b.displayName,a.d(t,{},{J:d})},52718(e,t,a){var r=a(926706),i=a(258682),s=a(787451);let l=i.forwardRef(({className:e,...t},a)=>(0,r.jsx)("textarea",{className:(0,s.cn)("flex min-h-[60px] w-full bg-ds-background-input active:shadow shadow-ds-shadow-raised rounded-ds-medium border border-ds-border px-ds-150 py-ds-100 text-sm text-left transition-colors enabled:hover:bg-ds-background-input-hovered enabled:hover:border-ds-border-bold placeholder:text-ds-text-subtlest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ds-border-focused disabled:cursor-not-allowed disabled:opacity-50",e),ref:a,...t}));l.displayName="Textarea",a.d(t,{},{T:l})},594834(e,t,a){a.d(t,{},{Q:function(e){return e}})},500023(e,t,a){var r=a(258682),i=a(717556),s=a(926706),l=Object.defineProperty,n=r.forwardRef(l(function(e,t){return(0,s.jsx)(i.sG.label,{...e,ref:t,onMouseDown:t=>{t.target.closest("button, input, select, textarea")||(e.onMouseDown?.(t),!t.defaultPrevented&&t.detail>1&&t.preventDefault())}})},"name",{value:"Label",configurable:!0}));a.d(t,{},{b:n})},474488(e,t,a){t.sS=t.Xm=t.RS=t.WU=void 0;var r=a(700451);Object.defineProperty(t,"WU",{enumerable:!0,get:function(){return r.realtime}});var i=a(157276);Object.defineProperty(t,"RS",{enumerable:!0,get:function(){return i.Jira}}),Object.defineProperty(t,"Xm",{enumerable:!0,get:function(){return i.Confluence}}),Object.defineProperty(t,"sS",{enumerable:!0,get:function(){return i.Bitbucket}})},157276(e,t){var a,r,i,s,l,n;Object.defineProperty(t,"__esModule",{value:!0}),t.Bitbucket=t.Confluence=t.Jira=void 0,(s=a||(t.Jira=a={})).Board="board",s.Issue="issue",s.Project="project",(l=r||(t.Confluence=r={})).Content="content",l.Space="space",(n=i||(t.Bitbucket=i={})).Repository="repository",n.PullRequest="pullRequest"},700451(e,t,a){Object.defineProperty(t,"__esModule",{value:!0}),t.realtime=void 0;let r=(0,a(205531).getCallBridge)();t.realtime={publish:(e,t,a)=>r("publishRealtimeChannel",{channelName:e,eventPayload:t,options:a}),subscribe:(e,t,a)=>r("subscribeRealtimeChannel",{channelName:e,onEvent:t,options:a}),publishGlobal:(e,t,a)=>r("publishRealtimeChannel",{channelName:e,eventPayload:t,options:a,isGlobal:!0}),subscribeGlobal:(e,t,a)=>r("subscribeRealtimeChannel",{channelName:e,onEvent:t,options:a,isGlobal:!0})}},264149(e,t){t.mw={prefix:"fas",iconName:"chevron-down",icon:[448,512,[],"f078","M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"]},t.Jt=t.mw},362354(e,t){Object.defineProperty(t,"__esModule",{value:!0});var a="circle-check",r=[61533,"check-circle"],i="f058",s="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z";t.definition={prefix:"fas",iconName:a,icon:[512,512,r,i,s]},t.faCircleCheck=t.definition,t.prefix="fas",t.iconName=a,t.width=512,t.height=512,t.ligatures=r,t.unicode=i,t.svgPathData=s,t.aliases=r},493951(e,t){Object.defineProperty(t,"__esModule",{value:!0});var a="circle-exclamation",r=["exclamation-circle"],i="f06a",s="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zm0-192a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.6 11.4 22.3 23.9 22.3 12.6 0 23-9.7 23.9-22.3l7.4-104c1.3-18.2-13.1-33.7-31.4-33.7z";t.definition={prefix:"fas",iconName:a,icon:[512,512,r,i,s]},t.faCircleExclamation=t.definition,t.prefix="fas",t.iconName=a,t.width=512,t.height=512,t.ligatures=r,t.unicode=i,t.svgPathData=s,t.aliases=r},218528(e,t){Object.defineProperty(t,"__esModule",{value:!0});var a="circle-info",r=["info-circle"],i="f05a",s="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";t.definition={prefix:"fas",iconName:a,icon:[512,512,r,i,s]},t.faCircleInfo=t.definition,t.prefix="fas",t.iconName=a,t.width=512,t.height=512,t.ligatures=r,t.unicode=i,t.svgPathData=s,t.aliases=r},1447(e,t){t.mw={prefix:"fas",iconName:"lock",icon:[384,512,[128274],"f023","M128 96l0 64 128 0 0-64c0-35.3-28.7-64-64-64s-64 28.7-64 64zM64 160l0-64C64 25.3 121.3-32 192-32S320 25.3 320 96l0 64c35.3 0 64 28.7 64 64l0 224c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 224c0-35.3 28.7-64 64-64z"]},t.DW=t.mw},121300(e,t){t.mw={prefix:"fas",iconName:"microphone",icon:[384,512,[],"f130","M192 0C139 0 96 43 96 96l0 128c0 53 43 96 96 96s96-43 96-96l0-128c0-53-43-96-96-96zM48 184c0-13.3-10.7-24-24-24S0 170.7 0 184l0 40c0 97.9 73.3 178.7 168 190.5l0 49.5-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-49.5c94.7-11.8 168-92.6 168-190.5l0-40c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 40c0 79.5-64.5 144-144 144S48 303.5 48 224l0-40z"]},t.A5=t.mw},140603(e,t){t.mw={prefix:"fas",iconName:"sparkles",icon:[576,512,[10024],"f890","M391.5 53.2c-4.5 1.7-7.5 6-7.5 10.8s3 9.1 7.5 10.8L448 96 469.2 152.5c1.7 4.5 6 7.5 10.8 7.5s9.1-3 10.8-7.5L512 96 568.5 74.8c4.5-1.7 7.5-6 7.5-10.8s-3-9.1-7.5-10.8L512 32 490.8-24.5c-1.7-4.5-6-7.5-10.8-7.5s-9.1 3-10.8 7.5L448 32 391.5 53.2zm-185 20.1c-2.6-5.7-8.3-9.3-14.5-9.3s-11.9 3.6-14.5 9.3l-53.1 115-115 53.1C3.6 244.1 0 249.8 0 256s3.6 11.9 9.3 14.5l115 53.1 53.1 115c2.6 5.7 8.3 9.3 14.5 9.3s11.9-3.6 14.5-9.3l53.1-115 115-53.1c5.7-2.6 9.3-8.3 9.3-14.5s-3.6-11.9-9.3-14.5l-115-53.1-53.1-115zM416 416l-56.5 21.2c-4.5 1.7-7.5 6-7.5 10.8s3 9.1 7.5 10.8L416 480 437.2 536.5c1.7 4.5 6 7.5 10.8 7.5s9.1-3 10.8-7.5L480 480 536.5 458.8c4.5-1.7 7.5-6 7.5-10.8s-3-9.1-7.5-10.8L480 416 458.8 359.5c-1.7-4.5-6-7.5-10.8-7.5s-9.1 3-10.8 7.5L416 416z"]},t.p7=t.mw},44223(e,t){Object.defineProperty(t,"__esModule",{value:!0});var a="xmark",r=[128473,10005,10006,10060,215,"close","multiply","remove","times"],i="f00d",s="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z";t.definition={prefix:"fas",iconName:a,icon:[384,512,r,i,s]},t.faXmark=t.definition,t.prefix="fas",t.iconName=a,t.width=384,t.height=512,t.ligatures=r,t.unicode=i,t.svgPathData=s,t.aliases=r}}]);