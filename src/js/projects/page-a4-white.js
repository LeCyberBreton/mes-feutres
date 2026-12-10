/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The switch « hide the numbers of the white zones » above a page, and the choice of this device.
 */

/** localStorage key of the choice (a setting of this device, outside the data and the backup). */
const PA_WHITE_KEY = 'feutres-a4-white';

/**
 * Whether the numbers of the white zones were hidden the last time.
 * @returns {boolean}
 */
function paWhiteGet() {
  try { return localStorage.getItem(PA_WHITE_KEY) === '1'; } catch (e) { return false; }
}

/**
 * Keeps the choice.
 * @param {boolean} hide - true to hide the numbers
 */
function paWhiteSet(hide) {
  try { localStorage.setItem(PA_WHITE_KEY, hide ? '1' : '0'); } catch (e) { /* private mode: nothing kept */ }
}

/**
 * The switch, "" for a page without numbers in white zones. With a black lead noted « zones without
 * number » in the legend, hidden white zones have no number either: a line says so.
 * @param {string} svg - the page shown
 * @param {boolean} hide - true when they are hidden
 * @param {string} act - action of the switch (« pawn » before the project, « pjwn » in the project)
 * @returns {string} HTML
 */
function paWhiteHTML(svg, hide, act) {
  if (!String(svg || '').includes('<g class="mys-wn"')) return '';
  const lead = hide && String(svg).includes(esc(T('zones sans numéro')));
  return `<div class="pa-wn"><button class="pa-wnb" role="switch" aria-checked="${!!hide}" data-act="${act}"><i aria-hidden="true"></i>${T('Masquer les numéros des zones blanches')}</button>` +
    (lead ? `<small>${T('Attention : sur cette page, de petites zones sans numéro sont aussi à colorier avec le feutre noir.')}</small>` : '') + '</div>';
}

Object.assign(ACT, {
  /** Hides or shows the numbers of the white zones of the page just computed. */
  pawn(t, L) { const p = L.props; p.noWhite = !p.noWhite; paWhiteSet(p.noWhite); paToneApply(p, p.tone); KINDS.pa.update(L); }
});
