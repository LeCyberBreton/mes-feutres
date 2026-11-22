/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The sheet « Comparer »: the colour read and the two nearest markers side by side, large.
 */

/**
 * One column of the comparison: a large patch, the marker, its set, the distance and the button to take it.
 * @param {{m: Marker, d: number}} c - the marker and its distance to the colour read
 * @param {boolean} chosen - this is the marker the project uses now
 * @param {boolean} exact - the colour was read exactly
 * @returns {string}
 */
function pjCmpCol(c, chosen, exact) {
  const m = c.m;
  return `<div class="cmp-col"><i class="cmp-sw${ccs(m.color)}"></i><b>${esc(m.set.product.brand)} ${esc(m.num)}</b><small>${esc(T('coffret'))} ${esc(setShort(m.set))}</small>
    <small>${T('Écart {0}', fmt1(c.d))} · ${esc(photoWord(c.d, exact))}</small>
    <button class="btn${chosen ? ' ghost' : ''}" data-act="pjuse" data-key="${esc(m.key)}"${chosen ? ' disabled' : ''}>${chosen ? T('Choisi') : T('Choisir ce feutre')}</button></div>`;
}

/**
 * The content of the sheet: the colour read, then the two markers.
 * @param {Object} r - a row of pjRows() that has a second choice
 * @returns {string}
 */
function pjCmpHTML(r) {
  const read = `<div class="cmp-col"><i class="cmp-sw${ccs(r.hex)}"></i><b>${r.exact ? T('Couleur exacte') : T('Couleur lue')}</b><small>#${esc(r.hex)}</small></div>`;
  return `<div class="cmp-grid">${read}${pjCmpCol(r.use, true, r.exact)}${pjCmpCol(r.alt, false, r.exact)}</div>
    <p class="hint">${T('Plus l’écart est petit, plus le feutre ressemble à la couleur lue. Sous 3, la différence se voit à peine.')}</p>`;
}

/** Layer kind "pjcmp": the colour read of a project and its first two markers side by side (props: pid, i). */
KINDS.pjcmp = {
  draw(L) {
    L.sheet.innerHTML = head(T('Comparer deux feutres'), null) + `<div class="sh-scroll"><div class="cmp" data-r="cmp"></div><div class="sp26"></div></div>`;
    this.update(L);
  },
  update(L) {
    const p = pjGet(L.props.pid), r = p && pjRows(p).find(x => x.i === L.props.i);
    if (!r || !r.use || !r.alt) { closeLayer(L); return; }
    setR(L.el, 'cmp', pjCmpHTML(r));
  }
};
