/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of « Trouver par couleur ».
 */

Object.assign(ACT, {
  /** Colour search: toggles « only the ones I have ». */
  fstock(t, L) { L.props.stock = !L.props.stock; findResults(L); },
  /** Colour search: shows ten more results. */
  fmore(t, L) { L.props.n = Math.min(40, (L.props.n || 10) + 10); findResults(L); },
  /** Opens the colour search from a marker card (data-hex, data-key, data-stock). */
  mfind(t) { openLayer('find', { hex: t.dataset.hex, skip: t.dataset.key, stock: t.dataset.stock === '1' }); }
});
