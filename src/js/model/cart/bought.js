/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The patch that records a purchase.
 */

/**
 * The patch that records a purchase: the quantity joins the reserve (an épuisé marker puts the first
 * one in use) and the marker leaves the list.
 * @param {Marker[]} ms - the markers bought
 * @returns {Patch}
 */
function boughtPatch(ms) {
  const p = {};
  for (const m of ms) applyPatch(p, stockPart(m.key, Math.min(99, m.r + kq(m.key) - (m.o ? 1 : 0)), 0, 0));
  return p;
}
