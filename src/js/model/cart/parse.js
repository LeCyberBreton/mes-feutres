/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Reading a typed price and a typed shop link.
 */

/**
 * Reads a typed price: "1,20", "1.2 €", "12". Empty gives { v: 0 }; anything else gives { err: 1 }.
 * @param {string} s - typed text
 * @returns {{v?: number, err?: number}}
 */
function parsePrice(s) {
  s = String(s == null ? '' : s).trim();
  if (!s) return { v: 0 };
  const m = /^(\d{1,5})(?:[.,](\d{1,2}))?$/.exec(s.replace(/[^\d.,]/g, ''));
  return m ? { v: r2(+(m[1] + '.' + (m[2] || '0'))) } : { err: 1 };
}

/**
 * Reads a typed shop link: "shop.example/x" becomes an https address; empty gives { v: "" }; a non-
 * web address gives { err: 1 }.
 * @param {string} s - typed text
 * @returns {{v?: string, err?: number}}
 */
function parseLink(s) {
  let t = String(s == null ? '' : s).trim();
  if (!t) return { v: '' };
  if (!/^https?:\/\//i.test(t)) {
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(t) || /^(javascript|data|vbscript|file|blob|mailto|tel|sms):/i.test(t)) return { err: 1 };
    t = 'https://' + t.replace(/^\/+/, '');
  }
  return (t.length > 600 || /\s/.test(t) || !/^https?:\/\/[^/?#]+\.[^/?#]+/i.test(t)) ? { err: 1 } : { v: t };
}
