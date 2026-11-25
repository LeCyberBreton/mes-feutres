/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the shopping list by supplier.
 */

Object.assign(ACT, {
  /** Chooses how the list is read: by set, the cheapest supplier of each marker, or one supplier. */
  cmode(t) { const v = t.dataset.v; if (v === 'set' || v === 'best' || v === 'one') change({ k: { sm: v } }); },
  /** Chooses one supplier for the whole list (and reads the list that way). */
  cone(t) { if (supList().some(s => s.id === t.dataset.id)) change({ k: { sm: 'one', so: t.dataset.id } }); }
});
