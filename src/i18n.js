/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/* ===================== language (FR / EN) ===================== */
/* The French wording is the key; EN (generated from en.json by build.py) holds the English text.
   French, or any text without an entry, is shown as written. Placeholders: {0}, {1}… */
const LANG_KEY = 'feutres-lang';
const TITLE0 = document.title;
let LANG = 'fr';
(function () {
  let s = '';
  try { s = localStorage.getItem(LANG_KEY) || ''; } catch (e) { /* ignore */ }
  if (s !== 'fr' && s !== 'en') {                  /* no choice made yet: French browsers get French, all others English */
    let nl = '';
    try { nl = String((navigator.languages && navigator.languages[0]) || navigator.language || ''); } catch (e) { /* ignore */ }
    s = /^fr([-_]|$)/i.test(nl) ? 'fr' : 'en';
  }
  LANG = s;
})();
const EN = /*EN*/{}/*END*/;
function T(k, ...a) {
  const s = LANG === 'en' && Object.prototype.hasOwnProperty.call(EN, k) ? EN[k] : k;
  return a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[+i] != null ? a[+i] : m)) : s;
}
function applyLang() {
  const h = document.documentElement;
  h.setAttribute('lang', LANG);
  document.title = T(TITLE0);
  const m = document.querySelector('meta[name="apple-mobile-web-app-title"]');
  if (m) m.setAttribute('content', T('Mes feutres'));
}
applyLang();
