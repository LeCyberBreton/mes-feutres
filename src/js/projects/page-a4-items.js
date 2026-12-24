/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère » : the default settings and the markers given to the mystery module.
 */

/** The settings a new « Page A4 » sheet starts with (the mystery module's own names). */
const PA_OPT = { orient: 'auto', preset: 'normal', colors: 10, stock: true, cell: 0, mode: 'color', th: 200 };

/** Cell sizes of the mystery cut (mm), largest first: small cells hide the picture best. */
const PA_CELLS = [18, 13, 9, 6, 4, 3];

/** The numbers of colours offered (a ceiling: only the useful ones are kept); above 30 the legend has its own page. */
const PA_COLORS = [6, 10, 20, 30, 50, 70, 99];

/** Digits made smaller for small cells (mm), so that a number still fits a cell; the person colours with a magnifier. */
const PA_SMALL = { 3: { digitMm: 1.3, digitMinMm: 0.9, clearMm: 0.12, minAreaMm2: 4, minWidthMm: 0.8 }, 4: { digitMm: 1.7, digitMinMm: 1.1, clearMm: 0.12, minAreaMm2: 5, minWidthMm: 1 }, 6: { digitMinMm: 1.4 } };

/**
 * The digit settings for a cell size and a level of detail: those of PA_SMALL, never larger than the preset's own.
 * @param {number} cell - the cell size (0 = no cut)
 * @param {string} preset - the level of detail
 * @returns {Object} options for the module (empty when nothing changes)
 */
function paDigits(cell, preset) {
  const s = PA_SMALL[cell], o = mysOptions({ preset });
  if (!s) return {};
  return Object.assign({}, s, { digitMm: Math.min(o.digitMm, s.digitMm || o.digitMm) });
}

/**
 * The height of the digits of the page (mm, one decimal): what the person will read.
 * @param {Object} p - the props of the sheet
 * @returns {number}
 */
const paDigitMm = p => Math.round(10 * (paDigits(p.cell, p.preset).digitMm || mysOptions({ preset: p.preset }).digitMm)) / 10;

/** A photo whose shortest side is below this many pixels gives a rough page: the person is warned. */
const PA_MIN_SIDE = 700;

/**
 * What a level of detail is for (shown under the switch).
 * @param {string} k - the preset
 * @returns {string}
 */
const paTip = k => ({
  precise: T('Fidèle à la photo : petites zones, traits fins gardés. Calcul plus long.'),
  ultra: T('Le plus détaillé : très petites zones et chiffres, loupe conseillée. Calcul le plus long.'),
  lead: T('Vitraux et dessins à contours noirs : les traits deviennent des zones à colorier en foncé.'),
  face: T('Portraits et groupes : peau, yeux et cheveux d’abord, puis un décor simplifié.')
})[k] || T('Un bon équilibre pour la plupart des photos.');

/** The fewest markers the module needs to build a page. */
const PA_MIN_ITEMS = 3;

/**
 * The markers the page may use: those of the chosen kinds that have a known colour, glitter sets left
 * out, optionally only the ones you still have.
 * @param {string[]} kinds - values of MKINDS
 * @param {boolean} stock - leave out the markers that are épuisé
 * @param {?{sm: string, bg: string}} [size] - size mode: the kind for the small zones and the one for the large ones (only those two are used, each marker tagged "s" or "b")
 * @returns {Array<{id: string, name: string, hex: string, grp?: string}>} the list for mysBuildAsync
 */
function paItems(kinds, stock, size) {
  const out = [];
  for (const e of colIndex()) {
    const m = e.m;
    const k = m.set.product.kind;
    if (!kinds.includes(k) || (size && k !== size.sm && k !== size.bg) || isGlit(m) || (stock && m.o)) continue;
    out.push({ id: m.key, name: m.set.product.brand + ' ' + m.num, hex: m.color, grp: size ? (k === size.sm ? 's' : 'b') : '' });
  }
  return out;
}

/**
 * The options given to the module from the settings of the sheet.
 * @param {Object} p - the props of the sheet
 * @returns {Object} preset, orient, colors (at most 97: the lead and the paper may add two numbers), cellMm, the digits
 *   for small cells and the legend words (penNote, paperName, paperNote)
 */
const paOptions = p => Object.assign(paDigits(p.cell, p.preset), { preset: p.preset, orient: p.orient, colors: Math.min(p.colors, 97), cellMm: p.cell || 0, sizeTh: paSizeOn(p) ? p.th : 0, penNote: T('zones sans numéro'),
  paperName: T('Papier'), paperNote: T('laisser en blanc') });

/**
 * A file name for the page: the language and today's date.
 * @param {string} ext - "pdf" or "svg"
 * @returns {string}
 */
const paFileName = ext => (LANG === 'en' ? 'coloring-page-a4-' : 'page-a4-coloriage-') + stamp() + '.' + ext;
