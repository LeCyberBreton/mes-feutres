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

/** English translations keyed by the French sentence (filled in at build time from en.json). */
const EN = /*EN*/{}/*END*/;
