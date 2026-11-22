/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Running the photo reader on the picture kept in memory: the reading as a photograph and the exact reading.
 */

/**
 * Runs the photo reader on a canvas.
 * @param {HTMLCanvasElement} cv - the picture
 * @param {boolean} exact - read it as a screenshot or a PDF page
 * @returns {Detection}
 */
function pjDetect(cv, exact) {
  const px = cv.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, cv.width, cv.height);
  return detectPalette(px, { max: 1000, exact });
}

/**
 * The first reading of a new picture: a flat picture (screenshot, PDF page) is read exactly, anything else
 * as a photograph. A flat picture in which nothing is found is read as a photograph too.
 * @param {HTMLCanvasElement} cv - the picture
 * @returns {{det: Detection, exact: boolean}} the reading and whether it is the exact one
 */
function pjFirstRead(cv) {
  const px = cv.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, cv.width, cv.height);
  const flat = detLooksDigital(detFlatness(px)), a = pjDetect(cv, flat);
  if (!flat || a.swatches.length >= 3) return { det: a, exact: flat };
  const b = pjDetect(cv, false);
  return b.swatches.length ? { det: b, exact: false } : { det: a, exact: true };
}

/**
 * The reading of the open project's picture that goes with a reading mode, made the first time it is needed.
 * @param {number} m - reading mode
 * @returns {?Detection} null when the picture is no longer in memory
 */
function pjDetFor(m) {
  if (!PJ.cv) return null;
  if (m === PJ_MODE.EXACT) return PJ.dex || (PJ.dex = pjDetect(PJ.cv, true));
  return PJ.det || (PJ.det = pjDetect(PJ.cv, false));
}
