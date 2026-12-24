/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The CSV table (one line per marker).
 */

/**
 * One line per marker; opens in Excel, Numbers and Google Sheets. The separator follows the language
 * (; in French, "," in English).
 * @param {MarkerSet[]} sets - the sets
 * @returns {string}
 */
function csvText(sets) {
  const sep = LANG === 'en' ? ',' : ';', yes = T('oui'), no = T('non');
  const cell = (v, txt) => {
    let s = String(v == null ? '' : v);
    if (txt && /^[=+\-@\t\r]/.test(s)) s = "'" + s;                    /* a spreadsheet would take it for a formula */
    return /[",;\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const rows = [[T('Marque'), T('Produit'), T('Coffret'), T('Numéro'), T('Couleur (code)'), T('Nom de la couleur'), T('En réserve'), T('Épuisé'), T('À acheter'), T('Favori'), T('Note')].map(h => cell(h))];
  for (const set of sets) for (const n of set.list) {
    const m = mInfo(set, n);
    rows.push([cell(set.product.brand, 1), cell(set.product.name, 1), cell(setFull(set), 1), cell(n, 1), cell(m.color ? '#' + m.color : ''), cell(m.color ? colorName(m.color) : '', 1), cell(m.r),
      cell(m.o ? yes : no), cell(m.b ? yes : no), cell(m.fav ? yes : no), cell(m.note, 1)]);
  }
  return '\uFEFF' + rows.map(r => r.join(sep)).join('\r\n') + '\r\n';
}
