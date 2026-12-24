/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers for navigation: open a sheet, close, tiles, language.
 */

Object.assign(ACT, {
  /** Opens the product sheet of a card (data-pid; data-sid; data-q keeps the home search). */
  prod(t) { openProduct(t.dataset.pid, t.dataset.sid, t.dataset.q ? ui.hq.trim() : ''); },
  /** Closes the sheet the button is in. */
  close(t, L) { if (L) askClose(L); },
  /** Opens the marker card of a dot (data-set, data-num). */
  mk(t) { openLayer('marker', { sid: t.dataset.set, num: t.dataset.num }); },
  /** Opens the user guide. */
  help() { openLayer('help'); },
  /** Starts the guided tour. */
  tour() { tourStart(false); },
  /** Opens the choice of guided tours. */
  tours() { tourChoose(); },
  /** Opens the About sheet. */
  about() { openLayer('about'); },
  /** Opens the legal notice. */
  legal() { openLayer('legal'); },
  /** Dismisses the tour invitation for good (flags t and w). */
  tourno() { change({ f: { t: 1, w: 1 } }); },
  /** Opens the backup sheet. */
  bkopen() { openLayer('backup'); },
  /** Opens the list behind a home tile (data-k: out, res or cart). */
  tile(t) { const k = t.dataset.k; if (k === 'cart') openLayer('cart'); else openLayer('list', { mode: k }); },
  /** Opens « Trouver par couleur ». */
  find() { openLayer('find', {}); },
  /** Bottom bar « Projets » or « Collection » (data-k: pro or col): clears the search, shows the section, back to the top. */
  tab(t) {
    const q = $('[data-in="hq"]');
    if (q && q.value) q.value = '';
    ui.hq = ''; ui.tab = t.dataset.k === 'pro' ? 'pro' : 'col'; renderHome();
    window.scrollTo({ top: 0 });
  },
  /** The button of the Projets page: chooses a picture, then what to do with it. */
  pjadd() { pickImage(f => openLayer('pjnew', { file: f })); },
  /** Opens the language menu. */
  lang() { openLangMenu(); },
  /** Closes the menu and runs the action of the item that was touched (data-i). */
  mi(t, L) { const it = L.props.items[+t.dataset.i]; closeLayer(L); if (it) it.fn(); },
  /** Opens the « new set » form, then the sheet of the new product. */
  newset() { openNewSet(null, (pid, sid) => openProduct(pid, sid)); }
});
