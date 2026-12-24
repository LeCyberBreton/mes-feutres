/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the form sheets.
 */

Object.assign(ACT, {
  /** Submits a form: reads the fields, shows the error or closes the sheet. */
  fsubmit(t, L) {
    const v = {};
    $$('[data-f]', L.el).forEach(el => { v[el.dataset.f] = el.value.trim(); });
    const err = L.props.onSubmit(v, L);
    if (err) { setR(L.el, 'ferr', esc(err)); return; }
    closeLayer(L);
  },
  /** Opens the form that adds a type of set, from the form of a set. */
  newtype(t, L) { openNewType(L); },
  /** Shows again the hidden numbers of a set. */
  unhide(t, L) { change({ e: { [L.props.sid]: { x: [] } } }); closeLayer(L); toast(T('Numéros réaffichés')); },
  /** Closes the « edit set » form and opens the sheet that asks twice before the set is deleted. */
  delset(t, L) { const sid = L.props.sid; closeLayer(L); if (M.smap[sid]) openLayer('delset', { sid }); }
});
