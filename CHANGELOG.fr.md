# Notes de version

Tous les changements notables de **Mes feutres · My markers**. [English](CHANGELOG.md)

## 2.58 — 2026-12-28

### Ajouté
- **Rapports d’erreur réseau** : « Mentions légales et données » explique que, si la connexion au site échoue, ton navigateur peut envoyer un rapport technique à l’hébergeur, ce qu’il contient et pourquoi. Ni ton carnet ni tes photos n’en font partie.

### Sous le capot
- Ces rapports viennent des en-têtes `nel` et `report-to` que Cloudflare ajoute aux réponses : l’appli ne les active pas et son fonctionnement ne change pas. Le registre des données (`20_projet.md`) les mentionne.

## 2.57 — 2026-12-24

### Ajouté
- **Ta photo qui se colorie, en vidéo** : une fois la page calculée dans « Ma photo mystère », le bouton **Vidéo** fabrique un film vertical de douze secondes, sans son : la photo devient une page numérotée, puis se colorie feutre après feutre. L’appli prévient d’abord que la vidéo montre la solution. Ensuite, « Partager », « Enregistrer la vidéo » (MP4) ou « Revoir ».
- La vidéo est faite sur l’appareil, rien n’est envoyé. Le bouton n’apparaît que si le navigateur sait fabriquer une vidéo.

### Modifié
- Sous la page calculée, « Vidéo » et « Solution » sont sur leur propre ligne, à côté du bouton d’enregistrement et non plus dessous.

### Sous le capot
- Code de la vidéo dans `src/js/film/` : images dessinées sur un canvas, encodées en H.264 par WebCodecs, puis rangées dans un MP4 écrit à la main, sans dépendance. Il est servi dans `video.js`, chargé à la première demande puis gardé hors connexion : la page publique ne grossit que d’environ 1 Ko.

## 2.56 — 2026-12-24

### Ajouté
- **Confirmation avant d’arrêter un calcul** : toucher à côté de la fenêtre, la croix, Échap ou le bouton retour demande « Arrêter le calcul ? » pendant que le calcul continue. Le navigateur demande aussi avant de quitter ou de recharger la page, quand il le permet.
- **Écran toujours allumé** pendant le calcul d’une photo et tant qu’un coloriage, son projet ou sa solution est affiché, comme dans « À la table ». Si le navigateur le refuse, l’écran de calcul le dit.

### Sous le capot
- Un seul verrou d’écran pour toute l’appli (`ui/core/awake.js`), redemandé au retour dans l’appli et à chaque toucher s’il a été refusé.

## 2.55 — 2026-12-24

### Modifié
- **Avancement sur les cartes de projets** : sous chaque miniature de « Mes autres projets », « 7 sur 18 » s’affiche en entier. Le texte était coupé (« 7 sur 18 col… »). « Continuer » garde la phrase complète.

## 2.54 — 2026-12-24

### Ajouté
- **Choisis une couleur** : une rangée de ronds au-dessus des pastilles d’un coffret ne garde que les rouges, les bleus, les beiges… Elle remplace le petit filtre « Couleur ».

### Modifié
- **Fiche d’un feutre allégée** : sa couleur en très grand avec son nom, sa réserve, « Je ne l’ai plus » et « À acheter ». Favori, couleur, prix, note et couleurs proches sont sous « Plus ».
- La note d’un feutre et son étoile se voient en haut de la fiche ; les remplaçants d’un feutre épuisé s’affichent tout de suite.
- « À acheter » remplace « Acheter plus tard » partout.

## 2.53 — 2026-12-24

### Ajouté
- **Accueil « Que veux-tu faire ? »** : trois grands choix toujours présents, trouver les feutres d’un coloriage, transformer ma photo en coloriage, voir mes feutres.
- **Continuer** : le dernier projet non terminé et son avancement (« 7 sur 18 coloriées »), avant les autres projets.

### Modifié
- **Barre du bas** : Accueil, Feutres, Courses et Menu remplacent Projets, Collection, À racheter et Menu. Seul « Courses » garde un nombre.
- La recherche, les trois compteurs et le bouton + sont dans « Feutres ».
- La première visite guidée se termine sur l’accueil.

### Supprimé
- Le bouton image et sa question « Que faire de cette image ? » : les deux usages sont directement sur l’accueil.

## 2.52 — 2026-12-24

### Ajouté
- **Affichage « Grand »** (Menu › Affichage) : textes et boutons agrandis d’environ 30 %, quatre pastilles par ligne. La visite de départ le propose aussi. Le choix reste sur l’appareil.

### Modifié
- **Textes plus grands partout** : plus aucun texte courant sous 14 px, et les textes à lire passent à 16 px. L’appli suit aussi la taille de texte réglée dans le navigateur.
- **Boutons plus faciles à toucher** : au moins 44 px, y compris − et + dans « À racheter ».
- **Numéros plus lisibles** : en noir ou en blanc selon la couleur du feutre. Un feutre épuisé pâlit et garde sa croix, mais son numéro reste net.
- **Messages plus longs à l’écran** : 5 secondes, et 12 secondes quand on peut annuler.
- Sur téléphone, le nom du feutre d’un projet passe sous sa pastille, sur toute la largeur.

### Corrigé
- Le retour du navigateur pouvait quitter l’appli quand une fenêtre s’ouvrait juste après la fermeture d’une autre.

### Sous le capot
- Tailles de texte en `rem`, taille minimale d’une cible dans `--tap` (`base/size.css`), réglage `feutres-size` (`ui/menu/size.js`).
- Textes des visites guidées dans `visite.js`, chargé au départ d’une visite et gardé hors connexion : la page publique perd environ 11 Ko.

## 2.51 — 2026-12-24

### Supprimé
- **Plus d’addition avant la solution** de « Ma photo mystère » : elle s’ouvre dès que tu réponds « Oui, je veux voir ». La question « Tu veux vraiment voir la solution ? » reste, pour ne pas gâcher la surprise par accident.

### Sous le capot
- `page-a4-sol.js` et `page-a4-sol-kind.js` : l’étape du calcul (`paSolQuiz`, `paSolRight`, `pasolok`) est retirée, avec ses textes et son style.

## 2.50 — 2026-12-24

### Ajouté
- **Numéros sur la solution** de « Ma photo mystère » : « Afficher les numéros des zones » écrit le numéro de chaque zone sur le dessin colorié, en noir ou en blanc selon la couleur, pour rester lisible. Marche aussi avec les projets déjà enregistrés. « Enregistrer la solution » garde les numéros affichés.

### Modifié
- **Solution en grand** : elle s’agrandit maintenant ×2 et ×4, comme la page à colorier.

### Sous le capot
- `page-a4-sol-nums.js` relit les chiffres de la page vierge et les couleurs de sa légende : rien de nouveau n’est enregistré. Contraste d’au moins 4,5 entre le numéro et sa couleur.

## 2.49 — 2026-12-24

### Corrigé
- **L’appli s’ouvre aussi quand le réseau ne répond pas** : en mode avion avec un VPN actif, ou avec un réseau très faible, elle restait bloquée. Elle ouvre maintenant sa copie après deux à trois secondes.

### Sous le capot
- Service worker (`src/html/sw.js`) : délai d’attente du réseau (`PATIENCE`), raccourci une fois le réseau reconnu muet.

## 2.48 — 2026-12-24

### Ajouté
- **Mentions légales et données** (Menu › À propos et licence) : qui publie et héberge l’appli, ce que deviennent tes données, tes droits et comment écrire à l’éditeur.
- **Code source** : le lien est de retour dans « À propos ».

### Sous le capot
- En-têtes de sécurité stricts, écrits par le build (`_headers`) ; les tests de bout en bout tournent avec.
- L’appli n’a plus qu’un mode de stockage, celui de l’appareil. Rien ne change dans les carnets déjà enregistrés.

## 2.47 — 2026-12-22

### Modifié
- **Décor un peu plus fidèle en mode « Visages »** dans « Ma photo mystère » : comme en Précis et Ultra depuis la 2.46, il peut employer des feutres de teintes plus proches. Environ 4 % de zones en plus ; la peau, les yeux et les cheveux gardent leurs réglages.

### Sous le capot
- Écart minimal entre deux feutres du décor (`mysFaceShares`) : 3 au lieu de 5.

## 2.46 — 2026-12-22

### Modifié
- **Dégradés plus doux** dans « Ma photo mystère », en Précis, Ultra et Vitrail : des feutres de teintes plus proches peuvent être choisis pour une même page. En Ultra avec 99 couleurs, le saut entre deux feutres voisins baisse d’environ 20 %, avec environ 20 % de zones en plus. Normal ne change pas ; Visages non plus, quand un visage est repéré.
- **Gel et acrylique ensemble d’office** quand tu as les deux : deux fois plus de nuances. Un réglage gardé avec une seule de ces deux gammes passe aux deux, une seule fois ; pour n’en garder qu’une, décoche l’autre dans « Plus d’options ».

### Sous le capot
- `minSep` 3 au lieu de 6 dans le préréglage `precise` et ceux qui en partent ; `paDuo` pour les gammes de départ.

## 2.45 — 2026-12-22

### Ajouté
- **Mode « Visages »** dans « Ma photo mystère », en dernier sur la ligne Finesse : les visages sont repérés sur l’appareil (BlazeFace), leur silhouette découpée (Selfie Segmentation), puis la peau, les yeux, les cheveux et la bouche reçoivent leurs feutres avant le décor (jusqu’à 60 % des couleurs). Les zones du visage suivent la photo, leurs feutres sont choisis ensemble (pas de peau tachetée), l’iris, la pupille et les dents ont leur feutre réservé, et le reflet de la lumière dans l’œil reste en papier blanc. Le modelé de la peau est un peu adouci. Le décor est simplifié, le contour des visages toujours tracé. 99 couleurs par défaut.
- Le résultat dit combien de visages ont été repérés, et prévient quand ils sont petits sur la page.

### Retiré
- La finesse « Fin » : un réglage « Fin » gardé sur l’appareil redevient « Normal ».

### Sous le capot
- Code et modèles du mode dans `visages.js` (366 Ko), chargé à la première utilisation et gardé hors ligne.
- Fins de ligne inutiles retirées du JavaScript : page publique à 541 Ko au lieu de 544, nouveau mode compris.

## 2.44 — 2026-12-20

### Retiré
- Le coffret GuangNa acrylique « 120 couleurs » (vide) n’est plus dans le catalogue.

## 2.43 — 2026-12-20

### Ajouté
- **Stylos gel GuangNa High Gloss 1 mm** : nouveau produit en 10 coffrets de 12 (Bluish Green S, Grayish Green S, Pine & Sea Teal, Marine Blue, Grayish Cyan, Purple Lotus S, Twilight Lilac S, Peach Pink, Autumn Forest Brown, Brown), soit 116 couleurs relevées sur un nuancier peint puis scanné. Quatre feutres vides au scan (G36, L07, L09, L11) gardent leur numéro sans couleur.

## 2.42 — 2026-12-16

### Retiré
- « À propos » ne propose plus de liens vers le code source, les notes de version et le signalement d’un problème.

### Sous le capot
- Plus d’adresse du dépôt dans la page, ses données structurées et le LISEZ-MOI.

## 2.41 — 2026-12-16

### Modifié
- **Couleurs de 67 stylos gel Languo** (44 en 0.6 mm, 23 en 1 mm) reprises d’un nuancier peint puis scanné. Les couleurs réglées à la main ou mesurées restent prioritaires.

## 2.40 — 2026-12-10

### Ajouté
- **Masquer les numéros des zones blanches** (papier à laisser en blanc, ou feutre blanc) sur une page « Ma photo mystère » : interrupteur au-dessus de la page, sans recalcul, modifiable dans le projet (`wn`, annulable) et retenu sur l’appareil. Pages créées à partir de la 2.40.

### Modifié
- **Couleurs des traits un cran plus foncées**, le ton clair n’étant pas visible à l’impression : beiges `#B8A07E`, `#8A7352` (par défaut), `#5C4A30` ; gris `#999999`, `#666666`, `#3D3D3D`. Les projets existants (2.35 et après) prennent la nouvelle valeur de leur ton à l’ouverture.

## 2.39 — 2026-12-10

### Modifié
- **« Page A4 à colorier » s’appelle désormais « Ma photo mystère »** (en anglais « My mystery photo ») : bouton de Projets, titre de la feuille, visite guidée, aide. Les nouveaux projets s’appellent « Photo mystère du … » ; les projets déjà faits gardent leur nom.
- **Calcul de la page plus rapide**, page identique à l’octet près : environ 15 à 19 % de moins selon la finesse (mesuré sur 34 pages, serveur 2 cœurs ; pas encore mesuré sur téléphone). Le lissage de la photo prend 30 à 40 % de temps en moins.

### Sous le capot
- `grid/smooth.js` : poids du filtre bilatéral calculés une fois (`mysSmoothWeights`) ; `grid/edt.js` : carte des distances par blocs de 16 colonnes.
- Fusion des zones incrémentale : `zones/rezone.js` (`mysRezone`, zones après une passe sans tout reparcourir) et `zones/distpatch.js` (`mysDistPatch`, distances recalculées seulement autour des zones absorbées, chaque valeur prouvée, sinon calcul complet) ; `mysApplyMerge` rend aussi les nouvelles couleurs et les voisinages.
- Tests : `mystery-same-grid.test.js`, `mystery-rezone.test.js` (contre les versions d’avant, `tests/unit/mystery/plain-grid.js` et `plain-merge.js`).

## 2.38 — 2026-12-10

### Ajouté
- **Partager un projet en image.** Le bouton de partage en haut d’un projet ouvre l’aperçu d’une image lisible : nom du projet, chaque numéro avec son feutre (pastille de couleur, marque et numéro) et son coffret, feutres épuisés signalés. Deux interrupteurs : avec ou sans la miniature (photo ou page), avec ou sans l’avancement (numéros cochés, « Colorié : 7 sur 18 »). **Partager** la passe aux applis du téléphone quand le navigateur le permet ; **Enregistrer l’image** donne un PNG de 1080 px de large. Tout est fait sur l’appareil.

### Sous le capot
- `projects/share-draw.js` (dessin sur canvas, deux colonnes au-delà de 12 couleurs), `projects/share.js` (feuille `pjshare`), `css/projects/share.css`.
- Tests : `projects-share.test.js`, `test_project_share.py`.

## 2.37 — 2026-12-10

### Ajouté
- **Cocher les numéros coloriés.** Dans un projet (page A4 ou photo), toucher le numéro d’une ligne (ou son rond) la marque comme coloriée ; un second toucher l’enlève. Les couleurs qui restent passent en tête, une barre montre l’avancement (« Colorié : 7 sur 18 ») et, quand tout est colorié, **Marquer terminé** passe le projet en « Terminé ». Gardé dans le projet (`dn`), donc dans la sauvegarde.
- **À la table.** Depuis la barre d’avancement : les feutres du projet en gros caractères, dans l’ordre des coffrets (pour les trouver vite dans la boîte), avec le numéro de la page et une case à cocher ; l’écran reste allumé tant que la vue est ouverte.

### Modifié
- **Page publique allégée** : le guide en français est servi à part (`guide-fr.js`), chargé à la première ouverture de l’aide et gardé par le service worker dès l’installation, donc disponible hors connexion. L’artefact et le zip le gardent dans la page.

### Sous le capot
- `projects/done.js`, `projects/table.js`, `css/projects/done.css` ; `ui/help/sections.js` (`HELP_FR_URL`, `helpLoadFR`) ; build : `FR_HELP`, `french_file`, fichiers du service worker (`files`).
- Tests : `projects-done.test.js`, `test_project_done.py`, `test_guide_file.py`.

## 2.36 — 2026-12-09

### Modifié
- **Page A4 : réglages plus courts.** La photo vient en premier (miniature, « Changer de photo », « Redresser »), puis la finesse et le nombre de couleurs ; gammes, « Par taille », orientation, coloriage mystère et « Seulement mes feutres en réserve » se replient sous **Plus d’options**, qui les résume en une ligne. Un bouton rond en bas à droite choisit la photo, puis **calcule la page**.

### Ajouté
- **Les derniers réglages de la page A4 reviennent** à la page suivante (gardés sur l’appareil, hors sauvegarde) ; **Réglages par défaut** les efface.
- **Résultat précédent.** La flèche ← garde la page en mémoire : **Revenir au résultat** la retrouve depuis les réglages ; après un nouveau calcul, **Autre résultat** passe de l’une à l’autre, chacune avec ses réglages. Fermer demande s’il faut enregistrer, même depuis les réglages. Rien n’est enregistré, la photo non plus.

### Sous le capot
- `projects/page-a4-more.js`, `page-a4-prefs.js` (clé `feutres-a4`), `page-a4-prev.js` ; un nouveau seuil, sur un résultat que le Worker ne garde plus, relance le calcul.
- Tests : `projects-a4-prefs.test.js`, `test_page_a4_settings.py`.

## 2.35 — 2026-12-09

### Ajouté
- **Page A4 : traits et chiffres beige ou gris.** Six tons (beige clair, moyen, foncé ; gris clair, moyen, foncé), beige moyen au départ, choisis par une ligne de pastilles au-dessus de la page : les contours et les numéros se voient moins à travers le coloriage. La page change aussitôt, sans nouveau calcul ; le PDF, le SVG et la solution suivent ; la légende reste noire. Le dernier ton choisi sert pour la page suivante.
- **Le ton se change aussi après l'enregistrement**, dans le projet (annulable) : page, PDF, SVG, solution et miniature suivent. Les pages créées avant la 2.35 gardent leurs traits noirs.
- **La page en grand** : toucher la page l'ouvre entière, ×2 ou ×4, à déplacer du doigt, pour lire les plus petits chiffres.
- **Projet : « Mettre N feutres épuisés à racheter »** sur la carte « À racheter pour ce projet », pour tous les projets.

### Modifié
- **Enregistrer en un geste** : « Créer un projet » devient un bouton rond (disquette) en bas à droite ; il enregistre le projet et l'ouvre. La flèche ← en haut remplace « Autres réglages ».
- **Le résultat est allégé** : « Solution » (avec son icône) reste à côté du nombre de couleurs et de zones ; PDF, SVG, légende et feutres à racheter passent dans le projet.
- **Projet d'une page A4** : boutons courts **PDF**, **SVG**, **Légende** (au-delà de 30 couleurs, désormais gardée avec la page) et **Solution** ; les feutres à racheter en haut ; le nom proposé est mis en évidence et se remplace d'un coup.
- **Par taille : le seuil se règle après le calcul**, sur la page elle-même (petites zones hachurées, à l'écran seulement) ; il n'y a plus d'aperçu de la photo en couleurs. L'étape **« Répartir les feutres »** doit être validée (✓) avant d'enregistrer.

### Sous le capot
- `mystery/out/tone.js` : `mysToneSvg`, `mysTonePdf` (opérateur de couleur à largeur fixe : le PDF change de ton sans bouger un octet), `mysToneOf`, `mysToneCan`. Groupe des traits `class="mys-ink"`.
- `projects/page-a4-tone.js`, `page-a4-fab.js`, `page-a4-hatch.js`, `page-a4-zoom.js`, `page-a4-proj-html.js`, `page-a4-proj-tone.js` ; `page-a4-cart.js` retiré. Champ de projet `ik` (ton). L'aperçu de taille ne transporte plus de couleurs (`mm2` sur 480 points de large).
- Tests : `mystery-tone.test.js`, `test_page_a4_tone.py` ; tests de bout en bout de la page A4 mis à jour.

## 2.34 — 2026-12-04

### Ajouté
- **Couleurs des stylos gel Languo 0,6 mm (coffret « 234 couleurs »).** Les 234 numéros ont leur couleur, relevée sur photos d’un nuancier fait main (approximative) : ils entrent dans la recherche par couleur, les projets, la page A4 et « Quoi acheter ? ». Une couleur que tu as réglée toi-même reste prioritaire.

### Modifié
- **Le coffret « Languo 238 » devient « 234 couleurs » et le produit « Marqueurs 238 couleurs » devient « Stylo gel 0.6 mm »** : il n’a que 234 numéros, et ce sont des stylos gel, pas des marqueurs acryliques. Tes réserves, favoris et notes du coffret sont conservés ; une couleur réglée à la main pour un numéro 235 à 238 n’est plus utilisée.

## 2.33 — 2026-12-04

### Ajouté
- **Aide : rubrique « Page A4 à colorier »**, qui rassemble son mode d’emploi.

### Modifié
- **Aide : « Nouveautés » ne garde que la dernière version.** Les précédentes sont dans À propos › Notes de version.

### Sous le capot
- Page publique allégée : le guide en anglais est servi avec `en.js` (`window.__HELP_EN`), plus dans la page ; l’artefact et le zip le gardent dans la page.

## 2.32 — 2026-12-04

### Modifié
- **Page A4 : « Créer un projet » est en haut du résultat**, dans la couleur d’action ; « Enregistrer le PDF » passe en style discret.

### Ajouté
- **Plus de coloriage perdu en fermant.** Tant que le projet n’est pas créé, la croix (comme un toucher à côté, Échap ou le bouton retour) demande : **Enregistrer le projet et fermer**, **Fermer sans enregistrer** ou **Revenir au coloriage**.

### Sous le capot
- `askClose` (`ui/core/layers.js`) et le crochet facultatif `KINDS.x.ask` ; `projects/page-a4-leave.js`. Test : `test_page_a4_leave.py`.

## 2.31 — 2026-11-28

### Ajouté
- **Installer l’appli sur ton téléphone.** Ouverte dans le navigateur d’un téléphone, l’appli propose de s’installer : **Comment faire** affiche les étapes numérotées du téléphone et du navigateur utilisés (iPhone, Chrome, Samsung Internet, Firefox) ; quand Android le permet, un seul bouton **Installer maintenant** suffit. Depuis un lien ouvert dans une autre application (Instagram, Facebook…), elle explique comment passer dans Safari ou Chrome. Sur iPhone, si des données sont déjà saisies, elle rappelle de les sauvegarder d’abord.
- **Non merci** fait disparaître l’invitation ; les étapes restent dans ⋯ › **Installer l’application**, aussi sur ordinateur (avec l’adresse à ouvrir sur le téléphone).

### Sous le capot
- Nouveau dossier `src/js/ui/install/` ; le choix « Non merci » est gardé sur l’appareil (`feutres-install`), hors des données et de la sauvegarde. Test : `ui-install.test.js`.

## 2.30 — 2026-11-28

### Modifié
- **Nouvelle adresse** : https://mes-feutres.lecyberbreton.workers.dev/. Le carnet est lié à l’adresse : fais une sauvegarde à l’ancienne et restaure-la à la nouvelle. Les pages A4 gardées avec un projet ne sont pas dans la sauvegarde.

### Corrigé
- Une mise à jour n’efface plus le cache hors ligne des autres applis publiées à la même adresse.

### Sous le capot
- `wrangler.jsonc` : le site est publié par Cloudflare Workers (fichiers statiques seulement).
- Le service worker ne supprime que les caches `feutres-…` et garde la page sous `./` (Cloudflare redirige `/index.html`). Test : `sw-worker.test.js`.

## 2.29 — 2026-11-27

### Amélioré
- **Page A4 plus rapide, page identique à l’octet près.** Sur 6 photos × 6 finesses (42 pages comparées, SVG, PDF et planche réponse) : environ −30 % au total, −32 % en Précis, −35 % en Ultra (mesuré sur un serveur à 2 cœurs, à ±10 %).
  - Le flou anti-grain ne travaille plus que sur les blocs de 32 pixels qui ont du grain, et chaque pixel est calculé deux fois plus vite.
  - Remplissage des traits, filtres de moyenne, de minimum et de maximum réécrits (3 fois, 1,7 fois et jusqu’à 2 fois plus rapides).
  - **Nouveau calcul après « Autres réglages »** : quand seuls le nombre de couleurs, les feutres ou le stock changent, les traits et le lissage sont gardés (deux fois moins de temps environ en Précis et Ultra).
  - Le Worker est gardé entre deux calculs (code déjà compilé). Il est arrêté quand l’écran s’éteint.
  - Avec 4 processeurs ou plus, le lissage des grandes photos est partagé en bandes entre plusieurs Workers. Avec 2 processeurs, essayé et plus lent : il reste sur un seul.
  - Plus de copie de la photo en pleine taille (jusqu’à 48 Mo) pour faire la miniature.

### Sous le capot
- `grid/blur.js`, `grid/blocks.js`, `grid/bands.js`, `ink/spread.js` (van Herk / Gil-Werman), `mystery/reuse.js`, `projects/page-a4-glue.js`, `projects/page-a4-spare.js`.
- Tests : `mystery-same.test.js` compare chaque filtre rapide à sa version d’avant (`tests/unit/mystery/plain*.js`) bit à bit, et le lissage en bandes au lissage entier ; `mystery-reuse.test.js` ; `test_page_a4_worker.py` (Worker gardé, bandes : même page). Plafond de la page porté à 540 000 octets.
- Écarté : réécrire le lissage bilatéral (plus lent) et recalculer la carte des distances seulement autour des fusions (égalité non démontrée, gain d’environ 8 %).

## 2.28 — 2026-11-27

### Corrigé
- **« Interrompre le calcul » répond tout de suite.** Le calcul de la page A4 devait tourner à part (Web Worker) ; depuis que le build retire l’indentation, le code envoyé au Worker était coupé au milieu de `mysBuildAsync` et le Worker s’arrêtait sur une erreur de syntaxe. L’appli retombait alors, sans rien dire, sur le fil principal : l’écran était figé pendant chaque étape (plusieurs secondes en Précis et Ultra sur un téléphone) et le bouton ne répondait pas. Le Worker fonctionne de nouveau : l’écran reste fluide et le bouton arrête le calcul aussitôt.
- **La mise en veille ne bloque plus le calcul.** L’écran reste allumé pendant le calcul (quand le navigateur le permet) ; si le téléphone s’est mis en veille et a arrêté le calcul, celui-ci repart du début au retour sur l’écran, avec un message.

### Sous le capot
- `paWorkerSource` (`projects/page-a4-worker.js`) coupe à la fin du fichier (`\n}\n\n`) ; `projects/page-a4-awake.js` (`paAwake` : Wake Lock, `paBeat`, `paWake` : relance après 12 s de silence au moins, ou deux fois le plus long silence vu). Tests : le test « Worker » vérifie qu’il donne lui-même la page sans erreur ; `test_page_a4_sleep.py` (relance après la veille, arrêt immédiat).

## 2.27 — 2026-11-27

### Nouveau
- **Finesse « Ultra ».** Après *Précis*, la page la plus détaillée : zones et chiffres encore plus petits (chiffres de 1,4 mm, jusqu’à 0,9 mm), à colorier avec une loupe. Le calcul est le plus long ; il vaut la peine avec une photo nette et bien cadrée.
- **Le calcul dit ce qu’il fait.** Sous « étape 3 sur 10 », le nom de l’étape : repérage des traits, lissage de la photo, choix des feutres, coloriage des pixels, nettoyage des taches, regroupement des zones, tracé des contours, lissage des courbes, mise en page, écriture du fichier.

### Modifié
- **Finesse rangée de la moins à la plus détaillée** : Normal, Fin, Précis, Ultra, puis Vitrail. *Rapide* n’est plus proposé (*Normal* le remplace).
- **Précis garde mieux les détails.** Un manche de guitare ne se transforme plus en grande tache blanche : les petites cases entre cordes et frettes, trop petites pour un numéro, rejoignent leurs voisines au lieu de devenir du papier. Les reflets et le grain sont mieux lissés, et les couleurs sombres ou proches mieux séparées. Sur cinq photos de test, la page ressemble un peu plus à la photo, surtout le long des contours.

### Sous le capot
- `smoothMm` (`grid/smooth.js`, `mysSmoothSteps` : passes à trous), `histBits` (`color/hist.js`, `color/assign.js`), `maxBins` 4000, `mysUnwall` (`zones/unwall.js`, appelé par `mysApplyMerge`), préréglage `ultra` (`mystery/config.js`), `paStageName` (`projects/page-a4-html.js`). Mesures dans `docs/app/architecture/mystery-ink.md`. Tests `mystery-detail.test.js`, `projects-a4-busy.test.js`.

## 2.26 — 2026-11-27

### Nouveau
- **Voir la solution sans les contours.** Dans la solution d’une page A4, l’interrupteur « Masquer les contours et les numéros » ne garde que le dessin colorié : le cadre, les contours des zones et les numéros de la légende disparaissent ; les pastilles et les noms des feutres restent. « Enregistrer la solution (SVG) » enregistre ce qui est affiché (`…-solution-dessin.svg` sans les contours).

### Sous le capot
- `paSolBare` (`projects/page-a4-sol.js`), action `pasolbare`, propriété `bare` de la feuille `pasol`. Tests `projects-solution.test.js` et `test_page_a4_solution.py`.

## 2.25 — 2026-11-27

### Nouveau
- **Redresser au format A4.** L’étape « Redresser la photo » a trois choix : *Libre* (les 4 coins, comme avant), *A4 portrait* et *A4 paysage*. En A4, la zone garde les proportions d’une feuille A4 : un glissement depuis l’intérieur déplace toute la zone, un glissement depuis un coin le fait suivre la diagonale (le coin opposé ne bouge pas), sans sortir de la photo. « Détecter les bords » et « Photo entière » donnent la plus grande zone A4 qui tient dedans. Après « Redresser », la page prend l’orientation choisie.
- La photo est assombrie autour de la zone, pour mieux voir ce qui sera gardé.

### Modifié
- La visite guidée « Page A4 à colorier », le guide et le README parlent des deux modes A4 ; nouvelle capture `warp.png` (le redressement en A4 portrait).

### Sous le capot
- `projects/page-a4-warp-lock.js` (géométrie : `paRectFit`, `paRectDiag`, `paRectMove`, `paWarpLock`, modes `PA_WMODE`) et `projects/page-a4-warp-wire.js` (glissements) ; action `pawmode`, propriété `wmode` de la feuille. Tests `projects-warp-lock.test.js` et `test_page_a4_warp_lock.py` ; `make_screens.py warp`.

## 2.24 — 2026-11-26

### Nouveau
- **Une seule barre de navigation, en bas** : *Projets*, *Collection*, *À racheter* et *Menu*, avec le nombre de projets, de coffrets et de feutres à racheter. Les onglets « Collection | Projets » du haut disparaissent, comme le bouton *Scanner*.
- **Un bouton image dans Projets** (à la place du +). Il charge une image ou une photo, puis demande quoi en faire : *Trouver les feutres d’un coloriage* ou *Page A4 à colorier* (la page s’ouvre avec la photo déjà chargée).
- **Page A4 : de 6 à 99 couleurs** (6, 10, 20, 30, 50, 70, 99 ; 10 par défaut). Au-delà de 30, la légende passe sur une **2ᵉ page du PDF**, et un bouton enregistre aussi la légende en SVG. Si la photo n’en donne finalement que 30 ou moins et laisse de la place à côté ou en dessous, la légende reste en page 1. L’appli ne garde que les couleurs utiles : souvent moins que demandé, et le résultat dit combien.
- **Coloriage mystère : cellules de 18, 13, 9, 6, 4 ou 3 mm.** Pour les plus petites, les chiffres sont réduits (environ 1,3 mm à 3 mm, 1,7 mm à 4 mm) pour tenir dans chaque cellule, et une ligne rappelle de colorier avec une loupe et un bon éclairage.

### Modifié
- Les visites guidées, la notice et le README suivent la nouvelle barre ; les captures d’écran sont refaites et une nouvelle montre le choix après la photo.

### Corrigé
- **Redresser une photo verticale sans faire défiler.** La photo s’ajuste à la place disponible et les boutons restent toujours visibles dessous (à côté quand le téléphone est tenu en largeur).

### Sous le capot
- Styles du redressement dans `css/projects/page-a4-warp.css` ; la feuille passe en grande hauteur pendant cette étape. Test `test_page_a4_warp_fit`.
- Barre : `bbarSync()` (nombres, `aria-current`) ; les deux sections passent par l’action `tab` ; `segHTML`, `bhome` et `scan` disparaissent. Lien profond `?go=pro`. Feuille `pjnew` (`projects/new.js`) et action `pjadd`.
- Module : `legOnPage` (30) et `mysLayout2` (légende en page 2), `mysLegFit` (retour en page 1), PDF de deux pages, `mysSvgLeg`. `PA_SMALL` et `paDigits()` réduisent les chiffres des petites cellules. Tests `mystery-legpage.test.js`, `test_home_nav.py` ; `make_screens.py` ajoute la capture `photo`.

## 2.23 — 2026-11-26

### Nouveau
- **« Vendu ici » sur la fiche d’un feutre.** Chaque fournisseur a un interrupteur : décoché, ce fournisseur ne vend pas ce feutre. Le prix du coffret ne compte plus chez lui pour ce feutre, et la liste l’envoie ailleurs (ou le met à part en « Un seul fournisseur »). Recoché, le prix du coffret revient. « Annuler » marche comme partout.

### Corrigé
- **« 4 numbers · 5 markers » en anglais.** L’en-tête de la liste à racheter (et celui de la liste de réserve) disait « numbers » pour des feutres distincts ; il dit maintenant « 4 items · 5 markers ». Le français ne change pas.

### Modifié
- **Des noms plus clairs pour lire la liste à racheter**, et une phrase dessous qui dit ce que fait le choix :
  - *Prix des coffrets* (avant « Par coffret ») : chaque coffret garde le prix et le lien que tu lui as donnés ; les fournisseurs ne servent pas.
  - *Le moins cher* (avant « Par fournisseurs ») : les feutres sont répartis entre tes fournisseurs pour payer le moins possible, frais de port compris. « Le moins cher de chaque feutre », sans le port, reste dans la comparaison et a sa propre phrase.
  - *Un seul fournisseur* (avant « Un fournisseur ») : toute la liste chez le fournisseur choisi ; ce qu’il ne vend pas est mis à part.
- La visite guidée et la notice suivent ces noms et parlent de « Vendu ici ».
- **Captures d’écran, manifeste et README à jour.** Les huit captures françaises et les six anglaises sont refaites au même format (1170 × 2532, avant : deux tailles) sur des données inventées : l’accueil et l’onglet « À racheter », la liste et ses trois modes, la fiche d’un feutre avec « Vendu ici », le thème clair plus contrasté. L’écran d’installation du site montre sept captures (la page A4 s’ajoute) avec les mots d’aujourd’hui ; le raccourci anglais s’appelle « Shopping list ». L’image de partage dit « À racheter » au lieu de « Courses ». Le README décrit les trois modes de la liste et « Vendu ici ».

### Sous le capot
- `S.k.f[clé][fournisseur] = [0, "", 1]` : ce fournisseur ne vend pas ce feutre ; `supRec()` le lit (`no`), `supQuote()` ne prend alors pas le prix du coffret. Action `supno`, interrupteur `.sw.s`. Le choix du mode passe dans `ui/cart/mode.js` (`cartModeHTML`, `cartModeNote`). Tests : `model-suppliers`, bout en bout `test_ergonomics`.
- `tools/make_screens.py` (avec `tools/artwork/screens*.py`) refait les captures : site construit et servi en local, Playwright, carnets inventés (`screens_data.py`), date fixée au 25 novembre. `python3 tools/make_screens.py [fr|en] [écran…]`.

## 2.22 — 2026-11-26

### Corrigé
- **La recherche trouve « GuangNa 612 »**, comme l’appli nomme les feutres partout (liste, textes copiés) : un texte qui commence par une marque ou un produit cherche la suite dans ce produit.
- **Un lien se tape sans https://.** Le site d’un fournisseur et les liens d’un feutre acceptent « boutique.fr/x », comme le lien d’un coffret, et ajoutent https:// tout seuls.
- Un test de bout en bout lisait la taille d’une image avant qu’elle soit décodée et échouait une fois sur deux ; il attend maintenant l’image.

### Modifié
- **Par fournisseurs s’ouvre sur le meilleur total, port compris.** « Le moins cher de chaque feutre », qui ignore le port, reste dans la comparaison.
- **Chaque ligne de la liste par fournisseur se manipule** : le × retire un feutre de la liste, et un feutre sans prix a « Ajouter un prix » (qui ouvre sa fiche), ses quantités et « Acheté ». Par coffret, une phrase dit que la liste prend alors le prix des coffrets, pas celui des fournisseurs.
- **Un seul nom pour la liste : « À racheter ».** L’onglet du bas, la pastille de l’accueil et la liste portent le même nom ; « Mettre … à racheter » remplace « Ajouter … aux Courses ».
- **« Retirer ce numéro du coffret »** n’est plus coincé entre Précédent et Suivant : c’est un bouton à part, en bas de la fiche.
- **Le menu est rangé** : Trouver, Ma collection, Mes données, Réglages et aide, avec un titre. La ligne Thème dit lequel est choisi (clair, néon ou automatique).
- Les compteurs de Collection et Projets ne ressemblent plus au badge de la liste à racheter ; un lecteur d’écran les lit « Collection, 5 produits ».
- « Trouver par couleur » n’affiche plus deux fois la même consigne. Un coffret sans numéros n’affiche plus de filtres ni de recherche. Les prix d’un feutre ont toujours deux décimales (« 1,00 € »).
- La visite guidée montre l’onglet Projets à l’étape « Une photo, une page à colorier ».

### Accessibilité et lisibilité
- **Le thème clair atteint le contraste WCAG AA (4,5:1).** Les boutons principaux (Acheté, Suivant…), les étiquettes, les textes gris et les pastilles de réserve sont plus foncés ; avant, le texte blanc sur saumon n’avait que 2,8:1.
- La recherche de l’accueil a un nom pour les lecteurs d’écran et un texte d’exemple qui tient dans le champ (« Numéro, couleur, note… »).
- Le décor de feuillage ne passe plus derrière le bouton palette.

### Sous le capot
- `searchRest()` (`model/filter.js`), `cartQtyHTML()` et `cartUnpricedHTML()` (`ui/cart/html.js`), `themeLabel()`, rubriques de menu `{ h }` (`.mgh`), champ de choix avec son gestionnaire (`f.in`). Jetons du thème clair : `--mute`, `--accent`, `--accent-d`, `--reserve`, `--out`. Tests : `model-search`, `ui-home-tabs`, `ui-bottombar`, bout en bout `test_ergonomics`, `test_cart_suppliers`.

## 2.21 — 2026-11-26

### Corrigé
- **Un prix tapé avec sa devise n’est plus perdu.** Sur la fiche d’un feutre, « 1,50 € » était ignoré sans rien dire ; les frais de port « 4,90 € » devenaient 0. Les prix, les frais de port et le port offert acceptent maintenant la devise et les espaces (« 1 234,50 € ») ; un texte qui n’est pas un prix est signalé au lieu d’être effacé.
- **« Même prix pour tout le coffret » montre le prix déjà donné** chez le fournisseur choisi (il change avec le fournisseur), et le vider retire ce prix du coffret. Avant, le formulaire s’ouvrait vide et le prix ne pouvait plus être enlevé.
- **Le × de la liste de courses retire vraiment le feutre.** Un feutre épuisé restait dans la liste malgré le message « Retiré de la liste ». Il en sort maintenant (il reste noté épuisé) ; il y revient si tu le remets dans « Acheter plus tard » ou s’il est de nouveau épuisé après que tu l’as eu.
- **L’anglais reste là sans connexion.** Une appli lue en anglais pouvait s’ouvrir en français hors ligne (à la première ouverture après l’installation, ou après une mise à jour). La page en anglais demande maintenant au service worker de garder les traductions, et chaque nouvelle version les reprend ; un appareil en français ne les télécharge toujours pas.
- **Les numéros d’un coffret sont mieux lus.** « BG 101, BG 102 » donnait trois feutres (« BG », « 101 », « 102 ») ; « 1 - 120 » était refusé ; « BG101-BG120 » donnait un seul feutre. Les trois s’écrivent maintenant comme on s’y attend.

### Sous le capot
- `parseAmount()` (`model/cart/parse.js`) lit tous les montants des fournisseurs ; `supNum` et `supRec` s’en servent. `specTidy()` et `specRange()` dans `model/spec.js`.
- `S.k.x` : les feutres épuisés retirés de la liste (`{clé: 1}`), oubliés par `stockPart()` ; `mInfo()` donne `c` (dans la liste), utilisé par la liste, les compteurs et « Tout acheté ».
- Service worker : `KEEP` (fichiers gardés à la demande, repris à l’installation d’une version), message `{ keep }`, cache consulté sans la partie `?…` de l’adresse ; `EN_URL` porte la même empreinte que la balise de l’en-tête. Tests : `model-cart-skip`, `model-spec`, `model-suppliers`, structure `test_lean_page`.

## 2.20 — 2026-11-26

### Modifié
- **Une page plus légère.** La page publique passe de 571 à 496 ko (de 171 à environ 150 ko une fois compressée). Les traductions anglaises sont maintenant un fichier à part, `en.js`, que le site charge seulement pour les lecteurs dont la langue est l’anglais, ou quand tu passes à l’anglais (la première fois, il faut une connexion). Le JavaScript de la page est aussi désindenté. Rien ne change à l’écran.
- Le test de construction accepte de nouveau 520 ko (il avait été relevé à 640 ko avec les fournisseurs).
- **La visite guidée et la notice sont à jour.** La visite de la liste d’achat nomme les vrais choix (Par coffret, Par fournisseurs, Un fournisseur), l’échange, « Copier » et « Tout acheté », et une nouvelle étape montre les frais de port d’un fournisseur. La notice (« ? ») a une section « Gammes, tailles et fournisseurs ».
- **Les limites sont dites là où elles comptent.** Le meilleur total indique quand il n’a essayé que huit fournisseurs ; la photo du coloriage en entier dit que les tailles sont une estimation, comme si la photo cadrait une page A4.
- **Une carte de projet plus nette.** Les étiquettes « petite » / « grande » d’une couleur, la ligne du seuil et le choix « Par couleur / Par taille » ne se chevauchent plus et ne passent plus à la ligne.
- **Moins d’images, plus légères.** `docs/img` passe de 8,9 à 2,5 Mo : huit captures par langue au plus (celles que le README et l’écran d’installation utilisent, refaites pour les gammes, les tailles, les fournisseurs et la liste par fournisseur), réduites à 256 couleurs, avec des légendes plus courtes. Un test de structure refuse une image que rien n’utilise, ou de plus de 330 ko.

### Sous le capot
- `tools/buildlib/sources/compact.py` : retire l’indentation et les espaces de fin de ligne du code, sans jamais joindre des lignes ni toucher à une chaîne, un gabarit, une expression régulière ou un commentaire. `EN` devient `let EN = window.__EN || …`, `EN_URL`, `loadEnglish()` ; le build public écrit `en.js` et une balise de chargement dans l’en-tête avec l’empreinte du dictionnaire ; l’artifact et la page autonome gardent le dictionnaire dedans. Tests : structure `test_lean_page`.

## 2.19 — 2026-11-25

### Nouveau
- **La liste d’achat par fournisseur.** Dans « À racheter », un choix en haut : *Par coffret* (comme avant), *Le moins cher* (chaque feutre va chez le fournisseur qui le vend le moins cher, avec un sous-total par fournisseur) ou *Un fournisseur* (tout au même endroit, choisi dans la comparaison). Chaque ligne montre la quantité, le prix et un bouton qui ouvre le lien ; « Acheté » marche comme avant. Les feutres sans prix chez le fournisseur choisi sont listés à part.
- **Frais de port.** Un fournisseur peut avoir des frais de port et un montant à partir duquel le port est offert. Ils s’ajoutent au sous-total de chaque fournisseur, et une carte de comparaison montre ce que coûterait toute la liste chez chacun, port compris, le moins cher étant signalé.
- **Le total est toujours affiché** en bas de la liste. Sans prix, il dit d’en ajouter un ; il indique la part du port et le nombre de feutres sans prix.
- Le texte partagé ou copié suit le mode (un bloc par fournisseur).
- La visite des fournisseurs a une étape sur la liste.
- **Meilleur total.** En plus du « moins cher de chaque feutre », la comparaison propose *Meilleur total, port compris* : toutes les combinaisons jusqu’à huit fournisseurs sont essayées et la moins chère est gardée, ce qui peut utiliser moins de fournisseurs quand le port pèse plus qu’un prix plus bas.
- **Un fournisseur pour un feutre.** Dans la liste par fournisseurs, un bouton d’échange sur une ligne envoie ce feutre chez un autre fournisseur qui le vend (ou le remet chez le moins cher) ; le choix est gardé.
- **Par fournisseur : copier et acheté.** Chaque fournisseur a « Copier » (sa commande en texte, à coller dans sa boutique) et « Tout acheté ». Le bas de la liste donne le total de chaque fournisseur sous le total général.
- **Une comparaison plus légère.** La carte tient sur une ligne (le choix en cours et son total) qui s’ouvre sur les options, et se referme une fois l’une choisie.
- **Une carte de prix plus claire sur un feutre.** « Où l’acheter » est juste sous la carte de stock, les prix montrent la devise, et un prix qui vient du coffret est grisé au lieu de répéter « Prix du coffret » sur chaque ligne. Les prix ont deux décimales.

### Sous le capot
- `model/cart/plan.js` (`cartMode`, `cartOne`, `cartPlan`, `supShipping`) et `compare.js` (`cartOptimal`, `cartCurrent`, `cartCompare`) ; `S.k.sm`, `S.k.so`, `S.k.ov` ; `S.u[id].sp`, `.fr`. `ui/cart/supplier.js`, `ui/actions/cart-sup.js`. Tests : unitaires `model-cart-plan`, e2e `cart_suppliers`.

## 2.18 — 2026-11-25

### Nouveau
- **Plusieurs gammes sur un même coloriage.** Sur une page A4 et dans un projet, tu coches les gammes à combiner (acryliques, gel pens, alcool…) ; les propositions viennent de toutes, une au moins reste cochée, et ton choix est repris au projet suivant. Le **pailleté** n’est jamais choisi tout seul : avec *Pailleté en touches*, on peut remplacer un feutre par un pailleté à la main, et ce choix est gardé.
- **Par couleur ou par taille.** *Par couleur* prend le feutre le plus proche parmi toutes les gammes cochées. *Par taille* utilise une gamme pour les petites zones (le gel par défaut) et une autre pour les grandes (l’acrylique), avec un seuil en mm². Sur une page A4 (coloriage mystère compris : une cellule compte pour toute sa forme), le résultat montre le dessin entier avec les petites zones hachurées, et déplacer le seuil met à jour la légende, le PDF et le SVG sans refaire le calcul de la page. Sur un projet classique, tu ajoutes une photo du coloriage en entier : la taille des zones de chaque couleur y est mesurée, et tu peux corriger chaque ligne.
- **Types de coffret.** Standard, pailleté, métallisé, fluo, pastel, ou un type à toi, dans la fiche d’un coffret. Le catalogue type le coffret de gel pailleté.
- **Fournisseurs.** *Menu › Fournisseurs* : une liste à toi (une boutique ou un site, pas une marque). Sur chaque feutre, un prix, un lien et un bouton qui l’ouvre par fournisseur, le moins cher signalé ; *Même prix pour tout le coffret* remplit un coffret, et un feutre qui a son propre prix le garde. Les prix et liens de la liste de courses par coffret deviennent un premier fournisseur, « Ma boutique ».
- **Visites guidées par thème.** *Menu › Visites guidées* : la découverte, la page A4, les gammes et les tailles, les fournisseurs. La visite de découverte évoque les nouveautés.

### Modifié
- Le test de construction accepte une page de 640 ko (500 ko avant) : l’appli contient maintenant le mode par taille et les fournisseurs.

### Sous le capot
- Nouvelles sections enregistrées `t` (types) et `u` (fournisseurs), `S.k.f` / `S.k.h` (prix), champs de projet `gr`, `pa`, `rp`, et couleurs `[hex, clé, x, y, n, , classe, aire]` ; sauvegardes et fusions les gèrent.
- `mystery/size/` (`mysSizeApply`, `mysTwin`, `mysSizePreview`) : le Worker reste ouvert en mode par taille et répond à `{ th }`. `detect/size.js` (`detZoneSizes`). `projects/gammes.js`, `size*.js`, `page-a4-gam.js`, `page-a4-size*.js` ; `model/types.js`, `model/suppliers.js` ; `ui/prices/` ; `tour/steps-*.js`, `tour/choose.js`. Tests : unitaires `projects-gammes`, `mystery-size`, `projects-size`, `model-suppliers` ; e2e `page_a4_size`, `project_size`, `suppliers`, `tour_themes`.

## 2.17 — 2026-11-23

### Modifié
- **La feuille « À propos et licence » en dit plus** : une phrase qui dit à quoi sert l’appli, deux nouveaux liens (*Notes de version*, dans ta langue, et *Signaler un problème*), et un rappel : les pages A4 gardées avec un projet restent sur l’appareil et ne sont pas dans la sauvegarde, autant les enregistrer en PDF ou en SVG.

### Sous le capot
- `ui/help/about.js` : `changesUrl()` ; la phrase sur les pages A4 s’ajoute à l’autre phrase de confidentialité en mode local.

## 2.16 — 2026-11-23

### Nouveau
- **Voir la solution d’une page A4** : « Voir la solution » montre la page telle qu’elle sera une fois coloriée (chaque zone remplie avec son feutre, contours gardés, numéros cachés), et on peut l’enregistrer en SVG. Pour garder la surprise, elle est protégée deux fois : « Tu veux vraiment voir la solution ? », puis un petit calcul tiré au hasard (comme 2 + 7 = ?) ; une mauvaise réponse en propose un autre. Elle est proposée sur la page terminée et dans le projet créé depuis elle (pour les pages faites à partir de cette version).

### Sous le capot
- `mystery/out/solution.js` (`mysSolution`) : la carte des zones peinte avec les couleurs de la légende et placée sur la page ; `mysResult` donne `k` (millimètres par pixel de la grille) ; le Worker l’envoie avec le PDF. `projects/page-a4-sol.js` (`paSolSvg`, `paSolMark`, `paSolQuiz`, `paSolRight`, `paSolOpen`, `paSolOf`) et `page-a4-sol-kind.js` (feuilles `pasol`, `pasolbig`). Le projet garde le SVG de la solution dans IndexedDB (`sol`). Tests : `projects-solution`, e2e `test_page_a4_solution`.

## 2.15 — 2026-11-23

### Corrigé
- **Enregistrer la page A4 sur un téléphone** : le PDF et le SVG sont maintenant téléchargés sur le téléphone. Avant, un téléphone Android ouvrait le menu de partage, qui ne propose souvent pas d’enregistrer le fichier, et le SVG ne pouvait pas du tout être partagé. Sur iPhone et iPad, le menu de partage reste proposé d’abord, car il offre « Enregistrer dans Fichiers ». Le message dit maintenant que le téléchargement est lancé au lieu d’affirmer que le fichier est enregistré.
- **Le projet d’une page A4 n’affichait aucune couleur** : sa palette était écrite sous une forme que la liste ne lisait pas. Les projets faits avec les versions précédentes retrouvent leurs couleurs.

### Modifié
- **Un projet fait depuis une page A4 s’ouvre sur le coloriage vide**, plus sur la photo : la page s’affiche en grand (touche-la pour l’agrandir), avec « Enregistrer le PDF » et « Enregistrer le SVG » pour la récupérer. Sa vignette dans *Mes projets* est la page elle-même. La page est gardée sur l’appareil qui l’a créée.
- **« Lecture des couleurs » d’un projet de page A4 lit la légende du coloriage** : elle montre la palette numérotée de la page, et chaque feutre de la liste porte son numéro sur la page. Les réglages de la photo (balance des blancs, source) ne concernent que les projets faits depuis une photo.

### Sous le capot
- `exporters/deliver.js` : `dlShareFirst(navigator)` ; un vrai téléchargement d’abord, sauf sur iOS. `projects/page-a4-keep.js` : la page vide (SVG, PDF) dans IndexedDB `feutres-pages`, sous l’id du projet, effacée quand le projet n’existe plus. `projects/page-a4-proj.js` : `paProject` (venu de `page-a4-run.js`), `paPageThumb`, `paProjView`, `paReadHTML`, `pjpdf`, `pjsvg`. Un projet reçoit `a: 1` et des couleurs `[hex, clé, null, null, n]` ; `pjRows` accepte `#rrggbb` et donne `n`. Tests : `projects-page`, e2e `test_page_a4_project`.

## 2.14 — 2026-11-23

### Modifié
- **Une page *Précis* plus nette et plus fidèle** :
  - **Les traits fins et clairs sont gardés** : un liseré blanc ou argenté, des frettes, une couture claire étaient trop étroits pour un numéro et disparaissaient. Ce sont maintenant des zones à laisser en blanc ; la légende l’indique avec une case « Papier ».
  - **Les angles restent nets** : les rectangles (incrustations, cases entre les frettes, fenêtres) gardent leurs coins.
  - **Grille de calcul plus fine** (8 points par mm au lieu de 5), pour voir les détails de 1 mm. La page est plus longue à faire (environ 10 s sur ordinateur, davantage sur téléphone).
  - Seules les textures fines (une grille tissée, un tissu) sont adoucies ; frettes, coutures et contours restent nets ; les contours sont lissés légèrement.

### Dans les coulisses
- `ink/light.js` (`lineLight`, `lineHat`, `lineLenMm`) : chapeau haut-de-forme blanc, hors des textures, au moins 3 mm de long ; gardé comme zone pendant la fusion et donné au papier (`mysPaper`). `trace/corner.js` (`cornerMm` 0,8) : chaînes coupées aux virages de plus de 60° avant le lissage. `grid/texture.js` (`mysTexture`, `mysDetex`) : flou seulement dans les textures équilibrées. `trace/gauss.js` (`curveMm` 0,3). `grid/vote.js` (`voteMm`, éteint) : essayé et laissé éteint. Tests : `mystery-lines`, `mystery-smooth`.

## 2.13 — 2026-11-23

### Modifié
- **Nombre de couleurs de la page A4 : 10, 14, 18, 22, 26 ou 30** (au lieu de 10 à 20). Plus de couleurs rapprochent la page de la photo avec une grande gamme, ou la rendent plus difficile à colorier. Quand la gamme a moins de couleurs distinctes que demandé, la page utilise celles qu’elle a.
- **Plus de place pour le dessin** : la légende est compacte (numéro, pastille et nom sur une ligne) et se met à côté ou en dessous du dessin, là où elle laisse le plus grand dessin ; en *Auto*, les deux orientations sont essayées. Une photo carrée gagne 47 % de dessin, une photo large 38 %.

### Dans les coulisses
- `mystery/layout.js` (`mysLegBox`, options `legW`, `legH` à la place de `palW`, `palWLand`) et `out/legend.js` : cellules compactes, bloc à côté ou en dessous. Exemples du README refaits avec les meilleurs réglages. Tests : palette de 30 couleurs, placement de la légende.

## 2.12 — 2026-11-23

### Nouveau
- **Mode Précis** pour la page A4 (*Précis* dans la finesse), pour toute photo : beaucoup de petites zones (jusqu’à 2 mm²), des numéros plus petits dans les petites zones (jusqu’à 1,1 mm), chaque zone numérotée, et les couleurs vives ont plus de chances d’entrer dans la palette. Une texture fine (une grille tissée, un tissu) ne se morcelle plus en taches. Sur des photos de test, la page coloriée ressemble davantage à la photo, avec deux à quatre fois plus de zones qu’en *Fin*.
- **Mode Vitrail** (*Vitrail*) : les plombs sombres d’un vitrail ou d’un dessin à contours noirs sont détectés et dessinés comme des zones à part, entre deux traits, à colorier avec ton feutre le plus foncé (la légende l’indique : « zones sans numéro »). Chaque verre est une zone. Rien n’est imprimé en noir. Les couleurs d’une photo terne sont ravivées (balance des blancs, niveaux, saturation).
- **Redresser la photo** : après avoir choisi une photo, fais glisser ses 4 coins sur les bords de l’image (ils sont trouvés tout seuls sur un fond uni) ; la page est faite à partir de l’image redressée.
- **Coloriage mystère** : *Coloriage mystère* découpe chaque zone en cellules de 4, 6, 8, 10 ou 12 mm. Des cellules voisines portent souvent le même numéro : les contours ne laissent plus deviner le dessin, qui n’apparaît qu’une fois colorié. Les couleurs restent exactement les mêmes.
- **Jusqu’à 20 couleurs** (de 10 à 20, de 2 en 2). En *Précis* et *Vitrail*, toutes les couleurs demandées sont utilisées quand la gamme le permet : avec une grande gamme, plus de couleurs rapprochent la page de la photo.
- Une petite phrase sous la finesse dit à quoi sert chaque réglage.
- Le README montre deux exemples : photo, page à colorier, page coloriée.

### Dans les coulisses
- `src/js/mystery/` : nouvelle étape `ink` (`ink/`), `warp/` (homographie, redressement, coins automatiques), `color/vivid.js`, `ink/pen.js` ; préréglages `precise` et `lead` ; options `ink*`, `inkZone`, `penNote`, `vivid`, `chromaW`, `digitMinMm`, `blurMm` (`grid/blur.js`), `cellMm` (`zones/cells.js`, `zones/split.js`) (toutes éteintes dans les autres préréglages) ; 10 étapes. Écran : `projects/page-a4-warp.js`.
- Tests : `mystery-ink`, `mystery-lead`, `mystery-warp`, `mystery-cells` (unitaires), `test_page_a4_warp` (de bout en bout, avec une photo dessinée). Docs : `docs/app/architecture/mystery-ink.md`.

## 2.11 — 2026-11-23

### Nouveau
- **Page A4 à colorier.** Dans l’onglet **Projets**, une photo devient une page A4 numérotée à colorier, avec une colonne des feutres à utiliser (nom et couleur). Choisis le type de feutres, l’orientation, la finesse (rapide, normal, fin) et 10 à 14 couleurs, et ne garde si tu veux que les feutres que tu as en réserve. Enregistre la page en **PDF** ou en **SVG**, ou garde-la comme **projet** (la liste des feutres et une miniature). Les feutres de la page qui sont épuisés se mettent aux **Courses** d’un toucher. Tout est calculé sur le téléphone, hors connexion : la photo n’est jamais envoyée.

### Dans les coulisses
- Nouveau : `src/js/mystery/` (le module, 38 fichiers, noms en `mys…`, environ 69 Ko, 22 Ko compressés), `projects/page-a4-*.js` (la feuille « pa »), `css/projects/page-a4.css`, `data/i18n/en/projects-a4.json`, trois pages d’architecture et la référence générée.
- Le calcul tourne dans un Web Worker (le module est découpé dans le script de la page), avec une barre de progression et un bouton d’arrêt qui le coupe aussitôt ; sans Worker, il tourne sur le fil principal, une étape à la fois.
- `tools/bench/mystery/` : banc Node, page de mesure pour téléphone, lanceur Chrome sans écran.
- La limite de taille de la page dans `tests/structure/test_build.py` passe de 400 000 à 500 000 octets (la page fait maintenant environ 435 Ko).
- Tests : 42 tests unitaires du module, un test de bout en bout (photo, page, PDF, SVG, projet, anglais).

## 2.10 — 2026-11-22

### Nouveau
- **Une page d’accueil plus légère.** Un sélecteur **Collection | Projets** sous le titre : tes coffrets d’un côté, tes projets de coloriage de l’autre (en grille de miniatures). La recherche montre toujours la collection ; le bouton *+* n’apparaît que là.
- **Un nouveau titre.** La marque de l’icône, « Mes » en graisse fine et « feutres » en gras arrondi avec un trait de feutre dessous, aux couleurs du thème.
- **Compteurs en pastilles.** Épuisés, en réserve et à racheter sont trois petites pastilles au lieu de trois grosses cases ; elles ouvrent les mêmes listes.
- **Un fond « coloriage pour adultes »** : un mandala (thème Néon) et des feuillages (thème Clair), dessinés au trait fin avec quelques zones « coloriées ». Les images sont dessinées par code (`python3 tools/make_backdrop.py`) et vivent dans la feuille de style : rien n’est téléchargé.

### Modifié
- **Le thème Clair est maintenant celui de départ** (quand rien n’a été choisi). Menu › Thème propose toujours Néon et Automatique ; un choix déjà fait est conservé.
- L’en-tête est légèrement transparent, pour laisser voir le fond.

### Sous le capot
- Nouveau : `brand.js` (`ui/home`) (marque, titre, sélecteur), `css/header/brand.css`, `css/theme/backdrop.css` (généré), `tools/artwork/backdrop.py`. `ui.tab` garde la section (`col` ou `pro`) ; l’action `tab` la change ; `body[data-tab]` cache le bouton d’ajout côté projets.
- La recherche de l’accueil rafraîchit désormais tout l’accueil (`renderHome`) : une recherche faite côté projets montre la collection.
- Tests : le sélecteur et le titre ; les tests de bout en bout qui ouvrent un projet passent d’abord côté Projets.

## 2.9 — 2026-11-22

### Nouveautés
- **Quoi acheter ?** Dans un projet, quand des couleurs n’ont aucun feutre assez proche dans ta collection, une carte te le dit et propose les coffrets du catalogue qui les couvriraient en le moins de coffrets possible (trois au plus, du type du projet), avec ce que chacun couvre. Ajoute un coffret à ta liste de courses, ou dis que tu l’as déjà. Une couleur qu’aucun coffret du catalogue ne couvre est listée à part.
- **Par gamme** dans *Trouver par couleur* : en plus des feutres les plus proches, le feutre le plus proche de chaque gamme, pour trouver l’équivalent d’une couleur d’une marque à l’autre. Des filtres règlent la ressemblance voulue (de *quasi identique* à *à peu près*), ce que tu as ou non, et le type de feutres.
- **Mesurer ma gamme** (menu ⋯, ou menu d’un coffret) : colorie un petit aplat avec chaque feutre sur du papier blanc, dans l’ordre des numéros, photographie la feuille, et l’appli lit la vraie couleur de l’encre pour la garder comme couleur de ce feutre. Tu peux échanger deux lignes, sauter un feutre ou écarter une trace ; les lignes où un aplat ressemble plus à un autre feutre sont signalées et laissées de côté tant que tu ne les confirmes pas. L’enregistrement s’annule.
- **Supprimer un coffret**, avec une double vérification : une feuille montre ce qui part avec lui (réserves, favoris, notes, projets), tu coches une case, et seulement alors le bouton rouge fonctionne. Rien n’est perdu : ⋯ › *Coffrets supprimés* remet un coffret avec ses réserves, ses favoris et ses notes. Un coffret supprimé n’est plus proposé pour tes projets.
- **Des coffrets dans la liste de courses** : un coffret que tu veux acheter apparaît dans la liste (et dans le texte partagé) à côté des feutres à racheter, avec son prix et son lien.
- **Un banc d’essai pour le lecteur de photos** : des nuanciers photographiés dans 22 conditions simulées, avec la bonne réponse connue, mesurent combien de pastilles sont trouvées, de combien les couleurs s’écartent, et à quelle fréquence le bon feutre est dans les trois premiers. `python3 tests/run.py bench` le lance. Les photos sont simulées, pas de vraies.

### Améliorations
- **Les photos d’une page posée sur une table** sont lues : une page qui couvre moins de la moitié de l’image était prise pour un trou de la table et ne donnait rien.
- **Les photos « grainées »** (pièce sombre, lampe jaune, couleur foncée) sont lues : le lecteur mesure le bruit sur le papier et relève ses seuils en conséquence. Une photo nette est lue exactement comme avant. Sur la photo simulée la plus dure (tout va mal à la fois), la part de pastilles trouvées est passée de 2 % à 100 %.
- Un reflet ou une ombre franche sur une pastille peut encore donner une mauvaise couleur sans avertissement : c’est désormais mesuré, et écrit dans la documentation.

### Sous le capot
- Nouveaux dossiers : `calibrate/` (mesurer une gamme), `detect/` gagne le lecteur de traits et la mesure du bruit, `projects/buy-*.js` (quoi acheter), `ui/sets/` (supprimer, remettre, acheter un coffret), `ui/find/range.js`, `tools/bench/`. L’état gagne `k.w` (coffrets à acheter) ; un coffret supprimé garde ses données sous `e[id].z`. Les sauvegardes et les fusions portent les deux.
- Tests : le lecteur sur des photos difficiles, le lecteur de traits, l’appariement des traits, le planificateur d’achats, les limites du banc d’essai et des parcours de bout en bout pour chaque nouvelle feuille. Documentation : *Le banc d’essai*, *Mesurer sa gamme*, *Quoi acheter* dans Projets.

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
- **Documentation** dans `docs/app/` : structure de l’application, référence des fonctions et règles pour les développements futurs.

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
