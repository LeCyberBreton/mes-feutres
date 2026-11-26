/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The « new set » form.
 */

/**
 * The brands of the collection, for the suggestion list of a form.
 * @returns {string[]}
 */
function allBrands() { return Array.from(new Set(M.prods.map(p => p.brand).filter(Boolean))); }

/**
 * The help text under a « numbers » field.
 * @returns {string}
 */
function numsHint() { return T('Exemples : <b>1-120</b> · <b>600-959</b> · <b>001-010, 013-166</b> · <b>5, 8, 12</b> · <b>BG101, BG102</b> · <b>BG101-BG120</b>'); }

/**
 * Opens the form that adds a set (and a product when none is given).
 * @param {?Product} P - the product to add to, or null for a new product
 * @param {Function} [after] - called with (productId, setId) once added
 */
function openNewSet(P, after) {
  const fields = [];
  if (!P) {
    fields.push({ id: 'brand', label: T('Marque'), ph: T('Ex. GuangNa'), list: allBrands() });
    fields.push({ id: 'pname', label: T('Produit'), ph: T('Ex. Marqueurs acryliques'), list: Array.from(new Set(M.prods.map(p => p.name))), guess: 1 });
    fields.push({ id: 'kind', label: T('Type de feutres'), value: 'other', options: kindOptions(), hint: T('Une gamme se combine avec d’autres dans un coloriage ; le pailleté se règle au niveau du coffret.') });
  }
  fields.push({ id: 'name', label: T('Nom du coffret'), ph: T('Ex. 120 couleurs') });
  fields.push({ id: 'nums', label: T('Numéros sur les capuchons'), area: true, live: true, ph: '1-120', hint: numsHint() });
  fields.push({ id: 'stype', label: T('Type du coffret'), value: 'std', options: typeOptions(), hint: T('Un coffret pailleté n’est jamais proposé tout seul dans un coloriage : tu choisis où le mettre.') });
  openForm({
    title: P ? T('Ajouter un coffret') : T('Nouveau coffret'), sub: P ? P.brand + ' · ' + P.name : T('Une marque, un produit et son coffret.'), fields, submit: T('Ajouter'),
    onSubmit(v) {
      if (!P && (!v.brand || !v.pname)) return T('Indique la marque et le produit.');
      if (!v.name) return T('Donne un nom au coffret.');
      const ps = parseSpec(v.nums);
      if (ps.errors.length) return T('Numéros non reconnus : ') + ps.errors.join(', ');
      if (!ps.list.length) return T('Indique au moins un numéro (ex. 1-120).');
      const patch = {}; let pid;
      if (P) pid = P.id;
      else {
        const hit = M.prods.find(p => fold(p.brand) === fold(v.brand) && fold(p.name) === fold(v.pname));
        if (hit) pid = hit.id; else { pid = rid(); patch.p = { [pid]: { b: v.brand, n: v.pname, k: v.kind } }; }
      }
      const sid = rid();
      patch.e = { [sid]: { p: pid, n: v.name, u: v.nums } };
      if (v.stype && v.stype !== 'std') patch.e[sid].t = v.stype;
      change(patch);
      toast(T('Coffret ajouté'));
      if (after) after(pid, sid);
    }
  });
}
