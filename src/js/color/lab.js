/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file CIELAB conversion and the CIEDE2000 colour difference (how far apart two colours look).
 */

/**
 * Linear sRGB (0–1) to CIELAB, D65 white point.
 * @param {number} R - linear red
 * @param {number} G - linear green
 * @param {number} B - linear blue
 * @returns {number[]} [L, a, b]
 */
function lin2lab(R, G, B) {                       /* linear sRGB (0..1) -> [L, a, b], D65 */
  const X = (0.4124564 * R + 0.3575761 * G + 0.1804375 * B) / 0.95047;
  const Y = 0.2126729 * R + 0.7151522 * G + 0.0721750 * B;
  const Z = (0.0193339 * R + 0.1191920 * G + 0.9503041 * B) / 1.08883;
  const fx = X > 0.008856 ? Math.cbrt(X) : 7.787 * X + 16 / 116, fy = Y > 0.008856 ? Math.cbrt(Y) : 7.787 * Y + 16 / 116, fz = Z > 0.008856 ? Math.cbrt(Z) : 7.787 * Z + 16 / 116;
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

/** Cache of hex2lab() results. */
const HLAB = new Map();

/**
 * Hex colour to CIELAB (cached).
 * @param {string} hex - colour as "RRGGBB" (no #)
 * @returns {number[]} [L, a, b]
 */
function hex2lab(hex) {                           /* "D4857A" -> [L, a, b] (cached) */
  let v = HLAB.get(hex);
  if (!v) { v = lin2lab(SRGB_LIN[parseInt(hex.slice(0, 2), 16)], SRGB_LIN[parseInt(hex.slice(2, 4), 16)], SRGB_LIN[parseInt(hex.slice(4, 6), 16)]); HLAB.set(hex, v); }
  return v;
}

/**
 * CIEDE2000 colour difference between two Lab colours: about 1 = barely visible, 2–3 = clearly
 * close, 10+ = clearly different.
 * @param {number[]} p - first colour [L, a, b]
 * @param {number[]} q - second colour [L, a, b]
 * @returns {number}
 */
function dE00(p, q) {
  const rad = Math.PI / 180, L1 = p[0], a1 = p[1], b1 = p[2], L2 = q[0], a2 = q[1], b2 = q[2];
  const C1 = Math.sqrt(a1 * a1 + b1 * b1), C2 = Math.sqrt(a2 * a2 + b2 * b2), Cb = (C1 + C2) / 2, Cb7 = Math.pow(Cb, 7);
  const G = 0.5 * (1 - Math.sqrt(Cb7 / (Cb7 + 6103515625)));
  const a1p = (1 + G) * a1, a2p = (1 + G) * a2;
  const C1p = Math.sqrt(a1p * a1p + b1 * b1), C2p = Math.sqrt(a2p * a2p + b2 * b2);
  let h1p = Math.atan2(b1, a1p) / rad; if (h1p < 0) h1p += 360;
  let h2p = Math.atan2(b2, a2p) / rad; if (h2p < 0) h2p += 360;
  const dLp = L2 - L1, dCp = C2p - C1p, cc = C1p * C2p;
  let dhp = 0, hbp = h1p + h2p;
  if (cc !== 0) {
    dhp = h2p - h1p; if (dhp > 180) dhp -= 360; else if (dhp < -180) dhp += 360;
    if (Math.abs(h1p - h2p) > 180) hbp += hbp < 360 ? 360 : -360;
    hbp /= 2;
  }
  const dHp = 2 * Math.sqrt(cc) * Math.sin(dhp * rad / 2), Lb = (L1 + L2) / 2 - 50, Cbp = (C1p + C2p) / 2, Cbp7 = Math.pow(Cbp, 7);
  const T = 1 - 0.17 * Math.cos((hbp - 30) * rad) + 0.24 * Math.cos(2 * hbp * rad) + 0.32 * Math.cos((3 * hbp + 6) * rad) - 0.2 * Math.cos((4 * hbp - 63) * rad);
  const dth = 30 * Math.exp(-Math.pow((hbp - 275) / 25, 2)), Rc = 2 * Math.sqrt(Cbp7 / (Cbp7 + 6103515625));
  const Sl = 1 + 0.015 * Lb * Lb / Math.sqrt(20 + Lb * Lb), Sc = 1 + 0.045 * Cbp, Sh = 1 + 0.015 * Cbp * T;
  const Rt = -Math.sin(2 * dth * rad) * Rc, x = dLp / Sl, y = dCp / Sc, z = dHp / Sh;
  return Math.sqrt(x * x + y * y + z * z + Rt * y * z);
}
