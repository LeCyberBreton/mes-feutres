/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Current language (fr | en): read from the device, otherwise from the browser language.
 */

/** localStorage key of the interface language. */
const LANG_KEY = 'feutres-lang';

/** The French page title, used as the translation key of the document title. */
const TITLE0 = document.title;

/** Current interface language: "fr" or "en". */
let LANG = 'fr';

/**
 * Reads the language chosen on this device; without a choice, French browsers get French and all
 * others English.
 * @returns {string} "fr" or "en"
 */
function detectLang() {
  let s = '';
  try { s = localStorage.getItem(LANG_KEY) || ''; } catch (e) { /* ignore */ }
  if (s !== 'fr' && s !== 'en') {                  /* no choice made yet: French browsers get French, all others English */
    let nl = '';
    try { nl = String((navigator.languages && navigator.languages[0]) || navigator.language || ''); } catch (e) { /* ignore */ }
    s = /^fr([-_]|$)/i.test(nl) ? 'fr' : 'en';
  }
  return s;
}
LANG = detectLang();

/**
 * English translations keyed by the French sentence: filled in at build time (inline), or by the file en.js that the
 * public site loads for English readers (window.__EN).
 */
let EN = (typeof window !== 'undefined' && window.__EN) || /*EN*/{}/*END*/;

/** Address of the file of English translations on the public site; "" when they are inside the page. */
const EN_URL = /*ENURL*/''/*END*/;

/**
 * Loads the English translations when the page does not hold them (the public site, read in French so far).
 * @param {function(): void} done - called once they are there
 */
function loadEnglish(done) {
  const s = document.createElement('script'), fail = () => toast(T('L’anglais demande une connexion la première fois.'));
  s.src = EN_URL;
  s.onload = () => { if (window.__EN) { EN = window.__EN; done(); } else fail(); };       /* not the translations: nothing to do again */
  s.onerror = fail;
  document.head.appendChild(s);
}
