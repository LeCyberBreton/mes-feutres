/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of « Mesurer ma gamme » : the numbers, the photo, the corrections of the pairing and the save.
 */

/**
 * Reads a photo for the sheet: shows the waiting screen, then the check screen (or says why nothing came out).
 * @param {Layer} L - the sheet « calib »
 * @param {File} file - the photo
 */
function calFromFile(L, file) {
  const p = L.props, back = p.strokes ? 'review' : 'prep';
  p.stage = 'busy'; KINDS.calib.update(L);
  calRead(file, p.nums.length).then(res => {
    if (!L.el.isConnected) return;
    if (!res || !res.strokes.length) { p.stage = back; KINDS.calib.update(L); toast(res ? T('Aucun aplat repéré : papier blanc, aplats d’au moins 1 × 3 cm, bien éclairés.') : T('Photo illisible : essaie une autre image')); return; }
    Object.assign(p, { stage: 'review', strokes: res.strokes, url: res.url, slots: calSlots(p.nums.length, res.strokes.length), sel: -1, ok: new Set() });
    KINDS.calib.update(L);
  });
}

/**
 * Changes the pairing of the open sheet and draws it again; the doubts confirmed before no longer apply to the same rows.
 * @param {Layer} L - the sheet « calib »
 * @param {number[]} slots - the new rows
 */
function calSet(L, slots) { Object.assign(L.props, { slots, sel: -1, ok: new Set() }); KINDS.calib.update(L); }

Object.assign(IN, {
  /** The numbers to measure were typed: the line under the field changes, the photo button is on only if there is a marker (the button itself is not redrawn: a tap on it may be under way). */
  calnums(el) {
    const L = layerOf(el), set = L && M.smap[L.props.sid]; if (!set) return;
    const r = calParse(set, el.value), b = $('[data-act="calpick"]', L.el);
    L.props.text = el.value; L.props.nums = r.list;
    setR(L.el, 'calhint', calHintHTML(set, r)); if (b) b.disabled = !r.list.length;
  }
});

Object.assign(ACT, {
  /** Opens the photo chooser for the markers listed. */
  calpick(t, L) { if (L.props.nums.length) pickImage(f => calFromFile(L, f)); },
  /** Take another photo of the same markers. */
  calredo(t, L) { pickImage(f => calFromFile(L, f)); },
  /** A row was touched (data-i): swaps it with the row waiting for a swap, or opens the menu of what can be done with it. */
  calrow(t, L) {
    const i = +t.dataset.i, p = L.props, n = p.nums.length;
    if (p.sel >= 0) { calSet(L, p.sel === i ? p.slots : calSwap(p.slots, p.sel, i)); return; }
    const items = [{ t: T('Échanger avec une autre ligne'), i: 'swap', fn: () => { p.sel = i; KINDS.calib.update(L); } }];
    if (i < n) items.push({ t: T('Pas d’aplat pour ce feutre'), s: T('Les aplats suivants descendent d’une ligne'), i: 'x', fn: () => calSet(L, calGap(p.slots, i, n)) });
    if (p.slots[i] >= 0) items.push({ t: T('Écarter cet aplat'), s: T('Les aplats suivants remontent d’une ligne'), i: 'trash', dg: 1, fn: () => calSet(L, calDrop(p.slots, i, n)) });
    openMenu(items, i < n ? T('Feutre {0}', p.nums[i]) : T('Aplat en trop'));
  },
  /** A doubt (data-i): swaps the stroke with the marker it looks like. */
  calfix(t, L) { const i = +t.dataset.i, d = calView(L, M.smap[L.props.sid]).doubts[i]; if (d) calSet(L, calSwap(L.props.slots, i, d.to)); },
  /** A doubt (data-i): keep that colour anyway. */
  calok(t, L) { L.props.ok.add(+t.dataset.i); KINDS.calib.update(L); },
  /** Saves the colours that are ready as the colours of the markers, with undo. */
  calsave(t, L) {
    const set = M.smap[L.props.sid], v = set && calView(L, set); if (!v || !v.saved) return;
    closeLayer(L); changeU(calPatch(set, L.props.nums, v.read, v.skip), T('{0} mesurées : {1}', plural(v.saved, T('couleur'), T('couleurs')), setBrand(set)));
  }
});
