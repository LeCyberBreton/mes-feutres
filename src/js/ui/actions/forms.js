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
  /** Shows again the hidden numbers of a set. */
  unhide(t, L) { change({ e: { [L.props.sid]: { x: [] } } }); closeLayer(L); toast(T('Numéros réaffichés')); },
  /** Deletes a set (touch twice to confirm; with undo). */
  delset(t, L) {
    t.dataset.l0 = t.textContent;
    armed(L, 'del', t, T('Toucher encore pour confirmer'), () => {
      const set = M.smap[L.props.sid]; if (!set) return;
      const patch = { e: { [set.id]: { z: 1 } } };
      if (set.product.custom && set.product.sets.length <= 1) patch.p = { [set.product.id]: { z: 1 } };
      closeLayer(L); changeU(patch, T('Coffret supprimé'));
    });
  }
});
