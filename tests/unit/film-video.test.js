/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Unit tests of the video of a page: the order of the colouring, the frame around the page, the spot shown
 * up close and the MP4 file.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

/** A small palette: a light marker, the paper, a dark marker, and one that colours nothing. */
const PAL = [{ hex: '#F0E0A0', id: 'a' }, { hex: '#ffffff', id: 'paper' }, { hex: '#203040', id: 'b' }, { hex: '#FF0000', id: 'c' }];

/**
 * A solution of 60 by 40 pixels in three bands: light marker, paper, dark marker.
 * @returns {Object}
 */
function bands() {
  const w = 60, h = 40, rgba = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const v = parseInt(PAL[Math.floor(i % w / 20)].hex.slice(1), 16);
    rgba.set([v >> 16, v >> 8 & 255, v & 255, 255], i * 4);
  }
  return { w, h, rgba, x: 10, y: 10, mmw: 180, mmh: 120 };
}

/**
 * The boxes of an MP4 file, at one level.
 * @param {Uint8Array} b - the bytes
 * @returns {Array<{type: string, size: number, at: number}>}
 */
function boxes(b) {
  const out = [], v = new DataView(b.buffer, b.byteOffset);
  for (let at = 0; at + 8 <= b.length;) {
    const size = v.getUint32(at); out.push({ type: String.fromCharCode(...b.slice(at + 4, at + 8)), size, at }); at += size;
  }
  return out;
}

test('every pixel is coloured once, and all of them by the last frame', () => {
  const p = A.filmPlan(bands(), PAL, 90, [0.5, 0.5]);
  assert.equal(p.upto[0], 0);
  assert.equal(p.upto[90], 2400);
  assert.equal(new Set(p.order).size, 2400);
  assert.equal(p.pen.length, 90);
});

test('the markers come one after the other, without the paper nor a marker that colours nothing', () => {
  const p = A.filmPlan(bands(), PAL, 90, [0.5, 0.5]), of = i => Math.floor(i % 60 / 20);
  assert.deepEqual([...p.used], [0, 2]);
  const turn = Math.floor(p.at[2]), seen = [...p.order].map(of);          /* the frame where one ends and the other starts */
  assert.ok(!seen.slice(0, p.upto[turn]).includes(2));
  assert.ok(!seen.slice(p.upto[turn + 1]).includes(0));
  assert.ok(p.at[2] - p.at[0] < p.at[3] - p.at[2], 'a dark marker lasts longer than a light one of the same size');
});

test('a page of paper only has no marker and does not fail', () => {
  const s = bands(); s.rgba.fill(255);
  assert.deepEqual([...A.filmPlan(s, PAL, 30, [0.5, 0.5]).used], []);
});

test('the page fits between the sentence and the markers, whatever its shape', () => {
  for (const [mmw, mmh] of [[180, 250], [270, 180], [100, 270], [180, 180]]) {
    const b = A.filmBox({ mmw, mmh });
    assert.ok(b.x >= 90 && b.x + b.w <= 990 && b.y >= 325 && b.y + b.h <= 1615, `${mmw} by ${mmh}`);
    assert.ok(Math.abs(b.w / b.h - mmw / mmh) < 0.01);
  }
});

test('the close-up goes where the numbers are the most, also when they are written small', () => {
  const sol = { x: 10, y: 10, mmw: 100, mmh: 100 };
  const use = (x, y) => `<use xlink:href="#d1" x="${x}" y="${y}"/><use xlink:href="#d1" transform="matrix(.5 0 0 .5 ${x} ${y})"/>`;
  const [x, y] = A.filmFocus(use(30, 80) + use(75, 45) + use(76, 46) + use(74, 45), sol);
  assert.ok(Math.abs(x - 0.65) < 0.15 && Math.abs(y - 0.35) < 0.15);
  assert.deepEqual([...A.filmFocus('', sol)], [0.5, 0.5]);
});

test('the MP4 file is made of whole boxes and points at its first frame', () => {
  const list = [{ size: 700, key: true }, { size: 300, key: false }], head = A.filmHead(list, new Uint8Array([1, 100, 0, 40]), A.FILM);
  const top = boxes(head), text = Buffer.from(head).toString('latin1'), v = new DataView(head.buffer);
  assert.deepEqual(top.map(b => b.type), ['ftyp', 'moov', 'mdat']);
  assert.equal(top[2].size, 1008);
  assert.equal(top[2].at + 8, head.length);
  assert.equal(v.getUint32(text.indexOf('stco') + 12), head.length);
  assert.equal(v.getUint32(text.indexOf('stsz') + 16), 700);
  assert.deepEqual(boxes(head.slice(top[1].at + 8, top[2].at)).map(b => b.type), ['mvhd', 'trak']);
});
