/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Sets taken out of the collection: the patches that remove and restore them, and the list of removed sets.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();
/** Replaces the state and rebuilds the model, the way renderAll() does. */
const build = state => { A.set('S', A.norm(state || {})); A.set('M', A.buildModel()); return A.M; };
/** Applies a patch to the state and rebuilds the model, the way change() and renderAll() do. */
const apply = patch => { A.applyPatch(A.S, patch); A.set('M', A.buildModel()); return A.M; };

test('deleting a set only flags it; deleting the last set of a product flags the product too', () => {
  build();
  assert.deepEqual(A.deletePatch(A.M.smap['lgel-72']), { e: { 'lgel-72': { z: 1 } } });
  assert.deepEqual(A.deletePatch(A.M.smap['cr-80']), { e: { 'cr-80': { z: 1 } }, p: { 'chenrui-alcool': { z: 1 } } });
});

test('a deleted catalogue set leaves the collection; its product stays while it has another set', () => {
  build();
  const M = apply(A.deletePatch(A.M.smap['lgel-72']));
  assert.equal(M.smap['lgel-72'], undefined);
  assert.deepEqual(M.pmap['languo-gel'].sets.map(s => s.id), ['lgel-144']);
  assert.equal(apply(A.deletePatch(A.M.smap['cr-80'])).pmap['chenrui-alcool'], undefined);
  assert.equal(A.M.prods.length, 4);
});

test('removed sets are listed with their product, their numbers and their catalogue colours, and marked gone', () => {
  build();
  apply(A.deletePatch(A.M.smap['lgel-72'])); apply(A.deletePatch(A.M.smap['cr-80']));
  const gs = A.goneSets();
  assert.deepEqual(gs.map(s => s.id).sort(), ['cr-80', 'lgel-72']);
  const g = gs.find(s => s.id === 'lgel-72');
  assert.equal(g.gone, true);
  assert.equal(g.list.length, 72);
  assert.equal(g.product.id, 'languo-gel');
  assert.equal(g.product, A.M.pmap['languo-gel'], 'a product that stays is the live one');
  const c = gs.find(s => s.id === 'cr-80').product;
  assert.deepEqual([c.gone, c.brand, c.kind], [true, 'Chen Rui', 'alcohol'], 'a product that went with its last set is rebuilt from the catalogue');
});

test('a set the person had added and then deleted can be put back with its name and numbers', () => {
  build({ p: { mine: { b: 'Ma marque', n: 'Mes feutres alcool' } }, e: { mine1: { p: 'mine', n: 'Mes 12', u: '1-12' } } });
  assert.equal(A.M.smap.mine1.list.length, 12);
  apply(A.deletePatch(A.M.smap.mine1));
  assert.equal(A.M.pmap.mine, undefined);
  const g = A.goneSets().find(s => s.id === 'mine1');
  assert.deepEqual([g.name, g.list.length, g.custom, g.product.brand, g.product.kind], ['Mes 12', 12, true, 'Ma marque', 'alcohol']);
  apply(A.restorePatch(g));
  assert.deepEqual([A.M.smap.mine1.name, A.M.smap.mine1.list.length, A.M.pmap.mine.name], ['Mes 12', 12, 'Mes feutres alcool']);
  assert.equal(A.goneSets().length, 0);
});

test('putting a set back also puts back its product, and keeps the stock that was recorded', () => {
  build({ s: { 'cr-80:5': [3, 0, 0], 'cr-80:6': [0, 1, 0] }, m: { 'cr-80:7': { f: 1 } } });
  apply(A.deletePatch(A.M.smap['cr-80']));
  assert.equal(A.M.pmap['chenrui-alcool'], undefined);
  const p = A.restorePatch(A.goneSets()[0]);
  assert.deepEqual(p, { e: { 'cr-80': { z: 0 } }, p: { 'chenrui-alcool': { z: 0 } } });
  apply(p);
  const m = n => A.mInfo(A.M.smap['cr-80'], n);
  assert.deepEqual([A.M.pmap['chenrui-alcool'].sets.length, m('5').r, m('6').o, m('7').fav], [1, 3, 1, 1]);
});

test('a patch is undone by its inverse (the « Annuler » of the message)', () => {
  build();
  const del = A.deletePatch(A.M.smap['cr-80']), inv = A.inversePatch(del, A.S);
  apply(del); assert.equal(A.M.smap['cr-80'], undefined);
  apply(inv); assert.equal(A.M.smap['cr-80'].list.length, 80);
  assert.equal(A.M.pmap['chenrui-alcool'].sets.length, 1);
});
