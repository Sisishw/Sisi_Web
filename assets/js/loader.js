/* ============================================================
   HOME LOADER
   ------------------------------------------------------------
   Runs the ~3s intro on index.html: counts 0 → 100, then lifts
   the curtain and releases the hero's own entrance animations.

   WHAT YOU MIGHT WANT TO CHANGE
     COUNT_MS    how long the count takes (default 2200ms; the
                 curtain adds ~1s on top, so ~3s in total)
     BOOST       how much one click accelerates the count

   By default the loader plays once per browsing session, so
   clicking Home from another page doesn't replay it. To show it
   on every load, flip PLAY_EVERY_VISIT in index.html's <head>.

   The <html class="is-loading"> flag is set by a small inline
   script in index.html's <head> — it has to happen before the
   first paint, which is too early for this file. Everything
   after that lives here.
   ============================================================ */
(function () {
  'use strict';

  var COUNT_MS = 2200;
  var BOOST = 1.7;
  var MAX_SPEED = 6;
  var MAGNET_RADIUS = 130;   // px of cursor influence around a letter
  var MAGNET_LIFT = 12;      // px a letter rises at closest range

  var root = document.documentElement;
  var loader = document.getElementById('siteLoader');
  if (!loader) return;

  /* Not the first visit this session — the head script already
     hid the markup, so just drop it and leave the page alone. */
  if (!root.classList.contains('is-loading')) {
    loader.parentNode.removeChild(loader);
    return;
  }

  var reduced = window.matchMedia &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) COUNT_MS = 650;

  var countEl = loader.querySelector('.ldr-count');
  var fillEl = loader.querySelector('.ldr-rule-fill');
  var chars = [].slice.call(loader.querySelectorAll('.ldr-char'));

  /* The site bakes in a 1.2x `zoom` on desktop (see
     site-controls.css). Mouse coordinates arrive unzoomed, so any
     length we hand back to CSS has to be divided by it. */
  function zoom() {
    var v = parseFloat(getComputedStyle(root).getPropertyValue('--site-zoom'));
    return v > 0 ? v : 1;
  }

  /* ---------- progress ----------
     Not linear: quick to ~85, a beat of hesitation, then the
     last stretch. A counter that climbs at a constant rate reads
     as a progress bar; one that hesitates reads as work. */
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function curve(t) {
    return t < 0.7
      ? easeOutCubic(t / 0.7) * 85
      : 85 + easeInOutCubic((t - 0.7) / 0.3) * 15;
  }

  var elapsed = 0;          // "virtual" ms — clicks make it run faster
  var last = null;
  var speed = 1;
  var finished = false;

  function frame(now) {
    if (last === null) last = now;
    elapsed += Math.min(now - last, 64) * speed;   // ignore tab-switch gaps
    last = now;

    var t = Math.min(elapsed / COUNT_MS, 1);
    var p = curve(t);

    countEl.textContent = ('00' + Math.round(p)).slice(-3);
    fillEl.style.width = p + '%';

    if (t >= 1) { finish(); return; }
    requestAnimationFrame(frame);
  }

  /* ---------- exit ---------- */
  function finish() {
    if (finished) return;
    finished = true;

    try { sessionStorage.setItem('sisiLoaderSeen', '1'); } catch (e) {}

    // Small beat on 100 before the curtain moves.
    setTimeout(function () {
      loader.classList.add('is-done');

      /* Release the hero as the panels start travelling, so its
         title fades up into a screen that's still opening rather
         than into one that's already empty. */
      setTimeout(function () {
        root.classList.remove('is-loading');
        if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
      }, 300);

      setTimeout(function () {
        window.removeEventListener('resize', measure);
        window.removeEventListener('keydown', onKey);
        if (loader.parentNode) loader.parentNode.removeChild(loader);
      }, 1500);
    }, reduced ? 80 : 180);
  }

  /* Failsafe: if anything above throws or a frame never lands,
     never leave the visitor staring at a curtain. */
  setTimeout(function () { if (!finished) finish(); }, COUNT_MS + 6000);

  /* ---------- interaction: cursor spotlight + magnetic letters ---------- */
  var mx = -9999, my = -9999;
  var rects = [];
  var tracking = false;

  function measure() {
    rects = chars.map(function (c) {
      var r = c.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
  }

  function magnet() {
    tracking = false;
    var z = zoom();

    for (var i = 0; i < chars.length; i++) {
      var r = rects[i];
      if (!r) continue;

      var dx = mx - r.x;
      var dy = my - r.y;
      var dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < MAGNET_RADIUS) {
        var pull = 1 - dist / MAGNET_RADIUS;                 // 0 → 1
        var lift = -MAGNET_LIFT * pull * pull;               // eased falloff
        var slide = (dx / MAGNET_RADIUS) * 6 * pull;
        chars[i].style.transform =
          'translate(' + (slide / z) + 'px,' + (lift / z) + 'px)';
        chars[i].classList.add('is-near');
      } else if (chars[i].style.transform) {
        chars[i].style.transform = '';
        chars[i].classList.remove('is-near');
      }
    }
  }

  function onMove(e) {
    mx = e.clientX;
    my = e.clientY;

    // Spotlight: percentages, so the baked-in zoom can't shift it.
    loader.style.setProperty('--mx', (mx / window.innerWidth * 100) + '%');
    loader.style.setProperty('--my', (my / window.innerHeight * 100) + '%');
    loader.classList.add('is-pointing');

    if (reduced || tracking) return;
    tracking = true;
    requestAnimationFrame(magnet);
  }

  /* ---------- interaction: click to speed up ---------- */
  function boost(e) {
    if (finished) return;

    speed = Math.min(speed * BOOST, MAX_SPEED);
    loader.classList.add('is-boosted');

    if (reduced || e.clientX === undefined) return;

    var z = zoom();
    var ripple = document.createElement('span');
    ripple.className = 'ldr-ripple';
    ripple.style.left = (e.clientX / z) + 'px';
    ripple.style.top = (e.clientY / z) + 'px';
    loader.appendChild(ripple);
    ripple.addEventListener('animationend', function () {
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
    });
  }

  function onKey(e) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') boost(e);
  }

  /* ---------- go ---------- */
  measure();
  // The letters are still sliding in for the first second; re-read
  // their boxes once they've settled (and whenever the window moves).
  setTimeout(measure, 1200);
  window.addEventListener('resize', measure);

  loader.addEventListener('mousemove', onMove);
  loader.addEventListener('click', boost);
  window.addEventListener('keydown', onKey);

  // The hint only appears once it's plausible someone is waiting.
  setTimeout(function () {
    if (!finished) loader.classList.add('is-hinting');
  }, 1100);

  requestAnimationFrame(frame);
})();
