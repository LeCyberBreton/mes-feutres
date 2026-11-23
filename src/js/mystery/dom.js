/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Browser glue: decode a photo, scale it to the working grid, run the pipeline in steps.
 */

/**
 * Pixel size of an image source.
 * @param {*} src ImageBitmap, HTMLImageElement or canvas
 * @returns {number[]} [width, height]
 */
function mysSrcSize(src) {
  return [src.naturalWidth || src.width, src.naturalHeight || src.height];
}

/**
 * Decode a photo file. EXIF orientation is applied by the browser (imageOrientation default).
 * @param {Blob} file image file
 * @returns {Promise<ImageBitmap|HTMLImageElement>} decoded image
 */
async function mysLoadImage(file) {
  if (typeof createImageBitmap === 'function') return createImageBitmap(file);
  const url = URL.createObjectURL(file), img = new Image();
  img.src = url;
  await img.decode();
  URL.revokeObjectURL(url);
  return img;
}

/**
 * Scale an image onto a w x h grid (transparent areas become white) and drop the alpha.
 * @param {*} src image source accepted by drawImage
 * @param {number} w grid width
 * @param {number} h grid height
 * @returns {{w: number, h: number, rgb: Uint8ClampedArray}} grid
 */
function mysImageToGrid(src, w, h) {
  const cv = typeof OffscreenCanvas !== 'undefined'
    ? new OffscreenCanvas(w, h)
    : Object.assign(document.createElement('canvas'), { width: w, height: h });
  const cx = cv.getContext('2d', { willReadFrequently: true });
  cx.fillStyle = '#fff';
  cx.fillRect(0, 0, w, h);
  cx.imageSmoothingQuality = 'high';
  cx.drawImage(src, 0, 0, w, h);
  const d = cx.getImageData(0, 0, w, h).data, rgb = new Uint8ClampedArray(w * h * 3);
  for (let i = 0, j = 0; i < d.length; i += 4, j += 3) {
    rgb[j] = d[i];
    rgb[j + 1] = d[i + 1];
    rgb[j + 2] = d[i + 2];
  }
  return { w, h, rgb };
}

/**
 * Let the browser paint and handle input between two stages.
 * @returns {Promise<void>} resolves on the next task
 */
function mysYield() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * Full conversion from an image, yielding to the UI between stages.
 * @param {*} src decoded image
 * @param {Array} items owned markers
 * @param {Object} [over] option overrides
 * @param {function(string, number, number)} [hook] progress callback (stage, index, count)
 * @returns {Promise<Object>} result from mysResult
 */
async function mysBuildAsync(src, items, over, hook) {
  const o = mysOptions(over), size = mysSrcSize(src), p = mysPlan(o, size[0], size[1]);
  const st = mysStart(mysImageToGrid(src, p.gw, p.gh), items, over), names = mysStages();
  for (let i = 0; i < names.length; i++) {
    if (hook) hook(names[i], i, names.length);
    await mysYield();
    mysRun(st, names[i]);
  }
  return mysResult(st);
}
