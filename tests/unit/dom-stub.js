/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Minimal stand-ins for the browser (document, window, storage...), enough to load the application files in Node.
 * The page is empty: every lookup finds nothing, every drawing call is accepted and ignored.
 */
'use strict';

/**
 * A fake element: accepts the calls the application makes on elements and remembers nothing.
 * @returns {Object}
 */
function makeEl() {
  const el = {
    style: {}, dataset: {}, children: [], className: '', innerHTML: '', textContent: '', value: '', hidden: false,
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    setAttribute() {}, getAttribute: () => null, removeAttribute() {}, addEventListener() {}, removeEventListener() {},
    appendChild: c => c, insertBefore: c => c, remove() {}, focus() {}, blur() {}, click() {}, scrollIntoView() {},
    querySelector: () => null, querySelectorAll: () => [], closest: () => null, contains: () => false,
    getBoundingClientRect: () => ({ top: 0, left: 0, width: 0, height: 0, right: 0, bottom: 0 })
  };
  return el;
}

/**
 * A storage like localStorage, kept in memory.
 * @returns {Storage}
 */
function makeStorage() {
  const m = new Map();
  return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)); }, removeItem: k => { m.delete(k); }, clear: () => m.clear(), get length() { return m.size; } };
}

/**
 * Puts the stand-ins on globalThis (an empty page, French browser, nothing stored).
 * @param {Object} [opt] - options
 * @param {string} [opt.language='fr-FR'] - navigator.language
 * @returns {{storage: Storage}} the storage in use
 */
function installDom(opt) {
  const language = (opt && opt.language) || 'fr-FR', storage = makeStorage();
  const doc = Object.assign(makeEl(), {
    title: 'Mes feutres', body: makeEl(), documentElement: makeEl(), head: makeEl(), hidden: false, visibilityState: 'visible',
    getElementById: () => null, createElement: () => makeEl(), createTextNode: () => makeEl(), execCommand: () => false
  });
  const define = (k, v) => Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
  define('document', doc);
  define('localStorage', storage);
  define('navigator', { language, languages: [language], userAgent: 'node-test', clipboard: null, serviceWorker: undefined });
  define('location', { href: 'http://localhost/', search: '', hash: '', origin: 'http://localhost', pathname: '/', protocol: 'http:' });
  define('history', { pushState() {}, replaceState() {}, back() {}, state: null });
  define('window', Object.assign(makeEl(), { matchMedia: () => ({ matches: false, addEventListener() {} }), innerWidth: 390, innerHeight: 844, devicePixelRatio: 1 }));
  define('matchMedia', globalThis.window.matchMedia);
  define('requestAnimationFrame', fn => setTimeout(fn, 0));
  return { storage };
}

module.exports = { makeEl, makeStorage, installDom };
