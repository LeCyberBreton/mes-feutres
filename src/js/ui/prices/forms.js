/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The forms of the suppliers: add or edit one, and give the same price to a whole set.
 */

/**
 * Opens the form that adds a supplier (no id) or edits one.
 * @param {string} [id] - the supplier to edit
 */
function openSupForm(id) {
  const u = id ? supList().find(s => s.id === id) : null;
  openForm({
    title: u ? T('Modifier le fournisseur') : T('Nouveau fournisseur'), sid: id || '', submit: u ? T('Enregistrer') : T('Ajouter'),
    fields: [
      { id: 'sname', label: T('Nom'), value: u ? u.n : '', ph: T('Ex. Boutique Créa') },
      { id: 'ssite', label: T('Site (facultatif)'), value: u ? u.w : '', ph: 'https://', im: 'url' },
      { id: 'sship', label: T('Frais de port'), value: u && u.sp ? supPriceText(u.sp) : '', ph: '4,90', im: 'decimal', hint: T('Ajoutés au total de ce fournisseur dans la liste d’achat. Laisse vide si tu ne les connais pas.') },
      { id: 'sfree', label: T('Port offert dès'), value: u && u.fr ? supPriceText(u.fr) : '', ph: '50', im: 'decimal', hint: T('Facultatif : le montant d’achat à partir duquel il n’y a plus de frais de port.') }],
    extra: u ? `<button class="btn danger mt10" data-act="supdel">${T('Supprimer ce fournisseur')}</button>` : '',
    onSubmit(v) {
      const n = v.sname.trim().slice(0, 40), w = v.ssite.trim();
      if (!n) return T('Donne un nom au fournisseur.');
      if (w && !supLink(w)) return T('Le site doit commencer par http:// ou https://');
      if (supList().some(s => s.id !== id && fold(s.n) === fold(n))) return T('Ce fournisseur existe déjà.');
      change({ u: { [id || rid()]: { n, w, sp: supNum(v.sship), fr: supNum(v.sfree) } } });
      toast(u ? T('Fournisseur enregistré') : T('Fournisseur ajouté'));
    }
  });
}

/**
 * Opens the form that gives one supplier's price and link to a whole set (the markers that have their
 * own price at that supplier keep it).
 * @param {MarkerSet} set - the set
 */
function openSupSet(set) {
  const list = supList(); if (!list.length) return;
  openForm({
    title: T('Même prix pour tout le coffret'), sub: set.product.brand + ' · ' + set.name, submit: T('Appliquer'),
    fields: [
      { id: 'ssup', label: T('Fournisseur'), value: list[0].id, options: list.map(s => [s.id, s.n]) },
      { id: 'sprice', label: T('Prix d’un feutre'), im: 'decimal', ph: '1,50' },
      { id: 'slink', label: T('Lien (facultatif)'), ph: 'https://', im: 'url' }],
    onSubmit(v) {
      const r = supRec([v.sprice, v.slink]);
      if (!r.pr && !r.ln) return T('Indique un prix ou un lien.');
      if (v.slink.trim() && !r.ln) return T('Le lien doit commencer par http:// ou https://');
      change({ k: { h: { [set.id]: { [v.ssup]: [r.pr, r.ln] } } } });
      toast(T('Prix du coffret enregistré'));
    }
  });
}
