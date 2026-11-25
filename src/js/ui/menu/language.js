/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Switching the interface language.
 */

/**
 * Switches the interface language; the choice is remembered on this device.
 * @param {string} l - "fr" or "en"
 */
function setLang(l) {
  if ((l !== 'fr' && l !== 'en') || l === LANG) return;
  if (l === 'en' && EN_URL && !Object.keys(EN).length) { loadEnglish(() => { setLang('en'); keepEnglish(); }); return; }
  LANG = l; lsSet(LANG_KEY, l); applyLang();
  for (const L of layers.slice()) { if (L.kind === 'help') KINDS.help.draw(L); else closeLayer(L); }
  const q = ui.hq;
  $('#app').innerHTML = SKELETON();
  const hq = $('[data-in="hq"]'); if (hq) hq.value = q;
  renderAll(); renderStatus();
}

/** Opens the FR / EN choice. */
function openLangMenu() {
  openMenu([{ t: 'Français', i: LANG === 'fr' ? 'check' : 'blank', fn: () => setLang('fr') }, { t: 'English', i: LANG === 'en' ? 'check' : 'blank', fn: () => setLang('en') }], 'Langue · Language');
}
