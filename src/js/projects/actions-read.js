/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the card « Lecture des couleurs »: source, white balance, white pointed by hand, new detection.
 */

/**
 * Reads the colours of the open project again with another reading mode (undoable).
 * @param {Layer} L - the sheet of the project
 * @param {Object} p - the project
 * @param {number} m - the new reading mode
 * @param {string} white - the reference white of mode HAND ("" otherwise)
 */
function pjApplyMode(L, p, m, white) {
  L.props.wbPick = false;
  pjSet(L, { m, w: white || '', p: pjReread(p, m, white) }, T('Lecture modifiée'));
}

/**
 * Takes what is under a tap as the white of the picture, unless it is too dark to be white.
 * @param {Layer} L - the sheet of the project
 * @param {Object} p - the project
 * @param {number} xn - x of the tap, 0–1
 * @param {number} yn - y of the tap, 0–1
 */
function pjPickWhite(L, p, xn, yn) {
  const sm = pjDetFor(PJ_MODE.AUTO).sample(xn, yn, 0.012);
  if (!sm) return;
  if (hex2lab(sm.raw)[0] < 45) { toast(T('Trop sombre pour être du blanc : touche une zone blanche.')); return; }
  pjApplyMode(L, p, PJ_MODE.HAND, sm.raw);
}

Object.assign(ACT, {
  /** Opens or closes the controls of the card « Lecture des couleurs ». */
  pjrd(t, L) { L.props.rdOpen = !L.props.rdOpen; KINDS.proj.update(L); },
  /** Chooses the source of the picture: a photograph (data-v 0) or a screenshot / PDF page, read exactly (1). */
  pjsrc(t, L) {
    const p = pjGet(L.props.id); if (!pjCanRead(p)) return;
    const was = pjMode(p), m = +t.dataset.v ? PJ_MODE.EXACT : (was === PJ_MODE.EXACT ? PJ_MODE.AUTO : was);
    if (m !== was) pjApplyMode(L, p, m, p.w);
  },
  /** Chooses the white balance of a photograph: automatic (data-v 0), none (1) or a white pointed on the photo (2). */
  pjwb(t, L) {
    const p = pjGet(L.props.id); if (!pjCanRead(p)) return;
    const m = +t.dataset.v;
    if (m === PJ_MODE.HAND && !isHex(p.w)) { L.props.wbPick = true; KINDS.proj.update(L); return; }
    if (m !== pjMode(p)) pjApplyMode(L, p, m, p.w);
  },
  /** Asks for another white: the next tap on the photo is taken as the white. */
  pjwhite(t, L) { L.props.wbPick = true; KINDS.proj.update(L); },
  /** Runs the photo reader again and replaces the colours of the project with what it finds (undoable). */
  pjredo(t, L) {
    const p = pjGet(L.props.id); if (!pjCanRead(p)) return;
    const m = pjMode(p), det = m === PJ_MODE.EXACT ? (PJ.dex = pjDetect(PJ.cv, true)) : (PJ.det = pjDetect(PJ.cv, false));
    pjSet(L, { p: det.swatches.map(s => [pjHexFor(s, m, p.w), '', Math.round(s.x * 1000), Math.round(s.y * 1000)]) }, T('Détection relancée'));
  }
});
