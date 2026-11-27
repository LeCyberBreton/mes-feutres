/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : straightening a photo taken at an angle (four corners to drag, or a zone of A4
 * proportions: see page-a4-warp-lock.js). The drags are wired in page-a4-warp-wire.js.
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
 * The straightening step: the photo, the choice of the zone (free corners, A4 portrait, A4 landscape),
 * the four corners to drag and the actions.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
function paWarpHTML(p) {
  const q = p.quad, pts = [0, 1, 2, 3].map(i => `${q[2 * i] * 100},${q[2 * i + 1] * 100}`).join(' ');
  const hs = [0, 1, 2, 3].map(i => `<i class="pa-h" data-h="${i}"></i>`).join(''), lock = paWRatio(p.wmode) > 0;
  const seg = pjSeg('pawmode', p.wmode || 'free', [['free', T('Libre')], ['a4p', T('A4 portrait')], ['a4l', T('A4 paysage')]]);
  return `<div class="pa-warp"><p class="hint2">${lock ? T('Fais glisser la zone pour la déplacer, ou un coin pour l’agrandir : elle garde les proportions d’une feuille A4.') : T('Fais glisser les 4 coins sur les bords de l’image.')}</p>
    <div class="pa-wmode">${seg}</div>
    <div class="pa-stage"><div class="pa-wbox${lock ? ' pa-lock' : ''}" data-r="wbox"><img src="${p.view}" alt="" draggable="false">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="pa-dim" fill-rule="evenodd" d="${paWarpDim(q)}"/><polygon points="${pts}"/></svg>${hs}</div></div>
    <div class="pa-wacts"><button class="btn ghost" data-act="pawauto">${T('Détecter les bords')}</button>
    <button class="btn ghost" data-act="pawfull">${T('Photo entière')}</button>
    <button class="btn ghost" data-act="pawback">${T('Retour')}</button>
    <button class="btn" data-act="pawok">${T('Redresser')}</button></div></div>`;
}

/**
 * The shade outside the zone: the whole photo with the zone cut out (SVG path, in percent).
 * @param {number[]} q - the corners, in fractions
 * @returns {string}
 */
const paWarpDim = q => 'M0 0H100V100H0Z M' + [0, 1, 2, 3].map(i => `${q[2 * i] * 100} ${q[2 * i + 1] * 100}`).join(' L') + 'Z';

/**
 * Puts handle i at its corner (a run-time rule, as the style rules of the app want).
 * @param {Object} p - the props of the sheet
 * @param {number} i - the corner, 0 to 3
 */
const paWarpPlace = (p, i) => dynSet('.pa-h[data-h="' + i + '"]', { left: p.quad[2 * i] * 100 + '%', top: p.quad[2 * i + 1] * 100 + '%' });

/**
 * Straightens the photo with the chosen corners; the result replaces the photo of the page.
 * @param {Layer} L - the sheet
 */
function paWarpApply(L) {
  const p = L.props, [w, h] = mysSrcSize(p.orig), k = Math.min(1, PA_WARP.read / Math.max(w, h));
  const g = mysImageToGrid(p.orig, Math.round(w * k), Math.round(h * k));
  const q = p.quad.map((v, i) => v * (i % 2 ? g.h : g.w)), sz = mysWarpSize(q, PA_WARP.out), r = paWRatio(p.wmode);
  if (r) { sz.h = Math.max(8, Math.round(sz.w / r)); p.orient = r < 1 ? 'port' : 'land'; }
  const o = mysWarp(g, q, sz.w, sz.h), cv = document.createElement('canvas'), d = new ImageData(sz.w, sz.h);
  for (let i = 0, j = 0; i < o.rgb.length; i += 3, j += 4) {
    d.data[j] = o.rgb[i]; d.data[j + 1] = o.rgb[i + 1]; d.data[j + 2] = o.rgb[i + 2]; d.data[j + 3] = 255;
  }
  cv.width = sz.w; cv.height = sz.h; cv.getContext('2d').putImageData(d, 0, 0);
  Object.assign(p, { img: cv, thumb: pjThumb(cv), straight: true, step: 'set' });
}
