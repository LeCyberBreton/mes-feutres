/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the drags of the straightening (pointer events, so mouse, finger and pen all work).
 * Free corners move one by one; in an A4 mode a corner slides along the diagonal and the inside moves the zone.
 */

/**
 * Where a pointer is on the photo, in fractions of its size (kept between 0 and 1).
 * @param {Element} box - the frame of the photo
 * @param {PointerEvent} e - the event
 * @returns {number[]} [x, y]
 */
function paWarpAt(box, e) {
  const r = box.getBoundingClientRect();
  return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
}

/**
 * Shows the corners of the sheet: the four handles, the outline and the shade outside.
 * @param {Object} p - the props of the sheet
 * @param {Element} box - the frame of the photo
 */
function paWarpShow(p, box) {
  [0, 1, 2, 3].forEach(k => paWarpPlace(p, k));
  $('.pa-dim', box).setAttribute('d', paWarpDim(p.quad));
  $('polygon', box).setAttribute('points', [0, 1, 2, 3].map(k => `${p.quad[2 * k] * 100},${p.quad[2 * k + 1] * 100}`).join(' '));
}

/**
 * Lets the corners (and, in an A4 mode, the whole zone) be dragged.
 * @param {Layer} L - the sheet
 */
function paWarpWire(L) {
  const box = $('[data-r="wbox"]', L.el);
  if (!box) return;
  const p = L.props, [w, h] = mysSrcSize(p.orig), lock = () => paWRatio(p.wmode) > 0;
  dynSet('.pa-wbox', { '--pa-r': String(w / h) });
  box.querySelectorAll('.pa-h').forEach(el => {
    const i = +el.dataset.h;
    el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => {
      if (!el.hasPointerCapture(e.pointerId)) return;
      const [x, y] = paWarpAt(box, e);
      if (lock()) p.quad = paRectDiag(p.quad, i, x, y, w, h);
      else { p.quad[2 * i] = x; p.quad[2 * i + 1] = y; }
      paWarpShow(p, box);
    });
  });
  let from = null;
  box.addEventListener('pointerdown', e => {
    if (!lock() || e.target.tagName.toLowerCase() !== 'polygon') return;
    e.preventDefault(); box.setPointerCapture(e.pointerId);
    from = { at: paWarpAt(box, e), q: p.quad.slice(), id: e.pointerId };
  });
  box.addEventListener('pointermove', e => {
    if (!from || from.id !== e.pointerId) return;
    const [x, y] = paWarpAt(box, e);
    p.quad = paRectMove(from.q, x - from.at[0], y - from.at[1]);
    paWarpShow(p, box);
  });
  const end = e => { if (from && from.id === e.pointerId) from = null; };
  box.addEventListener('pointerup', end);
  box.addEventListener('pointercancel', end);
  paWarpShow(p, box);
}
