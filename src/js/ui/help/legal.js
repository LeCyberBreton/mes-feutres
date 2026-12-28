/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « legal »: who publishes and hosts the site, what happens to the data, and the rights of the person.
 */

/** Layer kind "legal": legal notice and privacy (specifications DRO-001 and DRO-002 of the repository). */
KINDS.legal = {
  draw(L) {
    L.sheet.classList.add('tall');
    L.sheet.innerHTML = head(T('Mentions légales et données'), '') + '<div class="sh-scroll"><div class="about">' +
      `<h4 class="sec">${T('Qui publie ce site')}</h4>` +
      `<p>${T('LeCyberBreton, un particulier, sans activité commerciale. La loi permet à un éditeur non professionnel de ne pas publier son identité, connue de l’hébergeur (article 1-1 de la loi du 21 juin 2004 pour la confiance dans l’économie numérique).')}</p>` +
      `<h4 class="sec">${T('Qui l’héberge')}</h4>` +
      `<p>${T('Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis. Téléphone : +1 888 99 FLARE.')}</p>` +
      `<h4 class="sec">${T('Ton carnet et tes photos')}</h4>` +
      `<p>${T('Ils restent dans ton navigateur, sur cet appareil. Rien n’est envoyé : l’éditeur ne peut ni les voir, ni les modifier, ni les effacer. Aucun cookie, aucun traceur.')}</p>` +
      `<p>${T('Tu en es maître : « Sauvegarde et restauration » les exporte, et effacer les données du site dans ton navigateur les supprime.')}</p>` +
      `<h4 class="sec">${T('Ta connexion au site')}</h4>` +
      `<p>${T('Pour t’envoyer les pages, l’hébergeur reçoit ton adresse IP, comme pour tout site web. But : fournir le site et le protéger (intérêt légitime). L’éditeur ne tient aucun journal ; la durée de conservation est fixée par l’hébergeur.')}</p>` +
      `<p>${T('Si la connexion au site échoue, ton navigateur peut envoyer à l’hébergeur un rapport technique : adresse demandée, type d’erreur, durée, navigateur utilisé. L’hébergeur le demande pour repérer les pannes ; ton navigateur retient cette consigne sept jours après ta dernière visite. Ce rapport ne contient ni ton carnet ni tes photos, et l’hébergeur indique ne pas conserver ton adresse IP avec lui.')}</p>` +
      `<p>${T('L’hébergeur peut traiter cette adresse hors de l’Union européenne, dans le cadre de son accord de traitement des données et des clauses contractuelles types de la Commission européenne.')}</p>` +
      `<h4 class="sec">${T('Tes droits')}</h4>` +
      `<p>${T('Tu peux demander l’accès à tes données, leur rectification, leur effacement ou la limitation de leur usage, et t’y opposer. Réponse sous un mois. Si elle ne te convient pas, tu peux saisir la CNIL.')}</p>` +
      `<p>${T('Le contact est public : n’y écris aucune donnée personnelle.')}</p>` +
      aboutLink('https://github.com/LeCyberBreton/mes-feutres/issues', 'share', T('Contacter l’éditeur'), 'GitHub · issues') +
      aboutLink('https://www.cloudflare.com/privacypolicy/', 'globe', T('Confidentialité chez l’hébergeur'), 'cloudflare.com') +
      aboutLink('https://www.cnil.fr/fr/plaintes', 'info', T('Saisir la CNIL'), 'cnil.fr') +
      '</div></div>';
  },
  update() { }
};
