/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Chooses the guide text for the current language. The public site does not hold the English guide: it comes with en.js.
 */

/**
 * The sections of the guide in the current language.
 * @returns {Array<Array>} [icon, title, html, open?]
 */
function helpSections() {
  const local = STANDALONE || mode === 'local';
  const en = typeof helpSectionsEN === 'function' ? helpSectionsEN : window.__HELP_EN && window.__HELP_EN(STANDALONE, legendHTML);
  return LANG === 'en' && en ? en(local) : helpSectionsFR(local);      /* French when an older en.js is all there is */
}
