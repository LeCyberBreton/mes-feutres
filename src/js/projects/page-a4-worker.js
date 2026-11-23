/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the calculation in a Web Worker, built from the module's own source text.
 */

/** What the Worker runs after the module: every stage, a message before each one, then the result, the PDF and the solution. */
const PA_GLUE = `
onmessage = e => {
  const m = e.data, st = mysStart(m.grid, m.items, m.over), names = mysStages();
  names.forEach((n, i) => { postMessage({ p: i + 1, of: names.length }); mysRun(st, n); });
  const r = mysResult(st), pdf = mysPdf(r.draw), sol = mysSolution(r);
  postMessage({ done: true, svg: r.svg, stats: r.stats, palette: r.palette, pdf, sol }, [pdf.buffer, sol.rgba.buffer]);
};`;

/**
 * The source text of the module as found in the page script (from its first function to the end of its
 * last one) followed by the Worker code; "" when the page does not hold it in that form.
 * @returns {string}
 */
function paWorkerSource() {
  for (const s of document.scripts) {
    const t = s.textContent, a = t.indexOf('function mysPresets('), b = t.indexOf('function mysBuildAsync(');
    const e = b > a ? t.indexOf('\n}\n', b) : -1;
    if (a >= 0 && e > 0) return t.slice(a, e + 3) + PA_GLUE;
  }
  return '';
}

/**
 * Stops the calculation of a sheet: a new token and the Worker, if any, ended at once.
 * @param {Layer} L - the sheet
 */
function paStop(L) {
  L.props.tok++;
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
    const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })), w = new Worker(url);
    URL.revokeObjectURL(url); p.worker = w;
    w.onmessage = e => {
      if (p.tok !== tok) return;
      if (!e.data.done) { p.n = e.data.p; p.of = e.data.of; KINDS.pa.update(L); return; }
      p.worker = null; w.terminate(); paDone(L, tok, e.data);
    };
    w.onerror = () => { if (p.tok === tok) { w.terminate(); p.worker = null; paRunMain(L, items, tok); } };
    w.postMessage({ grid: mysImageToGrid(p.img, plan.gw, plan.gh), items, over });
    return true;
  } catch (e) { p.worker = null; return false; }
}
