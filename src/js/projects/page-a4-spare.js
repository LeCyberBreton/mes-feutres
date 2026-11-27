/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the Worker kept between two calculations (its code compiled, the lines
 * and the smoothing of the last photo kept), and the names of the photos that say when those still hold.
 */

/** A Worker kept after a calculation, its code already compiled, for the next one (null when none). */
const PA_SPARE = { w: null };

/**
 * Keeps a Worker that has finished for the next calculation (or ends it when one is already kept).
 * @param {Worker} w - the Worker
 */
function paSpare(w) {
  w.onmessage = w.onerror = null;
  if (PA_SPARE.w) w.terminate(); else PA_SPARE.w = w;
}

/** A name for each photo given to the calculation (a new one whenever the photo or its straightening changes). */
const PA_PHOTOS = { ids: new WeakMap(), n: 0 };

/**
 * The name of a photo, for mysEarlyKey.
 * @param {Object} img - the photo (image or canvas)
 * @returns {number} its name
 */
function paPhotoId(img) {
  if (!PA_PHOTOS.ids.has(img)) PA_PHOTOS.ids.set(img, ++PA_PHOTOS.n);
  return PA_PHOTOS.ids.get(img);
}
