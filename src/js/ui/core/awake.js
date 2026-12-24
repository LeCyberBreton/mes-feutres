/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The screen stays on while a sheet asks for it (awake hook of its kind): one lock for the whole app.
 */

/** The lock held (lock), a request on its way (asking), and whether the browser refuses or cannot (no). */
const AWAKE = { lock: null, asking: false, no: !navigator.wakeLock };

/**
 * Notes whether the screen can be kept on; when that changes, the sheets concerned say so.
 * @param {boolean} no - true when the browser refused
 */
function awakeNo(no) {
  if (AWAKE.no === no) return;
  AWAKE.no = no;
  layers.slice().forEach(L => { if (KINDS[L.kind].awake) KINDS[L.kind].update(L); });
}

/**
 * Asks for the lock or lets it go, according to the open sheets (also those under another one). Called when
 * a sheet opens, changes or closes, when the app comes back to the screen (the browser drops the lock when
 * it leaves), and at each touch: a request refused before may be accepted then.
 */
function awakeSync() {
  const on = !document.hidden && layers.some(L => { const k = KINDS[L.kind]; return !!(k.awake && k.awake(L)); }), had = AWAKE.lock;
  if (!on) { AWAKE.lock = null; if (had) had.release().catch(() => {}); return; }
  if (had || AWAKE.asking || !navigator.wakeLock) return;
  AWAKE.asking = true;
  navigator.wakeLock.request('screen').then(lock => {
    AWAKE.asking = false; AWAKE.lock = lock;
    lock.addEventListener('release', () => { if (AWAKE.lock === lock) { AWAKE.lock = null; awakeNo(!document.hidden); } });
    awakeNo(false); awakeSync();                      /* the sheet may have closed in the meantime */
  }).catch(() => { AWAKE.asking = false; if (!document.hidden) awakeNo(true); });
}
document.addEventListener('visibilitychange', awakeSync);
document.addEventListener('click', awakeSync);
