/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the comparison of two markers.
 */

Object.assign(ACT, {
  /** Opens the comparison of the first two markers of a colour of the project (data-i). */
  pjcmp(t, L) { openLayer('pjcmp', { pid: L.props.id, i: +t.dataset.i }); },
  /** Takes the marker of the comparison (data-key) for that colour, and closes the comparison. */
  pjuse(t, L) {
    const p = pjGet(L.props.pid); if (!p) return;
    const a = pjList(p).map(e => e.slice());
    if (a[L.props.i]) { a[L.props.i][1] = t.dataset.key; pjPatch(p.id, { p: a }); }
    closeLayer(L);
  }
});
