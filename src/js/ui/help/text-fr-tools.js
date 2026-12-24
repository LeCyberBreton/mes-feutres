/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The user guide in French, part 2: colours, photos, notes and export.
 */

/**
 * The sections of the guide in French about colours: dot colours, the photo of a colouring page, notes, finding by colour and export.
 * @returns {Array<Array>} [icon, title, html, open?]
 */
function helpToolsFR() {
  const a = [];
  a.push(['palette', 'Les couleurs des pastilles', `
    <p>Beaucoup de pastilles ont déjà leur couleur, relevée sur des captures d’écran : elle est <b>approximative</b>. Les pastilles <b>grises en pointillés</b> n’ont pas encore de couleur : à toi de les définir.</p>
    <ul><li><b>Un seul feutre</b> : touche sa pastille, puis <b>Plus</b> et <b>Couleur</b>.</li>
    <li><b>Plusieurs d’affilée</b> : ouvre le coffret et touche <b>Définir</b> (ou ⋯ › Définir les couleurs). L’appli passe seule au numéro suivant.</li>
    <li><b>Avec une photo de ton encre</b> : ⋯ › <b>Mesurer ma gamme</b>. Colorie un petit aplat avec chaque feutre, sur du papier blanc, dans l’ordre des numéros, en colonne de haut en bas, puis photographie la feuille d’en haut, en pleine lumière. L’appli lit la couleur de l’encre ; tu vérifies les lignes signalées, puis tu enregistres (« Annuler » rattrape).</li></ul>
    <p>L’éditeur de couleur a trois onglets :</p>
    <ul><li><b>Palette</b> : touche la couleur la plus proche.</li>
    <li><b>Réglage fin</b> : trois curseurs (Teinte, Intensité, Luminosité) et des boutons − / + pour ajuster d’un cran. Tu peux aussi taper un code #RRGGBB.</li>
    <li><b>Photo</b> : choisis une photo de ta planche de couleurs (ou une capture d’écran) puis touche la couleur voulue. Zoome pour viser juste.</li></ul>
    <p class="tip">Pour une photo fidèle : lumière du jour, sans flash, appareil bien à plat.</p>`]);
  a.push(['camera', 'Trouver les feutres d’un coloriage', `
    <p>Beaucoup de coloriages ont une <b>palette de pastilles de couleur</b> imprimée au-dessus du dessin. Photographie-la : l’appli lit les couleurs et cherche, dans <b>tous tes coffrets</b>, les feutres qui s’en approchent le plus.</p>
    <ul><li>Dans <b>Accueil</b> (barre du bas), touche « Trouver les feutres d’un coloriage », puis prends ou choisis une photo (ou ⋯ › Photo d’un nuancier).</li>
    <li>Chaque pastille repérée reçoit un feutre proposé, avec son degré de ressemblance. Si le plus proche est <b>épuisé</b>, l’appli propose celui que tu as encore.</li>
    <li><b>⇄</b> choisit un autre feutre, <b>✕</b> retire une couleur, et toucher la photo ajoute une pastille oubliée.</li>
    <li><b>Lecture des couleurs</b>, sous le nom du projet : <b>Auto</b> prend le papier pour blanc et corrige la lampe et les ombres, <b>Manuelle</b> te laisse toucher une zone blanche de la photo, <b>Aucune</b> garde les couleurs de l’appareil. Pour une capture d’écran ou un PDF, choisis <b>Capture d’écran</b> : les couleurs sont exactes. Ces réglages ne sont possibles que tant que la photo est ouverte. Pour un projet fait avec <b>Ma photo mystère</b>, elle montre la palette numérotée du coloriage, et le coloriage vide s’affiche en haut du projet, prêt à être enregistré de nouveau.</li>
    <li><b>Quoi acheter ?</b> : quand des couleurs n’ont aucun feutre assez proche dans ta collection, une carte te le dit et propose les coffrets du catalogue qui les couvriraient (trois au plus, du type du projet). <b>Ajouter à la liste de courses</b> pour y penser, <b>Je l’ai</b> si tu l’as déjà.</li>
    <li>Quand deux feutres sont presque aussi proches, une ligne <b>Hésitation</b> apparaît : <b>Comparer</b> les montre côte à côte, en grand, avec leur écart.</li>
    <li><b>Type de feutres</b>, au-dessus de la liste : acryliques, alcool ou gel, jamais mélangés. L’appli commence par le type dont tu as le plus. Le type d’un produit se règle dans sa fiche (⋯ › Modifier le produit).</li>
    <li>Le projet est gardé avec son nom, ses notes, son état (en cours, terminé) et une miniature de la photo : touche-la pour l’agrandir. Les feutres épuisés sont déjà dans ta liste de courses.</li></ul>
    <p>Sur la fiche d’un feutre, sous <b>Plus</b>, <b>Couleurs proches</b> montre les voisins de sa couleur dans tous tes coffrets.</p>
    <p class="tip">Pour une lecture fidèle : lumière du jour, sans flash, page à plat. La photo est analysée sur ton téléphone, elle n’est envoyée nulle part.</p>`]);
  a.push(['palette', 'Ma photo mystère', `
    <p>Une photo devient une page numérotée à colorier avec tes feutres, prête à imprimer. Dans <b>Accueil</b>, touche <b>Transformer ma photo en coloriage</b>, puis choisis une photo.</p>
    <ul><li>La photo vient en premier, puis <b>Finesse</b> et <b>Nombre de couleurs</b> ; le reste (gammes, orientation, coloriage mystère, réserve) est replié sous <b>Plus d’options</b>, qui le résume en une ligne. Le bouton rond choisit la photo, puis <b>calcule la page</b>. Tes derniers réglages reviennent à la page suivante ; <b>Réglages par défaut</b> les efface.</li>
    <li><b>Redresser</b> : en <b>Libre</b>, fais glisser les 4 coins sur les bords de l’image ; en <b>A4 portrait</b> ou <b>A4 paysage</b>, cadre une zone aux proportions d’une feuille.</li>
    <li><b>Finesse</b> : de <b>Normal</b> à <b>Ultra</b>, de plus en plus de détails et des chiffres plus petits (prévois une loupe). <b>Vitrail</b> convient aux dessins à contours noirs. <b>Visages</b> repère les visages sur ton téléphone, leur réserve la plupart des couleurs et simplifie le décor ; l’iris, la pupille et les dents gardent leur propre feutre, et le petit rond sans numéro dans l’œil reste blanc : c’est le reflet qui rend le regard vivant. Pour une peau plus douce, coche plusieurs gammes : il y a alors plus de teintes chair. Plus le visage est grand sur la page, plus il est détaillé : recadre avec <b>Redresser</b>.</li>
    <li><b>De 6 à 99 couleurs</b> ; au-delà de 30, la légende passe sur une 2ᵉ page. Tu peux ne garder que les feutres que tu as en réserve.</li>
    <li><b>Coloriage mystère</b> : les zones sont découpées en cellules de 18 à 3 mm ; le dessin ne se devine qu’une fois colorié.</li>
    <li>Le calcul se fait sur ton téléphone, même sans connexion. L’écran reste allumé ; reste dans l’appli jusqu’à la fin. Si tu fermes la fenêtre, l’appli demande d’abord s’il faut arrêter le calcul.</li>
    <li><b>Traits</b> : au-dessus de la page, choisis la couleur des contours et des chiffres (trois beiges, trois gris), pour qu’ils se voient moins à travers le coloriage. Tu peux la changer plus tard, dans le projet.</li>
    <li><b>Zones blanches</b> : « Masquer les numéros des zones blanches » enlève les numéros des zones à laisser en papier ou à colorier avec un feutre blanc.</li>
    <li>Touche la page pour la voir en grand (<b>×2</b>, <b>×4</b>) et lire les plus petits chiffres avant d’imprimer.</li>
    <li>Le bouton rond (disquette) <b>enregistre le projet</b> et l’ouvre : tu y trouves <b>PDF</b>, <b>SVG</b>, <b>Légende</b> (au-delà de 30 couleurs) et les feutres à racheter (sur iPhone, « Enregistrer dans Fichiers »). La flèche ← revient aux réglages sans perdre la page : <b>Revenir au résultat</b> la retrouve, et après un nouveau calcul, <b>Autre résultat</b> passe de l’une à l’autre pour garder la meilleure.</li>
    <li><b>Vidéo</b>, sous la page calculée : ta photo devient une page numérotée, puis se colorie feutre après feutre, en douze secondes. Elle se fait sur ton téléphone ; garde l’appli à l’écran, puis <b>Partager</b> ou <b>Enregistrer la vidéo</b>. Fais-la avant d’enregistrer le projet, qui ne garde pas la photo. Elle montre la solution. Le bouton n’apparaît pas si ton navigateur ne sait pas fabriquer de vidéo.</li>
    <li><b>Solution</b> montre le dessin colorié, après une question ; <b>Afficher les numéros des zones</b> les écrit sur les couleurs, en noir ou en blanc pour rester lisibles (touche l’image pour zoomer). Les contours et les numéros peuvent aussi être masqués.</li></ul>
    <p>Pendant le coloriage, <b>coche les numéros</b> dans le projet (touche le numéro) ; <b>À la table</b> montre les feutres en gros, dans l’ordre des coffrets. L’écran reste allumé tant que le coloriage ou sa solution est affiché. Le bouton de partage en haut du projet en fait une image à envoyer.</p>
    <p class="tip">Le coloriage complet d’un projet reste sur cet appareil : il n’est pas dans la sauvegarde.</p>`]);
  a.push(['bag', 'Gammes, tailles et fournisseurs', `
    <p>Un coloriage peut combiner <b>plusieurs gammes</b> (acryliques, gel pens, alcool…) : coche-les sur la carte « Gammes à combiner » d’un projet ou d’une page A4. Le <b>pailleté</b> n’est jamais choisi tout seul ; avec « Pailleté en touches », le bouton ⇄ d’une ligne propose aussi des pailletés proches.</p>
    <ul><li><b>Par couleur</b> prend le feutre le plus proche ; <b>Par taille</b> met une gamme sur les petites zones (le gel) et une autre sur les grandes. Pour un projet, ajoute la photo du coloriage en entier : la taille des zones est <b>estimée</b> et se corrige ligne par ligne. Sur une page A4, les tailles sont exactes : après le calcul, les petites zones sont hachurées sur la page, le seuil se règle sans refaire le calcul, puis tu valides avec <b>✓</b> avant d’enregistrer.</li>
    <li>Le <b>type d’un coffret</b> (standard, pailleté, métallisé, fluo, pastel, ou le tien) se règle dans sa fiche.</li>
    <li><b>Fournisseurs</b> (⋯ › Fournisseurs) : tes boutiques, avec frais de port et port offert. Chaque feutre y a un prix et un lien. Dans « Courses », <b>Le moins cher</b> cherche le <b>meilleur total</b>, port compris ; <b>Un seul fournisseur</b> achète tout au même endroit. Sur la fiche d’un feutre, <b>Vendu ici</b> se décoche chez un fournisseur qui ne le vend pas.</li></ul>
    <p class="tip">Des visites guidées par thème l’expliquent en images : ⋯ › Visites guidées.</p>`]);
  a.push(['star', 'Notes et favoris', `
    <p>Sur la fiche d’un feutre, sous <b>Plus</b> :</p>
    <ul><li><b>Favori</b> : met une étoile ★ sur sa pastille. Retrouve-les avec le bouton <b>Favoris</b> d’un coffret, ou avec ⋯ › <b>Mes favoris</b> pour tous les coffrets.</li>
    <li><b>Note</b> : écris ce que tu veux (« parfait pour les ciels », « à racheter chez… »). Elle s’enregistre toute seule. Le bouton <b>Avec note</b> et la recherche la retrouvent.</li></ul>`]);
  a.push(['palette', 'Trouver par couleur', `
    <p>Sur l’accueil, touche la <b>palette</b> à côté de la recherche (ou ⋯ › Trouver par couleur).</p>
    <ul><li>Choisis une couleur : dans la <b>palette</b>, avec le <b>réglage fin</b>, en tapant un code #RRGGBB, ou sur une <b>photo</b> (une fleur, un tissu, une image…).</li>
    <li>Les feutres de <b>tous tes coffrets</b> s’affichent du plus proche au plus éloigné, avec leur degré de ressemblance.</li>
    <li><b>Seulement ceux que j’ai</b> écarte les feutres épuisés.</li>
    <li><b>Par gamme</b> montre le feutre le plus proche de chaque gamme (GuangNa, Flysea…) : l’équivalent de la couleur, d’une marque à l’autre. Des boutons règlent la ressemblance voulue, ce que tu as ou non, et le type de feutres.</li></ul>`]);
  a.push(['down', 'Exporter son nuancier', `
    <p>⋯ › <b>Exporter le nuancier</b> (ou ⋯ › Exporter ce coffret, dans un coffret) crée :</p>
    <ul><li>un <b>PDF à imprimer</b> : chaque coffret en pastilles de couleur numérotées, les feutres épuisés barrés ;</li>
    <li>un fichier <b>CSV</b> pour un tableur : couleur, réserve, épuisé, à acheter, favori et note de chaque feutre.</li></ul>`]);
  return a;
}
