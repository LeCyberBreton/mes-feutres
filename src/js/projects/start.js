/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Starting a project from a photo: analysis, first save, photo chooser.
 */

/**
 * Starts a project from a photo: analysis screen, first save and the sheet of the new project.
 * @param {File} file - the image
 */
function pjStart(file) {
  const L = openLayer('proj', { id: '', busy: true });
  pjLoad(file).then(res => {
    if (!L.el.isConnected) return;
    if (!res) { closeLayer(L); toast(T('Photo illisible : essaie une autre image')); return; }
    const id = rid(), sw = res.det.swatches, m = res.exact ? PJ_MODE.EXACT : PJ_MODE.AUTO;
    Object.assign(PJ, { id, cv: res.cv, det: res.exact ? null : res.det, dex: res.exact ? res.det : null, zoom: 1, focus: null });
    if (sw.length) {                                       /* open on the palette: zoom so that the detected dots fill the width */
      const xs = sw.map(a => a.x), ys = sw.map(a => a.y), r = sw.reduce((a, b) => a + b.r, 0) / sw.length;
      const fw = Math.max(...xs) - Math.min(...xs) + 2 * r, z = PJ_ZOOMS.filter(v => v <= 0.96 / Math.max(0.05, fw)).pop() || 1;
      PJ.zoom = z; PJ.focus = [(Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2];
    }
    const room = JSON.stringify(S).length + res.thumb.length < 800000;        /* the stored data must stay small */
    const when = new Date().toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long' });
    change({ j: { [id]: { n: T('Projet du {0}', when), no: '', st: 0, at: Date.now(), t: room ? res.thumb : '', g: pjStartGroup(), ...pjStartExtra(), m, w: '', p: sw.map(s => [pjHexFor(s, m), '', Math.round(s.x * 1000), Math.round(s.y * 1000)]) } } });
    L.props.id = id; L.props.busy = false; L.props.hl = -1;
    KINDS.proj.draw(L);
    toast(sw.length ? plural(sw.length, T('couleur repérée'), T('couleurs repérées')) + (res.exact ? ' · ' + T('couleurs exactes') : '') : T('Aucune pastille repérée : touche la photo pour en ajouter'));
  });
}

/**
 * Opens the photo chooser from a menu (a file input must be clicked during the touch that asked for
 * it) and gives the chosen file to a function.
 * @param {function(File): void} fn - called with the photo
 */
function pickImage(fn) {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.hidden = true;
  document.body.appendChild(inp);
  inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; inp.remove(); if (f) fn(f); });
  inp.click();
  setTimeout(() => { if (inp.isConnected && !(inp.files && inp.files.length)) inp.remove(); }, 120000);
}

/** Opens the photo chooser to start a project. */
function pjPick() { pickImage(pjStart); }
