/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The one stylesheet the code writes into at run time (so no element ever gets a style attribute).
 */

/** Run-time styling state: the sheet, the class names already created and the live rules by selector. */
const DYN = { sheet: null, names: new Set(), live: new Map() };

/**
 * Returns the run-time stylesheet, creating it on first use. A constructed stylesheet is preferred (it
 * is allowed even under a strict content-security policy); a <style> element is the fallback.
 * @returns {CSSStyleSheet}
 */
function dynSheet() {
  if (DYN.sheet) return DYN.sheet;
  try {
    const sh = new CSSStyleSheet();
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sh];
    DYN.sheet = sh;
  } catch (e) {
    const el = document.createElement('style');
    el.dataset.dyn = '1'; document.head.appendChild(el);
    DYN.sheet = el.sheet;
  }
  return DYN.sheet;
}

/**
 * Adds one rule at the end of the run-time stylesheet.
 * @param {string} selector - CSS selector
 * @param {string} decl - declarations, e.g. "width:40%"
 * @returns {CSSStyleRule}
 */
function dynAdd(selector, decl) {
  const sh = dynSheet();
  return sh.cssRules[sh.insertRule(selector + '{' + decl + '}', sh.cssRules.length)];
}
