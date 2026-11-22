/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Product cards grouped by brand.
 */

/**
 * A product card: mosaic, badges and name.
 * @param {Product} P - the product
 * @returns {string}
 */
function pcardHTML(P) {
  let out = 0, res = 0, best = null, bk = -1;
  for (const s of P.sets) { const t = setStats(s); out += t.out; res += t.res; if (t.known > bk) { bk = t.known; best = s; } }
  const names = P.sets.slice().sort((a, b) => (parseInt(shortName(a.name)) || 0) - (parseInt(shortName(b.name)) || 0)).map(s => shortName(s.name));
  const sub = !names.length ? T('Aucun coffret') : (names.every(n => /^\d+$/.test(n)) ? names.join(', ') + ' ' + T('coul.') : P.sets.map(s => s.name).join(', '));
  const label = T('{0} coffrets', P.sets.length);
  const many = P.sets.length > 1 ? `<span class="pill l" aria-label="${esc(label)}"><span class="full">${esc(label)}</span><span class="short">${ic('box')}${P.sets.length}</span></span>` : '';
  const stock = (out || res) ? `<span class="pill r">${out ? `<span>${ic('noway')}${out}</span>` : ''}${res ? `<span>${ic('layers')}${res}</span>` : ''}</span>` : '';
  const pills = many || stock ? `<div class="pills">${many}${stock}</div>` : '';
  return `<button class="pcard${P.sets.length > 1 ? ' stack' : ''}" data-act="prod" data-pid="${esc(P.id)}"><div class="pimg">${mosaicHTML(best)}${pills}</div><div class="ptxt"><b>${esc(P.name)}</b><small>${esc(sub)}</small></div></button>`;
}

/**
 * Groups products by brand (accent-insensitive).
 * @param {Product[]} prods - the products
 * @returns {Array<{brand: string, items: Product[]}>}
 */
function groupBrands(prods) {
  const groups = [], idx = {};
  for (const P of prods) {
    const k = fold(P.brand || '—');
    if (!(k in idx)) { idx[k] = groups.length; groups.push({ brand: P.brand || T('Autres'), items: [] }); }
    groups[idx[k]].items.push(P);
  }
  return groups;
}

/**
 * Product cards under one heading per brand.
 * @param {Product[]} prods - the products
 * @returns {string}
 */
const brandsHTML = prods => groupBrands(prods).map(g => `<section class="brand"><h2>${esc(g.brand)}</h2><div class="cards">${g.items.map(pcardHTML).join('')}</div></section>`).join('');
