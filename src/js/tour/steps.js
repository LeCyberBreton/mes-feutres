/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The steps of the tour: which scene, which control, which text.
 */

/**
 * The dot the tour talks about: one with a small sign on it if there is one, and never an épuisé
 * one.
 * @returns {?Element}
 */
function tourDot() {
  const L = layers[0], root = L && L.kind === 'product' ? L.el : document;
  const all = $$('.dotb[data-act="mk"]', root), ok = all.filter(b => !$('.dot.out', b));
  return ok.find(b => $('.br', b)) || ok[0] || all[0] || null;
}

/**
 * The steps of a tour: the scene the app must be in, the real control to outline, the title and the text.
 * @param {string} [theme] - "a4", "ranges" or "shop" for a tour on one theme; the first discovery otherwise
 * @returns {Array<Object>}
 */
function tourSteps(theme) {
  const by = { a4: tourStepsA4, ranges: tourStepsRanges, shop: tourStepsShop };
  return by[theme] ? by[theme]() : tourStepsMain();
}

/**
 * The steps of the first tour, the discovery of the app (a minute).
 * @returns {Array<Object>}
 */
function tourStepsMain() {
  const local = STANDALONE || mode === 'local';
  const card = tourQ('.pcard'), P = card && M.pmap[card.dataset.pid];
  const hasDot = !!(P && P.sets[0] && P.sets[0].list.length);
  const A = [];
  A.push({ scene: 'home', ok: T('Commencer'),
    title: T('Bienvenue dans Mes feutres'),
    text: T('Ton carnet de feutres de coloriage : numéros, couleurs, réserve et courses. Cette visite dure une minute et ne modifie rien.') });
  A.push({ scene: 'home', el: () => tourQ('.homesearch'),
    title: T('Retrouve un feutre'),
    text: T('Tape un numéro, une couleur (« bleu ») ou un mot de tes notes : la recherche parcourt tous tes coffrets. La palette, à droite, classe tes feutres selon une couleur choisie ou photographiée.') });
  A.push({ scene: 'home', el: () => tourQ('[data-r="tiles"]'),
    title: T('Ton stock d’un coup d’œil'),
    text: T('Épuisés, en réserve, à racheter : ces trois pastilles comptent tous tes coffrets. Touches-en une pour voir la liste.') });
  A.push({ scene: 'home', el: () => tourQ('.bbar .scan'),
    title: T('Scanner un coloriage'),
    text: T('Photographie la palette imprimée sur ta page, ou choisis une capture d’écran ou un PDF. L’appli corrige la lumière toute seule, lit les couleurs et cherche les feutres les plus proches dans tous tes coffrets.') });
  if (card) A.push({ scene: 'home', el: () => tourQ('.pcard'),
    title: T('Un produit, ses coffrets'),
    text: T('Touche une carte pour voir toutes les pastilles de ses coffrets. La visite en ouvre une pour toi.') });
  if (hasDot) {
    A.push({ scene: 'product', el: tourDot,
      title: T('Une pastille, un feutre'),
      text: T('Elle porte la couleur et le numéro du capuchon. Le rond chiffré compte tes exemplaires en réserve, la croix signale un feutre épuisé, le sac un achat prévu et l’étoile un favori.') });
    A.push({ scene: 'marker', el: () => tourQ('.cardbox', tourTop()),
      title: T('Note ton stock'),
      text: T('Avec − et +, compte tes exemplaires en réserve. « Acheter plus tard » l’ajoute à tes courses, « Favori » lui met une étoile, « Couleur » corrige sa teinte.') });
    A.push({ scene: 'marker', el: () => tourQ('.pad .btn', tourTop()),
      title: T('Plus un seul feutre ?'),
      text: T('« Je ne l’ai plus » le marque épuisé et l’ajoute à ta liste de courses. L’appli propose aussitôt des remplaçants proches que tu as encore.') });
    A.push({ scene: 'marker', el: () => tourQ('.notebox', tourTop()),
      title: T('Une note par feutre'),
      text: T('Écris ce que tu veux : elle s’enregistre toute seule et la recherche la retrouve. Dessous, « Couleurs proches » montre ses voisins dans tous tes coffrets.') });
  }
  A.push({ scene: 'home', el: () => tourQ('.seg [data-k="pro"]'),
    title: T('Une photo, une page à colorier'),
    text: T('Dans l’onglet Projets, « Page A4 » transforme une photo en page numérotée prête à imprimer, avec tes feutres : plusieurs gammes sur une page, gel pour les petites zones et acrylique pour les grandes, et une solution cachée derrière un petit calcul. Des visites par thème l’expliquent (menu ⋯ › Visites guidées).') });
  A.push({ scene: 'home', el: () => tourQ('.bbar [data-k="cart"]'),
    title: T('Ta liste de courses'),
    text: T('Les feutres épuisés et ceux à racheter s’y retrouvent, avec quantité, prix et lien. « Acheté » remet ta réserve à jour, et tu peux partager la liste.') });
  A.push({ scene: 'home', el: () => tourQ('.bbar [data-act="hmenu"]'), ok: T('Terminer'),
    title: T('Le reste se trouve dans Menu'),
    text: T('Exporter ton nuancier en PDF ou CSV, tes fournisseurs et leurs prix, sauvegarder tes données, changer de thème ou de langue, relancer les visites guidées. Le bouton ? ouvre la notice complète.') + (local ? ' ' + T('Sans compte : tes données restent sur ton appareil.') : '') });
  return A;
}
