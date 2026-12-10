/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Partager en image »: the picture of a project (see share-draw.js) shown first, with or without its
 * thumbnail and its progress, then shared with the apps of the phone, or saved as a PNG file. Made on the device.
 */

/**
 * The file name of the picture: « mes-feutres-<name of the project>.png », without accents or signs.
 * @param {Object} p - the project
 * @returns {string}
 */
function pjShareName(p) {
  const s = pjName(p).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  return 'mes-feutres-' + (s || 'projet') + '.png';
}

/**
 * Whether this browser can hand a picture to the apps of the phone.
 * @returns {boolean}
 */
function pjShareCan() {
  try { return !DL && !!navigator.canShare && navigator.canShare({ files: [new File([''], 'x.png', { type: 'image/png' })] }); } catch (e) { return false; }
}

/**
 * Draws the picture again (after a switch), then shows it.
 * @param {Object} L - the layer « pjshare »
 */
function pjShareMake(L) {
  const p = pjGet(L.props.id); if (!p) return;
  const tok = ++L.props.tok, go = img => {
    const cv = pjShareDraw(p, pjRows(p), img, L.props.prog);
    cv.toBlob(b => {
      if (!b || !L.el.isConnected || tok !== L.props.tok) return;
      if (L.props.url) URL.revokeObjectURL(L.props.url);
      Object.assign(L.props, { blob: b, url: URL.createObjectURL(b) }); KINDS.pjshare.update(L);
    }, 'image/png');
  };
  if (L.props.pic && p.t) { const im = new Image(); im.onload = () => go(im); im.onerror = () => go(null); im.src = p.t; } else go(null);
}

/** Layer kind "pjshare": the picture of a project before it is shared (props: id). */
KINDS.pjshare = {
  draw(L) {
    const p = pjGet(L.props.id); if (!p) { closeLayer(L); return; }
    Object.assign(L.props, { tok: 0, url: '', blob: null, pic: !!p.t, prog: pjRows(p).some(r => r.dn) || (p.st | 0) === 1 });
    L.sheet.classList.add('tall');
    L.sheet.innerHTML = head(T('Partager en image'), esc(pjName(p))) + '<div class="sh-scroll" data-r="body"></div>';
    this.update(L); pjShareMake(L);
  },
  update(L) {
    const p = L.props, sw = (act, on, name, sub) => `<div class="rowx"><span class="lbl">${name}<small>${sub}</small></span><button class="sw" role="switch" aria-checked="${on}" aria-label="${esc(name)}" data-act="${act}"></button></div>`;
    setR(L.el, 'body', `<div class="pjs-pv">${p.url ? `<img src="${esc(p.url)}" alt="${esc(T('Aperçu de l’image'))}">` : `<p class="hint2">${T('Préparation de l’image…')}</p>`}</div>` +
      `<div class="cardbox">${pjGet(p.id) && pjGet(p.id).t ? sw('pjsharepic', p.pic, T('Avec la miniature'), T('La photo ou la page, en petit')) : ''}${sw('pjshareprog', p.prog, T('Avec l’avancement'), T('Numéros cochés et « Colorié : 7 sur 18 »'))}</div>` +
      `<div class="pjs-b">${pjShareCan() ? `<button class="btn" data-act="pjsharego"${p.blob ? '' : ' disabled'}>${ic('share')}${T('Partager')}</button>` : ''}<button class="btn${pjShareCan() ? ' ghost' : ''}" data-act="pjsharesave"${p.blob ? '' : ' disabled'}>${ic('down')}${T('Enregistrer l’image')}</button></div>` +
      `<p class="hint2">${T('L’image est faite sur ton téléphone ; rien n’est envoyé sans toi.')}</p>`);
  },
  close(L) { if (L.props.url) URL.revokeObjectURL(L.props.url); }
};

Object.assign(ACT, {
  /** Opens « Partager en image » for the open project. */
  pjshare(t, L) { openLayer('pjshare', { id: L.props.id }); },
  /** With or without the thumbnail. */
  pjsharepic(t, L) { L.props.pic = !L.props.pic; KINDS.pjshare.update(L); pjShareMake(L); },
  /** With or without the progress. */
  pjshareprog(t, L) { L.props.prog = !L.props.prog; KINDS.pjshare.update(L); pjShareMake(L); },
  /** Hands the picture to the apps of the phone (or saves it where they cannot take it). */
  async pjsharego(t, L) {
    const p = pjGet(L.props.id), b = L.props.blob; if (!p || !b) return;
    const f = new File([b], pjShareName(p), { type: 'image/png' });
    try { await navigator.share({ files: [f], title: pjName(p) }); } catch (e) { if (!(e && e.name === 'AbortError')) ACT.pjsharesave(t, L); }
  },
  /** Saves the picture as a PNG file. */
  pjsharesave(t, L) {
    const p = pjGet(L.props.id), b = L.props.blob; if (!p || !b) return;
    b.arrayBuffer().then(a => deliver(pjShareName(p), 'image/png', new Uint8Array(a)));
  }
});
