/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Chooses the guide text for the current language. The public site holds neither guide in its page: the
 * English one comes with en.js, the French one with guide-fr.js, loaded the first time the guide opens (and kept
 * by the service worker for offline use).
 */

/** Address of the file of the French guide on the public site; "" when the guide is inside the page. */
const HELP_FR_URL = /*FRURL*/''/*END*/;

/** The French guide as it is loading (a promise), so that it is asked for once. */
let helpFrWait = null;

/**
 * The sections of the guide in the current language, or null while the French guide is not there yet.
 * @returns {?Array<Array>} [icon, title, html, open?]
 */
function helpSections() {
  const local = STANDALONE || mode === 'local';
  const en = typeof helpSectionsEN === 'function' ? helpSectionsEN : window.__HELP_EN && window.__HELP_EN(STANDALONE, legendHTML);
  const fr = typeof helpSectionsFR === 'function' ? helpSectionsFR : window.__HELP_FR && window.__HELP_FR(STANDALONE, legendHTML);
  if (LANG === 'en' && en) return en(local);
  return fr ? fr(local) : null;                                         /* French when an older en.js is all there is */
}

/**
 * Loads the French guide on the public site.
 * @returns {Promise<boolean>} true once it is there
 */
function helpLoadFR() {
  if (window.__HELP_FR || !HELP_FR_URL) return Promise.resolve(!!window.__HELP_FR);
  if (!helpFrWait) {
    helpFrWait = new Promise(done => {
      const s = document.createElement('script');
      s.src = HELP_FR_URL;
      s.onload = () => done(!!window.__HELP_FR);
      s.onerror = () => { helpFrWait = null; s.remove(); done(false); };
      document.head.appendChild(s);
    });
  }
  return helpFrWait;
}
