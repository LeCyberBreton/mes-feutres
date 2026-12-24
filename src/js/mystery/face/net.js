/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Reads and runs one of the two networks: a list of operations and their weights, on 8 bits.
 */

/**
 * Decode base64 text into bytes (page and Worker).
 * @param {string} s text
 * @returns {Uint8Array} bytes
 */
function mysNetBytes(s) {
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}

/**
 * Prepare a network: the weights go from 8 bits to numbers once. Each kernel is stored as one
 * scale (float32) per output channel, then its values; the bias as float32.
 * @param {{ops: Array, w: string}} f operations, weights as base64
 * @returns {{ops: Array, W: Object<number, Float32Array[]>}} network ready to run
 */
function mysNetLoad(f) {
  const u = mysNetBytes(f.w), v = new DataView(u.buffer), W = {};
  const flt = (at, n) => Float32Array.from({ length: n }, (_, i) => v.getFloat32(at + 4 * i, true));
  for (const o of f.ops) {
    if (!o[3] || !'cdT'.includes(o[0])) continue;
    const [at, sh] = o[3], n = sh.reduce((a, b) => a * b, 1),
      c = o[0] === 'c' ? sh[0] : o[0] === 'd' ? sh[3] : 1;
    const sc = flt(at, c), K = new Float32Array(n), q = at + 4 * c, each = n / c;
    for (let i = 0; i < n; i++) K[i] = v.getInt8(q + i) * sc[o[0] === 'd' ? i % c : (i / each) | 0];
    W[o[1]] = [K, flt(q + n, c)];
  }
  return { ops: f.ops, W };
}

/**
 * Run a network.
 * @param {Object} net from mysNetLoad
 * @param {Object} input tensor of the picture
 * @returns {Object<number, Object>} tensors by number (the caller knows which ones are the
 *   outputs)
 */
function mysNetRun(net, input) {
  const T = { 0: input };
  for (const o of net.ops) {
    const [op, id, a] = o, t = T[a], W = net.W[id], sh = o[o.length - 1];
    if (op === 'c') T[id] = mysNetConv(t, W[0], W[1], [o[3][1][1], o[3][1][2], o[4], o[5]], sh);
    else if (op === 'd') T[id] = mysNetDepth(t, W[0], W[1], [o[3][1][1], o[3][1][2], o[4], o[5]],
      sh);
    else if (op === 'T') T[id] = mysNetSpread(t, W[0], W[1]);
    else if (op === 'MAX' || op === 'AVG') T[id] = mysNetPool(t, op === 'MAX');
    else if (op === 'UP') T[id] = mysNetUp(t);
    else if (op === 'ADD' || op === 'MUL') T[id] = mysNetTwo(t, T[o[3]], op === 'MUL');
    else if (op === 'PAD') {
      const c = sh[3], d = new Float32Array(t.h * t.w * c);
      for (let i = 0, j = 0; i < t.d.length; i += t.c, j += c) d.set(t.d.subarray(i, i + t.c), j);
      T[id] = { h: t.h, w: t.w, c, d };
    } else {
      T[id] = { h: t.h, w: t.w, c: t.c, d: t.d.map(mysNetOne(op)) };
    }
  }
  return T;
}
