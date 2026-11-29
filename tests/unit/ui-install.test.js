/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Installing on a phone: which browser it is, when the invitation shows, and the steps that go with it.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const ANDROID = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36';
const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15';

/** Loads the web page on a phone (or another device), ready, with nothing stored. */
function setup(userAgent, standalone = true) {
  const A = load({ standalone });
  navigator.userAgent = userAgent; location.protocol = 'https:';
  A.set('ready', true);
  return A;
}

test('the device and its browser are told apart', () => {
  const A = setup(IPHONE), of = (userAgent, maxTouchPoints = 0) => A.instPlatform({ userAgent, maxTouchPoints });
  assert.equal(of(IPHONE), 'ios');
  assert.equal(of(MAC, 5), 'ios');                                 // an iPad says it is a Mac, but it has a touch screen
  assert.equal(of(MAC), 'desktop');
  assert.equal(of(IPHONE.replace('Version/18.0', 'CriOS/140.0')), 'iosother');
  assert.equal(of(ANDROID), 'android');
  assert.equal(of(ANDROID.replace('Chrome/', 'SamsungBrowser/28.0 Chrome/')), 'samsung');
  assert.equal(of('Mozilla/5.0 (Android 14; Mobile; rv:140.0) Gecko/140.0 Firefox/140.0'), 'firefox');
  assert.equal(of(ANDROID + ' Instagram 300.0'), 'inapp');
  assert.equal(of(IPHONE + ' [FBAN/FBIOS]'), 'inapp');
  assert.equal(A.instPlatform({}), 'desktop');
});

test('a phone in the browser is invited to install; a computer, the installed app, a file and the artifact are not', () => {
  assert.match(setup(IPHONE).instCardHTML(), /data-act="instno".*data-act="inst"/);
  assert.match(setup(ANDROID).instCardHTML(), /data-act="inst"/);
  assert.equal(setup(MAC).instCardHTML(), '');
  assert.equal(setup(ANDROID, false).instCardHTML(), '');
  const A = setup(IPHONE);
  navigator.standalone = true;
  assert.equal(A.instCardHTML(), '');
  const B = setup(ANDROID);
  window.matchMedia = globalThis.matchMedia = () => ({ matches: true });
  assert.equal(B.instCardHTML(), '');
  const C = setup(ANDROID);
  location.protocol = 'file:';
  assert.equal(C.instCardHTML(), '');
});

test('« Non merci » is remembered on the device', () => {
  const A = setup(ANDROID);
  A.set('renderHome', () => { }); A.set('toast', () => { });
  A.ACT.instno();
  assert.equal(A.instCardHTML(), '');
  assert.equal(localStorage.getItem('feutres-install'), 'no');
});

test('without a request from the browser the steps are shown; with one, a single button that is used once', () => {
  const A = setup(ANDROID);
  assert.match(A.instBodyHTML('android'), /<ol class="inst-steps">.*⋮/);
  let asked = 0, kept = 0;
  A.instOnPrompt({ preventDefault: () => { kept++; }, prompt: () => { asked++; } });
  assert.match(A.instBodyHTML('android'), /data-act="instgo"/);
  A.ACT.instgo(); A.ACT.instgo();
  assert.deepEqual([kept, asked], [1, 1]);
  assert.match(A.instBodyHTML('android'), /inst-steps/);
});

test('an in-app browser is sent to Safari or Chrome, and a computer gets the address and both lists of steps', () => {
  const A = setup(ANDROID);
  assert.match(A.instBodyHTML('inapp'), /data-act="instcopy"/);
  assert.doesNotMatch(A.instBodyHTML('inapp'), /inst-steps/);
  assert.equal(A.instBodyHTML('desktop').match(/<ol /g).length, 2);
});

test('only an iPhone with data already entered is told to back it up first', () => {
  const A = setup(IPHONE);
  A.set('S', { s: {}, c: {}, e: {}, m: {} });
  assert.equal(A.instDataHTML('ios'), '');
  A.set('S', { s: { a: 1 }, c: {}, e: {}, m: {} });
  assert.match(A.instDataHTML('ios'), /data-act="bkopen"/);
  assert.equal(A.instDataHTML('android'), '');
});
