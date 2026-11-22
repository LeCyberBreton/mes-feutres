/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Live rules: one rule per selector whose declarations the code moves (reticle, tour, sliders).
 */

/**
 * The declarations of the live rule for a selector (created empty the first time); change them with
 * setProperty() instead of writing to an element.
 * @param {string} selector - CSS selector, e.g. ".tour-card"
 * @returns {CSSStyleDeclaration}
 */
function dynRule(selector) {
  let r = DYN.live.get(selector);
  if (!r) { r = dynAdd(selector, ''); DYN.live.set(selector, r); }
  return r.style;
}

/**
 * Applies several properties to a live rule at once.
 * @param {string} selector - CSS selector
 * @param {Object<string, string>} props - property → value (custom properties start with --)
 */
function dynSet(selector, props) {
  const d = dynRule(selector);
  for (const k in props) d.setProperty(k, props[k]);
}

/**
 * Removes the live rules whose selector starts with a prefix (a sheet that is closing).
 * @param {string} prefix - start of the selectors, e.g. ".ly12 "
 */
function dynDrop(prefix) {
  const sh = dynSheet();
  for (const [sel, r] of [...DYN.live]) {
    if (!sel.startsWith(prefix)) continue;
    const i = [...sh.cssRules].indexOf(r);
    if (i >= 0) sh.deleteRule(i);
    DYN.live.delete(sel);
  }
}
