/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The page to colour seen up close: the whole page, twice or four times as large, moved with a
 * finger, to judge the tone of the lines and read the smallest numbers before printing.
 */

/** Zoom levels offered: 1 = the whole page in the sheet. */
const PA_ZOOMS = [1, 2, 4];

/**
 * Markup of the zoom sheet.
 * @param {Object} p - props: src (picture), name, z (zoom level)
 * @returns {string} HTML of the body
 */
function paZoomHTML(p) {
  const seg = pjSeg('pazoomz', String(p.z), PA_ZOOMS.map(z => [String(z), z === 1 ? T('Page entière') : '×' + z]));
  return `<div class="pa-zbar">${seg}</div><div class="pa-zbox z${p.z}" data-r="zbox"><img class="pa-zimg" src="${esc(p.src)}" alt="${esc(p.name || T('Page A4 à colorier'))}"></div>`;
}

/** Layer kind "pazoom": a page to colour, enlarged (props: src, name). Touching the picture zooms in. */
KINDS.pazoom = {
  draw(L) {
    L.sheet.classList.add('tall');
    L.props.z = L.props.z || 1;
    L.sheet.innerHTML = head(esc(L.props.name || T('Page A4 à colorier')), null) + `<div class="pa-zoom">${paZoomHTML(L.props)}</div>`;
  },
  update() { }                                        /* zooming moves the picture in place (paZoomTo) */
};

/**
 * Changes the zoom level and keeps the same point of the page in the middle of the box.
 * @param {Object} L - the zoom layer
 * @param {number} z - new level
 * @param {number} [fx] - point to keep, as a fraction of the width (default: the middle of the view)
 * @param {number} [fy] - same, of the height
 */
function paZoomTo(L, z, fx, fy) {
  const box = $('[data-r="zbox"]', L.el), was = L.props.z;
  if (!box || z === was) return;
  const cx = fx != null ? fx : (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth;
  const cy = fy != null ? fy : (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
  L.props.z = z;                                   /* the picture stays in place: no new loading, no jump */
  box.className = 'pa-zbox z' + z;
  $$('[data-act="pazoomz"]', L.el).forEach(b => { const on = +b.dataset.v === z; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  box.scrollLeft = cx * box.scrollWidth - box.clientWidth / 2; box.scrollTop = cy * box.scrollHeight - box.clientHeight / 2;
}

Object.assign(ACT, {
  /** Opens the page just computed, enlarged. */
  pazoom(t, L) { if (L.props.url) openLayer('pazoom', { src: L.props.url, name: T('Page A4 à colorier') }); },
  /** Chooses the zoom level. */
  pazoomz(t, L) { paZoomTo(L, +t.dataset.v || 1); }
});

document.addEventListener('click', e => {
  const img = e.target && e.target.closest && e.target.closest('.pa-zimg'), L = img && layerOf(img);
  if (!L || L.kind !== 'pazoom') return;
  const r = img.getBoundingClientRect(), i = PA_ZOOMS.indexOf(L.props.z), next = PA_ZOOMS[(i + 1) % PA_ZOOMS.length];
  paZoomTo(L, next, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
});
