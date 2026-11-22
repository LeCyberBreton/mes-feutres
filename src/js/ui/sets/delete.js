/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « delset »: the sheet that asks twice before a set leaves the collection.
 */

/**
 * What the person is about to lose, as a short list: where the set disappears from, what is kept aside, which projects
 * are touched and whether the product goes too.
 * @param {MarkerSet} set - the set
 * @param {Object} t - its counters (setStats)
 * @returns {string}
 */
function delFactsHTML(set, t) {
  const kept = t.res || t.out || t.fav || t.note, pj = setProjects(set), P = set.product, li = s => `<li>${s}</li>`;
  return '<ul class="dl-list">' + li(T('Il quitte l’accueil, les listes, les recherches et les propositions des projets.')) +
    (kept ? li(T('Tes réserves, épuisés, favoris et notes sont gardés de côté : ils reviennent avec le coffret.')) : '') +
    (pj ? li(T('Projets concernés : {0}. Le feutre choisi dans ce coffret y sera à rechoisir.', pj)) : '') +
    (P.sets.length <= 1 ? li(T('C’est le dernier coffret de « {0} » : le produit disparaît aussi.', esc(P.name))) : '') +
    li(T('Tu pourras le remettre depuis le menu, dans « Coffrets supprimés ».')) + '</ul>';
}

/**
 * The body of the sheet: the set, what goes with it, the box to tick and the two buttons. The red button stays off until the box is ticked.
 * @param {MarkerSet} set - the set
 * @param {boolean} ok - the box is ticked
 * @returns {string}
 */
function delBodyHTML(set, ok) {
  const t = setStats(set), more = [t.res ? T('{0} en réserve', t.res) : '', t.out ? plural(t.out, T('épuisé'), T('épuisés')) : '', t.fav ? plural(t.fav, T('favori'), T('favoris')) : ''].filter(Boolean);
  return `<div class="dl-set">${stripHTML(set, 8)}<div class="tx"><b>${esc(set.name)}</b><small>${esc(plural(t.total, T('feutre'), T('feutres')) + more.map(x => ' · ' + x).join(''))}</small></div></div>` +
    delFactsHTML(set, t) +
    `<label class="dl-ok"><input type="checkbox" data-in="delok"${ok ? ' checked' : ''}><span>${T('Je confirme : je veux supprimer ce coffret.')}</span></label>
    <div class="pad"><button class="btn danger${ok ? ' armed' : ''}" data-act="delgo"${ok ? '' : ' disabled'}>${T('Supprimer ce coffret')}</button></div>
    <div class="pad"><button class="btn ghost" data-act="close">${T('Garder le coffret')}</button></div><div class="sp16"></div>`;
}

/** Layer kind "delset": asks twice before a set leaves the collection (props.sid, props.ok = the box is ticked). */
KINDS.delset = {
  draw(L) {
    const set = M.smap[L.props.sid]; if (!set) { closeLayer(L); return; }
    L.sheet.classList.add('mid');
    L.sheet.innerHTML = head(T('Supprimer ce coffret ?'), esc(set.product.brand + ' · ' + set.product.name + ' · ' + setFull(set))) + '<div class="sh-scroll" data-r="body"></div>';
    this.update(L);
  },
  update(L) {
    const set = M.smap[L.props.sid]; if (!set) { closeLayer(L); return; }
    setR(L.el, 'body', delBodyHTML(set, !!L.props.ok));
  }
};
