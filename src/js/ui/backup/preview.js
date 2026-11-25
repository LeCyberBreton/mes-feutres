/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The preview shown when a backup text is checked: what it contains and what a merge would do.
 */

/**
 * The noun phrase of a merge category: "3 feutres", "2 couleurs"…
 * @param {string} c - category s | c | e | j | k | m | t | u
 * @param {number} n - how many
 * @returns {string}
 */
function mgUnit(c, n) {
  return c === 's' ? plural(n, T('feutre'), T('feutres')) : c === 'c' ? plural(n, T('couleur'), T('couleurs')) : c === 'e' ? plural(n, T('coffret'), T('coffrets')) :
    c === 'j' ? plural(n, T('projet'), T('projets')) : c === 't' ? plural(n, T('type de coffret'), T('types de coffret')) : c === 'u' ? plural(n, T('fournisseur'), T('fournisseurs')) : c === 'm' ? plural(n, T('favori ou note'), T('favoris ou notes')) : plural(n, T('réglage de courses'), T('réglages de courses'));
}

/**
 * The categories of a merge plan listed in words.
 * @param {Object} plan - merge plan from mergePlan()
 * @param {string} kind - "add" or "diff"
 * @returns {string}
 */
const mgList = (plan, kind) => ['s', 'c', 'e', 'j', 'k', 'm', 't', 'u'].filter(c => plan.cat[c] && plan.cat[c][kind]).map(c => mgUnit(c, plan.cat[c][kind])).join(' · ');

/**
 * A stock entry in words: "2 en réserve, épuisé".
 * @param {number[]} a - reserve, out and buyLater counts
 * @returns {string}
 */
function stockWord(a) {
  const w = [];
  if (a[0] > 0) w.push(T('{0} en réserve', a[0]));
  if (a[1]) w.push(T('épuisé'));
  if (a[2]) w.push(T('à racheter'));
  return w.join(', ') || T('rien');
}

/**
 * The list of the stock entries that differ between the data and the backup.
 * @param {Object} plan - merge plan from mergePlan()
 * @returns {string}
 */
function mgRowsHTML(plan) {
  const lim = 40, more = plan.rows.length - lim, nb = more > 0 ? T('et {0} autres…', more) : '';
  return plan.rows.slice(0, lim).map(r => {
    const i = r.key.indexOf(':'), set = M.smap[r.key.slice(0, i)], name = set ? set.product.brand + ' ' + r.key.slice(i + 1) : r.key;
    return `<div class="mrow"><b>${esc(name)}</b><small>${esc(T('ici : {0}', stockWord(r.a)))} · ${esc(T('sauvegarde : {0}', stockWord(r.b)))}</small></div>`;
  }).join('') + (nb ? `<div class="mrow"><small>${nb}</small></div>` : '');
}

/**
 * What a checked backup contains and the buttons to add, merge or replace.
 * @param {Object} plan - merge plan from mergePlan()
 * @param {Object} st - the state read from the backup
 * @returns {string}
 */
function bkPreviewHTML(plan, st) {
  let h = `<div class="prev">${T('Sauvegarde reconnue : {0}.', esc(backupSummary(st)))}</div>`;
  if (!plan.add && !plan.diff) h += `<div class="prev mt10">${T('Rien de nouveau : tout est déjà dans tes données.')}</div>`;
  else {
    h += '<div class="mg">';
    if (plan.add) h += `<p><b>${T('Nouveautés')}</b> · ${esc(mgList(plan, 'add'))}</p>`;
    if (plan.diff) h += `<p><b>${T('Valeurs différentes')}</b> · ${esc(mgList(plan, 'diff'))}</p>`;
    h += '</div>';
    if (plan.add) h += `<button class="btn mt12" data-act="bkmerge">${T('Ajouter ce qui manque')}</button><p class="hint2">${T('Tes données ne changent pas : seules les nouveautés sont ajoutées.')}</p>`;
    if (plan.diff) h += `<button class="btn ghost mt12" data-act="bkmergeb">${T('Fusionner : la sauvegarde l’emporte')}</button><p class="hint2">${T('Ajoute les nouveautés et remplace les valeurs différentes par celles de la sauvegarde.')}</p>`;
    if (plan.rows.length) h += `<details><summary>${T('Voir les différences')}</summary>${mgRowsHTML(plan)}</details>`;
  }
  return h + `<button class="btn danger mt16" data-act="bkapply" data-l0="${T('Remplacer mes données')}">${T('Remplacer mes données')}</button><p class="hint2">${T('Tout est remplacé : ce qui n’est pas dans la sauvegarde disparaît.')}</p>`;
}
