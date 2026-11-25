/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The tour on the suppliers: where to buy a marker, its price and link, and the list of suppliers.
 */

/**
 * The steps of the tour « Fournisseurs et prix ».
 * @returns {Array<Object>}
 */
function tourStepsShop() {
  const A = [];
  A.push({ scene: 'marker', el: () => tourQ('.sup-card', tourTop()), ok: T('Commencer'),
    title: T('Où acheter un feutre'),
    text: T('Sur la fiche de chaque feutre, une ligne par fournisseur : le prix, le lien et un bouton qui l’ouvre. Le prix le plus bas est signalé. Un prix se garde en quittant le champ.') });
  A.push({ scene: 'marker', el: () => tourQ('[data-act="supset"]', tourTop()),
    title: T('Un prix pour tout le coffret'),
    text: T('Évite de tout saisir feutre par feutre : donne le même prix et le même lien à tout le coffret. Un feutre qui a son propre prix le garde.') });
  A.push({ scene: 'sup', el: () => tourQ('[data-act="supadd"]', tourTop()),
    title: T('Tes fournisseurs'),
    text: T('Ta liste à toi, que tu modifies quand tu veux. Un fournisseur est une boutique ou un site, pas une marque : une même marque peut se vendre chez plusieurs. Les prix de ta liste de courses y deviennent « Ma boutique ».') });
  A.push({ scene: 'cart', el: () => tourQ('.cmode', tourTop()) || tourQ('.cfoot .ctot', tourTop()),
    title: T('Où acheter la liste'),
    text: T('Dans « À racheter », choisis Par coffret, Le moins cher (chaque feutre chez le fournisseur le moins cher) ou Un fournisseur. La comparaison ajoute les frais de port de chacun, et le total reste en bas.') });
  A.push({ scene: 'home', el: () => tourQ('.bbar [data-act="hmenu"]'), ok: T('Terminer'),
    title: T('Retrouve-les dans le menu'),
    text: T('Menu ⋯ › Fournisseurs ouvre la liste. Les visites par thème se relancent depuis Menu ⋯ › Visites guidées.') });
  return A;
}
