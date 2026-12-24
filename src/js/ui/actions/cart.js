/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the shopping list.
 */

Object.assign(ACT, {
  /** Changes the quantity to buy of a marker (data-d). */
  cqty(t) {
    const set = M.smap[t.dataset.set]; if (!set) return;
    const m = mInfo(set, t.dataset.num), q = Math.max(1, Math.min(99, kq(m.key) + (+t.dataset.d || 0)));
    change({ k: { q: { [m.key]: q > 1 ? q : 0 } } });
  },
  /** Records one marker as bought (with undo). */
  cbought(t) {
    const set = M.smap[t.dataset.set]; if (!set) return;
    changeU(boughtPatch([mInfo(set, t.dataset.num)]), T('Noté comme acheté'));
  },
  /** Records every marker of a set as bought (with undo). */
  cboughtall(t) {
    const set = M.smap[t.dataset.set]; if (!set) return;
    const ms = set.list.map(k => mInfo(set, k)).filter(m => m.c), n = plural(ms.length, T('feutre'), T('feutres'));
    if (ms.length) changeU(boughtPatch(ms), T('Achats notés : {0}', n));
  },
  /** Removes a marker from the shopping list (with undo): « acheter plus tard » is turned off, and an épuisé marker stays épuisé but is no longer to buy. */
  cunbuy(t) {
    const set = M.smap[t.dataset.set]; if (!set) return;
    const m = mInfo(set, t.dataset.num), p = stockPart(m.key, m.r, m.o, 0);
    if (m.o) applyPatch(p, { k: Object.assign({ x: { [m.key]: 1 } }, S.k && S.k.q && S.k.q[m.key] ? { q: { [m.key]: 0 } } : {}) });
    changeU(p, T('Retiré de la liste'));
  },
  /** Opens the price and link form of a set. */
  cprice(t) {
    const set = M.smap[t.dataset.set]; if (!set) return;
    const pr = kPrice(set.id), ln = kLink(set.id), eg = LANG === 'en' ? '1.20' : '1,20';
    openForm({
      title: T('Prix et lien'), sub: set.product.brand + ' · ' + set.product.name + ' · ' + setFull(set),
      fields: [
        { id: 'pr', label: T('Prix d’un feutre'), value: pr ? fmtNum(pr, false) : '', ph: eg, im: 'decimal', hint: T('Sert à calculer le total de la liste. Laisse vide pour ne rien calculer.') },
        { id: 'cu', label: T('Devise'), value: kCur(), ph: '€', max: 4, chips: ['€', '$', '£', 'CHF'], hint: T('La même pour tous les coffrets.') },
        { id: 'ln', label: T('Lien d’achat'), value: ln, ph: 'https://…', im: 'url', hint: T('L’adresse de la page où tu rachètes ce coffret.') }
      ],
      extra: (ln ? `<a class="btn ghost mt10" href="${esc(ln)}" target="_blank" rel="noopener noreferrer">${T('Ouvrir le lien')}</a>` : '') +
        ((pr || ln) ? `<button class="btn danger mt10" data-act="cclear" data-set="${esc(set.id)}">${T('Effacer le prix et le lien')}</button>` : ''),
      onSubmit(v) {
        const p = parsePrice(v.pr); if (p.err) return T('Prix non reconnu (ex. {0})', eg);
        const l = parseLink(v.ln); if (l.err) return T('Lien non reconnu : il doit ressembler à https://…');
        const cu = v.cu.trim().slice(0, 4), patch = { k: { g: { [set.id]: { pr: p.v, ln: l.v } } } };
        if (cu && cu !== (S.k && S.k.cu)) patch.k.cu = cu;
        changeU(patch, T('Prix et lien enregistrés'));
      }
    });
  },
  /** Clears the price and link of a set (with undo). */
  cclear(t, L) { changeU({ k: { g: { [t.dataset.set]: { pr: 0, ln: '' } } } }, T('Prix et lien effacés')); if (L) closeLayer(L); },
  /** Copies a suggestion chip (a currency, say) into its form field. */
  fchip(t, L) { const el = L && $('[data-f="' + t.dataset.t + '"]', L.el); if (el) el.value = t.dataset.v; },
  /** Shares the shopping list (share sheet), or copies it. */
  async cshare() {
    const txt = cartText();
    try { if (navigator.share) { await navigator.share({ title: T('Liste de courses'), text: txt }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    copyText(txt, T('Liste copiée')).then(ok => { if (!ok) toast(T('Copie impossible ici')); });
  },
  /** Copies the shopping list. */
  ccopy() { copyText(cartText(), T('Liste copiée')).then(ok => { if (!ok) toast(T('Copie impossible ici')); }); }
});
