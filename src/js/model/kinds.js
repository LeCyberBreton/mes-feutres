/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The kinds of marker (acrylic, alcohol, gel, other): a project proposes only one kind, never a mix.
 */

/** The kinds of marker, in the order they are offered. A product has one; the person can change it. */
const MKINDS = ['acrylic', 'alcohol', 'gel', 'other'];

/**
 * The name of a kind of marker, as it is offered to choose from.
 * @param {string} k - a value of MKINDS
 * @returns {string} "" for anything else
 */
const kindLabel = k => k === 'acrylic' ? T('Acryliques') : k === 'alcohol' ? T('Alcool') : k === 'gel' ? T('Gel') : k === 'other' ? T('Autres') : '';

/**
 * The kinds of marker as the choices of a form.
 * @returns {Array<Array<string>>} [[value, label], …]
 */
const kindOptions = () => MKINDS.map(k => [k, kindLabel(k)]);

/**
 * The kind that a product name tells: alcohol, acrylic or gel; nothing when the name does not say.
 * @param {string} text - the name or the brand, as typed
 * @returns {string} a value of MKINDS, or ""
 */
function kindGuess(text) {
  const s = fold(text);
  return /alcool|alcohol/.test(s) ? 'alcohol' : /acryl/.test(s) ? 'acrylic' : /\bgel\b/.test(s) ? 'gel' : '';
}

/**
 * How many markers with a known colour each kind has, and how many of them you still have, as
 * {kind: {n, have}}; only the kinds that have some are listed (cached in M.kst).
 * @returns {Object<string, {n: number, have: number}>}
 */
function kindStats() {
  if (M.kst) return M.kst;
  const o = {};
  for (const e of colIndex()) { const s = o[e.m.set.product.kind] || (o[e.m.set.product.kind] = { n: 0, have: 0 }); s.n++; if (!e.m.o) s.have++; }
  return (M.kst = o);
}

/**
 * The kind of a product: the one the person chose, else the default one (the catalogue's, or what the
 * name of a product the person added says), else "other".
 * @param {string} chosen - the person's choice (field k of the product), may be empty
 * @param {string} [dflt] - the kind in the catalogue, or guessed from the name
 * @returns {string} a value of MKINDS
 */
const kindOf = (chosen, dflt) => MKINDS.includes(chosen) ? chosen : MKINDS.includes(dflt) ? dflt : 'other';
