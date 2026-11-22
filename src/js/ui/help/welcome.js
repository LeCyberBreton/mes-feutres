/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file First visit: starts the guided tour once.
 */

/** True once the welcome (guided tour) was started in this session. */
let welcomed = false;

/** On the first visit, starts the guided tour (it can be replayed from ⋯ and from the guide). */
function maybeWelcome() {
  if (welcomed || flag('w') || flag('t') || layers.length) return;
  welcomed = true;
  tourStart(true);                                   /* first visit: the guided tour (it can be replayed from ⋯ and from the notice) */
}
