/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Runs dist/mystery/phone_benchmark.html in headless Chrome (DevTools protocol).
 * Usage: node tools/bench/mystery/chrome.js [--preset normal] [--passes 4]
 *        [--shot page.png] [--dark]
 * Needs Node >= 22 (global WebSocket) and Chrome or Chromium (CHROME variable, else google-chrome).
 */
'use strict';
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 9333;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/**
 * Value of a `--key value` command line argument.
 * @param {string} k key without dashes
 * @param {string} [d] default
 * @returns {string} value
 */
function arg(k, d) {
  const i = process.argv.indexOf('--' + k);
  return i > 0 ? process.argv[i + 1] : d;
}

/**
 * GET a JSON document from the DevTools HTTP endpoint.
 * @param {string} p path
 * @returns {Promise<Object>} parsed body
 */
function getJson(p) {
  return new Promise((ok, ko) => {
    http.get({ host: '127.0.0.1', port: PORT, path: p }, (res) => {
      let b = '';
      res.on('data', (c) => { b += c; });
      res.on('end', () => { try { ok(JSON.parse(b)); } catch (e) { ko(e); } });
    }).on('error', ko);
  });
}

/**
 * Open a DevTools session on the first page target.
 * @returns {Promise<function(string, Object=): Promise<Object>>} send(method, params)
 */
async function session() {
  const page = (await getJson('/json')).find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl), wait = new Map();
  let id = 0;
  await new Promise((r) => { ws.onopen = r; });
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data), p = wait.get(d.id);
    if (!p) return;
    wait.delete(d.id);
    if (d.error) p.ko(new Error(d.error.message)); else p.ok(d.result);
  };
  return (method, params) => new Promise((ok, ko) => {
    wait.set(++id, { ok, ko });
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });
}

/**
 * Start Chrome, load the page with ?auto=1, wait for it, print the measures.
 */
async function main() {
  const profile = path.join(os.tmpdir(), 'mys-chrome-' + process.pid);
  const flags = ['--headless=new', '--no-sandbox', '--disable-gpu', '--user-data-dir=' + profile,
    '--remote-debugging-port=' + PORT, 'about:blank'];
  const chrome = spawn(process.env.CHROME || 'google-chrome', flags, { stdio: 'ignore' });
  try {
    for (let i = 0; i < 50; i++) {
      try { await getJson('/json/version'); break; } catch (e) { await sleep(200); }
    }
    const send = await session();
    await send('Emulation.setDeviceMetricsOverride',
      { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    const page = path.resolve(__dirname, '../../../dist/mystery/phone_benchmark.html');
    const q = '?auto=1&preset=' + arg('preset', 'normal') + '&passes=' + arg('passes', '4');
    if (process.argv.includes('--dark')) {
      await send('Emulation.setEmulatedMedia',
        { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
    }
    await send('Page.navigate', { url: 'file://' + page + q });
    const ev = async (x) => (await send('Runtime.evaluate',
      { expression: x, returnByValue: true })).result.value;
    for (let i = 0; i < 600 && (await ev('document.title')) !== 'done'; i++) await sleep(200);
    console.log(await ev('JSON.stringify(window.phData, null, 1)'));
    if (arg('shot')) {
      const s = await send('Page.captureScreenshot', { captureBeyondViewport: true });
      fs.writeFileSync(arg('shot'), Buffer.from(s.data, 'base64'));
    }
  } finally {
    chrome.kill();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
