/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Places the spotlight and the card around the control.
 */

/**
 * Places the spotlight around the control and the card next to it (or in the middle when there is no
 * control).
 */
function tourPlace() {
  if (!TOUR.on || !TOUR.card) return;
  const st = TOUR.steps[TOUR.i], el = st && st.el ? st.el() : null, c = TOUR.card, hole = TOUR.hole;
  const vw = document.documentElement.clientWidth, vh = window.innerHeight, cw = Math.min(360, vw - 24);
  dynSet('.tour-card', { width: cw + 'px', 'max-height': (vh - 24) + 'px' });
  if (!tourVisible(el)) {                                       /* no control: a card in the middle of a dimmed screen */
    TOUR.root.classList.add('c'); TOUR.hv = false;
    c.className = 'tour-card in';
    dynSet('.tour-card', { left: Math.round((vw - cw) / 2) + 'px', top: Math.max(12, Math.round((vh - c.offsetHeight) / 2)) + 'px' });
    return;
  }
  TOUR.root.classList.remove('c');
  const r = el.getBoundingClientRect(), pad = 6;
  const x = Math.max(4, r.left - pad), y = Math.max(4, r.top - pad);
  const w = Math.min(vw - 4, r.right + pad) - x, h = Math.min(vh - 4, r.bottom + pad) - y;
  const cs = getComputedStyle(el).borderTopLeftRadius;
  if (!TOUR.hv) hole.classList.add('nt');                       /* first placement: no glide from the previous spot */
  dynSet('.tour-hole', { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', 'border-radius': /%$/.test(cs) ? cs : Math.min(28, (parseFloat(cs) || 8) + pad) + 'px' });
  if (!TOUR.hv) { void hole.offsetWidth; hole.classList.remove('nt'); TOUR.hv = true; }
  const gap = 14, room = { dn: vh - (y + h) - gap - 8, up: y - gap - 8 };
  dynSet('.tour-card', { 'max-height': (vh - 24) + 'px' });
  let ch = c.offsetHeight, dir = '', top;
  if (room.dn >= ch) { dir = 'dn'; top = y + h + gap; }
  else if (room.up >= ch) { dir = 'up'; top = y - gap - ch; }
  else {                                                        /* not enough room on either side: the larger one, the text scrolls */
    dir = room.dn >= room.up ? 'dn' : 'up';
    const rm = Math.max(150, Math.min(ch, Math.max(room.dn, room.up)));
    dynSet('.tour-card', { 'max-height': rm + 'px' }); ch = c.offsetHeight;
    top = dir === 'dn' ? y + h + gap : y - gap - ch;
  }
  const left = Math.max(12, Math.min(r.left + r.width / 2 - cw / 2, vw - cw - 12));
  dynSet('.tour-card', { top: Math.round(Math.max(8, Math.min(top, vh - ch - 8))) + 'px', left: Math.round(left) + 'px', '--cx': Math.round(Math.max(26, Math.min(r.left + r.width / 2 - left, cw - 26))) + 'px' });
  c.className = 'tour-card in ' + dir;
}
