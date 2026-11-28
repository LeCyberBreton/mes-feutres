/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The user guide in French, part 3: gestures, sets, backup and installation.
 */

/**
 * The last sections of the guide in French: gestures, adding a set, backup and installation.
 * @param {boolean} local - true when the data stays on this device
 * @returns {Array<Array>} [icon, title, html, open?]
 */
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
