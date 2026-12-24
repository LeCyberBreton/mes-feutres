/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file flush(): writes the pending patch to localStorage, with retry on failure.
 */

/**
 * Writes the pending patch to localStorage; on failure it puts the patch back and retries with a growing delay.
 * @returns {Promise<void>}
 */
async function flush() {
  if (flushing || !hasPending() || mode === 'load') return;
  flushing = true;
  const patch = pending; pending = {}; inflight = patch;
  let again = 0;
  try {
    stored = applyPatch(norm(clone(stored || {})), patch);
    try { localStorage.setItem(LS, JSON.stringify(stored)); storageOK = true; } catch (e) { storageOK = false; }
    inflight = null; failCount = 0;
    setStatus(storageOK ? 'local' : 'mem');
  } catch (err) {
    const newer = pending; pending = {};
    applyPatch(pending, patch); applyPatch(pending, newer);
    inflight = null; failCount++;
    setStatus('error', 'échec'); again = Math.min(30000, 1500 * Math.pow(2, failCount));
  } finally { flushing = false; }
  if (again) schedule(again);
  else if (hasPending()) schedule(300);
}
