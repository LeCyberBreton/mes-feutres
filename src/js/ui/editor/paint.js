/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file edPaint(): repaints everything that depends on the working colour.
 */

/**
 * Repaints everything that depends on the working colour; never re-creates the sliders, so a drag in
 * progress survives.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {{skip?: Element, fromHex?: boolean}} [o] - skip: the slider being dragged; fromHex: the hex field is the source
 */
function edPaint(L, o) {
  o = o || {};
  const root = L.el, hex = L.props.hex || '', ok = isHex(hex);
  const hsl = L.props.hsl || (L.props.hsl = [20, 55, 60]);
  setR(root, 'edprev', `<span class="dot${ok ? ccs(hex) : ' unk'}">${numHTML(edNum(L))}</span>`);
  if (!o.fromHex) { const hi = $('[data-in="hex"]', root); if (hi && document.activeElement !== hi) hi.value = hex; }
  let nm = ok ? `<b>${esc(colorName(hex))}</b><span>${hex2rgb(hex).map((v, i) => (LANG === 'en' ? 'RGB' : 'RVB')[i] + ' ' + v).join(' · ')}</span>` : `<span>${T('Aucune couleur pour l’instant.')}</span>`;
  if (L.props.orig && L.props.orig !== hex) nm += `<br><button class="lnk" data-act="crestore">${ic('undo')}${T('Couleur d’avant')} <i class="mini${ccs(L.props.orig)}"></i></button>`;
  setR(root, 'edname', nm);
  const put = (k, v, unit) => {
    const inp = $('input[data-k="' + k + '"]', root);
    if (inp && inp !== o.skip) inp.value = Math.round(v);
    setR(root, 'val-' + k, Math.round(v) + unit);
    return inp;
  };
  const hi = put('h', hsl[0], '°'), si = put('s', hsl[1], ' %'), li = put('l', hsl[2], ' %');
  const hr = Math.round(hsl[0]), sr = Math.round(hsl[1]), lr = Math.round(hsl[2]), tc = ok ? '#' + hex : '#ffffff';
  const stops = []; for (let x = 0; x <= 360; x += 30) stops.push(`hsl(${x},${Math.max(sr, 35)}%,${Math.min(72, Math.max(30, lr))}%)`);
  const paint = (inp, k, g) => { if (inp) dynSet('.ly' + L.id + ' input[data-k="' + k + '"]', { '--g': g, '--tc': tc }); };
  paint(hi, 'h', `linear-gradient(90deg,${stops.join(',')})`);
  paint(si, 's', `linear-gradient(90deg,hsl(${hr},0%,${lr}%),hsl(${hr},100%,${lr}%))`);
  paint(li, 'l', `linear-gradient(90deg,hsl(${hr},${sr}%,0%),hsl(${hr},${sr}%,50%),hsl(${hr},${sr}%,100%))`);
  const on = $('.pal button.on', root); if (on && on.dataset.hex !== hex) on.classList.remove('on');
  if (ok) { const nx = $('.pal button[data-hex="' + hex + '"]', root); if (nx) nx.classList.add('on'); }
  edFoot(L);
  if (L.kind === 'find') findResults(L);
}
