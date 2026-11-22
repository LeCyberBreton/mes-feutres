/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Fills the regions of the home screen.
 */

/** Fills the product list, or the search results. */
function renderHomeBody() {
  const qn = fold(ui.hq.trim());
  setR(document, 'home', qn ? searchHTML(qn) : (M.prods.length ? brandsHTML(M.prods) : `<p class="empty">${T('Aucun produit. Touche + pour en ajouter.')}</p>` + (goneSets().length ? `<div class="pad"><button class="btn ghost" data-act="gone">${T('Remettre un coffret supprimé')}</button></div>` : '')));
}

/** Fills every region of the home screen: the counters and the switch always, the rest of the section that is shown. */
function renderHome() {
  const t = totals(), pro = homeTab() === 'pro';
  document.body.dataset.tab = pro ? 'pro' : 'col';
  setR(document, 'seg', segHTML(homeTab(), M.prods.length, pjAll().length));
  setR(document, 'cartn', t.cart ? String(t.cart) : '');
  setR(document, 'tiles', tilesHTML(t));
  setR(document, 'tour', pro ? '' : tourInviteHTML());
  setR(document, 'proj', pro ? projHomeHTML() : '');
  setR(document, 'bk', pro ? '' : bkBannerHTML());
  if (pro) setR(document, 'home', ''); else renderHomeBody();
}
