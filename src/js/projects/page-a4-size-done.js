/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the result of the mode « Par taille »: the picture of the whole drawing with the
 * small zones hatched, and the threshold to try without computing the zones again.
 */

/**
 * How many zones of the preview are small at a threshold.
 * @param {{zones: Float32Array}} sz - the preview of the result
 * @param {number} th - the threshold in mm²
 * @returns {{small: number, big: number}}
 */
function paSizeCount(sz, th) {
  let small = 0; for (const a of sz.zones) if (a < th) small++;
  return { small, big: sz.zones.length - small };
}

/**
 * The result card of the mode « Par taille »: how many zones go to each range, the threshold and the whole drawing with the
 * small zones hatched.
 * @param {Object} p - the props of the sheet (res, th)
 * @returns {string}
 */
function paSizeDoneHTML(p) {
  if (!p.res || !p.res.sz) return '';
  const c = paSizeCount(p.res.sz, p.th), k = paSizeKinds(p);
  return `<div class="cardbox pa-size"><div class="rowx"><span class="lbl">${T('Feutres par taille de zone')}<small data-pa="count">${paSizeText(c, k)}</small></span></div>` +
    `<div class="rowx"><span class="lbl">${T('Seuil de taille')}<small><span data-pa="th">${p.th}</span> mm²</small></span><input type="range" class="pa-rng" min="20" max="2000" step="10" value="${p.th}" data-in="pasizeth" aria-label="${esc(T('Seuil de taille'))}"></div>` +
    `<div class="pa-szw"><canvas class="pa-szc" width="${p.res.sz.w}" height="${p.res.sz.h}" role="img" aria-label="${esc(T('Le dessin entier, petites zones hachurées'))}"></canvas></div>` +
    `<p class="hint2">${T('Hachuré : les petites zones.')}${p.retune ? ' · ' + T('Mise à jour…') : ''}</p></div>`;
}

/**
 * The sentence that counts the zones of each range.
 * @param {{small: number, big: number}} c - the counts
 * @param {{sm: string, bg: string}} k - the two ranges
 * @returns {string}
 */
const paSizeText = (c, k) => `${plural(c.small, T('petite zone'), T('petites zones'))} · ${kindLabel(k.sm)} — ${plural(c.big, T('grande zone'), T('grandes zones'))} · ${kindLabel(k.bg)}`;

/**
 * Draws the whole drawing, the zones smaller than the threshold hatched.
 * @param {Layer} L - the sheet « pa »
 */
function paSizeDraw(L) {
  const p = L.props, cv = $('.pa-szc', L.el), sz = p.res && p.res.sz; if (!cv || !sz) return;
  const img = new ImageData(new Uint8ClampedArray(sz.rgba), sz.w, sz.h), d = img.data;
  for (let y = 0; y < sz.h; y++) for (let x = 0; x < sz.w; x++) {
    const i = y * sz.w + x;
    if (sz.mm2[i] < p.th && ((x + y) & 3) < 2) { d[i * 4] = (d[i * 4] + 255) >> 1; d[i * 4 + 1] = (d[i * 4 + 1] + 255) >> 1; d[i * 4 + 2] = (d[i * 4 + 2] + 255) >> 1; }
  }
  cv.getContext('2d').putImageData(img, 0, 0);
}

/**
 * Moves the threshold while the slider is dragged: the numbers and the picture follow at once.
 * @param {Layer} L - the sheet « pa »
 * @param {number} th - the threshold in mm²
 */
function paSizeLive(L, th) {
  const p = L.props; p.th = th;
  $$('[data-pa="th"]', L.el).forEach(e => { e.textContent = th; });
  $$('input[data-in="pasizeth"]', L.el).forEach(e => { if (+e.value !== th) e.value = th; });
  if (p.step === 'done' && p.res && p.res.sz) { const c = $('[data-pa="count"]', L.el); if (c) c.textContent = paSizeText(paSizeCount(p.res.sz, th), paSizeKinds(p)); paSizeDraw(L); }
}

/**
 * The slider is released: the legend, the PDF and the SVG follow the new threshold (the zones are not
 * computed again when the Worker is still there; otherwise the page is made again).
 * @param {Layer} L - the sheet « pa »
 */
function paSizeSettle(L) {
  const p = L.props; if (p.step !== 'done') return;
  p.retune = true; KINDS.pa.update(L);
  if (p.worker) p.worker.postMessage({ th: p.th }); else paRun(L);
}

/**
 * The Worker answered with the page for the new threshold.
 * @param {Layer} L - the sheet « pa »
 * @param {Object} d - svg, stats, palette, pdf, sol and sz
 */
function paRetuned(L, d) {
  const p = L.props; if (!L.el.isConnected) return;
  paFree(L); p.retune = false; p.solSvg = '';
  Object.assign(p.res, { svg: d.svg, leg: d.leg || '', pdf: d.pdf, stats: d.stats, palette: d.palette, sol: d.sol, sz: d.sz });
  p.url = URL.createObjectURL(new Blob([d.svg], { type: 'image/svg+xml' }));
  KINDS.pa.update(L);
}

Object.assign(IN, {
  /** The threshold slider: live while it moves, applied when it is released. */
  pasizeth(el, e) { const L = layerOf(el); if (!L) return; if (e && e.type === 'input') paSizeLive(L, +el.value); else paSizeSettle(L); }
});
