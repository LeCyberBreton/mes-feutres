/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Pipeline driver: stage list, state, timing and result. Pure, no DOM, worker friendly.
 */

/**
 * Clock in milliseconds.
 * @returns {number} high resolution time when available
 */
function mysNow() {
  return typeof performance !== 'undefined' ? performance.now() : Date.now();
}

/**
 * Names of the stages, in execution order.
 * @returns {string[]} stage names
 */
function mysStages() {
  return ['ink', 'smooth', 'palette', 'assign', 'mode', 'merge', 'trace', 'fit', 'draw', 'svg'];
}

/**
 * Create the pipeline state.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} grid photo already scaled to the plan
 * @param {Array} items owned markers [{id, name, hex}] (one marker type per project)
 * @param {Object} [over] option overrides (see mysOptions)
 * @returns {Object} state
 */
function mysStart(grid, items, over) {
  const o = mysOptions(over), cat = mysCatalog(items);
  if (!cat.length) throw new Error('mystery: the marker collection has no valid colour');
  const { w, h } = grid, plan = mysPlan(o, w, h, grid);
  return { o, cat, grid, w, h, plan, t: {}, kit: mysKit(o) };
}

/**
 * Run one stage and record its duration (ms) in st.t.
 * @param {Object} st state
 * @param {string} name stage name from mysStages
 */
function mysRun(st, name) {
  const t0 = mysNow(), f = { ink: mysStInk, smooth: mysStSmooth, palette: mysStPalette,
    assign: mysStAssign, mode: mysStMode, merge: mysStMerge, trace: mysStTrace, fit: mysStFit,
    draw: mysStDraw, svg: mysStSvg };
  (st.kit && (st.part || name === 'ink') && st.kit[name] || f[name])(st);
  st.t[name] = Math.round((mysNow() - t0) * 10) / 10;
}

/**
 * Collect the outputs of a finished run.
 * @param {Object} st state after the last stage
 * @returns {Object} {svg, draw, stats, palette, labels, w, h, k, sz}: k is millimetres per grid
 *   pixel, sz the size preview (size mode only)
 */
function mysResult(st) {
  const d = st.draw, ms = Object.values(st.t).reduce((a, b) => a + b, 0);
  const segments = st.curves.reduce((s, c) => s + (c.c.length - 2) / 6, 0);
  const inkZones = st.zones.lab.reduce((n, l) => n + (l === mysInk() ? 1 : 0), 0);
  const stats = {
    w: st.w, h: st.h, colors: st.pal.length, zones: st.zones.Z - inkZones, numbered: d.nums.length,
    unnumbered: d.unnumbered, chains: st.curves.length, segments, svgBytes: st.svg.length,
    mergePasses: st.passes, ms: st.t, total: Math.round(ms),
  };
  if (st.faces) stats.faces = mysFaceTold(st);
  const palette = st.pal.map((c, i) => ({ n: i + 1, id: c.id, name: c.name, hex: c.hex }));
  return { svg: st.svg, draw: d, stats, palette, labels: st.lab, w: st.w, h: st.h, k: st.plan.s,
    sz: st.sz ? mysSizePreview(st) : null };
}

/**
 * Run the whole pipeline synchronously.
 * @param {{w: number, h: number, rgb: Uint8ClampedArray}} grid scaled photo
 * @param {Array} items owned markers
 * @param {Object} [over] option overrides
 * @param {function(string, number, number)} [hook] called before each stage (name, i, count)
 * @returns {Object} result from mysResult
 */
function mysBuild(grid, items, over, hook) {
  const st = mysStart(grid, items, over), names = mysStages();
  names.forEach((nm, i) => {
    if (hook) hook(nm, i, names.length);
    mysRun(st, nm);
  });
  return mysResult(st);
}

/**
 * Worker entry: message {grid, items, over, pdf} in, light result out (no label map).
 * Wire it in the worker bundle with: onmessage = (e) => postMessage(mysWorkerReply(e.data)).
 * With `pdf: true` the reply also holds the PDF bytes; post them with [reply.pdf.buffer].
 * @param {{grid: Object, items: Array, over: Object, pdf: boolean}} msg request
 * @returns {{svg: string, stats: Object, palette: Array, pdf: (Uint8Array|undefined)}} reply
 */
function mysWorkerReply(msg) {
  const r = mysBuild(msg.grid, msg.items, msg.over);
  const out = { svg: r.svg, stats: r.stats, palette: r.palette };
  if (msg.pdf) out.pdf = mysPdf(r.draw);
  return out;
}
