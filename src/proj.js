/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/* ===================== projects: a photo of a printed colour chart -> the closest markers you own ===================== */
/* A project keeps: its name, notes and status, a tiny thumbnail of the photo and the list of colours read on the page
   (each with the marker you chose, if you changed the automatic proposal). The photo itself is analysed on the phone
   and is only kept in memory while the project is open. */
const PJ = { id: '', cv: null, det: null, zoom: 1, focus: null };
const PJ_ZOOMS = [1, 1.5, 2, 3, 4, 6];
const pjAll = () => { const o = []; for (const id in S.j) { const p = S.j[id]; if (isObj(p) && !p.z) o.push(Object.assign({ id }, p)); } return o.sort((a, b) => (b.at || 0) - (a.at || 0)); };
const pjGet = id => { const p = S.j && S.j[id]; return isObj(p) && !p.z ? Object.assign({ id }, p) : null; };
const pjList = p => (Array.isArray(p.p) ? p.p : []);
const pjName = p => (p.n && String(p.n).trim()) || T('Projet');
function markerByKey(key) {
  const i = String(key).indexOf(':'); if (i < 1) return null;
  const set = M.smap[key.slice(0, i)], num = key.slice(i + 1);
  return set && set.list.indexOf(num) >= 0 ? mInfo(set, num) : null;
}

const photoWord = d => d <= 5 ? T('Très proche') : d <= 9 ? T('Proche') : d <= 14 ? T('À peu près') : T('Différent');   /* a printed, photographed colour is never exact */
/* one row per colour read on the page: what to use from your boxes, and the ideal marker when you have run out of it */
function pjRows(p) {
  const rows = [], taken = new Set();
  pjList(p).forEach((e, i) => {
    if (!Array.isArray(e) || !isHex(e[0])) return;
    const hex = e[0].toUpperCase(), lab = hex2lab(hex), cands = nearest(hex, { n: 14 }), best = cands[0] || null;
    let use = null, pick = false;
    const mk = typeof e[1] === 'string' && e[1] ? markerByKey(e[1]) : null;
    if (mk && mk.color) { use = { m: mk, d: dE00(lab, hex2lab(mk.color)) }; pick = true; }
    else {
      const ok = cands.filter(c => !c.m.o);                          /* the markers you still have */
      if (ok.length) use = ok.find(c => !taken.has(c.m.key) && c.d <= ok[0].d + 2.5) || ok[0];   /* two colours of the page should not claim the same marker */
      if (use && use.d > 16 && best && best.m.o && best.d <= 10) use = null;      /* only a poor match in stock, while the ideal one is épuisé */
    }
    if (use) taken.add(use.m.key);
    const miss = !pick && best && best.m.o && best.d <= 16 && !(use && use.m.key === best.m.key) ? best : null;
    rows.push({ i, hex, x: e[2], y: e[3], use, best, miss, pick, cands });
  });
  return rows;
}
/* everything to buy for this project: chosen or ideal markers that are épuisé or already on the shopping list */
function pjNeeds(rows) {
  const seen = new Map();
  for (const r of rows) for (const x of [r.use, r.miss]) if (x && (x.m.o || x.m.b) && !seen.has(x.m.key)) seen.set(x.m.key, x.m);
  return Array.from(seen.values());
}
const mLabel = m => `${m.set.product.brand} ${m.num}${m.o ? ' (' + T('épuisé') + ')' : ''}`;

/* ---------- home: call to action, then the strip of projects ---------- */
function projHomeHTML() {
  if (ui.hq.trim()) return '';
  const list = pjAll();
  const file = '<input type="file" accept="image/*" data-in="pjfile" hidden>';
  if (!list.length) {
    return `<div class="pj-cta"><label class="pj-cl"><span class="pj-ci">${ic('camera')}</span><span class="pj-ct"><b>${T('Trouver les feutres d’un coloriage')}</b><small>${T('Prends en photo la palette de couleurs imprimée sur la page : l’appli cherche les feutres les plus proches dans tous tes coffrets.')}</small></span><span class="chev">${ic('next')}</span>${file}</label></div>`;
  }
  const card = p => {
    const n = pjList(p).length, done = p.st === 1;
    return `<button class="pj-card" data-act="pj" data-id="${esc(p.id)}"><span class="pj-th">${p.t ? `<img src="${esc(p.t)}" alt="">` : ic('palette')}${done ? `<i class="pj-ok">${ic('check')}</i>` : ''}</span><b>${esc(pjName(p))}</b><small>${plural(n, T('couleur'), T('couleurs'))}</small></button>`;
  };
  return `<section class="pj-strip"><div class="pj-h"><h2>${T('Mes projets')}</h2><label class="pj-new">${ic('camera')}${T('Nouveau')}${file}</label></div><div class="pj-scroll">${list.map(card).join('')}</div></section>`;
}

/* ---------- reading a photo ---------- */
function pjLoad(file) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      setTimeout(() => {                                   /* let the "analysing" screen paint first */
        try {
          const k = Math.min(1, 1000 / Math.max(img.naturalWidth, img.naturalHeight));
          const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
          const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          const ctx = cv.getContext('2d', { willReadFrequently: true });
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, w, h);
          const det = detectPalette(ctx.getImageData(0, 0, w, h), { max: 1000 });
          const tk = 150 / Math.max(w, h), tc = document.createElement('canvas');
          tc.width = Math.max(1, Math.round(w * tk)); tc.height = Math.max(1, Math.round(h * tk));
          tc.getContext('2d').drawImage(cv, 0, 0, tc.width, tc.height);
          cv.className = 'ph-cv'; cv.dataset.act = 'pjtap';
          resolve({ cv, det, thumb: tc.toDataURL('image/jpeg', 0.55) });
        } catch (e) { resolve(null); }
      }, 40);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}
function pjStart(file) {
  const L = openLayer('proj', { id: '', busy: true });
  pjLoad(file).then(res => {
    if (!L.el.isConnected) return;
    if (!res) { closeLayer(L); toast(T('Photo illisible : essaie une autre image')); return; }
    const id = rid(), sw = res.det.swatches;
    Object.assign(PJ, { id, cv: res.cv, det: res.det, zoom: 1, focus: null });
    if (sw.length) {                                       /* open on the palette: zoom so that the detected dots fill the width */
      const xs = sw.map(a => a.x), ys = sw.map(a => a.y), r = sw.reduce((a, b) => a + b.r, 0) / sw.length;
      const fw = Math.max(...xs) - Math.min(...xs) + 2 * r, z = PJ_ZOOMS.filter(v => v <= 0.96 / Math.max(0.05, fw)).pop() || 1;
      PJ.zoom = z; PJ.focus = [(Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2];
    }
    const room = JSON.stringify(S).length + res.thumb.length < 800000;        /* the stored data must stay small */
    const when = new Date().toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long' });
    change({ j: { [id]: { n: T('Projet du {0}', when), no: '', st: 0, at: Date.now(), t: room ? res.thumb : '', p: sw.map(s => [s.hex, '', Math.round(s.x * 1000), Math.round(s.y * 1000)]) } } });
    L.props.id = id; L.props.busy = false; L.props.hl = -1;
    KINDS.proj.draw(L);
    toast(sw.length ? plural(sw.length, T('couleur repérée'), T('couleurs repérées')) : T('Aucune pastille repérée : touche la photo pour en ajouter'));
  });
}
/* opens the photo chooser from a menu (a file input must be clicked during the tap that asked for it) */
function pjPick() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.hidden = true;
  document.body.appendChild(inp);
  inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; inp.remove(); if (f) pjStart(f); });
  inp.click();
  setTimeout(() => { if (inp.isConnected && !(inp.files && inp.files.length)) inp.remove(); }, 120000);
}

/* ---------- the project sheet ---------- */
function pjRowHTML(r, hl) {
  const u = r.use, m = u && u.m;
  const dot = m ? dotHTML(m) : `<span class="dot unk">–</span>`;
  const l1 = m ? `${esc(m.set.product.brand)} ${esc(m.num)}` : T('Aucun feutre assez proche');
  const l2 = m ? `${m.o ? `<span class="tg o">${T('Épuisé')}</span>` : ''}${esc(photoWord(u.d))} · ${esc(T('coffret'))} ${esc(setShort(m.set))}` : T('Rien en stock qui ressemble à cette couleur.');
  const miss = r.miss ? `<div class="pj-miss"><i class="mini" style="--c:#${r.miss.m.color}"></i><span>${T('Le plus proche, le n° {0}, est épuisé.', esc(r.miss.m.num))}</span></div>` : '';
  return `<div class="pjr${hl ? ' hl' : ''}" data-i="${r.i}"><div class="pj-line"><span class="pj-src" style="--c:#${r.hex}" title="${esc(T('Couleur lue sur la photo'))}"></span><span class="pj-ar">${ic('next')}</span><div class="pj-dot">${dot}</div>
    <div class="pj-tx"><b>${l1}</b><small>${l2}</small></div>
    <button class="ibtn s" data-act="pjalt" data-i="${r.i}" aria-label="${esc(T('Choisir un autre feutre'))}">${ic('swap')}</button><button class="ibtn s" data-act="pjrm" data-i="${r.i}" aria-label="${esc(T('Retirer cette couleur'))}">${ic('x')}</button></div>${miss}</div>`;
}
function pjCartHTML(rows) {
  if (!rows.length) return '';
  const need = pjNeeds(rows);
  if (!need.length) return `<div class="cardbox pj-cart"><div class="rowx"><span class="ico res">${ic('check')}</span><span class="lbl">${T('Tout est en stock')}<small>${T('Tu as de quoi colorier cette page.')}</small></span></div></div>`;
  return `<div class="cardbox pj-cart"><div class="rowx"><span class="ico buy">${ic('bag')}</span><span class="lbl">${T('À racheter pour ce projet')}<small>${T('{0} · déjà dans ta liste de courses', plural(need.length, T('feutre'), T('feutres')))}</small></span></div>
    <div class="pj-need">${need.map(m => `<div class="nb">${dotHTML(m)}<small>${esc(m.set.product.brand)}</small></div>`).join('')}</div>
    <div class="pj-btns"><button class="pillbtn main" data-act="pjcopy">${T('Copier la liste')}</button><button class="pillbtn" data-act="pjlist">${T('Ouvrir ma liste de courses')}</button></div></div>`;
}
/* the photo, kept above the list while you scroll; rings show the colours that were read */
function pjPhoto(L, rows) {
  const box = $('[data-r="pphoto"]', L.el); if (!box) return;
  const has = PJ.id === L.props.id && PJ.cv && PJ.det;
  if (!has) { if (box.__h) { box.innerHTML = ''; box.__h = ''; } return; }
  const rw = Math.max(2.2, 200 * (PJ.det.rad || 8) / PJ.det.W), zi = PJ_ZOOMS.indexOf(PJ.zoom), hide = !!L.props.phHide;
  const rings = rows.filter(r => r.x != null && r.y != null).map(r => `<i class="pj-ring${L.props.hl === r.i ? ' on' : ''}" style="left:${r.x / 10}%;top:${r.y / 10}%;width:${rw}%;--c:#${r.hex}"></i>`).join('');
  const ctl = `<div class="pj-zc"><button class="stp" data-act="pjz" data-d="-1" aria-label="${esc(T('Zoom arrière'))}"${zi <= 0 ? ' disabled' : ''}>${ic('minus')}</button><b>${PJ.zoom}×</b><button class="stp" data-act="pjz" data-d="1" aria-label="${esc(T('Zoom avant'))}"${zi >= PJ_ZOOMS.length - 1 ? ' disabled' : ''}>${ic('plus')}</button><button class="stp" data-act="pjph" aria-label="${esc(T('Masquer la photo'))}">${ic('x')}</button></div>`;
  const html = hide ? `<div class="pj-bar"><button class="pj-tg" data-act="pjph">${ic('image')}${T('Voir la photo')}</button></div>`
    : `<div class="pj-wrap"><div class="ph-scroll pj-sc"><div class="ph-in" style="width:${PJ.zoom * 100}%">${rings}</div></div>${ctl}</div>`;
  if (box.__h === html) return;
  let fx = 0.5, fy = 0.5;
  const old = $('.pj-sc', box);
  if (old && old.scrollWidth && old.scrollHeight) { fx = (old.scrollLeft + old.clientWidth / 2) / old.scrollWidth; fy = (old.scrollTop + old.clientHeight / 2) / old.scrollHeight; }
  if (PJ.focus) { fx = PJ.focus[0]; fy = PJ.focus[1]; PJ.focus = null; }
  box.innerHTML = html; box.__h = html;
  const inner = $('.ph-in', box), sc = $('.pj-sc', box);
  if (!inner || !sc) return;
  inner.insertBefore(PJ.cv, inner.firstChild);
  sc.scrollLeft = fx * sc.scrollWidth - sc.clientWidth / 2; sc.scrollTop = fy * sc.scrollHeight - sc.clientHeight / 2;
}
KINDS.proj = {
  draw(L) {
    L.sheet.classList.add('tall');
    if (L.props.busy) {
      L.sheet.innerHTML = `<div class="grab"></div><div class="sh-head"><div class="sh-title"><div class="tt"><h2>${T('Analyse de la photo…')}</h2><p>${T('Je repère les pastilles de couleur.')}</p></div>${closeBtn}</div></div><div class="pj-busy"><i class="spin"></i></div>`;
      return;
    }
    const p = pjGet(L.props.id); if (!p) { closeLayer(L); return; }
    L.sheet.innerHTML = `<div class="grab"></div><div class="sh-head"><div class="sh-title"><div class="tt"><h2 data-r="ptitle"></h2><p data-r="sub"></p></div>
      <button class="ibtn s" data-act="pjmenu" aria-label="${esc(T('Plus d’actions'))}">${ic('more')}</button>${closeBtn}</div></div>
      <div class="pj-fix" data-r="pphoto"></div>
      <div class="sh-scroll"><div class="pj-top"><span class="pj-tn" data-r="pthumb"></span><div class="pj-nm"><input type="text" class="pj-in" data-in="pjname" maxlength="80" autocomplete="off" aria-label="${esc(T('Nom du projet'))}" placeholder="${esc(T('Nom du projet'))}"><div class="seg" data-r="pst"></div></div></div>
        <h4 class="sec">${T('Feutres proposés')}</h4><p class="hint tight" data-r="phint"></p><div data-r="prows"></div>
        <div class="pj-sp" data-r="pcart"></div>
        <label class="field pj-notes"><span>${T('Notes')}</span><textarea data-in="pjnotes" rows="2" maxlength="2000" placeholder="${esc(T('Pour quel dessin, quelle technique…'))}"></textarea></label>
        <div class="pad"><button class="btn danger" data-act="pjdel">${T('Supprimer ce projet')}</button></div><div style="height:26px"></div></div>`;
    $('[data-in="pjname"]', L.el).value = p.n || '';
    $('[data-in="pjnotes"]', L.el).value = p.no || '';
    this.update(L);
  },
  update(L) {
    if (L.props.busy) return;
    const p = pjGet(L.props.id); if (!p) { closeLayer(L); return; }
    const rows = pjRows(p), needs = pjNeeds(rows), hasPhoto = PJ.id === p.id && PJ.cv;
    setR(L.el, 'ptitle', esc(pjName(p)));
    setR(L.el, 'sub', plural(rows.length, T('couleur'), T('couleurs')) + (needs.length ? ' · ' + T('{0} à racheter', needs.length) : ''));
    setR(L.el, 'pthumb', hasPhoto || !p.t ? '' : `<img src="${esc(p.t)}" alt="">`);
    setR(L.el, 'pst', [[0, T('En cours')], [1, T('Terminé')]].map(([v, l]) => `<button class="${(p.st | 0) === v ? 'on' : ''}" data-act="pjst" data-v="${v}">${l}</button>`).join(''));
    setR(L.el, 'phint', hasPhoto && !L.props.phHide ? esc(T('Touche la photo pour ajouter une couleur, ✕ pour en retirer.')) : '');
    setR(L.el, 'prows', rows.length ? rows.map(r => pjRowHTML(r, L.props.hl === r.i)).join('') : `<p class="empty">${hasPhoto ? T('Aucune pastille repérée. Touche la photo, sur une pastille, pour en ajouter.') : T('Aucune couleur dans ce projet.')}</p>`);
    setR(L.el, 'pcart', pjCartHTML(rows));
    pjPhoto(L, rows);
    const nm = $('[data-in="pjname"]', L.el); if (nm && document.activeElement !== nm && nm.value !== (p.n || '')) nm.value = p.n || '';
  },
  close(L) {                                              /* keep what was typed even if the field never lost focus */
    const p = pjGet(L.props.id); if (!p) return;
    const n = $('[data-in="pjname"]', L.el), o = $('[data-in="pjnotes"]', L.el), patch = {};
    if (n && n.value.trim() !== (p.n || '')) patch.n = n.value.trim().slice(0, 80);
    if (o && o.value !== (p.no || '')) patch.no = o.value.slice(0, 2000);
    if (Object.keys(patch).length) change({ j: { [p.id]: patch } });
  }
};
function pjSet(L, patch, msg) { const p = pjGet(L.props.id); if (!p) return; const x = { j: { [p.id]: patch } }; if (msg) changeU(x, msg); else change(x); }
function pjText(p, rows, only) {
  const lines = (only ? pjNeeds(rows) : rows.map(r => r.use && r.use.m).filter(Boolean)).map(mLabel);
  const seen = new Set(), uniq = lines.filter(l => !seen.has(l) && seen.add(l));
  return (only ? T('À racheter pour « {0} » :', pjName(p)) : T('Feutres pour « {0} » :', pjName(p))) + '\n' + (uniq.length ? uniq.join('\n') : '–');
}

Object.assign(ACT, {
  pj(t) { openLayer('proj', { id: t.dataset.id, hl: -1 }); },
  pjst(t, L) { pjSet(L, { st: +t.dataset.v }); },
  pjz(t, L) { const i = PJ_ZOOMS.indexOf(PJ.zoom) + (+t.dataset.d); if (i < 0 || i >= PJ_ZOOMS.length) return; PJ.zoom = PJ_ZOOMS[i]; KINDS.proj.update(L); },
  pjrm(t, L) { const p = pjGet(L.props.id); if (!p) return; const a = pjList(p).slice(), i = +t.dataset.i; if (!(i >= 0 && i < a.length)) return; a.splice(i, 1); L.props.hl = -1; pjSet(L, { p: a }, T('Couleur retirée')); },
  pjalt(t, L) {
    const p = pjGet(L.props.id); if (!p) return;
    const r = pjRows(p).find(x => x.i === +t.dataset.i); if (!r) return;
    const apply = key => { const a = pjList(p).map(e => e.slice()); if (a[r.i]) { a[r.i][1] = key; pjSet(L, { p: a }); } };
    const items = [{ t: T('Choix automatique'), s: T('Le plus proche que tu as en stock'), i: 'check', fn: () => apply('') }];
    r.cands.slice(0, 8).forEach(c => items.push({ t: mLabel(c.m), s: photoWord(c.d) + ' · ' + T('coffret') + ' ' + setShort(c.m.set), c: c.m.color, fn: () => apply(c.m.key) }));
    openMenu(items, T('Choisir un autre feutre'));
  },
  pjtap(t, L, e) {
    const p = pjGet(L.props.id); if (!p || !PJ.det || PJ.id !== p.id) return;
    const b = t.getBoundingClientRect(), xn = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), yn = Math.min(1, Math.max(0, (e.clientY - b.top) / b.height));
    const W = PJ.det.W, H = PJ.det.H, rad = Math.max(PJ.det.rad || 8, 9);
    let hit = -1, hd = 1e9;
    pjList(p).forEach((s, i) => { if (!Array.isArray(s) || s[2] == null) return; const d = Math.hypot((xn - s[2] / 1000) * W, (yn - s[3] / 1000) * H); if (d < rad * 1.3 && d < hd) { hd = d; hit = i; } });
    let idx = hit;
    if (hit < 0) {                                         /* empty spot: read the colour there and add it */
      const sm = PJ.det.sample(xn, yn); if (!sm) return;
      if (dE00(hex2lab(sm.hex), hex2lab('FFFFFF')) < 5) { toast(T('Ici, c’est le papier : touche une pastille de couleur.')); return; }
      const a = pjList(p).concat([[sm.hex, '', Math.round(xn * 1000), Math.round(yn * 1000)]]);
      idx = a.length - 1; L.props.hl = idx;
      pjSet(L, { p: a }, T('Couleur ajoutée'));
    } else { L.props.hl = idx; KINDS.proj.update(L); }
    const row = $('.pjr[data-i="' + idx + '"]', L.el); if (row) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  },
  pjmenu(t, L) {
    const p = pjGet(L.props.id); if (!p) return;
    openMenu([
      { t: T('Copier tous les feutres du projet'), i: 'copy', fn: () => copyText(pjText(p, pjRows(pjGet(p.id) || p), false), T('Liste copiée')).then(ok => { if (!ok) toast(T('Copie impossible ici')); }) },
      { t: T('Supprimer ce projet'), i: 'trash', dg: 1, fn: () => ACT.pjdel(null, L) }
    ]);
  },
  pjcopy(t, L) { const p = pjGet(L.props.id); if (!p) return; copyText(pjText(p, pjRows(p), true), T('Liste copiée')).then(ok => { if (!ok) toast(T('Copie impossible ici')); }); },
  pjlist() { openLayer('cart'); },
  pjph(t, L) { L.props.phHide = !L.props.phHide; KINDS.proj.update(L); },
  pjdel(t, L) {
    const p = pjGet(L.props.id); if (!p) return;
    if (PJ.id === p.id) Object.assign(PJ, { id: '', cv: null, det: null });
    closeLayer(L);
    changeU({ j: { [p.id]: { z: 1, t: '', p: [], no: '', n: '' } } }, T('Projet supprimé'));
  }
});
Object.assign(IN, {
  pjfile(el) { const f = el.files && el.files[0]; el.value = ''; if (f) pjStart(f); },
  pjname(el) { const L = layerOf(el), p = L && pjGet(L.props.id); if (!p) return; const v = el.value.trim().slice(0, 80); if (v !== (p.n || '')) change({ j: { [p.id]: { n: v } } }); },
  pjnotes(el) { const L = layerOf(el), p = L && pjGet(L.props.id); if (!p) return; const v = el.value.slice(0, 2000); if (v !== (p.no || '')) change({ j: { [p.id]: { no: v } } }); }
});
