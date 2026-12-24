/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère » : a calculation that a phone stopped while asleep starts again when the
 * screen comes back (what keeps the screen on is ui/core/awake.js).
 */

/** How long (ms, at least) a calculation may stay silent after the screen comes back before it starts again. */
const PA_STALL = 12000;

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
 * The screen came back during a calculation: when the calculation says
 * nothing for a while (the phone stopped it in its sleep), it starts again from the beginning.
 * @param {Layer} L - the sheet
 */
function paWake(L) {
  const p = L.props, tok = p.tok, back = Date.now();
  setTimeout(() => {
    if (p.tok !== tok || p.step !== 'busy' || !L.el.isConnected || (p.beat || 0) > back) return;
    toast(T('Calcul relancé après la mise en veille')); paRun(L);
  }, Math.max(PA_STALL, 2 * (p.gap || 0)));
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden && PA_SPARE.w) { PA_SPARE.w.terminate(); PA_SPARE.w = null; }   /* the phone may end it in its sleep */
  if (!document.hidden) layers.forEach(L => { if (L.kind === 'pa' && L.props.step === 'busy') paWake(L); });
});
