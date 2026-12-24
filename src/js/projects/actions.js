/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the project sheet.
 */

Object.assign(ACT, {
  /** Opens a project (data-id). */
  pj(t) { openLayer('proj', { id: t.dataset.id, hl: -1 }); },
  /** Sets the status of the project: in progress or done (data-v). */
  pjst(t, L) { pjSet(L, { st: +t.dataset.v }); },
  /** Zooms the project photo in or out (data-d). */
  pjz(t, L) { const i = PJ_ZOOMS.indexOf(PJ.zoom) + (+t.dataset.d); if (i < 0 || i >= PJ_ZOOMS.length) return; PJ.zoom = PJ_ZOOMS[i]; KINDS.proj.update(L); },
  /** Removes a colour from the project (with undo). */
  pjrm(t, L) { const p = pjGet(L.props.id); if (!p) return; const a = pjList(p).slice(), i = +t.dataset.i; if (!(i >= 0 && i < a.length)) return; a.splice(i, 1); L.props.hl = -1; pjSet(L, { p: a }, T('Couleur retirée')); },
  /** Lets the person choose another marker for a colour of the project. */
  pjalt(t, L) {
    const p = pjGet(L.props.id); if (!p) return;
    const r = pjRows(p).find(x => x.i === +t.dataset.i); if (!r) return;
    const apply = key => { const a = pjList(p).map(e => e.slice()); if (a[r.i]) { a[r.i][1] = key; pjSet(L, { p: a }); } };
    const items = [{ t: T('Choix automatique'), s: T('Le plus proche que tu as en stock'), i: 'check', fn: () => apply('') }];
    r.cands.slice(0, 8).forEach(c => items.push({ t: mLabel(c.m), s: photoWord(c.d, r.exact) + ' · ' + T('coffret') + ' ' + setShort(c.m.set), c: c.m.color, fn: () => apply(c.m.key) }));
    (r.glits || []).forEach(c => items.push({ t: mLabel(c.m), s: T('Pailleté') + ' · ' + photoWord(c.d, r.exact) + ' · ' + T('coffret') + ' ' + setShort(c.m.set), c: c.m.color, fn: () => apply(c.m.key) }));
    openMenu(items, T('Choisir un autre feutre'));
  },
  /** Touch on the project photo: points at a white (when asked to), selects the nearest colour, or reads and adds a new one. */
  pjtap(t, L, e) {
    const p = pjGet(L.props.id), det = pjCanRead(p) ? pjDetFor(pjMode(p)) : null; if (!det) return;
    const b = t.getBoundingClientRect(), xn = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), yn = Math.min(1, Math.max(0, (e.clientY - b.top) / b.height));
    if (L.props.wbPick) { pjPickWhite(L, p, xn, yn); return; }
    const W = det.W, H = det.H, rad = Math.max(det.rad || 8, 9);
    let hit = -1, hd = 1e9;
    pjList(p).forEach((s, i) => { if (!Array.isArray(s) || s[2] == null) return; const d = Math.hypot((xn - s[2] / 1000) * W, (yn - s[3] / 1000) * H); if (d < rad * 1.3 && d < hd) { hd = d; hit = i; } });
    let idx = hit;
    if (hit < 0) {                                         /* empty spot: read the colour there and add it */
      const sm = det.sample(xn, yn); if (!sm) return;
      if (pjIsPaper(sm, det)) { toast(T('Ici, c’est le papier : touche une pastille de couleur.')); return; }
      const a = pjList(p).concat([[pjHexFor(sm, pjMode(p), p.w), '', Math.round(xn * 1000), Math.round(yn * 1000)]]);
      idx = a.length - 1; L.props.hl = idx;
      pjSet(L, { p: a }, T('Couleur ajoutée'));
    } else { L.props.hl = idx; KINDS.proj.update(L); }
    const row = $('.pjr[data-i="' + idx + '"]', L.el); if (row) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  },
  /** Opens the ⋯ menu of the project. */
  pjmenu(t, L) {
    const p = pjGet(L.props.id); if (!p) return;
    const it = [{ t: T('Copier tous les feutres du projet'), i: 'copy', fn: () => copyText(pjText(p, pjRows(pjGet(p.id) || p), false), T('Liste copiée')).then(ok => { if (!ok) toast(T('Copie impossible ici')); }) }];
    if (pjCanRead(p)) it.push({ t: T('Relancer la détection des pastilles'), s: T('Remplace les couleurs de la liste'), i: 'refresh', fn: () => ACT.pjredo(null, L) });
    it.push({ t: T('Supprimer ce projet'), i: 'trash', dg: 1, fn: () => ACT.pjdel(null, L) });
    openMenu(it);
  },
  /** Copies what is to buy for the project. */
  pjcopy(t, L) { const p = pjGet(L.props.id); if (!p) return; copyText(pjText(p, pjRows(p), true), T('Liste copiée')).then(ok => { if (!ok) toast(T('Copie impossible ici')); }); },
  /** Opens the shopping list. */
  pjlist() { openLayer('cart'); },
  /** Puts the markers of the project that are épuisé on the shopping list. */
  pjtobuy(t, L) {
    const p = pjGet(L.props.id), list = p ? pjPending(pjRows(p)) : []; if (!list.length) return;
    const x = {}; for (const m of list) applyPatch(x, stockPart(m.key, m.r, m.o, 1));
    changeU(x, plural(list.length, T('feutre mis à racheter'), T('feutres mis à racheter')));
  },
  /** Shows or hides the project photo. */
  pjph(t, L) { L.props.phHide = !L.props.phHide; KINDS.proj.update(L); },
  /** Deletes the project (with undo). */
  pjdel(t, L) {
    const p = pjGet(L.props.id); if (!p) return;
    if (PJ.id === p.id) Object.assign(PJ, { id: '', cv: null, det: null, dex: null });
    closeLayer(L);
    changeU({ j: { [p.id]: { z: 1, t: '', p: [], no: '', n: '' } } }, T('Projet supprimé'));
  }
});
