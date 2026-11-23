/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the default settings and the markers given to the mystery module.
 */

/** The settings a new « Page A4 » sheet starts with (the mystery module's own names). */
const PA_OPT = { orient: 'auto', preset: 'normal', colors: 14, stock: true };

/** A photo whose shortest side is below this many pixels gives a rough page: the person is warned. */
const PA_MIN_SIDE = 700;

/** The fewest markers the module needs to build a page. */
const PA_MIN_ITEMS = 3;

/**
 * The markers the page may use: those of one kind that have a known colour, optionally only the ones
 * you still have.
 * @param {string} kind - a value of MKINDS
 * @param {boolean} stock - leave out the markers that are épuisé
 * @returns {Array<{id: string, name: string, hex: string}>} the list for mysBuildAsync
 */
function paItems(kind, stock) {
  const out = [];
  for (const e of colIndex()) {
    const m = e.m;
    if (m.set.product.kind !== kind || (stock && m.o)) continue;
    out.push({ id: m.key, name: m.set.product.brand + ' ' + m.num, hex: m.color });
  }
  return out;
}

/**
 * The options given to the module from the settings of the sheet.
 * @param {Object} p - the props of the sheet
 * @returns {{preset: string, orient: string, colors: number}}
 */
const paOptions = p => ({ preset: p.preset, orient: p.orient, colors: p.colors });

/**
 * A file name for the page: the language and today's date.
 * @param {string} ext - "pdf" or "svg"
 * @returns {string}
 */
const paFileName = ext => (LANG === 'en' ? 'coloring-page-a4-' : 'page-a4-coloriage-') + stamp() + '.' + ext;
