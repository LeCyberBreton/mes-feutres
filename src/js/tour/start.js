/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Starting and stopping the tour.
 */

/**
 * Starts the tour: dims the screen and shows the first step.
 * @param {boolean} auto - true when it started by itself (first visit)
 * @param {string} [theme] - "a4", "ranges" or "shop" for a tour on one theme
 */
function tourStart(auto, theme) {
  if (TOUR.on) return;
  const steps = tourBook();
  if (!steps) { tourFetch(auto, theme); return; }
  tourCloseAll();
  if (ui.hq) { ui.hq = ''; const q = $('[data-in="hq"]'); if (q) q.value = ''; }
  ui.tab = 'col';
  TOUR.on = true; TOUR.auto = !!auto; TOUR.y = window.scrollY || 0; TOUR.back = document.activeElement; TOUR.hv = false;
  renderHome();                                                  /* the home as it normally is (no search, no invitation) */
  window.scrollTo(0, 0);
  const pc = tourQ('.pcard'); TOUR.pid = pc ? pc.dataset.pid : '';
  TOUR.theme = theme || 'main';
  TOUR.steps = steps(theme);
  const root = document.createElement('div');
  root.id = 'tour'; root.className = 'tour wait c';
  root.innerHTML = `<div class="tour-hole"></div><div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-t" aria-describedby="tour-d" tabindex="-1">
    <div class="tour-meta"><span class="tour-n"></span><span class="tour-bar" aria-hidden="true"><i></i></span></div>
    <div class="tour-txt" aria-live="polite"><h3 id="tour-t"></h3><p id="tour-d"></p><p class="tour-szl">${T('Taille des textes et des boutons')}</p><div class="seg tour-sz"></div></div>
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

/**
 * Ends the tour, restores the screen and remembers that it was seen.
 * @param {boolean} [fromPop] - true when the back button caused it
 */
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
  if (TOUR.auto) ui.tab = 'pro';                                 /* the first visit ends on the three choices */
  window.scrollTo(0, TOUR.y);
  if (TOUR.theme === 'main' && (!flag('t') || !flag('w'))) change({ f: { t: 1, w: 1 } }); else renderHome();
  if (TOUR.auto) toast(T('Visite guidée : relance-la depuis le menu ⋯'));
  const b = TOUR.back; TOUR.back = null;
  try { if (b && b.isConnected && b.focus) b.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
}
