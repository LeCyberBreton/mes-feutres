/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the suppliers: the list, the forms, and the price and link fields of the marker sheet.
 */

/**
 * Saves the price or the link of a marker at a supplier, keeping the other half of the record.
 * @param {string} key - the marker key
 * @param {string} sid - the supplier id
 * @param {{pr?: number, ln?: string}} part - what changes
 */
function supSave(key, sid, part) {
  const m = markerByKey(key), cur = m ? supQuote(m, sid) : { pr: 0, ln: '' };
  const own = S.k && isObj(S.k.f) && isObj(S.k.f[key]) ? supRec(S.k.f[key][sid]) : { pr: 0, ln: '' };
  const pr = part.pr != null ? part.pr : own.pr, ln = part.ln != null ? part.ln : own.ln;
  if (pr === own.pr && ln === own.ln) return;
  if (!own.pr && !own.ln && part.pr != null && pr === cur.pr && !ln) return;          /* the price of the set, left as it was */
  change({ k: { f: { [key]: { [sid]: [pr, ln] } } } });
}

/**
 * After a price or a link was saved: the cheapest mark and the buttons that open the links are brought up to
 * date in place (the fields are not replaced).
 * @param {Element} el - the field that was saved
 */
function supDone(el) {
  const L = layerOf(el), m = L && L.kind === 'marker' ? markerOf(L) : null;
  if (m) supSectionPatch(L, m);
}

Object.assign(ACT, {
  /** Opens the list of suppliers. */
  supmanage() { supOpen(); },
  /** Opens the form that adds a supplier. */
  supadd() { openSupForm(''); },
  /** Opens the form that edits a supplier. */
  supedit(t) { openSupForm(t.dataset.id); },
  /** The switch « Vendu ici » on the marker card: off, the supplier never gets this marker (its own price and the price of the set no longer count); on again, the price of the set is back. */
  supno(t) {
    const key = t.dataset.k, sid = t.dataset.s, m = markerByKey(key); if (!m) return;
    const no = !supQuote(m, sid).no, name = (supList().find(s => s.id === sid) || {}).n || '';
    changeU({ k: { f: { [key]: { [sid]: no ? [0, '', 1] : [0, ''] } } } }, no ? T('{0} ne vend pas ce feutre', name) : T('{0} vend ce feutre', name));
  },
  /** Opens the form that gives the same price to the whole set of the open marker. */
  supset(t, L) { const m = markerOf(L); if (m) openSupSet(m.set); },
  /** Deletes the supplier of the open form (its prices stay and come back with it; « Annuler » puts it back). */
  supdel(t, L) {
    const id = L.props.sid; if (!id) return;
    closeLayer(L);
    changeU({ u: { [id]: { z: 1 } } }, T('Fournisseur supprimé'));
  }
});

Object.assign(IN, {
  /** The price field of a supplier on the marker sheet: saved when the field is left; a text that is not a price is kept, with a message. */
  supprice(el) {
    const a = parseAmount(el.value, 100000);
    if (a.err) { toast(T('Prix non reconnu (ex. {0})', supEg())); return; }
    supSave(el.dataset.k, el.dataset.s, { pr: a.v }); supDone(el);
  },
  /** The supplier chosen in the form « Même prix pour tout le coffret »: the fields show what it already gives the set. */
  supsetpick(el) {
    const L = layerOf(el); if (!L) return;
    const r = supSetRec(L.props.setId, el.value), pf = $('[data-f="sprice"]', L.el), lf = $('[data-f="slink"]', L.el);
    if (pf) pf.value = supPriceText(r.pr);
    if (lf) lf.value = r.ln;
    setR(L.el, 'ferr', '');
  },
  /** The link field of a supplier on the marker sheet: saved when the field is left (« boutique.fr/x » gets https://), refused when it is not a web address. */
  suplink(el) {
    const l = parseLink(el.value);
    if (l.err) { toast(T('Lien non reconnu : il doit ressembler à https://…')); return; }
    el.value = l.v; supSave(el.dataset.k, el.dataset.s, { ln: l.v }); supDone(el);
  }
});
