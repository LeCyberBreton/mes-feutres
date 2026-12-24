/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The invitation to install, on the home screen of a phone, and the buttons of the invitation and of the sheet.
 */

/**
 * The card inviting to install the app: on a phone, in the browser, until it is refused or done.
 * @returns {string}
 */
function instCardHTML() {
  if (!ready || TOUR.on || ui.hq.trim() || !instPossible() || instPlatform(navigator) === 'desktop' || lsGet(INST_KEY)) return '';
  return `<div class="tinv"><div class="tinv-h"><span class="tinv-i">${ic('down')}</span><span class="tinv-t"><b>${T('Installe l’appli sur ton téléphone')}</b><small>${T('Une icône sur ton écran d’accueil, même sans connexion')}</small></span></div><div class="tinv-b"><button class="btn sm ghost" data-act="instno">${T('Non merci')}</button><button class="btn sm" data-act="inst">${T('Comment faire')}</button></div></div>`;
}

Object.assign(ACT, {
  /** « Comment faire »: opens the steps to install. */
  inst() { openLayer('install'); },
  /** Refuses the invitation for good on this device; the menu ⋯ still has the steps. */
  instno() { lsSet(INST_KEY, 'no'); renderHome(); toast(T('Tu retrouves l’installation dans le menu ⋯')); },
  /** Copies the address of the app. */
  instcopy() { copyText(instUrl(), T('Adresse copiée')).then(ok => { if (!ok) toast(T('Copie impossible — sélectionne le texte')); }); },
  /** « Installer maintenant »: shows the browser's own install window (its request can be used once). */
  instgo() {
    const e = instPrompt;
    if (!e) return;
    instPrompt = null;
    try { e.prompt(); } catch (err) { /* ignore */ }
    instRedraw();
  }
});
