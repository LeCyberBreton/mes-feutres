/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file SVG writer: A4 page in millimetres, black 0.25 mm lines, <use> digits, side palette.
 */

/**
 * Markup of the zone numbers: one <use> per digit.
 * @param {Object} d page model from mysDraw
 * @param {boolean} white true for the numbers of the white zones, false for the others
 * @returns {string} SVG fragment
 */
function mysSvgNums(d, white) {
  const f = (v) => mysFmt(Math.round(v * 100));
  return d.nums.filter((n) => !!n.white === white).map((n) => n.s.split('').map((ch, i) => {
    const k = n.k || 1, x = f(n.x + i * k * d.glyphs.adv), y = f(n.y);
    const at = k === 1 ? '" x="' + x + '" y="' + y : '" transform="matrix(' +
      f(k) + ' 0 0 ' + f(k) + ' ' + x + ' ' + y + ')';
    return '<use xlink:href="#d' + ch + at + '"/>';
  }).join('')).join('');
}

/**
 * The numbers of the white zones in their own group, which can be hidden (mysWhiteSvg).
 * @param {Object} d page model from mysDraw
 * @returns {string} SVG fragment, "" when there is none
 */
function mysSvgWhite(d) {
  const u = mysSvgNums(d, true);
  return u && '<g class="mys-wn" stroke-width="' + d.o.numStroke + '">' + u + '</g>';
}

/**
 * Markup of the palette column: swatch, number and marker name per row.
 * @param {Object} d page model from mysDraw
 * @returns {string} SVG fragment
 */
function mysSvgLegend(d) {
  const f = (v) => mysFmt(Math.round(v * 100));
  const txt = (x, y, size, bold, s) => '<text x="' + f(x) + '" y="' + f(y) + '" font-size="' +
    size + '"' + (bold ? ' font-weight="bold"' : '') + ' fill="#000" stroke="none">' +
    mysEsc(s) + '</text>';
  return d.rows.map((r) =>
    '<rect x="' + f(r.sx) + '" y="' + f(r.sy) + '" width="' + f(r.sw) + '" height="' + f(r.sh) +
    '" fill="' + r.hex + '"/>' + txt(r.nx, r.ny, r.nf, true, r.n) +
    txt(r.lx, r.ly, r.lf, false, r.label) + (r.note ? txt(r.tx, r.ty, r.lf, true, r.note) : '')
  ).join('');
}

/**
 * Write the whole page as an SVG document.
 * @param {Object} d page model from mysDraw
 * @returns {string} SVG text
 */
function mysSvg(d) {
  const W = d.page.w, H = d.page.h, b = d.box, sw = d.o.stroke;
  const f = (v) => mysFmt(Math.round(v * 100));
  const paths = d.curves.map((c) => mysPathD(c.c, c.closed)).join('');
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' +
      W + 'mm" height="' + H + 'mm" viewBox="0 0 ' + W + ' ' + H + '">',
    '<defs>' + d.glyphs.defs + '</defs>',
    '<rect width="' + W + '" height="' + H + '" fill="#fff"/>',
    mysToneG() + '#000" stroke-linecap="round" stroke-linejoin="round">',
    '<rect x="' + f(b.x) + '" y="' + f(b.y) + '" width="' + f(b.w) + '" height="' + f(b.h) +
      '" stroke-width="' + sw + '" stroke-linejoin="miter"/>',
    '<path stroke-width="' + sw + '" d="' + paths + '"/>',
    '<g stroke-width="' + d.o.numStroke + '">' + mysSvgNums(d, false) + '</g>' +
      mysSvgWhite(d) + '</g>',
    d.two ? '' : mysSvgLegG(d),
    '</svg>',
  ].join('\n');
}

/**
 * The legend group (swatches, numbers, names) of a page model.
 * @param {Object} d page model from mysDraw
 * @returns {string} SVG fragment
 */
function mysSvgLegG(d) {
  return '<g font-family="Helvetica,Arial,sans-serif" stroke="#000" stroke-width="' +
    d.o.stroke + '">' + mysSvgLegend(d) + '</g>';
}

/**
 * The legend page of a page model whose legend has its own page (d.two), as an SVG document.
 * @param {Object} d page model from mysDraw
 * @returns {string} SVG text, "" when the legend is on the page of the picture
 */
function mysSvgLeg(d) {
  const W = d.page.w, H = d.page.h;
  return d.two ? '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + 'mm" height="' + H +
    'mm" viewBox="0 0 ' + W + ' ' + H + '">\n<rect width="' + W + '" height="' + H +
    '" fill="#fff"/>\n' + mysSvgLegG(d) + '\n</svg>' : '';
}
