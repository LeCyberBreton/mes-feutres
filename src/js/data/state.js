/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The live state S and the bookkeeping of the saving queue (pending / inflight patches, storage mode, status).
 */

/** The state: everything the person saved (see types/state.js). */
let S = norm({});

/** Last stored copy of the data, and whether the first load is complete. */
let stored = null, ready = false;

/** The patch being written and the patch waiting to be written. */
let inflight = null, pending = {};

/** Storage mode: "load" (starting) or "local" (this device). */
let mode = 'load';          /* load | local */

/** Saving bookkeeping: saving flag, timer, failure count, localStorage health. */
let flushing = false, timer = null, failCount = 0, storageOK = true;

/** Current save status: { code, msg }. */
let stat = { code: 'load', msg: '' };

/**
 * The state as the person sees it: stored copy + patch being written + patch waiting.
 * @param {Object} r - the stored copy
 * @returns {State}
 */
const viewFrom = r => {
  const b = norm(clone(r || {}));
  if (inflight) applyPatch(b, inflight);
  applyPatch(b, pending);
  return b;
};

/**
 * True when changes are waiting to be saved.
 * @returns {boolean}
 */
const hasPending = () => Object.keys(pending).length > 0;
