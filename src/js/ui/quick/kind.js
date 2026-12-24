/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « qc » and the function that saves a pick and moves on.
 */

/** Layer kind "qc": quick colour mode, one number after the other. */
KINDS.qc = {
  draw(L) {
    L.sheet.classList.add('tall');
    L.props.tab = L.props.tab || 'pal';
    L.props.hsl = L.props.hsl || [20, 55, 60];
    L.sheet.innerHTML = head(T('Définir les couleurs'), '') + '<div class="bar"><i data-r="qbar"></i></div>' +
      '<div class="sh-scroll"><div data-r="qtop"></div>' + edHTML(L) + '<div class="sp14"></div></div><div class="qfoot" data-r="qfoot"></div>';
    if (L.props.tab === 'photo') phRender(L);
    this.update(L);
  },
  update(L) {
    const set = M.smap[L.props.sid];
    if (!set || !set.list.length) { closeLayer(L); return; }
    L.props.idx = Math.max(0, Math.min(set.list.length - 1, L.props.idx | 0));
    const t = setStats(set), num = set.list[L.props.idx], m = mInfo(set, num), c = m.color;
    setR(L.el, 'sub', esc(set.product.brand) + ' · ' + esc(setFull(set)) + ' — ' + t.known + ' / ' + t.total);
    $('[data-r="qbar"]', L.el).className = dynPct('w', 'width', t.total ? Math.round(100 * t.known / t.total) : 0);
    setR(L.el, 'qtop', `<div class="qnav"><button class="ibtn s" data-act="qmove" data-d="-1" aria-label="${T('Numéro précédent')}">${ic('back')}</button>
      <div class="qtx"><b>${T('n° {0}', esc(num))}</b><small>${T('{0} sur {1}', L.props.idx + 1, set.list.length)}${c ? ' · ' + esc(colorName(c)) : ' · ' + T('pas de couleur')}</small></div>
      <button class="ibtn s" data-act="qmove" data-d="1" aria-label="${T('Numéro suivant')}">${ic('next')}</button>
      <input type="text" data-in="qgo" placeholder="${T('Aller au n°')}" autocomplete="off" inputmode="numeric" aria-label="${T('Aller au numéro')}"></div>`);
    if (L.props.cur !== m.key) {          /* another marker: start from its saved colour (or from the last colour used) */
      L.props.cur = m.key; L.props.orig = c || ''; L.props.hex = c || '';
      if (c) L.props.hsl = hexHsl(c, L.props.hsl);
    }
    edPaint(L);
  }
};

/**
 * Quick mode: saves a colour for the current number and moves to the next marker without colour.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {string} hex - colour as "RRGGBB" (no #)
 */
function qcApply(L, hex) {
  const set = M.smap[L.props.sid]; if (!set) return;
  const m = mInfo(set, set.list[L.props.idx]);
  L.props.hsl = hexHsl(hex, L.props.hsl);
  if (m.color !== hex) change({ c: { [m.key]: hex } });
  const j = nextUncolored(M.smap[L.props.sid], L.props.idx);
  if (j >= 0) { L.props.idx = j; KINDS.qc.update(L); }
  else { toast(T('Toutes les couleurs sont définies ✓')); KINDS.qc.update(L); }
}
