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

  /* ---------- POND DOODLE ----------
     A hand-drawn arrow and a scribbled "come swim!" pointing at the
     Pond nav item, so it reads as a playful detour rather than a logo.
     It draws itself in once, then nudges now and again. It steps aside
     as soon as you scroll into a page, and isn't shown on the Pond
     page itself. The styling is in site-controls.css. */
  var ARROW_SVG =
    '<svg class="pond-doodle-arrow" viewBox="0 0 60 48" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path class="pd-line" pathLength="1" d="M4 44 C 18 46, 40 40, 52 12"/>' +
    '<path class="pd-head" pathLength="1" d="M44.8 17.4 L52 12 L53.1 20.9"/></svg>';

  function buildPondDoodle() {
    var link = document.querySelector('a.nav-pond');
    if (!link) return;

    // Already in the pond: no need to point the way.
    var here = location.href.split('#')[0].split('?')[0];
    if (link.href.split('#')[0] === here) return;

    var doodle = document.createElement('span');
    doodle.className = 'pond-doodle';
    doodle.setAttribute('aria-hidden', 'true');
    doodle.innerHTML = '<span class="pond-doodle-note">come swim!</span>' + ARROW_SVG;
    link.appendChild(doodle);

    function onScroll() {
      doodle.classList.toggle('is-away', window.scrollY > 60);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- INIT ---------- */
  // The font goes on immediately so there's no flash of the fallback;
  // the gate and doodle need <body>, so they wait for the DOM.
  applyFont();

  function onReady() {
    buildMobileGate();
    buildPondDoodle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();
