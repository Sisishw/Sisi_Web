/* ============================================================
   SITE CONTROLS
   - Two top-right buttons: language toggle + font cycle
   - Remembers choices in localStorage (persists across pages)
   - Default: English + Helvetica
   ============================================================ */
(function () {
  'use strict';

  var LANG_KEY = 'siteLang';
  var FONT_KEY = 'siteFont';
  var FONTS = ['helvetica', 'chonburi', 'mucha'];
  var FONT_LABELS = {
    en: { helvetica: 'Helvetica', chonburi: 'Chonburi', mucha: 'P22 Mucha' },
    zh: { helvetica: '方正楷体', chonburi: '方正黑体', mucha: '杨任东竹石体' }
  };
  function fontLabel(f) { return FONT_LABELS[lang === 'zh' ? 'zh' : 'en'][f]; }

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
     <html data-no-translate>. On those pages we drop the language button and
     never swap text — only the font control remains. */
  var I18N_DISABLED = document.documentElement.hasAttribute('data-no-translate');
  var lang = (!I18N_DISABLED && localStorage.getItem(LANG_KEY) === 'zh') ? 'zh' : 'en';
  var font = localStorage.getItem(FONT_KEY);
  if (FONTS.indexOf(font) === -1) font = 'helvetica';

  /* ---------- FONT ---------- */
  function applyFont() {
    var html = document.documentElement;
    html.classList.remove('font-helvetica', 'font-chonburi', 'font-mucha');
    html.classList.add('font-' + font);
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
  var FONT_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M5 19l5-14 5 14M6.5 14h7"/><path d="M16 19l3-8 3 8M17 16.5h4"/></svg>';

  function makeBtn(id, svg, tagText) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lfc-btn';
    btn.id = id;
    btn.innerHTML = '<span class="lfc-icon">' + svg + '</span><span class="lfc-tag"></span>';
    btn.querySelector('.lfc-tag').textContent = tagText;
    return btn;
  }

  function refreshButtons(langBtn, fontBtn) {
    if (langBtn) {
      langBtn.querySelector('.lfc-tag').textContent = lang === 'zh' ? '中文' : 'EN';
      langBtn.setAttribute('data-tip', lang === 'zh' ? 'Switch to English' : '切换为简体中文');
    }

    fontBtn.querySelector('.lfc-tag').textContent = fontLabel(font);
    var nextFont = FONTS[(FONTS.indexOf(font) + 1) % FONTS.length];
    var tipPrefix = lang === 'zh' ? '字体：' : 'Font: ';
    fontBtn.setAttribute('data-tip', tipPrefix + fontLabel(font) + ' → ' + fontLabel(nextFont));
  }

  function buildControls() {
    var wrap = document.createElement('div');
    wrap.className = 'lang-font-controls';
    wrap.setAttribute('data-no-i18n', '');

    var langBtn = I18N_DISABLED ? null : makeBtn('lfcLang', GLOBE_SVG, 'EN');
    var fontBtn = makeBtn('lfcFont', FONT_SVG, 'Helvetica');
    if (langBtn) wrap.appendChild(langBtn);
    wrap.appendChild(fontBtn);

    if (langBtn) {
      langBtn.addEventListener('click', function () {
        lang = lang === 'zh' ? 'en' : 'zh';
        localStorage.setItem(LANG_KEY, lang);
        applyLanguage(document.body);
        refreshButtons(langBtn, fontBtn);
      });
    }

    fontBtn.addEventListener('click', function () {
      font = FONTS[(FONTS.indexOf(font) + 1) % FONTS.length];
      localStorage.setItem(FONT_KEY, font);
      applyFont();
      refreshButtons(langBtn, fontBtn);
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

    refreshButtons(langBtn, fontBtn);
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
