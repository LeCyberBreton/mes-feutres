/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file flush(): writes the pending patch to the Claude document or to localStorage, with retry on failure.
 */

/**
 * Writes the pending patch (Claude document or localStorage); on failure it retries with a growing
 * delay.
 * @returns {Promise<void>}
 */
async function flush() {
  if (flushing || !hasPending()) return;
  if (mode === 'load') return;
  if (mode === 'db' && !ready) return;
  flushing = true;
  const patch = pending; pending = {}; inflight = patch;
  if (mode === 'db') setStatus('saving');
  let again = 0;
  try {
    if (mode === 'db') {
      if (remoteExists) await ref.update(patch);
      else { await ref.set(applyPatch(norm(clone(remote || {})), patch)); remoteExists = true; }
    } else {
      remote = applyPatch(norm(clone(remote || {})), patch);
      try { localStorage.setItem(LS, JSON.stringify(remote)); storageOK = true; } catch (e) { storageOK = false; }
    }
    inflight = null; failCount = 0;
    if (mode === 'db') setStatus(hasPending() ? 'saving' : 'saved'); else setStatus(storageOK ? 'local' : 'mem');
  } catch (err) {
    const newer = pending; pending = {};
    applyPatch(pending, patch); applyPatch(pending, newer);
    inflight = null; failCount++;
    const c = err && err.code;
    if (c === 'invalid_argument' || c === 'quota_exceeded' || c === 'revoked') {
      setStatus('error', c === 'quota_exceeded' ? 'espace plein' : 'accès refusé');
    } else {
      setStatus('wait'); again = Math.min(30000, 1500 * Math.pow(2, failCount));
    }
  } finally { flushing = false; }
  if (again) schedule(again);
  else if (hasPending() && stat.code !== 'error') schedule(300);
}
