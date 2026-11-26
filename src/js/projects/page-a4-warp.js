/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : straightening a photo taken at an angle (four corners to drag).
 */

/** Longest side of the photo read for straightening, and of the straightened picture (pixels). */
const PA_WARP = { read: 2400, out: 2000, view: 900 };

/**
 * A small copy of a picture: a canvas whose longest side is at most `side` pixels.
 * @param {CanvasImageSource} src - the picture
 * @param {number} side - the longest side
 * @returns {HTMLCanvasElement}
 */
function paSmall(src, side) {
  const [w, h] = mysSrcSize(src), k = Math.min(1, side / Math.max(w, h)), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  const cx = c.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.drawImage(src, 0, 0, c.width, c.height);
  return c;
}

/**
 * The corners proposed for a photo, in fractions of its size: the picture found on a plain
 * background, otherwise the whole photo with a small margin.
 * @param {HTMLCanvasElement} cv - a small copy of the photo
 * @returns {number[]} [x0, y0, ... x3, y3] between 0 and 1
 */
function paAutoQuad(cv) {
  const g = mysImageToGrid(cv, cv.width, cv.height), q = mysAutoQuad(g);
  if (q) return q.map((v, i) => v / (i % 2 ? cv.height : cv.width));
  return [0.04, 0.04, 0.96, 0.04, 0.96, 0.96, 0.04, 0.96];
}

/**
 * The straightening step: the photo, the four corners to drag and the actions.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
function paWarpHTML(p) {
  const q = p.quad, pts = [0, 1, 2, 3].map(i => `${q[2 * i] * 100},${q[2 * i + 1] * 100}`).join(' ');
  const hs = [0, 1, 2, 3].map(i => `<i class="pa-h" data-h="${i}"></i>`).join('');
  return `<div class="pa-warp"><p class="hint2">${T('Fais glisser les 4 coins sur les bords de l’image.')}</p>
    <div class="pa-stage"><div class="pa-wbox" data-r="wbox"><img src="${p.view}" alt="" draggable="false">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="${pts}"/></svg>${hs}</div></div>
    <div class="pa-wacts"><button class="btn ghost" data-act="pawauto">${T('Détecter les bords')}</button>
    <button class="btn ghost" data-act="pawfull">${T('Photo entière')}</button>
    <button class="btn ghost" data-act="pawback">${T('Retour')}</button>
    <button class="btn" data-act="pawok">${T('Redresser')}</button></div></div>`;
}

/**
 * Puts handle i at its corner (a run-time rule, as the style rules of the app want).
 * @param {Object} p - the props of the sheet
 * @param {number} i - the corner, 0 to 3
 */
const paWarpPlace = (p, i) => dynSet('.pa-h[data-h="' + i + '"]', { left: p.quad[2 * i] * 100 + '%', top: p.quad[2 * i + 1] * 100 + '%' });

/**
 * Lets the corners be dragged (pointer events, so mouse, finger and pen all work).
 * @param {Layer} L - the sheet
 */
function paWarpWire(L) {
  const box = $('[data-r="wbox"]', L.el);
  if (!box) return;
  const p = L.props, poly = $('polygon', box), [w, h] = mysSrcSize(p.orig);
  dynSet('.pa-wbox', { '--pa-r': String(w / h) });
  box.querySelectorAll('.pa-h').forEach(h => {
    const i = +h.dataset.h;
    paWarpPlace(p, i);
    h.addEventListener('pointerdown', e => { e.preventDefault(); h.setPointerCapture(e.pointerId); });
    h.addEventListener('pointermove', e => {
      if (!h.hasPointerCapture(e.pointerId)) return;
      const r = box.getBoundingClientRect();
      p.quad[2 * i] = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      p.quad[2 * i + 1] = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      paWarpPlace(p, i);
      poly.setAttribute('points', [0, 1, 2, 3].map(k => `${p.quad[2 * k] * 100},${p.quad[2 * k + 1] * 100}`).join(' '));
    });
  });
}

/**
 * Straightens the photo with the chosen corners; the result replaces the photo of the page.
 * @param {Layer} L - the sheet
 */
function paWarpApply(L) {
  const p = L.props, [w, h] = mysSrcSize(p.orig), k = Math.min(1, PA_WARP.read / Math.max(w, h));
  const g = mysImageToGrid(p.orig, Math.round(w * k), Math.round(h * k));
  const q = p.quad.map((v, i) => v * (i % 2 ? g.h : g.w)), sz = mysWarpSize(q, PA_WARP.out);
  const r = mysWarp(g, q, sz.w, sz.h), cv = document.createElement('canvas'), d = new ImageData(sz.w, sz.h);
  for (let i = 0, j = 0; i < r.rgb.length; i += 3, j += 4) {
    d.data[j] = r.rgb[i]; d.data[j + 1] = r.rgb[i + 1]; d.data[j + 2] = r.rgb[i + 2]; d.data[j + 3] = 255;
  }
  cv.width = sz.w; cv.height = sz.h; cv.getContext('2d').putImageData(d, 0, 0);
  Object.assign(p, { img: cv, thumb: pjThumb(cv), straight: true, step: 'set' });
}
