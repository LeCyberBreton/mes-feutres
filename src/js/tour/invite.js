/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The invitation card shown to returning users.
 */

/**
 * The card inviting returning users to take the tour.
 * @returns {string}
 */
function tourInviteHTML() {
  if (!ready || TOUR.on || tourSeen() || ui.hq.trim()) return '';
  return `<div class="tinv"><div class="tinv-h"><span class="tinv-i">${ic('compass')}</span><span class="tinv-t"><b>${T('Nouveau : la visite guidée')}</b><small>${T('Une minute pour découvrir les fonctions de l’appli, pas à pas.')}</small></span></div><div class="tinv-b"><button class="btn sm ghost" data-act="tourno">${T('Non merci')}</button><button class="btn sm" data-act="tour">${T('Lancer la visite')}</button></div></div>`;
}
