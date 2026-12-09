/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the step « Répartir les feutres » of the mode « Par taille »: the small
 * zones hatched on the page itself, the threshold to try without computing the zones again, and the
 * check that must be given before the page can be saved.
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
 * True when the page waits for its markers to be shared out (mode « Par taille », not checked yet).
 * @param {Object} p - the props of the sheet
 * @returns {boolean}
 */
const paNeedSplit = p => !!(p.res && p.res.sz) && !p.split;

/**
 * The card under the page in the mode « Par taille »: while sharing out, the count and the threshold;
 * once checked, one line with the count and the way back.
 * @param {Object} p - the props of the sheet (res, th, split)
 * @returns {string}
 */
function paSizeDoneHTML(p) {
  if (!p.res || !p.res.sz) return '';
  const c = paSizeCount(p.res.sz, p.th), k = paSizeKinds(p), count = `<small data-pa="count">${paSizeText(c, k)}</small>`;
  if (p.split) return `<div class="cardbox pa-size"><div class="rowx"><span class="lbl">${T('Feutres répartis')}${count}</span><button class="pillbtn" data-act="paunsplit">${T('Modifier')}</button></div></div>`;
  return `<div class="cardbox pa-size on"><div class="rowx"><span class="lbl">${T('Répartir les feutres')}${count}</span></div>` +
    `<div class="pa-thw"><span class="lbl">${T('Seuil de taille')} · <b><span data-pa="th">${p.th}</span> mm²</b></span><input type="range" class="pa-rng" min="20" max="2000" step="10" value="${p.th}" data-in="pasizeth" aria-label="${esc(T('Seuil de taille'))}"></div>` +
    `<p class="pa-thh">${p.retune ? T('Mise à jour…') : T('Hachuré = petites zones · ✓ pour valider')}</p></div>`;
}

/**
 * « 12 petites zones · Gel — 40 grandes zones · Acryliques ».
 * @param {{small: number, big: number}} c - the count
 * @param {{sm: string, bg: string}} k - the ranges of the small and of the large zones
 * @returns {string}
 */
const paSizeText = (c, k) => `${plural(c.small, T('petite zone'), T('petites zones'))} · ${kindLabel(k.sm)} — ${plural(c.big, T('grande zone'), T('grandes zones'))} · ${kindLabel(k.bg)}`;

/**
 * While the slider moves: the number shown, the count and the hatching follow at once.
 * @param {Object} L - the layer of the sheet
 * @param {number} th - the threshold in mm²
 */
function paSizeLive(L, th) {
  const p = L.props; p.th = th;
  $$('[data-pa="th"]', L.el).forEach(e => { e.textContent = th; });
  $$('input[data-in="pasizeth"]', L.el).forEach(e => { if (+e.value !== th) e.value = th; });
  if (p.step === 'done' && p.res && p.res.sz) { const c = $('[data-pa="count"]', L.el); if (c) c.textContent = paSizeText(paSizeCount(p.res.sz, th), paSizeKinds(p)); paHatchDraw(L); }
}

/**
 * When the slider is let go: the page is made again with this threshold (by the Worker kept open,
 * or by a new calculation).
 * @param {Object} L - the layer of the sheet
 */
function paSizeSettle(L) {
  const p = L.props; if (p.step !== 'done') return;
  p.retune = true; KINDS.pa.update(L);
  if (p.worker && p.wres === p.res.n) p.worker.postMessage({ th: p.th }); else paRun(L);
}

/**
 * The page made again with a new threshold comes back: it replaces the one shown, in the same tone.
 * @param {Object} L - the layer of the sheet
 * @param {Object} d - what the Worker sent (svg, leg, pdf, stats, palette, sol, sz)
 */
function paRetuned(L, d) {
  const p = L.props; if (!L.el.isConnected) return;
  paFree(L); p.retune = false; p.solSvg = '';
  Object.assign(p.res, { svg: d.svg, leg: d.leg || '', pdf: d.pdf, stats: d.stats, palette: d.palette, sol: d.sol, sz: d.sz });
  paToneApply(p, p.tone);
  KINDS.pa.update(L);
}

Object.assign(IN, {
  /** The threshold slider: live while it moves, applied when it is released. */
  pasizeth(el, e) { const L = layerOf(el); if (!L) return; if (e && e.type === 'input') paSizeLive(L, +el.value); else paSizeSettle(L); }
});

Object.assign(ACT, {
  /** Checks the sharing out of the markers: the page can now be saved. */
  pasplit(t, L) { if (L.props.retune) { toast(T('Un instant : la page se met à jour')); return; } L.props.split = true; paPrefPut(L.props); KINDS.pa.update(L); },
  /** Back to the sharing out of the markers. */
  paunsplit(t, L) { L.props.split = false; KINDS.pa.update(L); }
});
