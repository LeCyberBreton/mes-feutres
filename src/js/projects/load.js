/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Reading a photo file: canvas, colour detection and thumbnail.
 */

/** The longest sides tried for the thumbnail kept with a project (the largest that fits first), and the most characters its data URL may have. */
const PJ_THUMB = { sides: [480, 360, 240, 150], max: 36000 };

/**
 * The thumbnail kept with a project: a JPEG as large as the budget allows, so that it can be enlarged later.
 * @param {HTMLCanvasElement} cv - the picture
 * @returns {string} a data URL
 */
function pjThumb(cv) {
  let url = '';
  for (const side of PJ_THUMB.sides) {
    const k = Math.min(1, side / Math.max(cv.width, cv.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(cv.width * k)); c.height = Math.max(1, Math.round(cv.height * k));
    const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(cv, 0, 0, c.width, c.height);
    url = c.toDataURL('image/jpeg', 0.6);
    if (url.length <= PJ_THUMB.max) break;
  }
  return url;
}

/**
 * Draws a photo file on a canvas (1000 pixels on the longest side at most), once the browser has decoded it.
 * @param {File} file - the image
 * @returns {Promise<?HTMLCanvasElement>} null when the file is not a picture that can be read
 */
function pjCanvas(file) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      setTimeout(() => {                                   /* let the "analysing" screen paint first */
        try {
          const k = Math.min(1, 1000 / Math.max(img.naturalWidth, img.naturalHeight));
          const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
          const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          const ctx = cv.getContext('2d', { willReadFrequently: true });
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, w, h);
          resolve(cv);
        } catch (e) { resolve(null); }
      }, 40);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}

/**
 * Reads a photo file: canvas, colour detection (as a photograph, or exactly when the picture is a screenshot
 * or a PDF page) and a JPEG thumbnail.
 * @param {File} file - the image
 * @returns {Promise<?{cv: HTMLCanvasElement, det: Detection, exact: boolean, thumb: string}>}
 */
function pjLoad(file) {
  return pjCanvas(file).then(cv => {
    if (!cv) return null;
    try {
      const first = pjFirstRead(cv);
      cv.className = 'ph-cv'; cv.dataset.act = 'pjtap';
      return { cv, det: first.det, exact: first.exact, thumb: pjThumb(cv) };
    } catch (e) { return null; }
  });
}
