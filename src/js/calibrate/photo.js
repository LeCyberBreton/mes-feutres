/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Mesurer ma gamme » : reading the photo of the strokes and writing the numbers as a short list.
 */

/**
 * Reads the photo of the strokes: finds them, corrects the light with the white paper, and keeps a small picture to show them on.
 * @param {File} file - the photo
 * @param {number} expect - how many strokes there should be
 * @returns {Promise<?{strokes: Array<{x: number, y: number, r: number, hex: string, raw: string}>, url: string}>} the strokes in reading order
 *   (x and y are fractions of the picture) and a JPEG; null when the file cannot be read
 */
function calRead(file, expect) {
  return pjCanvas(file).then(cv => {
    if (!cv) return null;
    try {
      const px = cv.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, cv.width, cv.height);
      return { strokes: detectStrokes(px, { max: 1000, expect }).swatches, url: cv.toDataURL('image/jpeg', 0.7) };
    } catch (e) { return null; }
  });
}

/**
 * Writes a list of numbers as a short spec: "600, 601, 602, 610" gives "600-602, 610".
 * @param {string[]} list - the numbers
 * @returns {string}
 */
function calSpec(list) {
  const out = [], run = (a, b) => /^\d+$/.test(a) && /^\d+$/.test(b) && +b === +a + 1 && (a.length === b.length || (a[0] !== '0' && b[0] !== '0'));
  for (let i = 0; i < list.length;) {
    let j = i; while (j + 1 < list.length && run(list[j], list[j + 1])) j++;
    out.push(j - i >= 2 ? list[i] + '-' + list[j] : list.slice(i, j + 1).join(', ')); i = j + 1;
  }
  return out.join(', ');
}
