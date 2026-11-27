/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the screen stays on during the calculation, and a calculation that a phone
 * stopped while asleep starts again when the screen comes back.
 */

/** How long (ms, at least) a calculation may stay silent after the screen comes back before it starts again. */
const PA_STALL = 12000;

/**
 * Keeps the screen on while the page is calculated, or lets it sleep again; nothing when the browser cannot.
 * @param {Layer} L - the sheet
 * @param {boolean} on - true while the calculation runs
 */
function paAwake(L, on) {
  const p = L.props;
  if (!on) { if (p.lock) p.lock.release().catch(() => {}); p.lock = null; return; }
  if (p.lock || p.locking || document.hidden || !navigator.wakeLock) return;
  p.locking = true;
  navigator.wakeLock.request('screen').then(lock => {
    p.locking = false;
    if (p.step !== 'busy' || !L.el.isConnected) { lock.release().catch(() => {}); return; }
    p.lock = lock; lock.addEventListener('release', () => { if (p.lock === lock) p.lock = null; });
  }).catch(() => { p.locking = false; });
}

/**
 * Notes that the calculation is alive (a message of the Worker or a stage on the main thread) and the
 * longest silence seen, which sets how long to wait after a sleep.
 * @param {Layer} L - the sheet
 */
function paBeat(L) {
  const p = L.props, now = Date.now();
  if (p.beat) p.gap = Math.max(p.gap || 0, now - p.beat);
  p.beat = now;
}

/**
 * The screen came back during a calculation: the screen is kept on again, and when the calculation says
 * nothing for a while (the phone stopped it in its sleep), it starts again from the beginning.
 * @param {Layer} L - the sheet
 */
function paWake(L) {
  const p = L.props, tok = p.tok, back = Date.now();
  paAwake(L, true);
  setTimeout(() => {
    if (p.tok !== tok || p.step !== 'busy' || !L.el.isConnected || (p.beat || 0) > back) return;
    toast(T('Calcul relancé après la mise en veille')); paRun(L);
  }, Math.max(PA_STALL, 2 * (p.gap || 0)));
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden && PA_SPARE.w) { PA_SPARE.w.terminate(); PA_SPARE.w = null; }   /* the phone may end it in its sleep */
  if (!document.hidden) layers.forEach(L => { if (L.kind === 'pa' && L.props.step === 'busy') paWake(L); });
});
