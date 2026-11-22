/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Long press (or right click) on a dot opens the quick menu.
 */

/**
 * Long-press bookkeeping: press timer, start position, when a press opened the menu, when a right
 * click did.
 */
const LP = { t: 0, x: 0, y: 0, at: 0, cm: 0 };          /* t: press timer · at: when a press opened the menu · cm: when a right click did */

/**
 * Pointer down on a dot: starts the long-press timer.
 * @param {Event} e - the DOM event
 */
function onPressStart(e) {
  const t = e.target.closest && e.target.closest('.dotb[data-act="mk"]');
  if (!t || (e.pointerType === 'mouse' && e.button !== 0)) return;
  clearTimeout(LP.t); LP.x = e.clientX; LP.y = e.clientY;
  LP.t = setTimeout(() => { LP.t = 0; LP.at = Date.now(); quickMenu(t); }, 520);
}
document.addEventListener('pointerdown', onPressStart);

/**
 * Pointer moves: a long press is cancelled once the finger travelled too far.
 * @param {Event} e - the DOM event
 */
function onPressMove(e) { if (LP.t && Math.hypot(e.clientX - LP.x, e.clientY - LP.y) > 10) { clearTimeout(LP.t); LP.t = 0; } }
document.addEventListener('pointermove', onPressMove);

/** Pointer up or cancelled: cancels a pending long press. */
function onPressEnd() { clearTimeout(LP.t); LP.t = 0; }
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, onPressEnd, true));

/**
 * Swallows the click that ends a long press so it does not also open the card.
 * @param {Event} e - the DOM event
 */
function onClickAfterPress(e) {      /* the click that ends a long press must not also open the card */
  if (!LP.at) return;
  const fresh = Date.now() - LP.at < 1500; LP.at = 0;
  if (fresh && !(e.target.closest && e.target.closest('.scrim'))) { e.stopPropagation(); e.preventDefault(); }
}
document.addEventListener('click', onClickAfterPress, true);

/**
 * Right click on a dot: opens the same quick menu (once).
 * @param {Event} e - the DOM event
 */
function onContextMenu(e) {
  const t = e.target.closest && e.target.closest('.dotb[data-act="mk"]'); if (!t) return;
  e.preventDefault(); clearTimeout(LP.t); LP.t = 0;
  const now = Date.now();
  if (now - LP.cm > 800 && !(LP.at && now - LP.at < 800)) { LP.cm = now; quickMenu(t); }
}
document.addEventListener('contextmenu', onContextMenu);
