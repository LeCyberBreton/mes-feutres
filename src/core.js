/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/* ===================== helpers ===================== */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
/* keys that would reach the object prototype if a hostile backup used them as names: never followed, never copied */
const unsafeKey = k => k === '__proto__' || k === 'constructor' || k === 'prototype';
const fold = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const plural = (n, a, b) => n + ' ' + ((LANG === 'en' ? n === 1 : n <= 1) ? a : b);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rid = () => 'u' + Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 5);

const ICON = {
  bag: '<path d="M5.5 8h13l1 12.5h-15z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  layers: '<path d="m12 3.5 9 4.8-9 4.8-9-4.8z"/><path d="m3 12.7 9 4.8 9-4.8"/>',
  noway: '<circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  more: '<circle cx="5.5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="18.5" cy="12" r="1.5" fill="currentColor"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  back: '<path d="m14.5 5-7 7 7 7"/>',
  next: '<path d="m9.5 5 7 7-7 7"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/>',
  down: '<path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14"/>',
  palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.9 2-1.8 0-1.3-1-1.6-1-2.7 0-1 .8-1.5 1.8-1.5H17a3.5 3.5 0 0 0 3.5-3.5C20.5 6.5 16.7 3.5 12 3.5z"/><circle cx="7.8" cy="11" r="1" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1" fill="currentColor"/><circle cx="15" cy="7.8" r="1" fill="currentColor"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  trash: '<path d="M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7"/>',
  save: '<path d="M5 4.5h11l3.5 3.5v11.5h-14.5z"/><path d="M8 4.5v5h7v-5M8 19.5v-6h8v6"/>',
  list: '<path d="M8.5 7h11M8.5 12h11M8.5 17h11"/><circle cx="4.8" cy="7" r="1" fill="currentColor"/><circle cx="4.8" cy="12" r="1" fill="currentColor"/><circle cx="4.8" cy="17" r="1" fill="currentColor"/>',
  camera: '<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13.3" r="3.4"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17.5 5-4.5 3.5 3 3-2.5 4.5 4"/>',
  help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.8"/><circle cx="12" cy="16.6" r=".6" fill="currentColor"/>',
  book: '<path d="M5 5.5a2 2 0 0 1 2-2h11.5v15H7a2 2 0 0 0-2 2z"/><path d="M5 18.5v-13"/><path d="M9 8h6.5"/>',
  undo: '<path d="M9.5 6 4.5 11l5 5"/><path d="M5 11h9.5a4.5 4.5 0 0 1 0 9H11"/>',
  share: '<path d="M12 15V4m0 0L8 8m4-4 4 4"/><path d="M5 12v7.5h14V12"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.3 2.4 3.5 5.3 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.3-3.5-8.5s1.2-6.1 3.5-8.5z"/>',
  swap: '<path d="M4.5 8.5h13.5l-3.5-3.5"/><path d="M19.5 15.5H6l3.5 3.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  star: '<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',
  moon: '<path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4z"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.2"/><circle cx="12" cy="7.9" r=".7" fill="currentColor"/>',
  spark: '<path d="m12 3.5 1.9 5.2 5.2 1.9-5.2 1.9L12 17.7l-1.9-5.2-5.2-1.9 5.2-1.9z"/><path d="m18.5 16.5.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.4 8.6-1.8 5-5 1.8 1.8-5z"/>',
  caret: '<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',
  blank: ''
};
const ic = (n, cls) => `<svg class="ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ''}</svg>`;

/* ===================== colours ===================== */
const isHex = h => /^[0-9A-Fa-f]{6}$/.test(h || '');
const hex2rgb = h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
function rgb2hsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let h = 0, s = 0;
  if (d) {
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    if (mx === r) h = (g - b) / d + (g < b ? 6 : 0); else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}
function hsl2hex(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const x = v => Math.round(255 * v).toString(16).padStart(2, '0');
  return (x(f(0)) + x(f(8)) + x(f(4))).toUpperCase();
}
function lum(hex) {
  const [r, g, b] = hex2rgb(hex).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function textOn(hex) {
  const L = lum(hex);
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.0707 ? '#FFFFFF' : '#2A2522';
}
function shiftL(hex, d) {
  const [h, s, l] = rgb2hsl(...hex2rgb(hex));
  return hsl2hex(h, s * 100, Math.max(3, Math.min(97, l * 100 + d)));
}
function colorName(hex) {
  const [h, s, l] = rgb2hsl(...hex2rgb(hex));
  if (l < 0.09) return T('Noir');
  if (s < 0.09 || (s < 0.16 && (l > 0.9 || l < 0.22))) {
    if (l > 0.94) return T('Blanc');
    if (l > 0.8) return T('Gris très clair');
    if (l > 0.62) return T('Gris clair');
    if (l > 0.36) return T('Gris');
    return T('Gris foncé');
  }
  if (s < 0.22 && l > 0.2 && l < 0.92) {            /* barely coloured: "gris bleuté", "gris chaud"… */
    const ti = (h < 20 || h >= 340) ? 0 : h < 70 ? 1 : h < 165 ? 2 : h < 260 ? 3 : 4, lv = l > 0.72 ? 1 : l < 0.36 ? 2 : 0;
    if (LANG === 'en') { const adj = ['pinkish', 'warm', 'greenish', 'bluish', 'purplish'][ti]; return (lv ? (lv === 1 ? 'Light ' : 'Dark ') + adj : adj[0].toUpperCase() + adj.slice(1)) + ' gray'; }
    return ['Gris ', 'Gris clair ', 'Gris foncé '][lv] + ['rosé', 'chaud', 'verdâtre', 'bleuté', 'violacé'][ti];
  }
  let base, mod = true;
  if (h < 12 || h >= 348) { base = T('Rouge'); if (l > 0.74 || (l > 0.56 && s < 0.78)) { base = T('Rose'); mod = false; } else if (l < 0.27) { base = T('Bordeaux'); mod = false; } }
  else if (h < 40) {
    base = T('Orange');
    if ((l < 0.42 && s < 0.8) || l < 0.32) { base = T('Marron'); mod = l < 0.2; }
    else if (l > 0.8) { base = T('Pêche'); mod = false; }
    else if (s < 0.55 && l > 0.6) { base = T('Beige'); mod = false; }
  }
  else if (h < 68) {
    base = T('Jaune');
    if (l < 0.4) { base = T('Olive'); mod = false; }
    else if (l > 0.85) { base = T('Crème'); mod = false; }
    else if (s < 0.4 && l > 0.6) { base = T('Beige'); mod = false; }
  }
  else if (h < 100) base = T('Vert anis');
  else if (h < 165) base = T('Vert');
  else if (h < 195) base = T('Turquoise');
  else if (h < 258) base = T('Bleu');
  else if (h < 295) { base = T('Violet'); if (l > 0.78) { base = T('Lilas'); mod = false; } }
  else { base = T('Rose'); if (l < 0.3) { base = T('Prune'); mod = false; } else if (s > 0.55 && l < 0.62) { base = T('Magenta'); } }
  if (mod && (l > 0.68 || l < 0.3)) {
    const lt = l > 0.68;
    if (LANG === 'en') base = (lt ? 'Light ' : 'Dark ') + base.toLowerCase();
    else base += lt ? ' clair' : ' foncé';
  }
  return base;
}
/* colour family (an id, not a word): the thresholds follow colorName, so a search for « bleu » and the family « Bleu » agree */
function famOf(hex) {
  const [h, s, l] = rgb2hsl(...hex2rgb(hex));
  if (l < 0.09) return 'black';
  if (s < 0.09 || (s < 0.16 && (l > 0.9 || l < 0.22))) return l > 0.94 ? 'white' : 'grey';
  if (s < 0.22 && l > 0.2 && l < 0.92) return 'grey';
  if (h < 12 || h >= 348) return (l > 0.74 || (l > 0.56 && s < 0.78)) ? 'pink' : 'red';
  if (h < 40) { if ((l < 0.42 && s < 0.8) || l < 0.32) return 'brown'; return (l > 0.8 || (s < 0.55 && l > 0.6)) ? 'beige' : 'orange'; }
  if (h < 68) { if (l < 0.4) return 'green'; return (l > 0.85 || (s < 0.4 && l > 0.6)) ? 'beige' : 'yellow'; }
  if (h < 165) return 'green';
  if (h < 195) return 'teal';
  if (h < 258) return 'blue';
  if (h < 295) return 'purple';
  return l < 0.3 ? 'purple' : 'pink';
}
const FAM = { red: 'D6453D', orange: 'F28C28', yellow: 'F4D03F', green: '4CAF50', teal: '1FB5B0', blue: '3F7FD9', purple: '8E5BD0', pink: 'F08CB4', brown: '8B5A33', beige: 'E8CDA8', grey: '9A9A9A', black: '222222', white: 'FFFFFF' };
const famLabel = id => ({ red: T('Rouge'), orange: T('Orange'), yellow: T('Jaune'), green: T('Vert'), teal: T('Turquoise'), blue: T('Bleu'), purple: T('Violet'), pink: T('Rose'), brown: T('Marron'), beige: T('Beige · pêche'), grey: T('Gris'), black: T('Noir'), white: T('Blanc') })[id] || id;
/* "d4857a", "#D4857A", "f80" -> "D4857A" (or '' when invalid) */
function parseHexInput(v) {
  v = String(v || '').trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(v)) v = v.split('').map(c => c + c).join('');
  return isHex(v) ? v.toUpperCase() : '';
}
/* hex -> [h 0-360, s 0-100, l 0-100]; a grey keeps the previous hue so sliders do not jump */
function hexHsl(hex, prev) {
  const [h, s, l] = rgb2hsl(...hex2rgb(hex));
  return [s === 0 && prev ? prev[0] : h, s * 100, l * 100];
}
function sortKey(hex) {
  if (!hex) return [3, 0, 0];
  const [h, s, l] = rgb2hsl(...hex2rgb(hex));
  if (s < 0.12 || l < 0.08 || l > 0.95) return [2, -l, 0];
  return [0, h, -l];
}
const cmpKey = (a, b) => (a[0] - b[0]) || (a[1] - b[1]) || (a[2] - b[2]);
const PALETTE = (() => {
  const out = ['FFFFFF', 'EDEAE6', 'D3D0CB', 'B5B1AC', '8F8B87', '6E6A66', '4F4B48', '2E2A28', '000000',
    'FBE5D6', 'F3CDB0', 'E5AE85', 'CF8D5B', 'B06A3A', '8C4F28', '6B3A1E', '4D2914', 'D8C7A3'];
  for (const [s, l] of [[82, 82], [76, 58], [66, 36]]) for (let h = 0; h < 360; h += 20) out.push(hsl2hex(h, s, l));
  return out;
})();

/* ===================== numbers ===================== */
function parseSpec(str) {
  const list = [], seen = new Set(), errors = [];
  const add = n => { if (!seen.has(n)) { seen.add(n); list.push(n); } };
  for (const t of String(str || '').split(/[\s,;]+/).filter(Boolean)) {
    const m = /^(\d+)[-–—](\d+)$/.exec(t);
    if (m) {
      const a = +m[1], b = +m[2];
      const w = (m[1].length > 1 && m[1][0] === '0') ? m[1].length : ((m[2].length > 1 && m[2][0] === '0') ? m[2].length : 0);
      if (b < a || b - a > 3000) { errors.push(t); continue; }
      for (let i = a; i <= b; i++) add(w ? String(i).padStart(w, '0') : String(i));
    } else if (/^[0-9A-Za-z._+]+$/.test(t) || /^[A-Za-z][0-9A-Za-z._+-]*$/.test(t)) add(t);
    else errors.push(t);
    if (list.length > 5000) { errors.push('…'); break; }
  }
  return { list, errors };
}

/* ===================== state ===================== */
/* S = { v, s:{ "set:num":[reserve,out,buyLater] }, c:{ "set:num":"RRGGBB" }, e:{ setId:{n,u,x,p,z} }, p:{ productId:{b,n,z} }, f:{ w:1 },
        j:{ projectId:{ n:name, no:notes, st:0|1 (in progress / done), at:created, t:thumbnail (jpeg data URL), p:[[hex,"set:num" or "",x,y],…], z:1 deleted } },
        k:{ cu:currency, q:{ "set:num": quantity to buy (0 = 1) }, g:{ setId:{ pr:price of one marker, ln:shop link } } },
        m:{ "set:num":{ f:1 favourite, n:note } } } */
const LS = 'feutres-v1';
const DOC = 'inv/state';
const STANDALONE = /*STANDALONE*/false;
const SEED = /*SEED*/null;
const APP_VER = '2.6';
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } };
const markBackup = () => lsSet('feutres-bk', String(Date.now()));
function norm(o) {
  o = isObj(o) ? o : {};
  o.v = 1;
  for (const k of ['s', 'c', 'e', 'p', 'f', 'j', 'k', 'm']) if (!isObj(o[k])) o[k] = {};
  return o;
}
function applyPatch(t, p) {
  for (const k in p) {
    const v = p[k];
    if (v === undefined || unsafeKey(k)) continue;
    if (isObj(v)) { if (!isObj(t[k])) t[k] = {}; applyPatch(t[k], v); }
    else t[k] = clone(v);
  }
  return t;
}
let S = norm({});
let remote = null, remoteExists = false, ready = false;
let inflight = null, pending = {};
let mode = 'load';          /* load | db | local */
let ref = null, DL = null, flushing = false, timer = null, failCount = 0, storageOK = true;
let stat = { code: 'load', msg: '' };
const viewFrom = r => {
  const b = norm(clone(r || {}));
  if (inflight) applyPatch(b, inflight);
  applyPatch(b, pending);
  return b;
};
const hasPending = () => Object.keys(pending).length > 0;

function change(patch) {
  applyPatch(S, patch);
  applyPatch(pending, patch);
  schedule(450);
  if (stat.code !== 'load' && stat.code !== 'slow') setStatus(mode === 'local' ? (storageOK ? 'local' : 'mem') : 'saving');
  renderAll();
}
/* the patch that puts back what `p` is about to overwrite (read from the current state): lets any change be undone */
function inversePatch(p, cur) {
  const out = {};
  for (const k in p) {
    const v = p[k]; if (v === undefined || unsafeKey(k)) continue;
    const o = isObj(cur) ? cur[k] : undefined;
    if (isObj(v)) out[k] = inversePatch(v, o);
    else if (o !== undefined) out[k] = clone(o);
    else out[k] = Array.isArray(v) ? (v.length && v.every(x => typeof x === 'number') ? v.map(() => 0) : []) : typeof v === 'string' ? '' : 0;
  }
  return out;
}
/* change + a message with an "Annuler" button */
function changeU(patch, msg) {
  const inv = inversePatch(patch, S);
  change(patch);
  toast(msg, () => { change(inv); toast(T('Annulé')); });
}
function schedule(ms) { clearTimeout(timer); timer = setTimeout(flush, ms); }

async function flush() {
  if (flushing || !hasPending()) return;
  if (mode === 'load') return;
  if (mode === 'db' && !ready) return;
  flushing = true;
  const patch = pending; pending = {}; inflight = patch;
  if (mode === 'db') setStatus('saving');
  let again = 0;
  try {
    if (mode === 'db') {
      if (remoteExists) await ref.update(patch);
      else { await ref.set(applyPatch(norm(clone(remote || {})), patch)); remoteExists = true; }
    } else {
      remote = applyPatch(norm(clone(remote || {})), patch);
      try { localStorage.setItem(LS, JSON.stringify(remote)); storageOK = true; } catch (e) { storageOK = false; }
    }
    inflight = null; failCount = 0;
    if (mode === 'db') setStatus(hasPending() ? 'saving' : 'saved'); else setStatus(storageOK ? 'local' : 'mem');
  } catch (err) {
    const newer = pending; pending = {};
    applyPatch(pending, patch); applyPatch(pending, newer);
    inflight = null; failCount++;
    const c = err && err.code;
    if (c === 'invalid_argument' || c === 'quota_exceeded' || c === 'revoked') {
      setStatus('error', c === 'quota_exceeded' ? 'espace plein' : 'accès refusé');
    } else {
      setStatus('wait'); again = Math.min(30000, 1500 * Math.pow(2, failCount));
    }
  } finally { flushing = false; }
  if (again) schedule(again);
  else if (hasPending() && stat.code !== 'error') schedule(300);
}

function onSnap(snap) {
  const cached = !!(snap.metadata && snap.metadata.fromCache);
  remoteExists = !!snap.exists;
  remote = snap.exists ? snap.data() : {};
  if (!cached) { ready = true; clearTimeout(loadTimer); }
  S = viewFrom(remote);
  if (ready) setStatus(hasPending() || flushing ? 'saving' : (stat.code === 'error' ? 'error' : 'saved'), stat.code === 'error' ? stat.msg : '');
  renderAll();
  if (ready && hasPending() && !flushing) schedule(60);
  if (ready) maybeWelcome();
}
let loadTimer = null;
function startDb(d) {
  mode = 'db';
  ref = d.doc(DOC);
  loadTimer = setTimeout(() => { if (!ready) setStatus('slow'); }, 10000);
  ref.onSnapshot(onSnap, err => {
    clearTimeout(loadTimer);
    setStatus('dead', err && err.code);
  });
}
function startLocal() {
  mode = 'local';
  let raw = null;
  try { raw = localStorage.getItem(LS); } catch (e) { storageOK = false; }
  let base = {};
  try { if (raw) base = JSON.parse(raw) || {}; } catch (e) { base = {}; }
  if (!raw && SEED) {
    base = norm(clone(SEED));
    try { localStorage.setItem(LS, JSON.stringify(base)); raw = '1'; } catch (e) { storageOK = false; }
  }
  remote = base; remoteExists = !!raw; ready = true;
  S = viewFrom(remote);
  setStatus(storageOK ? 'local' : 'mem');
  renderAll();
  if (hasPending()) schedule(60);
  try { if (STANDALONE && navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* ignore */ }
  maybeWelcome();
}
function statusText() {
  switch (stat.code) {
    case 'load': return T('Chargement…');
    case 'saved': return T('✓ Enregistré dans ton compte');
    case 'saving': return T('Enregistrement…');
    case 'wait': return T('Hors connexion — modifications gardées, nouvel essai…');
    case 'slow': return T('Synchronisation lente — tes modifications sont gardées');
    case 'error': return T('Non enregistré') + (stat.msg ? ' (' + T(stat.msg) + ')' : '');
    case 'local': return STANDALONE ? T('✓ Enregistré sur ce téléphone') : T('Mode local — gardé sur cet appareil seulement');
    case 'mem': return T('Aperçu — rien n’est conservé après fermeture');
    case 'dead': return T('Synchronisation interrompue — recharge la page');
  }
  return '';
}
function setStatus(code, msg) { stat = { code, msg: msg || '' }; renderStatus(); }
function backupText() {
  return JSON.stringify({ app: 'feutres', v: 1, at: new Date().toISOString(), state: S }, null, 1);
}
async function replaceState(st) {
  if (mode === 'load' || (mode === 'db' && !ready)) { toast(T('Patiente, chargement en cours…')); return false; }
  st = norm(clone(st));
  if (S.f && (S.f.w || S.f.t)) st.f = Object.assign({}, st.f, S.f.w ? { w: 1 } : {}, S.f.t ? { t: 1 } : {});        /* "welcome seen" and "tour seen" belong to this device, not to a backup */
  for (let i = 0; i < 60 && flushing; i++) await sleep(50);
  pending = {}; inflight = null; flushing = true; setStatus('saving');
  try {
    if (mode === 'db') { await ref.set(st); remoteExists = true; }
    else { try { localStorage.setItem(LS, JSON.stringify(st)); storageOK = true; } catch (e) { storageOK = false; } }
    remote = st; S = viewFrom(remote);
    setStatus(mode === 'db' ? 'saved' : (storageOK ? 'local' : 'mem'));
    renderAll(); return true;
  } catch (e) { setStatus('error', e && e.code === 'quota_exceeded' ? 'espace plein' : 'échec'); return false; }
  finally { flushing = false; }
}
window.addEventListener('pagehide', () => { flush(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
