/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Random short identifiers for the things the user creates (sets, products, projects).
 */

/** Identifiers already given in this session: a new one is never one of them. */
const RID_SEEN = new Set();

/**
 * A new short random identifier ("u" + time + random) for something the person creates; unique within the session
 * (two calls in the same millisecond cannot give the same identifier).
 * @returns {string}
 */
const rid = () => {
  let r;
  do r = 'u' + Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 5); while (RID_SEEN.has(r));
  RID_SEEN.add(r);
  return r;
};
