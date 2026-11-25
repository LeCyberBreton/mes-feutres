/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Zone sizes: how big the areas of each palette colour are on a photo of the whole coloring page.
 */

/**
 * Gives every pixel of a small copy of the picture to the palette colour it looks like (within
 * `tol` in CIELAB), or to none.
 * @param {{data: Uint8ClampedArray, width: number, height: number}} img - RGBA pixels
 * @param {string[]} hexes - the palette colours, "RRGGBB"
 * @param {{max: number, tol: number}} o - size of the copy (longest side) and tolerance
 * @returns {{lab: Int16Array, w: number, h: number}} colour index of each pixel (-1: none)
 */
function detSizeLabels(img, hexes, o) {
  const k = Math.min(1, o.max / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * k)), h = Math.max(1, Math.round(img.height * k));
  const pal = hexes.map(hex2lab), lab = new Int16Array(w * h).fill(-1), lin = new Float32Array(256);
  for (let v = 0; v < 256; v++) { const c = v / 255; lin[v] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  for (let y = 0; y < h; y++) {
    const sy = Math.min(img.height - 1, Math.floor(y / k));
    for (let x = 0; x < w; x++) {
      const p = (sy * img.width + Math.min(img.width - 1, Math.floor(x / k))) * 4;
      const q = lin2lab(lin[img.data[p]], lin[img.data[p + 1]], lin[img.data[p + 2]]);
      let best = -1, bd = o.tol * o.tol;
      for (let c = 0; c < pal.length; c++) {
        const d = (q[0] - pal[c][0]) ** 2 + (q[1] - pal[c][1]) ** 2 + (q[2] - pal[c][2]) ** 2;
        if (d < bd) { bd = d; best = c; }
      }
      lab[y * w + x] = best;
    }
  }
  return { lab, w, h };
}

/**
 * The sizes of the areas of each palette colour on a photo of the whole coloring page (taken as an
 * A4 page that the photo frames): for each colour, the size in mm² of the area that holds the middle
 * of its coloured surface (areas under a few pixels, dust and print noise, are left out).
 * @param {{data: Uint8ClampedArray, width: number, height: number}} img - RGBA pixels of the photo
 * @param {string[]} hexes - the palette colours, "RRGGBB"
 * @param {Object} [opt] - max: longest side of the working copy (320); tol: tolerance in CIELAB
 *   (14); minPx: smallest area kept, in pixels (6); pageMm2: size of the page (A4)
 * @returns {Array<?number>} for each colour its typical area in mm², or null when it is not found
 */
function detZoneSizes(img, hexes, opt) {
  const o = Object.assign({ max: 320, tol: 14, minPx: 6, pageMm2: 210 * 297 }, opt);
  const { lab, w, h } = detSizeLabels(img, hexes, o);
  const seen = new Uint8Array(w * h), stack = new Int32Array(w * h), sizes = hexes.map(() => []);
  for (let i0 = 0; i0 < w * h; i0++) {
    const c = lab[i0]; if (c < 0 || seen[i0]) continue;
    let sp = 0, n = 0; stack[sp++] = i0; seen[i0] = 1;
    while (sp) {
      const i = stack[--sp], x = i % w; n++;
      if (x > 0 && lab[i - 1] === c && !seen[i - 1]) { seen[i - 1] = 1; stack[sp++] = i - 1; }
      if (x < w - 1 && lab[i + 1] === c && !seen[i + 1]) { seen[i + 1] = 1; stack[sp++] = i + 1; }
      if (i >= w && lab[i - w] === c && !seen[i - w]) { seen[i - w] = 1; stack[sp++] = i - w; }
      if (i < w * (h - 1) && lab[i + w] === c && !seen[i + w]) { seen[i + w] = 1; stack[sp++] = i + w; }
    }
    if (n >= o.minPx) sizes[c].push(n);
  }
  return sizes.map(a => {
    if (!a.length) return null;
    a.sort((x, y) => x - y);
    const half = a.reduce((s, v) => s + v, 0) / 2; let acc = 0;
    for (const v of a) { acc += v; if (acc >= half) return Math.round(v * o.pageMm2 / (w * h)); }
    return null;
  });
}
