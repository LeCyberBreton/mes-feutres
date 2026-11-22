/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Reading a photo file: canvas, colour detection and thumbnail.
 */

/**
 * Reads a photo file: canvas, colour detection (as a photograph, or exactly when the picture is a screenshot
 * or a PDF page) and a small JPEG thumbnail.
 * @param {File} file - the image
 * @returns {Promise<?{cv: HTMLCanvasElement, det: Detection, exact: boolean, thumb: string}>}
 */
function pjLoad(file) {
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
          const first = pjFirstRead(cv);
          const tk = 150 / Math.max(w, h), tc = document.createElement('canvas');
          tc.width = Math.max(1, Math.round(w * tk)); tc.height = Math.max(1, Math.round(h * tk));
          tc.getContext('2d').drawImage(cv, 0, 0, tc.width, tc.height);
          cv.className = 'ph-cv'; cv.dataset.act = 'pjtap';
          resolve({ cv, det: first.det, exact: first.exact, thumb: tc.toDataURL('image/jpeg', 0.55) });
        } catch (e) { resolve(null); }
      }, 40);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}
