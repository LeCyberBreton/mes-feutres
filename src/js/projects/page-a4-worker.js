/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the calculation in a Web Worker, built from the module's own source text.
 */

/** What the Worker runs after the module: every stage, a message before each one, then the result, the PDF and the solution; in size mode it stays open and answers a new threshold without computing the zones again; otherwise it lets the state go and waits for the next calculation. */
const PA_GLUE = `
  let st = null;
  const send = (re) => {
    const r = mysResult(st), pdf = mysPdf(r.draw), sol = mysSolution(r), sz = r.sz, tr = [pdf.buffer, sol.rgba.buffer];
    if (sz) tr.push(sz.rgba.buffer, sz.mm2.buffer, sz.zones.buffer);
    postMessage({ done: true, re, keep: !!st.sz, svg: r.svg, leg: mysSvgLeg(r.draw), stats: r.stats, palette: r.palette, pdf, sol, sz }, tr);
  };
  onmessage = e => {
    const m = e.data;
    if (m.th != null && st && st.sz) { mysSizeApply(st, m.th); mysRun(st, 'draw'); mysRun(st, 'svg'); send(true); return; }
    st = mysStart(m.grid, m.items, m.over);
    const names = mysStages();
    names.forEach((n, i) => { postMessage({ p: i + 1, of: names.length }); mysRun(st, n); });
    send(false);
    if (!st.sz) st = null;
  };`;

/** A Worker kept after a calculation, its code already compiled, for the next one (null when none). */
const PA_SPARE = { w: null };

/**
 * The source text of the module as found in the page script (from its first function to the end of its
 * last one) followed by the Worker code; "" when the page does not hold it in that form.
 * @returns {string}
 */
function paWorkerSource() {
  for (const s of document.scripts) {
    const t = s.textContent, a = t.indexOf('function mysPresets('), b = t.indexOf('function mysBuildAsync(');
    const e = b > a ? t.indexOf('\n}\n\n', b) : -1;     /* the end of its file: the build unindents, so an inner « } » also starts a line */
    if (a >= 0 && e > 0) return t.slice(a, e + 3) + PA_GLUE;
  }
  return '';
}

/**
 * Stops the calculation of a sheet: a new token and the Worker, if any, ended at once.
 * @param {Layer} L - the sheet
 */
function paStop(L) {
  L.props.tok++; paAwake(L, false);
  if (L.props.worker) { L.props.worker.terminate(); L.props.worker = null; }
}

/**
 * Starts the calculation in a Worker.
 * @param {Layer} L - the sheet
 * @param {Array} items - the markers
 * @param {number} tok - the token of the run
 * @returns {boolean} false when no Worker could be started (the caller then runs on the main thread)
 */
function paWorker(L, items, tok) {
  const p = L.props, src = typeof Worker === 'function' && typeof URL.createObjectURL === 'function' ? paWorkerSource() : '';
  if (!src) return false;
  try {
    const over = paOptions(p), size = mysSrcSize(p.img), plan = mysPlan(mysOptions(over), size[0], size[1]);
    let w = PA_SPARE.w;
    PA_SPARE.w = null;
    if (!w) { const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); w = new Worker(url); URL.revokeObjectURL(url); }
    p.worker = w;
    w.onmessage = e => {
      if (p.tok !== tok) return;
      paBeat(L);
      if (!e.data.done) { p.n = e.data.p; p.of = e.data.of; KINDS.pa.update(L); return; }
      if (e.data.re) { paRetuned(L, e.data); return; }
      if (!e.data.keep) { p.worker = null; paSpare(w); }
      paDone(L, tok, e.data);
    };
    w.onerror = () => { if (p.tok === tok) { w.terminate(); p.worker = null; paRunMain(L, items, tok); } };
    w.postMessage({ grid: mysImageToGrid(p.img, plan.gw, plan.gh), items, over });
    return true;
  } catch (e) { p.worker = null; return false; }
}

/**
 * Keeps a Worker that has finished for the next calculation (or ends it when one is already kept).
 * @param {Worker} w - the Worker
 */
function paSpare(w) {
  w.onmessage = w.onerror = null;
  if (PA_SPARE.w) w.terminate(); else PA_SPARE.w = w;
}
