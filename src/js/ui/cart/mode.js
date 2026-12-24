/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file How the shopping list is read: the three choices at the top of the list and the sentence that explains the chosen one.
 */

/**
 * What each way of reading the list does, in one sentence.
 * @param {string} mode - "set", "best", "opt" or "one"
 * @returns {string}
 */
const cartModeNote = mode => mode === 'set' ? T('Chaque coffret garde le prix et le lien que tu lui as donnés ici. Les fournisseurs ne servent pas.')
  : mode === 'one' ? T('Toute la liste chez le fournisseur choisi plus bas. Les feutres qu’il ne vend pas sont mis à part.')
  : mode === 'best' ? T('Chaque feutre va chez le fournisseur qui le vend le moins cher, sans compter le port.')
  : T('L’appli répartit les feutres entre tes fournisseurs pour payer le moins possible, frais de port compris.');

/**
 * The three ways to read the list — the price of each set, the cheapest between the suppliers (opens on the best
 * total, shipping included; « Le moins cher de chaque feutre » is in the comparison), everything at one supplier —
 * with the sentence that says what the chosen one does, and a way to add suppliers when there are none.
 * @param {string} mode - the current one: "set", "best", "opt" or "one"
 * @returns {string}
 */
function cartModeHTML(mode) {
  if (!supList().length) return `<div class="cardbox"><button class="rowx" data-act="supmanage"><span class="lbl">${T('Comparer des fournisseurs')}<small>${T('Ajoute-les avec leurs prix et leurs frais de port : la liste dit où acheter le moins cher.')}</small></span><span class="chev">${ic('next')}</span></button></div>`;
  return `<div class="cmode">${pjSeg('cmode', mode === 'best' ? 'opt' : mode, [['set', T('Prix des coffrets')], ['opt', T('Le moins cher')], ['one', T('Un seul fournisseur')]])}</div>` +
    `<p class="hint tight">${cartModeNote(mode)}</p>`;
}
