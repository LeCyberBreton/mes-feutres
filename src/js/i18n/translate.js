/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file T() turns a French sentence into the current language; applyLang() updates the page title and the <html lang>.
 */

/**
 * Translates a French sentence into the current language and fills its {0}, {1}… placeholders.
 * @param {string} k - the French sentence (also the lookup key)
 * @param {...*} a - values for {0}, {1}…
 * @returns {string} the translated text
 */
function T(k, ...a) {
  const s = LANG === 'en' && Object.prototype.hasOwnProperty.call(EN, k) ? EN[k] : k;
  return a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[+i] != null ? a[+i] : m)) : s;
}

/** Sets <html lang>, the page title and the iOS home-screen title for the current language. */
function applyLang() {
  const h = document.documentElement;
  h.setAttribute('lang', LANG);
  document.title = T(TITLE0);
  const m = document.querySelector('meta[name="apple-mobile-web-app-title"]');
  if (m) m.setAttribute('content', T('Mes feutres'));
}

/* Applies the language to the page right away. */
applyLang();
