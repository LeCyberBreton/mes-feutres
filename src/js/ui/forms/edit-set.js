/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The « edit set » and « rename product » forms.
 */

/**
 * Opens the form that edits a set (name, numbers, hidden numbers, deletion).
 * @param {MarkerSet} set - the set
 */
function openEditSet(set) {
  openForm({
    title: T('Modifier le coffret'), sub: set.product.brand + ' · ' + set.product.name, sid: set.id,
    fields: [
      { id: 'name', label: T('Nom du coffret'), value: set.name },
      { id: 'nums', label: T('Numéros sur les capuchons'), value: set.nums, area: true, live: true, hint: numsHint() }
    ],
    extra: (set.hidden ? `<button class="btn ghost mt10" data-act="unhide">${T('Réafficher {0}', plural(set.hidden, T('numéro masqué'), T('numéros masqués')))}</button>` : '') +
      (set.custom ? `<button class="btn danger mt10" data-act="delset">${T('Supprimer ce coffret')}</button>` : ''),
    onSubmit(v) {
      if (!v.name) return T('Donne un nom au coffret.');
      const ps = parseSpec(v.nums);
      if (ps.errors.length) return T('Numéros non reconnus : ') + ps.errors.join(', ');
      const o = { u: v.nums };
      if (v.name !== set.name) o.n = v.name;                     /* an untouched (translated) catalogue name stays automatic */
      change({ e: { [set.id]: o } });
      toast(T('Coffret enregistré'));
    }
  });
}

/**
 * Opens the form that renames a product and its brand.
 * @param {Product} P - the product
 */
function openRename(P) {
  openForm({
    title: T('Renommer le produit'), fields: [
      { id: 'brand', label: T('Marque'), value: P.brand, list: allBrands() },
      { id: 'pname', label: T('Produit'), value: P.name }],
    onSubmit(v) {
      if (!v.pname) return T('Le nom du produit est vide.');
      change({ p: { [P.id]: { b: v.brand, n: v.pname } } });
      toast(T('Produit renommé'));
    }
  });
}
