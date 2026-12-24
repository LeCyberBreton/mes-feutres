/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « gone »: the sets taken out of the collection, each with a button to put it back.
 */

/**
 * One removed set: its colours, its name, its product and the button that puts it back.
 * @param {MarkerSet} s - a set from goneSets()
 * @returns {string}
 */
function goneRowHTML(s) {
  const P = s.product;
  return `<div class="li">${stripHTML(s, 5)}<div class="tx"><b>${esc(s.name)}</b><small>${esc(P.brand + ' · ' + P.name + ' · ' + kindLabel(P.kind))} · ${esc(plural(s.list.length, T('feutre'), T('feutres')))}</small></div>
    <div class="acts"><button class="pillbtn main" data-act="gorest" data-set="${esc(s.id)}">${T('Remettre')}</button></div></div>`;
}

/** Layer kind "gone": the sets that are not in the collection, to put them back. */
KINDS.gone = {
  draw(L) {
    L.sheet.classList.add('mid');
    L.sheet.innerHTML = head(T('Coffrets supprimés'), '') + '<div class="sh-scroll" data-r="body"></div>';
    this.update(L);
  },
  update(L) {
    const gs = goneSets();
    setR(L.el, 'sub', gs.length ? plural(gs.length, T('coffret'), T('coffrets')) : T('Aucun coffret supprimé.'));
    setR(L.el, 'body', gs.length ? gs.map(goneRowHTML).join('') + `<p class="hint tight">${T('Un coffret remis retrouve ses réserves, ses épuisés, ses favoris et ses notes.')}</p>` : `<p class="empty">${T('Les coffrets que tu supprimes arrivent ici : tu peux les remettre à tout moment.')}</p>`);
  }
};
