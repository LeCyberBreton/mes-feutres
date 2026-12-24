/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « calib » : « Mesurer ma gamme », the sheet that reads the real colour of the ink of your markers from a photo.
 */

/** Layer kind "calib": which markers to measure, the photo, the check, the save (props.sid = set id; nums, text, stage, strokes, slots, url, sel, ok). */
KINDS.calib = {
  draw(L) {
    const set = M.smap[L.props.sid], p = L.props;
    if (!set) { closeLayer(L); return; }
    p.nums = p.nums || calFirst(set); p.text = p.text == null ? calSpec(p.nums) : p.text; p.stage = p.stage || 'prep'; p.sel = -1; p.ok = new Set(); p.skel = '';
    L.sheet.classList.add('tall');
    L.sheet.innerHTML = head(T('Mesurer ma gamme'), '') + '<div class="sh-scroll" data-r="body"></div><div class="cfoot" data-r="foot"></div>';
    this.update(L);
  },
  update(L) {
    const set = M.smap[L.props.sid], p = L.props;
    if (!set) { closeLayer(L); return; }
    setR(L.el, 'sub', esc(set.product.brand + ' · ' + setFull(set)));
    if (p.stage !== 'review') { p.skel = ''; setR(L.el, 'body', p.stage === 'busy' ? calBusyHTML() : calPrepHTML(L, set)); setR(L.el, 'foot', ''); return; }
    if (p.skel !== p.url) { p.skel = p.url; setR(L.el, 'body', calSkeletonHTML(p.url)); }
    const v = calView(L, set);
    setR(L.el, 'calpins', calPinsHTML(L, v)); setR(L.el, 'calsum', calSumHTML(L, v));
    setR(L.el, 'calrows', Array.from({ length: p.slots.length }, (x, i) => calRowHTML(L, v, i)).join('')); setR(L.el, 'foot', calFootHTML(v));
  }
};
