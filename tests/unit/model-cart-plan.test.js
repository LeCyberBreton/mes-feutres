/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The shopping list by supplier: the cheapest supplier of each marker, one supplier for everything, shipping, the comparison and the text.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
const build = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); };
const out = { 'gn-360:600': [0, 1, 0], 'gn-360:601': [0, 1, 0], 'fl-164:001': [0, 1, 0] };
const base = (extra) => Object.assign({
  s: out, u: { a: { n: 'Boutique', sp: 4.9, fr: 30 }, b: { n: 'Marché', sp: 2 } },
  k: { q: { 'gn-360:600': 2 }, f: { 'gn-360:600': { a: [1.5, 'https://a.example/600'], b: [1.2, ''] }, 'gn-360:601': { a: [1.5, ''] }, 'fl-164:001': { b: [3, ''] } } }
}, extra || {});

test('the mode is « set » without a supplier, and reads the one stored when it still exists', () => {
  build({ s: out });
  assert.deepEqual([A.cartMode(), A.cartOne()], ['set', '']);
  build(base({ k: { sm: 'best', so: 'zz', f: {} } }));
  assert.deepEqual([A.cartMode(), A.cartOne()], ['best', 'a']);
  build(base({ k: { sm: 'one', so: 'b', f: {} } }));
  assert.deepEqual([A.cartMode(), A.cartOne()], ['one', 'b']);
});

test('shipping is the supplier\'s, free from its threshold, nothing for an empty order', () => {
  const s = { sp: 4.9, fr: 30 };
  assert.deepEqual([A.supShipping(s, 10), A.supShipping(s, 30), A.supShipping(s, 0), A.supShipping({ sp: 0, fr: 0 }, 10), A.supShipping({ sp: 2, fr: 0 }, 500)], [4.9, 0, 0, 0, 2]);
});

test('the cheapest mode sends each marker to the supplier that sells it cheapest and adds each supplier\'s shipping', () => {
  build(base());
  const p = A.cartPlan('best');
  assert.deepEqual(p.groups.map(g => [g.s.id, g.lines.map(l => l.m.num), g.sub, g.ship, g.total]), [['a', ['601'], 1.5, 4.9, 6.4], ['b', ['600', '001'], 5.4, 2, 7.4]]);
  assert.deepEqual([p.sub, p.ship, p.total, p.unpriced.length], [6.9, 6.9, 13.8, 0]);
});

test('the one-supplier mode prices everything at that supplier and leaves out what it does not sell', () => {
  build(base());
  const a = A.cartPlan('one', 'a');
  assert.deepEqual([a.groups.length, a.groups[0].sub, a.groups[0].ship, a.unpriced.map(m => m.num)], [1, 4.5, 4.9, ['001']]);
  const b = A.cartPlan('one', 'b');
  assert.deepEqual([b.sub, b.ship, b.total, b.unpriced.map(m => m.num)], [5.4, 2, 7.4, ['601']]);
});

test('a supplier above its free-shipping amount pays no shipping', () => {
  build(base({ k: { q: { 'gn-360:600': 30 }, f: { 'gn-360:600': { a: [1.5, ''] } } } }));
  const p = A.cartPlan('one', 'a');
  assert.deepEqual([p.groups[0].sub, p.groups[0].ship, p.total], [45, 0, 45]);
});

test('the comparison lists the suppliers that sell everything first, the cheapest marked', () => {
  build(base({ k: { q: {}, f: { 'gn-360:600': { a: [1.5, ''], b: [1.4, ''] }, 'gn-360:601': { a: [1.5, ''], b: [1.4, ''] }, 'fl-164:001': { a: [2, ''], b: [2.5, ''] } } } }));
  const rows = A.cartCompare();
  assert.deepEqual(rows.map(r => [r.s.id, r.missing, r.total, r.best]), [['b', 0, 7.3, true], ['a', 0, 9.9, false]]);
  build(base());
  assert.ok(A.cartCompare().every(r => !r.best), 'no mark when no supplier sells everything');
});

test('a marker with no price anywhere is listed apart, and a list without any price has no total', () => {
  build(base({ k: { f: {} } }));
  const p = A.cartPlan('best');
  assert.deepEqual([p.groups.length, p.unpriced.length, p.total], [0, 3, 0]);
});

test('the list as text by supplier gives each supplier its markers, shipping and total', () => {
  build(base({ k: { sm: 'best', q: { 'gn-360:600': 2 }, f: base().k.f } }));
  const t = A.cartText();
  assert.ok(t.includes('Boutique') && t.includes('Marché'));
  assert.ok(/601 = /.test(t) && /600 ×2 = /.test(t));
  assert.ok(/port/.test(t));
});

test('the footer always shows the total line, with a hint when nothing has a price', () => {
  build({ s: out });
  assert.match(A.cartFootHTML({ priced: 0, unpriced: 0, total: 0 }), /Ajoute un prix pour le calculer/);
  assert.match(A.cartFootHTML({ priced: 2, unpriced: 1, total: 12.5, ship: 4.9, unit: 'm' }), /dont .* de port · hors 1 feutre sans prix/);
});
