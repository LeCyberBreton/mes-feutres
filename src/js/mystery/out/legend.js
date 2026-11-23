/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Legend geometry: one compact cell per colour (number, swatch, marker name on one line),
 * filled down the columns of the block that mysLayout reserved beside or under the picture.
 */

/**
 * Lay the legend cells out (all values in mm).
 * @param {Object} lay page layout from mysLayout (pal: x, y, rows)
 * @param {Array<{hex: string, rgb: number[], name: string}>} pal palette, number = index + 1
 * @param {Object} o options (legW, legH, penNote, paperNote)
 * @param {number} [pen] palette index of the lead colour: o.penNote goes in a cell after the last
 *   colour, with the colour number
 * @param {number} [paper] palette index of the paper: same with o.paperNote
 * @returns {Array<Object>} rows {n, hex, rgb, label, note, nx, ny, nf, sx, sy, sw, sh, lx, ly, lf,
 *   tx, ty}
 */
function mysLegend(lay, pal, o, pen, paper) {
  const p = lay.pal, rows = Math.max(1, p.rows || pal.length), cw = o.legW, ch = o.legH;
  const cell = (i) => [p.x + Math.floor(i / rows) * cw, p.y + (i % rows) * ch];
  let free = pal.length;
  return pal.map((c, i) => {
    const [x, y] = cell(i), sx = x + 5.2, sw = 7, sh = ch - 1.5;
    const t = i === pen || i === paper ? cell(free++) : cell(i + 1);
    return {
      n: String(i + 1),
      hex: c.hex,
      rgb: c.rgb,
      label: String(c.name || '').slice(0, 14),
      nx: x, ny: y + ch / 2 + 0.9, nf: 3.2,
      sx, sy: y + 0.5, sw, sh,
      lx: sx + sw + 1, ly: y + ch / 2 + 0.75, lf: 2.1,
      note: (i === pen && o.penNote ? (i + 1) + ' = ' + String(o.penNote) : i === paper &&
        o.paperNote ? (i + 1) + ' = ' + String(o.paperNote) : '').slice(0, 26),
      tx: t[0], ty: t[1] + ch / 2 + 0.75,
    };
  });
}
