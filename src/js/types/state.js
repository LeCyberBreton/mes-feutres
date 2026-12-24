/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Shape of the saved state S and of the patches that change it.
 */

/**
 * The saved state. Keys of the maps are "setId:number" (a marker) unless said otherwise.
 * @typedef {Object} State
 * @property {number} v - format version (always 1)
 * @property {Object<string, number[]>} s - stock: [reserve, out (0|1), buyLater (0|1)]
 * @property {Object<string, string>} c - the person's own colour of a marker, "RRGGBB"
 * @property {Object<string, {n?: string, u?: string, x?: string[], p?: string, t?: string, z?: number}>} e - sets: name, numbers, type, hidden numbers, product, deleted
 * @property {Object<string, {b?: string, n?: string, k?: string, z?: number}>} p - products: brand, name, kind of marker (acrylic, alcohol, gel, other), deleted
 * @property {{w?: number, t?: number}} f - flags of this device: welcome seen, tour seen
 * @property {Object<string, Project>} j - projects, keyed by project id
 * @property {{cu?: string, q?: Object<string, number>, g?: Object<string, {pr?: number, ln?: string}>, w?: Object<string, number>, f?: Object<string, Object<string, Array>>, h?: Object<string, Object<string, Array>>, x?: Object<string, number>}} k - shopping list: currency, quantities, price and link per set, sets to buy (set id: 1); f and h: [price, link] of a marker (f, by marker key) or of a whole set (h, by set id) at each supplier (by supplier id), [0, "", 1] in f for a supplier that does not sell the marker; x: the épuisé markers taken off the list (marker key: 1)
 * @property {Object<string, {f?: number, n?: string}>} m - favourites (f) and notes (n)
 * @property {Object<string, {n?: string, z?: number}>} t - types of set the person added: name n, z 1 when deleted
 * @property {Object<string, {n?: string, w?: string, z?: number}>} u - suppliers (not brands): name n, web site w, z 1 when deleted
 */

/**
 * A project: a photo of a printed colour chart.
 * @typedef {Object} Project
 * @property {string} n - name
 * @property {string} no - notes
 * @property {number} st - 0 in progress, 1 done
 * @property {number} at - creation time (ms since 1970)
 * @property {string} t - thumbnail (JPEG data URL, up to 480 px on its longest side), may be empty
 * @property {Array<Array>} p - colours read: [hex, chosen marker key or "", x, y, n] with x, y in 1/1000 of the photo (null for a page project) and n the number printed on the page (page projects only)
 * @property {string} [g] - the kind of marker the project proposes (acrylic, alcohol, gel, other): one kind at a time, never a mix
 * @property {number} [m] - how the colours were read: 0 automatic white balance (also when absent), 1 none, 2 white chosen by hand, 3 exact (screenshot or PDF page)
 * @property {string} [w] - the reference white of reading mode 2, "RRGGBB"
 * @property {number} [a] - 1 for a project made from a « Ma photo mystère »: its thumbnail is the blank page, its colours the numbered palette of the page (the page itself, SVG and PDF, is kept on the device in IndexedDB, see page-a4-keep.js)
 * @property {string} [ik] - page projects: the tone of the lines and digits of the page (b1 b2 b3 light, medium, dark beige; g1 g2 g3 greys; absent: black, pages before 2.35)
 * @property {number} [wn] - page projects: 1 when the numbers of the white zones are hidden (0 or absent: shown)
 * @property {Object<string, number>} [dn] - colours already coloured: key « n12 » (number on an A4 page) or « x,y » (place on the photo) → 1, 0 once unmarked (2.37)
 * @property {number} [z] - 1 when deleted
 */

/**
 * A patch is a partial State: objects are merged into the state, other values replace it.
 * Applied by applyPatch(), reversed by inversePatch().
 * @typedef {Object} Patch
 */
