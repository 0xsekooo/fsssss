"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="85ff873d-2076-4c91-9df9-5409f093bebe",e._sentryDebugIdIdentifier="sentry-dbid-85ff873d-2076-4c91-9df9-5409f093bebe")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[73119],{27248(e,t,a){a.r(t),a.d(t,{default:()=>P});var s=a(26706),r=a(50249),i=a(56622),l=a(16835),n=a(90276),o=a(33494),d=a(20272),c=a(6424),u=a(9531),x=a(2919),p=a(87451),f=a(70708),m=a(13040),h=a(955),g=a(64149),v=a(1447),b=a(40603),w=a(58682);let y=[{name:"Cards",code:`<section class="bg-white dark:bg-gray-900">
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
</section>`},{name:"Progress tracker",code:`Start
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
Finish`},{name:"Alerts",code:`<div class="mt-2 bg-gray-800 text-sm text-white rounded-md p-4 dark:bg-white dark:text-neutral-800" role="alert" tabindex="-1" aria-labelledby="hs-solid-color-dark-label">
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
</div>`},{name:"Badge",code:`<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-gray-800 text-white dark:bg-white dark:text-neutral-800">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-gray-500 text-white">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-teal-500 text-white">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-blue-600 text-white dark:bg-blue-500">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-red-500 text-white">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-yellow-500 text-white">Badge</span>
<span class="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-white text-gray-600">Badge</span>`},{name:"Timeline",code:`\x3c!-- Timeline --\x3e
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
\x3c!-- End Timeline --\x3e`},{name:"Chat",code:`<div class="chat-area flex-1 flex flex-col">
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
`}];var k=a(12642),j=a(99560),N=a(24148),C=a(25009),S=a(84642),z=a(75859),M=a(36508),I=a(78909);function T(e){let{open:t,onOpenChange:a,onGenerate:r,jsEnabled:i}=e,{generateHtml:l,isReady:n}=function(){let{generate:e,isReady:t}=(0,z.$l)();return{generateHtml:(0,w.useCallback)(async(t,a)=>{let s=`You are an HTML widget generator for a Confluence macro. You return a self-contained widget as a JSON object.

Return ONLY a JSON object — no markdown, no code fences, no explanation — matching this EXACT structure:
{
  "html": "<the widget markup as an HTML string>",
  "css": "<extra CSS, or an empty string>"${a?',\n  "javascript": "<JavaScript, or an empty string>"':""}
}

STYLING:
- PREFER Tailwind CSS utility classes directly on the HTML (e.g. flex, grid, p-4, bg-blue-500, text-white, rounded-lg, shadow-lg).
- Use the "css" field ONLY for what Tailwind cannot express (e.g. @keyframes, complex selectors, pseudo-elements). Leave "css" as "" when Tailwind is enough.
- Do NOT use @import or external url() references in CSS.
- Do NOT use viewport-height/width units or full-screen sizing (100vh, 100vw, h-screen, min-h-screen, w-screen, 100dvh). The widget renders inline in a page with NO fixed viewport, so these make it grow unbounded. Give containers explicit heights instead (e.g. h-64, min-h-[400px], py-16, aspect-video).

HTML:
- Clean, well-formatted, semantic, responsive, modern markup.
- Do NOT include <form>, <input>, <textarea>, <select>, or <button> elements.
- Do NOT put <script> tags in the HTML${a?' — put any JavaScript in the "javascript" field instead.':"."}

JAVASCRIPT:
${a?`- You MAY add interactivity via the "javascript" field. Unless the user asks otherwise, keep it minimal and only add JS when it genuinely improves the widget; use "" when none is needed.
- It runs in an isolated, null-origin sandbox iframe: no access to the parent page, cookies, storage, or the network, and no external libraries or CDNs. Only the widget's own DOM is available.`:'- JavaScript is disabled for this site. Do NOT return a "javascript" field or any script — produce a static widget only.'}`,r=t.trim().substring(0,2048),i=await e({feature:"macro_html",messages:[{role:"system",content:s},{role:"user",content:r}]});try{let e=i.trim(),t="",s="",r="",l=e.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").trim(),n=null;try{n=JSON.parse(l)}catch{n=null}if(n&&"object"==typeof n&&"string"==typeof n.html)t=n.html,s="string"==typeof n.css?n.css:"",r="string"==typeof n.javascript?n.javascript:"";else{let a=e.match(/```(?:html)?\n?([\s\S]*?)```/);t=a?a[1].trim():e}return{html:I.default.sanitize(t,M.P1),css:s?(0,M.Df)(s):"",javascript:a?r:""}}catch(e){throw Error("Failed to parse HTML. Please try again.")}},[e]),isReady:t}}(),[o,d]=(0,w.useState)(!1),[c,u]=(0,w.useState)(null),x=(0,S.mN)({defaultValues:{prompt:""}}),p=x.watch("prompt");return(0,s.jsx)(j.lG,{open:t,onOpenChange:a,children:(0,s.jsxs)(j.Cf,{className:"sm:max-w-[500px]",children:[(0,s.jsxs)(j.c7,{children:[(0,s.jsx)(j.L3,{className:"flex items-center gap-2",children:(0,s.jsx)("span",{children:"Generate HTML with AI"})}),(0,s.jsxs)(j.rr,{children:["Describe the widget or component you want to create. AI will generate HTML styled with Tailwind CSS",i?", plus any CSS or JavaScript it needs.":" (plus custom CSS if needed)."]})]}),(0,s.jsxs)("form",{onSubmit:x.handleSubmit(async e=>{if(!e.prompt.trim())return void u("Please enter a prompt");d(!0),u(null);try{let t=await l(e.prompt,i);r(t),x.reset(),a(!1)}catch(e){u(e instanceof Error?e.message:"Failed to generate HTML. Please try again.")}finally{d(!1)}}),children:[(0,s.jsxs)("div",{className:"grid gap-4 py-4",children:[(0,s.jsxs)("div",{className:"grid gap-2",children:[(0,s.jsx)(N.J,{htmlFor:"prompt",children:"Description"}),(0,s.jsx)(C.X,{...x.register("prompt"),id:"prompt",placeholder:"e.g. Create a card component with a title, description, and button using Tailwind CSS",className:"resize-none min-h-24",disabled:o,rows:4})]}),c&&(0,s.jsx)("p",{className:"text-sm text-destructive",children:c}),o&&(0,s.jsx)(k.Cj,{label:"Generating your HTML..."})]}),(0,s.jsxs)(j.Es,{children:[(0,s.jsx)(m.$,{type:"button",variant:"outline",onClick:()=>{x.reset(),u(null),a(!1)},disabled:o,children:"Cancel"}),(0,s.jsxs)(m.$,{type:"submit",disabled:o||!p.trim(),children:[(0,s.jsx)("span",{className:"mr-2",children:"✨"}),"Generate"]})]})]})]})})}let L=(0,w.lazy)(()=>Promise.all([a.e(29172),a.e(25380),a.e(27627),a.e(43795),a.e(24777),a.e(88805)]).then(a.bind(a,99161))),E=r._J.parse({}),R={enabled:!1,width:1,color:"#00000022"},D=[{key:"html",label:"HTML"},{key:"css",label:"CSS"},{key:"javascript",label:"JS"},{key:"style",label:"Style"}];function P(e){let{onValueChange:t,data:a}=e,{aiEnabled:r}=(0,i.H)(),{appSettings:k}=(0,l.I)(),{schemes:j,allowCustom:N}=(0,n.P)(),C=k?.features?.htmlMacroJavascriptEnabled===!0,[S,z]=(0,w.useState)(!1),[M,I]=(0,w.useState)("html"),P="javascript"!==M||C?M:"html",B=(0,w.useMemo)(()=>{let e=a??{};return{...E,...e}},[a]),[H,A]=(0,w.useState)(()=>B?.html??""),[J,O]=(0,w.useState)(()=>B?.css??""),[Y,G]=(0,w.useState)(()=>B?.javascript??""),[_,F]=(0,w.useState)(()=>B?.cornerRadius??0),[$,W]=(0,w.useState)(()=>B?.padding??0),[X,q]=(0,w.useState)(()=>B?.shadow??"none"),[U,V]=(0,w.useState)(()=>B?.border??R);(0,w.useEffect)(()=>A(B?.html??""),[B?.html]),(0,w.useEffect)(()=>O(B?.css??""),[B?.css]),(0,w.useEffect)(()=>G(B?.javascript??""),[B?.javascript]),(0,w.useEffect)(()=>F(B?.cornerRadius??0),[B?.cornerRadius]),(0,w.useEffect)(()=>W(B?.padding??0),[B?.padding]),(0,w.useEffect)(()=>q(B?.shadow??"none"),[B?.shadow]),(0,w.useEffect)(()=>{V(B?.border??R)},[B?.border?.enabled,B?.border?.width,B?.border?.color]);let Q=e=>{t({html:e.html??H,css:e.css??J,javascript:e.javascript??Y,cornerRadius:e.cornerRadius??_,padding:e.padding??$,shadow:e.shadow??X,border:e.border??U})},Z={html:{value:H,language:"html",placeholder:"Please write your HTML code here",onChange:e=>{A(e),Q({html:e})}},css:{value:J,language:"css",placeholder:"Add custom CSS (applied to your HTML)",onChange:e=>{O(e),Q({css:e})}},javascript:{value:Y,language:"javascript",placeholder:"Add JavaScript (runs in an isolated sandbox)",onChange:e=>{G(e),Q({javascript:e})}}},K=e=>{V(e),Q({border:e})};return(0,s.jsxs)(o.tH,{children:[(0,s.jsx)("div",{style:{height:"100%",overflow:"auto"},children:"style"===P?(0,s.jsx)("div",{className:"p-4 pb-16 min-w-0",children:(0,s.jsxs)(d.Z,{title:"Frame",children:[(0,s.jsx)(c.Ty,{label:"Corner radius",value:_,min:0,max:24,onChange:e=>{F(e),Q({cornerRadius:e})}}),(0,s.jsx)(c.Ty,{label:"Padding",value:$,min:0,max:48,onChange:e=>{W(e),Q({padding:e})}}),(0,s.jsx)(d.s,{label:"Shadow",children:(0,s.jsx)(c.Iz,{value:X,onChange:e=>{q(e),Q({shadow:e})},options:[{value:"none",label:"None"},{value:"sm",label:"S"},{value:"md",label:"M"},{value:"lg",label:"L"}]})}),(0,s.jsx)(c.P8,{label:"Border",checked:!!U?.enabled,onCheckedChange:e=>K({...U??R,enabled:e})}),U?.enabled&&(0,s.jsxs)("div",{className:"flex items-center gap-3 min-w-0 pl-1",children:[(0,s.jsx)(c.Ty,{className:"flex-1",label:"Width",value:U.width,min:0,max:6,onChange:e=>K({...U,width:e})}),(0,s.jsx)(u.$,{value:U.color,category:"border",schemes:j,allowCustom:N,onChange:e=>K({...U,color:e??"#00000022"})})]})]})}):(0,s.jsxs)(s.Fragment,{children:["javascript"===P&&(0,s.jsx)("div",{className:"p-2 pb-0",children:(0,s.jsx)(x.Y,{tone:"information",children:"Logged-out readers see the HTML and CSS only - this script does not run."})}),(0,s.jsx)(L,{className:"bg-ds-surface",value:Z[P].value,language:Z[P].language,placeholder:Z[P].placeholder,onChange:e=>Z[P].onChange(e.target.value),padding:15,style:{minHeight:"100%",fontFamily:"ui-monospace,SFMono-Regular,SF Mono,Consolas,Liberation Mono,Menlo,monospace"}},P)]})}),(0,s.jsx)("div",{style:{position:"absolute",bottom:"4px",left:"10px",zIndex:10,display:"flex",alignItems:"center"},children:(0,s.jsx)("div",{className:"inline-flex items-center rounded-md border border-border bg-background overflow-hidden shadow-sm",children:D.map(({key:e,label:t})=>{let a=P===e,r="javascript"===e&&!C;return(0,s.jsxs)("button",{type:"button",disabled:r,title:r?"Enable “JavaScript in HTML macro” in Global settings → Features to use JavaScript.":void 0,"aria-pressed":a,onClick:()=>I(e),className:(0,p.cn)("flex items-center gap-1 px-2.5 py-1 text-xs font-medium transition-colors",a?"bg-primary text-primary-foreground":"text-muted-foreground hover:bg-muted",r&&"opacity-40 cursor-not-allowed hover:bg-transparent"),children:[r&&(0,s.jsx)(f.I,{icon:v.DW,size:"xs"}),t]},e)})})}),(0,s.jsxs)("div",{style:{position:"absolute",bottom:"4px",right:"10px",zIndex:10,display:"flex",alignItems:"center",gap:"8px"},children:["html"===P&&r&&(0,s.jsxs)(m.$,{type:"button",size:"sm",variant:"outline",className:"flex gap-2",onClick:()=>z(!0),children:[(0,s.jsx)(f.I,{icon:b.p7,size:"sm"}),(0,s.jsx)("div",{children:"Generate"})]}),"html"===P&&(0,s.jsxs)(h.rI,{children:[(0,s.jsx)(h.ty,{asChild:!0,children:(0,s.jsxs)(m.$,{type:"button",size:"sm",variant:"outline",className:"flex gap-2",children:[(0,s.jsx)("div",{children:"Templates"}),(0,s.jsx)(f.I,{icon:g.Jt,size:"xs"})]})}),(0,s.jsx)(h.SQ,{side:"bottom",align:"end",children:(0,s.jsx)(h.I,{title:"Tailwind",children:y.map(e=>(0,s.jsx)(h._2,{onClick:()=>{A(e.code),Q({html:e.code})},children:e.name},e.name))})})]})]}),(0,s.jsx)(T,{open:S,onOpenChange:z,jsEnabled:C,onGenerate:e=>{A(e.html),O(e.css);let t={html:e.html,css:e.css};C&&(G(e.javascript),t.javascript=e.javascript),Q(t)}})]})}},12642(e,t,a){var s=a(26706),r=a(70708),i=a(40603),l=a(58682);let n=["Analyzing your request...","Thinking about the best approach...","Crafting something great...","Checking everything looks right...","Almost there..."],o=`
@keyframes aiBorderShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
@keyframes aiGradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
@keyframes aiFloat { 0%, 100% { transform: translateY(0px) scale(1); opacity: 0.3; } 50% { transform: translateY(-12px) scale(1.3); opacity: 0.7; } }
@keyframes aiProgressIndeterminate { 0% { width: 0%; margin-left: 0%; } 50% { width: 60%; margin-left: 20%; } 100% { width: 0%; margin-left: 100%; } }
`;function d(){return(0,s.jsx)("style",{children:o})}function c(e,t=!0,a=3e3){let[s,r]=(0,l.useState)(0);return(0,l.useEffect)(()=>{if(!t||e.length<=1)return;let s=setInterval(()=>r(t=>(t+1)%e.length),a);return()=>clearInterval(s)},[t,e.length,a]),e[s%e.length]??""}function u({children:e,active:t=!0,className:a="",radius:r="xl"}){return(0,s.jsxs)("div",{className:`${"xl"===r?"rounded-xl":"rounded-lg"} p-[1.5px] ${a}`,style:t?{background:"linear-gradient(-45deg, rgba(168,85,247,0.7), rgba(59,130,246,0.7), rgba(16,185,129,0.7), rgba(168,85,247,0.7))",backgroundSize:"300% 300%",animation:"aiBorderShift 6s ease infinite"}:{background:"var(--ds-border, rgba(120,120,120,0.3))"},children:[(0,s.jsx)("div",{className:`${"xl"===r?"rounded-[10px]":"rounded-[7px]"} bg-ds-surface`,children:e}),(0,s.jsx)(d,{})]})}function x({className:e=""}){return(0,s.jsxs)("div",{className:`h-1.5 w-full overflow-hidden rounded-full bg-muted ${e}`,children:[(0,s.jsx)("div",{className:"h-full rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-emerald-500",style:{animation:"aiProgressIndeterminate 2s ease-in-out infinite",backgroundSize:"200% 100%"}}),(0,s.jsx)(d,{})]})}a.d(t,{},{Bc:n,Cj:function({label:e,messages:t=n,className:a=""}){let l=c(t,!e),o=e||l;return(0,s.jsx)(u,{radius:"lg",className:`w-full ${a}`,children:(0,s.jsxs)("div",{className:"flex items-center gap-3 px-3 py-2.5",style:{background:"linear-gradient(-45deg, rgba(168,85,247,0.08), rgba(59,130,246,0.08), rgba(16,185,129,0.08), rgba(168,85,247,0.08))",backgroundSize:"400% 400%",animation:"aiGradientShift 6s ease infinite"},children:[(0,s.jsxs)("div",{className:"relative shrink-0",children:[(0,s.jsx)("div",{className:"absolute inset-0 rounded-full bg-purple-500/20 animate-ping",style:{animationDuration:"2s"}}),(0,s.jsx)("div",{className:"relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30",children:(0,s.jsx)(r.I,{icon:i.p7,size:"xs",className:"text-purple-600 dark:text-purple-400"})})]}),(0,s.jsxs)("div",{className:"flex min-w-0 flex-1 flex-col gap-1.5",children:[(0,s.jsx)("p",{className:"truncate text-xs font-medium text-foreground/80",children:o},o),(0,s.jsx)(x,{})]})]})})},JQ:u,Nu:x,bS:function({className:e="",size:t="sm"}){return(0,s.jsx)("span",{className:`inline-flex items-center justify-center ${e}`,children:(0,s.jsxs)("span",{className:"relative inline-flex",children:[(0,s.jsx)("span",{className:"absolute inset-0 rounded-full bg-purple-500/25 animate-ping",style:{animationDuration:"1.6s"}}),(0,s.jsx)(r.I,{icon:i.p7,size:t,className:"relative animate-pulse bg-gradient-to-br from-purple-500 to-blue-500 bg-clip-text text-purple-600 dark:text-purple-400"})]})})},r8:c})},20272(e,t,a){var s=a(26706),r=a(23759),i=a(58682),l=a(87451),n=a(70708);a.d(t,{},{Z:function({title:e,icon:t,description:a,children:o,defaultOpen:d=!0,collapsible:c=!0,className:u,headerAction:x}){let[p,f]=i.useState(d),m=!c||p;return(0,s.jsxs)("section",{className:(0,l.cn)("rounded-default border border-border bg-background min-w-0",u),children:[(0,s.jsxs)("div",{className:"flex items-center gap-2 px-3 py-2",children:[(0,s.jsxs)("button",{type:"button",onClick:()=>c&&f(e=>!e),className:(0,l.cn)("flex items-center gap-2 min-w-0 flex-1 text-left",c?"cursor-pointer":"cursor-default"),"aria-expanded":m,children:[c&&(0,s.jsx)(n.I,{icon:r.Xk,size:"xs",className:(0,l.cn)("text-muted-foreground transition-transform flex-shrink-0",m&&"rotate-90")}),t&&(0,s.jsx)(n.I,{icon:t,size:"sm",className:"text-muted-foreground flex-shrink-0"}),(0,s.jsx)("span",{className:"text-sm font-semibold truncate",children:e})]}),x]}),m&&(0,s.jsxs)("div",{className:"px-3 pb-3 pt-0.5 flex flex-col gap-3.5 min-w-0",children:[a&&(0,s.jsx)("p",{className:"text-xs text-muted-foreground leading-snug -mt-1",children:a}),o]})]})},s:function({label:e,children:t,hint:a,className:r}){return(0,s.jsxs)("div",{className:(0,l.cn)("flex flex-col gap-1.5 min-w-0",r),children:[(0,s.jsx)("span",{className:"text-sm select-none",children:e}),t,a&&(0,s.jsx)("span",{className:"text-xs text-muted-foreground leading-snug",children:a})]})}})},25009(e,t,a){var s=a(26706),r=a(58682),i=a(87451),l=a(52718),n=a(76315);let o=r.forwardRef(({className:e,wrapperClassName:t,disabled:a,...o},d)=>{let c=(0,r.useRef)(null),u=(0,r.useCallback)(e=>{c.current=e,"function"==typeof d?d(e):d&&(d.current=e)},[d]);return(0,s.jsxs)("div",{className:(0,i.cn)("relative w-full",t),children:[(0,s.jsx)(l.T,{ref:u,disabled:a,className:(0,i.cn)("pr-10",e),...o}),(0,s.jsx)(n.Y,{targetRef:c,disabled:a||o.readOnly,className:"absolute bottom-1.5 right-1.5"})]})});o.displayName="AiPromptTextarea",a.d(t,{},{X:o})},2919(e,t,a){var s=a(26706),r=a(62354),i=a(93951),l=a(18528),n=a(93875),o=a(44223),d=a(58682),c=a(87451),u=a(70708);let x={information:{className:"border-ds-border-information bg-blue-500/10 text-ds-text-information dark:bg-blue-400/15",hoverClassName:"hover:bg-blue-500/20 dark:hover:bg-blue-400/25",icon:l.faCircleInfo},success:{className:"border-ds-border-success bg-green-500/10 text-ds-text-success dark:bg-green-400/15",hoverClassName:"hover:bg-green-500/20 dark:hover:bg-green-400/25",icon:r.faCircleCheck},warning:{className:"border-ds-border-warning bg-amber-500/15 text-ds-text-warning dark:bg-amber-400/20",hoverClassName:"hover:bg-amber-500/25 dark:hover:bg-amber-400/30",icon:n.faTriangleExclamation},danger:{className:"border-ds-border-danger bg-red-500/10 text-ds-text-danger dark:bg-red-400/15",hoverClassName:"hover:bg-red-500/20 dark:hover:bg-red-400/25",icon:i.faCircleExclamation}};a.d(t,{},{Y:function({children:e,className:t,icon:a,onClick:r,onDismiss:i,tone:l="information"}){let n=x[l],p=(0,d.useId)();return(0,s.jsxs)("div",{className:(0,c.cn)("relative flex w-full min-w-0 items-center justify-center gap-2 rounded-default border px-3 py-1.5","text-sm leading-5",n.className,r&&n.hoverClassName,i&&"pr-8",t),children:[(0,s.jsx)(u.I,{icon:a??n.icon,size:"sm",color:"inherit",className:"shrink-0"}),(0,s.jsx)("span",{id:p,className:"min-w-0 truncate",children:e}),r&&(0,s.jsx)("button",{type:"button","aria-labelledby":p,onClick:r,className:(0,c.cn)("absolute inset-0 cursor-pointer rounded-default","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-border-focused")}),i&&(0,s.jsx)("button",{type:"button","aria-label":"Dismiss",className:"absolute inset-y-0 right-2 z-10 flex items-center",onClick:e=>{e.preventDefault(),e.stopPropagation(),i()},children:(0,s.jsx)(u.I,{icon:o.faXmark,size:"sm",color:"inherit"})})]})}})},24148(e,t,a){var s=a(26706),r=a(81012),i=a(97226),l=a(58682),n=a(87451);let o=(0,i.F)("select-none text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"),d=l.forwardRef(({className:e,...t},a)=>(0,s.jsx)(r.b,{ref:a,className:(0,n.cn)(o(),e),...t}));d.displayName=r.b.displayName,a.d(t,{},{J:d})},52718(e,t,a){var s=a(26706),r=a(58682),i=a(87451);let l=r.forwardRef(({className:e,...t},a)=>(0,s.jsx)("textarea",{className:(0,i.cn)("flex min-h-[60px] w-full bg-ds-background-input active:shadow shadow-ds-shadow-raised rounded-ds-medium border border-ds-border px-ds-150 py-ds-100 text-sm text-left transition-colors enabled:hover:bg-ds-background-input-hovered enabled:hover:border-ds-border-bold placeholder:text-ds-text-subtlest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ds-border-focused disabled:cursor-not-allowed disabled:opacity-50",e),ref:a,...t}));l.displayName="Textarea",a.d(t,{},{T:l})},81012(e,t,a){var s=a(58682),r=a(92473),i=a(26706),l=Object.defineProperty,n=s.forwardRef(l(function(e,t){return(0,i.jsx)(r.sG.label,{...e,ref:t,onMouseDown:t=>{t.target.closest("button, input, select, textarea")||(e.onMouseDown?.(t),!t.defaultPrevented&&t.detail>1&&t.preventDefault())}})},"name",{value:"Label",configurable:!0}));a.d(t,{},{b:n})},77080(e,t,a){t.sS=t.Xm=t.RS=t.WU=void 0;var s=a(88515);Object.defineProperty(t,"WU",{enumerable:!0,get:function(){return s.realtime}});var r=a(97980);Object.defineProperty(t,"RS",{enumerable:!0,get:function(){return r.Jira}}),Object.defineProperty(t,"Xm",{enumerable:!0,get:function(){return r.Confluence}}),Object.defineProperty(t,"sS",{enumerable:!0,get:function(){return r.Bitbucket}})},97980(e,t){var a,s,r,i,l,n;Object.defineProperty(t,"__esModule",{value:!0}),t.Bitbucket=t.Confluence=t.Jira=void 0,(i=a||(t.Jira=a={})).Board="board",i.Issue="issue",i.Project="project",(l=s||(t.Confluence=s={})).Content="content",l.Space="space",(n=r||(t.Bitbucket=r={})).Repository="repository",n.PullRequest="pullRequest"},88515(e,t,a){Object.defineProperty(t,"__esModule",{value:!0}),t.realtime=void 0;let s=(0,a(89979).getCallBridge)();t.realtime={publish:(e,t,a)=>s("publishRealtimeChannel",{channelName:e,eventPayload:t,options:a}),subscribe:(e,t,a)=>s("subscribeRealtimeChannel",{channelName:e,onEvent:t,options:a}),publishGlobal:(e,t,a)=>s("publishRealtimeChannel",{channelName:e,eventPayload:t,options:a,isGlobal:!0}),subscribeGlobal:(e,t,a)=>s("subscribeRealtimeChannel",{channelName:e,onEvent:t,options:a,isGlobal:!0})}},64149(e,t){t.mw={prefix:"fas",iconName:"chevron-down",icon:[448,512,[],"f078","M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"]},t.Jt=t.mw},62354(e,t){Object.defineProperty(t,"__esModule",{value:!0});var a="circle-check",s=[61533,"check-circle"],r="f058",i="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z";t.definition={prefix:"fas",iconName:a,icon:[512,512,s,r,i]},t.faCircleCheck=t.definition,t.prefix="fas",t.iconName=a,t.width=512,t.height=512,t.ligatures=s,t.unicode=r,t.svgPathData=i,t.aliases=s},93951(e,t){Object.defineProperty(t,"__esModule",{value:!0});var a="circle-exclamation",s=["exclamation-circle"],r="f06a",i="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zm0-192a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.6 11.4 22.3 23.9 22.3 12.6 0 23-9.7 23.9-22.3l7.4-104c1.3-18.2-13.1-33.7-31.4-33.7z";t.definition={prefix:"fas",iconName:a,icon:[512,512,s,r,i]},t.faCircleExclamation=t.definition,t.prefix="fas",t.iconName=a,t.width=512,t.height=512,t.ligatures=s,t.unicode=r,t.svgPathData=i,t.aliases=s},18528(e,t){Object.defineProperty(t,"__esModule",{value:!0});var a="circle-info",s=["info-circle"],r="f05a",i="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";t.definition={prefix:"fas",iconName:a,icon:[512,512,s,r,i]},t.faCircleInfo=t.definition,t.prefix="fas",t.iconName=a,t.width=512,t.height=512,t.ligatures=s,t.unicode=r,t.svgPathData=i,t.aliases=s},1447(e,t){t.mw={prefix:"fas",iconName:"lock",icon:[384,512,[128274],"f023","M128 96l0 64 128 0 0-64c0-35.3-28.7-64-64-64s-64 28.7-64 64zM64 160l0-64C64 25.3 121.3-32 192-32S320 25.3 320 96l0 64c35.3 0 64 28.7 64 64l0 224c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 224c0-35.3 28.7-64 64-64z"]},t.DW=t.mw},21300(e,t){t.mw={prefix:"fas",iconName:"microphone",icon:[384,512,[],"f130","M192 0C139 0 96 43 96 96l0 128c0 53 43 96 96 96s96-43 96-96l0-128c0-53-43-96-96-96zM48 184c0-13.3-10.7-24-24-24S0 170.7 0 184l0 40c0 97.9 73.3 178.7 168 190.5l0 49.5-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-49.5c94.7-11.8 168-92.6 168-190.5l0-40c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 40c0 79.5-64.5 144-144 144S48 303.5 48 224l0-40z"]},t.A5=t.mw},40603(e,t){t.mw={prefix:"fas",iconName:"sparkles",icon:[576,512,[10024],"f890","M391.5 53.2c-4.5 1.7-7.5 6-7.5 10.8s3 9.1 7.5 10.8L448 96 469.2 152.5c1.7 4.5 6 7.5 10.8 7.5s9.1-3 10.8-7.5L512 96 568.5 74.8c4.5-1.7 7.5-6 7.5-10.8s-3-9.1-7.5-10.8L512 32 490.8-24.5c-1.7-4.5-6-7.5-10.8-7.5s-9.1 3-10.8 7.5L448 32 391.5 53.2zm-185 20.1c-2.6-5.7-8.3-9.3-14.5-9.3s-11.9 3.6-14.5 9.3l-53.1 115-115 53.1C3.6 244.1 0 249.8 0 256s3.6 11.9 9.3 14.5l115 53.1 53.1 115c2.6 5.7 8.3 9.3 14.5 9.3s11.9-3.6 14.5-9.3l53.1-115 115-53.1c5.7-2.6 9.3-8.3 9.3-14.5s-3.6-11.9-9.3-14.5l-115-53.1-53.1-115zM416 416l-56.5 21.2c-4.5 1.7-7.5 6-7.5 10.8s3 9.1 7.5 10.8L416 480 437.2 536.5c1.7 4.5 6 7.5 10.8 7.5s9.1-3 10.8-7.5L480 480 536.5 458.8c4.5-1.7 7.5-6 7.5-10.8s-3-9.1-7.5-10.8L480 416 458.8 359.5c-1.7-4.5-6-7.5-10.8-7.5s-9.1 3-10.8 7.5L416 416z"]},t.p7=t.mw},44223(e,t){Object.defineProperty(t,"__esModule",{value:!0});var a="xmark",s=[128473,10005,10006,10060,215,"close","multiply","remove","times"],r="f00d",i="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z";t.definition={prefix:"fas",iconName:a,icon:[384,512,s,r,i]},t.faXmark=t.definition,t.prefix="fas",t.iconName=a,t.width=384,t.height=512,t.ligatures=s,t.unicode=r,t.svgPathData=i,t.aliases=s}}]);