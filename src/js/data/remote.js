/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Connection to the Claude document database: snapshot listener and start-up.
 */

/**
 * Receives a snapshot of the Claude document: updates the stored copy, the state and the save
 * status.
 * @param {Object} snap - document snapshot
 */
function onSnap(snap) {
  const cached = !!(snap.metadata && snap.metadata.fromCache);
  remoteExists = !!snap.exists;
  remote = snap.exists ? snap.data() : {};
  if (!cached) { ready = true; clearTimeout(loadTimer); }
  S = viewFrom(remote);
  if (ready) setStatus(hasPending() || flushing ? 'saving' : (stat.code === 'error' ? 'error' : 'saved'), stat.code === 'error' ? stat.msg : '');
  renderAll();
  if (ready && hasPending() && !flushing) schedule(60);
  if (ready) maybeWelcome();
}

/** Timer that flags a slow first load. */
let loadTimer = null;

/**
 * Starts in Claude storage mode: subscribes to the document.
 * @param {Object} d - database handle (claude.use("db"))
 */
function startDb(d) {
  mode = 'db';
  ref = d.doc(DOC);
  loadTimer = setTimeout(() => { if (!ready) setStatus('slow'); }, 10000);
  ref.onSnapshot(onSnap, err => {
    clearTimeout(loadTimer);
    setStatus('dead', err && err.code);
  });
}
