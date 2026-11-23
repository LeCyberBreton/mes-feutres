/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Palette column geometry: number, colour swatch and marker name, one row per colour.
 */

/**
 * Lay the palette rows out in the column beside the picture (all values in mm).
 * @param {Object} lay page layout from mysLayout
 * @param {Array<{hex: string, rgb: number[], name: string}>} pal palette, number = index + 1
 * @param {Object} o options (unused for now, kept for sizing options)
 * @returns {Array<Object>} rows {n, hex, rgb, label, nx, ny, sx, sy, sw, sh, lx, ly}
 */
function mysLegend(lay, pal, o) {
  const p = lay.pal, k = Math.max(1, pal.length), rh = Math.min(14, p.h / k);
  const sh = Math.max(4, rh - 5), sx = p.x + 7.5, sw = p.w - 7.5;
  return pal.map((c, i) => {
    const y = p.y + i * rh;
    return {
      n: String(i + 1),
      hex: c.hex,
      rgb: c.rgb,
      label: String(c.name || '').slice(0, 18),
      nx: p.x, ny: y + sh / 2 + 1.45,
      sx, sy: y, sw, sh,
      lx: sx, ly: y + sh + 2.7,
    };
  });
}
