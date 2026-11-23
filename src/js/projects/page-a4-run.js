/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : loading the photo and running the calculation.
 */

/**
 * Loads a photo for the page: decodes it, keeps a small thumbnail and warns when it is small.
 * @param {Layer} L - the sheet
 * @param {File} file - the image
 */
function paLoad(file, L) {
  mysLoadImage(file).then(img => {
    if (!L.el.isConnected) return;
    const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, cv = document.createElement('canvas');
    cv.width = w; cv.height = h; cv.getContext('2d').drawImage(img, 0, 0);
    Object.assign(L.props, { img, thumb: pjThumb(cv), step: 'set' });
    if (Math.min(w, h) < PA_MIN_SIDE) toast(T('Photo petite : la page sera moins nette'));
    KINDS.pa.update(L);
  }).catch(() => toast(T('Photo illisible : essaie une autre image')));
}

/**
 * Runs the nine stages of the module on the chosen photo, one task at a time; a new token or a
 * cancel stops it at the next stage.
 * @param {Layer} L - the sheet
 */
function paRun(L) {
  const p = L.props, items = paItems(p.kind, p.stock), tok = ++p.tok;
  if (items.length < PA_MIN_ITEMS) { toast(T('Il faut au moins 3 feutres de ce type avec une couleur connue')); return; }
  Object.assign(p, { step: 'busy', n: 1, of: 9 }); paFree(L); KINDS.pa.update(L);
  const hook = (stage, i, n) => {
    if (p.tok !== tok) throw new Error('cancel');
    p.n = i + 1; p.of = n; KINDS.pa.update(L);
  };
  mysBuildAsync(p.img, items, paOptions(p), hook).then(res => {
    if (p.tok !== tok || !L.el.isConnected) return;
    Object.assign(p, { res, saved: false, step: 'done', url: URL.createObjectURL(new Blob([res.svg], { type: 'image/svg+xml' })) });
    KINDS.pa.update(L);
  }).catch(e => {
    if (p.tok !== tok || !L.el.isConnected || (e && e.message === 'cancel')) return;
    p.step = 'set'; KINDS.pa.update(L); toast(T('Calcul impossible avec cette photo'));
  });
}

/**
 * Creates a project from the page: the markers it uses, in the kind of the page.
 * @param {Layer} L - the sheet
 */
function paProject(L) {
  const p = L.props, id = rid(), when = new Date().toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long' });
  const room = JSON.stringify(S).length + p.thumb.length < 800000;       /* the stored data must stay small */
  change({ j: { [id]: { n: T('Page A4 du {0}', when), no: '', st: 0, at: Date.now(), t: room ? p.thumb : '', g: p.kind, m: PJ_MODE.AUTO, w: '', p: p.res.palette.map(e => [e.hex, e.id, null, null]) } } });
  p.saved = true; KINDS.pa.update(L); toast(T('Projet créé'));
}
