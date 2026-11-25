/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the project made from a page (its thumbnail is the blank page, its colours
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
 * @param {Layer} L - the sheet « pa »
 */
function paProject(L) {
  const p = L.props, r = p.res, id = rid(), thumb = paPageThumb(L), when = new Date().toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long' });
  const room = JSON.stringify(S).length + thumb.length < 800000;       /* the stored data must stay small */
  const list = r.palette.map(e => [String(e.hex).replace(/^#/, '').toUpperCase(), e.id, null, null, e.n]);
  change({ j: { [id]: { n: T('Page A4 du {0}', when), no: '', st: 0, at: Date.now(), t: room ? thumb : '', g: p.kinds[0], gr: p.kinds, pa: p.touch ? 1 : 0, m: PJ_MODE.EXACT, w: '', a: 1, p: list } } });
  paKeepPrune().then(() => paKeepPut(id, { svg: r.svg, pdf: r.pdf || mysPdf(r.draw), sol: paSolOf(p) }));
  p.saved = true; KINDS.pa.update(L); toast(T('Projet créé'));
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
      L.props.pg = pg ? Object.assign(pg, { url: URL.createObjectURL(new Blob([pg.svg], { type: 'image/svg+xml' })) }) : null;
      KINDS.proj.update(L);
    });
  }
  const html = paProjHTML(p, L.props.pg); if (box.__h === html) return;
  box.innerHTML = html; box.__h = html;
}

/**
 * The markup of the blank page in the project sheet, with the buttons that save it again.
 * @param {Object} p - the project
 * @param {?(Object|number)} pg - the page kept on the device (see paProjView)
 * @returns {string}
 */
function paProjHTML(p, pg) {
  const src = pg && pg.url ? pg.url : p.t; if (!src) return '';
  const pic = `<button class="pa-pv" data-act="pjimg" aria-label="${esc(T('Agrandir le coloriage'))}"><img class="pa-pg" src="${esc(src)}" alt="${esc(T('Coloriage à imprimer'))}">${ic('expand')}</button>`;
  const btns = pg && pg.url ? `<div class="pj-btns pa-pb"><button class="pillbtn main" data-act="pjpdf">${T('Enregistrer le PDF')}</button><button class="pillbtn" data-act="pjsvg">${T('Enregistrer le SVG')}</button>${pg.sol ? `<button class="pillbtn" data-act="pjsol">${T('Voir la solution')}</button>` : ''}</div>`
    : pg === null ? `<p class="hint2">${T('Le coloriage complet est gardé seulement sur l’appareil qui l’a créé.')}</p>` : '';
  return `<div class="pa-pj">${pic}${btns}</div>`;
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

Object.assign(ACT, {
  /** Saves again the PDF of the page of the open project. */
  pjpdf(t, L) { const pg = L.props.pg; if (pg && pg.pdf) deliver(paFileName('pdf'), 'application/pdf', pg.pdf); },
  /** Saves again the SVG of the page of the open project. */
  pjsvg(t, L) { const pg = L.props.pg; if (pg && pg.svg) deliver(paFileName('svg'), 'image/svg+xml', pg.svg); },
  /** Opens the solution of the page of the open project, behind its two checks. */
  pjsol(t, L) { const pg = L.props.pg, p = pjGet(L.props.id); if (pg && pg.sol && p) paSolOpen(pg.sol, pjName(p)); }
});
