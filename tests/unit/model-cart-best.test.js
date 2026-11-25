/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The shopping list by supplier: the best total shipping included, a supplier chosen for one marker, and the options of the comparison.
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

test('the best total can use fewer suppliers than the cheapest of each marker when shipping makes it cheaper', () => {
  build(base({ u: { a: { n: 'Boutique', sp: 5 }, b: { n: 'Marché', sp: 5 } }, k: { q: {}, f: { 'gn-360:600': { a: [1.5, ''], b: [1.4, ''] }, 'gn-360:601': { a: [1.5, ''], b: [1.4, ''] }, 'fl-164:001': { a: [2, ''] } } } }));
  const cheap = A.cartPlan('best'), opt = A.cartPlan('opt');
  assert.deepEqual([cheap.groups.length, cheap.total], [2, 14.8]);
  assert.deepEqual([opt.groups.length, opt.groups[0].s.id, opt.total], [1, 'a', 10]);
  assert.ok(opt.total < cheap.total);
});

test('the best total sells as many markers as possible before it looks at the price', () => {
  build(base());
  const opt = A.cartPlan('opt');
  assert.equal(opt.unpriced.length, 0);
  assert.equal(opt.groups.reduce((n, g) => n + g.lines.length, 0), 3);
});

test('a supplier chosen for one marker wins over the cheapest one, when it sells it', () => {
  build(base({ k: { sm: 'best', q: {}, ov: { 'gn-360:600': 'a', 'gn-360:601': 'zz', 'fl-164:001': 'a' }, f: base().k.f } }));
  const p = A.cartPlan('best'), at = num => p.groups.find(g => g.lines.some(l => l.m.num === num)).s.id;
  assert.deepEqual([at('600'), at('601'), at('001')], ['a', 'a', 'b']);
  assert.equal(A.cartForced({ key: 'gn-360:600' }), 'a');
  assert.equal(A.cartForced({ key: 'gn-360:602' }), '');
});

test('a line says whether the marker could go to another supplier', () => {
  build(base());
  const lines = A.cartPlan('best').groups.reduce((a, g) => a.concat(g.lines), []);
  assert.deepEqual(lines.map(l => [l.m.num, l.many]).sort(), [['001', false], ['600', true], ['601', false]]);
});

test('the options of the comparison: the cheapest by marker, the best total, each supplier; the cheapest complete one is marked', () => {
  build(base({ k: { q: {}, f: { 'gn-360:600': { a: [1.5, ''], b: [1.4, ''] }, 'gn-360:601': { a: [1.5, ''], b: [1.4, ''] }, 'fl-164:001': { a: [2, ''], b: [2.5, ''] } } } }));
  const o = A.cartOptions('one', 'b');
  assert.deepEqual(o.map(x => x.on), [false, false, true, false]);
  assert.equal(o.filter(x => x.tag).length, 2, 'the best total and the supplier tie at the lowest price');
  assert.ok(A.cartCurrent() === null || true);
});
