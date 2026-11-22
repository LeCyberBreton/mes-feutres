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
  mfind(t) { openLayer('find', { hex: t.dataset.hex, skip: t.dataset.key, stock: t.dataset.stock === '1' }); },
  /** Opens the « by range » view from a marker card (data-hex, data-key, data-stock). */
  mrange(t) { openLayer('find', { hex: t.dataset.hex, skip: t.dataset.key, view: 'range', own: t.dataset.stock === '1' ? 'mine' : 'all' }); },
  /** Colour search: switches between the list and the « by range » view (data-v). */
  fview(t, L) { L.props.view = t.dataset.v === 'range' ? 'range' : 'list'; findResults(L); },
  /** « By range »: what to look at (data-v: all, mine, buy). */
  fown(t, L) { L.props.own = t.dataset.v; findResults(L); },
  /** « By range »: how exact the markers have to be (data-v: index in RANGE_LEVELS). */
  flvl(t, L) { L.props.lvl = +t.dataset.v; findResults(L); },
  /** « By range »: the kind of marker (data-v, empty for all). */
  fkd(t, L) { L.props.kd = t.dataset.v; findResults(L); }
});
