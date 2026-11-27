/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the handlers of the sheet and of the entry buttons.
 */

Object.assign(ACT, {
  /** Opens the sheet « Page A4 à colorier » (needs markers of a known colour). */
  pa() {
    if (!pjKinds().length) { toast(T('Ajoute d’abord des feutres avec une couleur connue')); return; }
    openLayer('pa', {});
  },
  /** Chooses the orientation of the page. */
  paori(t, L) { L.props.orient = t.dataset.v; KINDS.pa.update(L); },
  /** Chooses the fineness of the drawing. */
  papre(t, L) { L.props.preset = t.dataset.v; KINDS.pa.update(L); },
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
  /** Back to the settings, keeping the photo. */
  paagain(t, L) { paStop(L); L.props.step = 'set'; paFree(L); KINDS.pa.update(L); },
  /** Saves the page as a PDF. */
  papdf(t, L) { const r = L.props.res; deliver(paFileName('pdf'), 'application/pdf', r.pdf || mysPdf(r.draw)); },
  /** Puts the markers of the page that are épuisé on the shopping list. */
  pacart(t, L) { paCart(L); },
  /** Saves the page as an SVG. */
  pasvg(t, L) { deliver(paFileName('svg'), 'image/svg+xml', L.props.res.svg); },
  /** Saves the legend page as an SVG (pages of more than 30 colours). */
  pasvgleg(t, L) { deliver(paFileName('svg').replace('.svg', LANG === 'en' ? '-legend.svg' : '-legende.svg'), 'image/svg+xml', L.props.res.leg); },
  /** Opens the solution of the page, behind its two checks. */
  pasol(t, L) { paSolOpen(paSolOf(L.props), T('Page A4 à colorier')); },
  /** Creates a project from the page. */
  paproj(t, L) { if (!L.props.saved) paProject(L); }
});

Object.assign(IN, {
  /** A photo chosen for the page. */
  pafile(el) { const f = el.files && el.files[0], L = layerOf(el); el.value = ''; if (f && L) paLoad(f, L); }
});
