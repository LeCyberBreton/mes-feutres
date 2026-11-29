/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Listening to the browser: it can offer to install (Android), and says when the app was installed.
 */

/** Draws the open install sheets again. */
function instRedraw() { for (const L of layers) if (L.kind === 'install') KINDS.install.draw(L); }

/**
 * Keeps the browser's install request on a phone, so that the sheet offers one button instead of steps.
 * @param {Event} e - the beforeinstallprompt event
 */
function instOnPrompt(e) {
  if (instPlatform(navigator) === 'desktop') return;
  e.preventDefault();
  instPrompt = e;
  instRedraw();
}

/** The app is installed: the invitation goes away and a message says where to find the app. */
function instOnInstalled() {
  instPrompt = null;
  lsSet(INST_KEY, 'done');
  for (const L of layers.slice()) if (L.kind === 'install') closeLayer(L);
  renderHome();
  toast(T('Application installée : ouvre-la depuis son icône'));
}

//#STANDALONE
window.addEventListener('beforeinstallprompt', instOnPrompt);
window.addEventListener('appinstalled', instOnInstalled);
//#END
