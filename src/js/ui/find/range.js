/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The « Par gamme » view of « Trouver par couleur »: the closest marker of every range, with the filters of exactness, ownership and kind.
 */

/** The largest colour distance (CIEDE2000) of each level of the exactness filter: almost identical, very close, close, roughly. */
const RANGE_LEVELS = [3, 6, 10, 16];

/**
 * The closest markers of every range (product) to a colour, the ranges in the order of their best match.
 * @param {string} hex - the colour, "RRGGBB"
 * @param {{max: number, own: string, skip?: string, kind?: string}} o - max: largest distance; own: "all", "mine" (only what you still have) or "buy" (only the sets you do not have); skip: a marker key to leave out; kind: a kind of marker
 * @returns {Array<{P: Product, items: Array<{m: Marker, d: number}>}>} at most three markers per range
 */
function rangeGroups(hex, o) {
  const pool = o.own === 'buy' ? 'gone' : o.own === 'mine' ? 'own' : 'all';
  const out = [], at = {};
  for (const x of nearest(hex, { pool, stock: o.own === 'mine', skip: o.skip, kind: o.kind, max: o.max, n: 600 })) {
    const P = x.m.set.product, g = at[P.id] || (at[P.id] = { P, items: [] });
    if (!g.items.length) out.push(g);
    if (g.items.length < 3) g.items.push(x);
  }
  return out;
}

/**
 * The kinds of marker that appear in the ranges: those of your sets and of the sets you could buy.
 * @returns {string[]} values of MKINDS
 */
const rangeKinds = () => MKINDS.filter(k => kindStats()[k] || goneIndex().some(e => e.m.set.product.kind === k));

/**
 * One marker of a range: its dot, its set and how close it is; a marker of a set you do not have opens the purchase menu.
 * @param {{m: Marker, d: number}} x - the marker and its distance
 * @returns {string}
 */
function rangeCell(x) {
  const gone = !!x.m.set.gone;
  return `<div class="nb${gone ? ' buy' : ''}">${dotHTML(x.m, gone ? 'gbuy' : 'mk')}<small>${esc(gone ? T('à acheter') : setShort(x.m.set))}</small><em>${esc(closeWord(x.d))}</em></div>`;
}

/**
 * The three groups of buttons above the ranges: what to look at, how exact, and which kind of marker.
 * @param {Layer} L - the sheet « find »
 * @returns {string}
 */
function rangeControlsHTML(L) {
  const ks = rangeKinds(), lv = L.props.lvl == null ? 2 : L.props.lvl;
  const lab = [T('Identique'), T('Très proche'), T('Proche'), T('Large')];
  return pjSeg('fown', L.props.own || 'all', [['all', T('Tout')], ['mine', T('Que j’ai')], ['buy', T('À acheter')]]) +
    `<div class="rg-sp"></div>` + pjSeg('flvl', lv, RANGE_LEVELS.map((d, i) => [i, lab[i]])).replace('class="seg"', 'class="seg sm"') +
    (ks.length > 1 ? `<div class="rg-sp"></div>` + pjSeg('fkd', L.props.kd || '', [['', T('Tous types')]].concat(ks.map(k => [k, esc(kindLabel(k))]))).replace('class="seg"', 'class="seg sm"') : '');
}

/**
 * The « Par gamme » view: the controls, then each range with its closest markers.
 * @param {Layer} L - the sheet « find » (props.hex is a valid colour)
 * @returns {string}
 */
function findRangeHTML(L) {
  const lv = L.props.lvl == null ? 2 : L.props.lvl, gs = rangeGroups(L.props.hex, { max: RANGE_LEVELS[lv], own: L.props.own || 'all', skip: L.props.skip, kind: L.props.kd || '' });
  const body = gs.length ? gs.map(g => `<div class="glabel">${esc(g.P.brand)} <small>${esc(g.P.name)} · ${esc(kindLabel(g.P.kind))}</small></div><div class="nrow">${g.items.map(rangeCell).join('')}</div>`).join('')
    : `<p class="hint tight">${T('Aucun feutre aussi proche dans cette sélection. Essaie « Large » ou « Tout ».')}</p>`;
  return `<div class="rg-ctl">${rangeControlsHTML(L)}</div>` + body;
}
