/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Mesurer ma gamme » : the check screen (the photo with numbered pins, one row per marker, the button that saves).
 */

/**
 * The frame of the check screen: the photo, its pins, the summary and the rows. Written once per photo; the regions are then updated.
 * @param {string} url - the photo
 * @returns {string}
 */
const calSkeletonHTML = url => `<div class="cal-ph"><img src="${esc(url)}" alt="${esc(T('Photo des aplats'))}"><div data-r="calpins"></div></div>
  <p class="cal-sum" data-r="calsum"></p><div class="cal-rows" data-r="calrows"></div>
  <p class="hint tight">${T('Touche une ligne pour échanger deux aplats, sauter un feutre ou écarter un aplat.')}</p>`;

/**
 * The pins on the photo: a coloured circle with the number of the marker on each stroke that was read.
 * @param {Layer} L - the sheet « calib »
 * @param {Object} v - from calView()
 * @returns {string}
 */
function calPinsHTML(L, v) {
  const p = L.props;
  return p.slots.map((s, i) => s < 0 ? '' : `<i class="cal-pin ${dynPct('l', 'left', p.strokes[s].x * 100)} ${dynPct('t', 'top', p.strokes[s].y * 100)}${ccs(p.strokes[s].hex)}${i >= v.n ? ' extra' : ''}${p.sel === i ? ' on' : ''}${v.skip.has(i) ? ' warn' : ''}">${i < v.n ? esc(p.nums[i]) : '+'}</i>`).join('');
}

/**
 * The line above the rows: how many strokes were read for how many markers, what is left open, or what to touch.
 * @param {Layer} L - the sheet « calib »
 * @param {Object} v - from calView()
 * @returns {string}
 */
function calSumHTML(L, v) {
  const p = L.props, k = p.slots.filter(s => s >= 0).length, colon = LANG === 'en' ? ': ' : ' : ';
  const base = T('{0} lus pour {1}', plural(k, T('aplat'), T('aplats')), plural(v.n, T('feutre'), T('feutres')));
  if (p.sel >= 0) return `<b>${T('Touche la ligne avec laquelle échanger')}</b> ${T('(ou la même ligne pour annuler).')}`;
  const empty = p.slots.slice(0, v.n).filter(s => s < 0).length, extra = p.slots.slice(v.n).filter(s => s >= 0).length;
  if (!empty && !extra) return base + colon + T('tout est en face.');
  const open = [empty ? plural(empty, T('feutre sans aplat'), T('feutres sans aplat')) : '', extra ? plural(extra, T('aplat en trop'), T('aplats en trop')) : ''].filter(Boolean).join(', ');
  return base + colon + open + '. ' + T('Vérifie les numéros sur la photo.');
}

/**
 * One row: the marker with the colour it has now, the colour read on its stroke and how far apart they are; a warning when the stroke looks like another marker.
 * @param {Layer} L - the sheet « calib »
 * @param {Object} v - from calView()
 * @param {number} i - the row
 * @returns {string}
 */
function calRowHTML(L, v, i) {
  const p = L.props, st = p.slots[i] >= 0 ? p.strokes[p.slots[i]] : null, mk = i < v.n, dbt = mk && v.doubts[i];
  const dot = mk ? `<span class="dot${v.cur[i] ? ccs(v.cur[i]) : ' unk'}">${numHTML(p.nums[i])}</span>` : `<span class="dot unk">+</span>`;
  const gap = st && mk && v.cur[i] ? closeWord(dE00(hex2lab(st.hex), hex2lab(v.cur[i]))) : '';
  const txt = st ? `<i class="mini lg${ccs(st.hex)}"></i><span class="cal-tx"><b>${esc(colorName(st.hex))}</b><small>${mk ? (gap ? T('Par rapport à l’actuelle : {0}', gap.toLowerCase()) : T('Pas de couleur avant')) : T('Aplat en trop')}</small></span>` : `<span class="cal-tx"><small>${T('Pas d’aplat')}</small></span>`;
  const warn = dbt ? `<div class="pj-warn">${ic('alert')}<span>${T('Cet aplat ressemble plus au n° {0}.', esc(p.nums[dbt.to]))}</span><button class="pillbtn" data-act="calfix" data-i="${i}">${T('Échanger')}</button>${p.ok.has(i) ? '' : `<button class="pillbtn" data-act="calok" data-i="${i}">${T('Garder')}</button>`}</div>` : '';
  return `<div class="cal-r${p.sel === i ? ' on' : ''}${st ? '' : ' none'}"><button class="cal-row" data-act="calrow" data-i="${i}">${dot}<span class="cal-ar">${ic('next')}</span>${txt}</button>${warn}</div>`;
}

/**
 * The foot of the check screen: save the colours that are ready, or take another photo.
 * @param {Object} v - from calView()
 * @returns {string}
 */
const calFootHTML = v => `<div class="cal-ft"><button class="btn main" data-act="calsave"${v.saved ? '' : ' disabled'}>${v.saved ? T('Enregistrer {0}', plural(v.saved, T('couleur'), T('couleurs'))) : T('Rien à enregistrer')}</button><button class="btn ghost" data-act="calredo">${T('Refaire la photo')}</button></div>`;
