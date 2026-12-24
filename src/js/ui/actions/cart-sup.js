/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the shopping list by supplier.
 */

/**
 * The group of the plan being shown that belongs to a supplier.
 * @param {string} id - the supplier id
 * @returns {?Object}
 */
const cartGroupOf = id => { const p = cartCurrent(); return p ? p.groups.find(g => g.s.id === id) || null : null; };

Object.assign(ACT, {
  /** Chooses how the list is read: by set, by supplier (the cheapest or the best total) or one supplier. */
  cmode(t, L) { const v = t.dataset.v; if (['set', 'best', 'opt', 'one'].includes(v)) { L.props.cmp = v === 'one'; change({ k: { sm: v } }); } },
  /** Chooses one supplier for the whole list (and reads the list that way). */
  cone(t, L) { if (supList().some(s => s.id === t.dataset.id)) { L.props.cmp = false; change({ k: { sm: 'one', so: t.dataset.id } }); } },
  /** Opens or closes the comparison of the suppliers. */
  ccmp(t, L) { L.props.cmp = !L.props.cmp; KINDS.cart.update(L); },
  /** Records every marker of a supplier as bought (with undo). */
  cgbought(t) {
    const g = cartGroupOf(t.dataset.id); if (!g) return;
    changeU(boughtPatch(g.lines.map(l => l.m)), T('Achats notés : {0}', plural(g.lines.length, T('feutre'), T('feutres'))));
  },
  /** Copies the order of one supplier. */
  cgcopy(t) {
    const g = cartGroupOf(t.dataset.id); if (!g) return;
    copyText(cartTextGroup(g).join('\n'), T('Commande copiée')).then(ok => { if (!ok) toast(T('Copie impossible ici')); });
  },
  /** Changes the supplier of one marker in the list by supplier (a menu: automatic, or a supplier that sells it). */
  cmove(t) {
    const set = M.smap[t.dataset.set]; if (!set) return;
    const m = mInfo(set, t.dataset.num), pick = id => change({ k: { ov: { [m.key]: id } } });
    const items = [{ t: T('Le moins cher'), s: T('Choix automatique'), i: 'check', fn: () => pick('') }];
    supQuotes(m).filter(q => q.pr > 0).sort((a, b) => a.pr - b.pr).forEach(q => items.push({ t: q.n, s: fmtMoney(q.pr) + (q.sp ? ' · ' + T('port {0}', fmtMoney(q.sp)) : ''), fn: () => pick(q.id) }));
    openMenu(items, `${m.set.product.brand} ${m.num}`);
  }
});
