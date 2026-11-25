/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the default settings and the markers given to the mystery module.
 */

/** The settings a new « Page A4 » sheet starts with (the mystery module's own names). */
const PA_OPT = { orient: 'auto', preset: 'normal', colors: 14, stock: true, cell: 0, mode: 'color', th: 200 };

/** Cell sizes of the mystery cut (mm): small cells hide the picture best. */
const PA_CELLS = [4, 6, 8, 10, 12];

/** The numbers of colours offered: more colours, closer to the photo with a large range, or a harder page. */
const PA_COLORS = [10, 14, 18, 22, 26, 30];

/** A photo whose shortest side is below this many pixels gives a rough page: the person is warned. */
const PA_MIN_SIDE = 700;

/**
 * What a level of detail is for (shown under the switch).
 * @param {string} k - the preset
 * @returns {string}
 */
const paTip = k => ({
  fast: T('Grandes zones, vite colorié.'),
  fine: T('Plus de zones, pour une photo nette.'),
  precise: T('Le plus fidèle à la photo : petites zones, traits fins gardés. Calcul plus long.'),
  lead: T('Vitraux et dessins à contours noirs : les traits deviennent des zones à colorier en foncé.')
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
 * @returns {Object} preset, orient, colors, cellMm and the legend words (penNote, paperName, paperNote)
 */
const paOptions = p => ({ preset: p.preset, orient: p.orient, colors: p.colors, cellMm: p.cell || 0, sizeTh: paSizeOn(p) ? p.th : 0, penNote: T('zones sans numéro'),
  paperName: T('Papier'), paperNote: T('laisser en blanc') });

/**
 * A file name for the page: the language and today's date.
 * @param {string} ext - "pdf" or "svg"
 * @returns {string}
 */
const paFileName = ext => (LANG === 'en' ? 'coloring-page-a4-' : 'page-a4-coloriage-') + stamp() + '.' + ext;
