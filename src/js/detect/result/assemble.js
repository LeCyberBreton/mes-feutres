/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The answer of the photo reader: the swatches (steps 4 to 8) put together with the paper colour and the manual reader.
 */

/**
 * The answer when nothing can be read from the picture.
 * @param {Scan} d - the scan (W and H)
 * @param {boolean} exact - true when the exact (digital) reader was asked for
 * @returns {Detection} no swatches, no paper colour
 */
function detEmpty(d, exact) { return { swatches: [], paper: '', W: d.W, H: d.H, sample: () => null, rad: 0, exact }; }

/**
 * From the ink mask to the answer: holes filled, erosion, shapes, swatches, colours and reading order.
 * @param {Scan} d - the scan, with the planes to read (nR, nG, nB) and the erosion half-size re
 * @param {Uint8Array} ink - the ink mask
 * @param {string} paper - colour of the paper (or of the background), "RRGGBB"
 * @param {boolean} exact - true when the colours were read as they are, without any correction
 * @returns {Detection}
 */
function detAssemble(d, ink, paper, exact) {
  const { lab, comps } = detComponents(detErode(detFillHoles(ink, d), d), d);
  const sw = detReadingOrder(detSwatchColours(d, detKeepSwatches(comps, d), lab)), rad = detRadius(sw, d.W);
  return {
    W: d.W, H: d.H, rad, sample: detSampler(d, rad), paper, exact,
    swatches: sw.map(a => ({ x: (a.cx + 0.5) / d.W, y: (a.cy + 0.5) / d.H, r: a.rr / d.W, hex: a.hex, raw: a.raw }))
  };
}
