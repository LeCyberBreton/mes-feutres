/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « export ».
 */

/** Layer kind "export": choose what to export and create the PDF or CSV file. */
KINDS.export = {
  draw(L) {
    L.sheet.classList.add('mid');
    if (L.props.mark == null) L.props.mark = true;
    L.props.all = !L.props.sid;
    L.sheet.innerHTML = head(T('Exporter le nuancier'), '') + '<div class="sh-scroll" data-r="body"></div>';
    this.update(L);
  },
  update(L) {
    const sets = exportSets(L), n = sets.reduce((a, s) => a + s.list.length, 0), one = L.props.sid && M.smap[L.props.sid];
    setR(L.el, 'sub', sets.length ? plural(n, T('feutre'), T('feutres')) + ' · ' + plural(sets.length, T('coffret'), T('coffrets')) : '');
    setR(L.el, 'body', (one ? `<div class="chips pt4"><button class="chip${L.props.all ? '' : ' on'}" data-act="xscope" data-v="one">${T('Ce coffret')}</button><button class="chip${L.props.all ? ' on' : ''}" data-act="xscope" data-v="all">${T('Tous les coffrets')}</button></div>` : '') +
      `<div class="cardbox"><div class="rowx"><span class="ico buy">${ic('noway')}</span><span class="lbl">${T('Barrer les feutres épuisés')}<small>${T('Sur le PDF')}</small></span>
        <button class="sw" role="switch" aria-checked="${L.props.mark ? 'true' : 'false'}" aria-label="${T('Barrer les feutres épuisés')}" data-act="xmark"></button></div></div>
      <div class="pad"><button class="btn" data-act="xpdf"${sets.length ? '' : ' disabled'}>${T('Créer le PDF à imprimer')}</button></div>
      <div class="pad"><button class="btn ghost" data-act="xcsv"${sets.length ? '' : ' disabled'}>${T('Créer le fichier CSV (tableur)')}</button></div>
      <p class="hint2">${T('Le PDF montre chaque coffret en pastilles de couleur numérotées. Le CSV liste chaque feutre avec sa couleur, sa réserve, son état, son favori et sa note.')}</p>`);
  },
  close() { }
};
