# Le projet Mes feutres

Ce fichier fixe ce qui est propre à ce projet : son périmètre, les données
qu'il manipule et les décisions prises en application des autres specs.

## Périmètre

- **PROJ-001** L'application est un site statique, gratuit et sans compte :
  aucun code ne s'exécute côté serveur.
- **PROJ-002** Le projet n'a pas d'activité commerciale. Si cela change, le
  règlement sur la cyber-résilience est à réexaminer
  ([INC-050](18_incidents.md#obligations-propres-à-un-produit-commercial)).

## Sécurité

- **PROJ-003** Le niveau visé est le **niveau 1** de l'ASVS 5.0
  ([SEC-001](4_securite.md#niveau-visé)). Les chapitres sur
  l'authentification, les sessions, les jetons, les bases de données et
  WebRTC ne s'appliquent pas : l'application n'en utilise aucun
  ([SEC-002](4_securite.md#niveau-visé)).

## Données

- **PROJ-004** L'application NE DOIT envoyer aucune donnée de la personne à
  un serveur. Registre des traitements
  ([RGPD-010](5_donnees_personnelles.md#registre-et-durée-de-conservation)) :

| Donnée | Finalité | Base légale | Conservation | Stockage |
| --- | --- | --- | --- | --- |
| Carnet : réserve, notes, projets, miniatures, réglages | Faire fonctionner l'application | Aucun traitement par le mainteneur : les données ne quittent pas l'appareil | Jusqu'à l'effacement par la personne | Navigateur de la personne |
| Photos choisies pour une page à colorier | Calcul de la page | Idem | Le temps du calcul ; la page seulement si la personne la garde | Navigateur de la personne |
| Adresse IP de connexion | Acheminer les pages | Intérêt légitime (fournir et protéger le site) | Fixée par l'hébergeur | Cloudflare, sous-traitant situé aux États-Unis ; transfert encadré par son accord de traitement (clauses contractuelles types) |
| Rapport d'erreur réseau, seulement si la connexion au site échoue : adresse demandée, type d'erreur, durée, navigateur | Repérer les pannes d'accès au site | Intérêt légitime (fournir et protéger le site) | Fixée par l'hébergeur, qui indique ne pas conserver l'adresse IP avec le rapport | Cloudflare, comme ci-dessus |

## Journaux

- **PROJ-005** Le projet ne tient aucun journal et n'active pas ceux de
  l'hébergeur : les durées et les alertes de
  [JOU-020 et JOU-030](17_journalisation.md#conservation-accès-et-intégrité)
  sont sans objet.
- **PROJ-011** L'hébergeur ajoute de lui-même aux réponses les en-têtes `nel`
  et `report-to`, qui demandent au navigateur de lui signaler les échecs de
  connexion. Le projet ne les active pas et ne lit pas ces rapports. S'ils
  cessent ou changent, le registre et l'écran de PROJ-008 sont mis à jour.

## Décisions

- **PROJ-006** Le catalogue cite de vraies marques de feutres : c'est l'objet
  de l'application, pas une donnée de test. [CONF-044](2_confidentialite.md#données-de-test-et-exemples)
  s'applique à tout le reste. L'application précise qu'elle est indépendante
  de ces marques.
- **PROJ-007** La mise en ligne passe par GitHub Actions
  ([DEP-020](8_deploiement.md#déploiement-automatique)). L'intégration Git de
  l'hébergeur n'est pas utilisée, car elle publie l'identifiant de compte
  ([CONF-012](2_confidentialite.md#secrets-et-identifiants-techniques)).

## Information des personnes

- **PROJ-008** L'écran « Mentions légales et données », ouvert depuis
  « À propos », donne les informations de
  [DRO-001 et DRO-002](19_droits_et_information.md#informer-les-personnes).
  Toute modification du registre ci-dessus le met à jour dans la même PR.
- **PROJ-009** L'éditeur est un particulier et reste anonyme sur le site : son
  identité DOIT être à jour chez l'hébergeur.
- **PROJ-010** Le canal des demandes
  ([DRO-020](19_droits_et_information.md#répondre-aux-demandes)) est la page
  publique des issues du dépôt. Ce choix évite de publier une adresse ; l'écran
  rappelle de n'y écrire aucune donnée personnelle, et le mainteneur ne détient
  aucune donnée de la personne.
