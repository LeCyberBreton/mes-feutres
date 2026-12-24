/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Global black level of a photo, so flat bright glass is never mistaken for a lead.
 */

/**
 * Luminance below which 2 % of the pixels fall: the black of the photo.
 * @param {Float32Array} y luminance per pixel (0..255)
 * @returns {number} black level
 */
function mysFloor(y) {
  const hist = new Uint32Array(256);
  for (let i = 0; i < y.length; i++) hist[Math.min(255, Math.max(0, Math.round(y[i])))]++;
  let acc = 0, v = 0;
  while (v < 255 && acc + hist[v] < y.length * 0.02) acc += hist[v++];
  return v;
}
