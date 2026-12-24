/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Video of a page: its format, when each part happens, and where the page lies in the picture.
 */

/** The video: width, height, pictures per second and length in seconds. */
const FILM = { w: 1080, h: 1920, fps: 30, sec: 12 };

/** The moments (s): scan of the photo from a to b, colouring from c to d, name of the app at e, photo in the corner at f. */
const FILM_AT = { a: 1.1, b: 2.6, c: 3.2, d: 9.4, e: 9.5, f: 10.9 };

/**
 * How far a part has gone, with a soft start and end.
 * @param {number} t - the time (s)
 * @param {number} a - when it starts
 * @param {number} b - when it ends
 * @returns {number} 0 before, 1 after
 */
function filmPart(t, a, b) {
  const v = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return v * v * (3 - 2 * v);
}

/**
 * Where the page lies: as large as it can be, whatever its shape, between the sentence above it and the
 * row of markers under it.
 * @param {{mmw: number, mmh: number}} sol - the size of the drawing
 * @returns {{x: number, y: number, w: number, h: number}} pixels of the video
 */
function filmBox(sol) {
  const k = Math.min(900 / sol.mmw, 1290 / sol.mmh), w = Math.round(sol.mmw * k), h = Math.round(sol.mmh * k);
  return { x: (FILM.w - w) / 2 | 0, y: 325 + (1290 - h) / 2 | 0, w, h };
}
