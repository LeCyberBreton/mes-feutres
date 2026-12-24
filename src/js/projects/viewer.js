/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The picture of a project enlarged: the sheet that opens when its thumbnail is touched.
 */

/** Layer kind "pjimg": the picture kept with a project, as large as the sheet allows (props: id, src: a picture to show instead of the thumbnail). Touching it closes the sheet. */
KINDS.pjimg = {
  draw(L) {
    const p = pjGet(L.props.id), src = L.props.src || (p && p.t); if (!p || !src) { closeLayer(L); return; }
    L.sheet.innerHTML = head(esc(pjName(p)), null) + `<button class="pj-big" data-act="close" aria-label="${esc(T('Fermer'))}"><img src="${esc(src)}" alt="${esc(pjName(p))}"></button>`;
  },
  update(L) { const p = pjGet(L.props.id); if (!p || !(L.props.src || p.t)) closeLayer(L); }
};

Object.assign(ACT, {
  /** Opens the thumbnail of the open project, enlarged (the blank page itself, up close, for a page project kept on this device). */
  pjimg(t, L) {
    const pg = L.props.pg, p = pjGet(L.props.id);
    if (pg && pg.url && p) openLayer('pazoom', { src: pg.url, name: pjName(p) }); else openLayer('pjimg', { id: L.props.id, src: '' });
  }
});
