/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère » : the project made from a page (its thumbnail is the blank page, its colours
 * are the numbered palette of the page) and what the project sheet shows of it.
 */

/**
 * The thumbnail of the project: the blank page as shown in the sheet, on white; the thumbnail of the
 * photo when the page cannot be drawn on a canvas.
 * @param {Layer} L - the sheet « pa »
 * @returns {string} a data URL
 */
function paPageThumb(L) {
  const img = $('.pa-pg', L.el), w = img && img.naturalWidth, h = img && img.naturalHeight;
  if (!w || !h) return L.props.thumb;
  try {
    const k = 960 / Math.max(w, h), cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    cv.width = Math.round(w * k); cv.height = Math.round(h * k);
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.drawImage(img, 0, 0, cv.width, cv.height);
    return pjThumb(cv);
  } catch (e) { return L.props.thumb; }
}

/**
 * Creates a project from the page: the markers it uses with their numbers, in the kind of the page; the
 * blank page (SVG and PDF) is kept on this device.
 * @param {Layer} L - the sheet « pa » (its props get kept: the promise of the page kept on the device)
 * @returns {string} the id of the new project
 */
function paProject(L) {
  const p = L.props, r = p.res, id = rid(), thumb = paPageThumb(L), when = new Date().toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long' });
  const room = JSON.stringify(S).length + thumb.length < 800000;       /* the stored data must stay small */
  const list = r.palette.map(e => [String(e.hex).replace(/^#/, '').toUpperCase(), e.id, null, null, e.n]);
  change({ j: { [id]: { n: T('Photo mystère du {0}', when), no: '', st: 0, at: Date.now(), t: room ? thumb : '', g: p.kinds[0], gr: p.kinds, pa: p.touch ? 1 : 0, m: PJ_MODE.EXACT, w: '', a: 1, ik: paToneKey(p.tone), wn: p.noWhite ? 1 : 0, p: list } } });
  p.kept = paKeepPrune().then(() => paKeepPut(id, { svg: r.svg, pdf: r.pdf || mysPdf(r.draw), sol: paSolOf(p), leg: r.leg || '' }));
  p.saved = true; KINDS.pa.update(L); toast(T('Projet enregistré'));
  return id;
}

/**
 * Shows the blank page of a page project at the top of its sheet; reads it from the device the first time.
 * L.props.pg: undefined (not read yet), 0 (being read), null (not on this device) or the page with its url.
 * @param {Layer} L - the sheet « proj »
 * @param {Object} p - the project
 */
function paProjView(L, p) {
  const box = $('[data-r="ppage"]', L.el); if (!box) return;
  if (L.props.pg === undefined) {
    L.props.pg = 0;
    paKeepGet(p.id).then(pg => {
      if (!L.el.isConnected) return;
      L.props.pg = pg ? Object.assign(pg, { url: URL.createObjectURL(new Blob([pg.svg], { type: 'image/svg+xml' })), can: mysToneCan(pg.pdf) }) : null;
      KINDS.proj.update(L);
    });
  }
  paProjToneSync(L, p);
  const html = paProjHTML(p, L.props.pg); if (box.__h === html) return;
  box.innerHTML = html; box.__h = html;
  paProjThumb(L, p);
}

/**
 * The card « Lecture des couleurs » of a page project: the colours are the numbered palette of the page,
 * not a reading of the photo.
 * @param {Object} p - the project
 * @param {Layer} L - the sheet « proj » (L.props.rdOpen: the palette is shown)
 * @returns {string}
 */
function paReadHTML(p, L) {
  const list = pjList(p).filter(e => Array.isArray(e) && isHex(String(e[0]).replace(/^#/, ''))), open = !!L.props.rdOpen;
  const head = `<button class="pj-rh" data-act="pjrd">${ic('sliders')}<span class="lbl">${T('Lecture des couleurs')}<small>${T('Palette du coloriage · {0}', plural(list.length, T('couleur'), T('couleurs')))}</small></span>${ic('caret')}</button>`;
  if (!open) return `<div class="cardbox pj-read">${head}</div>`;
  const keys = list.map((e, i) => `<span class="pa-key"><b>${(e[4] | 0) || i + 1}</b><i class="mini${ccs(String(e[0]).replace(/^#/, ''))}"></i></span>`).join('');
  return `<div class="cardbox pj-read open">${head}<div class="pj-rb"><p class="pj-rn">${T('Les couleurs sont celles de la légende du coloriage : à chaque numéro de la page, son feutre.')}</p><div class="pa-keys">${keys}</div></div></div>`;
}
