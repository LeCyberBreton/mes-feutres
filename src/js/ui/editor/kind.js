/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « color » (colour of one marker).
 */

/** Layer kind "color": the colour editor of one marker. */
KINDS.color = {
  draw(L) {
    const m = markerOf(L);
    if (!m) { closeLayer(L); return; }
    L.sheet.classList.add('tall');
    L.props.orig = m.color || '';
    L.props.hex = m.color || '';
    L.props.hsl = m.color ? hexHsl(m.color) : [20, 55, 60];
    L.props.tab = L.props.tab || (m.color ? 'fine' : 'pal');
    L.sheet.innerHTML = head(T('Couleur du n° {0}', esc(m.num)), esc(m.set.product.brand) + ' · ' + esc(setFull(m.set))) +
      '<div class="sh-scroll">' + edHTML(L) + '<div class="sp16"></div></div><div class="qfoot" data-r="qfoot"></div>';
    if (L.props.tab === 'photo') phRender(L);
    edPaint(L);
  },
  update(L) { if (!markerOf(L)) closeLayer(L); else edFoot(L); }
};
