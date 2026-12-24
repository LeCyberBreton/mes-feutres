/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Video of a page: the MP4 file around the encoded frames (one H.264 track, no sound).
 */

/**
 * A number on some bytes, the highest first.
 * @param {number} v - the number
 * @param {number} [n] - how many bytes (4 by default)
 * @returns {Array<number>}
 */
const filmNum = (v, n = 4) => Array.from({ length: n }, (_, i) => Math.floor(v / 256 ** (n - 1 - i)) & 255);

/**
 * The bytes of a short ASCII text.
 * @param {string} s - the text
 * @returns {Array<number>}
 */
const filmTxt = s => [...s].map(c => c.charCodeAt(0));

/**
 * A box of the file: its size, its type, its content.
 * @param {string} type - four letters
 * @param {...Array<number>} parts - the content
 * @returns {Array<number>}
 */
const filmAtom = (type, ...parts) => { const b = parts.flat(); return [...filmNum(b.length + 8), ...filmTxt(type), ...b]; };

/**
 * The table of the frames (box « stbl »).
 * @param {Array<{size: number, key: boolean}>} list - the frames
 * @param {Uint8Array} avcC - the description of the encoder
 * @param {{w: number, h: number}} v - the size of the picture
 * @param {number} at - where the first frame lies in the file
 * @returns {Array<number>}
 */
function filmTable(list, avcC, v, at) {
  const u = filmNum, z = k => new Array(k).fill(0), n = list.length, keys = list.flatMap((c, i) => c.key ? [i + 1] : []);
  const pic = filmAtom('avc1', z(6), u(1, 2), z(16), u(v.w, 2), u(v.h, 2), u(0x480000), u(0x480000), z(4), u(1, 2), z(32), u(24, 2), u(65535, 2), filmAtom('avcC', [...avcC]));
  return filmAtom('stbl', filmAtom('stsd', z(4), u(1), pic), filmAtom('stts', z(4), u(1), u(n), u(1)),
    filmAtom('stss', z(4), u(keys.length), keys.flatMap(k => u(k))), filmAtom('stsc', z(4), u(1), u(1), u(n), u(1)),
    filmAtom('stsz', z(8), u(n), list.flatMap(c => u(c.size))), filmAtom('stco', z(4), u(1), u(at)));
}

/**
 * The head of the file: everything before the frames.
 * @param {Array<{size: number, key: boolean}>} list - the frames
 * @param {Uint8Array} avcC - the description of the encoder
 * @param {{w: number, h: number, fps: number}} v - the video
 * @returns {Uint8Array}
 */
function filmHead(list, avcC, v) {
  const u = filmNum, z = k => new Array(k).fill(0), time = [...u(v.fps), ...u(list.length)];
  const flat = [65536, 0, 0, 0, 65536, 0, 0, 0, 0x40000000].flatMap(k => u(k));
  const moov = at => filmAtom('moov', filmAtom('mvhd', z(12), time, u(65536), u(256, 2), z(10), flat, z(24), u(2)),
    filmAtom('trak', filmAtom('tkhd', u(3), z(8), u(1), z(4), u(list.length), z(16), flat, u(v.w * 65536), u(v.h * 65536)),
      filmAtom('mdia', filmAtom('mdhd', z(12), time, u(0x55c4, 2), z(2)), filmAtom('hdlr', z(8), filmTxt('vide'), z(13)),
        filmAtom('minf', filmAtom('vmhd', u(1), z(8)), filmAtom('dinf', filmAtom('dref', z(4), u(1), filmAtom('url ', u(1)))),
          filmTable(list, avcC, v, at)))));
  const ftyp = filmAtom('ftyp', filmTxt('isom'), u(512), filmTxt('isomiso2avc1mp41'));
  const at = ftyp.length + moov(0).length + 8, size = list.reduce((s, c) => s + c.size, 8);
  return new Uint8Array([...ftyp, ...moov(at), ...u(size), ...filmTxt('mdat')]);
}
