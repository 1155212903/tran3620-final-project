(function () {
  'use strict';

  var LANG_KEY = 'tran3620-lang';

  var NAV = {
    'index.html': { en: 'Explorer', zh: '探索器' },
    'codebook.html': { en: 'Codebook', zh: 'Codebook' },
    'report.html': { en: 'Report', zh: '報告' },
    'ai.html': { en: 'AI Declaration', zh: 'AI 聲明' }
  };

  function getLang() {
    var p = new URLSearchParams(window.location.search);
    if (p.get('lang') === 'zh') return 'zh';
    if (p.get('lang') === 'en') return 'en';
    try { return localStorage.getItem(LANG_KEY) || 'en'; } catch (e) { return 'en'; }
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    var btn = document.getElementById('lang-toggle');
    if (btn) btn.textContent = lang === 'en' ? '繁中' : 'EN';

    var here = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.site-nav a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (NAV[href]) a.textContent = NAV[href][lang];
      if (href === here) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    var p = new URLSearchParams(window.location.search);
    if (lang === 'zh') p.set('lang', 'zh');
    else p.delete('lang');
    var qs = p.toString();
    window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : ''));
  }

  var lang = getLang();
  applyLang(lang);

  var btn = document.getElementById('lang-toggle');
  if (btn) btn.addEventListener('click', function () {
    var next = lang === 'en' ? 'zh' : 'en';
    lang = next;
    applyLang(next);
  });
})();
