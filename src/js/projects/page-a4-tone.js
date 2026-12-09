/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Tone of the lines of an A4 page (frame, outlines and digits): six beiges and greys that show
 * less through the colouring than black, the choice of this device, and the row of swatches.
 */

/** The tones: [key, colour]; « b2 » (medium beige) is the default. */
const PA_TONES = [['b1', '#d6c7ae'], ['b2', '#b8a07e'], ['b3', '#8a7352'], ['g1', '#c4c4c4'], ['g2', '#999999'], ['g3', '#666666']];

/** localStorage key of the last tone chosen (a setting of this device, outside the data and the backup). */
const PA_TONE_KEY = 'feutres-a4-ink';

/** The default tone. */
const PA_TONE_DEF = 'b2';

/**
 * The name of a tone, as read aloud and shown in the guide.
 * @param {string} k - tone key
 * @returns {string}
 */
const paToneName = k => ({ b1: T('Beige clair'), b2: T('Beige moyen'), b3: T('Beige foncé'), g1: T('Gris clair'), g2: T('Gris moyen'), g3: T('Gris foncé') })[k] || '';

/**
 * A known tone key, or the default.
 * @param {string} k - tone key (maybe unknown)
 * @returns {string}
 */
const paToneKey = k => PA_TONES.some(t => t[0] === k) ? k : PA_TONE_DEF;

/**
 * The colour of a tone.
 * @param {string} k - tone key
 * @returns {string} "#rrggbb"
 */
const paToneHex = k => PA_TONES.find(t => t[0] === paToneKey(k))[1];

/**
 * The tone of a colour, "" when the colour is none of the tones (black pages of before 2.35).
 * @param {string} hex - "#rrggbb"
 * @returns {string}
 */
const paToneOfHex = hex => (PA_TONES.find(t => t[1] === String(hex || '').toLowerCase()) || [''])[0];

/**
 * The tone last chosen on this device.
 * @returns {string} tone key
 */
function paToneGet() {
  try { return paToneKey(localStorage.getItem(PA_TONE_KEY)); } catch (e) { return PA_TONE_DEF; }
}

/**
 * Keeps the tone chosen on this device.
 * @param {string} k - tone key
 */
function paToneSet(k) {
  try { localStorage.setItem(PA_TONE_KEY, paToneKey(k)); } catch (e) { /* private mode: nothing kept */ }
}

/**
 * The row of tone swatches above a page: beiges, then greys; the chosen one is ringed.
 * @param {string} cur - tone key shown
 * @param {string} act - action of a swatch (« patone » before the project, « pjtone » in the project)
 * @returns {string} HTML
 */
function paToneHTML(cur, act) {
  const k = paToneKey(cur), one = t => `<button class="pa-tn${ccs(t[1].slice(1))}" role="radio" aria-checked="${t[0] === k}" aria-label="${esc(paToneName(t[0]))}" title="${esc(paToneName(t[0]))}" data-act="${act}" data-v="${t[0]}"></button>`;
  return `<div class="pa-tone" role="radiogroup" aria-label="${esc(T('Couleur des traits et des chiffres'))}"><span class="pa-tl" aria-hidden="true">${T('Traits')}</span>` +
    `<span class="pa-tg">${PA_TONES.slice(0, 3).map(one).join('')}</span><span class="pa-tg">${PA_TONES.slice(3).map(one).join('')}</span></div>`;
}

/**
 * Puts the result of a calculation in a tone: page SVG, PDF and the solution already made.
 * @param {Object} p - props of the sheet « pa » (res, url, solSvg)
 * @param {string} k - tone key
 */
function paToneApply(p, k) {
  const r = p.res, hex = paToneHex(k); if (!r) return;
  p.tone = paToneKey(k);
  if (!r.pdf && r.draw) r.pdf = mysPdf(r.draw);
  r.svg = mysToneSvg(r.svg, hex); r.pdf = mysTonePdf(r.pdf, hex);
  if (p.solSvg) p.solSvg = mysToneSvg(p.solSvg, hex);
  if (p.url) URL.revokeObjectURL(p.url);
  p.url = URL.createObjectURL(new Blob([r.svg], { type: 'image/svg+xml' }));
}

Object.assign(ACT, {
  /** Chooses the tone of the lines of the page just computed (kept for the next pages). */
  patone(t, L) { if (L.props.tone === t.dataset.v) return; paToneSet(t.dataset.v); paToneApply(L.props, t.dataset.v); KINDS.pa.update(L); }
});
