/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Shows one step: text, progress and scrolling the control into view.
 */

/**
 * Shows step i: prepares the scene, then draws it (skipping a step whose control is not there).
 * @param {number} i - step index
 * @param {number} [dir=1] - direction travelled: 1 or −1
 */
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

/**
 * Writes the text, progress and buttons of a step, then places the card.
 * @param {number} i - step index
 */
function tourRender(i) {
  const st = TOUR.steps[i], n = TOUR.steps.length, c = TOUR.card, last = i === n - 1;
  TOUR.root.classList.remove('wait');
  $('.tour-n', c).textContent = (i + 1) + ' / ' + n;
  $('.tour-bar i', c).className = dynPct('w', 'width', Math.round((i + 1) / n * 100));
  $('#tour-t', c).textContent = st.title;
  $('#tour-d', c).textContent = st.text;
  tourSizes(c, !!st.size);
  $('[data-t="prev"]', c).hidden = i === 0;
  $('[data-t="skip"]', c).hidden = last;
  $('[data-t="next"]', c).textContent = st.ok || T('Suivant');
  c.classList.remove('in'); void c.offsetWidth; c.classList.add('in');
  const el = st.el ? st.el() : null;
  if (el) tourReveal(el);
  tourPlace();
  try { $('[data-t="next"]', c).focus({ preventScroll: true }); } catch (e) { /* ignore */ }
}

/**
 * Shows or hides the choice of the display in the card.
 * @param {Element} c - the card
 * @param {boolean} on - whether the step offers it
 */
function tourSizes(c, on) {
  $('.tour-szl', c).hidden = $('.tour-sz', c).hidden = !on;
  $('.tour-sz', c).innerHTML = on ? sizeSegHTML() : '';
}

/**
 * Brings the control into view; when neither side has room for the card, puts it as high as it can
 * go.
 * @param {Element} el - the element
 */
function tourReveal(el) {
  try { el.scrollIntoView({ block: 'center', inline: 'nearest' }); } catch (e) { /* ignore */ }
  const need = TOUR.card.offsetHeight + 30, r = el.getBoundingClientRect();
  if (window.innerHeight - r.bottom >= need || r.top >= need) return;
  if (el.closest('.sh-scroll')) { try { el.scrollIntoView({ block: 'start' }); } catch (e) { /* ignore */ } return; }
  const hd = $('.top'), safe = hd ? hd.getBoundingClientRect().bottom + 8 : 8;
  window.scrollBy(0, r.top - safe);
}
