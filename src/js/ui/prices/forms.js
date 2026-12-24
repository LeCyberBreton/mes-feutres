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
      const n = v.sname.trim().slice(0, 40), site = parseLink(v.ssite), w = site.v || '';
      if (!n) return T('Donne un nom au fournisseur.');
      if (site.err) return T('Lien non reconnu : il doit ressembler à https://…');
      if (supList().some(s => s.id !== id && fold(s.n) === fold(n))) return T('Ce fournisseur existe déjà.');
      if (parseAmount(v.sship, 10000).err) return T('Frais de port non reconnus (ex. {0})', supEg());
      if (parseAmount(v.sfree, 10000).err) return T('Montant du port offert non reconnu (ex. {0})', '50');
      change({ u: { [id || rid()]: { n, w, sp: supNum(v.sship), fr: supNum(v.sfree) } } });
      toast(u ? T('Fournisseur enregistré') : T('Fournisseur ajouté'));
    }
  });
}

/**
 * An example of price in the language of the page, for the error messages.
 * @returns {string}
 */
const supEg = () => (LANG === 'en' ? '1.20' : '1,20');

/**
 * The price and the link that one supplier gives to a whole set (S.k.h), checked.
 * @param {string} setId - the set
 * @param {string} sid - the supplier
 * @returns {{pr: number, ln: string}}
 */
const supSetRec = (setId, sid) => { const h = S.k && isObj(S.k.h) && isObj(S.k.h[setId]) ? S.k.h[setId] : {}; return supRec(h[sid]); };

/**
 * Opens the form that gives one supplier's price and link to a whole set (the markers that have their
 * own price at that supplier keep it). The fields show what the chosen supplier already gives the set;
 * emptied, they take the price of the set away.
 * @param {MarkerSet} set - the set
 */
function openSupSet(set) {
  const list = supList(); if (!list.length) return;
  const first = (list.find(s => { const r = supSetRec(set.id, s.id); return r.pr || r.ln; }) || list[0]).id, cur = supSetRec(set.id, first);
  openForm({
    title: T('Même prix pour tout le coffret'), sub: set.product.brand + ' · ' + set.name, submit: T('Appliquer'), setId: set.id,
    fields: [
      { id: 'ssup', label: T('Fournisseur'), value: first, options: list.map(s => [s.id, s.n]), in: 'supsetpick' },
      { id: 'sprice', label: T('Prix d’un feutre'), value: supPriceText(cur.pr), im: 'decimal', ph: supEg(), hint: T('Laisse le prix et le lien vides pour retirer le prix du coffret chez ce fournisseur.') },
      { id: 'slink', label: T('Lien (facultatif)'), value: cur.ln, ph: 'https://', im: 'url' }],
    onSubmit(v) {
      const a = parseAmount(v.sprice, 100000), l = parseLink(v.slink), r = supRec([a.v, l.v || '']), old = supSetRec(set.id, v.ssup);
      if (a.err) return T('Prix non reconnu (ex. {0})', supEg());
      if (l.err) return T('Lien non reconnu : il doit ressembler à https://…');
      if (!r.pr && !r.ln && !old.pr && !old.ln) return T('Indique un prix ou un lien.');
      change({ k: { h: { [set.id]: { [v.ssup]: [r.pr, r.ln] } } } });
      toast(r.pr || r.ln ? T('Prix du coffret enregistré') : T('Prix du coffret retiré'));
    }
  });
}
