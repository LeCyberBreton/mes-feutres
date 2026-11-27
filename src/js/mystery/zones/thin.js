/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Remove the parts of zones that are too thin to colour (morphological opening).
 */

/**
 * Give every unknown pixel the label of the nearest known pixel (breadth-first growth).
 * @param {Uint8Array} lab labels, modified in place
 * @param {Uint8Array} known 1 where the label can be trusted, modified in place
 * @param {number} w width
 * @param {number} h height
 */
function mysFill(lab, known, w, h) {
  const n = w * h, q = new Int32Array(n);
  let head = 0, tail = 0;
  for (let i = 0; i < n; i++) if (known[i]) q[tail++] = i;
  while (head < tail) {
    const i = q[head++], x = i % w, l = lab[i];
    let j;
    if (x > 0 && !known[j = i - 1]) { known[j] = 1; lab[j] = l; q[tail++] = j; }
    if (x < w - 1 && !known[j = i + 1]) { known[j] = 1; lab[j] = l; q[tail++] = j; }
    if (i >= w && !known[j = i - w]) { known[j] = 1; lab[j] = l; q[tail++] = j; }
    if (i + w < n && !known[j = i + w]) { known[j] = 1; lab[j] = l; q[tail++] = j; }
  }
}

/**
 * Opening of every zone by a disc of radius minWidth / 2: pixels not covered by any disc that
 * fits inside their zone go to the nearest zone that does cover them. Thin tails, slivers and
 * double lines vanish; shapes made of wide parts keep their outline.
 * @param {Object} st state (lab, w, h, dist, o, plan); dist must match lab
 * @returns {boolean} true when some pixel changed hands
 */
function mysThin(st) {
  const w = st.w, h = st.h, n = w * h, rt = st.o.minWidthMm / 2 / st.plan.s;
  const f = new Float32Array(n);
  let core = 0;
  for (let i = 0; i < n; i++) {
    const c = st.dist[i] + 0.5 >= rt;
    f[i] = c ? 0 : 1e20;
    if (c) core++;
  }
  if (!core || rt < 1) return false;
  const near = mysEdt2(f, w, h), known = new Uint8Array(n);
  let cut = 0;
  const ink = mysInk();
  for (let i = 0; i < n; i++) {
    if (near[i] <= rt + 0.25 || st.lab[i] === ink) known[i] = 1;
    else cut++;
  }
  if (cut) mysFill(st.lab, known, w, h);
  return cut > 0;
}
