/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Bench: the conditions a chart is photographed in, from a perfect scan to a hurried photo with everything wrong at once.
 */
'use strict';

const DEG = Math.PI / 180, WARM = [1, 0.85, 0.62], COOL = [0.78, 0.9, 1];

/**
 * The scenes of the bench. Each one says how the page is lit (light), how it lies (geo), what is printed on it (print), the camera (cam),
 * and, when it differs from the others, the paper, the table, the number of swatches (n) and how they are read (exact).
 * @type {Array<{name: string, about: string, light?: Object, geo?: Object, print?: Object, cam?: Object, paper?: number[], table?: string, n?: number, exact?: boolean}>}
 */
const SCENES = [
  { name: 'clean', about: 'white light, sharp, flat' },
  { name: 'screenshot', about: 'a screenshot read exactly', exact: true },
  { name: 'lamp-warm', about: 'a yellow lamp', light: { cast: WARM } },
  { name: 'lamp-cool', about: 'a bluish light', light: { cast: COOL } },
  { name: 'fall-off', about: 'the light falls off across the page, with a vignette', light: { shade: 0.5, vignette: 0.3 } },
  { name: 'hand-shadow', about: 'the soft shadow of a hand', light: { shadow: { k: 0.45, ang: 0.3, at: 0.55, soft: 40 } } },
  { name: 'glare', about: 'a glossy page with a reflection of the window', light: { glare: { k: 0.45, x: 0.35, y: 0.4, s: 70 } } },
  { name: 'blur', about: 'slightly out of focus', cam: { blur: 1.8 } },
  { name: 'blur-strong', about: 'out of focus', cam: { blur: 3.5 } },
  { name: 'noise', about: 'a dark room: noise and JPEG colours', cam: { noise: 5, chroma: true } },
  { name: 'low-res', about: 'a small picture blown up', cam: { lowres: 3, noise: 2 } },
  { name: 'tilt', about: 'the page is turned by 9 degrees', geo: { angle: 9 * DEG, margin: 0.06 } },
  { name: 'perspective', about: 'photographed from below, the top of the page is far', geo: { persp: 0.1, margin: 0.04 } },
  { name: 'table', about: 'a dark table around a small page', geo: { margin: 0.16 } },
  { name: 'light-table', about: 'a pale wooden table around the page', geo: { margin: 0.14 }, table: 'light' },
  { name: 'book', about: 'an open book with a dark gutter', print: { spine: 0.6 } },
  { name: 'numbers', about: 'a number printed in every swatch', print: { digits: true } },
  { name: 'ruled', about: 'printed lines and a frame around the swatches', print: { lines: 26, frame: true } },
  { name: 'old-paper', about: 'old yellowed paper', paper: [226, 210, 178] },
  { name: 'dense', about: 'twenty-four small swatches', n: 24 },
  { name: 'phone', about: 'a normal photo: warm lamp, shade, a little tilt, noise, numbers', light: { cast: WARM, shade: 0.35, vignette: 0.15 }, geo: { angle: 4 * DEG, margin: 0.05 }, print: { digits: true }, cam: { noise: 3, blur: 1, chroma: true } },
  { name: 'hurried', about: 'everything wrong at once', light: { cast: [1, 0.82, 0.58], shade: 0.5, vignette: 0.25, shadow: { k: 0.3, ang: 1.1, at: 0.4, soft: 50 } }, geo: { angle: -7 * DEG, persp: 0.07, margin: 0.07 }, print: { digits: true, lines: 30 }, cam: { noise: 5, blur: 2, chroma: true }, paper: [232, 222, 196], table: 'light' }
];

module.exports = { SCENES };
