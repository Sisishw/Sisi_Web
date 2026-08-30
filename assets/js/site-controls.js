/* ============================================================
   SITE CONTROLS
   - Top-right button: language toggle
   - Remembers choice in localStorage (persists across pages)
   - Font is fixed: Helvetica (English) / 方正楷体 (Chinese)
   ============================================================ */
(function () {
  'use strict';

  var LANG_KEY = 'siteLang';

  var dict = (window.SITE_I18N && window.SITE_I18N.zh) || {};

  /* Normalize text for matching so dictionary keys are forgiving of:
     - line breaks / indentation / repeated spaces  (collapsed to one space)
     - straight vs. curly quotes/apostrophes
     This lets you paste a full paragraph as a key without matching the
     HTML's exact whitespace or apostrophe style. */
  function norm(s) {
    return s
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, ' ')
      .trim();
  }
  var normDict = {};
  Object.keys(dict).forEach(function (k) {
    var v = dict[k];
    if (v) normDict[norm(k)] = v;
  });

  /* ---------- state ---------- */
  /* Pages that opt out of translation (content isn't translatable) set
     <html data-no-translate>. On those pages we drop the language button
     entirely and never swap text. */
  var I18N_DISABLED = document.documentElement.hasAttribute('data-no-translate');
  var lang = (!I18N_DISABLED && localStorage.getItem(LANG_KEY) === 'zh') ? 'zh' : 'en';

  /* ---------- FONT ---------- */
  /* Always Helvetica — the CSS maps font-helvetica + lang="zh-CN" to
     方正楷体 automatically, so no per-language branching is needed here. */
  function applyFont() {
    document.documentElement.classList.add('font-helvetica');
  }

  /* ---------- LANGUAGE ---------- */
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CANVAS: 1, TEXTAREA: 1, INPUT: 1 };

  function inSkipZone(node) {
    var p = node.parentNode;
    while (p && p.nodeType === 1) {
      if (SKIP_TAGS[p.tagName]) return true;
      if (p.classList && p.classList.contains('lang-font-controls')) return true;
      if (p.hasAttribute && p.hasAttribute('data-no-i18n')) return true;
      p = p.parentNode;
    }
    return false;
  }

  function collectTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    return nodes;
  }

  function translateTextNode(node) {
    if (inSkipZone(node)) return;
    var raw = node.nodeValue;
    var trimmed = raw.trim();
    if (!trimmed) return;

    if (lang === 'zh') {
      if (node.__en === undefined) {
        var zh = normDict[norm(raw)];
        if (zh) {
          node.__en = raw;
          // Swap the content but keep any leading/trailing whitespace.
          node.nodeValue = raw.replace(trimmed, zh);
        }
      }
    } else if (node.__en !== undefined) {
      node.nodeValue = node.__en;
      delete node.__en;
    }
  }

  function translateAttr(el, attr, store) {
    var current = el.getAttribute(attr);
    if (current == null) return;
    if (lang === 'zh') {
      if (el.dataset[store] === undefined) {
        var zh = normDict[norm(current)];
        if (zh) {
          el.dataset[store] = current;
          el.setAttribute(attr, zh);
        }
      }
    } else if (el.dataset[store] !== undefined) {
      el.setAttribute(attr, el.dataset[store]);
      delete el.dataset[store];
    }
  }

  function applyLanguage(root) {
    root = root || document.body;
    collectTextNodes(root).forEach(translateTextNode);
    // placeholders on form fields
    var fields = root.querySelectorAll('[placeholder]');
    for (var i = 0; i < fields.length; i++) translateAttr(fields[i], 'placeholder', 'i18nPh');
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
  }

  /* ---------- BUILD CONTROLS ---------- */
  var GLOBE_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/>' +
    '<path d="M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/></svg>';
  var DESKTOP_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="2.5" y="4" width="19" height="13" rx="1.6"/>' +
    '<path d="M8.5 21h7M12 17v4"/></svg>';

  /* ---------- MOBILE / SMALL-SCREEN GATE ----------
     The custom cursor, tilt cards, and zoomed desktop layout aren't
     built for touch or narrow viewports. Rather than ship a broken
     experience, cover the page with a friendly "come back on a
     bigger screen" message. Pure-CSS visibility (see the media query
     in site-controls.css) — this just builds the markup once. */
  function buildMobileGate() {
    var gate = document.createElement('div');
    gate.className = 'desktop-only-gate';
    gate.setAttribute('data-no-i18n', '');
    gate.innerHTML =
      '<div class="dog-inner">' +
        '<div class="dog-icon">' + DESKTOP_SVG + '</div>' +
        '<div class="dog-eyebrow">Plot twist</div>' +
        '<h1 class="dog-title">This one’s a desktop experience.</h1>' +
        '<p class="dog-text">Custom cursors, tilting cards, animated meshes — built for a mouse and a proper screen. Pull up a laptop and it’ll make a lot more sense.</p>' +
      '</div>';
    document.body.appendChild(gate);
  }

  function makeBtn(id, svg, tagText) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lfc-btn';
    btn.id = id;
    btn.innerHTML = '<span class="lfc-icon">' + svg + '</span><span class="lfc-tag"></span>';
    btn.querySelector('.lfc-tag').textContent = tagText;
    return btn;
  }

  function refreshButtons(langBtn) {
    if (!langBtn) return;
    langBtn.querySelector('.lfc-tag').textContent = lang === 'zh' ? '中文' : 'EN';
    langBtn.setAttribute('data-tip', lang === 'zh' ? 'Switch to English' : '切换为简体中文');
  }

  function buildControls() {
    if (I18N_DISABLED) return;

    var wrap = document.createElement('div');
    wrap.className = 'lang-font-controls';
    wrap.setAttribute('data-no-i18n', '');

    var langBtn = makeBtn('lfcLang', GLOBE_SVG, 'EN');
    wrap.appendChild(langBtn);

    langBtn.addEventListener('click', function () {
      lang = lang === 'zh' ? 'en' : 'zh';
      localStorage.setItem(LANG_KEY, lang);
      applyLanguage(document.body);
      refreshButtons(langBtn);
    });

    // Place inside the navbar if there is one; otherwise float top-right.
    // Project subpages use a slim `.top-nav` bar (back link) — slot into that too.
    var navbar = document.querySelector('.navbar') || document.querySelector('.top-nav');
    if (navbar) {
      navbar.appendChild(wrap);
    } else {
      wrap.classList.add('lfc-floating');
      document.body.appendChild(wrap);
    }

    refreshButtons(langBtn);
  }

  /* ---------- DYNAMIC CONTENT ---------- */
  function watchDynamic() {
    if (!('MutationObserver' in window)) return;
    var pending = false;
    var observer = new MutationObserver(function (mutations) {
      if (lang !== 'zh' || pending) return;
      var hasAdds = mutations.some(function (m) { return m.addedNodes && m.addedNodes.length; });
      if (!hasAdds) return;
      pending = true;
      requestAnimationFrame(function () {
        applyLanguage(document.body);
        pending = false;
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- INIT ---------- */
  function init() {
    applyFont();
    buildControls();
    buildMobileGate();
    if (!I18N_DISABLED) {
      if (lang === 'zh') applyLanguage(document.body);
      watchDynamic();
    }
  }

  // Apply font + lang ASAP to avoid a flash; rest after DOM is ready.
  applyFont();
  if (!I18N_DISABLED) {
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
