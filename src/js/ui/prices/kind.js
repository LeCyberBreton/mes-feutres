/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « sup »: the list of suppliers, which the person edits (a supplier is a shop or a site, not a brand).
 */

/**
 * One line of the list: the name, the site and how many prices it holds, a tap edits it.
 * @param {Object} s - a supplier from supList()
 * @returns {string}
 */
function supLineHTML(s) {
  const n = supCount(s.id), site = s.w ? s.w.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/.*$/, '') : '';
  return `<button class="rowx" data-act="supedit" data-id="${esc(s.id)}"><span class="lbl">${esc(s.n)}<small>${esc([site, n ? plural(n, T('prix'), T('prix')) : T('Aucun prix'), s.sp ? T('port {0}', fmtMoney(s.sp)) : ''].filter(Boolean).join(' · '))}</small></span><span class="chev">${ic('edit')}</span></button>`;
}

/** Layer kind "sup": the suppliers, an « add » button and a reminder that they are not brands. */
KINDS.sup = {
  draw(L) {
    L.sheet.classList.add('mid');
    L.sheet.innerHTML = head(T('Fournisseurs'), T('Modifiables, distincts des marques')) + '<div class="sh-scroll" data-r="body"></div>';
    this.update(L);
  },
  update(L) {
    const list = supList();
    setR(L.el, 'body', (list.length ? `<div class="cardbox">${list.map(supLineHTML).join('')}</div>` : `<p class="empty">${T('Aucun fournisseur pour le moment. Ajoute les boutiques où tu achètes tes feutres : chaque feutre pourra y avoir son prix et son lien.')}</p>`) +
      `<div class="pad"><button class="btn" data-act="supadd">${T('Ajouter un fournisseur')}</button></div><p class="hint tight">${T('Un fournisseur n’est pas une marque : une même marque peut se vendre chez plusieurs fournisseurs.')}</p>`);
  }
};

/**
 * Opens the sheet of suppliers; the prices and links of the shopping list kept per set are first given
 * to a supplier « Ma boutique » (once).
 */
function supOpen() {
  const g = supLegacy();
  if (g) change(g);
  openLayer('sup');
}
