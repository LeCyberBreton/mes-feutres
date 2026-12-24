/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The previous result of the A4 page, kept in memory while the sheet is open (never saved, the photo
 * neither): « ← » keeps it, the settings can bring it back, and after a new calculation the two can be
 * compared, each with the settings that made it.
 */

/** What makes a result: the settings it was computed with, and whether its markers were shared out. */
const PA_SNAP_KEYS = ['orient', 'preset', 'colors', 'cell', 'mode', 'th', 'stock', 'touch', 'kinds', 'sm', 'bg', 'split'];

/**
 * A result with the settings that made it.
 * @param {Object} p - the props of the sheet
 * @returns {Object}
 */
function paSnap(p) {
  const o = { res: p.res, solSvg: p.solSvg };
  PA_SNAP_KEYS.forEach(k => { o[k] = Array.isArray(p[k]) ? p[k].slice() : p[k]; });
  return o;
}

/**
 * Shows a result kept aside (in the tone chosen now) and its settings.
 * @param {Object} p - the props of the sheet
 * @param {Object} s - a result from paSnap
 */
function paPutSnap(p, s) {
  Object.assign(p, s, { step: 'done', retune: false });
  paToneApply(p, p.tone);
}

/**
 * « Normal · 20 couleurs · 152 zones »: what a result kept aside is.
 * @param {Object} s - a result from paSnap
 * @returns {string}
 */
function paSnapText(s) {
  const pre = { normal: T('Normal'), precise: T('Précis'), ultra: T('Ultra'), lead: T('Vitrail'), face: T('Visages') }[s.preset] || '';
  return [pre, plural(s.res.stats.colors, T('couleur'), T('couleurs')), plural(s.res.stats.zones, T('zone'), T('zones'))].filter(Boolean).join(' · ');
}

/**
 * On the result: the way to the other result, when there is one.
 * @param {Object} p - the props of the sheet
 * @returns {string} HTML
 */
const paPrevHTML = p => p.prev ? `<div class="pa-alt"><button class="pillbtn" data-act="paswap">${ic('swap')}${T('Autre résultat')}</button><small>${esc(paSnapText(p.prev))}</small></div>` : '';

/**
 * In the settings: the way back to the result left with « ← », when there is one.
 * @param {Object} p - the props of the sheet
 * @returns {string} HTML
 */
const paPrevBackHTML = p => p.prev ? `<button class="pa-ret" data-act="paret">${ic('back')}<span class="lbl">${T('Revenir au résultat')}<small>${esc(paSnapText(p.prev))}</small></span></button>` : '';

/**
 * Puts the result kept aside back on screen (from the settings), with its settings.
 * @param {Object} L - the layer of the sheet
 */
function paRestorePrev(L) {
  const p = L.props, s = p.prev; if (!s) return;
  paStop(L); p.prev = null; paPutSnap(p, s);
}

Object.assign(ACT, {
  /** Shows the other result: the one on screen is kept aside in its place. */
  paswap(t, L) {
    const p = L.props; if (!p.prev || p.retune || p.step !== 'done') return;
    const cur = paSnap(p); paPutSnap(p, p.prev); p.prev = cur; KINDS.pa.update(L);
  },
  /** Back from the settings to the result kept aside. */
  paret(t, L) { paRestorePrev(L); KINDS.pa.update(L); }
});
