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
        '<p class="dog-kicker">Sisi Wang &middot; Portfolio &rsquo;26</p>' +
        /* A fishbowl too small for the fish: it swims to the glass,
           bumps it, turns round and tries the other side. */
        '<div class="dog-bowl" aria-hidden="true">' +
          '<svg class="dog-glass" viewBox="0 0 200 180">' +
            '<defs><clipPath id="dogClip"><path d="M58 28 C20 46 10 92 30 128 C48 160 152 160 170 128 C190 92 180 46 142 28 Z"/></clipPath></defs>' +
            '<g clip-path="url(#dogClip)">' +
              '<path class="dog-water" d="M0 62 Q 25 54 50 62 T 100 62 T 150 62 T 200 62 T 250 62 T 300 62 V 200 H 0 Z"/>' +
            '</g>' +
            '<path d="M58 28 C20 46 10 92 30 128 C48 160 152 160 170 128 C190 92 180 46 142 28" fill="none" stroke="#17171B" stroke-width="2.5" stroke-linecap="round"/>' +
            '<path d="M50 24 H150" stroke="#17171B" stroke-width="2.5" stroke-linecap="round"/>' +
            '<path d="M44 70 Q 38 96 50 120" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>' +
            '<path d="M70 150 Q 100 158 130 150" fill="none" stroke="#FF8FB8" stroke-width="5" stroke-linecap="round"/>' +
          '</svg>' +
          '<span class="dog-swim"><span class="dog-fish">' + FISH_SVG + '</span></span>' +
          '<i class="dog-bub"></i><i class="dog-bub"></i><i class="dog-bub"></i>' +
        '</div>' +
        '<h1 class="dog-title">This pond is a little <em>too small</em> here.</h1>' +
        '<p class="dog-text">This website is only available on desktop. Please open it on a computer, where there&rsquo;s room to swim.</p>' +
        '<button type="button" class="dog-copy">Copy the link for later</button>' +
        '<p class="dog-note">Best on a screen 1024px or wider</p>' +
      '</div>';
    document.body.appendChild(gate);

    var btn = gate.querySelector('.dog-copy');
    btn.addEventListener('click', function () {
      var url = location.href.split('#')[0];
      function done() {
        btn.textContent = 'Link copied';
        btn.classList.add('is-done');
        setTimeout(function () {
          btn.textContent = 'Copy the link for later';
          btn.classList.remove('is-done');
        }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { prompt('Copy this link:', url); });
      } else {
        prompt('Copy this link:', url);
      }
    });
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

    // Coming back to a page (back button, restored scroll) can skip the
    // first check or leave the draw-in finished long ago: look again,
    // and replay the doodle when the page is restored from the cache.
    window.addEventListener('load', onScroll);
    window.addEventListener('pageshow', function (e) {
      onScroll();
      if (e.persisted) {
        var fresh = doodle.cloneNode(true);
        doodle.parentNode.replaceChild(fresh, doodle);
        doodle = fresh;
        onScroll();
      }
    });
  }

  /* ---------- INIT ---------- */
  // The font goes on immediately so there's no flash of the fallback;
  // the gate and doodle need <body>, so they wait for the DOM.
  applyFont();

  /* ---------- NAV: brand mark + current page ----------
     The brand sits at the left end of the nav on every page, and
     whichever link points at this page is marked as current. */
  /* The tab icon's fish, flat. Facing left like the favicon. */
  var FISH_SVG =
    '<svg viewBox="0 0 30 19" focusable="false">' +
      '<g class="fish-tail"><path d="M20.5 9.5 L29 2.8 Q27.2 9.5 29 16.2 Z" fill="#1D4F86"/></g>' +
      '<path d="M12.6 3.2 Q15.6 0.2 19.4 1.4 L17.6 4.6 Z" fill="#1D4F86"/>' +
      '<path d="M1 9.6 C3.6 3.4 10.6 1.8 16.4 3.6 C19.8 4.7 21.6 7 22.4 9.5 C21.6 12 19.8 14.3 16.4 15.4 C10.6 17.2 3.6 15.6 1 9.6 Z" fill="#4E8BC4"/>' +
      '<path d="M1 9.6 C3.6 15.6 10.6 17.2 16.4 15.4 C13 15.2 6 14.4 2.6 10.6 Z" fill="#E2EFFC" opacity=".9"/>' +
      '<path d="M10.6 4.4 Q13.2 9.5 10.6 14.6" fill="none" stroke="#1D4F86" stroke-width=".9" stroke-linecap="round" opacity=".55"/>' +
      '<circle cx="6" cy="8" r="1.7" fill="#17171B"/><circle cx="5.5" cy="7.5" r=".5" fill="#fff"/>' +
      '<circle cx="7.6" cy="11.4" r="1.1" fill="#FF8FB8" opacity=".85"/>' +
    '</svg>';

  function buildNavChrome() {
    var nav = document.querySelector('.navbar');
    if (!nav) return;

    var homeLink = nav.querySelector('.nav-list a');
    if (homeLink && !nav.querySelector('.site-brand')) {
      var brand = document.createElement('a');
      brand.className = 'site-brand';
      brand.href = homeLink.getAttribute('href');
      brand.setAttribute('aria-label', 'Sisi Wang, home');
      brand.title = 'Back to the home page';
      brand.innerHTML =
        '<span class="site-brand-fish" aria-hidden="true">' + FISH_SVG + '<b></b><b></b></span>' +
        '<span class="site-brand-name">Sisi Wang</span>' +
        '<span class="site-brand-home" aria-hidden="true"><svg viewBox="0 0 12 12" focusable="false"><path d="M1.5 6 6 1.8 10.5 6M3 5v5h2.4V7.4h1.2V10H9V5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>Home</span>';
      nav.insertBefore(brand, nav.firstChild);

      /* The fish is the way home now, so the list drops its own
         Home item. */
      if (/^\s*home\s*$/i.test(homeLink.textContent)) {
        var li = homeLink.closest('li');
        if (li) li.parentNode.removeChild(li);
      }
    }

    var here = location.pathname.replace(/\/$/, '/index.html');
    var brandEl = nav.querySelector('.site-brand');
    if (brandEl && new URL(brandEl.getAttribute('href'), location.href).pathname === here) {
      brandEl.classList.add('is-current');
      brandEl.setAttribute('aria-current', 'page');
    }
    nav.querySelectorAll('.nav-list a').forEach(function (a) {
      var path = new URL(a.getAttribute('href'), location.href).pathname;
      if (path === here) {
        a.classList.add('is-current');
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  function onReady() {
    buildNavChrome();
    buildMobileGate();
    buildPondDoodle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();
