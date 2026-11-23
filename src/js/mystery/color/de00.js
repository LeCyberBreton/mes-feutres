/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file CIEDE2000 colour difference (Sharma, Wu, Dalal 2005), kL = kC = kH = 1.
 */

/**
 * CIEDE2000 distance between two Lab colours.
 * @param {number} L1 lightness of colour 1
 * @param {number} a1 a* of colour 1
 * @param {number} b1 b* of colour 1
 * @param {number} L2 lightness of colour 2
 * @param {number} a2 a* of colour 2
 * @param {number} b2 b* of colour 2
 * @returns {number} delta E 2000
 */
function mysDe00(L1, a1, b1, L2, a2, b2) {
  const rad = Math.PI / 180, p7 = 6103515625;
  const cb = (Math.sqrt(a1 * a1 + b1 * b1) + Math.sqrt(a2 * a2 + b2 * b2)) / 2;
  const c2 = cb * cb, cb7 = c2 * c2 * c2 * cb;
  const g = 0.5 * (1 - Math.sqrt(cb7 / (cb7 + p7)));
  const ap1 = (1 + g) * a1, ap2 = (1 + g) * a2;
  const cp1 = Math.sqrt(ap1 * ap1 + b1 * b1), cp2 = Math.sqrt(ap2 * ap2 + b2 * b2);
  let h1 = Math.atan2(b1, ap1) / rad, h2 = Math.atan2(b2, ap2) / rad;
  if (h1 < 0) h1 += 360;
  if (h2 < 0) h2 += 360;
  const cc = cp1 * cp2;
  let dh = 0, hb = h1 + h2;
  if (cc !== 0) {
    dh = h2 - h1;
    if (dh > 180) dh -= 360;
    else if (dh < -180) dh += 360;
    if (Math.abs(h1 - h2) > 180) hb += h1 + h2 < 360 ? 360 : -360;
    hb /= 2;
  }
  const dH = 2 * Math.sqrt(cc) * Math.sin((dh * rad) / 2);
  const lb = (L1 + L2) / 2, cbp = (cp1 + cp2) / 2;
  const t = 1 - 0.17 * Math.cos((hb - 30) * rad) + 0.24 * Math.cos(2 * hb * rad) +
    0.32 * Math.cos((3 * hb + 6) * rad) - 0.2 * Math.cos((4 * hb - 63) * rad);
  const dth = 30 * Math.exp(-(((hb - 275) / 25) ** 2));
  const c3 = cbp * cbp, cbp7 = c3 * c3 * c3 * cbp;
  const rc = 2 * Math.sqrt(cbp7 / (cbp7 + p7));
  const sl = 1 + (0.015 * (lb - 50) ** 2) / Math.sqrt(20 + (lb - 50) ** 2);
  const x = (L2 - L1) / sl, y = (cp2 - cp1) / (1 + 0.045 * cbp);
  const z = dH / (1 + 0.015 * cbp * t);
  return Math.sqrt(x * x + y * y + z * z - Math.sin(2 * dth * rad) * rc * y * z);
}
