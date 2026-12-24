/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Shape of what the photo reader returns.
 */

/**
 * A colour swatch found on a photo. x, y, r are relative to the width and height of the image.
 * @typedef {Object} Swatch
 * @property {number} x - centre, 0–1
 * @property {number} y - centre, 0–1
 * @property {number} r - radius, relative to the width
 * @property {string} hex - colour corrected with the paper as white reference, "RRGGBB" (equal to raw when the picture is read exactly)
 * @property {string} raw - colour as photographed, "RRGGBB"
 */

/**
 * @typedef {Object} Detection
 * @property {number} W - working width in pixels
 * @property {number} H - working height in pixels
 * @property {number} rad - typical swatch radius in working pixels
 * @property {string} paper - colour of the paper (of the background for a digital picture), "RRGGBB" ("" when not found)
 * @property {boolean} exact - true when the picture was read as a digital source: colours are exact, nothing was corrected
 * @property {Swatch[]} swatches - in reading order
 * @property {function(number, number, number=): ?{hex: string, raw: string}} sample - reads the colour at a point (x, y relative, optional radius)
 */

/**
 * Working state of the photo reader, one per photo (see detect/). Planes are Float32Array of W × H values.
 * @typedef {Object} Scan
 * @property {number} W - working width in pixels
 * @property {number} H - working height in pixels
 * @property {number} N - W × H
 * @property {number} k - block size used to shrink the photo
 * @property {number} s - working scale (W / 900)
 * @property {boolean} tiny - the photo is too small to read
 * @property {Float32Array} R - red plane, linear light
 * @property {Float32Array} G - green plane
 * @property {Float32Array} B - blue plane
 * @property {Float32Array} [nR] - red plane with the lighting removed (paper = 1)
 * @property {Float32Array} [nG] - green plane with the lighting removed
 * @property {Float32Array} [nB] - blue plane with the lighting removed
 * @property {number} [re] - half-size of the erosion element
 */

/**
 * Coarse grid and running sums used to estimate the paper colour around each cell (see detect/image/).
 * @typedef {Object} Grid
 * @property {number} cs - cell size in pixels
 * @property {number} gw - cells per row
 * @property {number} gh - cells per column
 */

/**
 * A connected shape found in the ink mask.
 * @typedef {Object} Component
 * @property {number} id - label (1, 2, …)
 * @property {number} area - pixels
 * @property {number} cx - centre x
 * @property {number} cy - centre y
 * @property {number} bw - width of the bounding box
 * @property {number} bh - height of the bounding box
 */

/**
 * A swatch in working pixels, before it is made relative to the image size.
 * @typedef {Object} ScanSwatch
 * @property {number} cx - centre x
 * @property {number} cy - centre y
 * @property {number} rr - radius
 * @property {string} hex - colour with the lighting removed
 * @property {string} raw - colour as photographed
 */
