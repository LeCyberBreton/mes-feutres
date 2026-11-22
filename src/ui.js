/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/* ===================== model ===================== */
let M = { prods: [], pmap: {}, smap: {} };
function buildModel() {
  const prods = [], pmap = {}, smap = {};
  const pov = S.p || {}, eov = S.e || {};
  const mkProd = (id, b, n, custom) => {
    const pv = pov[id] || {};
    if (pv.z) return;
    const o = { id, brand: pv.b != null ? pv.b : b, name: pv.n != null ? pv.n : n, custom, sets: [] };
    prods.push(o); pmap[id] = o;
  };
  for (const p of CAT.products) mkProd(p.id, p.brand, T(p.name), false);
  for (const id in pov) if (!pmap[id] && !pov[id].z) mkProd(id, pov[id].b || '', pov[id].n || T('Produit'), true);
  const addSet = (id, pid, name, nums, colors, custom, est, tag, src) => {
    const ev = eov[id] || {};
    if (ev.z) return;
    const P = pmap[pid]; if (!P) return;
    const u = typeof ev.u === 'string' ? ev.u : nums;
    const ps = parseSpec(u);
    const exs = new Set(Array.isArray(ev.x) ? ev.x : []);
    const list = exs.size ? ps.list.filter(k => !exs.has(k)) : ps.list;
    const s = { id, pid, name: ev.n != null ? ev.n : name, nums: u, list, errors: ps.errors, hidden: ps.list.length - list.length, colors: colors || {}, est: new Set(est || []), tag: tag || '', src: src || '', custom, product: P };
    P.sets.push(s); smap[id] = s;
  };
  for (const p of CAT.products) for (const s of p.sets) addSet(s.id, p.id, T(s.name), s.nums, s.colors, false, s.est, s.tag && T(s.tag), s.src && T(s.src));
  for (const id in eov) if (!smap[id] && eov[id].p && !eov[id].z) addSet(id, eov[id].p, eov[id].n || T('Coffret'), eov[id].u || '', {}, true);
  return { prods, pmap, smap };
}
function mInfo(set, num) {
  const key = set.id + ':' + num;
  const st = S.s[key], c = S.c[key], mk = S.m[key];
  return { key, set, num, r: st ? (st[0] | 0) : 0, o: st && st[1] ? 1 : 0, b: st && st[2] ? 1 : 0, fav: isObj(mk) && mk.f ? 1 : 0, note: isObj(mk) ? mkNote(mk.n) : '', color: (isHex(c) ? c.toUpperCase() : '') || set.colors[num] || '' };
}
function setStats(set) {
  if (set.st) return set.st;
  let out = 0, res = 0, sum = 0, buy = 0, cart = 0, known = 0, fav = 0, note = 0;
  for (const n of set.list) {
    const m = mInfo(set, n);
    if (m.o) out++;
    if (m.r > 0) { res++; sum += m.r; }
    if (m.b) buy++;
    if (m.o || m.b) cart++;
    if (m.color) known++;
    if (m.fav) fav++;
    if (m.note) note++;
  }
  return (set.st = { total: set.list.length, out, res, sum, buy, cart, known, fav, note });
}
function totals() {
  const t = { out: 0, res: 0, sum: 0, cart: 0, known: 0, all: 0, fav: 0, note: 0 };
  for (const P of M.prods) for (const s of P.sets) { const x = setStats(s); t.out += x.out; t.res += x.res; t.sum += x.sum; t.cart += x.cart; t.known += x.known; t.all += x.total; t.fav += x.fav; t.note += x.note; }
  return t;
}
const shortName = n => String(n).replace(/\s*(couleurs?|coul\.?|colou?rs?)\s*$/i, '');
const setFull = s => s.name + (s.tag ? ' · ' + s.tag : '');                  /* "72 couleurs · Glitter color (pailleté) · SG" */
const setShort = s => shortName(s.name) + (s.tag ? ' · ' + s.tag : '');       /* "72 · Glitter color (pailleté) · SG" */
function markerOf(L) {
  const set = M.smap[L.props.sid];
  return set && set.list.indexOf(L.props.num) >= 0 ? mInfo(set, L.props.num) : null;
}
/* the patch for one marker's stock; leaving the shopping list also forgets the quantity that was set there */
function stockPart(key, r, o, b) {
  const p = { s: { [key]: [r | 0, o ? 1 : 0, b ? 1 : 0] } };
  if (!o && !b && S.k && S.k.q && S.k.q[key]) p.k = { q: { [key]: 0 } };
  return p;
}
function setStock(key, r, o, b, msg) { const p = stockPart(key, r, o, b); if (msg) changeU(p, msg); else change(p); }

/* ---- favourites and notes: S.m = { "set:num": { f: 1 favourite, n: note } } ---- */
const NOTE_MAX = 500;
const mkNote = v => (typeof v === 'string' ? v.slice(0, NOTE_MAX) : '');
function setFav(key, on, msg) { const p = { m: { [key]: { f: on ? 1 : 0 } } }; if (msg) changeU(p, msg); else change(p); }
/* the note being typed: saved shortly after the last key, and at once when the field is left or the card closes */
const NOTE = { key: '', text: '', timer: 0 };
function noteSave(key, text) {
  text = mkNote(text).trim();
  if (text === mkNote(S.m && S.m[key] ? S.m[key].n : '')) return;
  change({ m: { [key]: { n: text } } });
}
function noteFlush() {
  if (!NOTE.timer) return;
  clearTimeout(NOTE.timer); NOTE.timer = 0;
  noteSave(NOTE.key, NOTE.text);
  flush();
}

/* ---- nearest colours across every set (perceptual distance, CIEDE2000) ---- */
function colIndex() {
  if (M.idx) return M.idx;
  const a = [];
  for (const P of M.prods) for (const s of P.sets) for (const n of s.list) { const m = mInfo(s, n); if (m.color) a.push({ m, lab: hex2lab(m.color) }); }
  return (M.idx = a);
}
/* the n markers closest to `hex` (o.skip: a key to leave out, o.stock: only markers you still have, o.max: largest distance), nearest first */
function nearest(hex, o) {
  o = o || {};
  const lab = hex2lab(hex), out = [];
  for (const e of colIndex()) {
    if ((o.skip && e.m.key === o.skip) || (o.stock && e.m.o)) continue;
    const d = dE00(lab, e.lab);
    if (o.max != null && d > o.max) continue;
    out.push({ m: e.m, d });
  }
  out.sort((a, b) => a.d - b.d);
  return out.slice(0, o.n || 5);
}
const closeWord = d => d <= 3 ? T('Quasi identique') : d <= 6 ? T('Très proche') : d <= 10 ? T('Proche') : d <= 16 ? T('À peu près') : T('Différent');

function filtered(set, f, q, sort, fam) {
  const qn = fold(String(q || '').trim()), qs = qn.replace(/\s+/g, ''), hy = qn.indexOf('-') >= 0;
  const out = [];
  for (const n of set.list) {
    const m = mInfo(set, n);
    if (f === 'out' && !m.o) continue;
    if (f === 'res' && !(m.r > 0)) continue;
    if (f === 'buy' && !m.b) continue;
    if (f === 'nocol' && m.color) continue;
    if (f === 'fav' && !m.fav) continue;
    if (f === 'note' && !m.note) continue;
    if (fam && !(m.color && famOf(m.color) === fam)) continue;
    if (qn) {
      if (/^\d+$/.test(qn)) { if (!n.includes(qn) && n.replace(/^0+/, '') !== qn.replace(/^0+/, '')) continue; }
      else {
        const fn = fold(n);
        if (!(fn.includes(qn) || (qs !== qn && fn.includes(qs)) || (!hy && qs.length > 1 && fn.replace(/-/g, '').includes(qs)) || (m.color && fold(colorName(m.color)).includes(LANG === 'en' ? qn.replace(/grey/g, 'gray') : qn)) || (m.note && fold(m.note).includes(qn)))) continue;
      }
    }
    out.push(m);
  }
  if (sort === 'hue') { const k = new Map(out.map(m => [m, sortKey(m.color)])); out.sort((a, b) => cmpKey(k.get(a), k.get(b))); }
  return out;
}
/* number label inside a dot: "BG902" -> small "BG" above "902" (as on the caps), long labels get a smaller font */
function numHTML(n) {
  n = String(n);
  const m = /^([A-Za-z]{1,4})[ -]?(\d{1,4}(?:\.\d)?)$/.exec(n);
  if (m) return `<span class="pf"><small>${esc(m[1])}</small>${esc(m[2])}</span>`;
  return n.length > 5 ? `<span class="lg">${esc(n)}</span>` : esc(n);
}
function dotHTML(m, act) {
  const c = m.color, set = m.set;
  const lab = `${set.product.brand} ${m.num}${m.o ? ', ' + T('épuisé') : ''}${m.r ? ', ' + T('réserve {0}', m.r) : ''}${m.b ? ', ' + T('à acheter') : ''}${m.fav ? ', ' + T('favori') : ''}${m.note ? ', ' + T('avec une note') : ''}`;
  return `<button class="dotb" data-act="${typeof act === 'string' ? act : 'mk'}" data-set="${esc(set.id)}" data-num="${esc(m.num)}" aria-label="${esc(lab)}"><span class="dot${c ? '' : ' unk'}${m.o ? ' out' : ''}"${c ? ` style="--c:#${c};--t:${textOn(c)}"` : ''}>${numHTML(m.num)}</span>${m.o ? '<i class="bo">×</i>' : (m.r > 0 ? `<i class="br">${m.r}</i>` : '')}${m.b ? `<i class="bb">${ic('bag')}</i>` : ''}${m.fav ? `<i class="bf">${ic('star', 'fill')}</i>` : ''}</button>`;
}

/* ===================== layers ===================== */
const ui = { hq: '' };
const layers = [];
let lid = 0;
//#STANDALONE
/* Android / browser "back": closes the top sheet instead of leaving the app.
   One dummy history entry exists while at least one sheet is open. */
let hist = 0, skipPop = 0, histTimer = 0;
function histSync(now) {
  clearTimeout(histTimer);
  const run = () => {
    if (layers.length && !hist) { try { history.pushState({ feutres: 1 }, ''); hist = 1; } catch (e) { /* ignore */ } }
    else if (!layers.length && hist) { hist = 0; skipPop++; try { history.back(); } catch (e) { skipPop--; } }
  };
  if (now) run(); else histTimer = setTimeout(run, 0);
}
window.addEventListener('popstate', () => {
  if (skipPop > 0) { skipPop--; return; }
  hist = 0;
  if (TOUR.on) { tourStop(true); histSync(true); return; }          /* "back" ends the guided tour */
  if (layers.length) closeLayer(layers[layers.length - 1], true);
  histSync(true);
});
//#END
const layerOf = el => { const s = el.closest('.scrim'); return s ? layers.find(l => l.el === s) || null : null; };
function setHTML(el, html) { if (el && el.__h !== html) { el.innerHTML = html; el.__h = html; } }
function setR(root, name, html) { setHTML($('[data-r="' + name + '"]', root), html); }
function openLayer(kind, props) {
  const el = document.createElement('div');
  el.className = 'scrim'; el.dataset.act = 'scrim';
  el.style.zIndex = 20 + layers.length * 2;
  el.innerHTML = '<section class="sheet" role="dialog" aria-modal="true"></section>';
  const L = { id: ++lid, kind, props: props || {}, el, sheet: el.firstChild };
  $('#layers').appendChild(el); layers.push(L);
  document.body.style.overflow = 'hidden';
  //#STANDALONE
  histSync(true);
  //#END
  KINDS[kind].draw(L);
  return L;
}
function closeLayer(L, fromPop) {
  const i = layers.indexOf(L);
  if (i < 0) return;
  layers.splice(i, 1); L.el.remove();
  if (!layers.length) document.body.style.overflow = '';
  const k = KINDS[L.kind]; if (k && k.close) k.close(L);
  //#STANDALONE
  if (!fromPop) histSync(false);
  //#END
}
let toastTimer = null;
function toast(msg, undo) {
  const el = $('#toast'); el.textContent = '';
  const sp = document.createElement('span'); sp.textContent = msg; el.appendChild(sp);
  if (undo) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tundo'; b.textContent = T('Annuler');
    b.addEventListener('click', () => { clearTimeout(toastTimer); el.classList.remove('on', 'act'); undo(); });
    el.appendChild(b);
  }
  el.classList.toggle('act', !!undo); el.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on', 'act'), undo ? 6500 : 1900);
}
function renderStatus() {
  const t = statusText(), bad = ['error', 'dead', 'wait'].includes(stat.code);
  $$('[data-r="stat"]').forEach(el => { el.textContent = t; el.classList.toggle('err', bad); });
}
const closeBtn = { toString: () => `<button class="ibtn s" data-act="close" aria-label="${T('Fermer')}">${ic('x')}</button>` };   /* evaluated at each use, so a language change is picked up */
const head = (title, sub, extra) => `<div class="grab"></div><div class="sh-head"><div class="sh-title"><div class="tt"><h2>${title}</h2>${sub != null ? `<p data-r="sub">${sub}</p>` : ''}</div>${extra || ''}${closeBtn}</div></div>`;

/* ===================== home ===================== */
const SKELETON = () => `
<header class="top">
  <div class="top-row">
    <div class="title"><h1>${T('Mes feutres')}</h1><span class="cnt" data-r="cnt"></span></div>
    <button class="ibtn" data-act="help" aria-label="${T('Notice d’utilisation')}">${ic('help')}</button>
    <button class="ibtn" data-act="tile" data-k="cart" aria-label="${T('À racheter')}">${ic('bag')}<span class="nbadge" data-r="cartn"></span></button>
    <button class="ibtn" data-act="hmenu" aria-label="${T('Menu')}">${ic('more')}</button>
  </div>
  <div class="statrow"><div class="stat" data-r="stat"></div>${langBtn()}</div>
</header>
<div class="homesearch"><label class="search">${ic('search')}<input type="search" data-in="hq" placeholder="${T('Rechercher coffrets et feutres')}" autocomplete="off" enterkeyhint="search"></label><button class="ibtn" data-act="find" aria-label="${T('Trouver par couleur')}">${ic('palette')}</button></div>
<div data-r="tour"></div>
<div class="tiles" data-r="tiles"></div>
<div data-r="proj"></div>
<div data-r="bk"></div>
<main data-r="home"></main>
<button class="fab" data-act="newset" aria-label="${T('Ajouter un coffret')}">${ic('plus')}</button>`;
/* language button: shows the current language, opens the FR / EN choice */
const langBtn = () => `<button class="langbtn" data-act="lang" aria-label="Langue · Language">${ic('globe')}<span>${LANG.toUpperCase()}</span></button>`;

function mosaicHTML(set) {
  const cols = [];
  if (set) for (const n of set.list) { const c = mInfo(set, n).color; if (c) cols.push(c); }
  let h = '';
  for (let i = 0; i < 12; i++) {
    if (cols.length) { const c = cols[Math.floor(i * cols.length / 12)]; h += `<i style="--c:#${c}"></i>`; }
    else h += '<i class="u"></i>';
  }
  return `<div class="mosaic">${h}</div>`;
}
function pcardHTML(P) {
  let out = 0, res = 0, best = null, bk = -1;
  for (const s of P.sets) { const t = setStats(s); out += t.out; res += t.res; if (t.known > bk) { bk = t.known; best = s; } }
  const names = P.sets.slice().sort((a, b) => (parseInt(shortName(a.name)) || 0) - (parseInt(shortName(b.name)) || 0)).map(s => shortName(s.name));
  const sub = !names.length ? T('Aucun coffret') : (names.every(n => /^\d+$/.test(n)) ? names.join(', ') + ' ' + T('coul.') : P.sets.map(s => s.name).join(', '));
  const pills = (P.sets.length > 1 ? `<span class="pill l">${T('{0} coffrets', P.sets.length)}</span>` : '') +
    ((out || res) ? `<span class="pill r">${out ? `<span>${ic('noway')}${out}</span>` : ''}${res ? `<span>${ic('layers')}${res}</span>` : ''}</span>` : '');
  return `<button class="pcard${P.sets.length > 1 ? ' stack' : ''}" data-act="prod" data-pid="${esc(P.id)}"><div class="pimg">${mosaicHTML(best)}${pills}</div><div class="ptxt"><b>${esc(P.name)}</b><small>${esc(sub)}</small></div></button>`;
}
function groupBrands(prods) {
  const groups = [], idx = {};
  for (const P of prods) {
    const k = fold(P.brand || '—');
    if (!(k in idx)) { idx[k] = groups.length; groups.push({ brand: P.brand || T('Autres'), items: [] }); }
    groups[idx[k]].items.push(P);
  }
  return groups;
}
const brandsHTML = prods => groupBrands(prods).map(g => `<section class="brand"><h2>${esc(g.brand)}</h2><div class="cards">${g.items.map(pcardHTML).join('')}</div></section>`).join('');
function searchHTML(qn) {
  const prods = M.prods.filter(P => fold(P.brand + ' ' + P.name + ' ' + P.sets.map(s => s.name + ' ' + s.tag).join(' ')).includes(qn));
  let h = prods.length ? brandsHTML(prods) : '';
  let found = 0, grp = '';
  for (const P of M.prods) for (const s of P.sets) {
    const arr = filtered(s, 'all', ui.hq, 'num');
    if (!arr.length) continue;
    found += arr.length;
    grp += `<div class="glabel">${esc(P.brand)} <small>${esc(setFull(s))} · ${plural(arr.length, T('résultat'), T('résultats'))}</small></div><div class="grid sm">${arr.slice(0, 20).map(dotHTML).join('')}</div>` +
      (arr.length > 20 ? `<button class="more" data-act="prod" data-pid="${esc(P.id)}" data-sid="${esc(s.id)}" data-q="1">${T('Voir les {0} résultats ›', arr.length)}</button>` : '');
  }
  if (grp) h += `<h4 class="sec">${T('Feutres')}</h4>` + grp;
  return h || `<p class="empty">${T('Aucun résultat.')}</p>`;
}
function tilesHTML(t) {
  return `<button class="tile out" data-act="tile" data-k="out"><b>${t.out}</b><small>${T('Épuisés')}</small></button>
<button class="tile res" data-act="tile" data-k="res"><b>${t.res}</b><small>${T('En réserve')}${t.sum > t.res ? T(' · {0} pièces', t.sum) : ''}</small></button>
<button class="tile buy" data-act="tile" data-k="cart"><b>${t.cart}</b><small>${T('À racheter')}</small></button>`;
}
function renderHomeBody() {
  const qn = fold(ui.hq.trim());
  setR(document, 'home', qn ? searchHTML(qn) : (M.prods.length ? brandsHTML(M.prods) : `<p class="empty">${T('Aucun produit. Touche + pour en ajouter.')}</p>`));
}
const lastBackup = () => +lsGet('feutres-bk') || 0;
function bkBannerHTML() {
  if (mode !== 'local' || !ready) return '';
  const n = Object.keys(S.s).length + Object.keys(S.c).length + Object.keys(S.e).length + Object.keys(S.m).length, last = lastBackup();
  const days = last ? Math.floor((Date.now() - last) / 864e5) : 999;
  if (n < (last ? 8 : 15) || days < 30) return '';
  return `<div class="note"><div><b>${T('Pense à sauvegarder')}</b><br><span>${last ? T('Dernière sauvegarde il y a {0}.', plural(days, T('jour'), T('jours'))) : T('Aucune sauvegarde pour l’instant.')} ${T('Tes données sont sur ce téléphone seulement.')}</span></div><button class="btn sm" data-act="bkopen">${T('Sauvegarder')}</button></div>`;
}
function renderHome() {
  const t = totals();
  setR(document, 'cnt', String(M.prods.length));
  setR(document, 'cartn', t.cart ? String(t.cart) : '');
  setR(document, 'tour', tourInviteHTML());
  setR(document, 'tiles', tilesHTML(t));
  setR(document, 'proj', projHomeHTML());
  setR(document, 'bk', bkBannerHTML());
  renderHomeBody();
}
function renderAll() {
  M = buildModel();
  renderHome();
  for (const L of layers.slice()) KINDS[L.kind].update(L);
}

/* ===================== layer kinds ===================== */
const KINDS = {};

/* ---- product ---- */
function curSet(L) {
  const P = M.pmap[L.props.pid]; if (!P) return null;
  const s = M.smap[L.props.sid];
  return s && s.pid === P.id ? s : (P.sets[0] || null);
}
/* how many markers of the set fall in each colour family */
function famCounts(set) {
  if (set.fc) return set.fc;
  const fc = {};
  for (const n of set.list) { const c = mInfo(set, n).color; if (c) { const f = famOf(c); fc[f] = (fc[f] || 0) + 1; } }
  return (set.fc = fc);
}
function chipsHTML(L, set) {
  const t = set ? setStats(set) : { total: 0, out: 0, res: 0, buy: 0, known: 0, fav: 0, note: 0 };
  if (L.props.f === 'buy' && !t.buy) L.props.f = 'all';
  if (L.props.f === 'fav' && !t.fav) L.props.f = 'all';
  if (L.props.f === 'note' && !t.note) L.props.f = 'all';
  if (L.props.fam && !(set && famCounts(set)[L.props.fam])) L.props.fam = '';
  if (L.props.f === 'nocol' && t.known >= t.total) L.props.f = 'all';
  const defs = [['all', T('Tous'), t.total], ['out', T('Épuisés'), t.out], ['res', T('En réserve'), t.res]];
  if (t.buy) defs.push(['buy', T('À acheter'), t.buy]);
  if (t.fav) defs.push(['fav', ic('star', 'fill') + T('Favoris'), t.fav]);
  if (t.note) defs.push(['note', T('Avec note'), t.note]);
  if (t.known < t.total) defs.push(['nocol', T('Sans couleur'), t.total - t.known]);
  const fam = L.props.fam;
  return defs.map(([k, l, n]) => `<button class="chip${L.props.f === k ? ' on' : ''}" data-act="filt" data-f="${k}">${l} <em>${n}</em></button>`).join('') +
    (t.known ? `<button class="chip${fam ? ' on' : ''}" data-act="fam">${fam ? `<i class="mdot s" style="--c:#${FAM[fam]}"></i>${famLabel(fam)}` : T('Couleur')}${ic('caret')}</button>` : '') +
    `<button class="chip ghost${L.props.sort === 'hue' ? ' on' : ''}" data-act="sort">${ic('palette')}${T('Teinte')}</button>`;
}
function productBody(L, set) {
  if (!set) return `<p class="empty">${T('Ce produit n’a pas encore de coffret.')}</p><div class="pad"><button class="btn" data-act="addset">${T('Ajouter un coffret')}</button></div>`;
  if (!set.list.length) return `<p class="empty">${T('Aucun numéro dans ce coffret.')}${set.errors.length ? '<br>' + T('Non reconnus : ') + esc(set.errors.join(', ')) : ''}</p><div class="pad"><button class="btn" data-act="editset">${T('Définir les numéros')}</button></div>`;
  const t = setStats(set);
  let h = '';
  if (t.known < t.total && !L.props.q && L.props.f === 'all' && !L.props.fam) {
    h += `<div class="note"><div><b>${T('{0} / {1} couleurs connues', t.known, t.total)}</b><br><span>${t.known ? T('Les autres pastilles sont grises.') : T('Les pastilles sont grises pour l’instant.')}</span></div><button class="btn sm" data-act="qc">${T('Définir')}</button></div>`;
  }
  const arr = filtered(set, L.props.f, L.props.q, L.props.sort, L.props.fam);
  h += arr.length ? `<div class="grid">${arr.map(dotHTML).join('')}</div>` : `<p class="empty">${T('Aucun feutre ne correspond.')}</p>`;
  if (set.hidden) h += `<p class="hint">${T('{0} (modifiable via ⋯ › Modifier le coffret)', plural(set.hidden, T('numéro masqué'), T('numéros masqués')))}</p>`;
  return h;
}
KINDS.product = {
  draw(L) {
    L.sheet.classList.add('tall');
    L.sheet.innerHTML = `<div class="grab"></div><div class="sh-head">
      <div class="sh-title"><div class="tt"><h2 data-r="ptitle"></h2><p data-r="psub"></p></div>
        <button class="ibtn s" data-act="pmenu" aria-label="${T('Plus d’actions')}">${ic('more')}</button>${closeBtn}</div>
      <div class="sets" data-r="sets"></div>
      <label class="search">${ic('search')}<input type="search" data-in="pq" placeholder="${T('Numéro sur le capuchon ou couleur')}" autocomplete="off" enterkeyhint="search"></label>
      <div class="chips" data-r="chips"></div></div>
      <div class="sh-scroll" data-r="body"></div>`;
    $('[data-in="pq"]', L.el).value = L.props.q || '';
    this.update(L);
  },
  update(L) {
    const P = M.pmap[L.props.pid];
    if (!P) { closeLayer(L); return; }
    const set = curSet(L);
    L.props.sid = set ? set.id : null;
    setR(L.el, 'ptitle', esc(P.name));
    setR(L.el, 'psub', esc(P.brand) + ' · ' + plural(P.sets.length, T('coffret'), T('coffrets')));
    setR(L.el, 'sets', P.sets.map(s => { const t = setStats(s); return `<button class="setc${set && s.id === set.id ? ' on' : ''}" data-act="setsel" data-sid="${esc(s.id)}"><b>${esc(s.name)}</b>${s.tag ? `<small class="tg">${esc(s.tag)}</small>` : ''}<small>${plural(t.total, T('feutre'), T('feutres'))}${t.out ? ' · ' + plural(t.out, T('épuisé'), T('épuisés')) : ''}${t.res ? ' · ' + T('{0} en réserve', t.res) : ''}</small></button>`; }).join('') || `<div class="hint">${T('Aucun coffret.')}</div>`);
    setR(L.el, 'chips', chipsHTML(L, set));
    setR(L.el, 'body', productBody(L, set));
  }
};
function openProduct(pid, sid, q) {
  const P = M.pmap[pid]; if (!P) return;
  openLayer('product', { pid, sid: sid || (P.sets[0] && P.sets[0].id) || null, q: q || '', f: 'all', fam: '', sort: 'num' });
}

/* ---- marker ---- */
/* similar colours in all your sets; for an épuisé marker: the ones you still have */
function nearHTML(m) {
  if (!m.color) return '';
  const cell = x => `<div class="nb">${dotHTML(x.m, 'mgo')}<small>${esc(x.m.set.product.brand)}</small><em>${esc(closeWord(x.d))}</em></div>`;
  const more = stock => `<button class="more" data-act="mfind" data-hex="${m.color}" data-key="${esc(m.key)}"${stock ? ' data-stock="1"' : ''}>${T('Chercher plus large ›')}</button>`;
  if (m.o) {
    const rep = nearest(m.color, { skip: m.key, stock: true, n: 6, max: 16 });
    return `<div class="near rep"><h4>${T('Épuisé : tes remplaçants')}</h4>` + (rep.length ? `<div class="nrow">${rep.map(cell).join('')}</div>` : `<p class="hint tight">${T('Aucune couleur proche en stock.')}</p>`) + more(1) + '</div>';
  }
  const near = nearest(m.color, { skip: m.key, n: 8, max: 16 });
  if (!near.length) return '';
  return `<div class="near"><h4>${T('Couleurs proches')}</h4><div class="nrow">${near.map(cell).join('')}</div>${more(0)}</div>`;
}
/* the note box has a region of its own: it is built once per marker and left alone while the same marker stays open,
   so a refresh (stock change, sync) never interrupts typing or closes the keyboard */
const noteHTML = m => `<div class="notebox"><label for="mk-note">${T('Note')}</label><textarea id="mk-note" data-in="note" data-key="${esc(m.key)}" rows="3" maxlength="${NOTE_MAX}" placeholder="${esc(T('Ex. : parfait pour les ciels, à racheter chez…'))}">${esc(m.note)}</textarea></div>`;
KINDS.marker = {
  draw(L) {
    const m = markerOf(L);
    if (!m) { closeLayer(L); return; }
    if (!$('[data-r="mka"]', L.sheet)) L.sheet.innerHTML = '<div class="grab"></div><div class="sh-scroll"><div data-r="mka"></div><div data-r="mkn"></div><div data-r="mkb"></div></div>';
    const moved = L.props.shown !== m.key;
    L.props.shown = m.key;
    const set = m.set, P = set.product, i = set.list.indexOf(m.num), c = m.color, cn = c ? colorName(c) : '';
    const own = isHex(S.c[m.key]);
    const src = own ? T('Modifiée par toi') : (set.colors[m.num] ? (set.est.has(m.num) ? T('Couleur estimée — à vérifier') : (set.src || T('Couleur relevée à l’écran (approx.)'))) : T('Non définie — touche pour choisir'));
    setR(L.sheet, 'mka', `
    <div class="mk-top">
      <span class="dot${c ? '' : ' unk'}${m.o ? ' out' : ''}"${c ? ` style="--c:#${c};--t:${textOn(c)}"` : ''}>${numHTML(m.num)}</span>
      <div class="mkt"><h3>${esc(P.brand)} ${esc(m.num)}</h3><p>${T('Dans le coffret {0}', esc(setShort(set)))}</p>
        <p class="sm">${m.o ? `<span class="tag">${T('Épuisé')}</span>` : ''}${T('n° {0} sur {1}', i + 1, set.list.length)}${cn ? ' · ' + esc(cn) : ''}</p></div>
      ${closeBtn}
    </div>
    <div class="cardbox">
      <div class="rowx"><span class="ico res">${ic('layers')}</span><span class="lbl">${T('En réserve')}</span>
        <div class="stepper"><button data-act="adj" data-d="-1" aria-label="${T('Retirer un feutre de la réserve')}"${m.r < 1 ? ' disabled' : ''}>${ic('minus')}</button><output>${m.r}</output><button data-act="adj" data-d="1" aria-label="${T('Ajouter un feutre à la réserve')}"${m.r > 98 ? ' disabled' : ''}>${ic('plus')}</button></div></div>
      <div class="rowx"><span class="ico buy">${ic('bag')}</span><span class="lbl">${T('Acheter plus tard')}</span>
        <button class="sw" role="switch" aria-checked="${m.b ? 'true' : 'false'}" aria-label="${T('Acheter plus tard')}" data-act="buy"></button></div>
      <div class="rowx"><span class="ico fav">${ic('star', m.fav ? 'fill' : '')}</span><span class="lbl">${T('Favori')}</span>
        <button class="sw" role="switch" aria-checked="${m.fav ? 'true' : 'false'}" aria-label="${T('Favori')}" data-act="fav"></button></div>
      <button class="rowx" data-act="color"><span class="ico sw8" style="background:${c ? '#' + c : 'var(--soft)'}"></span><span class="lbl">${T('Couleur')}<small>${esc(src)}</small></span><span class="chev">${ic('next')}</span></button>
    </div>
    <div class="pad">${m.o ? `<button class="btn teal" data-act="unout">${T('Je l’ai de nouveau')}</button>` : `<button class="btn out" data-act="out">${T('Je ne l’ai plus')}</button>`}</div>`);
    if (moved || !$('[data-in="note"]', L.sheet)) setR(L.sheet, 'mkn', noteHTML(m));
    else { const ta = $('[data-in="note"]', L.sheet); if (ta && document.activeElement !== ta && ta.value !== m.note) ta.value = m.note; }
    setR(L.sheet, 'mkb', `${nearHTML(m)}
    <div class="navrow"><button data-act="mnav" data-d="-1"${i < 1 ? ' disabled' : ''}>${ic('back')}${T('Précédent')}</button><button data-act="rmnum" class="mid">${T('Retirer du coffret')}</button><button data-act="mnav" data-d="1"${i >= set.list.length - 1 ? ' disabled' : ''}>${T('Suivant')}${ic('next')}</button></div>`);
    if (moved) { const sc = $('.sh-scroll', L.sheet); if (sc) sc.scrollTop = 0; }
  },
  update(L) { this.draw(L); },
  close() { noteFlush(); }
};

/* ---- colour editor (one marker) and quick mode (many markers) share the same tools ---- */
function palHTML(sel, act) {
  return PALETTE.map(h => `<button style="--c:#${h}" data-act="${act}" data-hex="${h}" aria-label="#${h}"${sel === h ? ' class="on"' : ''}></button>`).join('');
}

/* photo (or screenshot) used to pick colours — stays loaded while the app is open */
const PH = { cv: null, ctx: null, zoom: 1, x: 0.5, y: 0.5, sx: 0, sy: 0 };
const ZOOMS = [1, 2, 3, 4, 6, 8];
function phLoad(file, done) {
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    let ok = false;
    try {
      const k = Math.min(1, 2000 / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, w, h);
      cv.className = 'ph-cv'; cv.dataset.act = 'phtap';
      Object.assign(PH, { cv, ctx, zoom: 1, x: 0.5, y: 0.5, sx: 0, sy: 0 });
      ok = true;
    } catch (e) { ok = false; }
    URL.revokeObjectURL(url);
    done(ok);
  };
  img.onerror = () => { URL.revokeObjectURL(url); done(false); };
  img.src = url;
}
/* median colour of a small window around the chosen point (robust against text and edges) */
function phSample() {
  const cv = PH.cv; if (!cv) return '';
  const k = Math.max(1, Math.round(cv.width / 500));
  const cx = Math.round(PH.x * (cv.width - 1)), cy = Math.round(PH.y * (cv.height - 1));
  const x0 = Math.max(0, cx - k), y0 = Math.max(0, cy - k), x1 = Math.min(cv.width - 1, cx + k), y1 = Math.min(cv.height - 1, cy + k);
  const d = PH.ctx.getImageData(x0, y0, x1 - x0 + 1, y1 - y0 + 1).data;
  const R = [], G = [], B = [];
  for (let i = 0; i < d.length; i += 4) { R.push(d[i]); G.push(d[i + 1]); B.push(d[i + 2]); }
  const med = a => { a.sort((p, q) => p - q); return a[a.length >> 1]; };
  return [med(R), med(G), med(B)].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}
function phLens(root) {
  const lc = $('.lens', root); if (!lc || !PH.cv) return;
  const c = lc.getContext('2d'), R = 9, n = 2 * R + 1;
  const cx = Math.round(PH.x * (PH.cv.width - 1)), cy = Math.round(PH.y * (PH.cv.height - 1));
  c.imageSmoothingEnabled = false;
  c.fillStyle = '#8a817b'; c.fillRect(0, 0, lc.width, lc.height);
  c.drawImage(PH.cv, cx - R, cy - R, n, n, 0, 0, lc.width, lc.height);
  const px = lc.width / n, m = (lc.width - px) / 2;
  c.lineWidth = 2; c.strokeStyle = '#000'; c.strokeRect(m - 1, m - 1, px + 2, px + 2);
  c.lineWidth = 1; c.strokeStyle = '#fff'; c.strokeRect(m - 2, m - 2, px + 4, px + 4);
}
function phHTML() {
  if (!PH.cv) {
    return `<div class="ph-empty">${ic('camera')}<p>${T('Prends en photo la planche de couleurs de ton coffret (ou fais une capture d’écran d’un nuancier), puis touche la couleur voulue sur l’image.')}</p>
      <label class="btn">${T('Choisir une photo')}<input type="file" accept="image/*" data-in="phfile" hidden></label>
      <small>${T('Astuce : lumière du jour, sans flash, appareil bien à plat. La couleur d’une photo reste approximative.')}</small></div>`;
  }
  const i = ZOOMS.indexOf(PH.zoom);
  return `<div class="ph-scroll"><div class="ph-in" style="width:${PH.zoom * 100}%"><i class="ph-ret" style="left:${PH.x * 100}%;top:${PH.y * 100}%"></i></div></div>
    <div class="ph-bar"><canvas class="lens" width="72" height="72" aria-hidden="true"></canvas>
      <div class="zoom"><button class="stp" data-act="phz" data-d="-1" aria-label="${T('Zoom arrière')}"${i <= 0 ? ' disabled' : ''}>${ic('minus')}</button><b>${PH.zoom}×</b><button class="stp" data-act="phz" data-d="1" aria-label="${T('Zoom avant')}"${i >= ZOOMS.length - 1 ? ' disabled' : ''}>${ic('plus')}</button></div>
      <label class="btn ghost sm">${T('Autre photo')}<input type="file" accept="image/*" data-in="phfile" hidden></label></div>
    <p class="hint tight">${T('Touche la couleur voulue. Fais glisser pour te déplacer ; zoome pour viser précisément.')}</p>`;
}
function phRender(L, keepCenter) {
  const box = $('[data-r="ph"]', L.el); if (!box) return;
  let fx = 0.5, fy = 0.5;
  const old = $('.ph-scroll', box);
  if (old && keepCenter && old.scrollWidth && old.scrollHeight) {
    fx = (old.scrollLeft + old.clientWidth / 2) / old.scrollWidth;
    fy = (old.scrollTop + old.clientHeight / 2) / old.scrollHeight;
  }
  box.innerHTML = phHTML();
  if (!PH.cv) return;
  const inner = $('.ph-in', box), sc = $('.ph-scroll', box);
  inner.insertBefore(PH.cv, inner.firstChild);
  if (keepCenter) { sc.scrollLeft = fx * sc.scrollWidth - sc.clientWidth / 2; sc.scrollTop = fy * sc.scrollHeight - sc.clientHeight / 2; }
  else { sc.scrollLeft = PH.sx; sc.scrollTop = PH.sy; }
  sc.addEventListener('scroll', () => { PH.sx = sc.scrollLeft; PH.sy = sc.scrollTop; }, { passive: true });
  phLens(box);
}

/* the number shown on the big preview dot */
const edNum = L => L.kind === 'find' ? '' : L.kind === 'qc' ? (((M.smap[L.props.sid] || { list: [] }).list)[L.props.idx] || '') : L.props.num;
const HK = { h: 0, s: 1, l: 2 };

function edHTML(L, mid) {
  const tab = L.props.tab, hint = L.kind === 'qc'
    ? T('Touche une couleur : elle est enregistrée et on passe au numéro suivant.')
    : L.kind === 'find' ? T('Touche une couleur, ajuste-la ou prends une photo : les feutres les plus proches s’affichent plus haut.')
    : T('Touche la couleur la plus proche, puis ajuste-la dans « Réglage fin ».');
  const slider = (k, label, max) => `<div class="sl"><div class="slh"><span>${label}</span><b data-r="val-${k}"></b></div>
    <div class="slr"><button class="stp" data-hold="${k}:-1" aria-label="${T('{0} : moins', label)}">${ic('minus')}</button>
    <input type="range" class="grad" min="0" max="${max}" step="1" data-in="sl" data-k="${k}" aria-label="${label}">
    <button class="stp" data-hold="${k}:1" aria-label="${T('{0} : plus', label)}">${ic('plus')}</button></div></div>`;
  return `${L.kind === 'find' ? '<div class="fstick">' : ''}<div class="edtop"><div class="edprev" data-r="edprev"></div>
      <div class="edinfo"><label class="hexin"><span>#</span><input type="text" data-in="hex" placeholder="RRGGBB" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="${T('Code couleur hexadécimal')}"></label>
      <div class="edname" data-r="edname"></div></div></div>${mid || ''}${L.kind === 'find' ? '</div>' : ''}
    <div class="tabs" role="tablist">${[['pal', T('Palette')], ['fine', T('Réglage fin')], ['photo', T('Photo')]].map(([k, l]) => `<button role="tab" class="tab${tab === k ? ' on' : ''}" data-act="ctab" data-t="${k}" aria-selected="${tab === k}">${l}</button>`).join('')}</div>
    <div class="tp" data-p="pal"${tab === 'pal' ? '' : ' hidden'}><div class="pal">${palHTML('', L.kind === 'qc' ? 'qpick' : 'cpal')}</div><p class="hint tight">${hint}</p></div>
    <div class="tp" data-p="fine"${tab === 'fine' ? '' : ' hidden'}>${slider('h', T('Teinte'), 359)}${slider('s', T('Intensité'), 100)}${slider('l', T('Luminosité'), 100)}
      <p class="hint tight">${T('Glisse le curseur, ou touche − / + (maintiens pour aller plus vite) pour ajuster d’un cran.')}</p></div>
    <div class="tp" data-p="photo"${tab === 'photo' ? '' : ' hidden'}><div class="ph" data-r="ph"></div></div>`;
}
function edFoot(L) {
  if (L.kind === 'find') return;
  const ok = isHex(L.props.hex);
  if (L.kind === 'qc') {
    setR(L.el, 'qfoot', `<div class="qrow"><button class="btn" data-act="qok"${ok ? '' : ' disabled'}>${T('Valider et passer au suivant')}</button></div>
      <div class="qrow"><button class="btn ghost" data-act="qskip">${T('Passer')}</button><button class="btn ghost" data-act="close">${T('Terminer')}</button></div>`);
    return;
  }
  const m = markerOf(L); if (!m) return;
  const own = isHex(S.c[m.key]);
  setR(L.el, 'qfoot', `<div class="qrow"><button class="btn" data-act="csave"${ok ? '' : ' disabled'}>${T('Enregistrer cette couleur')}</button></div>` +
    (own ? `<div class="qrow"><button class="btn ghost" data-act="creset">${m.set.colors[m.num] ? T('Revenir à la couleur d’origine') : T('Effacer la couleur')}</button></div>` : ''));
}
/* repaint everything that depends on the working colour; never re-creates the sliders (a drag in progress must survive) */
function edPaint(L, o) {
  o = o || {};
  const root = L.el, hex = L.props.hex || '', ok = isHex(hex);
  const hsl = L.props.hsl || (L.props.hsl = [20, 55, 60]);
  setR(root, 'edprev', `<span class="dot${ok ? '' : ' unk'}"${ok ? ` style="--c:#${hex};--t:${textOn(hex)}"` : ''}>${numHTML(edNum(L))}</span>`);
  if (!o.fromHex) { const hi = $('[data-in="hex"]', root); if (hi && document.activeElement !== hi) hi.value = hex; }
  let nm = ok ? `<b>${esc(colorName(hex))}</b><span>${hex2rgb(hex).map((v, i) => (LANG === 'en' ? 'RGB' : 'RVB')[i] + ' ' + v).join(' · ')}</span>` : `<span>${T('Aucune couleur pour l’instant.')}</span>`;
  if (L.props.orig && L.props.orig !== hex) nm += `<br><button class="lnk" data-act="crestore">${ic('undo')}${T('Couleur d’avant')} <i class="mini" style="--c:#${L.props.orig}"></i></button>`;
  setR(root, 'edname', nm);
  const put = (k, v, unit) => {
    const inp = $('input[data-k="' + k + '"]', root);
    if (inp && inp !== o.skip) inp.value = Math.round(v);
    setR(root, 'val-' + k, Math.round(v) + unit);
    return inp;
  };
  const hi = put('h', hsl[0], '°'), si = put('s', hsl[1], ' %'), li = put('l', hsl[2], ' %');
  const hr = Math.round(hsl[0]), sr = Math.round(hsl[1]), lr = Math.round(hsl[2]), tc = ok ? '#' + hex : '#ffffff';
  const stops = []; for (let x = 0; x <= 360; x += 30) stops.push(`hsl(${x},${Math.max(sr, 35)}%,${Math.min(72, Math.max(30, lr))}%)`);
  const paint = (inp, g) => { if (inp) { inp.style.setProperty('--g', g); inp.style.setProperty('--tc', tc); } };
  paint(hi, `linear-gradient(90deg,${stops.join(',')})`);
  paint(si, `linear-gradient(90deg,hsl(${hr},0%,${lr}%),hsl(${hr},100%,${lr}%))`);
  paint(li, `linear-gradient(90deg,hsl(${hr},${sr}%,0%),hsl(${hr},${sr}%,50%),hsl(${hr},${sr}%,100%))`);
  const on = $('.pal button.on', root); if (on && on.dataset.hex !== hex) on.classList.remove('on');
  if (ok) { const nx = $('.pal button[data-hex="' + hex + '"]', root); if (nx) nx.classList.add('on'); }
  edFoot(L);
  if (L.kind === 'find') findResults(L);
}
function edSet(L, hex, o) {
  hex = parseHexInput(hex); if (!hex) return;
  L.props.hex = hex; L.props.hsl = hexHsl(hex, L.props.hsl);
  edPaint(L, o);
}
function edSlide(L, k, v, fromEl) {
  const hsl = (L.props.hsl || [20, 55, 60]).slice();
  hsl[HK[k]] = k === 'h' ? ((v % 360) + 360) % 360 : Math.max(0, Math.min(100, v));
  L.props.hsl = hsl; L.props.hex = hsl2hex(hsl[0], hsl[1], hsl[2]);
  edPaint(L, { skip: fromEl });
}
function edStep(L, k, d) {
  const cur = Math.round((L.props.hsl || [20, 55, 60])[HK[k]]);
  edSlide(L, k, k === 'h' ? (cur + d + 360) % 360 : Math.max(0, Math.min(100, cur + d)));
}
function edTab(L, k) {
  L.props.tab = k;
  $$('.tab', L.el).forEach(b => { const on = b.dataset.t === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
  $$('.tp', L.el).forEach(p => { p.hidden = p.dataset.p !== k; });
  if (k === 'photo') phRender(L);
}

KINDS.color = {
  draw(L) {
    const m = markerOf(L);
    if (!m) { closeLayer(L); return; }
    L.sheet.classList.add('tall');
    L.props.orig = m.color || '';
    L.props.hex = m.color || '';
    L.props.hsl = m.color ? hexHsl(m.color) : [20, 55, 60];
    L.props.tab = L.props.tab || (m.color ? 'fine' : 'pal');
    L.sheet.innerHTML = head(T('Couleur du n° {0}', esc(m.num)), esc(m.set.product.brand) + ' · ' + esc(setFull(m.set))) +
      '<div class="sh-scroll">' + edHTML(L) + '<div style="height:16px"></div></div><div class="qfoot" data-r="qfoot"></div>';
    if (L.props.tab === 'photo') phRender(L);
    edPaint(L);
  },
  update(L) { if (!markerOf(L)) closeLayer(L); else edFoot(L); }
};

/* ---- find by colour: choose a colour (palette, fine tuning or photo), see the closest markers of every set ---- */
function findResults(L) {
  const hex = L.props.hex;
  if (!isHex(hex)) { setR(L.el, 'fres', `<p class="hint tight">${T('Choisis une couleur plus bas (palette, réglage fin ou photo) : les feutres les plus proches s’afficheront ici.')}</p>`); return; }
  const stock = !!L.props.stock, n = L.props.n || 10, all = nearest(hex, { stock, skip: L.props.skip, n: 40 });
  const cell = x => `<div class="nb">${dotHTML(x.m)}<small>${esc(x.m.set.product.brand)}</small><em>${esc(closeWord(x.d))}</em></div>`;
  const plus = all.length > n && n < 40 ? `<button class="nb nmore" data-act="fmore" aria-label="${T('Voir plus de feutres ›')}"><span>${ic('plus')}</span><small>${T('Plus')}</small></button>` : '';
  setR(L.el, 'fres', `<div class="fhead"><h4>${T('Les plus proches')}</h4><button class="chip sm${stock ? ' on' : ''}" data-act="fstock" aria-pressed="${stock ? 'true' : 'false'}">${stock ? ic('check') : ''}${T('Seulement ceux que j’ai')}</button></div>` +
    (all.length ? `<div class="nrow fres">${all.slice(0, n).map(cell).join('')}${plus}</div>` : `<p class="hint tight">${T('Aucun feutre à proposer.')}</p>`));
}
KINDS.find = {
  draw(L) {
    L.sheet.classList.add('tall');
    L.props.tab = L.props.tab || (L.props.hex ? 'fine' : 'pal');
    L.props.hsl = L.props.hex ? hexHsl(L.props.hex) : [20, 55, 60];
    L.sheet.innerHTML = head(T('Trouver par couleur'), T('Les feutres de ta collection les plus proches d’une couleur')) +
      '<div class="sh-scroll">' + edHTML(L, '<div data-r="fres"></div>') + '<div style="height:16px"></div></div>';
    if (L.props.tab === 'photo') phRender(L);
    edPaint(L);
  },
  update(L) { findResults(L); }
};

/* ---- quick colour mode ---- */
function nextUncolored(set, from) {
  const n = set.list.length;
  for (let k = 1; k <= n; k++) { const i = (from + k) % n; if (!mInfo(set, set.list[i]).color) return i; }
  return -1;
}
KINDS.qc = {
  draw(L) {
    L.sheet.classList.add('tall');
    L.props.tab = L.props.tab || 'pal';
    L.props.hsl = L.props.hsl || [20, 55, 60];
    L.sheet.innerHTML = head(T('Définir les couleurs'), '') + '<div class="bar"><i data-r="qbar"></i></div>' +
      '<div class="sh-scroll"><div data-r="qtop"></div>' + edHTML(L) + '<div style="height:14px"></div></div><div class="qfoot" data-r="qfoot"></div>';
    if (L.props.tab === 'photo') phRender(L);
    this.update(L);
  },
  update(L) {
    const set = M.smap[L.props.sid];
    if (!set || !set.list.length) { closeLayer(L); return; }
    L.props.idx = Math.max(0, Math.min(set.list.length - 1, L.props.idx | 0));
    const t = setStats(set), num = set.list[L.props.idx], m = mInfo(set, num), c = m.color;
    setR(L.el, 'sub', esc(set.product.brand) + ' · ' + esc(setFull(set)) + ' — ' + t.known + ' / ' + t.total);
    $('[data-r="qbar"]', L.el).style.width = (t.total ? Math.round(100 * t.known / t.total) : 0) + '%';
    setR(L.el, 'qtop', `<div class="qnav"><button class="ibtn s" data-act="qmove" data-d="-1" aria-label="${T('Numéro précédent')}">${ic('back')}</button>
      <div class="qtx"><b>${T('n° {0}', esc(num))}</b><small>${T('{0} sur {1}', L.props.idx + 1, set.list.length)}${c ? ' · ' + esc(colorName(c)) : ' · ' + T('pas de couleur')}</small></div>
      <button class="ibtn s" data-act="qmove" data-d="1" aria-label="${T('Numéro suivant')}">${ic('next')}</button>
      <input type="text" data-in="qgo" placeholder="${T('Aller au n°')}" autocomplete="off" inputmode="numeric" aria-label="${T('Aller au numéro')}"></div>`);
    if (L.props.cur !== m.key) {          /* another marker: start from its saved colour (or from the last colour used) */
      L.props.cur = m.key; L.props.orig = c || ''; L.props.hex = c || '';
      if (c) L.props.hsl = hexHsl(c, L.props.hsl);
    }
    edPaint(L);
  }
};
function qcApply(L, hex) {
  const set = M.smap[L.props.sid]; if (!set) return;
  const m = mInfo(set, set.list[L.props.idx]);
  L.props.hsl = hexHsl(hex, L.props.hsl);
  if (m.color !== hex) change({ c: { [m.key]: hex } });
  const j = nextUncolored(M.smap[L.props.sid], L.props.idx);
  if (j >= 0) { L.props.idx = j; KINDS.qc.update(L); }
  else { toast(T('Toutes les couleurs sont définies ✓')); KINDS.qc.update(L); }
}

/* ---- lists (épuisés / réserve / favoris / notes) ---- */
const noteLineHTML = m => `<div class="nline">${dotHTML(m)}<button class="ntext" data-act="mk" data-set="${esc(m.set.id)}" data-num="${esc(m.num)}"><b>${esc(m.set.product.brand)} ${esc(m.num)}</b><span>${esc(m.note)}</span></button></div>`;
KINDS.list = {
  draw(L) {
    L.sheet.classList.add('mid');
    const md = L.props.mode;
    L.sheet.innerHTML = head(md === 'out' ? T('Épuisés') : md === 'fav' ? T('Favoris') : md === 'note' ? T('Feutres avec une note') : T('En réserve'), '') + '<div class="sh-scroll" data-r="body"></div>';
    this.update(L);
  },
  update(L) {
    const md = L.props.mode;
    let n = 0, sum = 0, h = '';
    for (const P of M.prods) for (const s of P.sets) {
      const arr = s.list.map(k => mInfo(s, k)).filter(m => md === 'out' ? m.o : md === 'fav' ? m.fav : md === 'note' ? m.note : m.r > 0);
      if (!arr.length) continue;
      n += arr.length; arr.forEach(m => { sum += m.r; });
      h += `<div class="glabel">${esc(P.brand)} <small>${esc(P.name)} · ${esc(setFull(s))} · ${arr.length}</small></div>` + (md === 'note' ? arr.map(noteLineHTML).join('') : `<div class="grid sm">${arr.map(dotHTML).join('')}</div>`);
    }
    setR(L.el, 'sub', md === 'out' ? plural(n, T('feutre épuisé'), T('feutres épuisés')) : md === 'fav' ? plural(n, T('feutre favori'), T('feutres favoris')) : md === 'note' ? plural(n, T('feutre avec une note'), T('feutres avec une note')) : T('{0} · {1} de rechange', plural(n, T('référence'), T('références')), plural(sum, T('pièce'), T('pièces'))));
    setR(L.el, 'body', h || `<p class="empty">${md === 'out' ? T('Aucun feutre épuisé.') : md === 'fav' ? T('Aucun favori pour l’instant. Touche « Favori » sur la fiche d’un feutre.') : md === 'note' ? T('Aucune note pour l’instant. Tu peux en écrire une sur la fiche d’un feutre.') : T('Rien en réserve pour l’instant.')}</p>`);
  }
};

/* ---- cart ---- */
/* what is bought: a quantity per marker (S.k.q, 0 = 1), a price and a shop link per set (S.k.g), one currency for everything (S.k.cu) */
const kq = key => { const v = (S.k && S.k.q ? S.k.q[key] : 0) | 0; return v > 1 ? Math.min(99, v) : 1; };
const kg = sid => (S.k && S.k.g && isObj(S.k.g[sid])) ? S.k.g[sid] : {};
const kPrice = sid => { const v = +kg(sid).pr; return v > 0 ? v : 0; };
const kLink = sid => { const l = kg(sid).ln; return typeof l === 'string' && /^https?:\/\//i.test(l) ? l : ''; };
const kCur = () => (S.k && typeof S.k.cu === 'string' ? S.k.cu.replace(/[<>&"'`\\]/g, '').trim().slice(0, 4) : '') || (LANG === 'en' ? '$' : '€');
const r2 = n => Math.round(n * 100) / 100;
function fmtNum(n, group) {
  try { return n.toLocaleString(LANG === 'en' ? 'en-US' : 'fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: group !== false }); } catch (e) { return n.toFixed(2); }
}
function fmtMoney(n) { const c = kCur(), s = fmtNum(n); return LANG === 'en' && /^[$£€¥]$/.test(c) ? c + s : s + ' ' + c; }
const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } };
/* "1,20", "1.2 €", "12" -> { v: 1.2 }; empty -> { v: 0 } (no price); anything else -> { err: 1 } */
function parsePrice(s) {
  s = String(s == null ? '' : s).trim();
  if (!s) return { v: 0 };
  const m = /^(\d{1,5})(?:[.,](\d{1,2}))?$/.exec(s.replace(/[^\d.,]/g, ''));
  return m ? { v: r2(+(m[1] + '.' + (m[2] || '0'))) } : { err: 1 };
}
/* "https://shop.example/x", "shop.example/x" -> a web address; empty -> { v: '' }; anything that is not an http(s) address -> { err: 1 } */
function parseLink(s) {
  let t = String(s == null ? '' : s).trim();
  if (!t) return { v: '' };
  if (!/^https?:\/\//i.test(t)) {
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(t) || /^(javascript|data|vbscript|file|blob|mailto|tel|sms):/i.test(t)) return { err: 1 };
    t = 'https://' + t.replace(/^\/+/, '');
  }
  return (t.length > 600 || /\s/.test(t) || !/^https?:\/\/[^/?#]+\.[^/?#]+/i.test(t)) ? { err: 1 } : { v: t };
}
function cartGroups() {
  const gs = [];
  for (const P of M.prods) for (const s of P.sets) {
    const arr = s.list.map(k => mInfo(s, k)).filter(m => m.o || m.b);
    if (!arr.length) continue;
    arr.forEach(m => { m.q = kq(m.key); });
    const q = arr.reduce((a, m) => a + m.q, 0), pr = kPrice(s.id);
    gs.push({ P, s, arr, q, pr, ln: kLink(s.id), sub: pr ? r2(pr * q) : 0 });
  }
  return gs;
}
function cartTotals(gs) {
  let n = 0, pieces = 0, total = 0, unpriced = 0;
  for (const g of gs) { n += g.arr.length; pieces += g.q; if (g.pr) total += g.sub; else unpriced++; }
  return { n, pieces, total: r2(total), unpriced, priced: gs.length - unpriced };
}
/* the whole list as text: quantities, prices and links included, ready for a message */
function cartText() {
  const gs = cartGroups();
  if (!gs.length) return T('Rien à racheter.');
  const t = cartTotals(gs);
  const out = [T('À racheter :') + ' ' + plural(t.pieces, T('feutre'), T('feutres')) + (t.priced ? ' · ≈ ' + fmtMoney(t.total) : '')];
  for (const g of gs) {
    out.push('', `${g.P.brand} ${g.P.name} (${setShort(g.s)})`);
    out.push(g.arr.map(m => m.num + (m.q > 1 ? ' ×' + m.q : '') + (m.o ? ' (' + T('épuisé') + ')' : '')).join(', '));
    if (g.pr) out.push(`${g.q} × ${fmtMoney(g.pr)} = ${fmtMoney(g.sub)}`);
    if (g.ln) out.push(g.ln);
  }
  return out.join('\n');
}
function cartItemHTML(g, m) {
  const c = m.color, sid = esc(g.s.id), num = esc(m.num), at = `data-set="${sid}" data-num="${num}"`;
  const qs = `<span class="qs"><button class="qb" data-act="cqty" ${at} data-d="-1" aria-label="${T('Acheter un de moins')}"${m.q <= 1 ? ' disabled' : ''}>${ic('minus')}</button><i>${m.q}</i><button class="qb" data-act="cqty" ${at} data-d="1" aria-label="${T('Acheter un de plus')}">${ic('plus')}</button>${g.pr ? `<em>${fmtMoney(r2(g.pr * m.q))}</em>` : ''}${m.b ? `<button class="qb rm" data-act="cunbuy" ${at} aria-label="${T('Retirer de la liste')}">${ic('x')}</button>` : ''}</span>`;
  return `<div class="li"><span class="dot${c ? '' : ' unk'}"${c ? ` style="--c:#${c};--t:${textOn(c)}"` : ''}>${numHTML(m.num)}</span>
    <div class="tx"><b>${esc(g.P.brand)} ${esc(m.num)}</b><small>${m.o ? `<span class="tg o">${T('Épuisé')}</span>` : ''}${m.b ? `<span class="tg b">${T('Plus tard')}</span>` : ''}</small>${qs}</div>
    <div class="acts"><button class="pillbtn main" data-act="cbought" ${at}>${T('Acheté')}</button></div></div>`;
}
function cartGroupHTML(g) {
  const sid = esc(g.s.id);
  const meta = (g.pr
    ? `<button class="chipb" data-act="cprice" data-set="${sid}">${ic('edit')}${T('{0} le feutre', fmtMoney(g.pr))}</button>`
    : `<button class="chipb dim" data-act="cprice" data-set="${sid}">${ic('plus')}${T('Prix et lien')}</button>`) +
    (g.ln ? `<a class="chipb" href="${esc(g.ln)}" target="_blank" rel="noopener noreferrer">${ic('link')}${esc(hostOf(g.ln))}</a>` : '');
  const foot = g.arr.length > 1
    ? `<div class="gfoot"><span>${plural(g.q, T('feutre'), T('feutres'))}${g.sub ? ' · ' + fmtMoney(g.sub) : ''}</span><button class="pillbtn" data-act="cboughtall" data-set="${sid}">${T('Tout acheté')}</button></div>` : '';
  return `<div class="glabel">${esc(g.P.brand)} <small>${esc(g.P.name)} · ${esc(setFull(g.s))}</small></div><div class="cmeta">${meta}</div>` + g.arr.map(m => cartItemHTML(g, m)).join('') + foot;
}
function cartFootHTML(t) {
  const share = typeof navigator.share === 'function', un = t.unpriced ? plural(t.unpriced, T('coffret'), T('coffrets')) : '';
  return (t.priced ? `<div class="ctot"><span>${T('Total estimé')}${t.unpriced ? `<small>${T('hors {0} sans prix', un)}</small>` : ''}</span><b>${fmtMoney(t.total)}</b></div>` : '') +
    `<div class="crow">${share ? `<button class="btn" data-act="cshare">${T('Partager')}</button>` : ''}<button class="btn ghost" data-act="ccopy">${share ? T('Copier') : T('Copier la liste')}</button></div>`;
}
KINDS.cart = {
  draw(L) {
    L.sheet.classList.add('mid');
    L.sheet.innerHTML = head(T('À racheter'), '') + '<div class="sh-scroll" data-r="body"></div><div class="cfoot" data-r="foot"></div>';
    this.update(L);
  },
  update(L) {
    const gs = cartGroups(), t = cartTotals(gs);
    setR(L.el, 'sub', t.n ? (t.pieces === t.n ? plural(t.n, T('feutre'), T('feutres')) : plural(t.n, T('référence'), T('références')) + ' · ' + plural(t.pieces, T('feutre'), T('feutres'))) : T('Liste vide'));
    setR(L.el, 'body', gs.map(cartGroupHTML).join('') || `<p class="empty">${T('Rien à racheter pour l’instant.<br>Les feutres « Je ne l’ai plus » et « Acheter plus tard » apparaissent ici.')}</p>`);
    setR(L.el, 'foot', t.n ? cartFootHTML(t) : '');
  }
};
/* the patch that records a purchase: the quantity joins the reserve (a marker that had run out puts the first one in use) and the marker leaves the list */
function boughtPatch(ms) {
  const p = {};
  for (const m of ms) applyPatch(p, stockPart(m.key, Math.min(99, m.r + kq(m.key) - (m.o ? 1 : 0)), 0, 0));
  return p;
}

/* ---- notice d’utilisation ---- */
let welcomed = false;
const flag = k => !!(S.f && S.f[k]);
function maybeWelcome() {
  if (welcomed || flag('w') || flag('t') || layers.length) return;
  welcomed = true;
  tourStart(true);                                   /* first visit: the guided tour (it can be replayed from ⋯ and from the notice) */
}
function legendHTML() {
  const dot = (c, n, extra, cls) => `<span class="dotb"><span class="dot${cls || ''}"${c ? ` style="--c:#${c};--t:${textOn(c)}"` : ''}>${n}</span>${extra || ''}</span>`;
  const row = (d, txt) => `<div class="lg">${d}<p>${txt}</p></div>`;
  return '<div class="legend">' +
    row(dot('D4857A', '12'), T('Un feutre : la pastille a sa couleur et son numéro.')) +
    row(dot('6FA3D8', '27', '<i class="br">2</i>'), T('Le rond bleu indique combien d’exemplaires tu as <b>en réserve</b>.')) +
    row(dot('E5B04B', '41', '<i class="bo">×</i>', ' out'), T('Pastille pâle avec une croix : le feutre est <b>épuisé</b>.')) +
    row(dot('', '58', '', ' unk'), T('Pastille grise en pointillés : sa <b>couleur n’est pas encore définie</b>.')) +
    row(dot('8DBB6A', '63', `<i class="bb">${ic('bag')}</i>`), T('Petit sac : à <b>racheter plus tard</b>.')) + '</div>';
}
function helpSections() {
  const local = STANDALONE || mode === 'local';
  return LANG === 'en' ? helpSectionsEN(local) : helpSectionsFR(local);
}
function helpSectionsFR(local) {
  const a = [];
  a.push(['book', 'À quoi sert cette appli ?', `
    <p><b>Mes feutres</b> est ton carnet de feutres de coloriage : gratuit, sans compte, sans publicité. Chaque coffret (GuangNa, Flysea, Languo, Chen Rui…) est rangé avec tous ses numéros, sous forme de pastilles de la couleur du feutre.</p>
    <p>Pour chaque numéro, tu notes combien d’exemplaires tu as <b>en réserve</b>, s’il est <b>épuisé</b> (tu ne l’as plus) et si tu veux le <b>racheter</b>. Une photo de coloriage te dit quels feutres de ta collection s’en approchent le plus.</p>${local ? '\n    <p>Tes données restent <b>sur cet appareil</b> : rien n’est envoyé, rien n’est suivi.</p>' : ''}${legendHTML()}`, true]);
  a.push(['spark', 'Nouveautés de la version 2.6', `
    <ul><li><b>Thème néon</b> : fond noir et couleurs fluo, comme un feutre sur du papier noir. Tu peux garder le thème clair ou suivre le téléphone : ⋯ › Thème.</li>
    <li><b>Visite guidée</b> : une minute pour découvrir les fonctions, pas à pas. Elle se lance à la première visite, puis quand tu veux avec le bouton en haut de cette notice ou ⋯ › Visite guidée.</li>
    <li><b>Logiciel libre</b> : licence GNU AGPL v3, code source ouvert. Détails dans ⋯ › À propos et licence.</li></ul>`]);
  a.push(['search', 'Retrouver un feutre', `
    <p>Sur l’accueil, touche un coffret pour l’ouvrir. Dans la barre de recherche, tape un <b>numéro</b> (ex. 612), une <b>couleur</b> (ex. « bleu ») ou un mot de tes <b>notes</b>.</p>
    <ul><li>Les boutons <b>Tous · Épuisés · En réserve · À acheter</b> (et <b>Favoris</b>, <b>Avec note</b> quand il y en a) filtrent la liste.</li>
    <li><b>Couleur</b> ne garde qu’une famille : rouge, bleu, beige…</li>
    <li><b>Teinte</b> range les pastilles par couleur.</li>
    <li>Les trois cases en haut de l’accueil montrent d’un coup tous les feutres épuisés, en réserve ou à racheter, tous coffrets confondus.</li></ul>`]);
  a.push(['layers', 'Noter son stock', `
    <p>Touche une pastille pour ouvrir sa fiche :</p>
    <ul><li><b>En réserve</b> : les boutons − et + comptent tes exemplaires de rechange.</li>
    <li><b>Je ne l’ai plus</b> : le feutre est marqué épuisé (pastille pâle avec une croix). « Je l’ai de nouveau » annule.</li>
    <li><b>Acheter plus tard</b> : l’ajoute à ta liste de courses.</li>
    <li><b>Précédent / Suivant</b> : passe au numéro voisin sans fermer la fiche.</li></ul>`]);
  a.push(['bag', 'Liste de courses', `
    <p>Le sac en haut de l’accueil rassemble les feutres épuisés et ceux marqués « acheter plus tard ».</p>
    <ul><li><b>− / +</b> : la quantité à racheter de chaque feutre.</li>
    <li><b>Acheté</b> : le feutre sort de la liste et ta réserve augmente de la quantité achetée. <b>Tout acheté</b> en fait autant pour un coffret entier. « Annuler » rattrape une erreur.</li>
    <li><b>Prix et lien</b>, sous le nom du coffret : note le prix d’un feutre et l’adresse de la page où tu le rachètes. Le total de la liste se calcule tout seul, et le lien s’ouvre d’un toucher.</li>
    <li><b>Partager</b> ou <b>Copier</b> : la liste complète (quantités, prix, liens) à envoyer par message ou à emporter en magasin.</li></ul>`]);
  a.push(['palette', 'Les couleurs des pastilles', `
    <p>Beaucoup de pastilles ont déjà leur couleur, relevée sur des captures d’écran : elle est <b>approximative</b>. Les pastilles <b>grises en pointillés</b> n’ont pas encore de couleur : à toi de les définir.</p>
    <ul><li><b>Un seul feutre</b> : touche sa pastille, puis <b>Couleur</b>.</li>
    <li><b>Plusieurs d’affilée</b> : ouvre le coffret et touche <b>Définir</b> (ou ⋯ › Définir les couleurs). L’appli passe seule au numéro suivant.</li></ul>
    <p>L’éditeur de couleur a trois onglets :</p>
    <ul><li><b>Palette</b> : touche la couleur la plus proche.</li>
    <li><b>Réglage fin</b> : trois curseurs (Teinte, Intensité, Luminosité) et des boutons − / + pour ajuster d’un cran. Tu peux aussi taper un code #RRGGBB.</li>
    <li><b>Photo</b> : choisis une photo de ta planche de couleurs (ou une capture d’écran) puis touche la couleur voulue. Zoome pour viser juste.</li></ul>
    <p class="tip">Pour une photo fidèle : lumière du jour, sans flash, appareil bien à plat.</p>`]);
  a.push(['camera', 'Trouver les feutres d’un coloriage', `
    <p>Beaucoup de coloriages ont une <b>palette de pastilles de couleur</b> imprimée au-dessus du dessin. Photographie-la : l’appli lit les couleurs et cherche, dans <b>tous tes coffrets</b>, les feutres qui s’en approchent le plus.</p>
    <ul><li>Sur l’accueil, touche <b>Trouver les feutres d’un coloriage</b> (ou ⋯ › Photo d’un nuancier), puis prends ou choisis une photo.</li>
    <li>Chaque pastille repérée reçoit un feutre proposé, avec son degré de ressemblance. Si le plus proche est <b>épuisé</b>, l’appli propose celui que tu as encore.</li>
    <li><b>⇄</b> choisit un autre feutre, <b>✕</b> retire une couleur, et toucher la photo ajoute une pastille oubliée.</li>
    <li>Le projet est gardé avec son nom, ses notes et son état (en cours, terminé). Les feutres épuisés sont déjà dans ta liste de courses.</li></ul>
    <p>Sur la fiche d’un feutre, <b>Couleurs proches</b> montre les voisins de sa couleur dans tous tes coffrets.</p>
    <p class="tip">Pour une lecture fidèle : lumière du jour, sans flash, page à plat. La photo est analysée sur ton téléphone, elle n’est envoyée nulle part.</p>`]);
  a.push(['star', 'Notes et favoris', `
    <p>Sur la fiche d’un feutre :</p>
    <ul><li><b>Favori</b> : met une étoile ★ sur sa pastille. Retrouve-les avec le bouton <b>Favoris</b> d’un coffret, ou avec ⋯ › <b>Mes favoris</b> pour tous les coffrets.</li>
    <li><b>Note</b> : écris ce que tu veux (« parfait pour les ciels », « à racheter chez… »). Elle s’enregistre toute seule. Le bouton <b>Avec note</b> et la recherche la retrouvent.</li></ul>`]);
  a.push(['palette', 'Trouver par couleur', `
    <p>Sur l’accueil, touche la <b>palette</b> à côté de la recherche (ou ⋯ › Trouver par couleur).</p>
    <ul><li>Choisis une couleur : dans la <b>palette</b>, avec le <b>réglage fin</b>, en tapant un code #RRGGBB, ou sur une <b>photo</b> (une fleur, un tissu, une image…).</li>
    <li>Les feutres de <b>tous tes coffrets</b> s’affichent du plus proche au plus éloigné, avec leur degré de ressemblance.</li>
    <li><b>Seulement ceux que j’ai</b> écarte les feutres épuisés.</li></ul>`]);
  a.push(['down', 'Exporter son nuancier', `
    <p>⋯ › <b>Exporter le nuancier</b> (ou ⋯ › Exporter ce coffret, dans un coffret) crée :</p>
    <ul><li>un <b>PDF à imprimer</b> : chaque coffret en pastilles de couleur numérotées, les feutres épuisés barrés ;</li>
    <li>un fichier <b>CSV</b> pour un tableur : couleur, réserve, épuisé, à acheter, favori et note de chaque feutre.</li></ul>`]);
  a.push(['moon', 'Gestes, thème et raccourcis', `
    <ul><li><b>Appui long</b> sur une pastille (ou clic droit sur un ordinateur) : réserve +1 / −1, épuisé, courses, favori, sans ouvrir la fiche.</li>
    <li>⋯ › <b>Thème</b> : néon (noir, couleurs fluo), clair ou automatique (comme le téléphone). Ce réglage ne concerne que cet appareil.</li>
    <li>Sur un ordinateur : la touche <b>/</b> place le curseur dans la recherche, et les flèches ← → passent d’un feutre à l’autre.</li>${STANDALONE ? '\n    <li>Une fois l’appli installée sur Android, un appui long sur son icône propose des raccourcis : À racheter, Épuisés, Couleur, Recherche.</li>' : ''}</ul>`]);
  a.push(['plus', 'Ajouter ou modifier un coffret', `
    <p>Le bouton <b>+</b> (en bas à droite) ajoute un coffret : indique la marque, le produit, le nom du coffret et les numéros qui figurent sur les capuchons. Écris-les ainsi :</p>
    <ul><li><b>1-120</b> : de 1 à 120</li><li><b>001-010, 013-188</b> : avec des trous</li><li><b>5, 8, 12</b> : une liste précise</li></ul>
    <p>Dans un coffret, ⋯ › <b>Modifier ce coffret</b> change les numéros. Sur la fiche d’une pastille, <b>Retirer du coffret</b> masque un numéro qui n’existe pas.</p>`]);
  a.push(['save', 'Sauvegarder ses données', local ? `
    <p>Tes données sont enregistrées <b>sur ce téléphone</b>, dans le navigateur. Si tu changes de téléphone ou si tu effaces les données du navigateur, elles disparaissent.</p>
    <p>Fais une sauvegarde de temps en temps : ⋯ › <b>Sauvegarde et restauration</b>, puis enregistre le fichier (ou envoie-le-toi par message ou par e-mail).</p>
    <p>Pour restaurer, par exemple sur un nouveau téléphone : ouvre l’appli, ⋯ › Sauvegarde et restauration › <b>Choisir un fichier</b>.</p>
    <p>Pour <b>réunir deux appareils</b> (le tien et celui d’une autre personne, par exemple), ouvre la sauvegarde de l’autre : l’appli propose d’<b>ajouter ce qui manque</b> sans toucher à tes données, ou de laisser la sauvegarde l’emporter. « Annuler » reste possible ensuite.</p>` : `
    <p>Tes données sont enregistrées dans ton espace Claude : elles suivent ton compte, sur tous tes appareils.</p>
    <p>Tu peux aussi exporter une copie : ⋯ › <b>Sauvegarde et restauration</b>.</p>
    <p>Pour <b>réunir</b> la sauvegarde d’une autre personne avec tes données, ouvre-la au même endroit : l’appli propose d’<b>ajouter ce qui manque</b> sans toucher à tes données, ou de laisser la sauvegarde l’emporter.</p>`]);
  if (STANDALONE) a.push(['share', 'Installer comme une appli', `
    <p>Pour l’avoir sur l’écran d’accueil, comme une vraie appli :</p>
    <ul><li><b>iPhone (Safari)</b> : touche le bouton Partager, puis <b>Sur l’écran d’accueil</b>.</li>
    <li><b>Android (Chrome)</b> : touche le menu ⋮, puis <b>Installer l’application</b> (ou <b>Ajouter à l’écran d’accueil</b>).</li></ul>
    <p class="tip">Fais-le <b>avant</b> de saisir tes données, puis ouvre toujours l’appli depuis son icône : sur iPhone, l’icône et Safari peuvent ne pas partager leurs données. Si tu as déjà saisi des choses dans Safari, fais une sauvegarde puis restaure-la dans l’appli installée.</p>`]);
  return a;
}
function helpSectionsEN(local) {
  const a = [];
  a.push(['book', 'What is this app for?', `
    <p><b>My markers</b> is your notebook for coloring markers: free, no account, no ads. Each set (GuangNa, Flysea, Languo, Chen Rui…) is stored with all its numbers, shown as dots in the marker’s color.</p>
    <p>For each number, you note how many spares you have <b>in stock</b>, whether it is <b>out of stock</b> (you no longer have it) and whether you want to <b>buy it again</b>. A photo of a coloring page tells you which markers in your collection come closest.</p>${local ? '\n    <p>Your data stays <b>on this device</b>: nothing is sent, nothing is tracked.</p>' : ''}${legendHTML()}`, true]);
  a.push(['spark', 'What’s new in version 2.6', `
    <ul><li><b>Neon theme</b>: black background and bright colors, like a marker on black paper. You can keep the light theme or follow the phone: ⋯ › Theme.</li>
    <li><b>Guided tour</b>: a minute to discover the features, step by step. It starts on your first visit, then any time with the button at the top of this guide or ⋯ › Guided tour.</li>
    <li><b>Free software</b>: GNU AGPL v3 license, open source code. Details in ⋯ › About and license.</li></ul>`]);
  a.push(['search', 'Finding a marker', `
    <p>On the home screen, tap a set to open it. In the search bar, type a <b>number</b> (e.g. 612), a <b>color</b> (e.g. “blue”) or a word from your <b>notes</b>.</p>
    <ul><li>The <b>All · Out of stock · In stock · Buy later</b> buttons (and <b>Favorites</b>, <b>With note</b> when there are some) filter the list.</li>
    <li><b>Color</b> keeps a single family: red, blue, beige…</li>
    <li><b>Hue</b> sorts the dots by color.</li>
    <li>The three boxes at the top of the home screen show, at a glance, every marker that is out of stock, in stock or to buy, across all your sets.</li></ul>`]);
  a.push(['layers', 'Keeping track of your stock', `
    <p>Tap a dot to open its card:</p>
    <ul><li><b>In stock</b>: the − and + buttons count your spare markers.</li>
    <li><b>I’ve run out</b>: the marker is marked as out of stock (pale dot with a cross). “I have it again” undoes it.</li>
    <li><b>Buy later</b>: adds it to your shopping list.</li>
    <li><b>Previous / Next</b>: jump to the neighboring number without closing the card.</li></ul>`]);
  a.push(['bag', 'Shopping list', `
    <p>The bag at the top of the home screen gathers the markers that are out of stock and those marked “buy later”.</p>
    <ul><li><b>− / +</b>: how many of each marker to buy.</li>
    <li><b>Bought</b>: the marker leaves the list and your stock goes up by the quantity bought. <b>All bought</b> does the same for a whole set. “Undo” fixes a mistake.</li>
    <li><b>Price and link</b>, under the set name: enter the price of one marker and the address of the page where you buy it. The total of the list adds itself up, and the link opens with one tap.</li>
    <li><b>Share</b> or <b>Copy</b>: the full list (quantities, prices, links) to send in a message or take to the shop.</li></ul>`]);
  a.push(['palette', 'The colors of the dots', `
    <p>Many dots already have their color, read from screenshots: it is <b>approximate</b>. The <b>dashed gray</b> dots have no color yet: it is up to you to set them.</p>
    <ul><li><b>A single marker</b>: tap its dot, then <b>Color</b>.</li>
    <li><b>Several in a row</b>: open the set and tap <b>Set colors</b> (or ⋯ › Set colors). The app moves on to the next number by itself.</li></ul>
    <p>The color editor has three tabs:</p>
    <ul><li><b>Palette</b>: tap the closest color.</li>
    <li><b>Fine tuning</b>: three sliders (Hue, Saturation, Lightness) and − / + buttons to adjust one step at a time. You can also type a #RRGGBB code.</li>
    <li><b>Photo</b>: pick a photo of your color chart (or a screenshot of one), then tap the color you want. Zoom in to aim precisely.</li></ul>
    <p class="tip">For a faithful photo: daylight, no flash, camera held flat.</p>`]);
  a.push(['camera', 'Finding the markers for a coloring page', `
    <p>Many coloring pages have a <b>palette of color dots</b> printed above the drawing. Take a photo of it: the app reads the colors and looks, across <b>all your sets</b>, for the markers that come closest.</p>
    <ul><li>On the home screen, tap <b>Find the markers for a coloring page</b> (or ⋯ › Photo of a color chart), then take or pick a photo.</li>
    <li>Each dot that is found gets a suggested marker, with how close it is. If the closest one is <b>out of stock</b>, the app suggests the one you still have.</li>
    <li><b>⇄</b> picks another marker, <b>✕</b> removes a color, and tapping the photo adds a dot that was missed.</li>
    <li>The project is kept with its name, notes and status (in progress, done). Markers that are out of stock are already on your shopping list.</li></ul>
    <p>On a marker’s card, <b>Similar colors</b> shows its neighbors in all your sets.</p>
    <p class="tip">For a faithful reading: daylight, no flash, page held flat. The photo is analyzed on your phone and is not sent anywhere.</p>`]);
  a.push(['star', 'Notes and favorites', `
    <p>On a marker’s card:</p>
    <ul><li><b>Favorite</b>: puts a ★ star on its dot. Find them with a set’s <b>Favorites</b> button, or with ⋯ › <b>My favorites</b> for all sets.</li>
    <li><b>Note</b>: write whatever you like (“perfect for skies”, “buy again at…”). It saves by itself. The <b>With note</b> button and the search find it.</li></ul>`]);
  a.push(['palette', 'Finding a color', `
    <p>On the home screen, tap the <b>palette</b> next to the search bar (or ⋯ › Find by color).</p>
    <ul><li>Pick a color: from the <b>palette</b>, with <b>fine tuning</b>, by typing a #RRGGBB code, or on a <b>photo</b> (a flower, a fabric, a picture…).</li>
    <li>The markers of <b>all your sets</b> are listed from the closest to the farthest, with how close they are.</li>
    <li><b>Only the ones I have</b> leaves out the markers that are out of stock.</li></ul>`]);
  a.push(['down', 'Exporting your color chart', `
    <p>⋯ › <b>Export the color chart</b> (or ⋯ › Export this set, inside a set) creates:</p>
    <ul><li>a <b>PDF to print</b>: each set as numbered color dots, the markers out of stock crossed out;</li>
    <li>a <b>CSV</b> file for a spreadsheet: color, stock, out of stock, to buy, favorite and note for every marker.</li></ul>`]);
  a.push(['moon', 'Gestures, theme and shortcuts', `
    <ul><li><b>Long press</b> on a dot (or right click on a computer): stock +1 / −1, out of stock, shopping list, favorite, without opening the card.</li>
    <li>⋯ › <b>Theme</b>: neon (black, bright colors), light or automatic (like the phone). This setting only applies to this device.</li>
    <li>On a computer: the <b>/</b> key puts the cursor in the search bar, and the ← → arrows move from one marker to the next.</li>${STANDALONE ? '\n    <li>Once the app is installed on Android, a long press on its icon offers shortcuts: To buy, Out of stock, Color, Search.</li>' : ''}</ul>`]);
  a.push(['plus', 'Adding or editing a set', `
    <p>The <b>+</b> button (bottom right) adds a set: enter the brand, the product, the set name and the numbers printed on the caps. Write them like this:</p>
    <ul><li><b>1-120</b>: from 1 to 120</li><li><b>001-010, 013-188</b>: with gaps</li><li><b>5, 8, 12</b>: a specific list</li></ul>
    <p>Inside a set, ⋯ › <b>Edit this set</b> changes the numbers. On a dot’s card, <b>Remove from set</b> hides a number that doesn’t exist.</p>`]);
  a.push(['save', 'Backing up your data', local ? `
    <p>Your data is saved <b>on this phone</b>, in the browser. If you change phones or clear the browser data, it disappears.</p>
    <p>Make a backup from time to time: ⋯ › <b>Backup and restore</b>, then save the file (or send it to yourself by message or e-mail).</p>
    <p>To restore, for example on a new phone: open the app, then ⋯ › Backup and restore › <b>Choose a file</b>.</p>
    <p>To <b>bring two devices together</b> (yours and someone else’s, for example), open the other person’s backup: the app offers to <b>add what is missing</b> without touching your data, or to let the backup win. “Undo” is still possible afterwards.</p>` : `
    <p>Your data is saved in your Claude space: it follows your account, on all your devices.</p>
    <p>You can also export a copy: ⋯ › <b>Backup and restore</b>.</p>
    <p>To <b>combine</b> another person’s backup with your data, open it in the same place: the app offers to <b>add what is missing</b> without touching your data, or to let the backup win.</p>`]);
  if (STANDALONE) a.push(['share', 'Install it like an app', `
    <p>To have it on your home screen, like a real app:</p>
    <ul><li><b>iPhone (Safari)</b>: tap the Share button, then <b>Add to Home Screen</b>.</li>
    <li><b>Android (Chrome)</b>: tap the ⋮ menu, then <b>Install app</b> (or <b>Add to Home screen</b>).</li></ul>
    <p class="tip">Do it <b>before</b> entering your data, then always open the app from its icon: on iPhone, the icon and Safari may not share their data. If you have already entered things in Safari, make a backup, then restore it in the installed app.</p>`]);
  return a;
}
KINDS.help = {
  draw(L) {
    L.sheet.classList.add('tall');
    L.sheet.innerHTML = head(T('Notice d’utilisation'), T('Mes feutres — mode d’emploi'), langBtn()) + '<div class="sh-scroll">' +
      `<button class="hptour" data-act="tour">${ic('compass')}<span><b>${T('Visite guidée')}</b><small>${T('Découvre l’appli pas à pas, en une minute.')}</small></span>${ic('next')}</button>` +
      helpSections().map(([i, t, b, open]) => `<details class="hp"${open ? ' open' : ''}><summary>${ic(i)}<span>${esc(t)}</span></summary><div class="hp-body">${b}</div></details>`).join('') +
      `<button class="ver" data-act="about">${T('Mes feutres · version {0}', APP_VER)} · ${T('À propos et licence')}</button></div>`;
  },
  update() { }
};

/* ---- about, licence and source ---- */
const REPO_URL = 'https://github.com/LeCyberBreton/mes-feutres';
const LICENSE_URL = 'https://www.gnu.org/licenses/agpl-3.0.html';
KINDS.about = {
  draw(L) {
    const local = STANDALONE || mode === 'local';
    const link = (href, ic_, b, s) => `<a class="abtn" href="${href}" target="_blank" rel="noopener noreferrer">${ic(ic_)}<span><b>${b}</b><small>${s}</small></span>${ic('next')}</a>`;
    L.sheet.innerHTML = head(T('À propos'), T('Mes feutres · version {0}', APP_VER)) + '<div class="sh-scroll"><div class="about">' +
      `<p>${T('Mes feutres est un logiciel libre et gratuit : tu peux l’utiliser, l’étudier, le modifier et le partager, selon les termes de la licence GNU AGPL v3. Il est fourni sans aucune garantie.')}</p>` +
      link(REPO_URL, 'link', T('Code source'), 'github.com/LeCyberBreton/mes-feutres') +
      link(LICENSE_URL, 'book', T('Texte de la licence'), 'GNU Affero General Public License v3') +
      `<p>${local ? T('Pas de compte, pas de suivi, aucun service tiers : tes données restent sur cet appareil.') : T('Tes données sont enregistrées dans ton espace Claude.')}</p>` +
      `<p class="fine">${T('Les marques citées (GuangNa, Flysea, Languo, Chen Rui…) appartiennent à leurs propriétaires. Ce projet est indépendant : il n’a aucun lien avec elles.')}</p>` +
      `<button class="btn ghost" data-act="tour">${ic('compass')} ${T('Visite guidée')}</button>` +
      '</div></div>';
  },
  update() { }
};

/* ---- menu ---- */
KINDS.menu = {
  draw(L) {
    L.sheet.innerHTML = '<div class="grab"></div>' + (L.props.title ? `<div class="mh">${esc(L.props.title)}</div>` : '') + '<div class="sh-scroll">' + L.props.items.map((it, i) => `<button class="mi${it.dg ? ' dg' : ''}${it.k ? ' k-' + it.k : ''}" data-act="mi" data-i="${i}">${it.c ? `<i class="mdot" style="--c:#${it.c}"></i>` : ic(it.i)}<span>${esc(it.t)}${it.s ? `<small>${esc(it.s)}</small>` : ''}</span></button>`).join('') + '<div style="height:10px"></div></div>';
  },
  update() { }
};
function openMenu(items, title) { openLayer('menu', { items, title: title || '' }); }
/* switch the interface language (FR / EN); the choice is remembered on this device */
function setLang(l) {
  if ((l !== 'fr' && l !== 'en') || l === LANG) return;
  LANG = l; lsSet(LANG_KEY, l); applyLang();
  for (const L of layers.slice()) { if (L.kind === 'help') KINDS.help.draw(L); else closeLayer(L); }
  const q = ui.hq;
  $('#app').innerHTML = SKELETON();
  const hq = $('[data-in="hq"]'); if (hq) hq.value = q;
  renderAll(); renderStatus();
}
function openLangMenu() {
  openMenu([{ t: 'Français', i: LANG === 'fr' ? 'check' : 'blank', fn: () => setLang('fr') }, { t: 'English', i: LANG === 'en' ? 'check' : 'blank', fn: () => setLang('en') }], 'Langue · Language');
}

/* ---- theme: Néon (black, the default), Clair, or automatic (like the phone); a choice for this device only ---- */
const THEME_KEY = 'feutres-theme';
const getTheme = () => { const t = lsGet(THEME_KEY); return t === 'light' || t === 'auto' ? t : 'neon'; };      /* an older "dark" choice becomes néon */
const sysDark = () => !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
const THEME_BG = { neon: '#000000', light: '#FBF6F1' };
function applyTheme() {
  const t = getTheme(), k = t === 'auto' ? (sysDark() ? 'neon' : 'light') : t;
  document.documentElement.setAttribute('data-theme', k);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.removeAttribute('media'); m.setAttribute('content', THEME_BG[k]); });
}
function setTheme(t) { lsSet(THEME_KEY, t); applyTheme(); }
function openThemeMenu() {
  const t = getTheme(), mark = k => (t === k ? 'check' : 'blank');
  openMenu([
    { t: T('Néon : noir et couleurs fluo'), i: mark('neon'), fn: () => setTheme('neon') },
    { t: T('Clair'), i: mark('light'), fn: () => setTheme('light') },
    { t: T('Automatique (comme le téléphone)'), i: mark('auto'), fn: () => setTheme('auto') }
  ], T('Thème'));
}

/* ---- forms ---- */
function fieldHTML(f) {
  const id = 'f_' + f.id;
  const common = `data-f="${f.id}" id="${id}" autocomplete="off"${f.list ? ` list="${id}_l"` : ''}${f.ph ? ` placeholder="${esc(f.ph)}"` : ''}${f.live ? ' data-in="nums"' : ''}${f.im ? ` inputmode="${f.im}"` : ''}${f.im === 'url' ? ' autocapitalize="none" autocorrect="off" spellcheck="false"' : ''}${f.max ? ` maxlength="${f.max}"` : ''}`;
  const inp = f.area ? `<textarea ${common} rows="3" spellcheck="false">${esc(f.value || '')}</textarea>` : `<input type="text" ${common} value="${esc(f.value || '')}">`;
  const dl = f.list ? `<datalist id="${id}_l">${f.list.map(v => `<option value="${esc(v)}">`).join('')}</datalist>` : '';
  const chips = f.chips ? `<div class="fchips">${f.chips.map(v => `<button type="button" class="chip" data-act="fchip" data-t="${f.id}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>` : '';
  return `<label class="field"><span>${esc(f.label)}</span>${inp}${dl}${f.hint ? `<small>${f.hint}</small>` : ''}${f.live ? '<div class="prev" data-r="numprev"></div>' : ''}</label>${chips}`;
}
KINDS.form = {
  draw(L) {
    const c = L.props;
    L.sheet.innerHTML = `<div class="grab"></div><div class="sh-head"><div class="sh-title f"><div class="tt"><h2>${esc(c.title)}</h2>${c.sub ? `<p>${esc(c.sub)}</p>` : ''}</div>${closeBtn}</div></div>
      <div class="sh-scroll"><div class="formbody">${c.fields.map(fieldHTML).join('')}<div class="prev bad" data-r="ferr" style="margin:-4px 0 10px"></div>
      <button class="btn" data-act="fsubmit">${esc(c.submit || T('Enregistrer'))}</button>${c.extra || ''}</div></div>`;
    $$('[data-in="nums"]', L.el).forEach(el => IN.nums(el));
  },
  update() { }
};
function openForm(cfg) { return openLayer('form', cfg); }
function allBrands() { return Array.from(new Set(M.prods.map(p => p.brand).filter(Boolean))); }
function numsHint() { return T('Exemples : <b>1-120</b> · <b>600-959</b> · <b>001-010, 013-166</b> · <b>5, 8, 12</b> · <b>BG101, BG102</b>'); }
function openNewSet(P, after) {
  const fields = [];
  if (!P) {
    fields.push({ id: 'brand', label: T('Marque'), ph: T('Ex. GuangNa'), list: allBrands() });
    fields.push({ id: 'pname', label: T('Produit'), ph: T('Ex. Marqueurs acryliques'), list: Array.from(new Set(M.prods.map(p => p.name))) });
  }
  fields.push({ id: 'name', label: T('Nom du coffret'), ph: T('Ex. 120 couleurs') });
  fields.push({ id: 'nums', label: T('Numéros sur les capuchons'), area: true, live: true, ph: '1-120', hint: numsHint() });
  openForm({
    title: P ? T('Ajouter un coffret') : T('Nouveau coffret'), sub: P ? P.brand + ' · ' + P.name : T('Une marque, un produit et son coffret.'), fields, submit: T('Ajouter'),
    onSubmit(v) {
      if (!P && (!v.brand || !v.pname)) return T('Indique la marque et le produit.');
      if (!v.name) return T('Donne un nom au coffret.');
      const ps = parseSpec(v.nums);
      if (ps.errors.length) return T('Numéros non reconnus : ') + ps.errors.join(', ');
      if (!ps.list.length) return T('Indique au moins un numéro (ex. 1-120).');
      const patch = {}; let pid;
      if (P) pid = P.id;
      else {
        const hit = M.prods.find(p => fold(p.brand) === fold(v.brand) && fold(p.name) === fold(v.pname));
        if (hit) pid = hit.id; else { pid = rid(); patch.p = { [pid]: { b: v.brand, n: v.pname } }; }
      }
      const sid = rid();
      patch.e = { [sid]: { p: pid, n: v.name, u: v.nums } };
      change(patch);
      toast(T('Coffret ajouté'));
      if (after) after(pid, sid);
    }
  });
}
function openEditSet(set) {
  openForm({
    title: T('Modifier le coffret'), sub: set.product.brand + ' · ' + set.product.name, sid: set.id,
    fields: [
      { id: 'name', label: T('Nom du coffret'), value: set.name },
      { id: 'nums', label: T('Numéros sur les capuchons'), value: set.nums, area: true, live: true, hint: numsHint() }
    ],
    extra: (set.hidden ? `<button class="btn ghost" style="margin-top:10px" data-act="unhide">${T('Réafficher {0}', plural(set.hidden, T('numéro masqué'), T('numéros masqués')))}</button>` : '') +
      (set.custom ? `<button class="btn danger" style="margin-top:10px" data-act="delset">${T('Supprimer ce coffret')}</button>` : ''),
    onSubmit(v) {
      if (!v.name) return T('Donne un nom au coffret.');
      const ps = parseSpec(v.nums);
      if (ps.errors.length) return T('Numéros non reconnus : ') + ps.errors.join(', ');
      const o = { u: v.nums };
      if (v.name !== set.name) o.n = v.name;                     /* an untouched (translated) catalogue name stays automatic */
      change({ e: { [set.id]: o } });
      toast(T('Coffret enregistré'));
    }
  });
}
function openRename(P) {
  openForm({
    title: T('Renommer le produit'), fields: [
      { id: 'brand', label: T('Marque'), value: P.brand, list: allBrands() },
      { id: 'pname', label: T('Produit'), value: P.name }],
    onSubmit(v) {
      if (!v.pname) return T('Le nom du produit est vide.');
      change({ p: { [P.id]: { b: v.brand, n: v.pname } } });
      toast(T('Produit renommé'));
    }
  });
}

/* ===================== export: a table (CSV) and a printable color chart (PDF) ===================== */
/* the sets to export: all of them, or only the one the export was opened from */
function exportSets(L) {
  const out = [];
  for (const P of M.prods) for (const s of P.sets) if (s.list.length && (!L.props.sid || L.props.all || s.id === L.props.sid)) out.push(s);
  return out;
}
const stamp = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };   /* the date where the person is (not UTC), as in the file name of the PDF's own date line */
/* one line per marker, opens in Excel, Numbers, Google Sheets; the separator follows the language (; in French, "," in English) */
function csvText(sets) {
  const sep = LANG === 'en' ? ',' : ';', yes = T('oui'), no = T('non');
  const cell = (v, txt) => {
    let s = String(v == null ? '' : v);
    if (txt && /^[=+\-@\t\r]/.test(s)) s = "'" + s;                    /* a spreadsheet would take it for a formula */
    return /[",;\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const rows = [[T('Marque'), T('Produit'), T('Coffret'), T('Numéro'), T('Couleur (code)'), T('Nom de la couleur'), T('En réserve'), T('Épuisé'), T('À acheter'), T('Favori'), T('Note')].map(h => cell(h))];
  for (const set of sets) for (const n of set.list) {
    const m = mInfo(set, n);
    rows.push([cell(set.product.brand, 1), cell(set.product.name, 1), cell(setFull(set), 1), cell(n, 1), cell(m.color ? '#' + m.color : ''), cell(m.color ? colorName(m.color) : '', 1), cell(m.r),
      cell(m.o ? yes : no), cell(m.b ? yes : no), cell(m.fav ? yes : no), cell(m.note, 1)]);
  }
  return '﻿' + rows.map(r => r.join(sep)).join('\r\n') + '\r\n';
}
/* a small PDF writer: Helvetica from the PDF standard fonts (nothing to embed), texts in the Western Latin set */
const PDF_W = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];
const PDF_CP = { '€': 128, '‚': 130, 'ƒ': 131, '„': 132, '…': 133, '†': 134, '‡': 135, 'ˆ': 136, '‰': 137, 'Š': 138, '‹': 139, 'Œ': 140, 'Ž': 142, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '˜': 152, '™': 153, 'š': 154, '›': 155, 'œ': 156, 'ž': 158, 'Ÿ': 159 };
function pdfCode(ch) {
  const c = ch.charCodeAt(0);
  if ((c >= 32 && c < 127) || (c >= 160 && c < 256)) return c;
  return PDF_CP[ch] || (c === 9 || c === 10 || c === 13 ? 32 : 63);     /* anything else becomes "?" */
}
const pdfChars = s => Array.from(String(s == null ? '' : s).normalize('NFC'));
const pdfStr = s => pdfChars(s).map(ch => { const c = pdfCode(ch); return c === 40 || c === 41 || c === 92 ? '\\' + String.fromCharCode(c) : c < 127 ? String.fromCharCode(c) : '\\' + c.toString(8).padStart(3, '0'); }).join('');
const pdfWidth = (s, size) => pdfChars(s).reduce((w, ch) => { const c = pdfCode(ch); return w + (c >= 32 && c < 127 ? PDF_W[c - 32] : 556); }, 0) * size / 1000;
function pdfFit(s, size, maxW) {
  let a = pdfChars(s);
  if (pdfWidth(a.join(''), size) <= maxW) return a.join('');
  while (a.length > 1 && pdfWidth(a.join('') + '...', size) > maxW) a.pop();
  return a.join('') + '...';
}
/* the pages (arrays of drawing commands) -> the bytes of a PDF file */
function pdfBuild(pages, title) {
  const objs = [], add = s => objs.push(s);
  add('<< /Type /Catalog /Pages 2 0 R >>'); add('');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids = [];
  for (const p of pages) {
    const body = p.join('\n'), pn = objs.length + 1;
    kids.push(pn + ' 0 R');
    add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + (pn + 1) + ' 0 R >>');
    add('<< /Length ' + body.length + ' >>\nstream\n' + body + '\nendstream');
  }
  objs[1] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + pages.length + ' >>';
  add('<< /Title (' + pdfStr(title) + ') /Producer (Mes feutres) /CreationDate (D:' + new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14) + 'Z) >>');
  let out = '%PDF-1.4\n'; const off = [];
  objs.forEach((o, i) => { off.push(out.length); out += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
  const xr = out.length;
  out += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + off.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R /Info ' + objs.length + ' 0 R >>\nstartxref\n' + xr + '\n%%EOF\n';
  const u8 = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) u8[i] = out.charCodeAt(i) & 255;
  return u8;
}
/* the colour chart: every set as numbered dots in the marker's colour (épuisés crossed out when o.mark) */
function pdfChart(sets, o) {
  const W = 595, H = 842, mx = 40, bot = 48, d = 25, gap = 8, pitch = d + gap, cols = Math.floor((W - 2 * mx + gap) / pitch), rowH = d + gap, headH = 32;
  const ink = '0.16 0.14 0.13', grey = '0.52 0.48 0.45', title = T('Mon nuancier');
  const n2 = v => String(Math.round(v * 100) / 100), pt = (a, b) => n2(a) + ' ' + n2(b);
  const rg = hex => hex2rgb(hex).map(v => n2(v / 255)).join(' ');
  const circle = (cx, cy, r) => { const k = r * 0.5523; return `${pt(cx + r, cy)} m ${pt(cx + r, cy + k)} ${pt(cx + k, cy + r)} ${pt(cx, cy + r)} c ${pt(cx - k, cy + r)} ${pt(cx - r, cy + k)} ${pt(cx - r, cy)} c ${pt(cx - r, cy - k)} ${pt(cx - k, cy - r)} ${pt(cx, cy - r)} c ${pt(cx + k, cy - r)} ${pt(cx + r, cy - k)} ${pt(cx + r, cy)} c h`; };
  const cross = (cx, cy, r) => `q 0.75 0.34 0.29 RG 1.3 w ${pt(cx - r * 0.6, cy - r * 0.6)} m ${pt(cx + r * 0.6, cy + r * 0.6)} l S ${pt(cx - r * 0.6, cy + r * 0.6)} m ${pt(cx + r * 0.6, cy - r * 0.6)} l S Q`;
  const text = (s, x, y, size, font, col) => `BT /${font} ${size} Tf ${col} rg ${pt(x, y)} Td (${pdfStr(s)}) Tj ET`;
  const pages = []; let cur = null, y = 0;
  const newPage = () => { cur = []; pages.push(cur); y = H - 50; if (pages.length > 1) cur.push(text(title, mx, H - 30, 9, 'F1', grey)); };
  const dot = (m, cx, cy) => {
    const r = d / 2, c = m.color, out = o.mark && m.o;
    if (!c) cur.push(`q [2 2] 0 d 0.62 0.58 0.55 RG 0.8 w ${circle(cx, cy, r)} S Q`);
    else cur.push(`q ${out ? hex2rgb(c).map(v => n2((v + (255 - v) * 0.62) / 255)).join(' ') : rg(c)} rg 0.3 0.28 0.27 RG 0.5 w ${circle(cx, cy, r)} B Q`);
    if (out) cur.push(cross(cx, cy, r));
    const label = String(m.num); let size = 8; const w = pdfWidth(label, size); if (w > d * 0.84) size = Math.max(4.2, size * d * 0.84 / w);
    cur.push(text(label, cx - pdfWidth(label, size) / 2, cy - size * 0.36, size, 'F1', !c ? '0.45 0.42 0.4' : out ? '0.3 0.27 0.26' : rg(textOn(c).slice(1))));
  };
  newPage();
  const date = new Date().toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  cur.push(text(title, mx, y - 8, 20, 'F2', ink));
  cur.push(text(date, W - mx - pdfWidth(date, 9), y - 6, 9, 'F1', grey));
  y -= 30;
  if (o.mark) { const cx = mx + 6, cy = y - 3; cur.push(`q 0.97 0.84 0.8 rg 0.3 0.28 0.27 RG 0.5 w ${circle(cx, cy, 6)} B Q`, cross(cx, cy, 6), text(T('= feutre épuisé'), mx + 18, cy - 3, 8.5, 'F1', grey)); y -= 22; }
  for (const set of sets) {
    const ms = set.list.map(n => mInfo(set, n)), P = set.product;
    const heading = cont => {
      cur.push(text(pdfFit(P.brand + ' · ' + P.name, 11, W - 2 * mx), mx, y - 10, 11, 'F2', ink));
      cur.push(text(pdfFit(setFull(set) + ' · ' + plural(ms.length, T('feutre'), T('feutres')) + (cont ? ' · ' + T('suite') : ''), 8.5, W - 2 * mx), mx, y - 22, 8.5, 'F1', grey));
      y -= headH;
    };
    if (y - headH - d < bot) newPage();
    heading(false);
    for (let i = 0; i < ms.length; i += cols) {
      if (y - d < bot) { newPage(); heading(true); }
      ms.slice(i, i + cols).forEach((m, j) => dot(m, mx + d / 2 + j * pitch, y - d / 2));
      y -= rowH;
    }
    y -= 10;
  }
  pages.forEach((p, i) => { const s = (i + 1) + ' / ' + pages.length; p.push(text(s, W / 2 - pdfWidth(s, 8) / 2, 26, 8, 'F1', grey)); });
  return pdfBuild(pages, title);
}
/* hand a file to the person: the Claude download (artifact), the share sheet (phone) or a plain download */
async function deliver(name, mime, data) {
  if (DL) {
    try { await DL.save({ filename: name, data }); toast(T('Fichier enregistré')); }
    catch (e) { if (!(e && e.code === 'declined')) toast(T('Téléchargement impossible ici')); }
    return;
  }
  //#STANDALONE
  try {
    const f = new File([data], name, { type: mime });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: name }); toast(T('Fichier envoyé ✓')); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type: mime })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast(T('Fichier enregistré')); return;
  } catch (e) { /* fall through */ }
  //#END
  toast(T('Téléchargement indisponible ici'));
}
KINDS.export = {
  draw(L) {
    L.sheet.classList.add('mid');
    if (L.props.mark == null) L.props.mark = true;
    L.props.all = !L.props.sid;
    L.sheet.innerHTML = head(T('Exporter le nuancier'), '') + '<div class="sh-scroll" data-r="body"></div>';
    this.update(L);
  },
  update(L) {
    const sets = exportSets(L), n = sets.reduce((a, s) => a + s.list.length, 0), one = L.props.sid && M.smap[L.props.sid];
    setR(L.el, 'sub', sets.length ? plural(n, T('feutre'), T('feutres')) + ' · ' + plural(sets.length, T('coffret'), T('coffrets')) : '');
    setR(L.el, 'body', (one ? `<div class="chips" style="padding-top:4px"><button class="chip${L.props.all ? '' : ' on'}" data-act="xscope" data-v="one">${T('Ce coffret')}</button><button class="chip${L.props.all ? ' on' : ''}" data-act="xscope" data-v="all">${T('Tous les coffrets')}</button></div>` : '') +
      `<div class="cardbox"><div class="rowx"><span class="ico buy">${ic('noway')}</span><span class="lbl">${T('Barrer les feutres épuisés')}<small>${T('Sur le PDF')}</small></span>
        <button class="sw" role="switch" aria-checked="${L.props.mark ? 'true' : 'false'}" aria-label="${T('Barrer les feutres épuisés')}" data-act="xmark"></button></div></div>
      <div class="pad"><button class="btn" data-act="xpdf"${sets.length ? '' : ' disabled'}>${T('Créer le PDF à imprimer')}</button></div>
      <div class="pad"><button class="btn ghost" data-act="xcsv"${sets.length ? '' : ' disabled'}>${T('Créer le fichier CSV (tableur)')}</button></div>
      <p class="hint2">${T('Le PDF montre chaque coffret en pastilles de couleur numérotées. Le CSV liste chaque feutre avec sa couleur, sa réserve, son état, son favori et sa note.')}</p>`);
  },
  close() { }
};

/* ---- backup ---- */
KINDS.backup = {
  draw(L) {
    L.sheet.classList.add('tall');
    const t = totals();
    L.sheet.innerHTML = head(T('Sauvegarde'), '') + `<div class="sh-scroll">
      <div class="cardbox" style="margin-top:6px"><div class="rowx"><span class="lbl" style="font-size:15px"><span data-r="stat"></span><small>${T('{0} sur {1} feutres', plural(t.known, T('couleur connue'), T('couleurs connues')), t.all)}${mode === 'local' ? ' · ' + lastBackupText() : ''}</small></span></div></div>
      <h4 class="sec">${T('Exporter')}</h4>
      <div class="pad">${(DL || STANDALONE) ? `<button class="btn" data-act="bkdl">${STANDALONE ? T('Enregistrer ou partager la sauvegarde') : T('Télécharger la sauvegarde (.json)')}</button></div><div class="pad">` : ''}<button class="btn ghost" data-act="bkcopy">${T('Copier la sauvegarde')}</button></div>
      <details data-r="bkd"><summary>${T('Afficher le texte de la sauvegarde')}</summary><textarea class="paste" readonly data-r="bktext"></textarea></details>
      <h4 class="sec">${T('Restaurer')}</h4>
      <div class="pad"><label class="btn ghost" style="cursor:pointer">${T('Choisir un fichier .json')}<input type="file" accept=".json,application/json,text/plain" data-in="bkfile" hidden></label></div>
      <div class="pad"><textarea class="paste" style="margin:0" data-f="bkpaste" placeholder="${T('…ou colle ici le texte d’une sauvegarde')}" spellcheck="false"></textarea></div>
      <div class="pad"><button class="btn ghost" data-act="bkcheck">${T('Vérifier')}</button></div>
      <div class="pad" data-r="bkprev"></div><div style="height:26px"></div></div>`;
    const ta = $('[data-r="bktext"]', L.el); if (ta) ta.value = backupText();
    renderStatus();
  },
  update() { }
};
function lastBackupText() {
  const l = lastBackup();
  return l ? T('dernière sauvegarde le {0}', new Date(l).toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long' })) : T('jamais sauvegardé');
}
function backupSummary(st) {
  const n = o => Object.keys(isObj(o) ? o : {}).length;
  let res = 0, out = 0;
  for (const k in (st.s || {})) { const v = st.s[k]; if (Array.isArray(v)) { if (v[0] > 0) res++; if (v[1]) out++; } }
  const nj = Object.keys(isObj(st.j) ? st.j : {}).filter(k => isObj(st.j[k]) && !st.j[k].z).length;
  const mm = isObj(st.m) ? st.m : {}, nf = Object.keys(mm).filter(k => isObj(mm[k]) && mm[k].f).length, nn = Object.keys(mm).filter(k => isObj(mm[k]) && mkNote(mm[k].n)).length;
  return [T('{0} en réserve', res), plural(out, T('épuisé'), T('épuisés')), plural(n(st.c), T('couleur perso'), T('couleurs perso')), plural(n(st.e), T('coffret modifié'), T('coffrets modifiés'))].concat(nj ? [plural(nj, T('projet'), T('projets'))] : []).concat(nf ? [plural(nf, T('favori'), T('favoris'))] : []).concat(nn ? [plural(nn, T('note'), T('notes'))] : []).join(' · ');
}
function parseBackup(txt) {
  let o; try { o = JSON.parse(txt, (k, v) => (unsafeKey(k) ? undefined : v)); } catch (e) { return null; }
  if (isObj(o) && isObj(o.state)) o = o.state;
  if (!isObj(o) || !(isObj(o.s) || isObj(o.c) || isObj(o.e) || isObj(o.p) || isObj(o.j) || isObj(o.k) || isObj(o.m))) return null;
  return o;
}

/* ---- merging a backup (see merge.js) ---- */
function mgUnit(c, n) {
  return c === 's' ? plural(n, T('feutre'), T('feutres')) : c === 'c' ? plural(n, T('couleur'), T('couleurs')) : c === 'e' ? plural(n, T('coffret'), T('coffrets')) :
    c === 'j' ? plural(n, T('projet'), T('projets')) : c === 'm' ? plural(n, T('favori ou note'), T('favoris ou notes')) : plural(n, T('réglage de courses'), T('réglages de courses'));
}
const mgList = (plan, kind) => ['s', 'c', 'e', 'j', 'k', 'm'].filter(c => plan.cat[c] && plan.cat[c][kind]).map(c => mgUnit(c, plan.cat[c][kind])).join(' · ');
function stockWord(a) {
  const w = [];
  if (a[0] > 0) w.push(T('{0} en réserve', a[0]));
  if (a[1]) w.push(T('épuisé'));
  if (a[2]) w.push(T('à racheter'));
  return w.join(', ') || T('rien');
}
function mgRowsHTML(plan) {
  const lim = 40, more = plan.rows.length - lim, nb = more > 0 ? T('et {0} autres…', more) : '';
  return plan.rows.slice(0, lim).map(r => {
    const i = r.key.indexOf(':'), set = M.smap[r.key.slice(0, i)], name = set ? set.product.brand + ' ' + r.key.slice(i + 1) : r.key;
    return `<div class="mrow"><b>${esc(name)}</b><small>${esc(T('ici : {0}', stockWord(r.a)))} · ${esc(T('sauvegarde : {0}', stockWord(r.b)))}</small></div>`;
  }).join('') + (nb ? `<div class="mrow"><small>${nb}</small></div>` : '');
}
function bkPreviewHTML(plan, st) {
  let h = `<div class="prev">${T('Sauvegarde reconnue : {0}.', esc(backupSummary(st)))}</div>`;
  if (!plan.add && !plan.diff) h += `<div class="prev" style="margin-top:10px">${T('Rien de nouveau : tout est déjà dans tes données.')}</div>`;
  else {
    h += '<div class="mg">';
    if (plan.add) h += `<p><b>${T('Nouveautés')}</b> · ${esc(mgList(plan, 'add'))}</p>`;
    if (plan.diff) h += `<p><b>${T('Valeurs différentes')}</b> · ${esc(mgList(plan, 'diff'))}</p>`;
    h += '</div>';
    if (plan.add) h += `<button class="btn" style="margin-top:12px" data-act="bkmerge">${T('Ajouter ce qui manque')}</button><p class="hint2">${T('Tes données ne changent pas : seules les nouveautés sont ajoutées.')}</p>`;
    if (plan.diff) h += `<button class="btn ghost" style="margin-top:12px" data-act="bkmergeb">${T('Fusionner : la sauvegarde l’emporte')}</button><p class="hint2">${T('Ajoute les nouveautés et remplace les valeurs différentes par celles de la sauvegarde.')}</p>`;
    if (plan.rows.length) h += `<details><summary>${T('Voir les différences')}</summary>${mgRowsHTML(plan)}</details>`;
  }
  return h + `<button class="btn danger" style="margin-top:16px" data-act="bkapply" data-l0="${T('Remplacer mes données')}">${T('Remplacer mes données')}</button><p class="hint2">${T('Tout est remplacé : ce qui n’est pas dans la sauvegarde disparaît.')}</p>`;
}
function bkMerge(L, which, msg) {
  if (!L.props.bk) return;
  if (mode === 'load' || (mode === 'db' && !ready)) { toast(T('Patiente, chargement en cours…')); return; }
  const patch = mergePlan(S, L.props.bk)[which];
  if (!Object.keys(patch).length) { toast(T('Rien à fusionner')); return; }
  changeU(patch, msg); closeLayer(L);
}

/* ===================== actions ===================== */
function armed(L, key, btn, label, fn) {
  if (L.props[key]) { fn(); return; }
  L.props[key] = true; btn.textContent = label; btn.classList.add('armed');
  setTimeout(() => { L.props[key] = false; if (btn.isConnected) { btn.classList.remove('armed'); btn.textContent = btn.dataset.l0 || btn.textContent; } }, 4000);
}
async function copyText(txt, okMsg) {
  try { await navigator.clipboard.writeText(txt); toast(okMsg || T('Copié')); return true; } catch (e) { return false; }
}
const ACT = {
  prod(t) { openProduct(t.dataset.pid, t.dataset.sid, t.dataset.q ? ui.hq.trim() : ''); },
  close(t, L) { if (L) closeLayer(L); },
  mk(t) { openLayer('marker', { sid: t.dataset.set, num: t.dataset.num }); },
  help() { openLayer('help'); },
  tour() { tourStart(false); },
  about() { openLayer('about'); },
  tourno() { change({ f: { t: 1, w: 1 } }); },
  bkopen() { openLayer('backup'); },
  tile(t) { const k = t.dataset.k; if (k === 'cart') openLayer('cart'); else openLayer('list', { mode: k }); },
  hmenu() {
    const t = totals(), it = [];
    it.push({ t: T('Notice d’utilisation'), i: 'book', fn: () => openLayer('help') });
    it.push({ t: T('Visite guidée'), s: T('Une minute pour découvrir l’appli'), k: 'buy', i: 'compass', fn: () => tourStart(false) });
    it.push({ t: T('Photo d’un nuancier : trouver les feutres'), k: 'find', i: 'camera', fn: () => pjPick() });
    it.push({ t: T('Trouver par couleur'), k: 'find', i: 'palette', fn: () => openLayer('find', {}) });
    if (t.fav) it.push({ t: T('Mes favoris'), s: plural(t.fav, T('feutre'), T('feutres')), k: 'fav', i: 'star', fn: () => openLayer('list', { mode: 'fav' }) });
    if (t.note) it.push({ t: T('Feutres avec une note'), s: plural(t.note, T('note'), T('notes')), i: 'edit', fn: () => openLayer('list', { mode: 'note' }) });
    it.push({ t: T('Ajouter un coffret ou un produit'), i: 'plus', fn: () => openNewSet(null, (pid, sid) => openProduct(pid, sid)) });
    it.push({ t: T('Exporter le nuancier (PDF, CSV)'), i: 'down', fn: () => openLayer('export', {}) });
    it.push({ t: T('Sauvegarde et restauration'), i: 'save', fn: () => openLayer('backup') });
    it.push({ t: T('Thème : néon ou clair'), i: 'moon', fn: () => openThemeMenu() });
    it.push({ t: 'Langue · Language', i: 'globe', fn: () => openLangMenu() });
    it.push({ t: T('À propos et licence'), i: 'info', fn: () => openLayer('about') });
    openMenu(it);
  },
  find() { openLayer('find', {}); },
  fstock(t, L) { L.props.stock = !L.props.stock; findResults(L); },
  fmore(t, L) { L.props.n = Math.min(40, (L.props.n || 10) + 10); findResults(L); },
  mfind(t) { openLayer('find', { hex: t.dataset.hex, skip: t.dataset.key, stock: t.dataset.stock === '1' }); },
  lang() { openLangMenu(); },
  mi(t, L) { const it = L.props.items[+t.dataset.i]; closeLayer(L); if (it) it.fn(); },
  newset() { openNewSet(null, (pid, sid) => openProduct(pid, sid)); },
  /* product sheet */
  setsel(t, L) { L.props.sid = t.dataset.sid; L.props.f = 'all'; L.props.fam = ''; KINDS.product.update(L); const b = $('[data-r="body"]', L.el); if (b) b.scrollTop = 0; },
  filt(t, L) { L.props.f = t.dataset.f; KINDS.product.update(L); const b = $('[data-r="body"]', L.el); if (b) b.scrollTop = 0; },
  sort(t, L) { L.props.sort = L.props.sort === 'hue' ? 'num' : 'hue'; KINDS.product.update(L); },
  fam(t, L) {
    const set = curSet(L); if (!set) return;
    const fc = famCounts(set), items = [];
    const pick = id => () => { L.props.fam = id; KINDS.product.update(L); const b = $('[data-r="body"]', L.el); if (b) b.scrollTop = 0; };
    if (L.props.fam) items.push({ t: T('Toutes les couleurs'), i: 'x', fn: pick('') });
    for (const id of Object.keys(FAM)) if (fc[id]) items.push({ t: famLabel(id), s: plural(fc[id], T('feutre'), T('feutres')), c: FAM[id], fn: pick(id) });
    openMenu(items, T('Filtrer par couleur'));
  },
  pmenu(t, L) {
    const P = M.pmap[L.props.pid], set = curSet(L); if (!P) return;
    const items = [];
    if (set) items.push({ t: T('Modifier ce coffret'), i: 'edit', fn: () => openEditSet(set) });
    items.push({ t: T('Ajouter un coffret à ce produit'), i: 'plus', fn: () => openNewSet(P, (pid, sid) => { L.props.sid = sid; KINDS.product.update(L); }) });
    if (set && set.list.length) items.push({ t: T('Définir les couleurs'), i: 'palette', fn: () => openLayer('qc', { sid: set.id, idx: Math.max(0, nextUncolored(set, -1)) }) });
    items.push({ t: T('Renommer le produit'), i: 'edit', fn: () => openRename(P) });
    if (set && set.list.length) items.push({ t: T('Exporter ce coffret (PDF, CSV)'), i: 'down', fn: () => openLayer('export', { sid: set.id }) });
    openMenu(items);
  },
  qc(t, L) { const set = curSet(L); if (set) openLayer('qc', { sid: set.id, idx: Math.max(0, nextUncolored(set, -1)) }); },
  addset(t, L) { const P = M.pmap[L.props.pid]; if (P) openNewSet(P, (pid, sid) => { L.props.sid = sid; KINDS.product.update(L); }); },
  editset(t, L) { const set = curSet(L); if (set) openEditSet(set); },
  /* marker sheet */
  adj(t, L) {
    const m = markerOf(L); if (!m) return;
    const d = +t.dataset.d, r = Math.max(0, Math.min(99, m.r + d));
    setStock(m.key, r, d > 0 ? 0 : m.o, m.b);
  },
  buy(t, L) { const m = markerOf(L); if (m) setStock(m.key, m.r, m.o, m.b ? 0 : 1); },
  fav(t, L) { const m = markerOf(L); if (m) setFav(m.key, !m.fav); },
  out(t, L) { const m = markerOf(L); if (m) setStock(m.key, 0, 1, m.b, T('Marqué comme épuisé')); },
  unout(t, L) { const m = markerOf(L); if (m) setStock(m.key, m.r, 0, m.b, T('Noté : tu l’as de nouveau')); },
  mgo(t, L) { noteFlush(); L.props.sid = t.dataset.set; L.props.num = t.dataset.num; KINDS.marker.draw(L); const s = $('.sh-scroll', L.sheet); if (s) s.scrollTop = 0; },
  mnav(t, L) {
    const m = markerOf(L); if (!m) return;
    noteFlush();
    const i = m.set.list.indexOf(m.num) + (+t.dataset.d), n = m.set.list[i];
    if (n != null) { L.props.num = n; KINDS.marker.draw(L); }
  },
  rmnum(t, L) {
    const m = markerOf(L); if (!m) return;
    const ex = Array.isArray((S.e[m.set.id] || {}).x) ? S.e[m.set.id].x.slice() : [];
    if (!ex.includes(m.num)) ex.push(m.num);
    closeLayer(L);
    changeU({ e: { [m.set.id]: { x: ex } } }, T('N° {0} retiré du coffret', m.num));
  },
  color(t, L) { openLayer('color', { sid: L.props.sid, num: L.props.num }); },
  /* colour editor */
  ctab(t, L) { edTab(L, t.dataset.t); },
  cpal(t, L) { edSet(L, t.dataset.hex); },
  crestore(t, L) { if (L.props.orig) edSet(L, L.props.orig); else { L.props.hex = ''; edPaint(L); } },
  phz(t, L) { const i = ZOOMS.indexOf(PH.zoom) + (+t.dataset.d); if (i < 0 || i >= ZOOMS.length) return; PH.zoom = ZOOMS[i]; phRender(L, true); },
  phtap(t, L, e) {
    const r = t.getBoundingClientRect();
    PH.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); PH.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    const ret = $('.ph-ret', L.el); if (ret) { ret.style.left = PH.x * 100 + '%'; ret.style.top = PH.y * 100 + '%'; }
    phLens(L.el); edSet(L, phSample());
  },
  csave(t, L) {
    const m = markerOf(L); if (!m) return;
    if (!isHex(L.props.hex)) { toast(T('Choisis d’abord une couleur')); return; }
    closeLayer(L); changeU({ c: { [m.key]: L.props.hex.toUpperCase() } }, T('Couleur enregistrée'));
  },
  creset(t, L) { const m = markerOf(L); if (!m) return; closeLayer(L); changeU({ c: { [m.key]: '' } }, T('Couleur réinitialisée')); },
  /* quick colour */
  qpick(t, L) { qcApply(L, t.dataset.hex); },
  qmove(t, L) { const set = M.smap[L.props.sid]; if (!set) return; const n = set.list.length; L.props.idx = (L.props.idx + (+t.dataset.d) + n) % n; KINDS.qc.update(L); },
  qskip(t, L) { const set = M.smap[L.props.sid]; if (!set) return; L.props.idx = (L.props.idx + 1) % set.list.length; KINDS.qc.update(L); },
  qok(t, L) { if (isHex(L.props.hex)) qcApply(L, L.props.hex); },
  /* cart */
  cqty(t) {
    const set = M.smap[t.dataset.set]; if (!set) return;
    const m = mInfo(set, t.dataset.num), q = Math.max(1, Math.min(99, kq(m.key) + (+t.dataset.d || 0)));
    change({ k: { q: { [m.key]: q > 1 ? q : 0 } } });
  },
  cbought(t) {
    const set = M.smap[t.dataset.set]; if (!set) return;
    changeU(boughtPatch([mInfo(set, t.dataset.num)]), T('Noté comme acheté'));
  },
  cboughtall(t) {
    const set = M.smap[t.dataset.set]; if (!set) return;
    const ms = set.list.map(k => mInfo(set, k)).filter(m => m.o || m.b), n = plural(ms.length, T('feutre'), T('feutres'));
    if (ms.length) changeU(boughtPatch(ms), T('Achats notés : {0}', n));
  },
  cunbuy(t) { const set = M.smap[t.dataset.set]; if (!set) return; const m = mInfo(set, t.dataset.num); setStock(m.key, m.r, m.o, 0, T('Retiré de la liste')); },
  cprice(t) {
    const set = M.smap[t.dataset.set]; if (!set) return;
    const pr = kPrice(set.id), ln = kLink(set.id), eg = LANG === 'en' ? '1.20' : '1,20';
    openForm({
      title: T('Prix et lien'), sub: set.product.brand + ' · ' + set.product.name + ' · ' + setFull(set),
      fields: [
        { id: 'pr', label: T('Prix d’un feutre'), value: pr ? fmtNum(pr, false) : '', ph: eg, im: 'decimal', hint: T('Sert à calculer le total de la liste. Laisse vide pour ne rien calculer.') },
        { id: 'cu', label: T('Devise'), value: kCur(), ph: '€', max: 4, chips: ['€', '$', '£', 'CHF'], hint: T('La même pour tous les coffrets.') },
        { id: 'ln', label: T('Lien d’achat'), value: ln, ph: 'https://…', im: 'url', hint: T('L’adresse de la page où tu rachètes ce coffret.') }
      ],
      extra: (ln ? `<a class="btn ghost" style="margin-top:10px" href="${esc(ln)}" target="_blank" rel="noopener noreferrer">${T('Ouvrir le lien')}</a>` : '') +
        ((pr || ln) ? `<button class="btn danger" style="margin-top:10px" data-act="cclear" data-set="${esc(set.id)}">${T('Effacer le prix et le lien')}</button>` : ''),
      onSubmit(v) {
        const p = parsePrice(v.pr); if (p.err) return T('Prix non reconnu (ex. {0})', eg);
        const l = parseLink(v.ln); if (l.err) return T('Lien non reconnu : il doit ressembler à https://…');
        const cu = v.cu.trim().slice(0, 4), patch = { k: { g: { [set.id]: { pr: p.v, ln: l.v } } } };
        if (cu && cu !== (S.k && S.k.cu)) patch.k.cu = cu;
        changeU(patch, T('Prix et lien enregistrés'));
      }
    });
  },
  cclear(t, L) { changeU({ k: { g: { [t.dataset.set]: { pr: 0, ln: '' } } } }, T('Prix et lien effacés')); if (L) closeLayer(L); },
  fchip(t, L) { const el = L && $('[data-f="' + t.dataset.t + '"]', L.el); if (el) el.value = t.dataset.v; },
  async cshare() {
    const txt = cartText();
    try { if (navigator.share) { await navigator.share({ title: T('Liste de courses'), text: txt }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    copyText(txt, T('Liste copiée')).then(ok => { if (!ok) toast(T('Copie impossible ici')); });
  },
  ccopy() { copyText(cartText(), T('Liste copiée')).then(ok => { if (!ok) toast(T('Copie impossible ici')); }); },
  /* export */
  xscope(t, L) { L.props.all = t.dataset.v === 'all'; KINDS.export.update(L); },
  xmark(t, L) { L.props.mark = !L.props.mark; KINDS.export.update(L); },
  xpdf(t, L) {
    const sets = exportSets(L); if (!sets.length) return;
    deliver((LANG === 'en' ? 'my-markers-chart-' : 'mes-feutres-nuancier-') + stamp() + '.pdf', 'application/pdf', pdfChart(sets, { mark: L.props.mark }));
  },
  xcsv(t, L) {
    const sets = exportSets(L); if (!sets.length) return;
    deliver((LANG === 'en' ? 'my-markers-' : 'mes-feutres-') + stamp() + '.csv', 'text/csv', csvText(sets));
  },
  /* forms */
  fsubmit(t, L) {
    const v = {};
    $$('[data-f]', L.el).forEach(el => { v[el.dataset.f] = el.value.trim(); });
    const err = L.props.onSubmit(v, L);
    if (err) { setR(L.el, 'ferr', esc(err)); return; }
    closeLayer(L);
  },
  unhide(t, L) { change({ e: { [L.props.sid]: { x: [] } } }); closeLayer(L); toast(T('Numéros réaffichés')); },
  delset(t, L) {
    t.dataset.l0 = t.textContent;
    armed(L, 'del', t, T('Toucher encore pour confirmer'), () => {
      const set = M.smap[L.props.sid]; if (!set) return;
      const patch = { e: { [set.id]: { z: 1 } } };
      if (set.product.custom && set.product.sets.length <= 1) patch.p = { [set.product.id]: { z: 1 } };
      closeLayer(L); changeU(patch, T('Coffret supprimé'));
    });
  },
  /* backup */
  bkcopy(t, L) {
    copyText(backupText(), T('Sauvegarde copiée')).then(ok => { if (ok) { markBackup(); renderHome(); } else { const d = $('[data-r="bkd"]', L.el); if (d) d.open = true; toast(T('Copie impossible — sélectionne le texte')); } });
  },
  async bkdl() {
    const name = (LANG === 'en' ? 'markers-backup-' : 'feutres-sauvegarde-') + stamp() + '.json', txt = backupText();
    if (DL) {
      try { await DL.save({ filename: name, data: txt }); markBackup(); renderHome(); toast(T('Fichier enregistré')); }
      catch (e) { if (!(e && e.code === 'declined')) toast(T('Téléchargement impossible — utilise « Copier »')); }
      return;
    }
    //#STANDALONE
    try {
      const f = new File([txt], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: T('Sauvegarde Mes feutres') }); markBackup(); renderHome(); toast(T('Sauvegarde envoyée ✓')); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      markBackup(); renderHome(); toast(T('Fichier enregistré')); return;
    } catch (e) { /* fall through */ }
    //#END
    toast(T('Téléchargement indisponible ici — utilise « Copier »'));
  },
  bkcheck(t, L) {
    const ta = $('[data-f="bkpaste"]', L.el), st = parseBackup(ta.value.trim());
    if (!st) { setR(L.el, 'bkprev', `<div class="prev bad">${T('Ce texte n’est pas une sauvegarde valide.')}</div>`); L.props.bk = null; return; }
    L.props.bk = st;
    setR(L.el, 'bkprev', bkPreviewHTML(mergePlan(S, st), st));
    const pv = $('[data-r="bkprev"]', L.el); if (pv && pv.scrollIntoView) pv.scrollIntoView({ block: 'start', behavior: 'smooth' });
  },
  bkmerge(t, L) { bkMerge(L, 'keep', T('Sauvegarde ajoutée à tes données')); },
  bkmergeb(t, L) { bkMerge(L, 'all', T('Sauvegarde fusionnée')); },
  bkapply(t, L) {
    if (!L.props.bk) return;
    armed(L, 'ap', t, T('Toucher encore pour confirmer'), async () => {
      const prev = clone(S), ok = await replaceState(L.props.bk);
      if (ok) { toast(T('Sauvegarde restaurée'), () => { replaceState(prev).then(r => { if (r) toast(T('Annulé')); }); }); closeLayer(L); }
    });
  }
};

/* ===================== inputs ===================== */
const IN = {
  note(el, e) {
    clearTimeout(NOTE.timer); NOTE.timer = 0;
    if (e && e.type === 'input') { NOTE.key = el.dataset.key; NOTE.text = el.value; NOTE.timer = setTimeout(() => { NOTE.timer = 0; noteSave(NOTE.key, NOTE.text); }, 700); }
    else noteSave(el.dataset.key, el.value);
  },
  hq(el) { ui.hq = el.value; renderHomeBody(); },
  pq(el) { const L = layerOf(el); if (L) { L.props.q = el.value; KINDS.product.update(L); } },
  nums(el) {
    const L = layerOf(el); if (!L) return;
    const { list, errors } = parseSpec(el.value), out = $('[data-r="numprev"]', L.el); if (!out) return;
    if (errors.length) { out.className = 'prev bad'; out.textContent = T('Non reconnu : ') + errors.join(', '); }
    else { out.className = 'prev'; out.textContent = list.length ? T('= {0} (de {1} à {2})', plural(list.length, T('feutre'), T('feutres')), list[0], list[list.length - 1]) : ''; }
  },
  hex(el) { const L = layerOf(el), v = parseHexInput(el.value); if (L && v) edSet(L, v, { fromHex: true }); },
  sl(el) { const L = layerOf(el); if (L) edSlide(L, el.dataset.k, +el.value, el); },
  phfile(el) {
    const L = layerOf(el), f = el.files && el.files[0]; if (!L || !f) return;
    toast(T('Chargement de la photo…'));
    phLoad(f, ok => { if (!ok) { toast(T('Photo illisible : essaie une autre image')); return; } if (L.el.isConnected) { phRender(L); toast(T('Photo prête : touche une couleur')); } });
  },
  bkfile(el) {
    const L = layerOf(el), f = el.files && el.files[0]; if (!f || !L) return;
    f.text().then(txt => { $('[data-f="bkpaste"]', L.el).value = txt; ACT.bkcheck(el, L); }).catch(() => toast(T('Lecture du fichier impossible')));
  },
  qgo(el) {
    const L = layerOf(el), set = L && M.smap[L.props.sid]; if (!set) return;
    const v = el.value.trim(); if (!v) return;
    let i = set.list.indexOf(v);
    if (i < 0 && /^\d+$/.test(v)) i = set.list.findIndex(n => n.replace(/^0+/, '') === v.replace(/^0+/, ''));
    if (i < 0) { toast(T('Numéro introuvable dans ce coffret')); return; }
    L.props.idx = i; KINDS.qc.update(L);
  }
};
const LIVE = new Set(['hq', 'pq', 'nums', 'hex', 'sl', 'note']);
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const a = t.dataset.act;
  if (a === 'scrim') { if (e.target === t) { const L = layerOf(t); if (L) closeLayer(L); } return; }
  if (ACT[a]) ACT[a](t, layerOf(t), e);
});
document.addEventListener('input', e => {
  const t = e.target.closest('[data-in]');
  if (t && LIVE.has(t.dataset.in)) IN[t.dataset.in](t, e);
});
document.addEventListener('change', e => {
  const t = e.target.closest('[data-in]');
  if (t && IN[t.dataset.in]) IN[t.dataset.in](t, e);
});
/* ---- long press on a dot (or right click): the most useful actions without opening the card ---- */
const LP = { t: 0, x: 0, y: 0, at: 0, cm: 0 };          /* t: press timer · at: when a press opened the menu · cm: when a right click did */
function quickMenu(t) {
  const set = M.smap[t.dataset.set]; if (!set) return;
  const m = mInfo(set, t.dataset.num), items = [], up = Math.min(99, m.r + 1);
  if (m.r < 99) items.push({ t: T('Ajouter 1 en réserve'), s: m.r ? T('En réserve : {0}', m.r) : '', k: 'res', i: 'plus', fn: () => { setStock(m.key, up, 0, m.b); toast(T('Réserve : {0}', up)); } });
  if (m.r > 0) items.push({ t: T('Retirer 1 de la réserve'), k: 'res', i: 'minus', fn: () => { setStock(m.key, m.r - 1, m.o, m.b); toast(T('Réserve : {0}', m.r - 1)); } });
  items.push(m.o ? { t: T('Je l’ai de nouveau'), k: 'res', i: 'check', fn: () => setStock(m.key, m.r, 0, m.b, T('Noté : tu l’as de nouveau')) } : { t: T('Je ne l’ai plus'), k: 'out', i: 'noway', fn: () => setStock(m.key, 0, 1, m.b, T('Marqué comme épuisé')) });
  items.push(m.b ? { t: T('Retirer de la liste de courses'), k: 'buy', i: 'bag', fn: () => setStock(m.key, m.r, m.o, 0, T('Retiré de la liste')) } : { t: T('Acheter plus tard'), k: 'buy', i: 'bag', fn: () => { setStock(m.key, m.r, m.o, 1); toast(T('Ajouté à la liste de courses')); } });
  items.push({ t: m.fav ? T('Retirer des favoris') : T('Ajouter aux favoris'), k: 'fav', i: 'star', fn: () => setFav(m.key, !m.fav) });
  items.push({ t: T('Ouvrir la fiche'), i: 'next', fn: () => openLayer('marker', { sid: set.id, num: m.num }) });
  openMenu(items, set.product.brand + ' ' + m.num);
}
document.addEventListener('pointerdown', e => {
  const t = e.target.closest && e.target.closest('.dotb[data-act="mk"]');
  if (!t || (e.pointerType === 'mouse' && e.button !== 0)) return;
  clearTimeout(LP.t); LP.x = e.clientX; LP.y = e.clientY;
  LP.t = setTimeout(() => { LP.t = 0; LP.at = Date.now(); quickMenu(t); }, 520);
});
document.addEventListener('pointermove', e => { if (LP.t && Math.hypot(e.clientX - LP.x, e.clientY - LP.y) > 10) { clearTimeout(LP.t); LP.t = 0; } });
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, () => { clearTimeout(LP.t); LP.t = 0; }, true));
document.addEventListener('click', e => {      /* the click that ends a long press must not also open the card */
  if (!LP.at) return;
  const fresh = Date.now() - LP.at < 1500; LP.at = 0;
  if (fresh && !(e.target.closest && e.target.closest('.scrim'))) { e.stopPropagation(); e.preventDefault(); }
}, true);
document.addEventListener('contextmenu', e => {
  const t = e.target.closest && e.target.closest('.dotb[data-act="mk"]'); if (!t) return;
  e.preventDefault(); clearTimeout(LP.t); LP.t = 0;
  const now = Date.now();
  if (now - LP.cm > 800 && !(LP.at && now - LP.at < 800)) { LP.cm = now; quickMenu(t); }
});
/* − / + buttons: one step on press, then repeat while held */
let holdT = 0, holdI = 0;
const holdStop = () => { clearTimeout(holdT); clearInterval(holdI); holdT = holdI = 0; };
const holdStep = t => { const L = layerOf(t); if (L) { const [k, d] = t.dataset.hold.split(':'); edStep(L, k, +d); } };
document.addEventListener('pointerdown', e => {
  const t = e.target.closest && e.target.closest('[data-hold]'); if (!t) return;
  holdStop(); holdStep(t);
  holdT = setTimeout(() => { holdI = setInterval(() => holdStep(t), 70); }, 380);
});
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, holdStop, true));
document.addEventListener('pointerleave', e => { if (e.target.closest && e.target.closest('[data-hold]')) holdStop(); }, true);
document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('[data-hold]')) e.preventDefault(); });
document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-hold]'); if (t && e.detail === 0) holdStep(t); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && layers.length) closeLayer(layers[layers.length - 1]);
  if (!e.ctrlKey && !e.metaKey && !e.altKey && !(e.target && e.target.matches && e.target.matches('input, textarea, select, [contenteditable]'))) {      /* keys for a computer keyboard */
    const top = layers[layers.length - 1];
    if (e.key === '/' && (!top || top.kind === 'product')) { const q = top ? $('[data-in="pq"]', top.el) : $('[data-in="hq"]'); if (q) { e.preventDefault(); q.focus(); } }
    else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && top && top.kind === 'marker') { const b = $('[data-act="mnav"][data-d="' + (e.key === 'ArrowLeft' ? -1 : 1) + '"]', top.el); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  }
  if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-in="hex"]')) { const L = layerOf(e.target); if (L) { e.preventDefault(); e.target.blur(); (L.kind === 'qc' ? ACT.qok : ACT.csave)(e.target, L); } }
});
