/* ============================================================
   HOME LOADER
   ------------------------------------------------------------
   Runs the intro on index.html: counts 0 to 100 while the
   greeting changes language and the fish swims the waterline,
   then the screen fades into the pink hero.

   WHAT YOU MIGHT WANT TO CHANGE
     COUNT_MS    how long the count takes
     WORDS       the greetings, in order (the last one stays)
     BOOST       how much one click speeds the count up

   It plays once per browsing session. To show it on every load,
   flip PLAY_EVERY_VISIT in index.html's <head>.
   ============================================================ */
(function () {
  'use strict';

  var COUNT_MS = 2400;
  var BOOST = 1.7;
  var MAX_SPEED = 6;

  /* The greeting, in order. The last one stays up for the exit. */
  var WORDS = ['Hello', '你好', 'Bonjour', 'Hola', 'こんにちは', '안녕하세요', 'Welcome'];

  var root = document.documentElement;
  var loader = document.getElementById('siteLoader');
  if (!loader) return;

  if (!root.classList.contains('is-loading')) {
    loader.parentNode.removeChild(loader);
    return;
  }

  var reduced = window.matchMedia &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) COUNT_MS = 900;

  var countEl = loader.querySelector('.ldr-count');
  var water = loader.querySelector('.ldr-water');
  var fish = document.getElementById('ldrFish');
  var greet = document.getElementById('ldrGreet');
  var tag = document.getElementById('ldrTag');

  /* desktop pages carry a 1.2x `zoom`; mouse coordinates don't */
  function zoom() {
    var v = parseFloat(getComputedStyle(root).getPropertyValue('--site-zoom'));
    return v > 0 ? v : 1;
  }

  /* ---------- progress ----------
     One smooth ease from 0 to 100, no pauses: a counter that stops
     halfway reads as broken. */
  function curve(t) {
    return (1 - Math.pow(1 - t, 2)) * 100;   // starts moving at once, settles gently
  }

  /* The ground colour moves from the blue of the waterline to the
     pink of the home hero, so the loader hands over to a page that
     is already the same colour. */
  var FROM = [226, 239, 252];   // #E2EFFC
  var TO   = [255, 228, 238];   // #FFE4EE, the hero
  function tint(k) {
    return 'rgb(' + FROM.map(function (v, i) { return Math.round(v + (TO[i] - v) * k); }).join(',') + ')';
  }

  /* ---------- greeting ---------- */
  var wordIdx = 0;
  function showWord(i) {
    if (i === wordIdx || i >= WORDS.length) return;
    wordIdx = i;
    var old = greet.querySelector('span:not(.is-out)');
    if (old) {
      old.classList.add('is-out');
      setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, 300);
    }
    var span = document.createElement('span');
    span.textContent = WORDS[i];
    if (i === WORDS.length - 1) span.classList.add('is-last');
    greet.appendChild(span);
  }

  /* ---------- bubbles behind the fish ---------- */
  var lastBubble = 0;
  function bubble(now) {
    if (reduced || now - lastBubble < 170) return;
    lastBubble = now;
    var r = fish.getBoundingClientRect();
    var w = water.getBoundingClientRect();
    var z = zoom();
    var b = document.createElement('span');
    b.className = 'ldr-bubble';
    b.style.left = ((r.left - w.left) / z + 2) + 'px';
    b.style.top = ((r.top - w.top) / z + 8 + Math.random() * 8) + 'px';
    b.style.setProperty('--s', (4 + Math.random() * 5).toFixed(1) + 'px');
    b.style.setProperty('--dx', (-4 - Math.random() * 10).toFixed(1) + 'px');
    water.appendChild(b);
    b.addEventListener('animationend', function () {
      if (b.parentNode) b.parentNode.removeChild(b);
    });
  }

  var elapsed = 0;
  var last = null;
  var speed = 1;
  var finished = false;
  var shownCount = -1;

  function frame() {
    var now;
    /* Real elapsed time, not frames: if the browser drops frames
       while the page loads, the count still lands on time. */
    now = performance.now();
    if (last === null) last = now;
    elapsed += (now - last) * speed;
    last = now;

    var t = Math.min(elapsed / COUNT_MS, 1);
    var p = curve(t);
    var k = p / 100;

    var n = Math.round(p);
    if (n !== shownCount) {
      shownCount = n;
      countEl.textContent = ('00' + n).slice(-3);
      if (tag) tag.textContent = n + '%';
    }
    water.style.setProperty('--p', k.toFixed(4));
    loader.style.backgroundColor = tint(k);
    // Words run a little ahead of the count, so "Welcome" has a beat.
    showWord(Math.min(WORDS.length - 1, Math.floor(Math.min(t / 0.85, 1) * (WORDS.length - 1))));
    bubble(now);

    if (t >= 1) finish();
  }

  function loop() {
    if (finished) return;
    frame();
    if (!finished) requestAnimationFrame(loop);
  }

  /* A backup tick, for when animation frames are held back
     entirely (a busy or background tab). */
  var backup = setInterval(function () {
    if (finished) { clearInterval(backup); return; }
    if (last !== null && performance.now() - last > 60) frame();
  }, 50);

  /* ---------- exit ----------
     The words lift away, then the whole screen fades into the hero
     underneath, which is the same pink by now. Opacity only, so the
     browser never has to repaint a moving full-screen layer. */
  function finish() {
    if (finished) return;
    finished = true;
    showWord(WORDS.length - 1);

    try { sessionStorage.setItem('sisiLoaderSeen', '1'); } catch (e) {}

    setTimeout(function () {
      loader.classList.add('is-done');
      root.classList.remove('is-loading');
      if ('scrollRestoration' in history) history.scrollRestoration = 'auto';

      setTimeout(function () {
        window.removeEventListener('keydown', onKey);
        if (loader.parentNode) loader.parentNode.removeChild(loader);
      }, 1100);
    }, reduced ? 60 : 380);
  }

  /* Failsafe: never leave a visitor staring at the loader. */
  setTimeout(function () { if (!finished) finish(); }, COUNT_MS + 6000);

  /* ---------- click to speed up ---------- */
  function boost(e) {
    if (finished) return;
    speed = Math.min(speed * BOOST, MAX_SPEED);
    loader.classList.add('is-boosted');

    if (reduced || e.clientX === undefined) return;

    var z = zoom();
    for (var k = 0; k < 2; k++) {
      (function (k) {
        var ripple = document.createElement('span');
        ripple.className = 'ldr-ripple';
        ripple.style.left = (e.clientX / z) + 'px';
        ripple.style.top = (e.clientY / z) + 'px';
        ripple.style.animationDelay = (k * 0.12) + 's';
        loader.appendChild(ripple);
        ripple.addEventListener('animationend', function () {
          if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
        });
      })(k);
    }
  }

  function onKey(e) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') boost(e);
  }

  loader.addEventListener('click', boost);
  window.addEventListener('keydown', onKey);

  setTimeout(function () {
    if (!finished) loader.classList.add('is-hinting');
  }, 900);

  requestAnimationFrame(loop);
})();
