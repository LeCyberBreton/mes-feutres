/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Input handlers (IN): fields that react while typing or when a file is chosen.
 */

Object.assign(IN, {
  /** Marker note field: saved shortly after the last key, and at once when the field is left. */
  note(el, e) {
    clearTimeout(NOTE.timer); NOTE.timer = 0;
    if (e && e.type === 'input') { NOTE.key = el.dataset.key; NOTE.text = el.value; NOTE.timer = setTimeout(() => { NOTE.timer = 0; noteSave(NOTE.key, NOTE.text); }, 700); }
    else noteSave(el.dataset.key, el.value);
  },
  /** Home search field. */
  hq(el) { ui.hq = el.value; renderHomeBody(); },
  /** Product search field. */
  pq(el) { const L = layerOf(el); if (L) { L.props.q = el.value; KINDS.product.update(L); } },
  /** Live preview under a numbers field (« = 120 feutres »). */
  nums(el) {
    const L = layerOf(el); if (!L) return;
    const { list, errors } = parseSpec(el.value), out = $('[data-r="numprev"]', L.el); if (!out) return;
    if (errors.length) { out.className = 'prev bad'; out.textContent = T('Non reconnu : ') + errors.join(', '); }
    else { out.className = 'prev'; out.textContent = list.length ? T('= {0} (de {1} à {2})', plural(list.length, T('feutre'), T('feutres')), list[0], list[list.length - 1]) : ''; }
  },
  /** Hex code field of the editor. */
  hex(el) { const L = layerOf(el), v = parseHexInput(el.value); if (L && v) edSet(L, v, { fromHex: true }); },
  /** A slider of the editor. */
  sl(el) { const L = layerOf(el); if (L) edSlide(L, el.dataset.k, +el.value, el); },
  /** A photo chosen in the editor. */
  phfile(el) {
    const L = layerOf(el), f = el.files && el.files[0]; if (!L || !f) return;
    toast(T('Chargement de la photo…'));
    phLoad(f, ok => { if (!ok) { toast(T('Photo illisible : essaie une autre image')); return; } if (L.el.isConnected) { phRender(L); toast(T('Photo prête : touche une couleur')); } });
  },
  /** A backup file chosen in the backup sheet. */
  bkfile(el) {
    const L = layerOf(el), f = el.files && el.files[0]; if (!f || !L) return;
    f.text().then(txt => { $('[data-f="bkpaste"]', L.el).value = txt; ACT.bkcheck(el, L); }).catch(() => toast(T('Lecture du fichier impossible')));
  },
  /** Name or brand typed in a product form: the choice « Type de feutres » follows what the text says, until the person has chosen one. */
  kguess(el) { const L = layerOf(el), sel = L && $('select[data-f="kind"]', L.el), k = kindGuess(el.value); if (sel && k && !sel.dataset.set) sel.value = k; },
  /** The person chose a kind of marker in a product form: it is no longer guessed from the name. */
  kset(el) { el.dataset.set = '1'; },
  /** Quick mode: the « go to number » field. */
  qgo(el) {
    const L = layerOf(el), set = L && M.smap[L.props.sid]; if (!set) return;
    const v = el.value.trim(); if (!v) return;
    let i = set.list.indexOf(v);
    if (i < 0 && /^\d+$/.test(v)) i = set.list.findIndex(n => n.replace(/^0+/, '') === v.replace(/^0+/, ''));
    if (i < 0) { toast(T('Numéro introuvable dans ce coffret')); return; }
    L.props.idx = i; KINDS.qc.update(L);
  }
});
