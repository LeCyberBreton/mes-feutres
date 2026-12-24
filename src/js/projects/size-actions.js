/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the mode « Par taille » of a project made from a photo.
 */

Object.assign(ACT, {
  /** Chooses how the markers are chosen: « Par couleur » or « Par taille » (with undo). */
  pjrp(t, L) { const p = pjGet(L.props.id); if (p) pjSet(L, { rp: { mode: t.dataset.v === 'size' ? 'size' : 'color' } }, T('Choix des feutres modifié')); },
  /** Chooses the range of the small areas. */
  pjsm(t, L) { const p = pjGet(L.props.id); if (p) pjSet(L, { rp: { sm: t.dataset.v, bg: pjRp(p).bg === t.dataset.v ? '' : pjRp(p).bg } }); },
  /** Chooses the range of the large areas. */
  pjbg(t, L) { const p = pjGet(L.props.id); if (p) pjSet(L, { rp: { bg: t.dataset.v, sm: pjRp(p).sm === t.dataset.v ? '' : pjRp(p).sm } }); },
  /** Swaps the size of a colour (small and large): the choice of the person, kept over the threshold. */
  pjszt(t, L) {
    const p = pjGet(L.props.id); if (!p) return;
    const a = pjList(p).map(e => e.slice()), i = +t.dataset.i; if (!a[i]) return;
    a[i][6] = pjSizeClass(p, a[i]) === 's' ? 'b' : 's';
    pjSet(L, { p: a });
  }
});

Object.assign(IN, {
  /** A photo of the whole coloring: the size of the areas of each colour is measured on it. */
  pjfull(el) {
    const f = el.files && el.files[0], L = layerOf(el), p = L && pjGet(L.props.id); el.value = '';
    if (!f || !p) return;
    pjCanvas(f).then(cv => {
      if (!cv) { toast(T('Photo illisible : essaie une autre image')); return; }
      if (L.el.isConnected) pjSet(L, { p: pjSizeRead(pjGet(L.props.id) || p, cv) }, T('Taille des zones mesurée'));
    });
  },
  /** The threshold slider of a project: the sizes follow while it moves. */
  pjth(el, e) {
    const L = layerOf(el); if (!L) return;
    $$('[data-pj="th"]', L.el).forEach(s => { s.textContent = el.value; });
    if (!e || e.type !== 'input') pjSet(L, { rp: { th: +el.value } });
  }
});
