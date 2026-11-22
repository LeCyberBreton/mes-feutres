/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The « Nouvelle version disponible » banner (web and installed builds only).
 */

//#STANDALONE
/** The banner on screen, or null while it has not been shown (or after « Plus tard »). */
let updEl = null;

/** True once the banner was shown in this session: it is shown at most once. */
let updSeen = false;

/** Shows the banner « Nouvelle version disponible » with its « Recharger » and « Plus tard » buttons. */
function showUpdate() {
  if (updSeen) return;
  updSeen = true;
  updEl = document.createElement('div');
  updEl.className = 'upd'; updEl.setAttribute('role', 'status');
  updEl.innerHTML = `<span>${T('Nouvelle version disponible')}</span><button class="pillbtn main" data-act="updgo">${T('Recharger')}</button><button class="ibtn s" data-act="updno" aria-label="${esc(T('Plus tard'))}">${ic('x')}</button>`;
  document.body.appendChild(updEl);
}

/** Takes the banner off the screen (it does not come back before the next visit). */
function hideUpdate() { if (updEl) { updEl.remove(); updEl = null; } }
//#END
