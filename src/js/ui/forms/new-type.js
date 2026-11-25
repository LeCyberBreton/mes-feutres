/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The form that adds a type of set of your own (« Pinceau », « Craie »…), from the form of a set.
 */

/**
 * Opens the form that adds a type of set; the new type is added to the choice of the form of the set
 * that was open and chosen there.
 * @param {Layer} from - the form of the set (its choice of type is updated)
 */
function openNewType(from) {
  openForm({
    title: T('Nouveau type de coffret'), sub: T('Par exemple « Pinceau » ou « Craie ».'), submit: T('Ajouter'),
    fields: [{ id: 'tname', label: T('Nom du type'), ph: T('Ex. Pinceau') }],
    onSubmit(v) {
      const n = (v.tname || '').trim().slice(0, 30);
      if (!n) return T('Donne un nom au type.');
      if (typeIds().some(id => fold(typeName(id)) === fold(n))) return T('Ce type existe déjà.');
      const id = rid();
      change({ t: { [id]: { n } } });
      const sel = from && from.el && $('select[data-f="stype"]', from.el);
      if (sel) { const o = document.createElement('option'); o.value = id; o.textContent = n; sel.appendChild(o); sel.value = id; }
      toast(T('Type ajouté'));
    }
  });
}
