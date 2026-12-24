/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Video of a page: the path of the marker, which follows what is being coloured without jumping.
 */

/**
 * Gathers the pixels coloured at each frame, then gives the path of the tip.
 * @param {number} F - frames of the colouring
 * @param {number} w - width of the drawing (px)
 * @param {number} h - height of the drawing (px)
 * @param {Array<number>} from - where the tip starts, x and y from 0 to 1
 * @returns {{add: function(number, number, number), path: function(): Array<Array<number>>}}
 */
function filmTrack(F, w, h, from) {
  const n = new Uint32Array(F), sx = new Float64Array(F), sy = new Float64Array(F);
  return {
    add(f, x, y) { n[f]++; sx[f] += x; sy[f] += y; },
    path() {
      let [x, y] = from;
      return Array.from(n, (c, f) => {
        if (c) { x += (sx[f] / c / w - x) * 0.35; y += (sy[f] / c / h - y) * 0.35; }
        return [x, y];
      });
    }
  };
}
