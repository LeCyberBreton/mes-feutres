/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Video of a page: the lines and the numbers of the page as two pictures, and the spot to show up close.
 */

/** Width (px) of the pictures of the lines and of the numbers: sharp when the page is seen up close. */
const FILM_PX = 2100;

/**
 * Draws one layer of the page, cut to its drawing (without the margins and the legend).
 * @param {string} svg - the blank page
 * @param {Object} sol - its solution (where the drawing lies, in mm)
 * @param {boolean} nums - true for the numbers, false for the outlines
 * @returns {Promise<HTMLCanvasElement>}
 */
function filmLayer(svg, sol, nums) {
  const h = Math.round(FILM_PX * sol.mmh / sol.mmw), box = `${sol.x} ${sol.y} ${sol.mmw} ${sol.mmh}`;
  const s = svg.replace(/<svg [^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${FILM_PX}" height="${h}" viewBox="${box}">`)
    .replace(/<rect width="[^>]*fill="#fff"\/>/, '').replace(nums ? /<path stroke-width[^>]*\/>/ : /<use [^>]*\/>/g, '');
  const url = URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' })), img = new Image();
  img.src = url;
  return img.decode().then(() => filmCopy(img, FILM_PX, h)).finally(() => URL.revokeObjectURL(url));
}

/**
 * A picture copied at a given size, so that it is not decoded or reduced again for each frame.
 * @param {CanvasImageSource} src - the picture
 * @param {number} w - width
 * @param {number} h - height
 * @returns {HTMLCanvasElement}
 */
function filmCopy(src, w, h) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d');
  cv.width = w; cv.height = h; g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, w, h);
  return cv;
}

/**
 * The spot of the page with the most numbers, away from the edges: what the video shows up close.
 * @param {string} svg - the blank page (a number is placed by x and y, or by a matrix when it is reduced)
 * @param {Object} sol - its solution (where the drawing lies, in mm)
 * @returns {Array<number>} x and y, from 0 to 1 (the middle when there is no such spot)
 */
function filmFocus(svg, sol) {
  const n = 24, grid = new Uint32Array(n * n), at = /<use [^>]*?(?:x="([\d.]+)" y="([\d.]+)"|matrix\([\d.]+ 0 0 [\d.]+ ([\d.]+) ([\d.]+)\))/g;
  for (const m of svg.matchAll(at)) {
    const x = ((m[1] || m[3]) - sol.x) / sol.mmw * n | 0, y = ((m[2] || m[4]) - sol.y) / sol.mmh * n | 0;
    if (x >= 0 && y >= 0 && x < n && y < n) grid[y * n + x]++;
  }
  let best = 0, spot = [0.5, 0.5];
  for (let y = 5; y < n - 5; y++) for (let x = 5; x < n - 5; x++) {
    let c = 0;
    for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) c += grid[(y + j) * n + x + i];
    if (c > best) { best = c; spot = [(x + 0.5) / n, (y + 0.5) / n]; }
  }
  return spot;
}
