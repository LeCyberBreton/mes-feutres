/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the mode « Par taille » (one range for the small zones, another for the large
 * ones): its settings, and on the result the picture of the whole drawing with the threshold to try.
 */

/**
 * Whether the page is made by size: that mode is chosen and two ranges are ticked.
 * @param {Object} p - the props of the sheet (mode, kinds)
 * @returns {boolean}
 */
const paSizeOn = p => p.mode === 'size' && p.kinds.length >= 2;

/**
 * The range of the small zones and the one of the large ones: the person's choice when it is valid, else
 * gel for the small ones and the first other range for the large ones.
 * @param {Object} p - the props of the sheet (kinds, sm, bg)
 * @returns {{sm: string, bg: string}}
 */
function paSizeKinds(p) {
  const ks = p.kinds, sm = ks.includes(p.sm) ? p.sm : (ks.includes('gel') ? 'gel' : ks[ks.length - 1]);
  return { sm, bg: ks.includes(p.bg) && p.bg !== sm ? p.bg : ks.find(k => k !== sm) };
}

/**
 * The settings of the mode « Par taille »: the choice between « Par couleur » and « Par taille », and for the
 * second one the two ranges and the threshold; nothing with a single range.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
function paSizeSetHTML(p) {
  if (p.kinds.length < 2) return '';
  const head = `<div class="pa-row"><b>${T('Choisir les feutres')}</b>${pjSeg('pamode', p.mode, [['color', T('Par couleur')], ['size', T('Par taille')]])}</div>`;
  if (!paSizeOn(p)) return head + `<p class="hint2">${T('Chaque couleur prend le feutre le plus proche, toutes les gammes cochées ensemble.')}</p>`;
  const k = paSizeKinds(p), opts = p.kinds.map(x => [x, kindLabel(x)]);
  return head + `<div class="pa-row"><b>${T('Petites zones')}</b>${pjSeg('pasm', k.sm, opts)}</div><div class="pa-row"><b>${T('Grandes zones')}</b>${pjSeg('pabg', k.bg, opts)}</div>` +
    `<div class="pa-row"><b>${T('Seuil de taille')} · <span data-pa="th">${p.th}</span> mm²</b><input type="range" class="pa-rng" min="20" max="2000" step="10" value="${p.th}" data-in="pasizeth" aria-label="${esc(T('Seuil de taille'))}"></div>` +
    `<p class="hint2">${T('Une zone plus petite que le seuil prend un feutre des petites zones, une autre un feutre des grandes zones.')}</p>`;
}

Object.assign(ACT, {
  /** Chooses how the markers are chosen: « Par couleur » or « Par taille ». */
  pamode(t, L) { L.props.mode = t.dataset.v === 'size' ? 'size' : 'color'; KINDS.pa.update(L); },
  /** Chooses the range of the small zones. */
  pasm(t, L) { L.props.sm = t.dataset.v; if (L.props.bg === t.dataset.v) L.props.bg = ''; KINDS.pa.update(L); },
  /** Chooses the range of the large zones. */
  pabg(t, L) { L.props.bg = t.dataset.v; if (L.props.sm === t.dataset.v) L.props.sm = ''; KINDS.pa.update(L); }
});
