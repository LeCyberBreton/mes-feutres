/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Colour families (red, blue, beige…): classifier, swatch colours and labels.
 */

/**
 * Colour family id (red, blue, beige…); the thresholds follow colorName() so a search for « bleu »
 * and the family « Bleu » agree.
 * @param {string} hex - colour as "RRGGBB" (no #)
 * @returns {string}
 */
function famOf(hex) {
  const [h, s, l] = rgb2hsl(...hex2rgb(hex));
  if (l < 0.09) return 'black';
  if (s < 0.09 || (s < 0.16 && (l > 0.9 || l < 0.22))) return l > 0.94 ? 'white' : 'grey';
  if (s < 0.22 && l > 0.2 && l < 0.92) return 'grey';
  if (h < 12 || h >= 348) return (l > 0.74 || (l > 0.56 && s < 0.78)) ? 'pink' : 'red';
  if (h < 40) { if ((l < 0.42 && s < 0.8) || l < 0.32) return 'brown'; return (l > 0.8 || (s < 0.55 && l > 0.6)) ? 'beige' : 'orange'; }
  if (h < 68) { if (l < 0.4) return 'green'; return (l > 0.85 || (s < 0.4 && l > 0.6)) ? 'beige' : 'yellow'; }
  if (h < 165) return 'green';
  if (h < 195) return 'teal';
  if (h < 258) return 'blue';
  if (h < 295) return 'purple';
  return l < 0.3 ? 'purple' : 'pink';
}

/** Swatch colour of each colour family, keyed by family id. */
const FAM = { red: 'D6453D', orange: 'F28C28', yellow: 'F4D03F', green: '4CAF50', teal: '1FB5B0', blue: '3F7FD9', purple: '8E5BD0', pink: 'F08CB4', brown: '8B5A33', beige: 'E8CDA8', grey: '9A9A9A', black: '222222', white: 'FFFFFF' };

/**
 * Display name of a family in the current language.
 * @param {string} id - family id
 * @returns {string}
 */
const famLabel = id => ({ red: T('Rouge'), orange: T('Orange'), yellow: T('Jaune'), green: T('Vert'), teal: T('Turquoise'), blue: T('Bleu'), purple: T('Violet'), pink: T('Rose'), brown: T('Marron'), beige: T('Beige · pêche'), grey: T('Gris'), black: T('Noir'), white: T('Blanc') })[id] || id;
