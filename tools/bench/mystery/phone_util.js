/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Phone benchmark page: small helpers (element lookup, median, demo photo, cold/warm pairs).
 */
var PH_FR = {
  smooth: 'Lissage', palette: 'Palette', assign: 'Attribution', mode: 'Filtre',
  merge: 'Fusion des zones', trace: 'Contours', fit: 'Courbes', draw: 'Mise en page',
  svg: 'Écriture SVG',
};

/**
 * Element by id.
 * @param {string} id element id
 * @returns {HTMLElement} element
 */
function phEl(id) {
  return document.getElementById(id);
}

/**
 * Median of numbers.
 * @param {number[]} a values
 * @returns {number} median, 0 when empty
 */
function phMedian(a) {
  const s = a.slice().sort((x, y) => x - y);
  return s.length ? s[Math.floor(s.length / 2)] : 0;
}

/**
 * The embedded demo photo.
 * @returns {Blob} JPEG blob
 */
function phDemo() {
  const s = atob(PH_DEMO_B64), u = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return new Blob([u], { type: 'image/jpeg' });
}

/**
 * Cold (first run) and warm (median of the next runs) values of one measure.
 * @param {Object[]} runs runs {wall, r}
 * @param {function(Object): number} f measure of one run
 * @returns {{cold: number, warm: (number|null)}} both values
 */
function phPair(runs, f) {
  const w = runs.slice(1).map(f);
  return { cold: f(runs[0]), warm: w.length ? phMedian(w) : null };
}
