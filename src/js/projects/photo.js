/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The photo kept above the list, with a ring on every colour read.
 */

/**
 * The photo kept above the list while you scroll; a ring marks each colour that was read.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {Array} rows - rows from pjRows()
 */
function pjPhoto(L, rows) {
  const box = $('[data-r="pphoto"]', L.el); if (!box) return;
  const p = pjGet(L.props.id), det = pjCanRead(p) ? pjDetFor(pjMode(p)) : null;
  if (!det) { if (box.__h) { box.innerHTML = ''; box.__h = ''; } return; }
  const rw = Math.max(2.2, 200 * (det.rad || 8) / det.W), zi = PJ_ZOOMS.indexOf(PJ.zoom), hide = !!L.props.phHide;
  const rings = rows.filter(r => r.x != null && r.y != null).map(r => `<i class="pj-ring${L.props.hl === r.i ? ' on' : ''} ${dynPct('l', 'left', r.x / 10)} ${dynPct('t', 'top', r.y / 10)} ${dynPct('w', 'width', rw)}${ccs(r.hex)}"></i>`).join('');
  const ctl = `<div class="pj-zc"><button class="stp" data-act="pjz" data-d="-1" aria-label="${esc(T('Zoom arrière'))}"${zi <= 0 ? ' disabled' : ''}>${ic('minus')}</button><b>${PJ.zoom}×</b><button class="stp" data-act="pjz" data-d="1" aria-label="${esc(T('Zoom avant'))}"${zi >= PJ_ZOOMS.length - 1 ? ' disabled' : ''}>${ic('plus')}</button><button class="stp" data-act="pjph" aria-label="${esc(T('Masquer la photo'))}">${ic('x')}</button></div>`;
  const html = hide ? `<div class="pj-bar"><button class="pj-tg" data-act="pjph">${ic('image')}${T('Voir la photo')}</button></div>`
    : `<div class="pj-wrap"><div class="ph-scroll pj-sc"><div class="ph-in ${dynPct('w', 'width', PJ.zoom * 100)}">${rings}</div></div>${ctl}</div>`;
  if (box.__h === html) return;
  let fx = 0.5, fy = 0.5;
  const old = $('.pj-sc', box);
  if (old && old.scrollWidth && old.scrollHeight) { fx = (old.scrollLeft + old.clientWidth / 2) / old.scrollWidth; fy = (old.scrollTop + old.clientHeight / 2) / old.scrollHeight; }
  if (PJ.focus) { fx = PJ.focus[0]; fy = PJ.focus[1]; PJ.focus = null; }
  box.innerHTML = html; box.__h = html;
  const inner = $('.ph-in', box), sc = $('.pj-sc', box);
  if (!inner || !sc) return;
  inner.insertBefore(PJ.cv, inner.firstChild);
  sc.scrollLeft = fx * sc.scrollWidth - sc.clientWidth / 2; sc.scrollTop = fy * sc.scrollHeight - sc.clientHeight / 2;
}
