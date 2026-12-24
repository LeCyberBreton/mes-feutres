/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The registry of layer kinds. Each kind (product, marker, cart…) adds draw / update / close to it.
 */

/**
 * Registry of layer kinds: KINDS[kind].draw(L) builds a sheet, .update(L) refreshes it, .close(L)
 * (optional) cleans up, .ask(L) (optional) returns true to hold a close asked by the person, .awake(L)
 * (optional) returns true while the screen must stay on.
 */
const KINDS = {};
