# Notes de version

Tous les changements notables de **Mes feutres · My markers**. [English](CHANGELOG.md)

## 2.8 — 2026-11-22

### Nouveautés
- **Un seul type de feutres par projet** : acryliques, feutres à alcool et stylos gel ne sont plus jamais proposés ensemble dans un même coloriage. Un sélecteur au-dessus de la liste (*Acryliques · Alcool · Gel*) choisit le type ; l’appli commence par le type de ton dernier projet, ou celui dont tu as le plus, et retient le choix de chaque projet. Un feutre que tu avais choisi à la main dans un autre type est mis de côté (pas perdu) tant que le projet est sur un autre type.
- **Le type de chaque produit** se règle dans sa fiche (⋯ › *Modifier le produit*, ex-*Renommer le produit*), et à l’ajout d’un produit. Le catalogue le connaît déjà : GuangNa, Flysea et Languo 238 sont acryliques, Chen Rui est à alcool, les stylos gel Languo sont des gels. Un produit que tu ajoutes prend son type dans son nom quand il dit « alcool », « acrylique » ou « gel » (aussi pour ceux ajoutés avant), jusqu’à ce que tu en choisisses un. La recherche par couleur et *Couleurs proches* regardent toujours dans tous tes coffrets.
- **Miniature agrandie** : dans un projet, touche la miniature (à côté du nom) pour voir l’image en grand ; touche-la encore, la croix ou Échap pour revenir. Les nouveaux projets gardent une miniature plus nette (jusqu’à 480 pixels, tant qu’elle reste légère) ; les projets faits avant gardent leur petite miniature.

### Améliorations
- **Nouvelle icône** : la grille de pastilles néon est de retour, sur fond noir, avec un feutre de dessin qui prend la place de la dernière pastille. Une couleur par pastille.
- La notice a une entrée sur la bannière de mise à jour dans *Installer comme une appli*, et l’entrée *Nouveautés* suit cette version.

### Sous le capot
- Nouveaux fichiers : `model/kinds.js` (les types de feutres), `projects/group.js` (le type d’un projet), `projects/viewer.js` (l’image agrandie). `nearest()` accepte un `kind`. Le catalogue a un `kind` par produit ; l’état a `p[id].k` (produit) et `j[id].g` (projet). Les sauvegardes et les fusions gèrent les deux sans changement.
- Tests : types de feutres et de projets (unitaires), sélecteur, formulaire du produit et miniature agrandie (de bout en bout, dans un navigateur).

## 2.7 — 2026-11-22

### Nouveautés
- **Barre du bas** sur l’accueil : Collection, un grand bouton **Scanner**, Courses (liste de courses) et Menu. L’appareil photo est à un geste.
- **Lecture des couleurs rendue visible** : chaque projet a une carte *Lecture des couleurs*. Par défaut le papier sert de blanc, ce qui corrige la lampe et les ombres (**balance des blancs automatique**). Tu peux couper la correction, ou toucher une zone blanche de la photo pour la prendre comme référence. Les couleurs sont relues aux mêmes endroits, et le changement s’annule.
- **Mode exact pour les captures d’écran et les pages de PDF** : les couleurs sont lues telles quelles, sans correction. L’appli le propose toute seule quand l’image est plate (capture d’écran, page de PDF) ; passe de *Photo* à *Capture d’écran* quand tu veux.
- **Fiabilité de chaque proposition** : quand deux feutres différents sont aussi proches d’une couleur, la ligne affiche un avertissement et une feuille *Comparer* les met côte à côte pour que tu choisisses.
- **Bannière de nouvelle version** dans l’appli web et installée : *Nouvelle version disponible*, avec *Recharger* et *Plus tard*. L’appli cherche aussi une mise à jour à chaque retour à l’écran.
- **Nouvelles icônes** qui suivent le thème Néon (aplats fluo, lisibles en petit) et nouvelle image d’aperçu du lien.

### Améliorations
- Un numéro imprimé dans une pastille ne la cache plus : les petits trous sont comblés avant de compter les pastilles.
- La visite guidée a une étape pour le bouton Scanner, et la notice une nouvelle entrée *Nouveautés*.
- Sur une carte de produit, les compteurs (nombre de coffrets, épuisés, réserve) ne se chevauchent plus sur un écran étroit : une petite icône de boîte avec le nombre remplace « 2 coffrets » sur téléphone, et le libellé complet revient sur les écrans plus larges.

### Sous le capot
- Le code source est découpé en petits fichiers de 100 lignes au plus, rangés dans des dossiers nommés selon leur rôle, chacun avec un commentaire qui dit à quoi il sert. Plus de CSS en ligne, et chaque fonction JavaScript est documentée.
- **Tests** dans `tests/` : tests unitaires, tests de structure (règles du code) et tests de bout en bout dans un vrai navigateur. Lance-les avec `python3 tests/run.py all`.
- **Documentation** dans `Documentation/` : structure de l’application, référence des fonctions et règles pour les développements futurs.

## 2.6 — 2026-11-22

### Nouveautés
- **Thème néon**, désormais par défaut : fond noir et une couleur fluo par fonction (rose pour acheter, cyan en réserve, orange épuisé, jaune favori, violet trouver une couleur). Le thème clair reste disponible, et *Automatique* suit le téléphone. Si tu avais choisi l’ancien thème sombre, tu passes au néon. Nouvelle icône et nouvelle image d’aperçu du lien, assorties.
- **Visite guidée** : onze étapes qui pointent les vraies commandes (recherche, compteurs, un coffret, une pastille, la réserve, la liste de courses, le menu) et disent à quoi elles servent. Elle se lance à la première visite et ne modifie jamais tes données. Relance-la quand tu veux depuis ⋯ › Visite guidée, en haut de la notice, depuis l’écran À propos, ou avec `?go=tour`. Les personnes qui utilisent déjà l’appli voient une invitation sur l’accueil, avec un bouton *Non merci*. Elle se commande au clavier (Échap, ← →).
- Écran **À propos et licence** (⋯ › À propos et licence, ou la ligne de version en bas de la notice) : licence, code source, vie privée et mention des marques.
- **Logiciel libre** : Mes feutres est publié sous licence publique générale GNU Affero v3.0. Le code source est publié dans ce dépôt, avec le texte de la licence dans `LICENSE`.
- **Documentation** : README et notes de version en français et en anglais, avec des captures d’écran.

### Améliorations
- La notice commence par expliquer à quoi sert l’appli, gagne une section *Nouveautés* et un bouton pour lancer la visite.
- Titre de la page, description, aperçus de lien (Open Graph et cartes Twitter), données structurées et manifeste d’installation (description, catégories, raccourcis, captures) disent ce que fait l’appli et comment elle respecte tes données.

## 2.5 — 2026-11-22

### Nouveautés
- **Notes et favoris** sur chaque feutre (une étoile sur les pastilles favorites). Nouveaux filtres *Favoris*, *Avec note* et par famille de couleur. La recherche lit aussi tes notes.
- **Trouver par couleur** : choisis une couleur dans la palette, au réglage fin, en code `#RRGGBB` ou sur une photo, et vois les feutres les plus proches dans tous tes coffrets, avec ou sans ceux qui sont épuisés.
- **Appui long** (ou clic droit) sur une pastille : réserve +1 / −1, épuisé, courses, favori, sans ouvrir la fiche.
- **Export** du nuancier en PDF à imprimer (pastilles numérotées) ou en CSV pour un tableur, pour un coffret ou pour tous.
- Thèmes : automatique, clair, sombre. Raccourcis clavier sur ordinateur. Liens `?go=` et raccourcis sur l’icône de l’appli installée.

### Améliorations
- Les sauvegardes contiennent les notes et les favoris, et la fusion les gère.
- La lecture d’une sauvegarde est durcie contre les fichiers piégés ; les fichiers de sauvegarde portent la date locale.

## 2.4 — 2026-11-22

### Nouveautés
- **Liste de courses enrichie** : une quantité par feutre (− / +), le prix d’un feutre et un lien d’achat par coffret, la devise de ton choix, un total estimé, un bouton *Acheté* qui met la réserve à jour (*Tout acheté* pour un coffret entier), et le partage ou la copie du texte complet.
- **Fusion de sauvegardes** : ouvrir une sauvegarde montre ce qu’elle apporte ; tu peux ajouter seulement ce qui manque, ou laisser la sauvegarde l’emporter, avec la liste des différences. *Annuler* après une fusion ou un remplacement.

### Améliorations
- Les liens venant d’un fichier ne sont ouverts que s’ils commencent par http ou https, et la devise est nettoyée.
- Interface, notice et README en français et en anglais.

## 2.3 — 2026-11-21

### Nouveautés
- **Photo → feutres** : un coloriage devient un projet. Photographie la palette de pastilles imprimée au-dessus du dessin ; elle est analysée sur ton téléphone (rien n’est envoyé) et chaque pastille est associée au feutre le plus proche de ta collection (CIEDE2000). Quand l’idéal est épuisé, un remplaçant que tu as encore est proposé.
- **Couleurs proches** sur la fiche de chaque feutre, et remplaçants.
- *Annuler* après les actions importantes.

## Versions précédentes — 2026-11-21

- Première version : coffrets numérotés en pastilles, réserve, épuisés et liste de courses, dans une seule page sans dépendance. Les données restent dans le navigateur.
- Toutes les couleurs : GuangNa 360 (600–959), Flysea 164 (001–010, 013–166), stylos gel Languo Standard BG 144 et Glitter SG 72. Les codes en lettres s’affichent sur deux lignes ; la recherche comprend `BG 181` comme `BG181`.
- Chen Rui 80 avec les vrais numéros des capuchons, dont les gris CG, GG, BG et WG.
- Français et anglais : l’appli suit la langue du navigateur (anglais par défaut) et possède un bouton de langue.
