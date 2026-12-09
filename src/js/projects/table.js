/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « À la table »: the markers of a project in large print, in the order of their sets (the way they lie
 * in the boxes), each one ticked once coloured; the screen stays on while it is open.
 */

/**
 * The place of a marker in the boxes: the set (in the order of the collection), then its number in the set.
 * @param {Object} m - a marker
 * @returns {number}
 */
function pjTablePlace(m) {
  let k = 0;
  for (const P of M.prods) for (const s of P.sets) { if (s === m.set || s.id === m.set.id) return k * 10000 + Math.max(0, s.list.indexOf(m.num)); k++; }
  return 1e9;
}

/**
 * The rows of « À la table », in the order of the boxes; colours without a marker come last.
 * @param {Object} p - the project
 * @returns {Array} rows from pjRows()
 */
function pjTableRows(p) {
  const at = r => r.use ? pjTablePlace(r.use.m) : 2e9;
  return pjRows(p).map(r => [at(r), r]).sort((a, b) => a[0] - b[0] || a[1].i - b[1].i).map(x => x[1]);
}

/**
 * One line of « À la table »: the number of the page, the marker in large print, and the tick.
 * @param {Object} r - a row from pjRows()
 * @param {number} k - its place in the list (for colours without a number)
 * @returns {string} HTML
 */
function pjTableLine(r, k) {
  const m = r.use && r.use.m, name = m ? `${esc(m.set.product.brand)} <b>${esc(m.num)}</b>` : esc(T('Aucun feutre assez proche'));
  return `<button class="tb-l${r.dn ? ' on' : ''}" role="checkbox" aria-checked="${!!r.dn}" data-act="pjdone" data-i="${r.i}">` +
    `<span class="tb-n">${r.n || k + 1}</span>${m ? `<span class="dot${m.color ? ccs(m.color) : ' unk'}${m.o ? ' out' : ''}">${numHTML(m.num)}</span>` : '<span class="dot unk">–</span>'}` +
    `<span class="tb-t"><span>${name}</span><small>${m ? esc(T('coffret')) + ' ' + esc(setShort(m.set)) : ''}</small></span><span class="tb-c">${ic('check')}</span></button>`;
}

/**
 * Keeps the screen on while « À la table » is open (when the browser allows it), and again when it comes back.
 * @param {Object} L - the layer
 * @param {boolean} on - ask for it, or let it go
 */
function pjTableAwake(L, on) {
  const p = L.props;
  if (!on || !L.el.isConnected) { if (p.lock) p.lock.release().catch(() => { }); p.lock = null; return; }
  if (p.lock || document.hidden || !navigator.wakeLock) return;
  navigator.wakeLock.request('screen').then(l => { if (L.el.isConnected) p.lock = l; else l.release().catch(() => { }); }).catch(() => { });
}

/** Layer kind "pjtable": « À la table » for a project (props: id). */
KINDS.pjtable = {
  draw(L) {
    const p = pjGet(L.props.id); if (!p) { closeLayer(L); return; }
    L.sheet.classList.add('tall', 'tb-sh');
    L.sheet.innerHTML = head(esc(pjName(p)), T('À la table : les feutres dans l’ordre des coffrets')) + '<div class="sh-scroll"><div data-r="tbprog"></div><div class="tb-list" data-r="tblist"></div><div class="sp26"></div></div>';
    L.props.vis = () => { if (!document.hidden) { L.props.lock = null; pjTableAwake(L, true); } };
    document.addEventListener('visibilitychange', L.props.vis);
    pjTableAwake(L, true);
    this.update(L);
  },
  update(L) {
    const p = pjGet(L.props.id); if (!p) { closeLayer(L); return; }
    const rows = pjTableRows(p), done = rows.filter(r => r.dn).length;
    setR(L.el, 'tbprog', `<p class="tb-p">${T('Colorié : {0} sur {1}', done, rows.length)}</p>`);
    setR(L.el, 'tblist', rows.map(pjTableLine).join(''));
  },
  close(L) { pjTableAwake(L, false); document.removeEventListener('visibilitychange', L.props.vis); }
};

Object.assign(ACT, {
  /** Opens « À la table » for the open project. */
  pjtable(t, L) { openLayer('pjtable', { id: L.props.id }); }
});
