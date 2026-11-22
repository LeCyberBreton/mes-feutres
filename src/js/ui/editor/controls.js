/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Changing the working colour: hex field, sliders, − / + steps and tabs.
 */

/**
 * Sets the working colour from a hex code.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {string} hex - colour as "RRGGBB" (no #)
 * @param {Object} [o] - options of edPaint()
 */
function edSet(L, hex, o) {
  hex = parseHexInput(hex); if (!hex) return;
  L.props.hex = hex; L.props.hsl = hexHsl(hex, L.props.hsl);
  edPaint(L, o);
}

/**
 * Moves one slider (hue, saturation or lightness) and recomputes the colour.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {string} k - h | s | l
 * @param {number} v - the value
 * @param {Element} [fromEl] - the slider being dragged
 */
function edSlide(L, k, v, fromEl) {
  const hsl = (L.props.hsl || [20, 55, 60]).slice();
  hsl[HK[k]] = k === 'h' ? ((v % 360) + 360) % 360 : Math.max(0, Math.min(100, v));
  L.props.hsl = hsl; L.props.hex = hsl2hex(hsl[0], hsl[1], hsl[2]);
  edPaint(L, { skip: fromEl });
}

/**
 * Moves one slider by a step (− / + buttons).
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {string} k - h | s | l
 * @param {number} d - the step: +1 or −1
 */
function edStep(L, k, d) {
  const cur = Math.round((L.props.hsl || [20, 55, 60])[HK[k]]);
  edSlide(L, k, k === 'h' ? (cur + d + 360) % 360 : Math.max(0, Math.min(100, cur + d)));
}

/**
 * Switches the tab of the editor.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {string} k - pal | fine | photo
 */
function edTab(L, k) {
  L.props.tab = k;
  $$('.tab', L.el).forEach(b => { const on = b.dataset.t === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
  $$('.tp', L.el).forEach(p => { p.hidden = p.dataset.p !== k; });
  if (k === 'photo') phRender(L);
}
