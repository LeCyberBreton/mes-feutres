/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The screen kept on: one lock while a sheet asks for it, let go afterwards, asked again after a refusal.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');

/** Lets the promises of a request settle. */
const settle = () => new Promise(r => setTimeout(r, 0));

/**
 * The application with a fake wake lock and one kind of sheet, « x », that keeps the screen on when its props say so.
 * @returns {{A: Object, seen: Object}} the scope, and what the lock saw (asked, held, refuse)
 */
function app() {
  const A = load(), seen = { asked: 0, held: 0, refuse: false, lock: null };
  navigator.wakeLock = {
    request() {
      seen.asked++;
      if (seen.refuse) return Promise.reject(new Error('NotAllowedError'));
      let gone = () => {};
      seen.held++;
      seen.lock = { addEventListener: (_, fn) => { gone = fn; }, release() { seen.held--; gone(); return Promise.resolve(); } };
      return Promise.resolve(seen.lock);
    }
  };
  A.KINDS.x = { update() {}, awake: L => L.props.on };
  return { A, seen };
}

test('one lock for several sheets, let go when none asks for it any more', async () => {
  const { A, seen } = app(), a = { kind: 'x', props: { on: true } }, b = { kind: 'x', props: { on: true } };
  A.layers.push(a, b);
  A.awakeSync(); A.awakeSync(); await settle();
  assert.deepEqual([seen.asked, seen.held], [1, 1]);
  b.props.on = false; A.awakeSync(); await settle();
  assert.equal(seen.held, 1);
  a.props.on = false; A.awakeSync(); await settle();
  assert.equal(seen.held, 0);
});

test('a sheet closed while the lock was on its way does not keep the screen on', async () => {
  const { A, seen } = app(), a = { kind: 'x', props: { on: true } };
  A.layers.push(a);
  A.awakeSync(); A.layers.pop(); await settle();
  assert.equal(seen.held, 0);
});

test('a refusal is known, and the next touch asks again', async () => {
  const { A, seen } = app();
  A.layers.push({ kind: 'x', props: { on: true } });
  seen.refuse = true; A.awakeSync(); await settle();
  assert.equal(A.AWAKE.no, true);
  assert.match(A.paBusyHTML({ n: 1, of: 10 }), /touche l’écran de temps en temps/);
  seen.refuse = false; A.awakeSync(); await settle();
  assert.deepEqual([A.AWAKE.no, seen.held], [false, 1]);
  assert.match(A.paBusyHTML({ n: 1, of: 10 }), /L’écran reste allumé/);
});

test('the lock dropped when the app leaves the screen is taken again when it comes back', async () => {
  const { A, seen } = app();
  A.layers.push({ kind: 'x', props: { on: true } });
  A.awakeSync(); await settle();
  document.hidden = true; seen.lock.release(); A.awakeSync(); await settle();
  assert.deepEqual([seen.asked, seen.held], [1, 0]);
  document.hidden = false; A.awakeSync(); await settle();
  assert.deepEqual([seen.asked, seen.held], [2, 1]);
});

test('a page to colour keeps the screen on, a project read from a chart does not', () => {
  const { A } = app(), on = (kind, props) => !!A.KINDS[kind].awake({ props });
  A.set('S', Object.assign({}, A.S, { j: { a: { n: 'Martin', a: 1, p: [] }, b: { n: 'Jean', p: [] } } }));
  assert.deepEqual(['a', 'b'].map(id => on('proj', { id })), [true, false]);
  assert.deepEqual(['set', 'warp', 'busy', 'done'].map(step => on('pa', { step })), [false, false, true, true]);
  assert.equal(on('pjtable', {}), true);
});
