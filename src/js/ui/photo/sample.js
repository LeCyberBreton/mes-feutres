/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Reading the colour under the reticle and drawing the magnifier.
 */

/**
 * Median colour of a small window around the reticle (robust against text and edges).
 * @returns {string} "RRGGBB", or "" without a photo
 */
function phSample() {
  const cv = PH.cv; if (!cv) return '';
  const k = Math.max(1, Math.round(cv.width / 500));
  const cx = Math.round(PH.x * (cv.width - 1)), cy = Math.round(PH.y * (cv.height - 1));
  const x0 = Math.max(0, cx - k), y0 = Math.max(0, cy - k), x1 = Math.min(cv.width - 1, cx + k), y1 = Math.min(cv.height - 1, cy + k);
  const d = PH.ctx.getImageData(x0, y0, x1 - x0 + 1, y1 - y0 + 1).data;
  const R = [], G = [], B = [];
  for (let i = 0; i < d.length; i += 4) { R.push(d[i]); G.push(d[i + 1]); B.push(d[i + 2]); }
  const med = a => { a.sort((p, q) => p - q); return a[a.length >> 1]; };
  return [med(R), med(G), med(B)].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

/**
 * Draws the magnifier around the reticle.
 * @param {ParentNode} root - element that contains the region
 */
function phLens(root) {
  const lc = $('.lens', root); if (!lc || !PH.cv) return;
  const c = lc.getContext('2d'), R = 9, n = 2 * R + 1;
  const cx = Math.round(PH.x * (PH.cv.width - 1)), cy = Math.round(PH.y * (PH.cv.height - 1));
  c.imageSmoothingEnabled = false;
  c.fillStyle = '#8a817b'; c.fillRect(0, 0, lc.width, lc.height);
  c.drawImage(PH.cv, cx - R, cy - R, n, n, 0, 0, lc.width, lc.height);
  const px = lc.width / n, m = (lc.width - px) / 2;
  c.lineWidth = 2; c.strokeStyle = '#000'; c.strokeRect(m - 1, m - 1, px + 2, px + 2);
  c.lineWidth = 1; c.strokeStyle = '#fff'; c.strokeRect(m - 2, m - 2, px + 4, px + 4);
}
