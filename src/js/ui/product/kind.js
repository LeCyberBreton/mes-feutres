/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « product » and the function that opens it.
 */

/**
 * Layer kind "product": the markers of a set with its filter chips. draw() builds the sheet,
 * update() refreshes its regions.
 */
KINDS.product = {
  draw(L) {
    L.sheet.classList.add('tall');
    L.sheet.innerHTML = `<div class="grab"></div><div class="sh-head">
      <div class="sh-title"><div class="tt"><h2 data-r="ptitle"></h2><p data-r="psub"></p></div>
        <button class="ibtn s" data-act="pmenu" aria-label="${T('Plus d’actions')}">${ic('more')}</button>${closeBtn}</div>
      <div class="sets" data-r="sets"></div>
      <label class="search">${ic('search')}<input type="search" data-in="pq" placeholder="${T('Numéro sur le capuchon ou couleur')}" autocomplete="off" enterkeyhint="search"></label>
      <div class="chips" data-r="chips"></div></div>
      <div class="sh-scroll" data-r="body"></div>`;
    $('[data-in="pq"]', L.el).value = L.props.q || '';
    this.update(L);
  },
  update(L) {
    const P = M.pmap[L.props.pid];
    if (!P) { closeLayer(L); return; }
    const set = curSet(L);
    L.props.sid = set ? set.id : null;
    setR(L.el, 'ptitle', esc(P.name));
    setR(L.el, 'psub', esc(P.brand) + ' · ' + plural(P.sets.length, T('coffret'), T('coffrets')) + ' · ' + esc(kindLabel(P.kind)));
    setR(L.el, 'sets', P.sets.map(s => { const t = setStats(s); return `<button class="setc${set && s.id === set.id ? ' on' : ''}" data-act="setsel" data-sid="${esc(s.id)}"><b>${esc(s.name)}</b>${s.tag ? `<small class="tg">${esc(s.tag)}</small>` : ''}<small>${plural(t.total, T('feutre'), T('feutres'))}${t.out ? ' · ' + plural(t.out, T('épuisé'), T('épuisés')) : ''}${t.res ? ' · ' + T('{0} en réserve', t.res) : ''}</small></button>`; }).join('') || `<div class="hint">${T('Aucun coffret.')}</div>`);
    setR(L.el, 'chips', chipsHTML(L, set));
    const q = $('label.search', L.el); if (q) q.hidden = !(set && set.list.length);          /* nothing to look for in an empty set */
    const row = $('.fams', L.el), x = row ? row.scrollLeft : 0;                              /* the row of colours stays where it was */
    setR(L.el, 'body', productBody(L, set));
    if (x && $('.fams', L.el)) $('.fams', L.el).scrollLeft = x;
  }
};

/**
 * Opens the product sheet.
 * @param {string} pid - product id
 * @param {string} [sid] - set to show
 * @param {string} [q] - search text
 */
function openProduct(pid, sid, q) {
  const P = M.pmap[pid]; if (!P) return;
  openLayer('product', { pid, sid: sid || (P.sets[0] && P.sets[0].id) || null, q: q || '', f: 'all', fam: '', sort: 'num' });
}
