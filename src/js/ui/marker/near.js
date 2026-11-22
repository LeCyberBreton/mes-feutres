/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The « Couleurs proches » / replacement block of a marker card.
 */

/**
 * Similar colours in all the sets; for an épuisé marker, the ones you still have.
 * @param {Marker} m - the marker (see mInfo)
 * @returns {string}
 */
function nearHTML(m) {
  if (!m.color) return '';
  const cell = x => `<div class="nb">${dotHTML(x.m, 'mgo')}<small>${esc(x.m.set.product.brand)}</small><em>${esc(closeWord(x.d))}</em></div>`;
  const more = stock => `<button class="more" data-act="mfind" data-hex="${m.color}" data-key="${esc(m.key)}"${stock ? ' data-stock="1"' : ''}>${T('Chercher plus large ›')}</button><button class="more" data-act="mrange" data-hex="${m.color}" data-key="${esc(m.key)}"${stock ? ' data-stock="1"' : ''}>${T('Équivalents par gamme ›')}</button>`;
  if (m.o) {
    const rep = nearest(m.color, { skip: m.key, stock: true, n: 6, max: 16 });
    return `<div class="near rep"><h4>${T('Épuisé : tes remplaçants')}</h4>` + (rep.length ? `<div class="nrow">${rep.map(cell).join('')}</div>` : `<p class="hint tight">${T('Aucune couleur proche en stock.')}</p>`) + more(1) + '</div>';
  }
  const near = nearest(m.color, { skip: m.key, n: 8, max: 16 });
  if (!near.length) return '';
  return `<div class="near"><h4>${T('Couleurs proches')}</h4><div class="nrow">${near.map(cell).join('')}</div>${more(0)}</div>`;
}
