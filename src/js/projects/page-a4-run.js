/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère » : loading the photo and running the calculation.
 */

/**
 * Loads a photo for the page: decodes it, keeps a small thumbnail and warns when it is small.
 * @param {Layer} L - the sheet
 * @param {File} file - the image
 */
function paLoad(file, L) {
  mysLoadImage(file).then(img => {
    if (!L.el.isConnected) return;
    const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, small = paSmall(img, PA_WARP.view);
    Object.assign(L.props, { img, orig: img, thumb: pjThumb(img), step: 'set', straight: false, view: small.toDataURL('image/jpeg', 0.85), quad: paAutoQuad(small) });
    paWarpLock(L.props);
    if (Math.min(w, h) < PA_MIN_SIDE) toast(T('Photo petite : la page sera moins nette'));
    KINDS.pa.update(L);
  }).catch(() => toast(T('Photo illisible : essaie une autre image')));
}

/** Counter of the results computed (see paDone). */
let paResN = 0;

/**
 * Shows the result of a calculation (from the Worker or from the main thread), unless it was cancelled.
 * @param {Layer} L - the sheet
 * @param {number} tok - the token of the run
 * @param {Object} res - svg, stats, palette, sol (from the Worker) and either pdf (bytes) or draw
 */
function paDone(L, tok, res) {
  const p = L.props;
  if (p.tok !== tok || !L.el.isConnected) return;
  paAwake(L, false);
  if (!res.sol && res.labels && res.draw) res.sol = mysSolution(res);       /* computed on the main thread */
  if (res.leg == null) res.leg = res.draw ? mysSvgLeg(res.draw) : '';
  res.n = ++paResN;                                   /* which result the Worker keeps (size mode) */
  Object.assign(p, { res, retune: false, solSvg: '', saved: false, split: false, step: 'done', wres: res.n });
  paToneApply(p, paToneGet());
  KINDS.pa.update(L);
}

/**
 * Runs the stages on the main thread, one task at a time (the fallback when no Worker can be used).
 * @param {Layer} L - the sheet
 * @param {Array} items - the markers
 * @param {number} tok - the token of the run
 */
function paRunMain(L, items, tok) {
  const p = L.props;
  const hook = (stage, i, n) => {
    if (p.tok !== tok) throw new Error('cancel');
    paBeat(L); p.n = i + 1; p.of = n; KINDS.pa.update(L);
  };
  mysBuildAsync(p.img, items, paOptions(p), hook).then(res => paDone(L, tok, res)).catch(e => {
    if (p.tok !== tok || !L.el.isConnected || (e && e.message === 'cancel')) return;
    paAwake(L, false); p.step = 'set'; KINDS.pa.update(L); toast(T('Calcul impossible avec cette photo'));
  });
}

/**
 * Runs the calculation: in a Worker when the browser allows it (the screen stays smooth and it can be
 * stopped at once), otherwise on the main thread.
 * @param {Layer} L - the sheet
 */
function paRun(L) {
  const p = L.props, items = paItems(p.kinds, p.stock, paSizeOn(p) ? paSizeKinds(p) : null);
  if (items.length < PA_MIN_ITEMS) { toast(T('Il faut au moins 3 feutres de ce type avec une couleur connue')); return; }
  if (p.preset === 'face' && !window.__FACES && PA_FACE_URL) { paFaceLoad(L); return; }
  paStop(L); paPrefPut(p); const tok = ++p.tok;
  Object.assign(p, { step: 'busy', n: 1, of: mysStages().length, beat: Date.now(), gap: 0 }); paFree(L); KINDS.pa.update(L);
  paAwake(L, true);
  if (!paWorker(L, items, tok)) paRunMain(L, items, tok);
}

