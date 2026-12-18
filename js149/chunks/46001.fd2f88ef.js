"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},r=(new e.Error).stack;r&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[r]="98691fad-c431-48b7-9c49-79269390c1e3",e._sentryDebugIdIdentifier="sentry-dbid-98691fad-c431-48b7-9c49-79269390c1e3")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[46001],{906664(e,r,o){let a,t;o.d(r,{buildPreviewDoc:()=>b});let i=`
/* Animated banner macro (cf-mc-element) */
.c-macro--anim-banner { margin: 1rem 0; }
@keyframes capelDriftA{0%{transform:translate(0,0) scale(1)}50%{transform:translate(12%,8%) scale(1.18)}100%{transform:translate(0,0) scale(1)}}
@keyframes capelDriftB{0%{transform:translate(0,0) scale(1.05)}50%{transform:translate(-14%,-6%) scale(0.9)}100%{transform:translate(0,0) scale(1.05)}}
@keyframes capelDriftC{0%{transform:translate(0,0) scale(1)}50%{transform:translate(-10%,10%) scale(1.22)}100%{transform:translate(0,0) scale(1)}}
@keyframes capelMesh{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes capelSpin{to{transform:rotate(360deg)}}
@keyframes capelSpinRev{to{transform:rotate(-360deg)}}
@keyframes capelRingPulse{0%,100%{opacity:0.3}50%{opacity:0.8}}
@media (prefers-reduced-motion: reduce){ .c-macro--anim-banner *{ animation-play-state: paused !important } }
`;var c=o(819617),n=o(616917),l=o(875128);let d=`
/* ======================================================================
   Motion tokens (mirrors libs/ui/theme/src/scss/motion.scss)
   ====================================================================== */
:root{${(a=Object.entries({instant:80,fast:140,base:200,slow:320,slower:480}).map(([e,r])=>`--cap-dur-${e}:${r}ms`),t=Object.entries({standard:"cubic-bezier(0.4, 0, 0.2, 1)",enter:"cubic-bezier(0, 0, 0.2, 1)",exit:"cubic-bezier(0.4, 0, 1, 1)",emphasized:"cubic-bezier(0.2, 0.9, 0.3, 1)",spring:"cubic-bezier(0.34, 1.56, 0.64, 1)"}).map(([e,r])=>`--cap-ease-${e}:${r}`),[...a,...t,"--cap-stagger-step:30ms","--cap-stagger-max:7"].join(";"))}}
@media (prefers-reduced-motion: no-preference) {
  @keyframes cap-enter {
    from {
      opacity: var(--cap-enter-o, 0);
      transform: translate3d(var(--cap-enter-x, 0), var(--cap-enter-y, 0), 0) scale(var(--cap-enter-s, 1));
    }
  }
  @keyframes cap-exit {
    to {
      opacity: var(--cap-exit-o, 0);
      transform: translate3d(var(--cap-exit-x, 0), var(--cap-exit-y, 0), 0) scale(var(--cap-exit-s, 1));
    }
  }
  .cap-reveal {
    --cap-enter-s: 0.95;
    animation: cap-enter var(--cap-dur-base) var(--cap-ease-enter);
  }
  .cap-list-item {
    --cap-enter-y: 0.5rem;
    animation: cap-enter var(--cap-dur-base) var(--cap-ease-enter) backwards;
  }
  .cap-panel-open {
    --cap-enter-y: 0.5rem;
    --cap-enter-s: 0.95;
    animation: cap-enter var(--cap-dur-base) var(--cap-ease-enter);
  }
  .cap-panel-close {
    --cap-exit-y: 0.5rem;
    --cap-exit-s: 0.95;
    animation: cap-exit var(--cap-dur-fast) var(--cap-ease-exit) forwards;
  }
}
`,s=`
/* ======================================================================
   Site Variables
   ====================================================================== */
:root {
  /* ── Site design tokens (source of truth) ─────────────────────────── */
  --color-bg: #ffffff;
  --color-bg-secondary: #f8fafc;
  --color-text: #1a1a2e;
  --color-text-muted: #64748b;
  --color-text-light: #94a3b8;
  --color-primary: #1a3bff;
  --color-primary-light: #dbeafe;
  --color-border: #e2e8f0;
  --color-code-bg: #f1f5f9;
  --color-panel-info: #DEEBFF;
  --color-panel-note: #EAE6FF;
  --color-panel-warning: #FFFAE6;
  --color-panel-error: #FFEBE6;
  --color-panel-success: #E3FCEF;
  /* Header surface. Deliberately absent from the dark blocks below: the header
     is a brand bar, so it holds whatever colours the site was given in both
     light and dark mode instead of following the page palette. */
  --color-header-bg: #1a3bff;
  --color-header-text: #ffffff;
  /* --color-link and --color-sidebar-bg are deliberately left unset: links fall
     back to --color-primary and the sidebar to --color-bg-secondary. They exist
     so custom CSS can set either on its own (see SITES_CSS_VARIABLES). */
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  --font-mono: 'SF Mono', SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --sidebar-width: 280px;
  --toc-width: 220px;
  --header-height: 56px;
  --banner-height: 0px;
  --space-tabs-height: 0px;
  --site-chrome-height: 56px;
  --content-max-width: 820px;

  /* ── Basecoat / shadcn-ui token bridge ────────────────────────────── */
  /* Maps Basecoat's full semantic token set to our design tokens so     */
  /* that all Basecoat components (sidebar, alert, badge, etc.) inherit  */
  /* the active site theme automatically.                                 */
  --background: var(--color-bg);
  --foreground: var(--color-text);
  --card: var(--color-bg);
  --card-foreground: var(--color-text);
  --popover: var(--color-bg);
  --popover-foreground: var(--color-text);
  --primary: var(--color-primary);
  --primary-foreground: #ffffff;
  --secondary: var(--color-bg-secondary);
  --secondary-foreground: var(--color-text);
  --muted: var(--color-bg-secondary);
  --muted-foreground: var(--color-text-muted);
  --accent: var(--color-primary-light);
  --accent-foreground: var(--color-primary);
  --destructive: var(--color-panel-error);
  --destructive-foreground: #ffffff;
  --border: var(--color-border);
  --input: var(--color-border);
  --ring: var(--color-primary);
  --radius: 8px;
  /* Sidebar */
  --sidebar: var(--color-bg-secondary);
  --sidebar-foreground: var(--color-text);
  --sidebar-primary: var(--color-primary);
  --sidebar-primary-foreground: #ffffff;
  --sidebar-accent: var(--color-primary-light);
  --sidebar-accent-foreground: var(--color-primary);
  --sidebar-border: var(--color-border);
  /* Chart palette (sensible defaults) */
  --chart-1: #3b82f6;
  --chart-2: #10b981;
  --chart-3: #f59e0b;
  --chart-4: #8b5cf6;
  --chart-5: #ec4899;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

html {
  height: 100%;
  overflow: hidden;
  scroll-padding-top: calc(var(--banner-height) + var(--header-height) + var(--space-tabs-height) + 1rem);
}
body {
  font-family: var(--font-sans);
  color: var(--color-text);
  background: var(--color-bg);
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* ======================================================================
   Dark mode — design tokens + Basecoat token bridge
   Both @media and .dark class so both system preference and explicit
   toggle (via Basecoat theme switcher) work.
   ====================================================================== */
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #0f172a;
    --color-bg-secondary: #1e293b;
    --color-text: #f1f5f9;
    --color-text-muted: #94a3b8;
    --color-text-light: #64748b;
    --color-primary: #60a5fa;
    --color-primary-light: #1e3a5f;
    --color-border: #334155;
    --color-code-bg: #1e293b;
    --color-panel-info: #0c2a4d;
    --color-panel-note: #2b1f5c;
    --color-panel-warning: #3d3000;
    --color-panel-error: #3d1510;
    --color-panel-success: #0f2d1a;
    /* Basecoat dark tokens */
    --primary-foreground: #0f172a;
    --destructive: #7f1d1d;
    --destructive-foreground: #fca5a5;
    --chart-1: #60a5fa;
    --chart-2: #34d399;
    --chart-3: #fbbf24;
    --chart-4: #a78bfa;
    --chart-5: #f472b6;
  }
}

:root.dark, .dark {
  --color-bg: #0f172a;
  --color-bg-secondary: #1e293b;
  --color-text: #f1f5f9;
  --color-text-muted: #94a3b8;
  --color-text-light: #64748b;
  --color-primary: #60a5fa;
  --color-primary-light: #1e3a5f;
  --color-border: #334155;
  --color-code-bg: #1e293b;
  --color-panel-info: #0c2a4d;
  --color-panel-note: #2b1f5c;
  --color-panel-warning: #3d3000;
  --color-panel-error: #3d1510;
  --color-panel-success: #0f2d1a;
  /* Basecoat dark tokens */
  --primary-foreground: #0f172a;
  --destructive: #7f1d1d;
  --destructive-foreground: #fca5a5;
  --chart-1: #60a5fa;
  --chart-2: #34d399;
  --chart-3: #fbbf24;
  --chart-4: #a78bfa;
  --chart-5: #f472b6;
}

/* Force light — overrides @media (prefers-color-scheme: dark) when user picks light explicitly */
:root.light {
  --color-bg: #ffffff;
  --color-bg-secondary: #f8fafc;
  --color-text: #1a1a2e;
  --color-text-muted: #64748b;
  --color-text-light: #94a3b8;
  --color-primary: #1a3bff;
  --color-primary-light: #dbeafe;
  --color-border: #e2e8f0;
  --color-code-bg: #f1f5f9;
  --color-panel-info: #DEEBFF;
  --color-panel-note: #EAE6FF;
  --color-panel-warning: #FFFAE6;
  --color-panel-error: #FFEBE6;
  --color-panel-success: #E3FCEF;
  /* Basecoat light tokens */
  --primary-foreground: #ffffff;
  --destructive: var(--color-panel-error);
  --destructive-foreground: #ffffff;
  --chart-1: #3b82f6;
  --chart-2: #10b981;
  --chart-3: #f59e0b;
  --chart-4: #8b5cf6;
  --chart-5: #ec4899;
}

/* ======================================================================
   Site-wide announcement (above header)
   ====================================================================== */
.site-page-banner,
.site-header,
.space-tabs-bar {
  flex-shrink: 0;
}

.site-page-banner {
  width: 100%;
  flex-shrink: 0;
  font-size: 0.8125rem;
  line-height: 1.35;
  border-bottom: 1px solid color-mix(in srgb, currentColor 12%, transparent);
}
.site-page-banner__inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.375rem 1.5rem;
  max-width: 100%;
  box-sizing: border-box;
}
.site-page-banner__text {
  flex: 1;
  min-width: 0;
}
.site-page-banner__headline {
  margin: 0;
  font-weight: 600;
  font-size: 0.8125rem;
}
.site-page-banner__body {
  margin: 0.15rem 0 0;
  font-size: 0.75rem;
  font-weight: 400;
  opacity: 0.92;
}
.site-page-banner__close {
  flex-shrink: 0;
  align-self: flex-start;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.125rem -0.25rem 0 0;
  padding: 0.25rem;
  background: none;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: inherit;
  line-height: 0;
  opacity: 0.8;
}
.site-page-banner__close:hover {
  opacity: 1;
  background: color-mix(in srgb, currentColor 10%, transparent);
}
.site-page-banner__close:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

/* ======================================================================
   Header / Top Nav
   ====================================================================== */
.site-header {
  z-index: 100;
  background: var(--color-header-bg);
  border-bottom: 1px solid var(--color-border);
  height: var(--header-height);
  display: flex;
  align-items: center;
  padding: 0 1.5rem;
  gap: 1rem;
  color: var(--color-header-text);
}

.site-header-inner {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
  min-width: 0;
  position: relative;
  /* Above .site-header-center so space dropdown is not painted under the search bar */
  z-index: 2;
}

.site-header-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-header-text);
  text-decoration: none;
  white-space: nowrap;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.site-header-title:hover { color: var(--color-header-text); opacity: 0.8; text-decoration: none; }
.site-header-title--with-logo { font-size: 0; }
@media (min-width: 781px) {
  .site-header-title--with-logo { font-size: 1rem; }
}

.site-header-logo {
  flex-shrink: 0;
  display: flex;
  align-items: center;
}
.site-header-logo-img {
  height: 28px;
  max-width: 160px;
  object-fit: contain;
}

.sidebar-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  color: var(--color-text);
  border-radius: 6px;
}
.sidebar-toggle:hover { background: var(--color-bg-secondary); }

.site-header-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
  flex: 1;
  min-width: 0;
  position: relative;
  z-index: 2;
}

/* Language switcher, on sites published in more than one language. */
.site-lang { position: relative; flex-shrink: 0; }
.site-lang > summary {
  list-style: none;
  cursor: pointer;
  min-width: 32px;
  height: 32px;
  padding: 0 0.625rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  /* From the header text, not --color-border: the header keeps its brand colours in dark mode,
     so the dark page border drew a dark slate ring on the blue bar. */
  border: 1px solid color-mix(in srgb, currentColor 70%, transparent);
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1;
  color: inherit;
  transition: background-color 0.15s, border-color 0.15s;
}
.site-lang > summary::-webkit-details-marker { display: none; }
.site-lang > summary:hover, .site-lang[open] > summary {
  background: var(--color-bg-secondary);
  border-color: var(--color-text-muted);
  color: var(--color-text);
}
/* currentColor: the header background can be the primary colour (the light default is), which would hide a primary outline. */
.site-lang > summary:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.site-lang-globe { flex-shrink: 0; }
.site-lang-flag { flex-shrink: 0; border-radius: 2px; box-shadow: 0 0 0 1px rgba(127, 127, 127, 0.35); }
.site-lang-menu {
  position: absolute;
  inset-inline-end: 0;
  top: calc(100% + 4px);
  margin: 0;
  padding: 0.25rem;
  list-style: none;
  min-width: 11rem;
  max-height: 60vh;
  overflow-y: auto;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  z-index: 30;
}
.site-lang-menu a {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.6rem;
  border-radius: 6px;
  color: var(--color-text);
  text-decoration: none;
  font-size: 0.875rem;
}
.site-lang-menu a:hover { background: var(--color-bg-secondary); }
.site-lang-menu a[aria-current="true"] { font-weight: 600; }

/* One hit target for every icon button in the header, so the row reads as a
   set rather than three buttons that each sized themselves from their own
   glyph and padding. The display property is deliberately not set here: each
   control owns its own show/hide across the mobile breakpoint. */
.site-header-right .theme-toggle,
.site-header-right .sidebar-toggle,
.site-header-right .space-picker-mobile-trigger {
  width: 32px;
  height: 32px;
  padding: 0;
  margin: 0;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  border-radius: 6px;
  color: inherit;
  cursor: pointer;
  flex-shrink: 0;
  line-height: 1;
}
.site-header-right .theme-toggle:hover,
.site-header-right .sidebar-toggle:hover,
.site-header-right .space-picker-mobile-trigger:hover {
  background: var(--color-bg-secondary);
  color: var(--color-text);
}

/* Theme toggle */
.theme-toggle {
  display: flex;
  margin-left: 6px;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  border-radius: 6px;
  padding: 0.375rem;
  cursor: pointer;
  color: inherit;
  flex-shrink: 0;
  line-height: 1;
}
.theme-toggle:hover { background: var(--color-bg-secondary); color: var(--color-text); }
/* Default: show moon (action = switch to dark) */
.theme-icon-light { display: none; }
/* Dark class active: show sun (action = switch to light) */
:root.dark .theme-icon-light, .dark .theme-icon-light { display: block; }
:root.dark .theme-icon-dark, .dark .theme-icon-dark { display: none; }
/* System dark, no explicit class: show sun */
@media (prefers-color-scheme: dark) {
  :root:not(.dark):not(.light) .theme-icon-light { display: block; }
  :root:not(.dark):not(.light) .theme-icon-dark { display: none; }
}
/* Light class explicitly set: always show moon, even in system dark */
:root.light .theme-icon-light { display: none !important; }
:root.light .theme-icon-dark { display: block !important; }

/* Space Tabs Bar */
.space-tabs-bar {
  z-index: 99;
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
}
.space-tabs-scroll {
  display: flex;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding: 0 1.5rem;
  gap: 0;
}
.space-tabs-scroll::-webkit-scrollbar { display: none; }
.space-tab {
  flex-shrink: 0;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-muted);
  text-decoration: none;
  white-space: nowrap;
  border-bottom: 2px solid transparent;
  transition: color 0.15s, border-color 0.15s;
}
.space-tab:hover {
  color: var(--color-text);
  text-decoration: none;
}
.space-tab--active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
  font-weight: 600;
}

/* Header Center (Search) */
.site-header-center {
  display: flex;
  justify-content: center;
  flex-shrink: 1;
  min-width: 0;
  width: 100%;
  max-width: 400px;
  position: relative;
  z-index: 1;
}
/* When search is active, stack above space switcher so results are usable */
.site-header-center:has(.site-search:focus-within),
.site-header-center:has(.site-search-results.open) {
  z-index: 50;
}

/* Search */
.site-search {
  position: relative;
  width: 100%;
}
.home-search {
  max-width: 480px;
  margin: 1.5rem auto 0;
}
.site-search-input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  font-family: inherit;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-bg);
  color: var(--color-text);
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.home-search .site-search-input {
  padding: 0.75rem 1rem;
  font-size: 0.9375rem;
  border-radius: 10px;
}
.site-search-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-light);
}
.site-search-input::placeholder { color: var(--color-text-light); }
.site-search-results {
  display: none;
  position: absolute;
  top: calc(100% + 6px);
  /* Wider than the header's search column, centred under it. \`translate\`, not \`transform\`, so
     the panel's entrance animation (which sets transform) does not undo the centring. */
  left: 50%;
  translate: -50% 0;
  width: min(640px, calc(100vw - 24px));
  max-height: min(72vh, 600px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0.375rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(0,0,0,0.14), 0 2px 6px rgba(0,0,0,0.06);
  transform-origin: top center;
  z-index: 200;
}
.site-search-results.open { display: block; }
.site-search-result {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  padding: 0.5rem 0.625rem;
  font-size: 0.875rem;
  color: var(--color-text);
  text-decoration: none;
  border-radius: 8px;
  scroll-margin: 0.375rem;
  transition: background-color var(--cap-dur-fast) var(--cap-ease-standard);
}
.site-search-result:hover,
.site-search-result--active {
  background: var(--color-primary-light);
  text-decoration: none;
}
.site-search-result--active { box-shadow: inset 0 0 0 1px var(--color-primary); }
.site-search-result-text {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  gap: 0.125rem;
}
.site-search-result-title {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* The matched section, under its page title: "› Section heading". */
.site-search-result-section {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.site-search-result-section::before {
  content: '\\203A\\00A0';
  color: var(--color-text-light);
}
.site-search-result-snippet {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--color-text-muted);
}
.site-search-results mark {
  background: rgba(250, 204, 21, 0.35);
  background: color-mix(in srgb, var(--color-primary) 18%, transparent);
  color: inherit;
  border-radius: 3px;
  padding: 0 1px;
}
/* Avatar and space name share one line under the page title. */
.site-search-result-space {
  display: flex;
  align-items: center;
  gap: 0.3125rem;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  min-width: 0;
}
.site-search-result-space > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.site-search-result-space .space-avatar { --space-avatar-size: 14px; }

/* Space rows lead with a larger avatar and sit above the page results. */
.site-search-result--space { align-items: center; }
.site-search-result--space .space-avatar { --space-avatar-size: 26px; }
.site-search-result--space + .site-search-result:not(.site-search-result--space) {
  margin-top: 0.25rem;
  position: relative;
}
.site-search-result--space + .site-search-result:not(.site-search-result--space)::before {
  content: '';
  position: absolute;
  top: -0.1875rem;
  left: 0.625rem;
  right: 0.625rem;
  border-top: 1px solid var(--color-border);
}
.site-search-empty {
  padding: 1rem 0.75rem;
  font-size: 0.875rem;
  color: var(--color-text-muted);
  text-align: center;
}

/* Mobile search: the header column is hidden under 780px, so a magnifier opens it as a bar. */
.site-search-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  flex-shrink: 0;
}
.site-search-toggle:hover { background: rgba(127,127,127,0.12); }

/* Live search macro: a search box in page content. Default is an input plus a grey icon button;
   large is one full-width input with the magnifier inside. The results drop down from its left
   edge rather than centring under it like the header's. */
.site-search.c-macro--livesearch {
  display: inline-flex;
  align-items: stretch;
  gap: 0.375rem;
  width: min(100%, 22rem);
  vertical-align: middle;
}
.site-search.c-macro--livesearch-large { display: flex; width: 100%; }
.c-macro-livesearch-field { position: relative; display: block; flex: 1; min-width: 0; }
.c-macro--livesearch-large .site-search-input { padding-left: 2rem; }
.c-macro-livesearch-icon {
  position: absolute;
  top: 50%;
  left: 0.625rem;
  translate: 0 -50%;
  display: flex;
  color: var(--color-text-light);
  pointer-events: none;
}
.c-macro-livesearch-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.25rem;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: rgba(127,127,127,0.12);
  color: var(--color-text);
  cursor: pointer;
}
.c-macro-livesearch-button:hover { background: rgba(127,127,127,0.2); }
.c-macro-livesearch-button:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
.site-search.c-macro--livesearch .site-search-results {
  left: 0;
  right: auto;
  translate: none;
  width: min(26rem, calc(100vw - 32px));
  max-width: 100%;
  min-width: 0;
  max-height: min(60vh, 480px);
  z-index: 20;
}
.site-search-result-icon {
  display: flex;
  flex-shrink: 0;
  padding-top: 0.125rem;
  color: var(--color-text-muted);
}
.site-search-result--more {
  margin-top: 0.25rem;
  border-top: 1px solid var(--color-border);
  border-radius: 0 0 8px 8px;
  color: var(--color-text-muted);
}
.site-search-result--more .site-search-result-title { font-weight: 500; }
/* The box sits in .article-body, whose link colour and hover underline outrank the plain
   result rules above; the header dropdown is outside it and needs none of this. */
.article-body .c-macro--livesearch a.site-search-result,
.article-body .c-macro--livesearch a.site-search-result:hover { color: var(--color-text); text-decoration: none; }
.article-body .c-macro--livesearch a.site-search-result--more { color: var(--color-text-muted); }
@media (max-width: 780px) {
  .site-search.c-macro--livesearch { width: 100%; }
}

/* Header Links */
.header-links {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.header-link {
  font-size: 0.875rem;
  font-weight: 600;
  color: inherit;
  text-decoration: none;
  white-space: nowrap;
}
.header-link:hover {
  opacity: 0.7;
  text-decoration: none;
}

/* Space Switcher */
.space-switcher {
  position: relative;
  flex-shrink: 0;
  min-width: 0;
}

.space-switcher-btn {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  background: none;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 0.375rem 0.75rem;
  font-size: 0.875rem;
  color: inherit;
  cursor: pointer;
  font-family: inherit;
  max-width: 100%;
}
.space-switcher-btn:hover { background: var(--color-bg-secondary); }

.space-switcher-btn-text {
  display: inline-block;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.space-switcher-chevron {
  flex-shrink: 0;
}

.space-switcher-dropdown {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 4px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  min-width: 200px;
  max-width: min(280px, calc(100vw - 2rem));
  z-index: 120;
  overflow: hidden;
}

.space-switcher.open .space-switcher-dropdown { display: block; }

.space-switcher-dropdown a {
  display: block;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: var(--color-text);
  text-decoration: none;
  transition: background 0.1s;
}
.space-switcher-dropdown a:hover { background: var(--color-bg-secondary); text-decoration: none; }
.space-switcher-dropdown a.space-switcher-item--active { font-weight: 600; color: var(--color-primary); }

/* Grouped switcher sections (single level — groups never nest) */
.space-switcher-group + .space-switcher-group,
.space-switcher-dropdown > a + .space-switcher-group {
  border-top: 1px solid var(--color-border);
}
.space-switcher-group-label {
  padding: 0.5rem 0.75rem 0.25rem;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

/* ======================================================================
   Space Avatars
   Shared by the switcher, tabs bar, sidebar card and picker.
   The initials chip is always painted; the <img> stacks on top and removes
   itself via onerror, so a missing icon file degrades to the chip rather
   than a broken-image glyph.
   ====================================================================== */
.space-avatar {
  position: relative;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--space-avatar-size, 20px);
  height: var(--space-avatar-size, 20px);
  border-radius: 5px;
  overflow: hidden;
  background: hsl(var(--space-avatar-hue, 210) 65% 92%);
  color: hsl(var(--space-avatar-hue, 210) 55% 30%);
  font-size: calc(var(--space-avatar-size, 20px) * 0.42);
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.01em;
  user-select: none;
}
.dark .space-avatar {
  background: hsl(var(--space-avatar-hue, 210) 40% 26%);
  color: hsl(var(--space-avatar-hue, 210) 70% 88%);
}
.space-avatar-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Avatar sizing per surface */
.space-switcher .space-avatar,
.space-tab .space-avatar { --space-avatar-size: 18px; }
.space-card-nav .space-avatar { --space-avatar-size: 28px; }
.space-picker-item .space-avatar { --space-avatar-size: 24px; }

/* Switcher rows and tabs keep their original display mode so sites that don't
   opt into avatars render exactly as before. The avatar aligns inline instead
   of switching those anchors to flex. */
.space-switcher-dropdown a > .space-avatar,
.space-tab > .space-avatar {
  vertical-align: -0.3em;
  margin-right: 0.5rem;
}

/* Tabs bar group clusters — the bar stays one scrolling line by design */
.space-tabs-group {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}
.space-tabs-group::before {
  content: '';
  align-self: center;
  width: 1px;
  height: 1rem;
  margin: 0 0.75rem;
  background: var(--color-border);
}
.space-tabs-scroll > .space-tabs-group:first-child::before { display: none; }
.space-tabs-group-label {
  flex-shrink: 0;
  padding-right: 0.5rem;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  white-space: nowrap;
}

/* ======================================================================
   Sidebar Space Card + Picker  (nav style: sidebar)
   ====================================================================== */

/* The sidebar owns the scroll today. With a pinned card it becomes a flex
   column so the card stays put and only the page tree scrolls. */
.site-sidebar--with-space-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.site-sidebar--with-space-card .sidebar-inner {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  /* The card already supplies the top spacing. sidebar-inner's own 1rem top
     padding would stack on the card's bottom margin and open a visible gap
     between the card and the first page in the tree. */
  padding-top: 0;
}

.space-card-nav {
  flex: none;
  display: flex;
  align-items: center;
  gap: 0.625rem;
  width: calc(100% - 1.5rem);
  margin: 0.75rem 0.75rem 0.5rem;
  padding: 0.5rem 0.625rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  font-family: inherit;
  font-size: 0.875rem;
  color: var(--color-text);
  text-align: left;
  cursor: pointer;
  transition: background 0.12s, border-color 0.12s;
}
.space-card-nav--static { cursor: default; }
/* Read by screen readers, not drawn: names a control without an aria-label. */
.site-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.space-card-nav:not(.space-card-nav--static):hover {
  background: var(--color-bg-secondary);
  border-color: var(--color-text-muted);
}
.space-card-nav-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
  gap: 0.0625rem;
}
.space-card-nav-name {
  font-weight: 600;
  line-height: 1.25;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* Space description subtitle. Clamped to one line — descriptions are free text and
   a long one would otherwise push the card taller than the avatar beside it. */
.space-card-nav-meta {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  line-height: 1.25;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* Collapse the row when the space has no description (or before hydration) so the
   card doesn't reserve an empty second line. */
.space-card-nav-meta:empty { display: none; }
.space-card-nav-chevron {
  flex-shrink: 0;
  color: var(--color-text-muted);
  transition: transform 0.15s;
}
.space-card-nav[aria-expanded='true'] .space-card-nav-chevron { transform: rotate(180deg); }

/* Panel is positioned from JS against the card. It lives at <body> level
   because .site-sidebar is an overflow container and would clip it. */
.space-picker {
  position: fixed;
  z-index: 200;
  display: flex;
  flex-direction: column;
  width: 300px;
  max-width: calc(100vw - 2rem);
  max-height: min(420px, calc(100vh - 6rem));
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.16);
  overflow: hidden;
}
.space-picker[hidden] { display: none; }

.space-picker-search {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex: none;
  padding: 0.625rem 0.75rem;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-muted);
}
.space-picker-input {
  flex: 1;
  min-width: 0;
  border: none;
  background: none;
  outline: none;
  font-family: inherit;
  font-size: 0.875rem;
  color: var(--color-text);
}
.space-picker-input::placeholder { color: var(--color-text-muted); }

.space-picker-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0.25rem;
}
.space-picker-group[hidden] { display: none; }
.space-picker-group + .space-picker-group { border-top: 1px solid var(--color-border); }
.space-picker-group-label {
  padding: 0.5rem 0.5rem 0.25rem;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}
.space-picker-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4375rem 0.5rem;
  border-radius: 6px;
  color: var(--color-text);
  text-decoration: none;
}
.space-picker-item[hidden] { display: none; }
.space-picker-item:hover,
.space-picker-item.space-picker-item--highlight {
  background: var(--color-bg-secondary);
  text-decoration: none;
}
.space-picker-item--active .space-picker-item-name { color: var(--color-primary); font-weight: 600; }
.space-picker-item-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 0.0625rem;
}
.space-picker-item-name {
  font-size: 0.875rem;
  line-height: 1.25;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.space-picker-item-meta {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  line-height: 1.25;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.space-picker-item-meta:empty { display: none; }
.space-picker-empty {
  padding: 1rem 0.75rem;
  font-size: 0.875rem;
  color: var(--color-text-muted);
  text-align: center;
}
.space-picker-empty[hidden] { display: none; }

/* Desktop hides the header trigger — the sidebar card is always visible there.
   The mobile breakpoint below re-shows it. */
.space-picker-mobile-trigger {
  display: none;
  --space-avatar-size: 20px;
}

/* ======================================================================
   Homepage
   ====================================================================== */
/* The homepage scrolls on the document. Overflow on .home-content put the
   scrollbar on the centred max-width box, inset from the viewport edge. */
html:has(body.page-home) {
  height: auto;
  min-height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
}
body.page-home {
  height: auto;
  min-height: 100%;
  overflow: visible;
}
.home-content {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 3rem 2rem;
  flex: 1 0 auto;
  box-sizing: border-box;
}

.home-hero {
  text-align: center;
  margin-bottom: 3rem;
}

.home-hero h1 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.home-description {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  max-width: 500px;
  margin: 0 auto;
}

.space-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 340px));
  justify-content: center;
  gap: 1rem;
  max-width: 100%;
  margin-bottom: 2.5rem;
}

/* Homepage group sections — only rendered when spaceGroups are configured */
.space-group + .space-group { margin-top: 2.5rem; }
.space-group-title {
  margin: 0 0 1rem;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  text-align: center;
}

.space-card {
  display: flex;
  align-items: flex-start;
  min-width: 0;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  text-decoration: none;
  color: var(--color-text);
  transition: border-color 0.15s, box-shadow 0.15s;
}
.space-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(37,99,235,0.08);
  text-decoration: none;
}

.space-card-icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  background: var(--color-primary-light);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
}

.space-card-body { min-width: 0; }
.space-card-title { font-size: 0.9375rem; font-weight: 600; margin: 0; }
.space-card-meta {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-top: 0.25rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* A space with no description gets no subtitle row at all, rather than a gap. */
.space-card-meta:empty { display: none; }

/* ======================================================================
   Page Layout: Sidebar | Content | TOC
   ====================================================================== */
.site-layout {
  display: grid;
  grid-template-columns: clamp(var(--sidebar-width), 18vw, 380px) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.site-layout:not(.site-layout--no-toc) {
  grid-template-columns: clamp(var(--sidebar-width), 18vw, 380px) minmax(0, 1fr) clamp(var(--toc-width), 14vw, 300px);
}

.site-sidebar {
  border-right: 1px solid var(--color-border);
  background: var(--color-sidebar-bg, var(--color-bg-secondary));
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
}

.sidebar-inner {
  padding: 1rem 0;
}



.site-main {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  min-height: 0;
  min-width: 0;
  overflow-y: auto;
  overflow-x: hidden;
  /* Only contain vertical overscroll — containing the x-axis blocks the
     macOS two-finger back/forward swipe gesture over the content panel. */
  overscroll-behavior-y: contain;
}

.site-main-inner {
  width: min(100%, var(--content-max-width));
  max-width: var(--content-max-width);
  flex-shrink: 0;
  padding: 2rem 2.5rem 4rem;
  box-sizing: border-box;
  min-width: 0;
}

.site-toc {
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  border-left: 1px solid var(--color-border);
}

.toc-inner {
  padding: 1.5rem 1rem;
}

.toc-title {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
  margin-bottom: 0.75rem;
}

.toc-item {
  display: block;
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  color: var(--color-text-muted);
  text-decoration: none;
  border-left: 2px solid transparent;
  transition: color 0.15s, border-color 0.15s;
}
.toc-item:hover { color: var(--color-text); text-decoration: none; }
.toc-item--active { color: var(--color-primary); border-left-color: var(--color-primary); }

/* Child pages macro. The macro's excerptType param adds the summary line under each
   title; without it the card is title-only, exactly as it rendered before. */
/* The children macro's cards are styled once, further down under "Children macro". They used to
   be declared here as well, and the two blocks disagreed about layout: this one said display
   block, the later one said a row flex, and the later one won - which is why excerpts rendered
   beside their titles instead of underneath. Keep a single definition.
   No backticks in this file: every rule here lives inside a template literal. */

/* Cards in dark mode. The renderer emits both pairs as custom properties per card, because a
   static page cannot re-render when the reader switches theme. !important is required and not
   laziness: the colours are inline styles, which otherwise beat any stylesheet rule. Each var
   falls back to the authored light value, so a card whose colour could not be derived (a CSS
   keyword, a gradient) is left exactly as the author set it. */
@media (prefers-color-scheme: dark) {
  :root:not(.light) .c-macro-cards__body {
    background-color: var(--cc-bg-dark, var(--cc-bg)) !important;
    color: var(--cc-fg-dark, var(--cc-fg)) !important;
  }
}
:root.dark .c-macro-cards__body,
.dark .c-macro-cards__body {
  background-color: var(--cc-bg-dark, var(--cc-bg)) !important;
  color: var(--cc-fg-dark, var(--cc-fg)) !important;
}
.toc-item--h3 { padding-left: 1rem; }
.toc-item--h4 { padding-left: 2rem; }
.toc-item--h5 { padding-left: 3rem; }
.toc-item--h6 { padding-left: 4rem; }

/* ======================================================================
   Page Tree (Sidebar)
   ====================================================================== */
.page-tree {
  list-style: none;
  margin: 0;
  padding: 0;
}

.page-tree .page-tree {
  /* nested */
}

.page-tree-item {
  list-style: none;
}

.page-tree-item-row {
  display: flex;
  align-items: center;
  gap: 0.125rem;
  padding: 0.25rem 0.75rem;
}

.page-tree-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  color: var(--color-text-muted);
  transition: transform 0.15s, background 0.1s;
}
.page-tree-toggle:hover { background: var(--color-border); }

.page-tree-item--parent > .page-tree-item-row > .page-tree-toggle.expanded {
  transform: rotate(90deg);
}

.page-tree-toggle-spacer {
  width: 20px;
  flex-shrink: 0;
}

.page-tree-link {
  font-size: 0.875rem;
  color: var(--color-text);
  text-decoration: none;
  padding: 0.125rem 0.25rem;
  border-radius: 4px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.page-tree-link:hover { color: var(--color-primary); text-decoration: none; }
.page-tree-link--active {
  color: var(--color-primary);
  font-weight: 600;
  background: var(--color-primary-light);
}
.page-tree-link--folder {
  cursor: pointer;
  font-weight: 600;
  color: var(--color-text-muted);
}

.page-tree-children {
  list-style: none;
  margin: 0;
  padding: 0 0 0 1rem;
  display: none;
}
.page-tree-children--expanded {
  display: block;
}

/* ======================================================================
   Content Typography
   ====================================================================== */
.article-body {
  min-width: 0;
  max-width: 100%;
  overflow-wrap: break-word;
}

.article-body :is(.c-macro, .macro-diagram, .embed-container, .layout-section) {
  max-width: 100%;
}

.article-body h1 { font-size: 2rem; margin-top: 0; margin-bottom: 0.5rem; line-height: 1.3; }

/* Page toolbar: actions bar below h1 */
.ai-toolbar {
  display: flex;
  align-items: center;
  /* Wrap instead of overflowing off-screen on narrow viewports. */
  flex-wrap: wrap;
  gap: 0.25rem;
  row-gap: 0.35rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}
/* Byline metadata (author + date) sits at the left of the toolbar row */
.page-byline-meta {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-right: 0.5rem;
  color: var(--color-text-muted);
  white-space: nowrap;
}
/* Keep each phrase intact ("3 days ago") even when the group wraps. */
.page-byline-author,
.page-byline-date {
  white-space: nowrap;
}
.page-byline-sep {
  opacity: 0.5;
}
.page-byline-date {
  cursor: default;
}
.page-byline-date time {
  border-bottom: 1px dotted var(--color-border);
}
.ai-toolbar-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.5rem;
  border: none;
  border-radius: 4px;
  background: none;
  color: var(--color-text-muted);
  font: inherit;
  font-size: 0.8125rem;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.15s, background 0.15s;
}
.ai-toolbar-btn:hover {
  color: var(--color-primary);
  background: var(--color-bg-secondary);
  text-decoration: none;
}
/* Override .article-body a link color for toolbar buttons */
.article-body a.ai-toolbar-btn { color: var(--color-text-muted); }
.article-body a.ai-toolbar-btn:hover { color: var(--color-primary); }
.ai-toolbar-btn svg { flex-shrink: 0; }
/* Promoted "Open in Confluence" button. Soft accent fill rather than a solid one: the accent
   token is a pale blue in dark mode, where white label text would fall under contrast. Both
   tokens are restated per theme, so the pair follows the site accent automatically. */
.ai-toolbar-btn--primary,
.article-body a.ai-toolbar-btn--primary {
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-weight: 600;
}
.ai-toolbar-btn--primary:hover,
.article-body a.ai-toolbar-btn--primary:hover {
  background: color-mix(in srgb, var(--color-primary-light) 80%, var(--color-primary));
  color: var(--color-primary);
}
.ai-toolbar-more {
  position: relative;
  margin-left: auto;
}
.ai-toolbar-dropdown {
  display: none;
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  z-index: 50;
  min-width: 200px;
  padding: 0.25rem 0;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.1);
}
.ai-toolbar-more.open .ai-toolbar-dropdown { display: block; }
.ai-toolbar-dropdown-item {
  display: block;
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: none;
  background: none;
  color: var(--color-text);
  font: inherit;
  font-size: 0.8125rem;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.1s;
}
.ai-toolbar-dropdown-item:hover {
  background: var(--color-bg-secondary);
  text-decoration: none;
  color: var(--color-text);
}
/* Override .article-body a link color for dropdown items — keep all items consistent */
.article-body .ai-toolbar-dropdown-item,
.article-body .ai-toolbar-dropdown-item:hover {
  color: var(--color-text);
  text-decoration: none;
}
.ai-toolbar-dropdown hr.ai-toolbar-divider {
  margin: 0.25rem 0;
  border: none;
  border-top: 1px solid var(--color-border);
}

/* Toast notification */
.ai-toast {
  position: fixed;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  z-index: 9999;
  padding: 0.5rem 1rem;
  background: var(--color-text);
  color: var(--color-bg);
  border-radius: 8px;
  font-size: 0.8125rem;
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
  opacity: 0;
  transition: opacity 0.3s, transform 0.3s;
  pointer-events: none;
}
.ai-toast--visible {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.article-body h2 { font-size: 1.5rem; margin-top: 2rem; margin-bottom: 0.5em; line-height: 1.3; }
.article-body h3 { font-size: 1.25rem; margin-top: 1.5em; margin-bottom: 0.5em; line-height: 1.3; }
.article-body h4 { font-size: 1.125rem; margin-top: 1.5em; margin-bottom: 0.5em; line-height: 1.3; }
.article-body h5 { font-size: 1rem; margin-top: 1.5em; margin-bottom: 0.5em; line-height: 1.3; }
.article-body h6 { font-size: 0.875rem; margin-top: 1.5em; margin-bottom: 0.5em; line-height: 1.3; }

.article-body p { margin-bottom: 1em; }
.article-body td p,
.article-body th p,
.article-body li > p,
.article-body .site-panel p { margin-bottom: 0.25em; }
.article-body td p:last-child,
.article-body th p:last-child,
.article-body li > p:last-child,
.article-body .site-panel p:last-child { margin-bottom: 0; }

.article-body a { color: var(--color-link, var(--color-primary)); text-decoration: none; transition: color 0.15s; }
.article-body a:hover { color: color-mix(in srgb, var(--color-link, var(--color-primary)) 80%, black); text-decoration: underline; }

.article-body ul { margin: 0.5em 0 1em 1.5em; list-style-type: disc; }
.article-body ol { margin: 0.5em 0 1em 1.5em; list-style-type: decimal; }
.article-body ul ul { list-style-type: circle; }
.article-body ul ul ul { list-style-type: square; }
.article-body li { margin-bottom: 0.25em; }

/* Wide tables scroll horizontally inside the content column, not the whole page */
.table-scroll-wrap,
.article-body .overflow-x-auto {
  display: block;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  -webkit-overflow-scrolling: touch;
  margin: 1.25em 0;
  border: 1px solid var(--color-border);
  border-radius: 8px;
}

/* The table fills the content column and cell text wraps inside it. It is NOT
   width: max-content: that sizes every column to its longest line, so prose
   cells never wrap and even a two-column table scrolled sideways. Auto layout
   still cannot shrink a column below the cell min-width below, so a table with
   enough columns to overflow the column falls back to scrolling in the wrapper. */
.table-scroll-wrap > table,
.article-body .overflow-x-auto > table {
  width: 100%;
  max-width: 100%;
  border-collapse: collapse;
  margin: 0;
  border: 0;
  border-radius: 0;
  overflow: visible;
}

.article-body th, .article-body td {
  border: 1px solid var(--color-border);
  padding: 0.625rem 0.875rem;
  text-align: left;
  /* Cells default to vertical-align: middle (inherited from the table), which
     floats a short cell to the middle of a tall row. Content starts top-left. */
  vertical-align: top;
  font-size: 0.9375rem;
  /* Long words and URLs wrap instead of forcing the column wider than the page. */
  overflow-wrap: break-word;
  /* Floor for auto table layout: below this the wrapper scrolls rather than
     squashing a many-column table into unreadable slivers. */
  min-width: 5rem;
}

/* Confluence wraps every cell's text in <p>; its block margins would otherwise
   pad the top and bottom of each cell now that content is top-aligned. */
.article-body th > p:first-child, .article-body td > p:first-child { margin-top: 0; }
.article-body th > p:last-child, .article-body td > p:last-child { margin-bottom: 0; }

.article-body th {
  background: var(--color-bg-secondary);
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}
/* Small caps styling only for a header ROW. A header COLUMN holds row labels ("Target date"),
   and uppercasing those turned a two-column form into a wall of capitals. */
.article-body tr:first-child > th {
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

/* Authored column widths (colgroup from the editor's colwidth). Fixed layout makes the browser
   honour them instead of re-deriving widths from content, which is what pushed a narrow label
   column to two thirds of the table. The wrapper still scrolls when the floor is hit. */
.table-scroll-wrap > table.table--sized { table-layout: fixed; }

.article-body tr:hover td { background: rgba(0,0,0,0.015); }

.article-body code {
  font-family: var(--font-mono);
  background: var(--color-code-bg);
  padding: 0.15em 0.4em;
  border-radius: 4px;
  font-size: 0.875em;
}

.article-body pre {
  background: #1e293b;
  color: #e2e8f0;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  overflow-x: auto;
  margin: 1.25em 0;
  border: 1px solid rgba(0,0,0,0.1);
}

.article-body pre code {
  background: none;
  padding: 0;
  font-size: 0.85rem;
  line-height: 1.6;
  color: inherit;
}

.article-body blockquote {
  border-left: 3px solid var(--color-primary);
  padding: 0.75em 1.25em;
  margin: 1.25em 0;
  color: var(--color-text-muted);
  background: var(--color-bg-secondary);
  border-radius: 0 6px 6px 0;
}
.article-body blockquote p:last-child { margin-bottom: 0; }

.article-body hr {
  border: none;
  border-top: 1px solid var(--color-border);
  margin: 2.5em 0;
}

.article-body img { max-width: 100%; height: auto; border-radius: 4px; }
.article-body img.media-image,
.macro-diagram:not(.macro-diagram--drawio) img { cursor: zoom-in; }

/* Panels — Atlassian-style with icon area */
.site-panel {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  margin: 1em 0;
  border-left: 4px solid;
  font-size: 0.9375rem;
  line-height: 1.6;
}
.site-panel__icon {
  flex-shrink: 0;
  font-size: 1.1rem;
  line-height: 1.6;
}
.site-panel__body {
  flex: 1;
  min-width: 0;
}
.site-panel__body > *:last-child { margin-bottom: 0; }

.site-panel--info    { background: var(--color-panel-info); border-color: #0065FF; }
.site-panel--note    { background: var(--color-panel-note); border-color: #6554C0; }
.site-panel--warning { background: var(--color-panel-warning); border-color: #FFAB00; }
.site-panel--error   { background: var(--color-panel-error); border-color: #DE350B; }
.site-panel--success { background: var(--color-panel-success); border-color: #36B37E; }
.site-panel--custom  { border-color: transparent; }
.site-panel--custom:not([style*="background"]) { background: var(--color-bg-secondary); }

/* Authored colours in dark mode. ADF stores only Confluence's LIGHT swatch, so the converter
   emits its dark-palette counterpart as a custom property next to the inline light value
   (panels, table cells, text colour, highlights). !important is required: the light value is
   an inline style. Elements with no counterpart (already dark-safe) carry no property and keep
   the authored colour. */
@media (prefers-color-scheme: dark) {
  :root:not(.light) [style*="--panel-bg-dark"] { background: var(--panel-bg-dark) !important; }
  :root:not(.light) [style*="--cell-bg-dark"] { background: var(--cell-bg-dark) !important; }
  :root:not(.light) [style*="--hl-dark"] { background-color: var(--hl-dark) !important; }
  :root:not(.light) [style*="--tc-dark"] { color: var(--tc-dark) !important; }
}
:root.dark [style*="--panel-bg-dark"], .dark [style*="--panel-bg-dark"] { background: var(--panel-bg-dark) !important; }
:root.dark [style*="--cell-bg-dark"], .dark [style*="--cell-bg-dark"] { background: var(--cell-bg-dark) !important; }
:root.dark [style*="--hl-dark"], .dark [style*="--hl-dark"] { background-color: var(--hl-dark) !important; }
:root.dark [style*="--tc-dark"], .dark [style*="--tc-dark"] { color: var(--tc-dark) !important; }

.text-highlight { border-radius: 2px; padding: 0 1px; }
/* Links on an authored dark surface: the theme's link blue disappears on the bolder swatches
   (blue on #0055cc), so links there take a pale tint of the text colour and an underline. */
@media (prefers-color-scheme: dark) {
  :root:not(.light) [style*="--panel-bg-dark"] a:not(.inline-card),
  :root:not(.light) [style*="--cell-bg-dark"] a:not(.inline-card) { color: #cce0ff; text-decoration: underline; }
}
:root.dark [style*="--panel-bg-dark"] a:not(.inline-card),
.dark [style*="--panel-bg-dark"] a:not(.inline-card),
:root.dark [style*="--cell-bg-dark"] a:not(.inline-card),
.dark [style*="--cell-bg-dark"] a:not(.inline-card) { color: #cce0ff; text-decoration: underline; }
/* Header cells on an authored swatch: the muted header grey is unreadable on the bolder dark
   counterparts (#94a3b8 on #0055cc), so they take the body text colour instead. */
@media (prefers-color-scheme: dark) {
  :root:not(.light) th[style*="--cell-bg-dark"] { color: var(--color-text); }
}
:root.dark th[style*="--cell-bg-dark"], .dark th[style*="--cell-bg-dark"] { color: var(--color-text); }

/* Lists inside panels */
.site-panel ol,
.site-panel ul {
  padding-left: 1.75em;
  margin: 0.5em 0 1em 0;
  list-style-position: outside;
}
.site-panel ol { padding-left: 2em; }
.site-panel li { margin-bottom: 0.25em; }
.site-panel p { margin-bottom: 0.25em; }
.site-panel p:last-child { margin-bottom: 0; }

/* Inline elements */
.mention {
  background: #dbeafe;
  color: #1d4ed8;
  padding: 0.1em 0.4em;
  border-radius: 20px;
  font-weight: 500;
  font-size: 0.9em;
  white-space: nowrap;
}

.task-list, .decision-list { list-style: none; margin-left: 0; padding-left: 0; }
.task-item { padding: 0.375em 0; display: flex; align-items: flex-start; gap: 0.5em; }
.decision-item { padding: 0.375em 0; display: flex; align-items: flex-start; gap: 0.5em; }
.task-item input[type="checkbox"] {
  margin-top: 0.3em;
  width: 16px;
  height: 16px;
  accent-color: var(--color-primary);
  flex-shrink: 0;
}
.decision-item::before { content: "→"; color: var(--color-primary); font-weight: 600; margin-right: 0.25em; }

.media-single { margin: 1em 0; max-width: 100%; }
.media-single--center { text-align: center; margin-left: auto; margin-right: auto; }
.media-single--left { text-align: left; }
.media-single--right { text-align: right; margin-left: auto; }
.media-single[data-border] .media-image { border-style: solid; }
figure.media-single figcaption { font-size: 0.875rem; color: var(--color-text-muted); margin-top: 0.5rem; }
.media { padding: 1rem; background: var(--color-code-bg); border-radius: 4px; text-align: center; color: var(--color-text-muted); }
.media-image { max-width: 100%; height: auto; border-radius: 4px; display: inline-block; }
@keyframes img-skeleton { 0%,100%{opacity:.55} 50%{opacity:.85} }
.media-image[width][height] { content-visibility: auto; }
.media-image[width][height]:not([src]) { display: inline-block; background: var(--color-code-bg); animation: img-skeleton 1.5s ease-in-out infinite; }
.extension { padding: 0.75rem 1rem; background: var(--color-code-bg); border-radius: 4px; margin: 1em 0; color: var(--color-text-muted); font-style: italic; }
.bodied-extension .extension-title { font-weight: 600; margin-bottom: 0.5rem; font-style: italic; }
.inline-extension { display: inline; margin: 0; padding: 0.15em 0.35em; font-size: 0.9em; }

/* Children macro. The card stacks: title, then excerpt underneath. The column direction is
   load-bearing - the default row direction puts the excerpt beside the title, which reads as
   two columns of unrelated text once excerpts are switched on. Gap is 0 because the excerpt
   carries its own top margin, and align-items start stops a short title being centred against
   a three-line excerpt. */
.children-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 0.75rem; margin: 1em 0; }
.children-card { display: flex; flex-direction: column; align-items: start; gap: 0; padding: 0.75rem 1rem; border: 1px solid var(--color-border); border-radius: 8px; text-decoration: none; color: var(--color-text); transition: border-color 0.15s, background 0.15s; }
.children-card:hover { border-color: var(--color-primary); background: var(--color-primary-light); text-decoration: none; }
.children-card-title { display: block; font-size: 0.9375rem; font-weight: 600; color: var(--color-primary); }
.children-card-excerpt { display: block; margin-top: 4px; font-size: 0.9em; line-height: 1.45; color: var(--color-text-muted); }
/* Hover underlines the title only. text-decoration on the anchor paints through
   the excerpt as well, and .article-body a:hover outranks .children-card:hover,
   so the anchor stays undecorated and the underline sits on the title span. */
.article-body a.children-card:hover,
.article-body a.children-card:hover .children-card-excerpt { text-decoration: none; }
.article-body a.children-card:hover .children-card-title { text-decoration: underline; }

/* Attachment cards (non-image file downloads embedded in pages) */
.attachment-card { display: inline-flex; align-items: center; gap: 0.625rem; padding: 0.5rem 0.75rem; margin: 0.25rem 0; border: 1px solid var(--color-border); border-radius: 8px; background: var(--color-bg); text-decoration: none; color: var(--color-text); transition: border-color 0.15s, background 0.15s; max-width: 100%; }
.attachment-card:hover { border-color: var(--color-primary); background: var(--color-primary-light); text-decoration: none; }
.attachment-card-icon { font-size: 1rem; line-height: 1; opacity: 0.7; }
.attachment-card-name { font-size: 0.9375rem; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.attachment-card-ext { font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.04em; padding: 0.125rem 0.375rem; border-radius: 4px; background: var(--color-primary-light); color: var(--color-primary); flex-shrink: 0; }
.attachment-card--inline { display: inline-flex; vertical-align: middle; margin: 0 0.15em; padding: 0.15rem 0.4rem; font-size: 0.875rem; }
.attachment-card--inline .attachment-card-ext { font-size: 0.625rem; padding: 0 0.25rem; }
.attachment-card--unsupported { border-style: dashed; opacity: 0.65; cursor: not-allowed; pointer-events: none; }

.inline-card {
  word-break: break-all;
  color: var(--color-primary);
  text-decoration: none;
  padding: 0.1em 0.35em;
  background: var(--color-primary-light);
  border-radius: 4px;
  font-size: 0.9em;
  transition: background 0.15s;
}
.inline-card:hover { background: color-mix(in srgb, var(--color-primary-light) 80%, var(--color-primary)); text-decoration: none; }
/* A smart link to Confluence content this site does not publish (a template, another space, a
   restricted page). Shown as its title, not a dead link to the tenant. */
.inline-card--unpublished,
.inline-card--unpublished:hover {
  color: var(--color-text-muted);
  background: var(--color-bg-secondary);
  cursor: default;
}

/* Status lozenges (Confluence ADF status inline element) */
.status {
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: 3px;
  font-size: 11px;
  line-height: 16px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  vertical-align: baseline;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.status--bold { font-weight: 700; }
.status--subtle { font-weight: 600; }
.status-neutral { background: #dfe1e6; color: #42526e; border-color: #c1c7d0; }
.status-purple { background: #eae6ff; color: #403294; border-color: #998dd9; }
.status-blue { background: #deebff; color: #0747a6; border-color: #4c9aff; }
.status-red { background: #ffebe6; color: #bf2600; border-color: #ff5630; }
.status-yellow { background: #fffae6; color: #974f0c; border-color: #ffab00; }
.status-green { background: #e3fcef; color: #006644; border-color: #36b37e; }

/* Lozenges in dark mode: the light chips above glare on a dark page. Same hue family as
   Confluence's own dark lozenges, a translucent fill under a light label. */
@media (prefers-color-scheme: dark) {
  :root:not(.light) .status-neutral { background: rgba(161,189,217,0.14); color: #c7d1db; border-color: #5d6b7a; }
  :root:not(.light) .status-purple { background: rgba(153,141,217,0.2); color: #c4b8ff; border-color: #7f71c9; }
  :root:not(.light) .status-blue { background: rgba(76,154,255,0.2); color: #9cc7ff; border-color: #4c9aff; }
  :root:not(.light) .status-red { background: rgba(255,86,48,0.2); color: #ffa58f; border-color: #e5553b; }
  :root:not(.light) .status-yellow { background: rgba(255,171,0,0.18); color: #f8cf6f; border-color: #c98a00; }
  :root:not(.light) .status-green { background: rgba(54,179,126,0.2); color: #7ee2b8; border-color: #2e9c6d; }
}
:root.dark .status-neutral, .dark .status-neutral { background: rgba(161,189,217,0.14); color: #c7d1db; border-color: #5d6b7a; }
:root.dark .status-purple, .dark .status-purple { background: rgba(153,141,217,0.2); color: #c4b8ff; border-color: #7f71c9; }
:root.dark .status-blue, .dark .status-blue { background: rgba(76,154,255,0.2); color: #9cc7ff; border-color: #4c9aff; }
:root.dark .status-red, .dark .status-red { background: rgba(255,86,48,0.2); color: #ffa58f; border-color: #e5553b; }
:root.dark .status-yellow, .dark .status-yellow { background: rgba(255,171,0,0.18); color: #f8cf6f; border-color: #c98a00; }
:root.dark .status-green, .dark .status-green { background: rgba(54,179,126,0.2); color: #7ee2b8; border-color: #2e9c6d; }

/* Date */
.date {
  background: var(--color-code-bg);
  padding: 0.1em 0.35em;
  border-radius: 3px;
  font-size: 0.9em;
}

/* Block card */
.block-card {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 0.875rem 1rem;
  margin: 1.25em 0;
  transition: border-color 0.15s, box-shadow 0.15s;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.block-card:hover { border-color: var(--color-primary); box-shadow: 0 1px 4px rgba(37,99,235,0.08); }
.block-card a { word-break: break-all; color: var(--color-primary); text-decoration: none; }
.block-card a:hover { text-decoration: underline; }

/* Expand / Details */
.expand {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  margin: 1.25em 0;
  overflow: hidden;
}
.expand summary {
  padding: 0.875rem 1rem;
  cursor: pointer;
  font-weight: 500;
  user-select: none;
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.expand summary::before {
  content: "";
  display: inline-block;
  width: 0;
  height: 0;
  border-left: 5px solid var(--color-text-muted);
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  transition: transform 0.15s;
  flex-shrink: 0;
}
.expand[open] summary::before { transform: rotate(90deg); }
.expand summary::-webkit-details-marker { display: none; }
.expand summary:hover { background: var(--color-bg-secondary); }
.expand > :not(summary) { padding: 0 1rem 1rem; }
.nested-expand { margin: 0.5em 0; border-color: var(--color-border); }

/* Macro expand (Refined / Kolekti third-party expands) */
.c-macro.c-macro--expand {
  border: 1px solid var(--color-border, #e2e8f0);
  border-radius: 6px;
  margin: 1.25em 0;
  overflow: hidden;
}
.c-macro-expand__title {
  padding: 0.875rem 1rem;
  cursor: pointer;
  font-weight: 500;
  user-select: none;
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.c-macro-expand__title::before {
  content: "";
  display: inline-block;
  width: 0; height: 0;
  border-left: 5px solid var(--color-text-muted);
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  transition: transform 0.15s;
  flex-shrink: 0;
}
.c-macro--expand[open] .c-macro-expand__title::before { transform: rotate(90deg); }
.c-macro-expand__title::-webkit-details-marker { display: none; }
.c-macro-expand__title:hover { background: var(--color-bg-secondary, #f8fafc); }
.c-macro-expand__content { padding: 0 1rem 1rem; }

/* Layout sections */
.layout-section {
  display: flex;
  gap: 2rem;
  margin: 1.5em 0;
}
.layout-column {
  flex: 1;
  min-width: 0;
}

/* Embeds (YouTube etc.) */
.embed-container {
  position: relative;
  padding-bottom: 56.25%; /* 16:9 */
  height: 0;
  overflow: hidden;
  margin: 1.25em 0;
  border-radius: 8px;
  background: #000;
}
.embed-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

/* ======================================================================
   Macro Exports
   ====================================================================== */
.macro-image {
  margin: 1.25em 0;
  text-align: center;
}
.macro-image--left { text-align: left; }
.macro-image--center { text-align: center; }
.macro-image--right { text-align: right; }
.macro-image img { max-width: 100%; height: auto; border-radius: 4px; }
.macro-image-caption {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-top: 0.5rem;
  text-align: center;
}

.macro-diagram {
  margin: 1.25em 0;
  text-align: center;
  background: #fff;
  border-radius: 8px;
  padding: 0.75rem;
}
.macro-diagram img {
  max-width: 100%;
  height: auto;
  background: #fff;
}
.macro-diagram--drawio[data-diagram-xml] { cursor: pointer; }
.macro-diagram--bordered {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 1rem;
}

/* draw.io viewer modal */
.drawio-viewer-overlay {
  position: fixed; inset: 0; z-index: 10000;
  background: rgba(0,0,0,0.6); backdrop-filter: blur(2px);
  display: flex; align-items: center; justify-content: center;
  opacity: 0; transition: opacity 0.2s ease;
}
.drawio-viewer-overlay.visible { opacity: 1; }
.drawio-viewer-modal {
  width: 92vw; height: 90vh; max-width: 1600px;
  background: var(--color-bg, #fff); border-radius: 12px;
  display: flex; flex-direction: column; overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}
.drawio-viewer-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0.75rem 1rem; border-bottom: 1px solid var(--color-border, #e5e7eb);
  flex-shrink: 0;
}
.drawio-viewer-title { font-weight: 600; font-size: 0.95rem; }
.drawio-viewer-close {
  background: none; border: none; font-size: 1.5rem; cursor: pointer;
  color: var(--color-text-secondary, #666); line-height: 1; padding: 0.25rem 0.5rem;
}
.drawio-viewer-close:hover { color: var(--color-text, #000); }
.drawio-viewer-iframe { flex: 1; width: 100%; border: none; }

.macro-placeholder {
  padding: 1rem 1rem;
  background: var(--color-code-bg);
  border-radius: 8px;
  color: var(--color-text-muted);
  font-style: italic;
  margin: 1em 0;
  text-align: center;
}

.export-note {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: #fffbeb;
  border: 1px solid #f59e0b;
  border-left: 4px solid #f59e0b;
  border-radius: 6px;
  color: #78350f;
  font-size: 0.875rem;
  margin: 1em 0;
}
.export-note::before {
  content: '⚠';
  flex-shrink: 0;
  font-style: normal;
}
@media (prefers-color-scheme: dark) {
  .export-note {
    background: #2d1f00;
    border-color: #d97706;
    color: #fcd34d;
  }
}
:root.dark .export-note, .dark .export-note {
  background: #2d1f00;
  border-color: #d97706;
  color: #fcd34d;
}


/* Page Properties Report: note and pager (site.js adds the pager) */
.excerpt-include-macro--panel { border: 1px solid var(--color-border); border-radius: 6px; padding: 0.75rem 1rem; margin: 1rem 0; }
.excerpt-include-macro--panel > :first-child { margin-top: 0; }
.excerpt-include-macro--panel > :last-child { margin-bottom: 0; }
.c-macro-detailssummary__note, .c-macro-search__note { color: var(--color-text-muted); font-size: 0.875rem; margin: 0.5rem 0 0; }
.c-macro-detailssummary__pager { display: flex; align-items: center; gap: 0.75rem; margin: 0.5rem 0 1rem; font-size: 0.875rem; color: var(--color-text-muted); }
.c-macro-detailssummary__pager button { padding: 0.25rem 0.75rem; border: 1px solid var(--color-border); border-radius: 6px; background: var(--color-bg); color: var(--color-text); cursor: pointer; font: inherit; }
.c-macro-detailssummary__pager button:disabled { opacity: 0.5; cursor: default; }

/* Capable Forms: read-only form fields */
.c-macro.c-macro--form { margin: 1em 0; display: flex; flex-direction: column; gap: 1rem; }
.c-macro.c-macro--form-field { margin: 1em 0; display: flex; flex-direction: column; gap: 0.375rem; }
.c-macro--form .c-macro--form-field { margin: 0; }
.c-form-field__label { font-size: 0.875rem; font-weight: 600; color: var(--color-text); }
.c-form-field__required { color: #ef4444; margin-left: 0.125rem; }
.c-form-field__control {
  width: 100%;
  font: inherit;
  font-size: 0.875rem;
  color: var(--color-text);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 0.4rem 0.625rem;
  box-sizing: border-box;
}
/* Keep read-only controls fully legible rather than browser-greyed. */
.c-form-field__control:disabled, .c-form-field__control[readonly] { opacity: 1; cursor: default; }
.c-form-field__textarea { resize: vertical; min-height: 60px; }
.c-form-field__select { appearance: none; -webkit-appearance: none; }
.c-form-field__options { display: flex; flex-direction: column; gap: 0.5rem; }
.c-form-field__option { display: flex; align-items: flex-start; gap: 0.5rem; font-size: 0.875rem; color: var(--color-text); }
.c-form-field__option input { margin-top: 0.2rem; flex-shrink: 0; }
.c-form-field__option-text { display: flex; flex-direction: column; }
.c-form-field__option-desc { font-size: 0.75rem; color: var(--color-text-muted); }
.c-form-field__unsupported {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  background: var(--color-code-bg);
  border: 1px dashed var(--color-border);
  border-radius: 6px;
  padding: 0.5rem 0.75rem;
}
/* A url field is a link on a published site, not a text box that happens to contain one. */
.c-form-field__link { font-size: 0.875rem; color: var(--color-primary); word-break: break-all; }
.c-form-field__link:hover { text-decoration: underline; }
/* A url value that is not a safe href still shows, it just does not become an anchor. */
.c-form-field__static { font-size: 0.875rem; color: var(--color-text); word-break: break-all; }
.c-form-field__static--empty { color: var(--color-text-muted); }


/* Tier 1: Progress bar */
.c-macro.c-macro--progress { margin: 1em 0; }
/* Fill and track are flex siblings so the value label has a box to sit in at either end. */
.c-macro-progress__bar { display: flex; }
.c-macro-progress__fill { display: flex; align-items: center; justify-content: center; }
.c-macro-progress__track { display: flex; align-items: center; }
.c-macro-progress__label { font-weight: 700; line-height: 1; }

/* Tier 1: Buttons */
.c-macro.c-macro--buttons { margin: 1em 0; display: flex; flex-wrap: wrap; gap: 8px; }
.c-macro.c-macro--buttons[style*="center"] { justify-content: center; }
.c-macro.c-macro--buttons[style*="right"] { justify-content: flex-end; }
.c-macro-button {
  display: inline-block;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 6px;
  text-decoration: none;
  transition: opacity 0.15s;
}
/* Hardcode button brand colors — use .article-body prefix to beat the .article-body a link color rule */
.article-body a.c-macro-button--default, .article-body a.c-macro-button--blue { background: #2563eb; color: #ffffff; border: 1px solid #2563eb; }
.article-body a.c-macro-button--default:hover, .article-body a.c-macro-button--blue:hover { opacity: 0.85; color: #ffffff; }
.article-body a.c-macro-button--success { background: #10b981; color: #ffffff; border: 1px solid #10b981; }
.article-body a.c-macro-button--success:hover { opacity: 0.85; color: #ffffff; }
.article-body a.c-macro-button--warning { background: #f59e0b; color: #ffffff; border: 1px solid #f59e0b; }
.article-body a.c-macro-button--warning:hover { opacity: 0.85; color: #ffffff; }
.article-body a.c-macro-button--destructive { background: #ef4444; color: #ffffff; border: 1px solid #ef4444; }
.article-body a.c-macro-button--destructive:hover { opacity: 0.85; color: #ffffff; }
.article-body a.c-macro-button--outline { background: transparent; color: #2563eb; border: 1px solid #2563eb; }
.article-body a.c-macro-button--outline:hover { background: #eff6ff; }
.article-body a.c-macro-button--secondary { background: var(--color-bg-secondary); color: var(--color-text); border: 1px solid var(--color-border); }
.article-body a.c-macro-button--secondary:hover { opacity: 0.85; }
.article-body a.c-macro-button--ghost { background: transparent; color: var(--color-text); border: 1px solid transparent; }
.article-body a.c-macro-button--ghost:hover { background: var(--color-bg-secondary); }
.article-body a.c-macro-button--link { background: none; color: #2563eb; border: none; text-decoration: underline; }

/* Event (date) macro — compact inline pill + .ics download */
.c-macro.c-macro--event {
  display: inline-flex; align-items: center; gap: 0.4em;
  vertical-align: baseline; line-height: 1.2;
}
.c-macro-event__title { font-weight: 600; color: var(--color-text); }
.c-macro-event__pill {
  display: inline-flex; align-items: center; gap: 0.35em;
  padding: 0.12em 0.5em; border-radius: 999px;
  background: var(--color-bg-secondary, #f1f5f9);
  border: 1px solid var(--color-border, #e2e8f0);
  color: var(--color-text, #0f172a);
  font-size: 0.85em; font-weight: 500; white-space: nowrap;
}
.c-macro-event__icon { color: var(--color-primary, #2563eb); flex-shrink: 0; }
.article-body a.c-macro-event__ics {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.5em; height: 1.5em; border-radius: 6px; flex-shrink: 0;
  color: var(--color-text-muted, #64748b);
  background: transparent; border: none; text-decoration: none;
  transition: color 0.15s, background 0.15s;
}
.article-body a.c-macro-event__ics:hover {
  color: var(--color-primary, #2563eb);
  background: var(--color-bg-secondary, #f1f5f9);
}

/* Third-party: Refined Steps */
.c-macro.c-macro--steps {
  list-style: none; padding: 0; margin: 1.25em 0; counter-reset: step-counter;
}
.c-macro-steps__item {
  display: flex; gap: 1rem; padding: 1rem 0;
  border-bottom: 1px solid var(--color-border, #e2e8f0);
}
.c-macro-steps__item:last-child { border-bottom: none; }
.c-macro-steps__number {
  flex-shrink: 0; width: 2rem; height: 2rem;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%; background: var(--color-primary, #2563eb); color: #fff;
  font-size: 0.875rem; font-weight: 600;
}
.c-macro-steps__content { flex: 1; min-width: 0; }
.c-macro-steps__content > *:first-child { margin-top: 0; }
.c-macro-steps__content > *:last-child { margin-bottom: 0; }

/* Progress Tracker macro (cf-mc-stepper) — horizontal numbered stepper */
.c-macro.c-macro--progress-tracker { margin: 1.5em 0; }
.c-macro-stepper { display: flex; flex-direction: column; gap: 1.5rem; }
.c-macro-stepper__row { display: grid; align-items: start; position: relative; }
.c-macro-stepper__step { position: relative; display: flex; justify-content: center; }
.c-macro-stepper__marker {
  display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
  position: relative; z-index: 1; min-width: 0;
}
.c-macro-stepper__circle {
  width: 2rem; height: 2rem; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.875rem; font-weight: 600; line-height: 1;
  border: 2px solid var(--color-border, #cbd5e1);
  background: var(--color-bg, #fff); color: var(--color-text-muted, #64748b);
  transition: background 0.2s, border-color 0.2s, color 0.2s;
}
.c-macro-stepper__step--done .c-macro-stepper__circle {
  background: #2563eb; border-color: #2563eb; color: #fff;
}
.c-macro-stepper__step--current .c-macro-stepper__circle {
  background: #1d4ed8; border-color: #1d4ed8; color: #fff;
}
.c-macro-stepper__label {
  font-size: 0.875rem; font-weight: 500; text-align: center;
  color: var(--color-text-muted, #64748b);
}
.c-macro-stepper__step--current .c-macro-stepper__label {
  color: var(--color-primary, #2563eb);
}
.c-macro-stepper__link { color: inherit; text-decoration: none; }
.c-macro-stepper__link:hover { text-decoration: underline; }
/* Connector: spans from this circle's centre to the next; sits behind markers */
.c-macro-stepper__connector {
  position: absolute; top: 1rem; left: 50%; width: 100%; height: 2px;
  background: var(--color-border, #e2e8f0); z-index: 0;
}
.c-macro-stepper__connector-fill {
  height: 100%; width: 0; background: #2563eb; transition: width 0.3s;
}
.c-macro-stepper__connector-fill--full { width: 100%; }

/* Tracker in dark mode. The exporter ships both themes as custom properties for the two roles
   that actually break on a dark ground: the connector rail (an authored light rail glares) and
   the upcoming-label text (muted grey sinks into the page). The accent and current blues are
   deliberately untouched - they read on either ground. !important for the same reason as the
   cards: these are inline styles. Each var falls back to the authored light value. */
@media (prefers-color-scheme: dark) {
  :root:not(.light) .c-macro-stepper__connector {
    background: var(--st-track-dark, var(--st-track, inherit)) !important;
  }
  :root:not(.light) .c-macro-stepper__step:not(.c-macro-stepper__step--current) .c-macro-stepper__label,
  :root:not(.light) .c-macro-stepper__step--pending .c-macro-stepper__circle {
    color: var(--st-upcoming-dark, var(--st-upcoming, inherit)) !important;
  }
}
:root.dark .c-macro-stepper__connector,
.dark .c-macro-stepper__connector {
  background: var(--st-track-dark, var(--st-track, inherit)) !important;
}
:root.dark .c-macro-stepper__step:not(.c-macro-stepper__step--current) .c-macro-stepper__label,
.dark .c-macro-stepper__step:not(.c-macro-stepper__step--current) .c-macro-stepper__label,
:root.dark .c-macro-stepper__step--pending .c-macro-stepper__circle,
.dark .c-macro-stepper__step--pending .c-macro-stepper__circle {
  color: var(--st-upcoming-dark, var(--st-upcoming, inherit)) !important;
}

/* Markdown macro (cf-mc-markdown) + Markdown reference (cf-mc-mdref) */
.c-macro.c-macro--markdown { margin: 1.25em 0; }
.c-macro-markdown__title { font-size: 1.25rem; font-weight: 600; margin: 0 0 0.5em; }
.c-macro-markdown__body > *:first-child { margin-top: 0; }
.c-macro-markdown__body > *:last-child { margin-bottom: 0; }
.c-macro-markdown__body img {
  max-width: 100%; height: auto; border-radius: 4px;
}
.c-macro-markdown__body pre {
  padding: 1rem; border-radius: 6px; overflow-x: auto;
  background: var(--color-bg-secondary, #f8fafc);
  color: var(--color-text);
  border: 1px solid var(--color-border, #e2e8f0);
}
.c-macro-markdown__body code {
  font-size: 0.875em;
  background: var(--color-bg-secondary, #f8fafc);
  color: var(--color-text);
  padding: 0.1em 0.35em; border-radius: 4px;
}
.c-macro-markdown__body pre code { padding: 0; background: none; }
.c-macro-markdown__body table {
  border-collapse: collapse; width: 100%; margin: 1em 0;
}
.c-macro-markdown__body th,
.c-macro-markdown__body td {
  border: 1px solid var(--color-border, #e2e8f0); padding: 0.5rem 0.75rem; text-align: left;
}
.c-macro-markdown__body blockquote {
  margin: 1em 0; padding: 0.25rem 0 0.25rem 1rem;
  border-left: 3px solid var(--color-border, #e2e8f0); color: var(--color-text-muted, #64748b);
}

/* iFrame embed macro (cf-mc-iframe) */
.c-macro.c-macro--iframe { margin: 1.25em 0; }
.c-macro-iframe__frame { max-width: 100%; }

/* Inline TOC macro */
.c-macro.c-macro--toc {
  margin: 1.25em 0; padding: 1rem 1.25rem;
  border: 1px solid var(--color-border, #e2e8f0); border-radius: 8px;
  background: var(--color-bg-secondary, #f8fafc);
}
.c-macro--toc .toc-item {
  display: block; padding: 0.25rem 0;
  font-size: 0.875rem; color: var(--color-text-muted, #64748b);
  text-decoration: none;
}
.c-macro--toc .toc-item:hover { color: var(--color-primary, #2563eb); }
/* Nested list markup: indent and marker come from the <ul> so the macro's
   style / indent options drive the layout (inline styles set by site.js). */
.c-macro--toc .toc-list { margin: 0; }
.c-macro--toc .toc-list li { margin: 0; }
.c-macro--toc .toc-list li::marker { color: var(--color-text-muted, #64748b); font-size: 0.875rem; }
/* Flat type renders every entry on one line, wrapped by the chosen separator. */
.c-macro--toc .toc-flat { font-size: 0.875rem; color: var(--color-text-muted, #64748b); line-height: 1.8; }
.c-macro--toc .toc-flat .toc-item { display: inline; padding: 0; }
@media print {
  .c-macro--toc-noprint { display: none; }
}

/* Tier 1: Banner carousel — mirrors the live macro
   (libs/capability/formatting/client/src/confluence/macro/banner/ConfBannerMacro.tsx).
   Title/body/CTA use a doubled class selector so they beat the .article-body h3,
   .article-body p and .article-body a element rules (specificity 0,1,1) that
   would otherwise recolour and re-space the slide text. */
.c-macro.c-macro--banner {
  margin: 1.25em 0; border-radius: 8px; overflow: hidden;
  position: relative; user-select: none;
}
.c-macro-banner__slides {
  display: flex; flex-direction: row;
  overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory;
  scroll-behavior: smooth; -webkit-overflow-scrolling: touch;
  scrollbar-width: none; width: 100%; cursor: grab;
}
.c-macro-banner__slides:active { cursor: grabbing; }
.c-macro-banner__slides::-webkit-scrollbar { display: none; }
/* min-h-[200px] sm:min-h-[240px] md:min-h-[280px] + bg-gray-100 */
.c-macro-banner__slide {
  flex: 0 0 100%; scroll-snap-align: start;
  position: relative; min-height: 200px; overflow: hidden;
  display: flex; flex-direction: column; justify-content: flex-start;
  background: #f3f4f6;
}
@media (min-width: 640px) { .c-macro-banner__slide { min-height: 240px; } }
@media (min-width: 768px) { .c-macro-banner__slide { min-height: 280px; } }
.c-macro-banner__slide-img {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; display: block;
}
.c-macro-banner__slide-overlay {
  position: absolute; inset: 0; z-index: 1;
  pointer-events: none;
}
.c-macro-banner__slide-content {
  position: relative; z-index: 2; box-sizing: border-box;
  width: 100%; max-width: 100%; min-width: 0; overflow: hidden;
  padding: 1.25rem;
  color: #fff;
  /* Tailwind drop-shadow */
  filter: drop-shadow(0 1px 2px rgb(0 0 0 / 0.1)) drop-shadow(0 1px 1px rgb(0 0 0 / 0.06));
}
/* Reserve horizontal space for prev/next controls (mirrors ConfBannerMacro px-12+). */
.c-macro--banner--carousel .c-macro-banner__slide-content {
  padding-left: 3rem;
  padding-right: 3rem;
}
@media (min-width: 640px) {
  .c-macro-banner__slide-content { padding: 2rem; }
  .c-macro--banner--carousel .c-macro-banner__slide-content {
    padding-left: 3.5rem;
    padding-right: 3.5rem;
  }
}
@media (min-width: 768px) {
  .c-macro-banner__slide-content { padding: 2.5rem; }
  .c-macro--banner--carousel .c-macro-banner__slide-content {
    padding-left: 3.5rem;
    padding-right: 3.5rem;
  }
}
@media (min-width: 1024px) {
  .c-macro-banner__slide-content { padding: 3rem; }
  .c-macro--banner--carousel .c-macro-banner__slide-content {
    padding-left: 4rem;
    padding-right: 4rem;
  }
}
/* text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight mb-2 sm:mb-3 */
.c-macro-banner__title.c-macro-banner__title {
  font-size: 1.25rem; font-weight: 600; line-height: 1.25;
  margin: 0 0 0.5rem; max-width: 48rem; color: inherit;
  overflow-wrap: anywhere; word-break: break-word;
}
@media (min-width: 640px) {
  .c-macro-banner__title.c-macro-banner__title { font-size: 1.5rem; margin-bottom: 0.75rem; }
}
@media (min-width: 768px) { .c-macro-banner__title.c-macro-banner__title { font-size: 1.875rem; } }
@media (min-width: 1024px) { .c-macro-banner__title.c-macro-banner__title { font-size: 2.25rem; } }
/* text-sm sm:text-base md:text-lg opacity-90 leading-relaxed */
.c-macro-banner__body.c-macro-banner__body {
  margin: 0; font-size: 0.875rem; line-height: 1.625;
  opacity: 0.9; max-width: 48rem; color: inherit;
  overflow-wrap: anywhere; word-break: break-word; white-space: pre-line;
}
@media (min-width: 640px) { .c-macro-banner__body.c-macro-banner__body { font-size: 1rem; } }
@media (min-width: 768px) { .c-macro-banner__body.c-macro-banner__body { font-size: 1.125rem; } }
/* CTA = ui-core <Button variant="secondary"> (ADS neutral tokens, h-8, 6px radius),
   wrapped in mt-4 sm:mt-5. An accent colour arrives as an inline style and wins. */
.c-macro-banner__cta.c-macro-banner__cta {
  display: inline-flex; align-items: center; justify-content: center;
  height: 2rem; padding: 0.5rem 1rem; margin-top: 1rem;
  border-radius: 6px; font-size: 0.875rem; font-weight: 500;
  white-space: nowrap; text-decoration: none;
  background: #05152410; color: #292a2e;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  transition: background 0.2s ease-in-out;
}
@media (min-width: 640px) { .c-macro-banner__cta.c-macro-banner__cta { margin-top: 1.25rem; } }
.c-macro-banner__cta.c-macro-banner__cta:hover {
  background: #091e4214; text-decoration: none;
}
/* Nav buttons — CAROUSEL_ARROW_CLASS: 2rem circle, bg-white/85, border, shadow-md,
   inset 0.5rem, and always visible (the live carousel never fades them out). */
.c-macro-banner__prev, .c-macro-banner__next {
  position: absolute; top: 50%; transform: translateY(-50%);
  z-index: 40; width: 2rem; height: 2rem; border-radius: 9999px;
  display: flex; align-items: center; justify-content: center;
  padding: 0; cursor: pointer; font-size: 0.875rem; line-height: 1;
  background: rgba(255,255,255,0.85); color: #111827;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  transition: background 0.2s ease-in-out;
}
.c-macro-banner__prev:hover, .c-macro-banner__next:hover { background: #fff; }
.c-macro-banner__prev { left: 0.5rem; }
.c-macro-banner__next { right: 0.5rem; }
/* Dots — bottom-3, gap-2, h-2, active w-6 pill */
.c-macro-banner__dots {
  position: absolute; bottom: 0.75rem; left: 0; right: 0;
  display: flex; justify-content: center; gap: 0.5rem; z-index: 30;
}
.c-macro-banner__dot {
  width: 0.5rem; height: 0.5rem; border-radius: 9999px; border: none;
  background: rgba(255,255,255,0.6); cursor: pointer; padding: 0;
  transition: all 0.15s;
}
.c-macro-banner__dot.active { width: 1.5rem; background: #fff; }
/* Dark theme: dark:bg-gray-700 slide, dark:bg-gray-800/85 arrows, dark neutral CTA */
@media (prefers-color-scheme: dark) {
  :root:not(.light) .c-macro-banner__slide { background: #374151; }
  :root:not(.light) .c-macro-banner__prev,
  :root:not(.light) .c-macro-banner__next {
    background: rgba(31,41,55,0.85); color: #fff; border-color: #4b5563;
  }
  :root:not(.light) .c-macro-banner__prev:hover,
  :root:not(.light) .c-macro-banner__next:hover { background: #1f2937; }
  :root:not(.light) .c-macro-banner__cta.c-macro-banner__cta {
    background: #ceced912; color: #cecfd2;
  }
  :root:not(.light) .c-macro-banner__cta.c-macro-banner__cta:hover { background: #e3e4f21f; }
}
:root.dark .c-macro-banner__slide, .dark .c-macro-banner__slide { background: #374151; }
:root.dark .c-macro-banner__prev, .dark .c-macro-banner__prev,
:root.dark .c-macro-banner__next, .dark .c-macro-banner__next {
  background: rgba(31,41,55,0.85); color: #fff; border-color: #4b5563;
}
:root.dark .c-macro-banner__prev:hover, .dark .c-macro-banner__prev:hover,
:root.dark .c-macro-banner__next:hover, .dark .c-macro-banner__next:hover { background: #1f2937; }
:root.dark .c-macro-banner__cta.c-macro-banner__cta,
.dark .c-macro-banner__cta.c-macro-banner__cta { background: #ceced912; color: #cecfd2; }
:root.dark .c-macro-banner__cta.c-macro-banner__cta:hover,
.dark .c-macro-banner__cta.c-macro-banner__cta:hover { background: #e3e4f21f; }

/* Tier 1: Colors */
.c-macro.c-macro--colors { margin: 1em 0; }
/* Box mode: full-height segmented bar matching the macro UI */
.c-macro-colors--box .c-macro-colors__bar { display: flex; height: 75px; border-radius: 8px; overflow: hidden; }
.c-macro-colors__segment { flex: 1; display: flex; align-items: center; justify-content: center; transition: flex 0.1s ease; cursor: default; }
.c-macro-colors__segment:hover { flex: 3; }
.c-macro-colors__segment-label { font-size: 0.75rem; font-weight: 600; color: inherit; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: 0 0.5rem; mix-blend-mode: difference; filter: invert(1) grayscale(1) contrast(9); }
/* Table mode: Name | Swatch | Hex */
.c-macro-colors__table { width: auto; border-collapse: collapse; font-size: 0.875rem; }
.c-macro-colors__table th { padding: 0.375rem 0.75rem; border: 1px solid var(--color-border); background: var(--color-bg-secondary); font-weight: 600; text-align: left; }
.c-macro-colors__table td { padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); }
.c-macro-colors__swatch { width: 48px; height: 28px; border-radius: 4px; border: 1px solid rgba(0,0,0,0.1); }
.c-macro-colors__td-name { font-weight: 500; white-space: nowrap; }
.c-macro-colors__td-hex code { font-family: var(--font-mono); font-size: 0.875rem; user-select: all; }

/* Tier 1: Lorem */
.c-macro.c-macro--lorem { margin: 1em 0; }
.c-macro-lorem__cols { }
.c-macro-lorem__col p { margin-bottom: 0.75em; }
.c-macro-lorem__col p:last-child { margin-bottom: 0; }

/* Tier 1: Tooltip */
.c-macro.c-macro--tooltip { cursor: help; font-size: 0.9em; }

/* Tier 3: RSS Feed */
.c-macro.c-macro--rss { margin: 1em 0; }
.c-macro-rss__loading { display: flex; align-items: center; gap: 0.5rem; color: var(--color-text-muted); font-size: 0.875rem; padding: 0.75rem 0; }
.c-macro-rss__empty { color: var(--color-text-muted); font-size: 0.875rem; padding: 0.5rem 0; }
/* articles and articles-with-images modes */
.c-macro-rss__articles { display: flex; flex-direction: column; gap: 0; }
.c-macro-rss__article {
  display: flex; align-items: flex-start; gap: 0.875rem; padding: 0.75rem 0;
  border-bottom: 1px solid var(--color-border); text-decoration: none; color: inherit;
}
.c-macro-rss__article:last-child { border-bottom: none; }
/* Card-surface variant (when a card background or border is configured) — the
   article becomes a padded card instead of a divider-separated list row. */
.c-macro-rss__article--card { border-bottom: none; transition: box-shadow 0.2s; }
.c-macro-rss__article:hover .c-macro-rss__article-title { color: var(--color-primary); text-decoration: underline; }
.c-macro-rss__article-img { width: 72px; height: 52px; object-fit: cover; border-radius: 4px; flex-shrink: 0; }
.c-macro-rss__article-body { flex: 1; min-width: 0; }
.c-macro-rss__article-title { font-weight: 500; font-size: 0.9375rem; line-height: 1.35; margin-bottom: 0.2em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.c-macro-rss__article-date { font-size: 0.875rem; color: var(--color-text-muted); display: flex; align-items: center; gap: 0.35rem; flex-wrap: wrap; }
/* Feed name shown next to the date when >1 feed is added. */
.c-macro-rss__source { font-weight: 500; }
.c-macro-rss__meta-sep { opacity: 0.6; }
.c-macro-rss__table .c-macro-rss__source { font-size: 0.75rem; color: var(--color-text-muted); margin-top: 0.15rem; }
/* table mode */
.c-macro-rss__table { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
.c-macro-rss__table th { padding: 0.5rem 0.75rem; border-bottom: 2px solid var(--color-border); text-align: left; font-weight: 600; }
.c-macro-rss__table td { padding: 0.5rem 0.75rem; border-bottom: 1px solid var(--color-border); }
.c-macro-rss__table a { color: var(--color-primary); text-decoration: none; }
.c-macro-rss__table a:hover { text-decoration: underline; }
.c-macro-rss__table-date { white-space: nowrap; color: var(--color-text-muted); }
/* gallery mode */
.c-macro-rss__gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 0.75rem; }
.c-macro-rss__gallery-card {
  display: flex; flex-direction: column; justify-content: flex-end;
  min-height: 140px; border-radius: 8px; overflow: hidden;
  background: var(--color-bg-secondary) center/cover no-repeat;
  text-decoration: none; color: #fff; position: relative;
}
.c-macro-rss__gallery-scrim {
  position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 100%);
}
.c-macro-rss__gallery-overlay { position: relative; z-index: 1; padding: 0.75rem; }
.c-macro-rss__gallery-title { font-weight: 600; font-size: 0.85rem; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.c-macro-rss__gallery-date { font-size: 0.75rem; opacity: 0.8; margin-top: 0.2rem; }

/* Tier 3: Swagger */
.c-macro.c-macro--swagger { margin: 1.25em 0; border: 1px solid var(--color-border); border-radius: 8px; overflow: hidden; }
.c-macro-swagger__loading { padding: 1rem; color: var(--color-text-muted); font-size: 0.875rem; margin: 0; }
/* Override Swagger UI defaults for site theme integration */
.c-macro.c-macro--swagger .swagger-ui .topbar { display: none !important; }
.c-macro.c-macro--swagger .swagger-ui { font-family: var(--font-sans); }
.c-macro.c-macro--swagger .swagger-ui .info { margin: 1rem 0; }

/* Tier 3: Approval (capable_approval snapshot) */
.c-macro.c-macro--approval-banner {
  margin: 1em 0; padding: 0.65rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-bg-secondary);
  display: flex; align-items: center; gap: 0.35rem;
  font-size: 0.9rem;
}
.c-macro-approval-banner__inner { display: inline-flex; align-items: center; gap: 0.5rem; min-width: 0; }
.c-macro-approval-banner__icon { flex-shrink: 0; opacity: 0.95; }
.c-macro-approval-banner__text { font-weight: 500; }
.c-macro.c-macro--approval-banner.is-approved { border-color: #10b98155; background: var(--color-panel-success); }
.c-macro.c-macro--approval-banner.is-rejected { border-color: #ef444455; background: var(--color-panel-error); }
.c-macro.c-macro--approval-banner.is-pending { border-color: #f59e0b44; background: var(--color-panel-warning); }
.c-macro.c-macro--approval-banner.is-expired { border-color: var(--color-border); opacity: 0.9; }
.c-macro.c-macro--approval-banner.is-none { opacity: 0.75; font-style: italic; }
section.c-macro.c-macro--approval-meta {
  margin: 1.25em 0; padding: 1rem 1.1rem;
  border: 1px solid var(--color-border); border-radius: 8px;
  background: var(--color-bg-secondary);
}
.c-macro-approval-meta__heading { font-size: 1rem; margin: 0 0 0.65rem 0; }
.c-macro-approval-meta__dl { display: grid; grid-template-columns: minmax(0, 220px) 1fr; gap: 0.35rem 1rem; font-size: 0.875rem; }
.c-macro-approval-meta__dl dt { color: var(--color-text-muted); font-weight: 500; margin: 0; }
.c-macro-approval-meta__dl dd { margin: 0; }
/* Status-first metadata card: header pill, count chips, progress, footer */
section.c-macro.c-macro--approval-meta.is-approved { border-left: 4px solid #10b981; }
section.c-macro.c-macro--approval-meta.is-rejected { border-left: 4px solid #ef4444; }
section.c-macro.c-macro--approval-meta.is-pending,
section.c-macro.c-macro--approval-meta.is-pending-clear { border-left: 4px solid #f59e0b; }
section.c-macro.c-macro--approval-meta.is-expired { border-left: 4px solid var(--color-border); }
.c-macro-approval-meta__header { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
.c-macro-approval-meta__icon { flex-shrink: 0; }
.c-macro-approval-meta__status { font-size: 1.05rem; font-weight: 700; }
.c-macro-approval-meta__date { color: var(--color-text-muted); font-size: 0.9rem; }
.c-macro-approval-meta__chips { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.65rem; }
.c-macro-approval-meta__chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px solid var(--color-border);
  background: var(--color-bg-secondary);
}
.c-macro-approval-meta__chip--approved { color: #059669; border-color: #10b98155; background: var(--color-panel-success); }
.c-macro-approval-meta__chip--rejected { color: #dc2626; border-color: #ef444455; background: var(--color-panel-error); }
.c-macro-approval-meta__chip--pending { color: #b45309; border-color: #f59e0b44; background: var(--color-panel-warning); }
.c-macro-approval-meta__chip--commented { color: var(--color-text-muted); }
.c-macro-approval-meta__progress {
  margin-top: 0.65rem;
  height: 6px;
  border-radius: 3px;
  background: var(--color-border);
  overflow: hidden;
}
.c-macro-approval-meta__progress-fill { height: 100%; background: #f59e0b; border-radius: 3px; }
.c-macro-approval-meta__footer { margin-top: 0.6rem; color: var(--color-text-muted); font-size: 0.8rem; }
section.c-macro.c-macro--approval-lite {
  margin: 1.25em 0; padding: 1rem; border-radius: 8px; border: 1px dashed var(--color-border);
  background: var(--color-bg-secondary); font-size: 0.9rem;
}
.c-macro-approval-lite__muted { color: var(--color-text-muted); margin-top: 0.35rem; }

/* Tier 3: Calendar macro (FullCalendar Pulse mounts here) */
.c-macro.c-macro--calendar {
  margin: 1.25em 0;
  border: 1px solid var(--color-border); border-radius: 10px; overflow: hidden;
  background: var(--color-bg);
  padding: 0.75rem 0.85rem 0.85rem;
  font-size: 0.85rem;
  /* Pulse color variables, set on the macro so they beat the palette's :root
     values and follow the site theme. */
  --fc-pulse-background: var(--color-bg);
  --fc-pulse-foreground: var(--color-text);
  --fc-pulse-faint: var(--color-bg-secondary);
  --fc-pulse-faint-foreground: var(--color-text-light);
  --fc-pulse-muted: var(--color-bg-secondary);
  --fc-pulse-muted-foreground: var(--color-text-muted);
  --fc-pulse-strong: var(--color-border);
  --fc-pulse-stronger: var(--color-border);
  --fc-pulse-strongest: var(--color-border);
  --fc-pulse-border: var(--color-border);
  --fc-pulse-strong-border: var(--color-border);
  --fc-pulse-highlight: var(--color-primary-light);
  --fc-pulse-now: #ef4444;
  --fc-pulse-primary: var(--color-primary, #2563eb);
  --fc-pulse-primary-over: var(--color-primary, #2563eb);
  --fc-pulse-primary-down: var(--color-primary, #2563eb);
  --fc-pulse-primary-foreground: #ffffff;
  --fc-pulse-secondary: var(--color-bg);
  --fc-pulse-secondary-over: var(--color-bg-secondary);
  --fc-pulse-secondary-down: var(--color-border);
  --fc-pulse-secondary-foreground: var(--color-text);
  --fc-pulse-secondary-icon: var(--color-text-muted);
  --fc-pulse-secondary-icon-over: var(--color-text);
  --fc-pulse-tertiary: var(--color-primary, #2563eb);
  --fc-pulse-tertiary-over: var(--color-primary, #2563eb);
  --fc-pulse-tertiary-down: var(--color-primary, #2563eb);
  --fc-pulse-tertiary-foreground: #ffffff;
  --fc-pulse-selected: var(--color-bg);
  --fc-pulse-selected-foreground: var(--color-text);
  --fc-pulse-unselected: var(--color-bg-secondary);
  --fc-pulse-unselected-foreground: var(--color-text);
  --fc-pulse-event: var(--color-primary, #2563eb);
  --fc-pulse-event-contrast: #ffffff;
  --fc-pulse-background-event: var(--color-primary-light);
}
.c-macro-calendar__mount { min-height: 240px; }
.c-macro--calendar a { color: inherit; text-decoration: none; }
.c-macro-calendar__truncate { margin: 0 0 0.5rem; font-size: 0.8125rem; }
.c-macro-calendar__empty { margin: 0.75rem; color: var(--color-text-muted); font-size: 0.9rem; }

/* Calendar event hover card — events are too small to show full details inline. */
.c-cal-hovercard {
  position: fixed; left: 0; top: 0; z-index: 10000; max-width: 280px;
  background: var(--color-bg); color: var(--color-text);
  border: 1px solid var(--color-border); border-radius: 8px;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.22);
  padding: 0.55rem 0.7rem; font-size: 0.8rem; line-height: 1.4;
  pointer-events: none; opacity: 0; transition: opacity 0.1s ease;
}
.c-cal-hovercard.is-visible { opacity: 1; }
.c-cal-hovercard__title { font-weight: 700; margin-bottom: 0.15rem; }
.c-cal-hovercard__when { color: var(--color-text-muted); }

/* Tier 3: Animation (Lottie) */
.c-macro.c-macro--animation { margin: 1.25em 0; }
.c-macro-animation--left { display: flex; justify-content: flex-start; }
.c-macro-animation--center { display: flex; justify-content: center; }
.c-macro-animation--right { display: flex; justify-content: flex-end; }
.c-macro.c-macro--animation lottie-player { display: block; }

/* Tier 1: Diff */
.c-macro.c-macro--diff { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1.25em 0; }
.c-macro-diff__side { min-width: 0; border-radius: 6px; }
.c-macro-diff__side pre { margin: 0; padding: 1rem; border: 0; border-radius: 6px; overflow-x: auto; font-size: 0.875rem; white-space: pre-wrap; word-break: break-word; color: inherit; }
.c-macro-diff__side:first-child { background: var(--diff-removed-bg, #ffeef0); color: var(--diff-removed-text, #86181d); }
.c-macro-diff__side:first-child pre { background: transparent; }
.c-macro-diff__side:last-child { background: var(--diff-added-bg, #e6ffed); color: var(--diff-added-text, #22863a); }
.c-macro-diff__side:last-child pre { background: transparent; }
@media (max-width: 768px) { .c-macro.c-macro--diff { grid-template-columns: 1fr; } }

/* Tier 1: Code viewer */
.c-macro.c-macro--code { margin: 1.25em 0; }
.c-macro-code { margin: 0; padding: 1rem 1rem; background: #1e293b; color: #e2e8f0; border-radius: 8px; overflow-x: auto; font-size: 0.85rem; }
.c-macro-code--line-numbers { counter-reset: line; }
.c-macro-code--line-numbers code { display: block; }
/* The number sits out of flow. An inline gutter is part of the line box, so tab stops
   shift and tab-aligned columns no longer line up. Padding reserves the same gutter.
   A blank line has no in-flow text, so the span would collapse to nothing and its
   number would land in the padding. min-height keeps the line without a character
   that would be copied with the code. */
.c-macro-code--line-numbers .c-macro-code__line {
  display: block;
  position: relative;
  min-height: 1lh;
  padding-left: 3.25em;
  white-space: pre;
}
.c-macro-code--line-numbers .c-macro-code__line::before {
  counter-increment: line;
  content: counter(line);
  position: absolute;
  left: 0;
  width: 2.25em;
  text-align: right;
  color: var(--color-text-muted);
  user-select: none;
}
/* KaTeX centres .katex-display and its direct .katex child, which beats the wrapper's
   text-align. Inherit so a left or right block formula follows the macro align. */
.c-macro--latex .katex-display,
.c-macro--latex .katex-display > .katex { text-align: inherit; }

/* Tier 1: Background */
.c-macro.c-macro--background { margin: 1.25em 0; padding: 1.5rem; }
.c-macro-background__inner { }

/* Cards macro (Capable / Mosaic export) */
.c-macro.c-macro--cards {
  margin: 1.25em 0;
}
.c-macro-cards__grid {
  display: grid;
  gap: 1rem;
}
.c-macro-cards__grid--cols-1 { grid-template-columns: 1fr; }
.c-macro-cards__grid--cols-2 { grid-template-columns: repeat(2, 1fr); }
.c-macro-cards__grid--cols-3 { grid-template-columns: repeat(3, 1fr); }
.c-macro-cards__grid--cols-4 { grid-template-columns: repeat(4, 1fr); }
.c-macro-cards__grid--cols-5 { grid-template-columns: repeat(5, 1fr); }
.c-macro-cards__grid--cols-6 { grid-template-columns: repeat(6, 1fr); }
/* Responsive: auto-fit columns, cards sized nominally larger (more image visible), growing and
   shrinking from there.

   The track is 232px, NOT the macro's own CARDS_RESPONSIVE_MIN_COLUMN_WIDTH_PX (240px), because
   the content box here is narrower than the Confluence page the macro is authored against.
   .site-main-inner is 820px wide with 2.5rem of padding each side, so content is 740px - and
   three 240px tracks plus two 16px gaps need 752px. That 12px shortfall silently dropped every
   three-card auto grid to two columns on the site while the same macro showed three in
   Confluence (760px of content). Three 232px tracks need 728px, so both surfaces now land on the
   same count: four columns still need 976px (never at this width), and a wider configured gap
   collapses to two columns on both. Any change to --content-max-width or the inner padding
   changes that arithmetic - re-derive this value, do not just resync it with the macro constant. */
.c-macro-cards__grid--responsive { grid-template-columns: repeat(auto-fit, minmax(min(100%, 232px), 1fr)); }
.c-macro-cards__card {
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s, transform 0.2s;
}
.c-macro-cards__card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.08); }

/* The link wrapper fills its card everywhere, not only inside .article-body. A card is a
   stretched grid item, so an inline <a> leaves the body short of the card's bottom and the
   row reads as cards of unequal height wherever a macro renders outside the article body. */
.c-macro-cards__link {
  display: flex;
  flex-direction: column;
  flex: 1;
}

/* Isolate cards macro from article-body link/heading styles — card text uses card's textColor only */
.article-body .c-macro.c-macro--cards .c-macro-cards__link,
.article-body .c-macro.c-macro--cards .c-macro-cards__link:hover,
.article-body .c-macro.c-macro--cards .c-macro-cards__link:focus {
  color: inherit;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.article-body .c-macro.c-macro--cards .c-macro-cards__link .c-macro-cards__title,
.article-body .c-macro.c-macro--cards .c-macro-cards__link .c-macro-cards__description {
  color: inherit;
}
.article-body .c-macro.c-macro--cards .c-macro-cards__link .c-macro-cards__title:hover,
.article-body .c-macro.c-macro--cards .c-macro-cards__link .c-macro-cards__description:hover {
  color: inherit;
}

.c-macro-cards__image {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--color-code-bg);
}
/* Horizontal cards (Mosaic imagePosition left/right): image beside the body.
   Link selectors repeat the article-body isolation prefix to outrank it. */
.c-macro-cards__card--img-left { flex-direction: row; }
.c-macro-cards__card--img-right { flex-direction: row-reverse; }
.c-macro-cards__card--img-left > .c-macro-cards__link,
.article-body .c-macro.c-macro--cards .c-macro-cards__card--img-left .c-macro-cards__link { flex-direction: row; }
.c-macro-cards__card--img-right > .c-macro-cards__link,
.article-body .c-macro.c-macro--cards .c-macro-cards__card--img-right .c-macro-cards__link { flex-direction: row-reverse; }
.c-macro-cards__card--img-left .c-macro-cards__image,
.c-macro-cards__card--img-right .c-macro-cards__image {
  aspect-ratio: auto;
  width: 40%;
  flex-shrink: 0;
  align-self: stretch;
}
.c-macro-cards__card--img-left .c-macro-cards__image img,
.c-macro-cards__card--img-right .c-macro-cards__image img {
  border-radius: 0;
  height: 100%;
}
.c-macro-cards__card--img-left .c-macro-cards__body,
.c-macro-cards__card--img-right .c-macro-cards__body { min-width: 0; }
.c-macro-cards__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 8px;
}
.c-macro-cards__image--fit-contain img {
  object-fit: contain;
}
/* When card has body below image, round only top corners of image to meet body */
.c-macro-cards__card:has(.c-macro-cards__body) .c-macro-cards__image img {
  border-radius: 8px 8px 0 0;
}
.c-macro-cards__body {
  padding: 1rem;
  flex: 1;
}
.c-macro-cards__title {
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 0.25em;
  line-height: 1.3;
}
.c-macro-cards__description {
  font-size: 0.875rem;
  margin: 0;
  line-height: 1.5;
  opacity: 0.9;
}
@media (max-width: 768px) {
  .c-macro-cards__grid--cols-2,
  .c-macro-cards__grid--cols-3,
  .c-macro-cards__grid--cols-4,
  .c-macro-cards__grid--cols-5,
  .c-macro-cards__grid--cols-6 {
    grid-template-columns: 1fr;
  }
}

/* Tabs macro (basecoat-inspired) */
.c-macro.c-macro--tabs {
  margin: 1.25em 0;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  overflow: hidden;
}
.c-macro-tabs__list {
  display: flex;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg-secondary);
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.c-macro-tabs__list::-webkit-scrollbar { display: none; }
.c-macro-tabs__tab {
  padding: 0.625rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-muted);
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s, border-color 0.15s;
  flex-shrink: 0;
}
.c-macro-tabs__tab:hover { color: var(--color-text); }
.c-macro-tabs__tab.active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
}
.c-macro-tabs__panels { padding: 1rem; }
.c-macro-tabs__panel { display: none; }
.c-macro-tabs__panel.active { display: block; }

/* Per-tab accent (Confluence native tabs). The colour arrives as an inline
   --cf-tab-color custom property; specificity (0,3,0) beats the plain
   .c-macro-tabs__tab.active rule above without needing !important. */
.c-macro-tabs__tab[data-tab-color].active {
  color: var(--cf-tab-color);
  border-bottom-color: var(--cf-tab-color);
}

/* Vertical tabs */
.c-macro-tabs--vertical { display: flex; }
.c-macro-tabs--vertical .c-macro-tabs__list {
  flex-direction: column;
  border-bottom: none;
  border-right: 1px solid var(--color-border);
  min-width: 160px;
  overflow-x: visible;
  overflow-y: auto;
}
.c-macro-tabs--vertical .c-macro-tabs__tab {
  border-bottom: none;
  border-right: 2px solid transparent;
  text-align: left;
}
.c-macro-tabs--vertical .c-macro-tabs__tab.active {
  border-right-color: var(--color-primary);
}
.c-macro-tabs--vertical .c-macro-tabs__tab[data-tab-color].active {
  border-right-color: var(--cf-tab-color);
}
.c-macro-tabs--vertical .c-macro-tabs__panels { flex: 1; }

/* ======================================================================
   Responsive
   ====================================================================== */
@media (max-width: 1200px) {
  .site-layout,
  .site-layout:not(.site-layout--no-toc) {
    grid-template-columns: clamp(var(--sidebar-width), 18vw, 380px) minmax(0, 1fr);
  }
  .site-toc { display: none; }
}

/* Header: avoid crowding / overlap between title, space menu, and search */
@media (max-width: 1100px) {
  .site-header {
    gap: 0.75rem;
    padding: 0 1rem;
  }
  .site-header-inner {
    gap: 0.5rem;
  }
  .site-header-center {
    max-width: min(260px, 34vw);
  }
  .site-header-title {
    max-width: 11rem;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .space-switcher-btn-text {
    max-width: 7rem;
  }
}

@media (max-width: 960px) {
  .header-links {
    display: none;
  }
  .site-header-center {
    max-width: min(220px, 36vw);
  }
  .site-header-title {
    max-width: 7rem;
  }
  .space-switcher-btn-text {
    max-width: 5rem;
  }
}

/* Chevron-only space control: full name stays in aria-label */
@media (max-width: 840px) {
  .site-header-center {
    max-width: min(180px, 32vw);
  }
  .site-header-title {
    max-width: 5rem;
  }
  .space-switcher-btn-text {
    display: none;
  }
  .space-switcher-btn {
    padding: 0.4rem 0.55rem;
    gap: 0;
  }
}

@media (max-width: 780px) {
  .sidebar-toggle { display: inline-flex; }

  .site-header {
    padding: 0 1rem;
  }

  .site-header-center { display: none; }
  .header-links { display: none; }
  .space-switcher { display: none; }
  .site-search-toggle { display: inline-flex; }
  .site-search-mobile-open .site-header { position: relative; }
  .site-search-mobile-open .site-header-center {
    display: flex;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    max-width: none;
    padding: 0.5rem 0.75rem;
    background: var(--color-header-bg, var(--color-bg));
    border-bottom: 1px solid var(--color-border);
    z-index: 60;
  }
  /* Under 16px, iOS Safari zooms the page when the input takes focus. */
  .site-search-mobile-open .site-search-input { font-size: 16px; }
  .site-search-mobile-open .site-search-results {
    left: 0;
    right: 0;
    translate: none;
    width: auto;
    max-height: 70vh;
  }

  .site-layout,
  .site-layout:not(.site-layout--no-toc) {
    grid-template-columns: 1fr;
  }

  .site-sidebar {
    position: fixed;
    top: var(--site-chrome-height, calc(var(--banner-height) + var(--header-height) + var(--space-tabs-height)));
    left: 0;
    bottom: 0;
    width: var(--sidebar-width);
    z-index: 90;
    transform: translateX(-100%);
    transition: transform 0.2s ease;
    background: var(--color-sidebar-bg, var(--color-bg-secondary));
  }
  .site-sidebar.open {
    transform: translateX(0);
    box-shadow: 4px 0 12px rgba(0,0,0,0.1);
  }

  .site-main {
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
  }

  .site-main-inner {
    padding: 1.5rem 1rem 3rem;
  }

  .home-content {
    padding: 2rem 1rem;
  }

  /* minmax(0, 1fr), not 1fr: a bare 1fr track never shrinks below its content, so one long
     description (German runs longest) widened every card past the screen, centred off both edges. */
  .space-cards {
    grid-template-columns: minmax(0, 1fr);
  }

  /* One column, so no row of equal-height cards to keep: let the description wrap instead of
     cutting it off at the screen edge. */
  .space-card-meta {
    white-space: normal;
  }

  /* The sidebar is an off-canvas drawer here, taking the space card with it —
     the header trigger is the only reachable way into the picker. */
  .space-picker-mobile-trigger { display: inline-flex; }

  .layout-section {
    flex-direction: column;
  }
}

/* ======================================================================
   Page Navigation (Prev / Next)
   ====================================================================== */
.page-nav {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-border);
}
.page-nav-link {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  text-decoration: none;
  color: var(--color-text);
  transition: border-color 0.15s, background 0.15s;
  max-width: 50%;
  min-width: 0;
}
.page-nav-link:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-light);
}
.page-nav-arrow {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  flex-shrink: 0;
  line-height: 1;
}
.page-nav-prev { align-items: center; }
.page-nav-next { align-items: center; margin-left: auto; }
.page-nav-text {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}
.page-nav-prev .page-nav-text { align-items: flex-start; }
.page-nav-next .page-nav-text { align-items: flex-end; }
.page-nav-label {
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
}
.page-nav-title {
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}

/* ======================================================================
   Heading Anchor Links
   ====================================================================== */
.article-body h1, .article-body h2, .article-body h3,
.article-body h4, .article-body h5, .article-body h6 {
  position: relative;
}
.heading-anchor {
  position: absolute;
  left: -1.5em;
  top: 50%;
  transform: translateY(-50%);
  opacity: 0;
  transition: opacity 0.15s;
  color: var(--color-text-muted);
  text-decoration: none;
  font-size: 0.75em;
  line-height: 1;
  padding: 0.25em;
}
.heading-anchor:hover { color: var(--color-primary); }
.article-body h1:hover .heading-anchor,
.article-body h2:hover .heading-anchor,
.article-body h3:hover .heading-anchor,
.article-body h4:hover .heading-anchor,
.article-body h5:hover .heading-anchor,
.article-body h6:hover .heading-anchor { opacity: 1; }

/* ======================================================================
   Space Card Avatars
   ====================================================================== */
.space-card-avatar {
  width: 100%;
  height: 100%;
  border-radius: 4px;
  object-fit: cover;
  flex-shrink: 0;
}

/* ======================================================================
   Footer
   ====================================================================== */
.site-footer {
  border-top: 1px solid var(--color-border);
  padding: 2rem 1.5rem;
  margin-top: 3rem;
  text-align: center;
  color: var(--color-text-muted);
  font-size: 0.875rem;
  line-height: 1.6;
}
.site-footer-text {
  margin: 0 0 0.5rem;
  color: var(--color-text);
  font-size: 0.875rem;
}
.site-footer-branding {
  margin: 0;
}
.site-footer-report,
.site-footer-cookies {
  margin: 0.25rem 0 0;
}
.site-footer-branding a,
.site-footer-report a,
.site-footer-cookies a {
  color: var(--color-primary);
  text-decoration: none;
}
.site-footer-branding a:hover,
.site-footer-report a:hover,
.site-footer-cookies a:hover {
  text-decoration: underline;
}

/* Blocked attachment notice */
.attachment-blocked {
  border: 1px solid var(--color-border, #e2e8f0);
  border-radius: 8px;
  padding: 16px 20px;
  background: var(--color-bg-secondary, #f8fafc);
  color: var(--color-text-muted, #64748b);
  text-align: center;
  margin: 12px 0;
}
.attachment-blocked span {
  font-weight: 600;
  display: block;
  margin-bottom: 4px;
}
.attachment-blocked p {
  margin: 0;
  font-size: 0.875rem;
}

.macro-diagram__svg-wrap { width: 100%; overflow: hidden; cursor: grab; }
.macro-diagram__svg-wrap svg { width: 100%; height: auto; display: block; touch-action: none; }

/* ======================================================================
   Site lightbox (panzoom image viewer)
   ====================================================================== */
.site-lightbox-overlay {
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.88);
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  height: 100dvh;
  /* Keep browser gestures (page pinch-zoom, pull-to-refresh, scroll chaining)
     out of the viewer — the stage handles pan/pinch itself via pointer events */
  touch-action: none;
  overscroll-behavior: contain;
}
.site-lightbox-toolbar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  position: relative;
  z-index: 2;
  pointer-events: auto;
}
.site-lightbox-toolbar button,
.site-lightbox-toolbar a {
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #fff;
  border-radius: 6px;
  padding: 0.4rem 0.85rem;
  cursor: pointer;
  font-size: 0.875rem;
  text-decoration: none;
  line-height: 1.2;
}
.site-lightbox-toolbar button:hover,
.site-lightbox-toolbar a:hover {
  background: rgba(255, 255, 255, 0.2);
}
.site-lightbox-stage {
  flex: 1 1 0;
  min-height: 0;
  width: 100%;
  position: relative;
  overflow: hidden;
  background: #fff;
  touch-action: none;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  /* iOS: no save-image callout on long-press while panning */
  -webkit-touch-callout: none;
}
.site-lightbox-stage--dragging { cursor: grabbing; }
.site-lightbox-layer {
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: 0 0;
  will-change: transform, left, top;
  overflow: hidden;
}
.site-lightbox-img {
  display: block;
  width: 100%;
  height: 100%;
  background: #fff;
  user-select: none;
  -webkit-user-drag: none;
  pointer-events: none;
}

/* ======================================================================
   Capable Clock macro — one card per time zone; times/diffs are filled in
   and ticked by site.js (they depend on the viewer's clock and zone).
   ====================================================================== */
.c-macro--clock {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: 1rem;
  margin: 1.25em 0;
  user-select: none;
}
.c-macro-clock__card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  transition: box-shadow 0.2s ease-in-out;
}
.c-macro-clock__card:hover {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
}
.c-macro-clock__card.is-local { background: var(--color-primary-light); }
.c-macro--clock .c-macro-clock__title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.4;
}
.c-macro-clock__icon { display: none; margin-right: 0.5rem; vertical-align: -0.2em; }
.c-macro-clock__icon--sun { color: #eab308; }
.c-macro-clock__icon--moon { color: #6b7280; }
.c-macro-clock__card.is-day .c-macro-clock__icon--sun,
.c-macro-clock__card.is-night .c-macro-clock__icon--moon { display: inline-block; }
.c-macro--clock .c-macro-clock__time,
.c-macro--clock .c-macro-clock__diff {
  margin: 0;
  font-size: 0.875rem;
  min-height: 1.25em;
}
.c-macro-clock__time { font-variant-numeric: tabular-nums; }
.c-macro-clock__rel { color: var(--color-text-muted); }
.c-macro-clock__card.is-invalid .c-macro-clock__time { color: var(--color-text-muted); }

/* ======================================================================
   Capable Countdown macro (block .c-macro--cd + inline .c-macro-cdi).
   site.js re-computes the counter every second from data-cd-* attributes.
   Sizes sm/md/lg mirror the app macro's presets.
   ====================================================================== */
.c-macro--cd {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
  padding: 0.25rem 0;
  margin: 1.25em 0;
}
.c-macro--cd.is-align-left { align-items: flex-start; }
.c-macro--cd.is-align-right { align-items: flex-end; }
.c-macro-cd__head { display: flex; flex-direction: column; gap: 0.125rem; text-align: center; }
.c-macro--cd.is-align-left .c-macro-cd__head { text-align: left; }
.c-macro--cd.is-align-right .c-macro-cd__head { text-align: right; }
.c-macro-cd__title { font-weight: 600; }
.c-macro-cd--sm .c-macro-cd__title { font-size: 0.875rem; }
.c-macro-cd--md .c-macro-cd__title { font-size: 1rem; }
.c-macro-cd--lg .c-macro-cd__title { font-size: 1.125rem; }
.c-macro-cd__target { font-size: 0.75rem; color: var(--color-text-muted); }
.c-macro-cd__tiles { display: flex; align-items: flex-start; gap: 0.5rem; }
.c-macro-cd__tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: var(--color-bg-secondary);
}
.c-macro-cd__tile.has-border { border: 1px solid var(--color-border); }
.c-macro-cd--sm .c-macro-cd__tile { min-width: 2.75rem; padding: 0.375rem 0.5rem; border-radius: 6px; gap: 0.125rem; }
.c-macro-cd--md .c-macro-cd__tile { min-width: 4rem; padding: 0.5rem 0.75rem; border-radius: 8px; gap: 0.25rem; }
.c-macro-cd--lg .c-macro-cd__tile { min-width: 6rem; padding: 0.75rem 1rem; border-radius: 12px; gap: 0.375rem; }
.c-macro-cd__value { font-weight: 700; line-height: 1; font-variant-numeric: tabular-nums; }
.c-macro-cd__value.is-accent { color: var(--color-primary); }
.c-macro-cd--sm .c-macro-cd__tile .c-macro-cd__value { font-size: 1.25rem; }
.c-macro-cd--md .c-macro-cd__tile .c-macro-cd__value { font-size: 1.875rem; }
.c-macro-cd--lg .c-macro-cd__tile .c-macro-cd__value { font-size: 3rem; }
.c-macro-cd__label {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
}
.c-macro-cd--sm .c-macro-cd__label { font-size: 9px; }
.c-macro-cd--lg .c-macro-cd__label { font-size: 0.75rem; }
.c-macro-cd__digital { width: fit-content; background: #18181b; }
.c-macro-cd__digital.has-border { border: 1px solid var(--color-border); }
.c-macro-cd--sm .c-macro-cd__digital { padding: 0.375rem 0.75rem; border-radius: 6px; font-size: 1.5rem; }
.c-macro-cd--md .c-macro-cd__digital { padding: 0.5rem 1rem; border-radius: 8px; font-size: 2.25rem; }
.c-macro-cd--lg .c-macro-cd__digital { padding: 0.75rem 1.25rem; border-radius: 12px; font-size: 3.75rem; }
.c-macro-cd__digits { font-family: var(--font-mono); font-weight: 600; font-variant-numeric: tabular-nums; }
.c-macro-cd__rings { display: flex; align-items: flex-start; gap: 0.75rem; }
.c-macro-cd__ringunit { display: flex; flex-direction: column; align-items: center; gap: 0.25rem; }
.c-macro-cd__ringwrap { position: relative; }
.c-macro-cd__ringsvg { transform: rotate(-90deg); display: block; }
.c-macro-cd__ring-track { stroke: var(--color-border); }
.c-macro-cd__ring-progress { stroke: var(--color-primary); }
.c-macro-cd__ringvalue {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.c-macro-cd--sm .c-macro-cd__ringvalue { font-size: 0.875rem; }
.c-macro-cd--md .c-macro-cd__ringvalue { font-size: 1.125rem; }
.c-macro-cd--lg .c-macro-cd__ringvalue { font-size: 1.5rem; }
.c-macro-cd__minimal { width: fit-content; font-weight: 600; font-variant-numeric: tabular-nums; }
.c-macro-cd__minimal.has-border { border: 1px solid var(--color-border); border-radius: 8px; padding: 0.375rem 0.75rem; }
.c-macro-cd--sm .c-macro-cd__minimal { font-size: 1rem; }
.c-macro-cd--md .c-macro-cd__minimal { font-size: 1.25rem; }
.c-macro-cd--lg .c-macro-cd__minimal { font-size: 1.875rem; }
.c-macro-cd__message { font-weight: 600; }
.c-macro-cd__message.is-accent { color: var(--color-primary); }
.c-macro-cd--sm .c-macro-cd__message { font-size: 1.125rem; }
.c-macro-cd--md .c-macro-cd__message { font-size: 1.5rem; }
.c-macro-cd--lg .c-macro-cd__message { font-size: 2.25rem; }
.c-macro-cdi { display: inline-flex; align-items: center; gap: 0.25rem; white-space: nowrap; }
.c-macro-cdi__tag {
  display: inline-block;
  padding: 0.05em 0.5em;
  border-radius: 4px;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  font-size: 0.85em;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

/* ======================================================================
   PDF embed macro — toolbar + canvas pages rendered client-side by pdf.js
   (dynamically imported by site.js from the sites-libs CDN).
   ====================================================================== */
.c-macro--pdf { display: flex; flex-direction: column; min-width: 0; margin: 1.25em 0; }
.c-macro-pdf__toolbar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.25rem;
  width: fit-content;
  margin: 0 auto 0.5rem;
  padding: 0.375rem 0.5rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-bg);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}
.c-macro-pdf__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
}
.c-macro-pdf__btn:hover { background: var(--color-bg-secondary); color: var(--color-text); }
.c-macro-pdf__sep { width: 1px; height: 1.25rem; background: var(--color-border); margin: 0 0.25rem; }
.c-macro-pdf__pageinput {
  width: 3rem;
  height: 1.75rem;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-bg);
  color: var(--color-text);
  font-size: 0.875rem;
}
.c-macro-pdf__pagecount { font-size: 0.875rem; color: var(--color-text-muted); padding: 0 0.25rem; user-select: none; }
.c-macro-pdf__viewport {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem;
  width: 100%;
}
.c-macro-pdf__viewport.is-scroller { overflow-y: auto; }
.c-macro-pdf__viewport canvas {
  display: block;
  max-width: 100%;
  height: auto;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}
.c-macro-pdf__status { text-align: center; font-size: 0.875rem; color: var(--color-text-muted); padding: 1rem 0; }
.c-macro-pdf__status a { color: var(--color-primary); }

/* ======================================================================
   3D model macro — interactive viewer rendered client-side by the
   Online3DViewer engine (lazily loaded by site.js from the sites-libs CDN).
   Controls mirror the Confluence macro: play/pause, zoom, fit, download.
   ====================================================================== */
.c-macro--model3d {
  position: relative;
  width: 100%;
  margin: 1.25em 0;
  border-radius: 8px;
  overflow: hidden;
  cursor: grab;
}
.c-macro--model3d.is-dragging { cursor: grabbing; }
.c-macro-model3d__stage { width: 100%; height: 100%; }
.c-macro-model3d__stage canvas { display: block; }
.c-macro-model3d__status {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  text-align: center;
  font-size: 0.875rem;
  color: var(--color-text-muted);
  background: var(--color-bg);
  pointer-events: none;
}
.c-macro--model3d.is-failed .c-macro-model3d__status {
  border: 1px dashed var(--color-border);
  border-radius: 8px;
}
.c-macro-model3d__hint {
  display: none;
  position: absolute;
  bottom: 0.5rem;
  left: 0.5rem;
  padding: 0.125rem 0.375rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: color-mix(in srgb, var(--color-bg) 80%, transparent);
  backdrop-filter: blur(4px);
  font-size: 0.625rem;
  color: var(--color-text-muted);
  pointer-events: none;
}
.c-macro-model3d__controls {
  display: none;
  position: absolute;
  bottom: 0.5rem;
  right: 0.5rem;
  align-items: center;
  gap: 0.125rem;
  padding: 0.125rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: color-mix(in srgb, var(--color-bg) 80%, transparent);
  backdrop-filter: blur(4px);
}
.c-macro--model3d.is-ready .c-macro-model3d__hint,
.c-macro--model3d.is-ready .c-macro-model3d__controls { display: flex; }
.c-macro-model3d__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
}
.c-macro-model3d__btn:hover { background: var(--color-bg-secondary); color: var(--color-text); }
.c-macro-model3d__icon--pause { display: none; }
.c-macro--model3d.is-rotating .c-macro-model3d__icon--pause { display: block; }
.c-macro--model3d.is-rotating .c-macro-model3d__icon--play { display: none; }

/* ======================================================================
   Aura macros (countdown, flip cards, profile cards, dynamic content,
   progress circles). Colors come from the stored macro config as inline
   styles; these rules cover layout only.
   ====================================================================== */
.c-macro--countdown {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin: 1.25em 0;
}
.c-macro-countdown__unit {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.c-macro-countdown__value {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 2.2em;
  min-height: 2.2em;
  padding: 0.2em;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
.c-macro-countdown--boxes .c-macro-countdown__value { border-radius: 8px; }
.c-macro-countdown--circles .c-macro-countdown__value,
.c-macro-countdown--gauge .c-macro-countdown__value { border-radius: 50%; }
.c-macro-countdown--gauge .c-macro-countdown__value {
  background:
    radial-gradient(closest-side, var(--color-bg, #fff) 79%, transparent 80% 100%),
    conic-gradient(var(--ring-color, #2684ff) var(--ring-deg, 0deg), var(--color-border, #e2e8f0) 0);
}
.c-macro-countdown__label { font-size: 0.8rem; font-weight: 600; }

.c-macro--flipcards {
  display: grid;
  gap: 16px;
  margin: 1.25em 0;
}
.c-macro-flipcards__card { perspective: 1000px; }
.c-macro-flipcards__inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}
.c-macro-flipcards__card:hover .c-macro-flipcards__inner,
.c-macro-flipcards__card:focus-within .c-macro-flipcards__inner { transform: rotateY(180deg); }
.c-macro-flipcards__face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.c-macro-flipcards__face--front { color: #fff; }
.c-macro-flipcards__face--back {
  transform: rotateY(180deg);
  background: var(--color-bg-secondary, #f8fafc);
  border: 1px solid var(--color-border, #e2e8f0);
  padding: 16px;
  text-align: center;
}
.c-macro-flipcards__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.c-macro-flipcards__overlay {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px;
  text-align: center;
}
.c-macro-flipcards__icon { font-size: 2rem; line-height: 1; }
.c-macro-flipcards__title { margin: 0; font-size: 1.1rem; }
.c-macro-flipcards__body { margin: 0; font-size: 0.9rem; }

.c-macro--profile {
  display: grid;
  gap: 16px;
  margin: 1.25em 0;
}
.c-macro-profile__card {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--color-border, #e2e8f0);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}
.c-macro-profile__image {
  position: relative;
  aspect-ratio: 16 / 10;
}
.c-macro-profile__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.c-macro-profile__tint { position: absolute; inset: 0; }
.c-macro-profile__body { padding: 12px 16px; }
.c-macro-profile__name { font-weight: 700; }
.c-macro-profile__info { font-size: 0.875rem; }

.c-macro--childtabs .c-macro-tabs__list { border-bottom: none; }
.c-macro--childtabs .c-macro-tabs__tab { text-decoration: none; display: inline-block; }

.c-macro-dynamic-content--cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  margin: 1.25em 0;
}
.c-macro-dynamic-content__card {
  display: block;
  padding: 14px 16px;
  border: 1px solid var(--color-border, #e2e8f0);
  border-radius: 8px;
  text-decoration: none;
  color: var(--color-text);
  background: var(--color-bg-secondary, #f8fafc);
  transition: border-color 0.15s, box-shadow 0.15s;
}
.c-macro-dynamic-content__card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.c-macro-dynamic-content__title { font-weight: 600; }

.c-macro-progress__circles {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  margin: 0.5em 0;
}
.c-macro-progress__circle {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}
.c-macro-progress__circle-value {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: var(--color-bg, #fff);
  font-weight: 700;
  font-size: 0.85rem;
  text-align: center;
  padding: 4px;
}

`;function m(e){let r=String(e).replace(/[<>{};]/g,"").replace(/\/\*/g,"").replace(/\*\//g,"");return(0,n.vX)(r)?r:null}var p=o(114162);function g(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function b(e){let r,{theme:o,siteTitle:a,logoSrc:t,banner:b,headerLinks:h,footerText:f,showSpaceTabs:u,spaceNames:x,showPageDates:v,showPageAuthor:y,tocMaxHeadingLevel:w,dark:_}=e;try{r=(0,p.sK)()}catch{r=void 0}let k=function(e,r={}){let o=(0,l.S$)(e,r.fontOrigin)+s.trim()+"\n"+i+"\n"+d.trim()+(r.publishedOnlyCss?"\n"+r.publishedOnlyCss.trim():"");if(!e)return o;let a={};for(let[r,o]of[["primaryColor","--color-primary"],["primaryLightColor","--color-primary-light"],["fontFamily","--font-sans"],["monoFontFamily","--font-mono"],["pageBackground","--color-bg"],["sidebarBackground","--color-bg-secondary"],["textColor","--color-text"],["textMutedColor","--color-text-muted"],["linkColor","--color-primary"],["borderColor","--color-border"],["codeBackground","--color-code-bg"],["headerBackground","--color-header-bg"],["headerTextColor","--color-header-text"]]){let t=e[r];t&&(a[o]=String(t))}e.headingColor&&(a["--color-heading"]=e.headingColor);let t=e.linkColor??e.primaryColor;if(t&&!e.primaryLightColor){let e=(0,c.GD)(t);e&&(a["--color-primary-light"]=(0,c.nj)((0,c.Lh)(e,{r:255,g:255,b:255},.85)))}if(t&&!e.headerBackground&&(a["--color-header-bg"]=String(t)),e.tokens)for(let[r,o]of Object.entries(e.tokens))a[r.startsWith("--")?r:`--${r}`]=o;let p={...(0,c.vp)({primaryColor:e.linkColor??e.primaryColor,pageBackground:e.pageBackground,textColor:e.textColor,headingColor:e.headingColor,sidebarBackground:e.sidebarBackground},a).vars};if(e.darkTokens)for(let[r,o]of Object.entries(e.darkTokens))p[r.startsWith("--")?r:`--${r}`]=o;let g=e=>Object.entries(e).map(([e,r])=>{var o;let a,t=(a=(o=e).startsWith("--")?o:`--${o}`,/^--[A-Za-z0-9-]+$/.test(a)?a:null),i=m(r);return t&&null!==i?`  ${t}: ${i};`:null}).filter(e=>null!==e).join("\n");if(Object.keys(a).length>0&&(o+=`

/* Theme overrides (light) */
:root, :root.light {
${g(a)}
}`),Object.keys(p).length>0){let e=g(p);o+=`

/* Theme overrides (dark) */
@media (prefers-color-scheme: dark) {
  :root:not(.light) {
${e.split("\n").map(e=>`  ${e}`).join("\n")}
  }
}
:root.dark, .dark {
${e}
}`}let b=e.headerBorderColor?m(e.headerBorderColor):null;if(b&&(o+=`
.site-header {
  border-bottom-color: ${b};
}`),e.headingColor&&(o+=`
.article-body h1, .article-body h2, .article-body h3, .article-body h4, .article-body h5, .article-body h6 { color: var(--color-heading); }`),e.customCss){let r=(0,n.oX)(e.customCss).css.replace(/<\/(\s*)style/gi,"<\\/$1style");r.trim()&&(o+=`

${n.q7}

/* Custom CSS overrides */
${r}`)}return o}(o,{fontOrigin:r}),z=b?`<div class="site-page-banner" style="background:${g(b.backgroundColor)};color:${g(b.textColor)}">
        <div class="site-page-banner__inner">
          <div class="site-page-banner__text">
            <p class="site-page-banner__headline">${g(b.headline||"Announcement headline")}</p>
            ${b.bodyText?`<p class="site-page-banner__body">${g(b.bodyText)}</p>`:""}
          </div>
          <button class="site-page-banner__close" aria-label="Dismiss">&#10005;</button>
        </div>
      </div>`:"",C=h.filter(e=>e.title.trim()).slice(0,10).map(e=>`<a class="header-link">${g(e.title)}</a>`).join(""),T=`
    <header class="site-header">
      <div class="site-header-inner">
        ${t?`<a class="site-header-logo"><img class="site-header-logo-img" src="${g(t)}" alt=""></a>`:""}
        <a class="site-header-title${t?" site-header-title--with-logo":""}">${g(a||"Site title")}</a>
      </div>
      <div class="site-header-center">
        <div class="site-search"><input class="site-search-input" placeholder="Search ${g(a||"this site")}..." readonly></div>
      </div>
      <div class="site-header-right">
        <nav class="header-links">${C}</nav>
        <button class="theme-toggle" aria-label="Toggle theme">◐</button>
      </div>
    </header>`,j=x.length>0?x.slice(0,4):["Guides","Reference","Release notes"],S=u?`<nav class="space-tabs-bar"><div class="space-tabs-scroll">
        ${j.map((e,r)=>`<a class="space-tab${0===r?" space-tab--active":""}">${g(e)}</a>`).join("")}
      </div></nav>`:"",$=(e,r)=>`<li class="page-tree-item"><div class="page-tree-item-row">
      <span class="page-tree-toggle-spacer"></span>
      <a class="page-tree-link${r?.active?" page-tree-link--active":""}">${g(e)}</a>
    </div></li>`,A=`
    <aside class="site-sidebar"><div class="sidebar-inner">
      <ul class="page-tree">
        ${$("Introduction")}
        ${$("Getting started",{active:!0})}
        <ul class="page-tree-children page-tree-children--expanded">
          ${$("Installation")}
          ${$("First deploy")}
        </ul>
        ${$("Configuration")}
        ${$("Troubleshooting")}
      </ul>
    </div></aside>`,F=[];y&&F.push('<span class="page-byline-author">Created by Alex Doe</span>'),v&&F.push('<span class="page-byline-date">Updated <time>2 days ago</time></span>');let B=F.length>0?`<div class="ai-toolbar"><span class="page-byline-meta">${F.join('<span class="page-byline-sep">·</span>')}</span></div>`:"",D=0===w,O=void 0===w||w<0?3:w,E=D?"":`<aside class="site-toc"><div class="toc-inner">
        <div class="toc-title">On this page</div>
        <nav class="toc">
          <a class="toc-item toc-item--active">Getting started</a>
          ${O>=2?'<a class="toc-item">Install the app</a>':""}
          ${O>=3?'<a class="toc-item toc-item--h3">Prerequisites</a>':""}
          ${O>=3?'<a class="toc-item toc-item--h3">Space selection</a>':""}
          ${O>=2?'<a class="toc-item">First deploy</a>':""}
        </nav>
      </div></aside>`,P=`
    <footer class="site-footer">
      ${f?.trim()?`<p class="site-footer-text">${g(f.trim())}</p>`:""}
      <p class="site-footer-branding">Created with <a>Capable Sites</a> and <a>Confluence</a></p>
      <p class="site-footer-report"><a>Report content</a></p>
    </footer>`,I=`
    <article class="article-body">
      <h1>Getting started</h1>
      ${B}
      <p>Publish your Confluence spaces as a fast, static site. This sample page shows how your content will look with the current appearance settings.</p>
      <h2>Install the app</h2>
      <p>Install from the marketplace, then pick the spaces to publish. See the <a>configuration reference</a> for every option, or jump straight to <a>your first deploy</a>.</p>
      <blockquote>Deploys go to a staging preview first, then promote to production when everything looks right.</blockquote>
      <h3>Prerequisites</h3>
      <p>You need at least one Confluence space with published pages. Status: <span class="status status-green">Ready</span></p>
      <div class="site-panel site-panel--info"><span class="site-panel__icon" aria-hidden="true">ℹ️</span><div class="site-panel__body"><p>Info panels, status lozenges and expand sections use the same classes as your published pages.</p></div></div>
      <details class="expand"><summary>More about deploys</summary><p>Each deploy publishes only the pages that changed.</p></details>
      <pre><code>npm run deploy --site=docs</code></pre>
      <table><thead><tr><th>Setting</th><th>Default</th></tr></thead>
      <tbody><tr><td>Visibility</td><td>Public</td></tr><tr><td>Space tabs</td><td>Off</td></tr></tbody></table>
    </article>
    <nav class="page-nav">
      <a class="page-nav-link page-nav-prev"><span class="page-nav-arrow">←</span><span class="page-nav-text"><span class="page-nav-label">Previous</span><span class="page-nav-title">Introduction</span></span></a>
      <a class="page-nav-link page-nav-next"><span class="page-nav-text"><span class="page-nav-label">Next</span><span class="page-nav-title">Configuration</span></span><span class="page-nav-arrow">→</span></a>
    </nav>`;return`<!doctype html>
<html class="${_?"dark":"light"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>${k}</style>
<style>
  /* Preview-only: keep the mock inert. */
  a, button, input { pointer-events: none; }
  body { overflow-x: hidden; }
</style>
</head>
<body class="page-content" data-space="${g(x[0]??"DOCS")}">
  ${z}
  ${T}
  ${S}
  <div class="site-layout${D?" site-layout--no-toc":""}">
    ${A}
    <main class="site-main"><div class="site-main-inner">
      ${I}
      ${P}
    </div></main>
    ${E}
  </div>
</body>
</html>`}}}]);