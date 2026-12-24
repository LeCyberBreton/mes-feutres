/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère » : the calculation in a Web Worker, built from the module's own source text.
 */

/**
 * The source text of the module as found in the page script, from its first function to the end of
 * its last one; "" when the page does not hold it in that form.
 * @returns {string}
 */
function paModuleSource() {
  for (const s of document.scripts) {
    const t = s.textContent, a = t.indexOf('function mysPresets('), b = t.indexOf('function mysBuildAsync(');
    const e = b > a ? t.indexOf('\n}\n\n', b) : -1;     /* the end of its file: the build unindents, so an inner « } » also starts a line */
    if (a >= 0 && e > 0) return t.slice(a, e + 3);
  }
  return '';
}

/**
 * The module followed by the Worker code; "" when the module is not found.
 * @returns {string}
 */
function paWorkerSource() {
  const mod = paModuleSource();
  return mod && mod + (window.__FACES || '') + PA_GLUE;
}

/** Address of the file of the « Visages » mode on the public site; "" when its code is inside the page. */
const PA_FACE_URL = /*FACEURL*/''/*END*/;

/**
 * Loads the code of the « Visages » mode (public site), then starts the calculation.
 * @param {Layer} L - the sheet
 */
function paFaceLoad(L) {
  toast(T('Préparation du mode Visages…'));
  loadOnce(PA_FACE_URL).then(ok => {
    if (!ok) { toast(T('Le mode Visages demande une connexion la première fois')); return; }
    if (PA_SPARE.w) { PA_SPARE.w.terminate(); PA_SPARE.w = null; }          /* started without this code */
    if (L.el.isConnected && L.props.step === 'set' && L.props.preset === 'face') paRun(L);
  });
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
    const over = paOptions(p), size = mysSrcSize(p.img), o = mysOptions(over), plan = mysPlan(o, size[0], size[1]);
    const key = mysEarlyKey(o, plan, paPhotoId(p.img)), grid = () => mysImageToGrid(p.img, plan.gw, plan.gh);
    let w = PA_SPARE.w;
    PA_SPARE.w = null;
    if (!w) {
      const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      w = new Worker(url); URL.revokeObjectURL(url); w.postMessage({ boot: paModuleSource(), cores: navigator.hardwareConcurrency || 1 });
    }
    p.worker = w;
    w.onmessage = e => {
      if (p.tok !== tok) return;
      paBeat(L);
      if (e.data.miss) { w.postMessage({ grid: grid(), items, over, key }); return; }
      if (!e.data.done) { p.n = e.data.p; p.of = e.data.of; KINDS.pa.update(L); return; }
      if (e.data.re) { paRetuned(L, e.data); return; }
      w.key = key;
      if (!e.data.keep) { p.worker = null; paSpare(w); }
      paDone(L, tok, e.data);
    };
    w.onerror = () => { if (p.tok === tok) { w.terminate(); p.worker = null; paRunMain(L, items, tok); } };
    w.postMessage({ grid: w.key === key ? null : grid(), items, over, key });
    return true;
  } catch (e) { p.worker = null; return false; }
}
