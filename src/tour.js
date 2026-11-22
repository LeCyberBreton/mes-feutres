/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/* ===================== visite guidée ===================== */
/* A short tour that never changes your data: it dims the screen, outlines one real control at a time and says what it is for.
   To show them it opens a product and a marker card by itself, then closes everything again.
   First visit: it starts by itself (instead of the old welcome sheet). Later: ⋯ › Visite guidée, the button of the notice, or ?go=tour.
   The only thing it writes is the flag f.t ("tour seen"), when it ends or is skipped. */
const TOUR = { on: false, i: 0, steps: [], root: null, card: null, hole: null, timers: [], tok: 0, y: 0, back: null, auto: false, pid: '', hv: false };
const tourLater = (fn, ms) => { TOUR.timers.push(setTimeout(fn, ms)); };
const tourQ = (sel, root) => $(sel, root || document);
const tourTop = () => (layers.length ? layers[layers.length - 1].el : document);
const tourSeen = () => flag('t');

/* the dot the tour talks about: one with a small sign on it (stock, shopping, favourite) if there is one, and never an épuisé one */
function tourDot() {
  const L = layers[0], root = L && L.kind === 'product' ? L.el : document;
  const all = $$('.dotb[data-act="mk"]', root), ok = all.filter(b => !$('.dot.out', b));
  return ok.find(b => $('.br', b)) || ok[0] || all[0] || null;
}
/* each step: the state the app has to be in (scene), the real control to outline (el), what to say */
function tourSteps() {
  const local = STANDALONE || mode === 'local';
  const card = tourQ('.pcard'), P = card && M.pmap[card.dataset.pid];
  const hasDot = !!(P && P.sets[0] && P.sets[0].list.length);
  const A = [];
  A.push({ scene: 'home', ok: T('Commencer'),
    title: T('Bienvenue dans Mes feutres'),
    text: T('Ton carnet de feutres de coloriage : numéros, couleurs, réserve et courses. Cette visite dure une minute et ne modifie rien.') });
  A.push({ scene: 'home', el: () => tourQ('.homesearch'),
    title: T('Retrouve un feutre'),
    text: T('Tape un numéro, une couleur (« bleu ») ou un mot de tes notes : la recherche parcourt tous tes coffrets. La palette, à droite, classe tes feutres selon une couleur choisie ou photographiée.') });
  A.push({ scene: 'home', el: () => tourQ('[data-r="tiles"]'),
    title: T('Ton stock d’un coup d’œil'),
    text: T('Épuisés, en réserve, à racheter : ces trois cases comptent tous tes coffrets. Touches-en une pour voir la liste.') });
  if (tourQ('.pj-cl, .pj-new')) A.push({ scene: 'home', el: () => tourQ('.pj-cl, .pj-new'),
    title: T('Quels feutres pour ce coloriage ?'),
    text: T('Photographie la palette de pastilles imprimée sur la page : l’appli cherche les feutres les plus proches dans tous tes coffrets et garde le projet pour plus tard.') });
  if (card) A.push({ scene: 'home', el: () => tourQ('.pcard'),
    title: T('Un produit, ses coffrets'),
    text: T('Touche une carte pour voir toutes les pastilles de ses coffrets. La visite en ouvre une pour toi.') });
  if (hasDot) {
    A.push({ scene: 'product', el: tourDot,
      title: T('Une pastille, un feutre'),
      text: T('Elle porte la couleur et le numéro du capuchon. Le rond chiffré compte tes exemplaires en réserve, la croix signale un feutre épuisé, le sac un achat prévu et l’étoile un favori.') });
    A.push({ scene: 'marker', el: () => tourQ('.cardbox', tourTop()),
      title: T('Note ton stock'),
      text: T('Avec − et +, compte tes exemplaires en réserve. « Acheter plus tard » l’ajoute à tes courses, « Favori » lui met une étoile, « Couleur » corrige sa teinte.') });
    A.push({ scene: 'marker', el: () => tourQ('.pad .btn', tourTop()),
      title: T('Plus un seul feutre ?'),
      text: T('« Je ne l’ai plus » le marque épuisé et l’ajoute à ta liste de courses. L’appli propose aussitôt des remplaçants proches que tu as encore.') });
    A.push({ scene: 'marker', el: () => tourQ('.notebox', tourTop()),
      title: T('Une note par feutre'),
      text: T('Écris ce que tu veux : elle s’enregistre toute seule et la recherche la retrouve. Dessous, « Couleurs proches » montre ses voisins dans tous tes coffrets.') });
  }
  A.push({ scene: 'home', el: () => tourQ('[data-act="tile"][data-k="cart"]'),
    title: T('Ta liste de courses'),
    text: T('Les feutres épuisés et ceux à racheter s’y retrouvent, avec quantité, prix et lien. « Acheté » remet ta réserve à jour, et tu peux partager la liste.') });
  A.push({ scene: 'home', el: () => tourQ('[data-act="hmenu"]'), ok: T('Terminer'),
    title: T('Le reste se trouve dans ⋯'),
    text: T('Exporter ton nuancier en PDF ou CSV, sauvegarder tes données, changer de thème ou de langue, relancer cette visite. Le bouton ? ouvre la notice complète.') + (local ? ' ' + T('Sans compte : tes données restent sur ton appareil.') : '') });
  return A;
}

/* puts the app in the state a step needs; returns true when a sheet was opened or closed (the step then waits for the animation) */
function tourCloseAll() { for (const L of layers.slice().reverse()) closeLayer(L); }
function tourScene(sc) {
  const n = layers.length, k = n ? layers[n - 1].kind : '';
  if (sc === 'home') { if (!n) return false; tourCloseAll(); return true; }
  if (sc === 'product') {
    if (n === 1 && k === 'product') return false;
    if (n === 2 && layers[0].kind === 'product') { closeLayer(layers[1]); return true; }
    tourCloseAll(); openProduct(TOUR.pid); return true;
  }
  if (sc === 'marker') {
    if (k === 'marker') return false;
    if (!(n && layers[0].kind === 'product')) { tourCloseAll(); openProduct(TOUR.pid); }
    const d = tourDot();
    if (d) openLayer('marker', { sid: d.dataset.set, num: d.dataset.num });
    return true;
  }
  return false;
}
const tourVisible = el => !!(el && el.isConnected && el.getBoundingClientRect().width > 0);

function tourShow(i, dir) {
  const tok = ++TOUR.tok, st = TOUR.steps[i];
  TOUR.i = i;
  const changed = tourScene(st.scene);
  const go = () => {
    if (tok !== TOUR.tok || !TOUR.on) return;
    if (st.el && !tourVisible(st.el())) {                       /* the control is not there (nothing to show): move on in the same direction */
      const j = i + (dir || 1);
      if (j >= 0 && j < TOUR.steps.length) { tourShow(j, dir); return; }
    }
    tourRender(i);
    [120, 360, 700].forEach(ms => tourLater(() => { if (tok === TOUR.tok) tourPlace(); }, ms));      /* late layout changes (fonts, sheets settling) */
  };
  if (changed) { TOUR.root.classList.add('wait'); tourLater(go, 300); } else go();
}
function tourRender(i) {
  const st = TOUR.steps[i], n = TOUR.steps.length, c = TOUR.card, last = i === n - 1;
  TOUR.root.classList.remove('wait');
  $('.tour-n', c).textContent = (i + 1) + ' / ' + n;
  $('.tour-bar i', c).style.width = Math.round((i + 1) / n * 100) + '%';
  $('#tour-t', c).textContent = st.title;
  $('#tour-d', c).textContent = st.text;
  $('[data-t="prev"]', c).hidden = i === 0;
  $('[data-t="skip"]', c).hidden = last;
  $('[data-t="next"]', c).textContent = st.ok || T('Suivant');
  c.classList.remove('in'); void c.offsetWidth; c.classList.add('in');
  const el = st.el ? st.el() : null;
  if (el) tourReveal(el);
  tourPlace();
  try { $('[data-t="next"]', c).focus({ preventScroll: true }); } catch (e) { /* ignore */ }
}
/* brings the control into view; when neither side of it has room for the card, puts it as high as it can go
   (just under the sticky header on the home screen, at the top of the list inside a sheet) */
function tourReveal(el) {
  try { el.scrollIntoView({ block: 'center', inline: 'nearest' }); } catch (e) { /* ignore */ }
  const need = TOUR.card.offsetHeight + 30, r = el.getBoundingClientRect();
  if (window.innerHeight - r.bottom >= need || r.top >= need) return;
  if (el.closest('.sh-scroll')) { try { el.scrollIntoView({ block: 'start' }); } catch (e) { /* ignore */ } return; }
  const hd = $('.top'), safe = hd ? hd.getBoundingClientRect().bottom + 8 : 8;
  window.scrollBy(0, r.top - safe);
}
function tourPlace() {
  if (!TOUR.on || !TOUR.card) return;
  const st = TOUR.steps[TOUR.i], el = st && st.el ? st.el() : null, c = TOUR.card, hole = TOUR.hole;
  const vw = document.documentElement.clientWidth, vh = window.innerHeight, cw = Math.min(360, vw - 24);
  c.style.width = cw + 'px'; c.style.maxHeight = (vh - 24) + 'px';
  if (!tourVisible(el)) {                                       /* no control: a card in the middle of a dimmed screen */
    TOUR.root.classList.add('c'); TOUR.hv = false;
    c.className = 'tour-card in';
    c.style.left = Math.round((vw - cw) / 2) + 'px'; c.style.top = Math.max(12, Math.round((vh - c.offsetHeight) / 2)) + 'px';
    return;
  }
  TOUR.root.classList.remove('c');
  const r = el.getBoundingClientRect(), pad = 6;
  const x = Math.max(4, r.left - pad), y = Math.max(4, r.top - pad);
  const w = Math.min(vw - 4, r.right + pad) - x, h = Math.min(vh - 4, r.bottom + pad) - y;
  const cs = getComputedStyle(el).borderTopLeftRadius;
  if (!TOUR.hv) hole.style.transition = 'none';
  hole.style.left = x + 'px'; hole.style.top = y + 'px'; hole.style.width = w + 'px'; hole.style.height = h + 'px';
  hole.style.borderRadius = /%$/.test(cs) ? cs : Math.min(28, (parseFloat(cs) || 8) + pad) + 'px';
  if (!TOUR.hv) { void hole.offsetWidth; hole.style.transition = ''; TOUR.hv = true; }
  const gap = 14, room = { dn: vh - (y + h) - gap - 8, up: y - gap - 8 };
  c.style.maxHeight = (vh - 24) + 'px';
  let ch = c.offsetHeight, dir = '', top;
  if (room.dn >= ch) { dir = 'dn'; top = y + h + gap; }
  else if (room.up >= ch) { dir = 'up'; top = y - gap - ch; }
  else {                                                        /* not enough room on either side: the larger one, the text scrolls */
    dir = room.dn >= room.up ? 'dn' : 'up';
    const rm = Math.max(150, Math.min(ch, Math.max(room.dn, room.up)));
    c.style.maxHeight = rm + 'px'; ch = c.offsetHeight;
    top = dir === 'dn' ? y + h + gap : y - gap - ch;
  }
  c.style.top = Math.round(Math.max(8, Math.min(top, vh - ch - 8))) + 'px';
  const left = Math.max(12, Math.min(r.left + r.width / 2 - cw / 2, vw - cw - 12));
  c.style.left = Math.round(left) + 'px';
  c.style.setProperty('--cx', Math.round(Math.max(26, Math.min(r.left + r.width / 2 - left, cw - 26))) + 'px');
  c.className = 'tour-card in ' + dir;
}

function tourClick(e) {
  e.stopPropagation();
  const b = e.target.closest && e.target.closest('[data-t]');
  if (!b || !TOUR.on) return;
  const a = b.dataset.t;
  if (a === 'next') tourNext();
  else if (a === 'prev') tourPrev();
  else if (a === 'skip') tourStop();
}
const tourNext = () => { if (TOUR.i >= TOUR.steps.length - 1) tourStop(); else tourShow(TOUR.i + 1, 1); };
const tourPrev = () => { if (TOUR.i > 0) tourShow(TOUR.i - 1, -1); };
/* while the tour is open the keyboard belongs to it: Escape skips, ← → move, Tab stays inside the card; the app's own shortcuts are muted */
function tourKey(e) {
  if (!TOUR.on) return;
  e.stopImmediatePropagation();
  if (e.key === 'Escape') { e.preventDefault(); tourStop(); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); tourNext(); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); tourPrev(); }
  else if (e.key === 'Tab') {
    const f = $$('button', TOUR.card).filter(b => !b.hidden), i = f.indexOf(document.activeElement);
    if (!f.length) { e.preventDefault(); return; }
    e.preventDefault();
    f[e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i < 0 || i >= f.length - 1 ? 0 : i + 1)].focus();
  }
}
function tourStart(auto) {
  if (TOUR.on) return;
  tourCloseAll();
  if (ui.hq) { ui.hq = ''; const q = $('[data-in="hq"]'); if (q) q.value = ''; }
  TOUR.on = true; TOUR.auto = !!auto; TOUR.y = window.scrollY || 0; TOUR.back = document.activeElement; TOUR.hv = false;
  renderHome();                                                  /* the home as it normally is (no search, no invitation) */
  window.scrollTo(0, 0);
  const pc = tourQ('.pcard'); TOUR.pid = pc ? pc.dataset.pid : '';
  TOUR.steps = tourSteps();
  const root = document.createElement('div');
  root.id = 'tour'; root.className = 'tour wait c';
  root.innerHTML = `<div class="tour-hole"></div><div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-t" aria-describedby="tour-d" tabindex="-1">
    <div class="tour-meta"><span class="tour-n"></span><span class="tour-bar" aria-hidden="true"><i></i></span></div>
    <div class="tour-txt" aria-live="polite"><h3 id="tour-t"></h3><p id="tour-d"></p></div>
    <div class="tour-btns"><button type="button" class="tour-skip" data-t="skip" aria-label="${T('Passer la visite')}">${T('Passer')}</button><span class="sp"></span>
      <button type="button" class="ibtn s" data-t="prev" aria-label="${T('Précédent')}">${ic('back')}</button><button type="button" class="btn sm" data-t="next"></button></div></div>`;
  document.body.appendChild(root);
  TOUR.root = root; TOUR.card = $('.tour-card', root); TOUR.hole = $('.tour-hole', root);
  root.addEventListener('click', tourClick);
  root.addEventListener('wheel', e => e.preventDefault(), { passive: false });
  root.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  document.addEventListener('keydown', tourKey, true);
  window.addEventListener('resize', tourPlace);
  for (const id of ['app', 'layers']) { const e = document.getElementById(id); if (e) e.inert = true; }
  tourShow(0, 1);
}
function tourStop(fromPop) {
  if (!TOUR.on) return;
  TOUR.on = false; TOUR.tok++;
  TOUR.timers.forEach(clearTimeout); TOUR.timers = [];
  document.removeEventListener('keydown', tourKey, true);
  window.removeEventListener('resize', tourPlace);
  if (TOUR.root) TOUR.root.remove();
  TOUR.root = TOUR.card = TOUR.hole = null;
  for (const id of ['app', 'layers']) { const e = document.getElementById(id); if (e) e.inert = false; }
  for (const L of layers.slice().reverse()) closeLayer(L, fromPop === true);
  window.scrollTo(0, TOUR.y);
  if (!flag('t') || !flag('w')) change({ f: { t: 1, w: 1 } }); else renderHome();
  if (TOUR.auto) toast(T('Visite guidée : relance-la depuis le menu ⋯'));
  const b = TOUR.back; TOUR.back = null;
  try { if (b && b.isConnected && b.focus) b.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
}
/* returning users who have not seen the tour yet get a card at the top of the home, not a forced tour */
function tourInviteHTML() {
  if (!ready || TOUR.on || tourSeen() || ui.hq.trim()) return '';
  return `<div class="tinv"><div class="tinv-h"><span class="tinv-i">${ic('compass')}</span><span class="tinv-t"><b>${T('Nouveau : la visite guidée')}</b><small>${T('Une minute pour découvrir les fonctions de l’appli, pas à pas.')}</small></span></div><div class="tinv-b"><button class="btn sm ghost" data-act="tourno">${T('Non merci')}</button><button class="btn sm" data-act="tour">${T('Lancer la visite')}</button></div></div>`;
}
