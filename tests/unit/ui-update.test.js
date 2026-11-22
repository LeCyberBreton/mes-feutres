/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The « new version available » banner: when it is offered, only once, and what its two buttons do.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');

/** Loads the app with a service worker that can be spoken for, a page of build « mine » and a body that records what is added to it. */
function setup(build) {
  const A = load({ standalone: true }), listeners = {}, added = [], removed = [], docL = {};
  const el = { setAttribute() {}, remove() { removed.push(1); }, className: '', innerHTML: '' };
  navigator.serviceWorker = { addEventListener: (type, fn) => { listeners[type] = fn; } };
  Object.assign(document, {
    querySelector: sel => (sel === 'meta[name="build"]' && build ? { getAttribute: () => build } : null),
    createElement: () => el, hidden: false, addEventListener: (type, fn) => { docL[type] = fn; }
  });
  document.body.appendChild = e => { added.push(e); return e; };
  return { A, listeners, added, removed, docL, el };
}
const say = (t, build) => t.listeners.message({ data: build ? { build } : {} });

test('the page knows the build it was made with, and says nothing when it has none', () => {
  assert.equal(setup('abc12345').A.pageBuild(), 'abc12345');
  assert.equal(setup('').A.pageBuild(), '');
});

test('a service worker of another build makes the banner appear, with its two buttons', () => {
  const t = setup('abc12345'); t.A.listenForUpdate();
  say(t, 'def67890');
  assert.equal(t.added.length, 1);
  assert.equal(t.el.className, 'upd');
  assert.match(t.el.innerHTML, /data-act="updgo".*Recharger/);
  assert.match(t.el.innerHTML, /data-act="updno"/);
});

test('the same build, an empty message or a page without a build do not bother anyone', () => {
  const t = setup('abc12345'); t.A.listenForUpdate();
  say(t, 'abc12345'); say(t, '');
  const u = setup(''); u.A.listenForUpdate();
  say(u, 'def67890');
  assert.equal(t.added.length + u.added.length, 0);
});

test('the banner is shown once per visit, even if the worker speaks again', () => {
  const t = setup('abc12345'); t.A.listenForUpdate();
  say(t, 'def67890'); say(t, 'def67890'); say(t, '999');
  assert.equal(t.added.length, 1);
});

test('« Plus tard » takes the banner off, « Recharger » reloads the page', () => {
  const t = setup('abc12345'); t.A.listenForUpdate(); say(t, 'def67890');
  t.A.ACT.updno();
  assert.equal(t.removed.length, 1);
  t.A.ACT.updno();
  assert.equal(t.removed.length, 1);
  let n = 0; location.reload = () => { n++; };
  t.A.ACT.updgo();
  assert.equal(n, 1);
});

test('the app looks for a new version each time it comes back to the screen, never while hidden', () => {
  const t = setup('abc12345'); let n = 0;
  t.A.recheckOnReturn({ update: () => { n++; return Promise.resolve(); } });
  document.hidden = true; t.docL.visibilitychange();
  assert.equal(n, 0);
  document.hidden = false; t.docL.visibilitychange(); t.docL.visibilitychange();
  assert.equal(n, 2);
});

test('a failing update check is ignored', () => {
  const t = setup('abc12345');
  t.A.recheckOnReturn({ update: () => Promise.reject(new Error('offline')) });
  assert.doesNotThrow(() => t.docL.visibilitychange());
  t.A.recheckOnReturn({ update: () => { throw new Error('boom'); } });
  assert.doesNotThrow(() => t.docL.visibilitychange());
});
