/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the marker card.
 */

Object.assign(ACT, {
  /** Changes the reserve of the open marker by data-d. */
  adj(t, L) {
    const m = markerOf(L); if (!m) return;
    const d = +t.dataset.d, r = Math.max(0, Math.min(99, m.r + d));
    setStock(m.key, r, d > 0 ? 0 : m.o, m.b);
  },
  /** Toggles « À acheter » for the open marker. */
  buy(t, L) { const m = markerOf(L); if (m) setStock(m.key, m.r, m.o, m.b ? 0 : 1); },
  /** « Plus »: unfolds or folds the rest of the card. */
  mkmore(t, L) { L.props.more = !L.props.more; KINDS.marker.draw(L); },
  /** Toggles the favourite star of the open marker. */
  fav(t, L) { const m = markerOf(L); if (m) setFav(m.key, !m.fav); },
  /** Marks the open marker as épuisé (with undo). */
  out(t, L) { const m = markerOf(L); if (m) setStock(m.key, 0, 1, m.b, T('Marqué comme épuisé')); },
  /** Marks the open marker as available again (with undo). */
  unout(t, L) { const m = markerOf(L); if (m) setStock(m.key, m.r, 0, m.b, T('Noté : tu l’as de nouveau')); },
  /** Jumps to another marker (a « couleurs proches » cell) inside the same sheet. */
  mgo(t, L) { noteFlush(); L.props.sid = t.dataset.set; L.props.num = t.dataset.num; KINDS.marker.draw(L); const s = $('.sh-scroll', L.sheet); if (s) s.scrollTop = 0; },
  /** Goes to the previous or next marker of the set (data-d). */
  mnav(t, L) {
    const m = markerOf(L); if (!m) return;
    noteFlush();
    const i = m.set.list.indexOf(m.num) + (+t.dataset.d), n = m.set.list[i];
    if (n != null) { L.props.num = n; KINDS.marker.draw(L); }
  },
  /** Hides the number from the set (with undo). */
  rmnum(t, L) {
    const m = markerOf(L); if (!m) return;
    const ex = Array.isArray((S.e[m.set.id] || {}).x) ? S.e[m.set.id].x.slice() : [];
    if (!ex.includes(m.num)) ex.push(m.num);
    closeLayer(L);
    changeU({ e: { [m.set.id]: { x: ex } } }, T('N° {0} retiré du coffret', m.num));
  },
  /** Opens the colour editor of the open marker. */
  color(t, L) { openLayer('color', { sid: L.props.sid, num: L.props.num }); }
});
