/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file colorName(): the plain-language name of a colour (« Bleu clair », « Gris chaud »…), in French or English.
 */

/**
 * Plain-language name of a colour (« Bleu clair », « Gris chaud »…) in the current language.
 * @param {string} hex - colour as "RRGGBB" (no #)
 * @returns {string}
 */
function colorName(hex) {
  const [h, s, l] = rgb2hsl(...hex2rgb(hex));
  if (l < 0.09) return T('Noir');
  if (s < 0.09 || (s < 0.16 && (l > 0.9 || l < 0.22))) {
    if (l > 0.94) return T('Blanc');
    if (l > 0.8) return T('Gris très clair');
    if (l > 0.62) return T('Gris clair');
    if (l > 0.36) return T('Gris');
    return T('Gris foncé');
  }
  if (s < 0.22 && l > 0.2 && l < 0.92) {            /* barely coloured: "gris bleuté", "gris chaud"… */
    const ti = (h < 20 || h >= 340) ? 0 : h < 70 ? 1 : h < 165 ? 2 : h < 260 ? 3 : 4, lv = l > 0.72 ? 1 : l < 0.36 ? 2 : 0;
    if (LANG === 'en') { const adj = ['pinkish', 'warm', 'greenish', 'bluish', 'purplish'][ti]; return (lv ? (lv === 1 ? 'Light ' : 'Dark ') + adj : adj[0].toUpperCase() + adj.slice(1)) + ' gray'; }
    return ['Gris ', 'Gris clair ', 'Gris foncé '][lv] + ['rosé', 'chaud', 'verdâtre', 'bleuté', 'violacé'][ti];
  }
  let base, mod = true;
  if (h < 12 || h >= 348) { base = T('Rouge'); if (l > 0.74 || (l > 0.56 && s < 0.78)) { base = T('Rose'); mod = false; } else if (l < 0.27) { base = T('Bordeaux'); mod = false; } }
  else if (h < 40) {
    base = T('Orange');
    if ((l < 0.42 && s < 0.8) || l < 0.32) { base = T('Marron'); mod = l < 0.2; }
    else if (l > 0.8) { base = T('Pêche'); mod = false; }
    else if (s < 0.55 && l > 0.6) { base = T('Beige'); mod = false; }
  }
  else if (h < 68) {
    base = T('Jaune');
    if (l < 0.4) { base = T('Olive'); mod = false; }
    else if (l > 0.85) { base = T('Crème'); mod = false; }
    else if (s < 0.4 && l > 0.6) { base = T('Beige'); mod = false; }
  }
  else if (h < 100) base = T('Vert anis');
  else if (h < 165) base = T('Vert');
  else if (h < 195) base = T('Turquoise');
  else if (h < 258) base = T('Bleu');
  else if (h < 295) { base = T('Violet'); if (l > 0.78) { base = T('Lilas'); mod = false; } }
  else { base = T('Rose'); if (l < 0.3) { base = T('Prune'); mod = false; } else if (s > 0.55 && l < 0.62) { base = T('Magenta'); } }
  if (mod && (l > 0.68 || l < 0.3)) {
    const lt = l > 0.68;
    if (LANG === 'en') base = (lt ? 'Light ' : 'Dark ') + base.toLowerCase();
    else base += lt ? ' clair' : ' foncé';
  }
  return base;
}
