/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file A drawn portrait for the tests (nobody real): a head, hair, eyes, eyebrows, nose and mouth
 * before a wall of nearly the colour of the skin.
 */
'use strict';

/**
 * Draw the portrait.
 * @param {number} w width
 * @param {number} h height
 * @param {number[]} [skin] skin colour
 * @param {boolean} [empty] only the wall and the shirt, nobody
 * @param {boolean} [smile] an open mouth that shows the teeth, and a reflection in each eye
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} grid
 */
function portrait(w, h, skin = [224, 172, 140], empty = false, smile = false) {
  const rgb = new Uint8ClampedArray(w * h * 3), cx = w / 2, cy = h * 0.42, R = w * 0.2, dark = [52, 34, 26];
  const k = (c, f) => c.map((v) => v * f);
  const list = [
    [0, 2.6, 2.1, 1.5, [40, 80, 150]], [0, -0.35, 1.2, 1.25, dark], [0, 1.2, 0.45, 0.6, k(skin, 0.8)], [0, 0, 1, 1.32, skin],
    [0, -1.15, 0.9, 0.45, dark], [-0.42, 0.35, 0.3, 0.2, k(skin, 1.07)], [0.42, 0.35, 0.3, 0.2, k(skin, 1.07)],
    [-0.4, -0.36, 0.26, 0.05, dark], [0.4, -0.36, 0.26, 0.05, dark], [-0.4, -0.12, 0.2, 0.1, [245, 242, 238]], [0.4, -0.12, 0.2, 0.1, [245, 242, 238]],
    [-0.4, -0.12, 0.09, 0.1, [70, 110, 90]], [0.4, -0.12, 0.09, 0.1, [70, 110, 90]], [-0.4, -0.12, 0.04, 0.045, [10, 10, 10]], [0.4, -0.12, 0.04, 0.045, [10, 10, 10]],
    [0, 0.3, 0.13, 0.07, k(skin, 0.72)], [0, 0.18, 0.07, 0.3, k(skin, 0.93)], [0, 0.7, 0.36, 0.11, [178, 72, 74]], [0, 0.69, 0.34, 0.018, k(dark, 1.3)],
  ];
  if (smile) list.push([-0.42, -0.15, 0.016, 0.016, [250, 250, 250]], [0.38, -0.15, 0.016, 0.016, [250, 250, 250]]);
  if (smile) list.splice(-4, 2, [0, 0.7, 0.42, 0.2, [178, 72, 74]], [0, 0.69, 0.34, 0.11, [238, 230, 212]]);
  for (let i = 0; i < w * h; i++) {
    const x = ((i % w) - cx) / R, y = (Math.floor(i / w) - cy) / R, l = 1 - 0.1 * Math.max(-1, Math.min(1, x));
    let c = k(skin, 1.04);
    for (const [a, b, rx, ry, q] of empty ? list.slice(0, 1) : list) {
      if (((x - a) / rx) ** 2 + ((y - b) / ry) ** 2 <= 1) c = k(q, l);
    }
    for (let j = 0; j < 3; j++) rgb[3 * i + j] = c[j];
  }
  return { w, h, rgb };
}

module.exports = { portrait };
