/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the colour editor and the quick colour mode.
 */

Object.assign(ACT, {
  /** Switches the editor tab (data-t). */
  ctab(t, L) { edTab(L, t.dataset.t); },
  /** Picks a palette colour in the editor (data-hex). */
  cpal(t, L) { edSet(L, t.dataset.hex); },
  /** Puts back the colour the editor started with. */
  crestore(t, L) { if (L.props.orig) edSet(L, L.props.orig); else { L.props.hex = ''; edPaint(L); } },
  /** Zooms the photo in or out (data-d). */
  phz(t, L) { const i = ZOOMS.indexOf(PH.zoom) + (+t.dataset.d); if (i < 0 || i >= ZOOMS.length) return; PH.zoom = ZOOMS[i]; phRender(L, true); },
  /** Reads the colour where the photo was touched. */
  phtap(t, L, e) {
    const r = t.getBoundingClientRect();
    PH.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); PH.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    phRetPlace();
    phLens(L.el); edSet(L, phSample());
  },
  /** Saves the editor colour as the colour of the marker. */
  csave(t, L) {
    const m = markerOf(L); if (!m) return;
    if (!isHex(L.props.hex)) { toast(T('Choisis d’abord une couleur')); return; }
    closeLayer(L); changeU({ c: { [m.key]: L.props.hex.toUpperCase() } }, T('Couleur enregistrée'));
  },
  /** Removes the personal colour of the marker (catalogue colour or none again). */
  creset(t, L) { const m = markerOf(L); if (!m) return; closeLayer(L); changeU({ c: { [m.key]: '' } }, T('Couleur réinitialisée')); },
  /** Quick mode: picks a palette colour for the current number and moves on. */
  qpick(t, L) { qcApply(L, t.dataset.hex); },
  /** Quick mode: previous or next number (data-d). */
  qmove(t, L) { const set = M.smap[L.props.sid]; if (!set) return; const n = set.list.length; L.props.idx = (L.props.idx + (+t.dataset.d) + n) % n; KINDS.qc.update(L); },
  /** Quick mode: skips to the next number. */
  qskip(t, L) { const set = M.smap[L.props.sid]; if (!set) return; L.props.idx = (L.props.idx + 1) % set.list.length; KINDS.qc.update(L); },
  /** Quick mode: saves the working colour and moves on. */
  qok(t, L) { if (isHex(L.props.hex)) qcApply(L, L.props.hex); }
});
