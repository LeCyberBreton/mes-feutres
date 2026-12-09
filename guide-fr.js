window.__HELP_FR=function(STANDALONE,legendHTML){
const helpSectionsFR = local => [].concat(helpStartFR(local), helpToolsFR(), helpMoreFR(local));

function helpStartFR(local) {
const a = [];
a.push(['book', 'À quoi sert cette appli ?', `
    <p><b>Mes feutres</b> est ton carnet de feutres de coloriage : gratuit, sans compte, sans publicité. Chaque coffret (GuangNa, Flysea, Languo, Chen Rui…) est rangé avec tous ses numéros, sous forme de pastilles de la couleur du feutre.</p>
    <p>Pour chaque numéro, tu notes combien d’exemplaires tu as <b>en réserve</b>, s’il est <b>épuisé</b> (tu ne l’as plus) et si tu veux le <b>racheter</b>. Une photo de coloriage te dit quels feutres de ta collection s’en approchent le plus.</p>${local ? '\n    <p>Tes données restent <b>sur cet appareil</b> : rien n’est envoyé, rien n’est suivi.</p>' : ''}${legendHTML()}`, true]);
a.push(['spark', 'Nouveautés de la version 2.37', `
    <ul>
    <li><b>Coche les numéros coloriés</b> dans un projet : touche le numéro (ou le rond) d’une ligne. Les couleurs qui restent passent en tête, une barre montre l’avancement, et quand tout est colorié, <b>Marquer terminé</b> range le projet.</li>
    <li><b>À la table</b> : les feutres du projet en gros caractères, dans l’ordre des coffrets, à cocher au fil du coloriage ; l’écran reste allumé.</li>
    <li>L’aide se charge à part sur le site (la page est plus légère) et reste disponible hors connexion.</li></ul>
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

function helpToolsFR() {
const a = [];
a.push(['palette', 'Les couleurs des pastilles', `
    <p>Beaucoup de pastilles ont déjà leur couleur, relevée sur des captures d’écran : elle est <b>approximative</b>. Les pastilles <b>grises en pointillés</b> n’ont pas encore de couleur : à toi de les définir.</p>
    <ul><li><b>Un seul feutre</b> : touche sa pastille, puis <b>Couleur</b>.</li>
    <li><b>Plusieurs d’affilée</b> : ouvre le coffret et touche <b>Définir</b> (ou ⋯ › Définir les couleurs). L’appli passe seule au numéro suivant.</li>
    <li><b>Avec une photo de ton encre</b> : ⋯ › <b>Mesurer ma gamme</b>. Colorie un petit aplat avec chaque feutre, sur du papier blanc, dans l’ordre des numéros, en colonne de haut en bas, puis photographie la feuille d’en haut, en pleine lumière. L’appli lit la couleur de l’encre ; tu vérifies les lignes signalées, puis tu enregistres (« Annuler » rattrape).</li></ul>
    <p>L’éditeur de couleur a trois onglets :</p>
    <ul><li><b>Palette</b> : touche la couleur la plus proche.</li>
    <li><b>Réglage fin</b> : trois curseurs (Teinte, Intensité, Luminosité) et des boutons − / + pour ajuster d’un cran. Tu peux aussi taper un code #RRGGBB.</li>
    <li><b>Photo</b> : choisis une photo de ta planche de couleurs (ou une capture d’écran) puis touche la couleur voulue. Zoome pour viser juste.</li></ul>
    <p class="tip">Pour une photo fidèle : lumière du jour, sans flash, appareil bien à plat.</p>`]);
a.push(['camera', 'Trouver les feutres d’un coloriage', `
    <p>Beaucoup de coloriages ont une <b>palette de pastilles de couleur</b> imprimée au-dessus du dessin. Photographie-la : l’appli lit les couleurs et cherche, dans <b>tous tes coffrets</b>, les feutres qui s’en approchent le plus.</p>
    <ul><li>Dans <b>Projets</b> (barre du bas), touche le bouton image, prends ou choisis une photo, puis « Trouver les feutres d’un coloriage » (ou ⋯ › Photo d’un nuancier).</li>
    <li>Chaque pastille repérée reçoit un feutre proposé, avec son degré de ressemblance. Si le plus proche est <b>épuisé</b>, l’appli propose celui que tu as encore.</li>
    <li><b>⇄</b> choisit un autre feutre, <b>✕</b> retire une couleur, et toucher la photo ajoute une pastille oubliée.</li>
    <li><b>Lecture des couleurs</b>, sous le nom du projet : <b>Auto</b> prend le papier pour blanc et corrige la lampe et les ombres, <b>Manuelle</b> te laisse toucher une zone blanche de la photo, <b>Aucune</b> garde les couleurs de l’appareil. Pour une capture d’écran ou un PDF, choisis <b>Capture d’écran</b> : les couleurs sont exactes. Ces réglages ne sont possibles que tant que la photo est ouverte. Pour un projet fait depuis une <b>Page A4</b>, elle montre la palette numérotée du coloriage, et le coloriage vide s’affiche en haut du projet, prêt à être enregistré de nouveau.</li>
    <li><b>Quoi acheter ?</b> : quand des couleurs n’ont aucun feutre assez proche dans ta collection, une carte te le dit et propose les coffrets du catalogue qui les couvriraient (trois au plus, du type du projet). <b>Ajouter à la liste de courses</b> pour y penser, <b>Je l’ai</b> si tu l’as déjà.</li>
    <li>Quand deux feutres sont presque aussi proches, une ligne <b>Hésitation</b> apparaît : <b>Comparer</b> les montre côte à côte, en grand, avec leur écart.</li>
    <li><b>Type de feutres</b>, au-dessus de la liste : acryliques, alcool ou gel, jamais mélangés. L’appli commence par le type dont tu as le plus. Le type d’un produit se règle dans sa fiche (⋯ › Modifier le produit).</li>
    <li>Le projet est gardé avec son nom, ses notes, son état (en cours, terminé) et une miniature de la photo : touche-la pour l’agrandir. Les feutres épuisés sont déjà dans ta liste de courses.</li></ul>
    <p>Sur la fiche d’un feutre, <b>Couleurs proches</b> montre les voisins de sa couleur dans tous tes coffrets.</p>
    <p class="tip">Pour une lecture fidèle : lumière du jour, sans flash, page à plat. La photo est analysée sur ton téléphone, elle n’est envoyée nulle part.</p>`]);
a.push(['palette', 'Page A4 à colorier', `
    <p>Une photo devient une page numérotée à colorier avec tes feutres, prête à imprimer. Dans <b>Projets</b>, touche le bouton image, choisis une photo, puis <b>Page A4 à colorier</b>.</p>
    <ul><li>La photo vient en premier, puis <b>Finesse</b> et <b>Nombre de couleurs</b> ; le reste (gammes, orientation, coloriage mystère, réserve) est replié sous <b>Plus d’options</b>, qui le résume en une ligne. Le bouton rond choisit la photo, puis <b>calcule la page</b>. Tes derniers réglages reviennent à la page suivante ; <b>Réglages par défaut</b> les efface.</li>
    <li><b>Redresser</b> : en <b>Libre</b>, fais glisser les 4 coins sur les bords de l’image ; en <b>A4 portrait</b> ou <b>A4 paysage</b>, cadre une zone aux proportions d’une feuille.</li>
    <li><b>Finesse</b> : de <b>Normal</b> à <b>Ultra</b>, de plus en plus de détails et des chiffres plus petits (prévois une loupe). <b>Vitrail</b> convient aux dessins à contours noirs.</li>
    <li><b>De 6 à 99 couleurs</b> ; au-delà de 30, la légende passe sur une 2ᵉ page. Tu peux ne garder que les feutres que tu as en réserve.</li>
    <li><b>Coloriage mystère</b> : les zones sont découpées en cellules de 18 à 3 mm ; le dessin ne se devine qu’une fois colorié.</li>
    <li>Le calcul se fait sur ton téléphone, même sans connexion.</li>
    <li><b>Traits</b> : au-dessus de la page, choisis la couleur des contours et des chiffres (trois beiges, trois gris), pour qu’ils se voient moins à travers le coloriage. Tu peux la changer plus tard, dans le projet.</li>
    <li>Touche la page pour la voir en grand (<b>×2</b>, <b>×4</b>) et lire les plus petits chiffres avant d’imprimer.</li>
    <li>Le bouton rond (disquette) <b>enregistre le projet</b> et l’ouvre : tu y trouves <b>PDF</b>, <b>SVG</b>, <b>Légende</b> (au-delà de 30 couleurs) et les feutres à racheter (sur iPhone, « Enregistrer dans Fichiers »). La flèche ← revient aux réglages sans perdre la page : <b>Revenir au résultat</b> la retrouve, et après un nouveau calcul, <b>Autre résultat</b> passe de l’une à l’autre pour garder la meilleure.</li>
    <li><b>Solution</b> montre le dessin colorié, après une question et un petit calcul ; les contours et les numéros peuvent être masqués.</li></ul>
    <p>Pendant le coloriage, <b>coche les numéros</b> dans le projet (touche le numéro) ; <b>À la table</b> montre les feutres en gros, dans l’ordre des coffrets.</p>
    <p class="tip">Le coloriage complet d’un projet reste sur cet appareil : il n’est pas dans la sauvegarde.</p>`]);
a.push(['bag', 'Gammes, tailles et fournisseurs', `
    <p>Un coloriage peut combiner <b>plusieurs gammes</b> (acryliques, gel pens, alcool…) : coche-les sur la carte « Gammes à combiner » d’un projet ou d’une page A4. Le <b>pailleté</b> n’est jamais choisi tout seul ; avec « Pailleté en touches », le bouton ⇄ d’une ligne propose aussi des pailletés proches.</p>
    <ul><li><b>Par couleur</b> prend le feutre le plus proche ; <b>Par taille</b> met une gamme sur les petites zones (le gel) et une autre sur les grandes. Pour un projet, ajoute la photo du coloriage en entier : la taille des zones est <b>estimée</b> et se corrige ligne par ligne. Sur une page A4, les tailles sont exactes : après le calcul, les petites zones sont hachurées sur la page, le seuil se règle sans refaire le calcul, puis tu valides avec <b>✓</b> avant d’enregistrer.</li>
    <li>Le <b>type d’un coffret</b> (standard, pailleté, métallisé, fluo, pastel, ou le tien) se règle dans sa fiche.</li>
    <li><b>Fournisseurs</b> (⋯ › Fournisseurs) : tes boutiques, avec frais de port et port offert. Chaque feutre y a un prix et un lien. Dans « À racheter », <b>Le moins cher</b> cherche le <b>meilleur total</b>, port compris ; <b>Un seul fournisseur</b> achète tout au même endroit. Sur la fiche d’un feutre, <b>Vendu ici</b> se décoche chez un fournisseur qui ne le vend pas.</li></ul>
    <p class="tip">Des visites guidées par thème l’expliquent en images : ⋯ › Visites guidées.</p>`]);
a.push(['star', 'Notes et favoris', `
    <p>Sur la fiche d’un feutre :</p>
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

function helpMoreFR(local) {
const a = [];
a.push(['moon', 'Gestes, thème et raccourcis', `
    <ul><li><b>Appui long</b> sur une pastille (ou clic droit sur un ordinateur) : réserve +1 / −1, épuisé, courses, favori, sans ouvrir la fiche.</li>
    <li>⋯ › <b>Thème</b> : néon (noir, couleurs fluo), clair ou automatique (comme le téléphone). Ce réglage ne concerne que cet appareil.</li>
    <li>Sur un ordinateur : la touche <b>/</b> place le curseur dans la recherche, et les flèches ← → passent d’un feutre à l’autre.</li>${STANDALONE ? '\n    <li>Une fois l’appli installée sur Android, un appui long sur son icône propose des raccourcis : À racheter, Épuisés, Couleur, Recherche.</li>' : ''}</ul>`]);
a.push(['plus', 'Ajouter ou modifier un coffret', `
    <p>Le bouton <b>+</b> (en bas à droite) ajoute un coffret : indique la marque, le produit, le nom du coffret et les numéros qui figurent sur les capuchons. Écris-les ainsi :</p>
    <ul><li><b>1-120</b> : de 1 à 120</li><li><b>001-010, 013-188</b> : avec des trous</li><li><b>5, 8, 12</b> : une liste précise</li></ul>
    <p>Dans un coffret, ⋯ › <b>Modifier ce coffret</b> change les numéros. Sur la fiche d’une pastille, <b>Retirer ce numéro du coffret</b> masque un numéro qui n’existe pas.</p>
    <p><b>Supprimer un coffret</b> : ⋯ › Supprimer ce coffret, puis coche la case de confirmation avant de valider. Rien n’est perdu : ⋯ › <b>Coffrets supprimés</b> le remet, avec ses réserves, ses favoris et ses notes. Un coffret supprimé n’est plus proposé pour tes projets, et « Quoi acheter ? » peut le suggérer.</p>`]);
a.push(['save', 'Sauvegarder ses données', local ? `
    <p>Tes données sont enregistrées <b>sur ce téléphone</b>, dans le navigateur. Si tu changes de téléphone ou si tu effaces les données du navigateur, elles disparaissent.</p>
    <p>Fais une sauvegarde de temps en temps : ⋯ › <b>Sauvegarde et restauration</b>, puis enregistre le fichier (ou envoie-le-toi par message ou par e-mail).</p>
    <p>Pour restaurer, par exemple sur un nouveau téléphone : ouvre l’appli, ⋯ › Sauvegarde et restauration › <b>Choisir un fichier</b>.</p>
    <p>Pour <b>réunir deux appareils</b> (le tien et celui d’une autre personne, par exemple), ouvre la sauvegarde de l’autre : l’appli propose d’<b>ajouter ce qui manque</b> sans toucher à tes données, ou de laisser la sauvegarde l’emporter. « Annuler » reste possible ensuite.</p>` : `
    <p>Tes données sont enregistrées dans ton espace Claude : elles suivent ton compte, sur tous tes appareils.</p>
    <p>Tu peux aussi exporter une copie : ⋯ › <b>Sauvegarde et restauration</b>.</p>
    <p>Pour <b>réunir</b> la sauvegarde d’une autre personne avec tes données, ouvre-la au même endroit : l’appli propose d’<b>ajouter ce qui manque</b> sans toucher à tes données, ou de laisser la sauvegarde l’emporter.</p>`]);
if (STANDALONE) a.push(['share', 'Installer comme une appli', `
    <p>Pour l’avoir sur l’écran d’accueil, comme une vraie appli, ouvre ⋯ › <b>Installer l’application</b> : les étapes de ton téléphone s’affichent. En résumé :</p>
    <ul><li><b>iPhone (Safari)</b> : touche le bouton Partager, puis <b>Sur l’écran d’accueil</b>.</li>
    <li><b>Android (Chrome)</b> : touche le menu ⋮, puis <b>Installer l’application</b> (ou <b>Ajouter à l’écran d’accueil</b>).</li></ul>
    <p>Quand une nouvelle version est disponible, un bandeau en haut de l’écran te le dit : un toucher recharge l’appli.</p>
    <p class="tip">Fais-le <b>avant</b> de saisir tes données, puis ouvre toujours l’appli depuis son icône : sur iPhone, l’icône et Safari peuvent ne pas partager leurs données. Si tu as déjà saisi des choses dans Safari, fais une sauvegarde puis restaure-la dans l’appli installée.</p>`]);
return a;
}

return helpSectionsFR;
};
