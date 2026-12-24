/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère » : the solution (the page as it looks once coloured) and the two playful
 * checks before it is shown: « are you sure? », then a small sum.
 */

/**
 * The solution page as SVG: the page, the coloured picture under its outlines, and no numbers.
 * @param {string} svg - the blank page
 * @param {{w: number, h: number, x: number, y: number, mmw: number, mmh: number, rgba: Uint8ClampedArray}} sol - from mysSolution
 * @returns {string} the SVG text, "" when the picture cannot be drawn
 */
function paSolSvg(svg, sol) {
  if (!svg || !sol || !sol.rgba) return '';
  try {
    const cv = document.createElement('canvas'); cv.width = sol.w; cv.height = sol.h;
    cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(sol.rgba), sol.w, sol.h), 0, 0);
    const f = v => Math.round(v * 100) / 100;
    const img = `<image x="${f(sol.x)}" y="${f(sol.y)}" width="${f(sol.mmw)}" height="${f(sol.mmh)}" preserveAspectRatio="none" xlink:href="${cv.toDataURL('image/png')}"/>`;
    return paSolMark(svg, img);
  } catch (e) { return ''; }
}

/**
 * Puts the picture just after the white background of the page and takes the numbers away (they are
 * the only <use> elements of the page).
 * @param {string} svg - the blank page
 * @param {string} img - the <image> element
 * @returns {string} the solution, or "" when the page has no white background to put it on
 */
function paSolMark(svg, img) {
  const at = svg.indexOf('fill="#fff"/>');
  if (at < 0) return '';
  const end = at + 'fill="#fff"/>'.length;
  return (svg.slice(0, end) + '\n' + img + svg.slice(end)).replace(/<use [^>]*\/>/g, '');
}

/**
 * The solution without what serves the colouring: the frame, the outlines and the zone numbers (the group of
 * lines, whatever their tone), and the numbers and notes of the legend (its bold texts). The picture, the swatches and the
 * marker names stay.
 * @param {string} svg - the solution page (from paSolSvg)
 * @returns {string} the bare picture, "" when there is no solution
 */
function paSolBare(svg) {
  if (!svg) return '';
  return svg.replace(/<g (?:class="mys-ink" )?fill="none" stroke="#[0-9a-fA-F]{3,6}"[^>]*>[\s\S]*?<\/g><\/g>/, '')
    .replace(/<text [^>]*font-weight="bold"[^>]*>[^<]*<\/text>/g, '');
}

/**
 * A new small sum: two numbers from 2 to 9.
 * @param {function(): number} [rnd] - random numbers in [0, 1)
 * @returns {{a: number, b: number}}
 */
const paSolQuiz = (rnd = Math.random) => ({ a: 2 + Math.floor(rnd() * 8), b: 2 + Math.floor(rnd() * 8) });

/**
 * Whether the answer typed is the sum (spaces allowed).
 * @param {{a: number, b: number}} q - the sum
 * @param {string} text - what was typed
 * @returns {boolean}
 */
const paSolRight = (q, text) => /^\s*\d+\s*$/.test(String(text || '')) && +text === q.a + q.b;

/**
 * Opens the gate of the solution: nothing is shown before the two checks.
 * @param {string} svg - the solution page
 * @param {string} name - its name, for the file
 * @param {string} page - the blank page, where the zone numbers are read
 * @param {string} [leg] - its legend page, when it has one
 */
function paSolOpen(svg, name, page, leg) {
  if (!svg) { toast(T('Pas de solution pour cette page')); return; }
  openLayer('pasol', { svg, name, page, leg, step: 'ask', q: paSolQuiz(), miss: 0, url: '', bare: false, nums: false });
}

/**
 * The solution of the page of the sheet « pa », made the first time it is asked for.
 * @param {Object} p - the props of the sheet (res, solSvg)
 * @returns {string} the SVG text, "" when there is none
 */
function paSolOf(p) {
  if (!p.solSvg && p.res) p.solSvg = paSolSvg(p.res.svg, p.res.sol);
  return p.solSvg || '';
}
