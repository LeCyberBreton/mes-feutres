/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The zone numbers over the coloured solution: read again from the blank page, so that the pages
 * already kept have them too, each one in black or white, whichever reads better on its colour.
 */

/**
 * The colour of each number of a page, read in its legend.
 * @param {string} svg - the SVG texts that may hold the legend (page, legend page)
 * @returns {Object<string, string>} number → "rrggbb"
 */
function paSolHexes(svg) {
  const out = {};
  for (const m of svg.matchAll(/fill="#([0-9a-f]{6})"\/><text [^>]*>(\d+)</gi)) out[m[2]] = m[1];
  return out;
}

/**
 * The numbers drawn on a page: its digits, put together when they follow each other on one line.
 * @param {string} svg - the blank page (from mysSvg); the numbers of the white zones are left out when hidden
 * @returns {Array<{n: string, use: string}>} each number and its <use> elements
 */
function paSolDigits(svg) {
  const one = /<path id="d1" d="[^"]* ([\d.]+)"/.exec(svg), adv = one ? one[1] / 9.8 * 7 : 0, out = [];   /* the « 1 » ends 9.8 units down, a digit takes 7 */
  const s = svg.replace(/<g class="mys-wn" display="none".*?<\/g>/, '');
  let last = null;
  for (const m of s.matchAll(/<use xlink:href="#d(\d)" (?:x="([-\d.]+)" y="([-\d.]+)"|transform="matrix\(([\d.]+) 0 0 [\d.]+ ([-\d.]+) ([-\d.]+)\)")\/>/g)) {
    const k = +(m[4] || 1), x = +(m[2] || m[5]), y = +(m[3] || m[6]);
    if (last && last.k === k && last.y === y && Math.abs(x - last.x - k * adv) < 0.05) { last.n += m[1]; last.use += m[0]; last.x = x; }
    else out.push(last = { n: m[1], use: m[0], k, x, y });
  }
  return out;
}

/**
 * The solution with the number of each zone, black or white according to the colour under it: above a
 * luminance of 0.179 black reads better, below it white does, and the contrast is never under 4.5.
 * @param {string} sol - the solution page (from paSolSvg)
 * @param {string} svg - the blank page it comes from
 * @param {string} [leg] - its legend page, when the legend is not on the page
 * @returns {string} the SVG text, the solution unchanged when the page has no numbers
 */
function paSolNums(sol, svg, leg) {
  const hex = paSolHexes(svg + (leg || '')), ink = {};
  paSolDigits(svg).forEach(d => { const c = lum(hex[d.n] || 'ffffff') > 0.179 ? '#000' : '#fff'; ink[c] = (ink[c] || '') + d.use; });
  const w = (/<g stroke-width="([\d.]+)"><use/.exec(svg) || [0, 0.22])[1];
  const g = Object.keys(ink).map(c => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ink[c]}</g>`).join('');
  return sol.replace(/<\/svg>\s*$/, () => g + '\n</svg>');
}
