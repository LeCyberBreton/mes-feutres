/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the sheets that remove a set and put it back.
 */

Object.assign(IN, {
  /** The box of the confirmation sheet: ticking it switches the red button on, unticking it off. */
  delok(el, e) {
    const L = layerOf(el), b = L && $('[data-act="delgo"]', L.el); if (!L) return;
    L.props.ok = el.checked; if (b) { b.disabled = !el.checked; b.classList.toggle('armed', el.checked); }
  }
});

Object.assign(ACT, {
  /** Opens the confirmation sheet for a set (data-set). */
  delask(t) { if (M.smap[t.dataset.set]) openLayer('delset', { sid: t.dataset.set }); },
  /** Takes the set out of the collection, once the box is ticked; with undo. */
  delgo(t, L) {
    const set = M.smap[L.props.sid]; if (!set || !L.props.ok) return;
    closeLayer(L); changeU(deletePatch(set), T('Coffret supprimé : {0}', setBrand(set)));
  },
  /** Opens the list of the removed sets. */
  gone() { openLayer('gone'); },
  /** A marker of a set you do not have was touched (data-set): opens the purchase menu of that set. */
  gbuy(t) { const set = goneSets().find(s => s.id === t.dataset.set); if (set) openBuyMenu(set); },
  /** A set to buy was bought (data-set): it goes back into the collection, with undo. */
  wbought(t) {
    const set = goneSets().find(s => s.id === t.dataset.set); if (!set) return;
    changeU(restorePatch(set), T('Coffret acheté : {0}', setBrand(set)));
  },
  /** Opens the form of the shop link of a set to buy (data-set). */
  wlink(t) {
    const set = goneSets().find(s => s.id === t.dataset.set); if (!set) return;
    openForm({
      title: T('Lien d’achat'), sub: set.product.brand + ' · ' + set.product.name + ' · ' + setFull(set),
      fields: [{ id: 'ln', label: T('Lien d’achat'), value: kLink(set.id), ph: 'https://…', im: 'url', hint: T('L’adresse de la page où tu achètes ce coffret.') }],
      onSubmit(v) {
        const l = parseLink(v.ln); if (l.err) return T('Lien non reconnu : il doit ressembler à https://…');
        changeU({ k: { g: { [set.id]: { ln: l.v } } } }, T('Lien enregistré'));
      }
    });
  },
  /** Puts a removed set back (data-set), with undo. */
  gorest(t) {
    const set = goneSets().find(s => s.id === t.dataset.set); if (!set) return;
    changeU(restorePatch(set), T('Coffret remis : {0}', setBrand(set)));
  }
});
