/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The loaded photo and the zoom levels; loading an image file into a canvas.
 */

/**
 * The photo being sampled in the colour editor: canvas, context, zoom and reticle position (kept
 * while the app is open).
 */
const PH = { cv: null, ctx: null, zoom: 1, x: 0.5, y: 0.5, sx: 0, sy: 0 };

/** Zoom levels of the photo. */
const ZOOMS = [1, 2, 3, 4, 6, 8];

/**
 * Loads an image file into a canvas (largest side 2000 px).
 * @param {File} file - the image
 * @param {Function} done - called with true, or false when unreadable
 */
function phLoad(file, done) {
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    let ok = false;
    try {
      const k = Math.min(1, 2000 / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, w, h);
      cv.className = 'ph-cv'; cv.dataset.act = 'phtap';
      Object.assign(PH, { cv, ctx, zoom: 1, x: 0.5, y: 0.5, sx: 0, sy: 0 });
      ok = true;
    } catch (e) { ok = false; }
    URL.revokeObjectURL(url);
    done(ok);
  };
  img.onerror = () => { URL.revokeObjectURL(url); done(false); };
  img.src = url;
}
