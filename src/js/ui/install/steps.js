/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Installing on a phone: the numbered steps of each device and browser.
 */

/**
 * The steps to follow on an iPhone or an iPad.
 * @param {boolean} safari - true in Safari, false in another browser
 * @returns {string[]} HTML of each step
 */
const instStepsIOS = safari => [
  safari ? T('Touche le bouton <b>Partager</b> (un carré avec une flèche vers le haut). Si tu ne le vois pas, touche d’abord <b>⋯</b>.')
    : T('Touche le bouton <b>Partager</b> (un carré avec une flèche vers le haut), près de l’adresse ou dans le menu du navigateur.'),
  T('Fais défiler la liste et touche <b>Sur l’écran d’accueil</b>.'),
  T('Touche <b>Ajouter</b>, en haut à droite.')
];

/**
 * The steps to follow for a kind of device and browser.
 * @param {string} p - a result of instPlatform(), other than "inapp" and "desktop"
 * @returns {string[]} HTML of each step
 */
function instSteps(p) {
  if (p === 'ios' || p === 'iosother') return instStepsIOS(p === 'ios');
  if (p === 'samsung') return [T('Touche le menu <b>☰</b>, en bas de l’écran.'), T('Touche <b>Ajouter la page à</b>, puis <b>Écran d’accueil</b>.'), T('Confirme avec <b>Ajouter</b>.')];
  if (p === 'firefox') return [T('Touche le menu <b>⋮</b>.'), T('Touche <b>Installer</b> ou <b>Ajouter à l’écran d’accueil</b>.'), T('Confirme avec <b>Ajouter</b>.')];
  return [T('Touche le menu <b>⋮</b>, en haut à droite.'), T('Touche <b>Ajouter à l’écran d’accueil</b> ou <b>Installer l’application</b>.'), T('Confirme avec <b>Installer</b>.')];
}

/**
 * A numbered list of steps.
 * @param {string[]} steps - HTML of each step
 * @returns {string}
 */
const instListHTML = steps => `<ol class="inst-steps">${steps.map(s => `<li><span>${s}</span></li>`).join('')}</ol>`;
