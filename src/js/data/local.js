/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Start-up in local mode (this device only), with the optional seed data of a private build.
 */

/** Starts in local mode: loads localStorage (or the seed data of a private build), then renders. */
function startLocal() {
  mode = 'local';
  let raw = null;
  try { raw = localStorage.getItem(LS); } catch (e) { storageOK = false; }
  let base = {};
  try { if (raw) base = JSON.parse(raw) || {}; } catch (e) { base = {}; }
  if (!raw && SEED) {
    base = norm(clone(SEED));
    try { localStorage.setItem(LS, JSON.stringify(base)); raw = '1'; } catch (e) { storageOK = false; }
  }
  remote = base; remoteExists = !!raw; ready = true;
  S = viewFrom(remote);
  setStatus(storageOK ? 'local' : 'mem');
  renderAll();
  if (hasPending()) schedule(60);
  try { if (STANDALONE && navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* ignore */ }
  maybeWelcome();
}
