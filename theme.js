// Yorugʻ/qorongʻi mavzu. script.js dan oldin yuklanadi.
'use strict';

(() => {
  const root = document.documentElement;
  const THEME_KEY = 'vizitka-theme';
  const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch { /* fayl rejimida bloklangan boʻlishi mumkin */ } };

  // Sahifa chizilishidan oldin saqlangan mavzuni qoʻllash
  if (get(THEME_KEY) === 'dark') root.dataset.theme = 'dark';

  // Tugma matnlari tarjimasi script.js dan keladi
  let translate = () => '';

  function sync(t) {
    if (t) translate = t;
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    const dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.setAttribute('aria-label', translate(dark ? 'theme.toLight' : 'theme.toDark'));
    toggle.title = translate('theme.title');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      if (next === 'dark') root.dataset.theme = 'dark'; else delete root.dataset.theme;
      set(THEME_KEY, next);
      sync();
    });
  });

  window.siteTheme = { sync };
})();
