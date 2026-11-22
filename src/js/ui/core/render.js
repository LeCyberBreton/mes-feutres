/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file renderAll(): rebuilds the model and refreshes the home and every open sheet.
 */

/** Rebuilds the model, then refreshes the home screen and every open sheet. */
function renderAll() {
  M = buildModel();
  renderHome();
  for (const L of layers.slice()) KINDS[L.kind].update(L);
}
