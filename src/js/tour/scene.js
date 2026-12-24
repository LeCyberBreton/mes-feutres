/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Puts the app in the state a step needs (home, product, marker).
 */

/** Closes every sheet. */
function tourCloseAll() { for (const L of layers.slice().reverse()) closeLayer(L); }

/**
 * Puts the app in the state a step needs.
 * @param {string} sc - home | col | product | marker | marker-more | projects | pa | pa-size | proj | editset | sup | cart | supform
 * @returns {boolean} true when a sheet was opened or closed (the step then waits for the animation)
 */
function tourScene(sc) {
  const n = layers.length, k = n ? layers[n - 1].kind : '';
  if (sc === 'home') { if (!n) return false; tourCloseAll(); return true; }
  if (sc === 'product') {
    if (n === 1 && k === 'product') return false;
    if (n === 2 && layers[0].kind === 'product') { closeLayer(layers[1]); return true; }
    tourCloseAll(); openProduct(TOUR.pid); return true;
  }
  if (sc === 'projects' || sc === 'col') {
    const tab = sc === 'col' ? 'col' : 'pro';
    if (!n && ui.tab === tab) return false;
    tourCloseAll(); ui.tab = tab; renderHome(); return true;
  }
  if (sc === 'pa' || sc === 'pa-size') return tourScenePa(sc === 'pa-size');
  if (sc === 'proj') {
    const p = pjAll().find(x => !x.a) || pjAll()[0];
    if (!p || (k === 'proj' && layers[n - 1].props.id === p.id)) return false;
    tourCloseAll(); openLayer('proj', { id: p.id }); return true;
  }
  if (sc === 'editset') {
    const P = M.pmap[TOUR.pid], s = P && P.sets[0];
    if (k === 'form' || !s) return false;
    tourCloseAll(); openEditSet(s); return true;
  }
  if (sc === 'supform') { if (k === 'form') return false; tourCloseAll(); const s = supList()[0]; openSupForm(s ? s.id : ''); return true; }
  if (sc === 'cart') { if (k === 'cart') return false; tourCloseAll(); openLayer('cart'); return true; }
  if (sc === 'sup') { if (k === 'sup') return false; tourCloseAll(); openLayer('sup'); return true; }
  if (sc === 'marker' || sc === 'marker-more') return tourSceneMarker(sc === 'marker-more');
  return false;
}

/**
 * Puts the card of a marker on screen, with « Plus » unfolded or not.
 * @param {boolean} more - show what is under « Plus »
 * @returns {boolean} true when a sheet was opened or changed (the step then waits for the animation)
 */
function tourSceneMarker(more) {
  const top = layers[layers.length - 1];
  if (top && top.kind === 'marker') {
    if (!!top.props.more === more) return false;
    top.props.more = more; KINDS.marker.draw(top); return true;
  }
  if (!(top && layers[0].kind === 'product')) { tourCloseAll(); openProduct(TOUR.pid); }
  const d = tourDot();
  if (d) openLayer('marker', { sid: d.dataset.set, num: d.dataset.num, more });
  return true;
}

/**
 * True when an element is on the page and has a size.
 * @param {Element} el - the element
 * @returns {boolean}
 */
const tourVisible = el => !!(el && el.isConnected && el.getBoundingClientRect().width > 0);

/**
 * The dot the tour talks about: one with a small sign on it if there is one, and never an épuisé
 * one.
 * @returns {?Element}
 */
function tourDot() {
  const L = layers[0], root = L && L.kind === 'product' ? L.el : document;
  const all = $$('.dotb[data-act="mk"]', root), ok = all.filter(b => !$('.dot.out', b));
  return ok.find(b => $('.br', b)) || ok[0] || all[0] || null;
}

/**
 * Puts the sheet « Ma photo mystère » on screen; in size mode it also ticks two ranges (when you have two) and
 * chooses « Par taille », for the sheet only (nothing is saved), so that the controls of that mode are there.
 * @param {boolean} size - show the settings of the mode « Par taille »
 * @returns {boolean} true when a sheet was opened or changed (the step then waits for the animation)
 */
function tourScenePa(size) {
  const top = layers.length ? layers[layers.length - 1] : null, had = !!(top && top.kind === 'pa');
  if (!had) { tourCloseAll(); if (!pjKinds().length) return true; openLayer('pa', {}); }
  const P = layers[layers.length - 1];
  if (!P || P.kind !== 'pa') return true;
  if (size && P.props.kinds.length < 2 && pjKinds().length >= 2) P.props.kinds = pjKinds().slice(0, 2);
  if (size) P.props.mode = 'size';
  P.props.more = true;                                   /* every setting shown */
  KINDS.pa.update(P);
  return !had;
}
