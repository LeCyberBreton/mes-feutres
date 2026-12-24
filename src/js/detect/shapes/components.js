/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Step 5 of the photo reader: connected components of the eroded ink mask.
 */

/**
 * Labels the connected shapes (4-neighbourhood, iterative flood fill) and measures each one.
 * @param {Uint8Array} er - the eroded ink mask
 * @param {Scan} d - the scan (W, H, N)
 * @returns {{lab: Int32Array, comps: Component[]}} label of every pixel (0 = none) and the shapes found
 */
function detComponents(er, d) {
  const { W, H, N } = d, lab = new Int32Array(N), stack = new Int32Array(N), comps = [];
  for (let i0 = 0; i0 < N; i0++) {
    if (!er[i0] || lab[i0]) continue;
    const id = comps.length + 1; let sp = 0; stack[sp++] = i0; lab[i0] = id;
    let area = 0, x0 = W, x1 = 0, y0 = H, y1 = 0, sx = 0, sy = 0;
    while (sp) {
      const i = stack[--sp], y = (i / W) | 0, x = i - y * W;
      area++; sx += x; sy += y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (x > 0 && er[i - 1] && !lab[i - 1]) { lab[i - 1] = id; stack[sp++] = i - 1; }
      if (x < W - 1 && er[i + 1] && !lab[i + 1]) { lab[i + 1] = id; stack[sp++] = i + 1; }
      if (y > 0 && er[i - W] && !lab[i - W]) { lab[i - W] = id; stack[sp++] = i - W; }
      if (y < H - 1 && er[i + W] && !lab[i + W]) { lab[i + W] = id; stack[sp++] = i + W; }
    }
    comps.push({ id, area, x0, x1, y0, y1, cx: sx / area, cy: sy / area, bw: x1 - x0 + 1, bh: y1 - y0 + 1 });
  }
  return { lab, comps };
}
