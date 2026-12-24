/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The last settings of the A4 page, kept on this device (outside the data and the backup) and
 * given back at the next page; anything unknown or out of range is left out.
 */

/** localStorage key of the last settings of the A4 page. */
const PA_PREF_KEY = 'feutres-a4';

/**
 * The settings kept, checked one by one (only the valid ones come back). Those kept before 2.46 (no
 * field duo) with gel or acrylic alone come back with both, once: from then on your choice is kept.
 * @param {Object} [raw] - settings to check (default: the ones kept on this device)
 * @returns {Object} part of the props of the sheet « pa »
 */
function paPrefGet(raw) {
  let r = raw;
  if (r === undefined) { try { r = JSON.parse(localStorage.getItem(PA_PREF_KEY) || 'null'); } catch (e) { r = null; } }
  if (!r || typeof r !== 'object') return {};
  const o = {}, has = (k, ok) => { if (ok(r[k])) o[k] = r[k]; };
  has('orient', v => ['auto', 'port', 'land'].includes(v));
  has('preset', v => ['normal', 'precise', 'ultra', 'lead', 'face'].includes(v));
  has('colors', v => PA_COLORS.includes(v));
  has('cell', v => v === 0 || PA_CELLS.includes(v));
  has('mode', v => v === 'color' || v === 'size');
  has('th', v => typeof v === 'number' && v >= 20 && v <= 2000);
  ['stock', 'touch', 'more'].forEach(k => has(k, v => typeof v === 'boolean'));
  ['sm', 'bg'].forEach(k => has(k, v => typeof v === 'string' && v.length < 20));
  const ks = Array.isArray(r.kinds) ? r.kinds.filter(k => pjKinds().includes(k)) : [];
  if (ks.length) o.kinds = r.duo || r.mode === 'size' ? ks : paDuo(ks);
  return o;
}

/**
 * Keeps the settings of the sheet on this device.
 * @param {Object} p - the props of the sheet « pa »
 */
function paPrefPut(p) {
  const keep = { duo: 1 };
  ['orient', 'preset', 'colors', 'cell', 'mode', 'th', 'stock', 'touch', 'more', 'sm', 'bg', 'kinds'].forEach(k => { if (p[k] !== undefined && p[k] !== '') keep[k] = p[k]; });
  try { localStorage.setItem(PA_PREF_KEY, JSON.stringify(keep)); } catch (e) { /* private mode: nothing kept */ }
}

/** Forgets the settings kept on this device. */
function paPrefClear() {
  try { localStorage.removeItem(PA_PREF_KEY); } catch (e) { /* nothing to forget */ }
}
