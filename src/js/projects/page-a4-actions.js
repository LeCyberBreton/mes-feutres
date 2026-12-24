/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère » : the handlers of the sheet and of the entry buttons.
 */

Object.assign(ACT, {
  /** Opens the sheet « Ma photo mystère » (needs markers of a known colour). */
  pa() {
    if (!pjKinds().length) { toast(T('Ajoute d’abord des feutres avec une couleur connue')); return; }
    openLayer('pa', {});
  },
  /** Chooses the orientation of the page. */
  paori(t, L) { L.props.orient = t.dataset.v; KINDS.pa.update(L); },
  /** Chooses the fineness of the drawing; « Visages » starts from 99 colours, the others get back the number they had. */
  papre(t, L) {
    const p = L.props, v = t.dataset.v;
    if (v === 'face' && p.preset !== v) { p.few = p.colors; p.colors = 99; }
    else if (v !== 'face' && p.preset === 'face' && p.colors === 99) p.colors = p.few || PA_OPT.colors;
    p.preset = v; KINDS.pa.update(L);
  },
  /** Opens the straightening of the photo (four corners to drag). */
  pawarp(t, L) { L.props.step = 'warp'; KINDS.pa.update(L); },
  /** Proposes the corners of the picture found on its background. */
  pawauto(t, L) { L.props.quad = paAutoQuad(paSmall(L.props.orig, 600)); paWarpLock(L.props); KINDS.pa.update(L); },
  /** Takes the whole photo (corners at the corners; in an A4 mode, the largest zone of the photo). */
  pawfull(t, L) { L.props.quad = [0, 0, 1, 0, 1, 1, 0, 1]; paWarpLock(L.props); KINDS.pa.update(L); },
  /** Chooses the zone of the straightening: free corners, A4 portrait or A4 landscape (proportions locked). */
  pawmode(t, L) { L.props.wmode = t.dataset.v; paWarpLock(L.props); KINDS.pa.update(L); },
  /** Straightens the photo with the chosen corners. */
  pawok(t, L) { paWarpApply(L); KINDS.pa.update(L); toast(T('Photo redressée')); },
  /** Back to the settings without straightening. */
  pawback(t, L) { L.props.step = 'set'; KINDS.pa.update(L); },
  /** Chooses the number of colours. */
  pacol(t, L) { L.props.colors = +t.dataset.v; KINDS.pa.update(L); },
  /** Chooses the cell size of the mystery cut (0 = no cut). */
  pacell(t, L) { L.props.cell = +t.dataset.v; KINDS.pa.update(L); },
  /** Switches « only the markers I have in stock ». */
  pastock(t, L) { L.props.stock = !L.props.stock; KINDS.pa.update(L); },
  /** Starts the calculation. */
  pastart(t, L) { if (L.props.img) paRun(L); },
  /** Cancels the calculation. */
  pacancel(t, L) { paStop(L); L.props.step = 'set'; KINDS.pa.update(L); },
  /** Back to the settings, keeping the photo, and the result aside (see page-a4-prev.js). */
  paagain(t, L) { const p = L.props; if (p.step === 'done' && p.res) p.prev = paSnap(p); paStop(L); p.step = 'set'; paFree(L); KINDS.pa.update(L); },
  /** Opens the solution of the page, behind its two checks. */
  pasol(t, L) { const p = L.props, r = p.res || {}; paSolOpen(paSolOf(p), T('Ma photo mystère'), r.svg, r.leg); }
});

Object.assign(IN, {
  /** A photo chosen for the page. */
  pafile(el) { const f = el.files && el.files[0], L = layerOf(el); el.value = ''; if (f && L) paLoad(f, L); }
});
