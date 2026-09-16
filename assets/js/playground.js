/* ============================================================
   PLAYGROUND  —  pages/interest.html
   ------------------------------------------------------------
   An open underwater canvas. Each thing Sisi cares about floats
   somewhere on one big plane; you drag around to find it.
   Multi-image entries sit as photo stacks that open up when
   clicked.

   TO ADD SOMETHING NEW
   --------------------
   Add one object to the ITEMS array below. That's the only edit
   needed — layout, stacking, the minimap and the lightbox all
   read from it.

     {
       title:  'What it is',
       tag:    'SMALL LABEL',            // shown under the title
       x: 1200, y: 800,                  // world position, px
       w: 260,  h: 200,                  // card width / image height
       rot: -3,                          // resting tilt, degrees
       note:  'A sentence for the lightbox.',
       link:  'prototype.html',          // optional "read more"
       images: ['one.png', 'two.png']    // 2+ images  ->  a stack
     }

   Bare filenames resolve to assets/images/. Anything starting
   with "." or "/" is used as written, so other folders work too
   (e.g. '../assets/LLG/landing/Landing pc.jpg').

   WORLD SIZE
   ----------
   WORLD below is the hard edge of the canvas — panning clamps to
   it, so the page can never drift off into empty water. It is
   currently sized for the nine interests below; as you add things,
   grow it to match or the canvas will feel crowded.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- the plane everything lives on ---------- */
  var WORLD = { w: 2500, h: 1820 };

  /* How deep the bottom of the world reads as, for the gauge. */
  var MAX_DEPTH_M = 40;

  var ITEMS = [
    /* ===== SURFACE — the loud, outdoor, competitive ones ===== */
    {
      title: 'Tennis', tag: 'Varsity · 4 years',
      x: 168, y: 232, w: 250, h: 195, rot: -0.8,
      note: 'Picked it up my first week of high school and finished as a varsity player. We took the championship — the first one in fourteen years.',
      images: ['tennis.jpg', 'tennis.png']
    },
    {
      title: 'Volleyball', tag: 'Self-taught',
      x: 636, y: 151, w: 225, h: 250, rot: 3.5,
      note: 'Taught myself the basics in 9th grade out of pure stubbornness, made varsity, finished second at a major tournament. Still playing intramural.',
      images: ['volleyball.jpg']
    },
    {
      title: 'Track & Field', tag: 'Throw · Top 5',
      x: 1085, y: 268, w: 245, h: 200, rot: 3.7,
      note: 'The sport where I found out I had a natural talent. No formal training, first place two years running, then top five throughout the circuit.',
      images: ['tandf.jpeg']
    },
    {
      title: 'Art & Drawing', tag: 'Exhibited · Awarded',
      x: 1567, y: 207, w: 255, h: 215, rot: -2.2,
      note: 'On the school art team through high school, with work exhibited internationally and a few pieces that picked up awards. Still the fastest way I have of saying something.',
      images: ['drawing2.jpg']
    },
    {
      kind: 'note',
      x: 2056, y: 292, w: 330, rot: -1.3,
      html: 'Everything here floats. Drag anywhere to swim, and the deeper you go the quieter it gets.<br><em>— none of this was assigned</em>'
    },

    /* ===== MID WATER — the slow, indoor, practised ones ===== */
    {
      title: 'Peking Opera', tag: 'Since 1st grade',
      x: 339, y: 811, w: 235, h: 235, rot: 2.6,
      note: 'Learning it since first grade. I have performed abroad and at the National Theatre, and kept performing at international events through high school.',
      images: ['oprea.jpg']
    },
    {
      title: 'Calligraphy', tag: 'Certified',
      x: 855, y: 747, w: 250, h: 195, rot: 0.0,
      note: 'Started in first grade, certified later. In high school I ran calligraphy for the Chinese Culture Club, especially around Lunar New Year.',
      images: ['shufa.jpg']
    },
    {
      title: 'Piano', tag: 'Since age five',
      x: 1331, y: 723, w: 240, h: 225, rot: 1.2,
      note: 'Five years old, then a long break, then self-teaching hard classical pieces to audition for the school music team. Two years of auditions before I got the spot.',
      images: ['piano.jpg']
    },
    {
      title: 'Crochet', tag: 'Quiet hours',
      x: 1819, y: 692, w: 220, h: 230, rot: -4.5,
      note: 'Taught myself in my last year of high school. It is the hobby I reach for when I need my head to go quiet.',
      images: ['crochet.jpg']
    },

    /* ===== THE BOTTOM ===== */
    {
      title: 'Scuba Diving', tag: 'Advanced certified',
      x: 545, y: 1290, w: 330, h: 250, rot: -3.1,
      note: 'Advanced certified. Being underwater is the closest thing I know to entering a different world, and it is where the rest of this page came from.',
      images: ['diving.jpg']
    },
    {
      kind: 'note',
      x: 1530, y: 1356, w: 300, rot: 0.1,
      html: 'You have reached the bottom.<br><em>Thanks for swimming all the way down.</em>'
    }
  ];

  /* ============================================================
     SETUP
     ============================================================ */
  var root  = document.documentElement;
  var world = document.getElementById('pgWorld');
  var view  = document.getElementById('pgViewport');
  if (!world || !view) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* Smaller screens get the same world at a smaller scale so more of
     it fits on screen at once. */
  function scaleFor(w) {
    if (w < 700)  return 0.55;
    if (w < 1100) return 0.75;
    return 1;
  }
  var SCALE = scaleFor(window.innerWidth);

  /* site-controls.css puts `zoom: 1.2` on :root for desktop widths.
     Pointer coordinates stay in real screen pixels while the world's
     transform is in the zoomed CSS space, so drags would run 1.2x too
     fast. Measuring a known-width probe gives the ratio without having
     to hardcode (or care about) the zoom value. */
  function measureClientScale() {
    var p = document.createElement('div');
    p.style.cssText = 'position:fixed;left:0;top:0;width:100px;height:1px;' +
                      'visibility:hidden;pointer-events:none;';
    document.body.appendChild(p);
    var f = p.getBoundingClientRect().width / 100;
    p.parentNode.removeChild(p);
    return (f > 0.05 && f < 20) ? f : 1;
  }
  var CS = measureClientScale();

  /* Screen pixels per world pixel. */
  function px() { return CS * SCALE; }

  function resolveSrc(p) {
    return encodeURI(/^[./]/.test(p) ? p : '../assets/images/' + p);
  }

  function rand(seed) {                    // deterministic per-item jitter
    var x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  }

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  /* ============================================================
     BUILD THE WORLD
     ============================================================ */
  world.style.width  = WORLD.w + 'px';
  world.style.height = WORLD.h + 'px';

  ITEMS.forEach(function (item, i) {
    var el = document.createElement(item.kind === 'note' ? 'div' : 'button');
    el.className = 'pg-item';
    el.style.left = item.x + 'px';
    el.style.top  = item.y + 'px';
    el.style.setProperty('--w', item.w + 'px');

    /* Each thing bobs on its own clock, otherwise the whole canvas
       breathes in unison and reads as one animation instead of many. */
    el.style.setProperty('--dur',   (7 + rand(i + 1) * 6).toFixed(2) + 's');
    el.style.setProperty('--delay', (-rand(i + 7) * 9).toFixed(2) + 's');
    el.style.setProperty('--bob',   (-9 - rand(i + 13) * 13).toFixed(1) + 'px');
    el.style.setProperty('--drift', ((rand(i + 21) - 0.5) * 18).toFixed(1) + 'px');

    var tilt = document.createElement('div');
    tilt.className = 'pg-tilt';
    tilt.style.setProperty('--rot', (item.rot || 0) + 'deg');

    if (item.kind === 'note') {
      var note = document.createElement('p');
      note.className = 'pg-note';
      note.innerHTML = item.html;
      tilt.appendChild(note);
    } else {
      el.type = 'button';
      el.style.cssText += ';padding:0;border:0;background:none;font:inherit;text-align:left;';
      el.setAttribute('aria-label',
        item.title + (item.images.length > 1 ? ' — ' + item.images.length + ' images' : ''));

      var stack = document.createElement('div');
      stack.className = 'pg-stack';

      /* Two blank sheets behind the photo are what make a stack read as
         a stack without paying to load more images up front. */
      var ghosts = Math.min(item.images.length - 1, 2);
      for (var g = 0; g < ghosts; g++) {
        var ghost = document.createElement('div');
        ghost.className = 'pg-card is-ghost';
        var dir = (g % 2 === 0) ? 1 : -1;
        ghost.style.setProperty('--gr', (dir * (2.5 + g * 1.6)).toFixed(1) + 'deg');
        ghost.style.setProperty('--gx', (dir * (5 + g * 4)) + 'px');
        ghost.style.setProperty('--gy', (4 + g * 4) + 'px');
        stack.appendChild(ghost);
      }

      var card = document.createElement('div');
      card.className = 'pg-card is-top';
      var img = document.createElement('img');
      img.src = resolveSrc(item.images[0]);
      img.alt = item.title;
      img.loading = 'lazy';
      img.draggable = false;
      img.style.setProperty('--h', item.h + 'px');
      card.appendChild(img);
      stack.appendChild(card);

      if (item.images.length > 1) {
        var count = document.createElement('span');
        count.className = 'pg-count';
        count.setAttribute('data-no-i18n', '');
        count.textContent = item.images.length;
        stack.appendChild(count);
      }

      tilt.appendChild(stack);

      var cap = document.createElement('div');
      cap.className = 'pg-cap';
      cap.innerHTML = '<div class="pg-cap-title"></div><div class="pg-cap-tag"></div>';
      cap.querySelector('.pg-cap-title').textContent = item.title;
      cap.querySelector('.pg-cap-tag').textContent   = item.tag;
      tilt.appendChild(cap);

      el.addEventListener('click', function () {
        if (dragMoved) return;             // that click was the end of a drag
        openLightbox(item);
      });
    }

    el.appendChild(tilt);
    world.appendChild(el);
  });

  /* ============================================================
     CAMERA
     `cam` is the world coordinate sitting at the top-left of the
     viewport. Everything else is derived from it.
     ============================================================ */
  var cam  = { x: 0, y: 0 };               // rendered
  var camT = { x: 0, y: 0 };               // where it is heading
  var vel  = { x: 0, y: 0 };               // momentum after a throw

  function viewW() { return window.innerWidth  / px(); }
  function viewH() { return window.innerHeight / px(); }

  function clampCam(c) {
    var mx = WORLD.w - viewW();
    var my = WORLD.h - viewH();
    c.x = mx <= 0 ? mx / 2 : clamp(c.x, 0, mx);
    c.y = my <= 0 ? my / 2 : clamp(c.y, 0, my);
  }

  /* Open looking at the shallow left of the world, slightly in from the
     corner so nothing is flush against the edge. */
  camT.x = 120;
  camT.y = 60;
  clampCam(camT);
  cam.x = camT.x;
  cam.y = camT.y;

  /* ---------- dragging ---------- */
  var dragging = false, dragId = null, dragMoved = false;
  var last = { x: 0, y: 0 };
  var hint = document.getElementById('pgHint');
  var hintDone = false;

  function dismissHint() {
    if (hintDone || !hint) return;
    hintDone = true;
    hint.classList.add('is-gone');
  }

  /* Deliberately NOT setPointerCapture: capturing the pointer also
     retargets the follow-up `click` to the viewport, which would stop
     any card from ever opening. Listening on window instead keeps the
     drag alive outside the element without stealing the click. */
  view.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true;
    dragMoved = false;
    dragId = e.pointerId;
    last.x = e.clientX;
    last.y = e.clientY;
    vel.x = vel.y = 0;
    view.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', function (e) {
    if (!dragging || e.pointerId !== dragId) return;
    var dx = e.clientX - last.x;
    var dy = e.clientY - last.y;
    last.x = e.clientX;
    last.y = e.clientY;

    if (Math.abs(dx) + Math.abs(dy) > 2) {
      dragMoved = true;
      dismissHint();
    }

    camT.x -= dx / px();
    camT.y -= dy / px();
    clampCam(camT);

    /* Keep the last movement as the throw velocity. */
    vel.x = -dx / px();
    vel.y = -dy / px();
  });

  function endDrag(e) {
    if (!dragging || (e && e.pointerId !== dragId)) return;
    dragging = false;
    view.classList.remove('is-dragging');
    /* A click fires right after pointerup; clear the flag once that has
       had its chance to run. */
    setTimeout(function () { dragMoved = false; }, 0);
  }

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  /* Releasing outside the window never sends pointerup. */
  window.addEventListener('blur', function () { endDrag(null); });

  /* ---------- wheel / trackpad ---------- */
  view.addEventListener('wheel', function (e) {
    e.preventDefault();
    dismissHint();
    vel.x = vel.y = 0;
    /* Line-mode wheels report ~3 lines per notch; normalise to pixels. */
    var k = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? window.innerHeight : 1;
    camT.x += (e.deltaX * k) / px();
    camT.y += (e.deltaY * k) / px();
    clampCam(camT);
  }, { passive: false });

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    if (lbOpen) return;                    // the lightbox owns the keys
    var step = e.shiftKey ? 520 : 180;
    var moved = true;
    switch (e.key) {
      case 'ArrowLeft':  camT.x -= step; break;
      case 'ArrowRight': camT.x += step; break;
      case 'ArrowUp':    camT.y -= step; break;
      case 'ArrowDown':  camT.y += step; break;
      case 'Home':       camT.x = 120; camT.y = 0; break;
      case 'End':        camT.y = WORLD.h; break;
      default: moved = false;
    }
    if (!moved) return;
    e.preventDefault();
    vel.x = vel.y = 0;
    clampCam(camT);
    dismissHint();
  });

  /* ---------- back to the surface ---------- */
  var surfaceBtn = document.getElementById('pgSurface');
  surfaceBtn.addEventListener('click', function () {
    vel.x = vel.y = 0;
    camT.x = 120;
    camT.y = 0;
    clampCam(camT);
  });

  /* ============================================================
     DEPTH  →  COLOUR
     One ramp drives the water, the ink, the card stock and the
     shadows, so the whole page dims together as you sink.
     ============================================================ */
  var WATER = [
    [0.00, [255, 244, 249]],
    [0.09, [255, 226, 238]],
    [0.22, [206, 231, 252]],
    [0.42, [150, 203, 252]],
    [0.62, [ 78, 139, 196]],
    [0.80, [ 30,  80, 128]],
    [1.00, [  6,  26,  48]]
  ];

  function mix(a, b, t) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t)
    ];
  }

  function waterAt(d) {
    d = clamp(d, 0, 1);
    for (var i = 1; i < WATER.length; i++) {
      if (d <= WATER[i][0]) {
        var lo = WATER[i - 1], hi = WATER[i];
        return mix(lo[1], hi[1], (d - lo[0]) / (hi[0] - lo[0]));
      }
    }
    return WATER[WATER.length - 1][1];
  }

  function rgb(c)        { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; }
  function rgba(c, a)    { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

  var INK_LIGHT = [42, 42, 42];
  var INK_DARK  = [233, 244, 255];
  var CARD_TOP  = [255, 255, 255];
  var CARD_DEEP = [14, 42, 66];
  var ACC_TOP   = [255, 153, 190];
  var ACC_DEEP  = [255, 194, 217];

  var knob   = document.getElementById('pgKnob');
  var readEl = document.getElementById('pgRead');
  var rays   = document.getElementById('pgRays');

  /* fishDepth is read by the canvas so the fish lights up down deep. */
  var fishDepth = 0;

  /* Depth is measured against how far the camera can actually travel,
     not against the raw world height. The camera clamps half a screen
     in from each edge, so raw y/WORLD.h could never reach either end of
     the ramp — the bottom would stay mid-blue instead of going black.
     This way 0 is "scrolled to the top" and 1 is "scrolled to the
     bottom" whatever size the world or the window is. */
  function depthAt(y) {
    var vh = viewH();
    var lo = vh / 2;
    var hi = WORLD.h - vh / 2;
    return hi > lo ? clamp((y - lo) / (hi - lo), 0, 1) : 0;
  }

  function paintDepth() {
    var vh = viewH();
    var topD = depthAt(cam.y);
    var botD = depthAt(cam.y + vh);
    var midD = depthAt(cam.y + vh / 2);
    fishDepth = midD;

    root.style.setProperty('--pg-water-top', rgb(waterAt(topD)));
    root.style.setProperty('--pg-water-bot', rgb(waterAt(botD)));

    /* Text flips from near-black to near-white halfway down. The flip
       is deliberately quick: the water passes through a mid-tone there,
       so a slow crossfade would leave mid-grey text on mid-blue water
       for a third of the page. A narrow band makes it read as the light
       changing as you descend, which is what it looks like anyway. */
    var t = clamp((midD - 0.47) / 0.06, 0, 1);
    var ink = mix(INK_LIGHT, INK_DARK, t);
    root.style.setProperty('--pg-ink', rgb(ink));
    root.style.setProperty('--pg-ink-soft', rgba(ink, 0.6));

    /* Captions sit straight on the water, so they carry a halo of the
       opposite polarity to whatever the ink is doing — pale behind dark
       text up top, near-black behind pale text down deep. It crosses on
       the same narrow band as the ink, so the two never cancel out. */
    root.style.setProperty('--pg-ink-halo',
      rgba(mix([255, 255, 255], [3, 16, 32], t), 0.7));
    root.style.setProperty('--pg-card', rgb(mix(CARD_TOP, CARD_DEEP, t)));
    root.style.setProperty('--pg-accent', rgb(mix(ACC_TOP, ACC_DEEP, t)));
    root.style.setProperty('--pg-line',
      t < 0.5 ? 'rgba(78,139,196,' + (0.35 - t * 0.1).toFixed(2) + ')'
              : 'rgba(194,225,252,' + (0.20 + t * 0.16).toFixed(2) + ')');
    root.style.setProperty('--pg-shadow',
      'rgba(' + Math.round(78 - 72 * t) + ',' + Math.round(139 - 127 * t) + ',' +
      Math.round(196 - 166 * t) + ',' + (0.22 + t * 0.3).toFixed(2) + ')');

    rays.style.opacity = clamp(1 - topD * 3.4, 0, 1).toFixed(3);

    knob.style.top = (midD * 100).toFixed(2) + '%';
    readEl.textContent = '−' + Math.round(midD * MAX_DEPTH_M) + ' m';

    surfaceBtn.classList.toggle('is-on', midD > 0.12);
  }

  /* ============================================================
     MINIMAP
     ============================================================ */
  var map      = document.getElementById('pgMap');
  var mapInner = document.getElementById('pgMapInner');
  var mapView  = document.getElementById('pgMapView');

  mapInner.style.paddingTop = (WORLD.h / WORLD.w * 100) + '%';

  ITEMS.forEach(function (item) {
    if (item.kind === 'note') return;
    var dot = document.createElement('span');
    dot.className = 'pg-map-dot';
    dot.style.left = ((item.x + item.w / 2) / WORLD.w * 100) + '%';
    dot.style.top  = ((item.y + 110)        / WORLD.h * 100) + '%';
    mapInner.insertBefore(dot, mapView);
  });

  map.addEventListener('pointerdown', function (e) {
    var r = mapInner.getBoundingClientRect();
    if (r.width <= 0) return;
    vel.x = vel.y = 0;
    camT.x = ((e.clientX - r.left) / r.width)  * WORLD.w - viewW() / 2;
    camT.y = ((e.clientY - r.top)  / r.height) * WORLD.h - viewH() / 2;
    clampCam(camT);
    dismissHint();
    e.stopPropagation();
  });

  function paintMap() {
    mapView.style.left   = (cam.x / WORLD.w * 100) + '%';
    mapView.style.top    = (cam.y / WORLD.h * 100) + '%';
    mapView.style.width  = clamp(viewW() / WORLD.w * 100, 2, 100) + '%';
    mapView.style.height = clamp(viewH() / WORLD.h * 100, 2, 100) + '%';
  }

  /* ============================================================
     LIGHTBOX
     Level 1 is the stack fanned out; level 2 is one image large.
     Clicking the water behind it closes the whole thing.
     ============================================================ */
  var lb       = document.getElementById('pgLb');
  var lbVeil   = document.getElementById('pgLbVeil');
  var lbTag    = document.getElementById('pgLbTag');
  var lbTitle  = document.getElementById('pgLbTitle');
  var lbNote   = document.getElementById('pgLbNote');
  var lbLink   = document.getElementById('pgLbLink');
  var lbBack   = document.getElementById('pgLbBack');
  var lbClose  = document.getElementById('pgLbClose');
  var spread   = document.getElementById('pgSpread');
  var focusImg = document.getElementById('pgFocusImg');
  var focusMeta= document.getElementById('pgFocusMeta');
  var prevBtn  = document.getElementById('pgPrev');
  var nextBtn  = document.getElementById('pgNext');

  var lbOpen = false, lbItem = null, lbIndex = 0;

  function openLightbox(item) {
    lbItem = item;
    lbOpen = true;

    lbTag.textContent   = item.tag;
    lbTitle.textContent = item.title;
    lbNote.textContent  = item.note || '';

    if (item.link) {
      lbLink.href = item.link;
      lbLink.hidden = false;
    } else {
      lbLink.hidden = true;
    }

    spread.innerHTML = '';
    item.images.forEach(function (name, i) {
      var sheet = document.createElement('button');
      sheet.type = 'button';
      sheet.className = 'pg-sheet';
      sheet.style.setProperty('--sr', ((rand(i + 3) - 0.5) * 3.4).toFixed(2) + 'deg');
      sheet.style.setProperty('--sd', (i * 0.045).toFixed(3) + 's');

      var im = document.createElement('img');
      im.src = resolveSrc(name);
      im.alt = item.title + ' — ' + (i + 1);
      im.loading = 'lazy';
      im.draggable = false;
      sheet.appendChild(im);

      var n = document.createElement('div');
      n.className = 'pg-sheet-n';
      n.setAttribute('data-no-i18n', '');
      n.textContent = String(i + 1).padStart(2, '0') + ' / ' +
                      String(item.images.length).padStart(2, '0');
      sheet.appendChild(n);

      sheet.addEventListener('click', function () { showFocus(i); });
      spread.appendChild(sheet);
    });

    lb.classList.add('is-open');
    lb.classList.remove('is-focus');

    /* A single image has nothing to fan out, so skip straight to it. */
    var single = item.images.length === 1;
    lb.classList.toggle('is-single', single);
    if (single) showFocus(0);

    lbClose.focus();
  }

  function showFocus(i) {
    lbIndex = (i + lbItem.images.length) % lbItem.images.length;
    focusImg.src = resolveSrc(lbItem.images[lbIndex]);
    focusImg.alt = lbItem.title + ' — ' + (lbIndex + 1);
    focusMeta.textContent = String(lbIndex + 1).padStart(2, '0') + ' / ' +
                            String(lbItem.images.length).padStart(2, '0');

    var many = lbItem.images.length > 1;
    prevBtn.hidden = !many;
    nextBtn.hidden = !many;
    lb.classList.add('is-focus');

    /* Restart the entry animation on every change. */
    focusImg.style.animation = 'none';
    void focusImg.offsetWidth;
    focusImg.style.animation = '';
  }

  function closeLightbox() {
    lbOpen = false;
    lbItem = null;
    lb.classList.remove('is-open', 'is-focus', 'is-single');
    focusImg.removeAttribute('src');
    spread.innerHTML = '';
  }

  lbVeil.addEventListener('click', closeLightbox);
  lbClose.addEventListener('click', closeLightbox);
  lbBack.addEventListener('click', function () { lb.classList.remove('is-focus'); });
  prevBtn.addEventListener('click', function () { showFocus(lbIndex - 1); });
  nextBtn.addEventListener('click', function () { showFocus(lbIndex + 1); });

  /* Clicking the padding around the content is still "clicking elsewhere". */
  document.getElementById('pgLbBody').addEventListener('click', function (e) {
    if (e.target === this) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (!lbOpen) return;
    if (e.key === 'Escape') {
      /* Step back to the spread first, unless there is no spread. */
      if (lb.classList.contains('is-focus') && lbItem.images.length > 1) {
        lb.classList.remove('is-focus');
      } else {
        closeLightbox();
      }
    } else if (lb.classList.contains('is-focus')) {
      if (e.key === 'ArrowRight') showFocus(lbIndex + 1);
      if (e.key === 'ArrowLeft')  showFocus(lbIndex - 1);
    }
  });

  /* ============================================================
     THE FISH
     A spine of joints where joint 0 is pinned to the real cursor
     and the rest follow it at fixed link lengths. The body outline
     is drawn around that spine, so the wiggle comes out of the
     motion itself rather than a canned animation.

     site-controls.css counter-scales every <canvas> back to native
     pixels, so this is sized from window.innerWidth and reads raw
     clientX/clientY without any zoom correction.
     ============================================================ */
  var canvas = document.getElementById('pgCanvas');
  var fishOn = !coarse && !reduceMotion && !!canvas;

  var ctx, cw = 0, ch = 0, dpr = 1;

  /* Blunt head tapering to a thin tail — the radius profile is what
     makes it read as a fish rather than a worm. */
  var RADII = [5, 9.5, 12, 12.5, 11, 9, 7, 5, 3.2];
  var LINK  = 8.6;
  var FSCALE = 1.35;

  var spine = [];
  var mouse = { x: -900, y: -900, has: false };
  var bubbles = [];
  var snow = [];
  var swimPhase = 0;
  var lastT = 0;

  function sizeCanvas() {
    if (!fishOn) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width  = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    canvas.style.width  = cw + 'px';
    canvas.style.height = ch + 'px';
    ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initFish() {
    if (!fishOn) return;
    sizeCanvas();
    spine = [];
    for (var i = 0; i < RADII.length; i++) {
      spine.push({ x: -900, y: -900 + i * LINK * FSCALE });
    }
    for (var s = 0; s < 70; s++) {
      snow.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 0.5 + Math.random() * 1.7,
        vy: 0.08 + Math.random() * 0.22,
        vx: (Math.random() - 0.5) * 0.12,
        a: 0.2 + Math.random() * 0.5
      });
    }
  }

  if (fishOn) {
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.has) {
        mouse.has = true;
        /* Drop the whole body on the cursor so it doesn't streak in
           from the corner on the first move. */
        for (var i = 0; i < spine.length; i++) {
          spine[i].x = mouse.x;
          spine[i].y = mouse.y + i * LINK * FSCALE;
        }
      }
    }, { passive: true });

    document.addEventListener('mouseleave', function () { mouse.has = false; });
    document.addEventListener('mouseenter', function () { mouse.has = true; });
  }

  function smoothOutline(pts) {
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var i = 1; i < pts.length - 1; i++) {
      var mx = (pts[i].x + pts[i + 1].x) / 2;
      var my = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
  }

  function drawFish(dt) {
    var link = LINK * FSCALE;

    /* Idle wobble: when the cursor stops the fish keeps swimming in a
       small circle instead of freezing mid-water. */
    var head = spine[0];
    var dx = mouse.x - head.x;
    var dy = mouse.y - head.y;
    var speed = Math.sqrt(dx * dx + dy * dy);
    var idle = clamp(1 - speed / 26, 0, 1);

    swimPhase += dt * (0.0032 + Math.min(speed, 60) * 0.00028);

    head.x = mouse.x + Math.cos(swimPhase * 1.9) * 13 * idle;
    head.y = mouse.y + Math.sin(swimPhase * 2.6) * 9  * idle;

    /* Follow-the-leader: each joint sits exactly `link` behind the one
       in front of it, which is the whole body mechanic. */
    for (var i = 1; i < spine.length; i++) {
      var ax = spine[i].x - spine[i - 1].x;
      var ay = spine[i].y - spine[i - 1].y;
      var d = Math.sqrt(ax * ax + ay * ay) || 1;
      spine[i].x = spine[i - 1].x + (ax / d) * link;
      spine[i].y = spine[i - 1].y + (ay / d) * link;
    }

    /* Per-joint normals, used for both the outline and the fins. */
    var L = [], R = [], ang = [];
    for (var j = 0; j < spine.length; j++) {
      var p0 = j === 0 ? spine[0] : spine[j - 1];
      var p1 = j === 0 ? spine[1] : spine[j];
      var a = Math.atan2(p1.y - p0.y, p1.x - p0.x);
      ang.push(a);

      /* A little extra sway toward the tail keeps it alive when the
         cursor is moving in a straight line. */
      var sway = Math.sin(swimPhase * 3.4 - j * 0.55) * (j / spine.length) * 3.6;
      var nx = Math.cos(a + Math.PI / 2);
      var ny = Math.sin(a + Math.PI / 2);
      var r = RADII[j] * FSCALE;
      var cx = spine[j].x + nx * sway;
      var cy = spine[j].y + ny * sway;
      L.push({ x: cx + nx * r, y: cy + ny * r });
      R.push({ x: cx - nx * r, y: cy - ny * r });
    }

    /* Colour: coral near the surface, pale and glowing down deep. */
    var body = mix([255, 153, 190], [198, 232, 255], clamp((fishDepth - 0.3) / 0.4, 0, 1));
    var glow = clamp((fishDepth - 0.4) / 0.5, 0, 1);

    ctx.save();
    ctx.shadowColor = rgba(body, 0.75);
    ctx.shadowBlur = 6 + glow * 26;

    /* --- tail fin --- */
    var tail = spine[spine.length - 1];
    var ta = ang[ang.length - 1];
    var tw = Math.sin(swimPhase * 3.4 - spine.length * 0.55) * 0.5;
    var spread2 = ta + tw;
    var tipX = tail.x + Math.cos(spread2) * 26 * FSCALE;
    var tipY = tail.y + Math.sin(spread2) * 26 * FSCALE;
    var tnx = Math.cos(spread2 + Math.PI / 2) * 15 * FSCALE;
    var tny = Math.sin(spread2 + Math.PI / 2) * 15 * FSCALE;

    ctx.beginPath();
    ctx.moveTo(tail.x, tail.y);
    ctx.quadraticCurveTo(tipX * 0.55 + tail.x * 0.45, tipY * 0.55 + tail.y * 0.45,
                         tipX + tnx, tipY + tny);
    ctx.lineTo(tipX - tnx, tipY - tny);
    ctx.quadraticCurveTo(tipX * 0.55 + tail.x * 0.45, tipY * 0.55 + tail.y * 0.45,
                         tail.x, tail.y);
    ctx.closePath();
    ctx.fillStyle = rgba(body, 0.55);
    ctx.fill();

    /* --- pectoral fins --- */
    var fi = 3;
    var fa = ang[fi];
    var flap = Math.sin(swimPhase * 4.2) * 0.35;
    [1, -1].forEach(function (side) {
      var dir = fa + side * (Math.PI / 2.1) + side * flap;
      ctx.beginPath();
      ctx.moveTo(spine[fi].x, spine[fi].y);
      ctx.quadraticCurveTo(
        spine[fi].x + Math.cos(dir) * 13 * FSCALE,
        spine[fi].y + Math.sin(dir) * 13 * FSCALE,
        spine[fi].x + Math.cos(fa) * 16 * FSCALE,
        spine[fi].y + Math.sin(fa) * 16 * FSCALE
      );
      ctx.closePath();
      ctx.fillStyle = rgba(body, 0.5);
      ctx.fill();
    });

    /* --- body --- */
    var nose = {
      x: spine[0].x - Math.cos(ang[0]) * RADII[0] * FSCALE * 1.4,
      y: spine[0].y - Math.sin(ang[0]) * RADII[0] * FSCALE * 1.4
    };
    var outline = [nose].concat(L, [tail], R.slice().reverse(), [nose]);

    ctx.beginPath();
    smoothOutline(outline);
    ctx.closePath();
    ctx.fillStyle = rgba(body, 0.92);
    ctx.fill();
    ctx.restore();

    /* --- eyes --- */
    var ea = ang[1];
    var enx = Math.cos(ea + Math.PI / 2);
    var eny = Math.sin(ea + Math.PI / 2);
    var eye = { x: spine[1].x, y: spine[1].y };
    ctx.fillStyle = 'rgba(28,42,58,0.85)';
    [1, -1].forEach(function (side) {
      ctx.beginPath();
      ctx.arc(eye.x + enx * side * 5.4 * FSCALE,
              eye.y + eny * side * 5.4 * FSCALE,
              2.1 * FSCALE, 0, Math.PI * 2);
      ctx.fill();
    });

    return speed;
  }

  function spawnBubbles(speed, dt) {
    /* Bubbles only when actually swimming, and more the faster it goes. */
    if (speed < 3) return;
    var chance = Math.min(speed / 40, 1) * (dt / 16) * 0.85;
    if (Math.random() > chance) return;

    var head = spine[0];
    bubbles.push({
      x: head.x + (Math.random() - 0.5) * 12,
      y: head.y + (Math.random() - 0.5) * 12,
      r: 1.4 + Math.random() * 4.2,
      vy: 0.32 + Math.random() * 0.6,
      wob: 0.4 + Math.random() * 1.2,
      ph: Math.random() * Math.PI * 2,
      life: 1
    });
    if (bubbles.length > 220) bubbles.splice(0, bubbles.length - 220);
  }

  function drawBubbles(dt) {
    var f = dt / 16;
    for (var i = bubbles.length - 1; i >= 0; i--) {
      var b = bubbles[i];
      b.ph += 0.05 * f;
      b.y -= (b.vy + b.r * 0.06) * f;
      b.x += Math.sin(b.ph) * b.wob * 0.35 * f;
      b.life -= 0.0035 * f;

      if (b.life <= 0 || b.y < -20) { bubbles.splice(i, 1); continue; }

      var a = Math.min(b.life, 1);
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + (0.12 * a) + ')';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.55 * a) + ')';
      ctx.lineWidth = 1;
      ctx.stroke();

      /* Highlight — the thing that makes a circle read as a bubble. */
      ctx.beginPath();
      ctx.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, Math.max(b.r * 0.22, 0.6), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + (0.8 * a) + ')';
      ctx.fill();
    }
  }

  function drawSnow(dt) {
    /* Drifting particulate. Invisible up top, obvious once it's dark. */
    var a = clamp((fishDepth - 0.18) / 0.5, 0, 1);
    if (a <= 0.01) return;
    var f = dt / 16;
    ctx.fillStyle = 'rgba(255,255,255,' + (0.4 * a) + ')';
    for (var i = 0; i < snow.length; i++) {
      var s = snow[i];
      s.y += s.vy * f;
      s.x += s.vx * f;
      if (s.y > ch + 5) { s.y = -5; s.x = Math.random() * cw; }
      if (s.x < -5) s.x = cw + 5;
      if (s.x > cw + 5) s.x = -5;
      ctx.globalAlpha = s.a;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* ============================================================
     MAIN LOOP
     ============================================================ */
  function frame(now) {
    var dt = lastT ? Math.min(now - lastT, 50) : 16;
    lastT = now;

    /* Momentum after a throw. */
    if (!dragging && (Math.abs(vel.x) > 0.05 || Math.abs(vel.y) > 0.05)) {
      camT.x += vel.x;
      camT.y += vel.y;
      var before = { x: camT.x, y: camT.y };
      clampCam(camT);
      if (camT.x !== before.x) vel.x = 0;   // hit the edge, stop dead
      if (camT.y !== before.y) vel.y = 0;
      vel.x *= 0.93;
      vel.y *= 0.93;
    }

    /* Dragging wants to track the hand; drifting wants to glide. */
    var ease = dragging ? 0.55 : 0.12;
    cam.x += (camT.x - cam.x) * ease;
    cam.y += (camT.y - cam.y) * ease;

    world.style.transform =
      'translate3d(' + (-cam.x * SCALE).toFixed(2) + 'px,' +
                       (-cam.y * SCALE).toFixed(2) + 'px,0) scale(' + SCALE + ')';

    paintDepth();
    paintMap();

    if (fishOn && ctx) {
      ctx.clearRect(0, 0, cw, ch);
      if (!lbOpen && mouse.has) {
        drawSnow(dt);
        var speed = drawFish(dt);
        spawnBubbles(speed, dt);
        drawBubbles(dt);
      } else if (!lbOpen) {
        drawSnow(dt);
        drawBubbles(dt);
      }
    }

    requestAnimationFrame(frame);
  }

  /* ============================================================
     RESIZE
     ============================================================ */
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      SCALE = scaleFor(window.innerWidth);
      CS = measureClientScale();
      clampCam(camT);
      clampCam(cam);
      sizeCanvas();
    }, 120);
  });

  /* ============================================================
     GO
     ============================================================ */
  initFish();
  requestAnimationFrame(frame);

  /* Mobile menu (same behaviour as every other page). */
  var toggle = document.getElementById('mobile-menu');
  var navList = document.querySelector('.nav-list');
  if (toggle && navList) {
    toggle.addEventListener('click', function () {
      navList.classList.toggle('active');
      toggle.classList.toggle('active');
    });
  }
})();
