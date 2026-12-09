/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the blank page of a project (SVG and PDF), kept on this device.
 * The notebook (S) stays small and is shared by backups and devices; the page is too large for it, so it
 * lives in IndexedDB, under the id of its project. Everything resolves (never rejects): without
 * IndexedDB the project simply has no page to show.
 */

/** Where the pages are kept. */
const PA_KEEP = { db: 'feutres-pages', store: 'pages' };

/** The database once opened (a promise of it, or of null when IndexedDB is not available). */
let paKeepDb = null;

/**
 * Opens the database of the pages, once.
 * @returns {Promise<?IDBDatabase>}
 */
function paKeepOpen() {
  if (paKeepDb) return paKeepDb;
  paKeepDb = new Promise(done => {
    try {
      const rq = indexedDB.open(PA_KEEP.db, 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore(PA_KEEP.store);
      rq.onsuccess = () => done(rq.result);
      rq.onerror = rq.onblocked = () => done(null);
    } catch (e) { done(null); }
  });
  return paKeepDb;
}

/**
 * Runs one request on the store of the pages.
 * @param {string} mode - "readonly" or "readwrite"
 * @param {function(IDBObjectStore): IDBRequest} fn - the request
 * @returns {Promise<*>} its result, or null on any failure
 */
function paKeepRun(mode, fn) {
  return paKeepOpen().then(db => db && new Promise(done => {
    try {
      const rq = fn(db.transaction(PA_KEEP.store, mode).objectStore(PA_KEEP.store));
      rq.onsuccess = () => done(rq.result === undefined ? true : rq.result);
      rq.onerror = () => done(null);
    } catch (e) { done(null); }
  })).catch(() => null);
}

/**
 * Keeps the page of a project.
 * @param {string} id - project id
 * @param {{svg: string, pdf: Uint8Array, sol?: string, leg?: string}} page - the blank page, its solution and its legend page (SVG)
 * @returns {Promise<boolean>} true when it was written
 */
const paKeepPut = (id, page) => paKeepRun('readwrite', st => st.put({ svg: page.svg, pdf: page.pdf, sol: page.sol || '', leg: page.leg || '', at: Date.now() }, id)).then(r => !!r);

/**
 * The page kept for a project.
 * @param {string} id - project id
 * @returns {Promise<?{svg: string, pdf: Uint8Array, sol: string}>} null when this device has none (sol: "" for a page kept before 2.16)
 */
const paKeepGet = id => paKeepRun('readonly', st => st.get(id)).then(r => (r && typeof r.svg === 'string' ? r : null));

/**
 * Forgets the pages of projects that are gone (deleted, or never saved), so the device does not fill up.
 * @returns {Promise<void>}
 */
function paKeepPrune() {
  return paKeepRun('readonly', st => st.getAllKeys()).then(keys => {
    const gone = Array.isArray(keys) ? keys.filter(k => !pjGet(k)) : [];
    return Promise.all(gone.map(k => paKeepRun('readwrite', st => st.delete(k))));
  }).then(() => { });
}
