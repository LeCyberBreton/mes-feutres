/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « install »: how to put the app on the home screen of this phone.
 */

/** The browser's own install request (Android), kept until the person asks for it; null when there is none. */
let instPrompt = null;

/**
 * The address of the app, to open it in another browser or on a phone.
 * @returns {string}
 */
const instUrl = () => String(location.origin || '') + String(location.pathname || '').replace(/index\.html$/, '');

/**
 * The address of the app, with the button that copies it.
 * @returns {string}
 */
const instCopyHTML = () => `<p class="inst-url">${esc(instUrl())}</p><button class="btn ghost" data-act="instcopy">${T('Copier l’adresse')}</button>`;

/**
 * The part of the sheet that depends on the device: the steps, the install button, or how to get to a browser that can install.
 * @param {string} p - a result of instPlatform()
 * @returns {string}
 */
function instBodyHTML(p) {
  if (p === 'inapp') return `<p>${T('Cette page est ouverte dans le navigateur d’une autre application, qui ne permet pas l’installation. Copie l’adresse, puis ouvre-la dans <b>Safari</b> (iPhone) ou <b>Chrome</b> (Android).')}</p>` + instCopyHTML();
  if (p === 'desktop') return `<p>${T('Ouvre cette adresse sur ton téléphone, puis suis les étapes.')}</p>` + instCopyHTML() +
    `<h3>iPhone (Safari)</h3>${instListHTML(instSteps('ios'))}<h3>Android (Chrome)</h3>${instListHTML(instSteps('android'))}`;
  if (instPrompt) return `<p>${T('Un seul bouton suffit : confirme ensuite dans la fenêtre qui s’affiche.')}</p><button class="btn" data-act="instgo">${T('Installer maintenant')}</button>`;
  return instListHTML(instSteps(p)) + `<p>${T('L’icône <b>Mes feutres</b> est alors sur ton écran d’accueil : ouvre toujours l’appli depuis cette icône.')}</p>`;
}

/**
 * On an iPhone, the warning about data already entered in the browser: the installed app may not see it.
 * @param {string} p - a result of instPlatform()
 * @returns {string}
 */
function instDataHTML(p) {
  if ((p !== 'ios' && p !== 'iosother') || ![S.s, S.c, S.e, S.m].some(o => Object.keys(o).length)) return '';
  return `<div class="inst-warn"><p>${T('<b>Tu as déjà saisi des données ?</b> Sur iPhone, l’appli installée peut démarrer vide. Fais d’abord une sauvegarde, puis restaure-la dans l’appli installée.')}</p><button class="btn ghost" data-act="bkopen">${T('Sauvegarde et restauration')}</button></div>`;
}

/** Layer kind "install": the steps to install the app on a phone. */
KINDS.install = {
  draw(L) {
    const p = instPlatform(navigator);
    L.sheet.innerHTML = head(T('Installer l’application'), T('Une icône sur ton écran d’accueil, même sans connexion')) +
      `<div class="sh-scroll"><div class="inst">${instDataHTML(p)}${instBodyHTML(p)}</div></div>`;
  },
  update() { }
};
