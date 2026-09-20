/* ============================================================
   SITE CONTROLS
   - Sets the site font on <html>
   - Builds the small-screen gate
   Shared by every page.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- FONT ----------
     One class on <html> is all the font system needs; the rest is
     the --site-font variable in site-controls.css. */
  function applyFont() {
    document.documentElement.classList.add('font-helvetica');
  }

  var DESKTOP_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="2.5" y="4" width="19" height="13" rx="1.6"/>' +
    '<path d="M8.5 21h7M12 17v4"/></svg>';

  /* ---------- MOBILE / SMALL-SCREEN GATE ----------
     This site is built for a desktop viewport. Below the mobile
     breakpoint, cover the page with a single, unambiguous message —
     no caveats, no explanation. Pure-CSS visibility (see the media
     query in site-controls.css); this just builds the markup once. */
  function buildMobileGate() {
    var gate = document.createElement('div');
    gate.className = 'desktop-only-gate';
    gate.innerHTML =
      '<div class="dog-inner">' +
        '<div class="dog-icon">' + DESKTOP_SVG + '</div>' +
        '<h1 class="dog-title">This website is only available on desktop.</h1>' +
        '<p class="dog-text">Please open it on a computer.</p>' +
      '</div>';
    document.body.appendChild(gate);
  }

  /* ---------- INIT ---------- */
  // The font goes on immediately so there's no flash of the fallback;
  // the gate needs <body>, so it waits for the DOM.
  applyFont();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildMobileGate);
  } else {
    buildMobileGate();
  }
})();
