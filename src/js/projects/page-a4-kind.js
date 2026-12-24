/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « pa »: the sheet « Ma photo mystère » (photo to a numbered colouring page).
 */

/**
 * Frees what a result holds (the address of the page picture).
 * @param {Layer} L - the sheet
 */
function paFree(L) {
  if (L.props.url) URL.revokeObjectURL(L.props.url);
  L.props.url = '';
}

/** Layer kind "pa": settings, calculation and result of a page to colour. */
KINDS.pa = {
  draw(L) {
    L.sheet.classList.add('mid');
    L.props = Object.assign({ step: 'set', kinds: paStartKinds(), touch: !!pjStartExtra().pa, img: null, thumb: '', tok: 0, url: '', res: null, saved: false }, PA_OPT, paPrefGet(), L.props);
    L.sheet.classList.add('pa-sh');
    L.sheet.innerHTML = head(T('Ma photo mystère'), '').replace('<div class="tt">', '<span data-r="paback"></span><div class="tt">') + '<div class="sh-scroll" data-r="body"></div><div data-r="pafab"></div>';
    this.update(L);
  },
  update(L) {
    const p = L.props;
    L.sheet.classList.toggle('tall', p.step === 'warp' || p.step === 'done');      /* the result takes the whole height: the page as large as it can be */
    setR(L.el, 'body', p.step === 'busy' ? paBusyHTML(p) : p.step === 'done' ? paDoneHTML(p) : p.step === 'warp' ? paWarpHTML(p) : paSetHTML(p));
    if (p.step === 'warp') paWarpWire(L);
    setR(L.el, 'paback', paBackHTML(p)); setR(L.el, 'pafab', paFabHTML(p));
    if (p.step === 'done') paHatchDraw(L);
    if (p.step !== 'busy') paHaltOver(L);
    awakeSync();
  },
  ask(L) { return paAskHalt(L) || paAskLeave(L); },
  awake: L => L.props.step === 'busy' || L.props.step === 'done',
  close(L) { paStop(L); paFree(L); }
};
