/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « list ».
 */

/**
 * One line of the « feutres avec une note » list.
 * @param {Marker} m - the marker (see mInfo)
 * @returns {string}
 */
const noteLineHTML = m => `<div class="nline">${dotHTML(m)}<button class="ntext" data-act="mk" data-more="1" data-set="${esc(m.set.id)}" data-num="${esc(m.num)}"><b>${esc(m.set.product.brand)} ${esc(m.num)}</b><span>${esc(m.note)}</span></button></div>`;

/** Layer kind "list": épuisés, en réserve, favourites or notes, depending on props.mode. */
KINDS.list = {
  draw(L) {
    L.sheet.classList.add('mid');
    const md = L.props.mode;
    L.sheet.innerHTML = head(md === 'out' ? T('Épuisés') : md === 'fav' ? T('Favoris') : md === 'note' ? T('Feutres avec une note') : T('En réserve'), '') + '<div class="sh-scroll" data-r="body"></div>';
    this.update(L);
  },
  update(L) {
    const md = L.props.mode;
    let n = 0, sum = 0, h = '';
    for (const P of M.prods) for (const s of P.sets) {
      const arr = s.list.map(k => mInfo(s, k)).filter(m => md === 'out' ? m.o : md === 'fav' ? m.fav : md === 'note' ? m.note : m.r > 0);
      if (!arr.length) continue;
      n += arr.length; arr.forEach(m => { sum += m.r; });
      h += `<div class="glabel">${esc(P.brand)} <small>${esc(P.name)} · ${esc(setFull(s))} · ${arr.length}</small></div>` + (md === 'note' ? arr.map(noteLineHTML).join('') : `<div class="grid sm">${arr.map(dotHTML).join('')}</div>`);
    }
    setR(L.el, 'sub', md === 'out' ? plural(n, T('feutre épuisé'), T('feutres épuisés')) : md === 'fav' ? plural(n, T('feutre favori'), T('feutres favoris')) : md === 'note' ? plural(n, T('feutre avec une note'), T('feutres avec une note')) : T('{0} · {1} de rechange', plural(n, T('référence'), T('références')), plural(sum, T('pièce'), T('pièces'))));
    setR(L.el, 'body', h || `<p class="empty">${md === 'out' ? T('Aucun feutre épuisé.') : md === 'fav' ? T('Aucun favori pour l’instant. Il est sous « Plus », sur la fiche d’un feutre.') : md === 'note' ? T('Aucune note pour l’instant. Tu peux en écrire une sur la fiche d’un feutre.') : T('Rien en réserve pour l’instant.')}</p>`);
  }
};
