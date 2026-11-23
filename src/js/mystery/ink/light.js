/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Light lines: thin, bright and nearly grey strokes of the photo (a white or silver binding,
 * frets, a white seam) are too narrow for a number, so the merge would erase them. They are found
 * here and kept as zones left white: the paper is their colour.
 */

/**
 * Mask of the light lines: white top-hat (luminance minus its opening over lineMm) above
 * lineHat, chroma under 70, extent at least lineLenMm, and not in a fine texture (mysTexture: a
 * woven grille has light lines everywhere, they are not drawn).
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} g grid
 * @param {Object} o options (lineMm, lineHat, lineLenMm)
 * @param {number} s mm per grid pixel
 * @returns {Uint8Array} 1 on a light line
 */
function mysLightMask(g, o, s) {
  const w = g.w, h = g.h, y = mysLuma(g), r = Math.max(1, Math.round(o.lineMm / 2 / s));
  const open = mysSpread(mysSpread(y, w, h, r, false), w, h, r, true), m = new Uint8Array(y.length);
  for (let i = 0; i < m.length; i++) {
    const c = Math.max(g.rgb[3 * i], g.rgb[3 * i + 1], g.rgb[3 * i + 2]) -
      Math.min(g.rgb[3 * i], g.rgb[3 * i + 1], g.rgb[3 * i + 2]);
    m[i] = y[i] - open[i] > o.lineHat && c < 70 ? 1 : 0;
  }
  const tex = mysTexture(g, 1.5 / s);
  for (let i = 0; i < m.length; i++) if (tex[i] > 0.3) m[i] = 0;
  return mysKeepLong(m, w, h, o.lineLenMm / s);
}

/**
 * Keep the 8-connected groups of a mask whose extent (longer side of their box) is at least len:
 * a line is long, a speck of texture is not, however many pixels it has.
 * @param {Uint8Array} m mask
 * @param {number} w width
 * @param {number} h height
 * @param {number} len smallest extent in pixels
 * @returns {Uint8Array} new mask
 */
function mysKeepLong(m, w, h, len) {
  const n = m.length, out = new Uint8Array(n), seen = new Uint8Array(n), q = new Int32Array(n);
  for (let s0 = 0; s0 < m.length; s0++) {
    if (!m[s0] || seen[s0]) continue;
    let head = 0, tail = 0, x0 = w, x1 = 0, y0 = h, y1 = 0;
    q[tail++] = s0;
    seen[s0] = 1;
    while (head < tail) {
      const i = q[head++], x = i % w, y = (i - x) / w;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy, j = yy * w + xx;
          if (xx < 0 || yy < 0 || xx >= w || yy >= h || !m[j] || seen[j]) continue;
          seen[j] = 1;
          q[tail++] = j;
        }
      }
    }
    if (Math.max(x1 - x0, y1 - y0) + 1 >= len) for (let k = 0; k < tail; k++) out[q[k]] = 1;
  }
  return out;
}

/**
 * The paper as a palette entry: white, no marker; its legend row says to leave it white.
 * @param {Object} st state (pal); adds the entry once and sets st.paper to its index
 * @returns {number} index of the paper in st.pal
 */
function mysPaper(st) {
  if (st.paper == null) {
    st.paper = st.pal.length;
    st.pal.push({ id: 'paper', name: st.o.paperName, hex: '#ffffff', rgb: [255, 255, 255],
      lab: mysLab(255, 255, 255), paper: true });
  }
  return st.paper;
}
