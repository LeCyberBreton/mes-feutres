/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Bench: one photographed chart with its right answer, and the reading of it by the application.
 */
'use strict';
const { renderPage } = require('./render');
const { expose } = require('./camera');
const { pageQuad, homography } = require('./geometry');
const { chartOf } = require('./palette');

const W = 1000, H = 700;

/**
 * Photographs a chart: the picture, and where each swatch is in it with the marker it was made from.
 * @param {Object} A - the application, loaded in Node
 * @param {Object} scene - from SCENES
 * @param {number} seed - which page of the scene
 * @returns {{img: Object, truth: Array<{x: number, y: number, r: number, marker: Object}>}} x, y, r in pixels of the picture
 */
function makePage(A, scene, seed) {
  const chart = chartOf(A, scene, seed), paper = scene.exact ? [255, 255, 255] : scene.paper, geo = scene.geo || {}, { fwd } = homography(pageQuad(W, H, geo));
  const planes = renderPage({ w: W, h: H, pw: chart.pw, ph: chart.ph, sw: chart.sw, paper, light: scene.light, geo, print: scene.print, table: scene.table });
  const img = expose(planes, W, H, Object.assign({ seed }, scene.cam));
  const truth = chart.sw.map((s, i) => { const [x, y] = fwd(s.x / chart.pw, s.y / chart.ph), [x2, y2] = fwd((s.x + s.r) / chart.pw, s.y / chart.ph); return { x, y, r: Math.hypot(x2 - x, y2 - y), marker: chart.markers[i] }; });
  return { img, truth };
}

/**
 * Reads a picture the way the application does after resizing it: the photo reader, or the exact reader for a screenshot.
 * @param {Object} A - the application, loaded in Node
 * @param {Object} img - pixels
 * @param {boolean} exact - read as a screenshot
 * @returns {Object} the detection (swatches in reading order)
 */
const readPage = (A, img, exact) => A.detectPalette(img, { max: 1000, exact: !!exact });

module.exports = { makePage, readPage, W, H };
