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
  a.push(['spark', 'Nouveautés de la version 2.32', `
    <ul>${STANDALONE ? '<li><b>Installer l’appli sur ton téléphone</b> : l’écran d’accueil te le propose, avec les étapes de ton téléphone ; elles restent dans ⋯ › Installer l’application.</li>' : ''}
    <li><b>Page A4</b> : <b>Créer un projet</b> est en haut du résultat ; fermer sans l’avoir créé demande d’abord s’il faut enregistrer.</li>
    <li><b>L’appli change d’adresse</b> : <b>mes-feutres.lecyberbreton.workers.dev</b>. Ton carnet est lié à l’adresse : à l’ancienne, fais une sauvegarde (⋯ › Sauvegarde et restauration), puis restaure-la à la nouvelle. Les pages A4 gardées avec un projet ne sont pas dans la sauvegarde.</li>
    <li><b>La page A4 se calcule plus vite</b>, à l’identique : environ un tiers de temps en moins en Précis et en Ultra, et deux fois moins encore pour un nouveau calcul où seuls le nombre de couleurs ou les feutres changent.</li>
    <li><b>Le calcul de la page A4 ne bloque plus l’écran</b> : il tourne à part, le bouton <b>Interrompre le calcul</b> répond tout de suite, l’écran reste allumé pendant le calcul, et si le téléphone s’est quand même mis en veille, le calcul repart tout seul au retour.</li>
    <li><b>Finesse Ultra</b> : après <b>Précis</b>, la page A4 la plus détaillée, avec de très petites zones et de très petits chiffres ; colorie-la avec une loupe. La finesse va maintenant de <b>Normal</b> à <b>Ultra</b> (<b>Rapide</b> n’est plus proposé), puis <b>Vitrail</b>.</li>
    <li><b>Précis garde mieux les détails</b> : un manche de guitare ne devient plus une tache blanche, les reflets sont mieux lissés et les couleurs sombres mieux séparées.</li>
    <li><b>Le calcul dit ce qu’il fait</b> : sous « étape 3 sur 10 », le nom de l’étape (choix des feutres, tracé des contours…).</li>
    <li><b>Voir la solution sans les contours</b> : dans la solution d’une page A4, l’interrupteur <b>Masquer les contours et les numéros</b> ne garde que le dessin colorié ; « Enregistrer la solution » enregistre ce qui est affiché.</li>
    <li><b>Redresser au format A4</b> : en redressant la photo, choisis <b>A4 portrait</b> ou <b>A4 paysage</b>. La zone garde alors les proportions d’une feuille A4 : fais-la glisser pour la déplacer, tire un coin pour l’agrandir ou la réduire (il suit la diagonale). La page prend l’orientation choisie.</li>
    <li><b>Une seule barre, en bas</b> : <b>Projets</b>, <b>Collection</b>, <b>À racheter</b> et <b>Menu</b>, avec le nombre de projets, de coffrets et de feutres à racheter. Les onglets du haut et le bouton Scanner disparaissent.</li>
    <li><b>Le bouton image de Projets</b> charge une image ou une photo, puis propose de trouver ses feutres ou d’en faire une page A4.</li>
    <li><b>Redresser une photo verticale</b> sans faire défiler : la photo s’ajuste à l’écran et les boutons restent visibles.</li>
    <li><b>La liste d’achat par fournisseur</b> : en haut de « À racheter », trois choix, et une phrase dessous qui dit ce que fait celui qui est pris. <b>Prix des coffrets</b> prend le prix donné à chaque coffret dans la liste. <b>Le moins cher</b> répartit les feutres entre tes fournisseurs pour payer le moins possible, <b>frais de port</b> compris (huit fournisseurs essayés au plus) ; dans la comparaison, « Le moins cher de chaque feutre » ne compte pas le port. <b>Un seul fournisseur</b> achète tout au même endroit. Le total est toujours affiché en bas, avec le détail par fournisseur ; un bouton d’échange change le fournisseur d’un feutre ; chaque fournisseur a « Copier » et « Tout acheté ». Sur la fiche d’un feutre, décoche <b>Vendu ici</b> chez un fournisseur qui ne le vend pas.</li>
    <li><b>Plusieurs gammes sur un coloriage</b> : coche acryliques, gel pens, alcool… pour les combiner sur une page A4 ou dans un projet. Le <b>pailleté</b> n’est jamais choisi tout seul ; avec <b>Pailleté en touches</b>, tu remplaces toi-même un feutre par un pailleté.</li>
    <li><b>Par couleur ou par taille</b> : le feutre le plus proche de chaque couleur, ou une gamme pour les petites zones (le gel) et une autre pour les grandes (l’acrylique). Sur une page A4, le dessin entier s’affiche avec les petites zones hachurées et le seuil se règle sans refaire le calcul ; sur un projet, ajoute la photo du coloriage en entier.</li>
    <li><b>Types de coffret</b> (standard, pailleté, métallisé, fluo, pastel, ou le tien) dans la fiche d’un coffret.</li>
    <li><b>Fournisseurs</b> (Menu ⋯ › Fournisseurs) : une liste à toi, distincte des marques ; sur chaque feutre, un prix et un lien par fournisseur, le meilleur prix signalé, et « Même prix pour tout le coffret ».</li>
    <li><b>Visites guidées par thème</b> : Menu ⋯ › Visites guidées, la page A4, les gammes et les tailles, les fournisseurs.</li>
    <li><b>À propos</b> : les notes de version et un lien pour signaler un problème. Rappel : les pages A4 gardées avec un projet ne sont pas dans la sauvegarde.</li>
    <li><b>Voir la solution</b> d’une page A4 : le dessin déjà colorié, protégé par une question et un petit calcul pour ne pas gâcher la surprise ; les contours et les numéros peuvent être masqués.</li>
    <li><b>Enregistrer sur le téléphone</b> : le PDF et le SVG de la page A4 sont téléchargés sur le téléphone (sur iPhone, choisis « Enregistrer dans Fichiers »).</li>
    <li><b>Un projet de page A4 s’ouvre sur le coloriage vide</b>, à agrandir ou à enregistrer de nouveau ; <b>Lecture des couleurs</b> montre la palette numérotée de la page.</li>
    <li><b>Précis, plus fidèle</b> : les traits fins et clairs (liseré, frettes) sont gardés comme zones à laisser en blanc, et les angles restent nets. Le calcul est un peu plus long.</li>
    <li><b>De 6 à 99 couleurs</b> pour la page A4 (6, 10, 20, 30, 50, 70 ou 99) : plus fidèle avec une grande gamme, ou plus difficile à colorier. Jusqu’à 30, la légende se place là où elle laisse le plus de place au dessin ; au-delà, elle passe sur une 2ᵉ page du PDF (et dans un second SVG), sauf si la photo en donne moins et laisse de la place.</li>
    <li><b>Page A4 plus fidèle</b> : la finesse <b>Précis</b> fait beaucoup de petites zones, toutes numérotées ; <b>Vitrail</b> transforme les plombs d’un vitrail ou d’un dessin à contours noirs en zones à colorier avec ton feutre le plus foncé.</li>
    <li><b>Coloriage mystère</b> : chaque zone est découpée en cellules de 18, 13, 9, 6, 4 ou 3 mm ; le dessin n’apparaît qu’une fois colorié. Avec les plus petites, les chiffres descendent vers 1,3 mm : colorie avec une loupe et un bon éclairage.</li>
    <li><b>Redresser la photo</b> : en mode <b>Libre</b>, fais glisser les 4 coins sur les bords de l’image, ils sont trouvés tout seuls sur un fond uni ; en <b>A4 portrait</b> ou <b>A4 paysage</b>, tu cadres une zone aux proportions d’une feuille A4.</li>
    <li><b>Page A4 à colorier</b> : dans <b>Projets</b>, touche le bouton image puis « Page A4 à colorier » pour transformer une photo en page numérotée prête à imprimer (PDF ou SVG), avec les feutres de ta collection. Le calcul se fait sur ton téléphone, hors connexion.</li>
    <li>Tu peux choisir l’orientation, la finesse, le nombre de couleurs, et ne garder que les feutres que tu as en réserve.</li>
    <li><b>Créer un projet</b> garde la liste des feutres utilisés.</li></ul>`]);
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
