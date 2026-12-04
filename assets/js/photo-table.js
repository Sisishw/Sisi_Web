/* ============================================================
   HOME: PHOTO TABLE
   ------------------------------------------------------------
   Six prints lie on a table at their own ratios (nothing is
   cropped). You can:
     - drag a print anywhere on the table,
     - click one: it slides to the middle of the table and grows,
       the others dim, and a small bar appears with previous /
       next and "Put back". Esc, a click on the table or "Put back"
       returns it to where it was,
     - "Shuffle" scatters them again, "Tidy up" lines them up.

   The page itself never locks or goes full screen, so it is
   always clear where the photo came from and where it goes back.

   SCATTER holds the starting layout, one entry per print:
     x, y   0 to 1, how far across / down the free space it sits
     r      rotation in degrees
     w      width as a share of the table (percent)
   ============================================================ */
(function () {
  'use strict';

  var table = document.getElementById('photoTable');
  if (!table) return;

  var prints = Array.prototype.slice.call(table.querySelectorAll('.print'));
  var bar = document.getElementById('tableBar');
  var countEl = document.getElementById('tableCount');
  var capEl = document.getElementById('tableCap');
  var tidyBtn = document.getElementById('tableTidy');
  var hint = document.getElementById('tableHint');

  /* The first print is the portrait, the centrepiece of the table;
     the five snapshots lie around it. */
  var SCATTER = [
    { x: 0.46, y: 0.40, r: -2, w: 30 },
    { x: 0.02, y: 0.02, r: -6, w: 23 },
    { x: 0.97, y: 0.00, r:  5, w: 31 },
    { x: 0.00, y: 0.98, r:  4, w: 31 },
    { x: 0.99, y: 0.60, r: -4, w: 30 },
    { x: 0.60, y: 0.99, r:  3, w: 20 }
  ];

  var state = SCATTER.map(function (s) { return { x: s.x, y: s.y, r: s.r, w: s.w }; });
  var tidy = false;
  var focused = -1;
  var z = 10;

  function zoom() {
    var v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-zoom'));
    return v > 0 ? v : 1;
  }
  /* The photo's real shape, read from the file once it loads (a
     camera's rotation flag can turn a landscape file portrait). */
  function ratio(el) {
    var img = el.querySelector('img');
    if (img.naturalWidth) return img.naturalWidth / img.naturalHeight;
    return (+img.getAttribute('width')) / (+img.getAttribute('height'));
  }

  /* ---------- layout ---------- */
  function place() {
    var W = table.clientWidth, H = table.clientHeight;
    table.classList.toggle('is-tidy', tidy);

    if (tidy) {
      /* Neat rows, every print the same image height, so their real
         ratios show side by side. */
      var gap = Math.max(12, W * 0.018);
      var cap = 40, pad = 20;
      var perRow = Math.ceil(prints.length / 2);
      var rows = [prints.slice(0, perRow), prints.slice(perRow)].filter(function (r) { return r.length; });
      var h = Infinity;
      rows.forEach(function (row) {
        var sum = row.reduce(function (a, el) { return a + ratio(el); }, 0);
        h = Math.min(h, (W * 0.94 - gap * (row.length - 1) - pad * row.length) / sum);
      });
      h = Math.min(h, (H * 0.9 - gap * (rows.length - 1)) / rows.length - cap - 10);
      var rowH = h + cap + 10;
      var top = (H - (rowH * rows.length + gap * (rows.length - 1))) / 2;
      var n = 0;
      rows.forEach(function (row) {
        var total = row.reduce(function (a, el) { return a + ratio(el) * h + pad; }, 0) + gap * (row.length - 1);
        var left = (W - total) / 2;
        row.forEach(function (el) {
          var w = ratio(el) * h + pad;
          el.style.width = (w / W * 100) + '%';
          el.style.left = left + 'px';
          el.style.top = top + 'px';
          el.style.setProperty('--r', (n++ % 2 ? 1 : -1) * 0.8 + 'deg');
          left += w + gap;
        });
        top += rowH + gap;
      });
      return;
    }

    prints.forEach(function (el, i) {
      var s = state[i];
      el.style.width = s.w + '%';
      var ow = el.offsetWidth, oh = el.offsetHeight;
      el.style.left = (s.x * Math.max(0, W - ow)) + 'px';
      el.style.top = (s.y * Math.max(0, H - oh)) + 'px';
      el.style.setProperty('--r', s.r + 'deg');
    });
  }

  /* ---------- open one in the middle of the table ---------- */
  function setFocus(i) {
    if (focused > -1) clearTransform(prints[focused]);
    focused = i;
    table.classList.toggle('has-focus', i > -1);
    prints.forEach(function (el, k) {
      el.classList.toggle('is-focus', k === i);
      el.setAttribute('aria-expanded', k === i ? 'true' : 'false');
    });
    if (i < 0) { bar.classList.remove('is-on'); return; }

    var el = prints[i];
    el.style.zIndex = ++z + 100;
    var W = table.clientWidth, H = table.clientHeight;
    var barSpace = 76;
    var ow = el.offsetWidth, oh = el.offsetHeight;
    var s = Math.min((W * 0.72) / ow, (H - barSpace - 24) / oh);
    var tx = (W - ow * s) / 2 - el.offsetLeft;
    var ty = (H - barSpace - oh * s) / 2 + 6 - el.offsetTop;
    el.style.setProperty('--tx', tx + 'px');
    el.style.setProperty('--ty', ty + 'px');
    el.style.setProperty('--s', s.toFixed(4));

    countEl.textContent = (i + 1) + ' / ' + prints.length;
    capEl.textContent = el.querySelector('img').alt;
    bar.classList.add('is-on');
  }
  function clearTransform(el) {
    el.style.setProperty('--tx', '0px');
    el.style.setProperty('--ty', '0px');
    el.style.setProperty('--s', '1');
  }
  function step(d) {
    if (focused < 0) return;
    setFocus((focused + d + prints.length) % prints.length);
  }
  function close() {
    if (focused < 0) return;
    var el = prints[focused];
    setFocus(-1);
    // keep it on top while it flies home
    setTimeout(function () { if (focused < 0) el.style.zIndex = ++z; }, 50);
  }

  /* ---------- dragging ---------- */
  var drag = null;
  var justDragged = false;

  prints.forEach(function (el, i) {
    el.style.zIndex = ++z;
    el.setAttribute('aria-expanded', 'false');

    el.addEventListener('pointerdown', function (e) {
      if (focused > -1 || e.button !== 0) return;
      drag = {
        el: el, i: i, id: e.pointerId,
        sx: e.clientX, sy: e.clientY,
        l: el.offsetLeft, t: el.offsetTop,
        moved: false
      };
    });

    el.addEventListener('click', function (e) {
      if (justDragged) { justDragged = false; e.preventDefault(); return; }
      e.stopPropagation();
      if (focused === i) close();
      else setFocus(i);
    });
  });

  window.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var zf = zoom();
    var dx = (e.clientX - drag.sx) / zf, dy = (e.clientY - drag.sy) / zf;
    if (!drag.moved) {
      if (Math.abs(dx) + Math.abs(dy) < 5) return;
      drag.moved = true;
      drag.el.classList.add('is-dragging');
      drag.el.style.zIndex = ++z;
      try { drag.el.setPointerCapture(e.pointerId); } catch (err) {}
      if (tidy) leaveTidy();
      if (hint) hint.classList.add('is-done');
    }
    var W = table.clientWidth, H = table.clientHeight;
    var ow = drag.el.offsetWidth, oh = drag.el.offsetHeight;
    var l = Math.max(-ow * 0.15, Math.min(W - ow * 0.85, drag.l + dx));
    var t = Math.max(-oh * 0.1, Math.min(H - oh * 0.9, drag.t + dy));
    drag.el.style.left = l + 'px';
    drag.el.style.top = t + 'px';
    // a little swing in the direction of travel
    drag.el.style.setProperty('--r', (state[drag.i].r + Math.max(-6, Math.min(6, dx * 0.04))) + 'deg');
  });

  window.addEventListener('pointerup', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.moved) {
      var el = drag.el, i = drag.i;
      var W = table.clientWidth, H = table.clientHeight;
      state[i].x = W > el.offsetWidth ? el.offsetLeft / (W - el.offsetWidth) : 0;
      state[i].y = H > el.offsetHeight ? el.offsetTop / (H - el.offsetHeight) : 0;
      el.style.setProperty('--r', state[i].r + 'deg');
      el.classList.remove('is-dragging');
      justDragged = true;
      setTimeout(function () { justDragged = false; }, 0);
    }
    drag = null;
  });

  /* ---------- shuffle / tidy ---------- */
  function leaveTidy() {
    // keep the prints where they are now, as a scatter
    var W = table.clientWidth, H = table.clientHeight;
    prints.forEach(function (el, i) {
      state[i].w = el.offsetWidth / W * 100;
      state[i].x = W > el.offsetWidth ? el.offsetLeft / (W - el.offsetWidth) : 0;
      state[i].y = H > el.offsetHeight ? el.offsetTop / (H - el.offsetHeight) : 0;
      state[i].r = (i % 2 ? 1 : -1) * 0.8;
    });
    tidy = false;
    table.classList.remove('is-tidy');
    tidyBtn.setAttribute('aria-pressed', 'false');
    tidyBtn.textContent = 'Tidy up';
  }

  document.getElementById('tableShuffle').addEventListener('click', function () {
    close();
    tidy = false;
    tidyBtn.setAttribute('aria-pressed', 'false');
    tidyBtn.textContent = 'Tidy up';
    // a loose 3 x 2 grid, then jittered, so nothing hides completely
    var order = prints.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; });
    order.forEach(function (pi, slot) {
      var col = slot % 3, row = Math.floor(slot / 3), rowsN = Math.ceil(prints.length / 3);
      state[pi].x = Math.min(1, Math.max(0, col / 2 + (Math.random() - 0.5) * 0.22));
      state[pi].y = Math.min(1, Math.max(0, row / (rowsN - 1) + (Math.random() - 0.5) * 0.24));
      state[pi].r = Math.round((Math.random() - 0.5) * 14);
      state[pi].w = SCATTER[pi].w;
      prints[pi].style.zIndex = ++z;
    });
    place();
  });

  tidyBtn.addEventListener('click', function () {
    close();
    if (tidy) {
      tidy = false;
      state = SCATTER.map(function (s) { return { x: s.x, y: s.y, r: s.r, w: s.w }; });
      tidyBtn.textContent = 'Tidy up';
    } else {
      tidy = true;
      tidyBtn.textContent = 'Scatter';
    }
    tidyBtn.setAttribute('aria-pressed', tidy ? 'true' : 'false');
    place();
  });

  /* ---------- bar + keys + outside clicks ---------- */
  document.getElementById('tablePrev').addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
  document.getElementById('tableNext').addEventListener('click', function (e) { e.stopPropagation(); step(1); });
  document.getElementById('tableClose').addEventListener('click', function (e) { e.stopPropagation(); close(); });
  bar.addEventListener('click', function (e) { e.stopPropagation(); });

  table.addEventListener('click', close);
  document.addEventListener('click', function (e) {
    if (focused > -1 && !table.contains(e.target)) close();
  });
  document.addEventListener('keydown', function (e) {
    if (focused < 0) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      place();
      if (focused > -1) setFocus(focused);
    }, 120);
  });

  /* Once each photo has loaded, use its real shape. */
  prints.forEach(function (el) {
    var img = el.querySelector('img');
    function fit() {
      if (!img.naturalWidth) return;
      img.setAttribute('width', img.naturalWidth);
      img.setAttribute('height', img.naturalHeight);
      el.style.setProperty('--ar', img.naturalWidth + '/' + img.naturalHeight);
      clearTimeout(rt);
      rt = setTimeout(function () { place(); if (focused > -1) setFocus(focused); }, 60);
    }
    if (img.complete) fit(); else img.addEventListener('load', fit);
  });

  // the portrait starts on top of the pile
  prints[0].style.zIndex = ++z;

  place();
  table.classList.add('is-ready');
})();
