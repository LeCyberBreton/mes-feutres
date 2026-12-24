/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Language: detection from the browser and the stored choice, and the T() translation function.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
test('a French browser gets French, any other gets English', () => {
  assert.equal(load({ language: 'fr-FR' }).LANG, 'fr');
  assert.equal(load({ language: 'fr' }).LANG, 'fr');
  assert.equal(load({ language: 'en-GB' }).LANG, 'en');
  assert.equal(load({ language: 'de-DE' }).LANG, 'en');
});

test('T returns the French sentence as is, and fills {0} {1} placeholders', () => {
  const A = load();
  assert.equal(A.T('Rouge'), 'Rouge');
  assert.equal(A.T('Achats notés : {0}', '3 feutres'), 'Achats notés : 3 feutres');
  assert.equal(A.T('texte {0} et {1}', 'a', 'b'), 'texte a et b');
  assert.equal(A.T('manque {1}', 'a'), 'manque {1}');
});

test('T translates to English when the page is in English, and falls back to the French text', () => {
  const E = load({ language: 'en-US' });
  assert.equal(E.T('Rouge'), 'Red');
  assert.equal(E.T('Achats notés : {0}', '3 markers'), 'Marked as bought: 3 markers');
  assert.equal(E.T('Une phrase qui n’existe pas'), 'Une phrase qui n’existe pas');
});

test('a hostile key does not reach the object prototype', () => {
  const E = load({ language: 'en-US' });
  for (const k of ['constructor', 'toString', '__proto__']) assert.equal(E.T(k), k);
});

test('every English entry keeps the placeholders of its French key', () => {
  const E = load({ language: 'en-US' }), ph = s => (s.match(/\{\d+\}/g) || []).sort().join();
  for (const [fr, en] of Object.entries(E.EN)) assert.equal(ph(en), ph(fr), fr);
});

test('applyLang sets the page language and title', () => {
  const E = load({ language: 'en-US' });
  E.applyLang();
  assert.equal(document.title, 'My markers');
});
