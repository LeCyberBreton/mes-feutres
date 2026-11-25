/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The « edit set » and « edit product » forms.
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
      { id: 'nums', label: T('Numéros sur les capuchons'), value: set.nums, area: true, live: true, hint: numsHint() },
      { id: 'stype', label: T('Type du coffret'), value: set.type, options: typeOptions(), hint: T('Un coffret pailleté n’est jamais proposé tout seul dans un coloriage : tu choisis où le mettre.') }
    ],
    extra: `<button class="btn ghost mt10" data-act="newtype">${T('Ajouter un type')}</button>` + (set.hidden ? `<button class="btn ghost mt10" data-act="unhide">${T('Réafficher {0}', plural(set.hidden, T('numéro masqué'), T('numéros masqués')))}</button>` : '') +
      `<button class="btn danger mt10" data-act="delset">${T('Supprimer ce coffret')}</button>`,
    onSubmit(v) {
      if (!v.name) return T('Donne un nom au coffret.');
      const ps = parseSpec(v.nums);
      if (ps.errors.length) return T('Numéros non reconnus : ') + ps.errors.join(', ');
      const o = { u: v.nums };
      if (v.stype !== set.type) o.t = v.stype;
      if (v.name !== set.name) o.n = v.name;                     /* an untouched (translated) catalogue name stays automatic */
      change({ e: { [set.id]: o } });
      toast(T('Coffret enregistré'));
    }
  });
}

/**
 * Opens the form that edits a product: its brand, its name and its kind of marker.
 * @param {Product} P - the product
 */
function openEditProduct(P) {
  openForm({
    title: T('Modifier le produit'), fields: [
      { id: 'brand', label: T('Marque'), value: P.brand, list: allBrands() },
      { id: 'pname', label: T('Produit'), value: P.name },
      { id: 'kind', label: T('Type de feutres'), value: P.kind, options: kindOptions(), hint: T('Une gamme se combine avec d’autres dans un coloriage ; le pailleté se règle au niveau du coffret.') }],
    onSubmit(v) {
      if (!v.pname) return T('Le nom du produit est vide.');
      const o = { b: v.brand, n: v.pname };
      if (v.kind !== P.kind) o.k = v.kind;
      change({ p: { [P.id]: o } });
      toast(T('Produit modifié'));
    }
  });
}
