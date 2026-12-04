/* ============================================================
   CASE STUDY BEHAVIOURS
   Shared by the long-form project pages:
     - image lightbox
     - fixed-stage image sliders
     - collapsible long prose ("read more")
   All three are progressive: if the markup isn't on the page,
   nothing happens.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Lightbox ---------- */
  function initLightbox() {
    var lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    var lightboxImg = document.getElementById('lightboxImg');
    var closeBtn = document.getElementById('lightboxClose');

    function open(img) {
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
    }
    function close() {
      lightbox.classList.remove('open');
      lightboxImg.src = '';
    }

    document.querySelectorAll('.frame-body img').forEach(function (img) {
      img.addEventListener('click', function () { open(img); });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  /* ---------- Sliders ---------- */
  function initSliders() {
    document.querySelectorAll('.stage-slider').forEach(function (slider) {
      var slides = slider.querySelectorAll('.slide');
      var dots = slider.querySelectorAll('.dot');
      var prev = slider.querySelector('.prev');
      var next = slider.querySelector('.next');
      if (slides.length < 2) return;

      var current = 0;

      function goTo(index) {
        slides[current].classList.remove('active');
        if (dots[current]) dots[current].classList.remove('active');
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('active');
        if (dots[current]) dots[current].classList.add('active');
      }

      if (prev) prev.addEventListener('click', function () { goTo(current - 1); });
      if (next) next.addEventListener('click', function () { goTo(current + 1); });
      dots.forEach(function (dot, i) {
        dot.addEventListener('click', function () { goTo(i); });
      });
    });
  }

  /* ---------- Collapsible prose ----------
     Only clamp passages that actually overflow, so short blocks
     never grow a pointless "read more" button. */
  function initProse() {
    var blocks = document.querySelectorAll('.prose-collapse');
    if (!blocks.length) return;

    blocks.forEach(function (block) {
      var body = block.querySelector('.prose-body');
      if (!body) return;

      block.classList.add('is-clamped');

      // Compare full height against the clamped height before deciding.
      var clampedHeight = body.clientHeight;
      var fullHeight = body.scrollHeight;

      if (fullHeight <= clampedHeight + 8) {
        block.classList.remove('is-clamped');
        return;
      }

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'prose-toggle';
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<span class="prose-toggle-label">Read more</span><span class="chev">&#9662;</span>';

      btn.addEventListener('click', function () {
        var isOpen = block.classList.contains('is-open');
        if (isOpen) {
          block.classList.remove('is-open');
          block.classList.add('is-clamped');
          btn.setAttribute('aria-expanded', 'false');
          btn.querySelector('.prose-toggle-label').textContent = 'Read more';
          block.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          block.classList.remove('is-clamped');
          block.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          btn.querySelector('.prose-toggle-label').textContent = 'Show less';
        }
      });

      block.appendChild(btn);
    });
  }

  /* ---------- Contents rail ----------
     Shown once the title block has scrolled away, and marks the
     section currently being read. */
  function initContents() {
    var nav = document.querySelector('.case-jumpnav');
    if (!nav) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var targets = links.map(function (a) {
      return document.getElementById(a.getAttribute('href').slice(1));
    });
    var hero = document.querySelector('.case-hero');

    function update() {
      var vh = window.innerHeight;
      var heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
      nav.classList.toggle('is-shown', heroBottom < vh * 0.35);

      var active = -1;
      targets.forEach(function (t, i) {
        if (t && t.getBoundingClientRect().top < vh * 0.4) active = i;
      });
      links.forEach(function (a, i) { a.classList.toggle('is-active', i === active); });
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function init() {
    initLightbox();
    initSliders();
    initContents();
    // Measure prose only once webfonts have settled — line heights
    // shift on font swap and would give a false "fits" reading.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(initProse);
    } else {
      initProse();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
