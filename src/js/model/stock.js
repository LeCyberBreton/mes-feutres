/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Stock patches: reserve, épuisé, buy later.
 */

/**
 * The patch for one marker's stock; leaving the shopping list also forgets the quantity that was set
 * there. An épuisé marker taken off the list (S.k.x) goes back on it when it is épuisé again or set to
 * « acheter plus tard », and the mark is forgotten when the marker comes back.
 * @param {string} key - "setId:number"
 * @param {number} r - reserve
 * @param {boolean} o - épuisé
 * @param {boolean} b - buy later
 * @returns {Patch}
 */
function stockPart(key, r, o, b) {
  const p = { s: { [key]: [r | 0, o ? 1 : 0, b ? 1 : 0] } };
  if (!o && !b && S.k && S.k.q && S.k.q[key]) p.k = { q: { [key]: 0 } };
  const cur = Array.isArray(S.s[key]) ? S.s[key] : [];
  if (kSkip(key) && (!o || !cur[1] || (b && !cur[2]))) applyPatch(p, { k: { x: { [key]: 0 } } });
  return p;
}

/**
 * Changes the stock of a marker; with a message the change can be undone.
 * @param {string} key - "setId:number"
 * @param {number} r - reserve
 * @param {boolean} o - épuisé
 * @param {boolean} b - buy later
 * @param {string} [msg] - message (none: no undo)
 */
function setStock(key, r, o, b, msg) { const p = stockPart(key, r, o, b); if (msg) changeU(p, msg); else change(p); }
