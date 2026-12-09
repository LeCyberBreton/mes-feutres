/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The user guide in French, part 1: the app, what is new, searching, stock and shopping list.
 */

/**
 * The first sections of the guide in French: the app, what is new, searching, the stock and the shopping list.
 * @param {boolean} local - true when the data stays on this device
 * @returns {Array<Array>} [icon, title, html, open?]
 */
function helpStartFR(local) {
  const a = [];
  a.push(['book', 'À quoi sert cette appli ?', `
    <p><b>Mes feutres</b> est ton carnet de feutres de coloriage : gratuit, sans compte, sans publicité. Chaque coffret (GuangNa, Flysea, Languo, Chen Rui…) est rangé avec tous ses numéros, sous forme de pastilles de la couleur du feutre.</p>
    <p>Pour chaque numéro, tu notes combien d’exemplaires tu as <b>en réserve</b>, s’il est <b>épuisé</b> (tu ne l’as plus) et si tu veux le <b>racheter</b>. Une photo de coloriage te dit quels feutres de ta collection s’en approchent le plus.</p>${local ? '\n    <p>Tes données restent <b>sur cet appareil</b> : rien n’est envoyé, rien n’est suivi.</p>' : ''}${legendHTML()}`, true]);
  a.push(['spark', 'Nouveautés de la version 2.35', `
    <ul>
    <li><b>Page A4 : traits beige ou gris</b> (beige moyen au départ) pour que contours et chiffres se voient moins à travers le coloriage ; la couleur se change aussi dans le projet, PDF et SVG compris.</li>
    <li><b>Enregistrer</b> : un bouton rond (disquette) en bas à droite enregistre le projet et l’ouvre ; PDF, SVG, Légende et Solution sont des boutons courts dans le projet, les feutres à racheter en haut.</li>
    <li><b>Par taille</b> : le seuil se règle après le calcul, les petites zones hachurées sur la page elle-même (la surprise reste entière), puis <b>✓</b> pour valider.</li>
    <li>Touche la page pour la voir en grand, ×2 ou ×4.</li></ul>
    <p>Versions précédentes : en bas de cette aide, <b>À propos et licence</b> › <b>Notes de version</b>.</p>`]);
  a.push(['search', 'Retrouver un feutre', `
    <p>Sur l’accueil, touche un coffret pour l’ouvrir. Dans la barre de recherche, tape un <b>numéro</b> (ex. 612), une <b>couleur</b> (ex. « bleu ») ou un mot de tes <b>notes</b>.</p>
    <ul><li>Les boutons <b>Tous · Épuisés · En réserve · À acheter</b> (et <b>Favoris</b>, <b>Avec note</b> quand il y en a) filtrent la liste.</li>
    <li><b>Couleur</b> ne garde qu’une famille : rouge, bleu, beige…</li>
    <li><b>Teinte</b> range les pastilles par couleur.</li>
    <li>Les trois pastilles sous le titre montrent d’un coup tous les feutres épuisés, en réserve ou à racheter, tous coffrets confondus.</li></ul>`]);
  a.push(['layers', 'Noter son stock', `
    <p>Touche une pastille pour ouvrir sa fiche :</p>
    <ul><li><b>En réserve</b> : les boutons − et + comptent tes exemplaires de rechange.</li>
    <li><b>Je ne l’ai plus</b> : le feutre est marqué épuisé (pastille pâle avec une croix). « Je l’ai de nouveau » annule.</li>
    <li><b>Acheter plus tard</b> : l’ajoute à ta liste de courses.</li>
    <li><b>Précédent / Suivant</b> : passe au numéro voisin sans fermer la fiche.</li></ul>`]);
  a.push(['bag', 'Liste de courses', `
    <p><b>À racheter</b>, dans la barre du bas, rassemble les feutres épuisés et ceux marqués « acheter plus tard ».</p>
    <ul><li><b>− / +</b> : la quantité à racheter de chaque feutre.</li>
    <li><b>Coffrets à acheter</b> : ceux que tu ajoutes depuis « Quoi acheter ? » ou depuis une proposition de feutre sont aussi dans la liste, et dans la liste partagée.</li>
    <li><b>Acheté</b> : le feutre sort de la liste et ta réserve augmente de la quantité achetée. <b>Tout acheté</b> en fait autant pour un coffret entier. « Annuler » rattrape une erreur.</li>
    <li><b>Prix et lien</b>, sous le nom du coffret : note le prix d’un feutre et l’adresse de la page où tu le rachètes. Le total de la liste se calcule tout seul, et le lien s’ouvre d’un toucher.</li>
    <li><b>Partager</b> ou <b>Copier</b> : la liste complète (quantités, prix, liens) à envoyer par message ou à emporter en magasin.</li></ul>`]);
  return a;
}
