/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the product sheet.
 */

Object.assign(ACT, {
  /** Selects another set in a product sheet. */
  setsel(t, L) { L.props.sid = t.dataset.sid; L.props.f = 'all'; L.props.fam = ''; KINDS.product.update(L); const b = $('[data-r="body"]', L.el); if (b) b.scrollTop = 0; },
  /** Applies a filter chip (data-f). */
  filt(t, L) { L.props.f = t.dataset.f; KINDS.product.update(L); const b = $('[data-r="body"]', L.el); if (b) b.scrollTop = 0; },
  /** Toggles number order / hue order. */
  sort(t, L) { L.props.sort = L.props.sort === 'hue' ? 'num' : 'hue'; KINDS.product.update(L); },
  /** Opens the colour-family menu of a product sheet. */
  fam(t, L) {
    const set = curSet(L); if (!set) return;
    const fc = famCounts(set), items = [];
    const pick = id => () => { L.props.fam = id; KINDS.product.update(L); const b = $('[data-r="body"]', L.el); if (b) b.scrollTop = 0; };
    if (L.props.fam) items.push({ t: T('Toutes les couleurs'), i: 'x', fn: pick('') });
    for (const id of Object.keys(FAM)) if (fc[id]) items.push({ t: famLabel(id), s: plural(fc[id], T('feutre'), T('feutres')), c: FAM[id], fn: pick(id) });
    openMenu(items, T('Filtrer par couleur'));
  },
  /** Opens the ⋯ menu of a product sheet. */
  pmenu(t, L) {
    const P = M.pmap[L.props.pid], set = curSet(L); if (!P) return;
    const items = [];
    if (set) items.push({ t: T('Modifier ce coffret'), i: 'edit', fn: () => openEditSet(set) });
    items.push({ t: T('Ajouter un coffret à ce produit'), i: 'plus', fn: () => openNewSet(P, (pid, sid) => { L.props.sid = sid; KINDS.product.update(L); }) });
    if (set && set.list.length) items.push({ t: T('Définir les couleurs'), i: 'palette', fn: () => openLayer('qc', { sid: set.id, idx: Math.max(0, nextUncolored(set, -1)) }) });
    if (set && set.list.length) items.push({ t: T('Mesurer les couleurs avec une photo'), i: 'camera', fn: () => openLayer('calib', { sid: set.id }) });
    items.push({ t: T('Modifier le produit'), i: 'edit', fn: () => openEditProduct(P) });
    if (set && set.list.length) items.push({ t: T('Exporter ce coffret (PDF, CSV)'), i: 'down', fn: () => openLayer('export', { sid: set.id }) });
    if (set) items.push({ t: T('Supprimer ce coffret'), i: 'trash', dg: 1, fn: () => openLayer('delset', { sid: set.id }) });
    openMenu(items);
  },
  /** Starts the quick colour mode on the current set, at the first marker without a colour. */
  qc(t, L) { const set = curSet(L); if (set) openLayer('qc', { sid: set.id, idx: Math.max(0, nextUncolored(set, -1)) }); },
  /** Opens the « new set » form for the current product. */
  addset(t, L) { const P = M.pmap[L.props.pid]; if (P) openNewSet(P, (pid, sid) => { L.props.sid = sid; KINDS.product.update(L); }); },
  /** Opens the « edit set » form for the current set. */
  editset(t, L) { const set = curSet(L); if (set) openEditSet(set); }
});
