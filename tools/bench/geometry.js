/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Bench: where a flat page lands in the picture (margin, tilt, perspective) and the way back from a pixel to the page.
 */
'use strict';

/**
 * The four corners of the page in the picture: the page fills the picture less and less with a margin, is turned by an angle,
 * and gets narrower at the top with perspective (the camera looks at the page from below).
 * @param {number} w - picture width
 * @param {number} h - picture height
 * @param {{margin?: number, angle?: number, persp?: number}} g - margin (fraction of the width), angle (radians), persp (0..0.3, how much narrower the top is)
 * @returns {number[][]} top left, top right, bottom right, bottom left
 */
function pageQuad(w, h, g) {
  const m = (g.margin || 0) * w, a = g.angle || 0, p = (g.persp || 0) * w, cx = w / 2, cy = h / 2, c = Math.cos(a), s = Math.sin(a);
  const corners = [[m + p, m], [w - m - p, m], [w - m, h - m], [m, h - m]];
  return corners.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
}

/**
 * The way between the page and the picture (Heckbert's square-to-quadrilateral matrix, and its inverse).
 * @param {number[][]} q - the corners from pageQuad()
 * @returns {{fwd: function(number, number): number[], back: function(number, number): number[]}} fwd(s, t) gives the pixel of a point of the page (s and t from 0 to 1);
 *   back(x, y) gives [s, t] of a pixel (outside the page when out of 0..1)
 */
function homography(q) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3, det = dx1 * dy2 - dx2 * dy1;
  const g = Math.abs(det) < 1e-9 ? 0 : (dx3 * dy2 - dx2 * dy3) / det, h = Math.abs(det) < 1e-9 ? 0 : (dx1 * dy3 - dx3 * dy1) / det;
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, c = x0, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3, f = y0;
  const A = e - f * h, B = c * h - b, C = b * f - c * e, D = f * g - d, E = a - c * g, F = c * d - a * f, G = d * h - e * g, H = b * g - a * h, I = a * e - b * d;
  return {
    fwd: (s, t) => { const k = g * s + h * t + 1; return [(a * s + b * t + c) / k, (d * s + e * t + f) / k]; },
    back: (x, y) => { const k = G * x + H * y + I; return [(A * x + B * y + C) / k, (D * x + E * y + F) / k]; }
  };
}

module.exports = { pageQuad, homography };
