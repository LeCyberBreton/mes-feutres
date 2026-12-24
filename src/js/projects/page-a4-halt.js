/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère » : the question put before a calculation is stopped by closing its sheet or the app.
 */

/**
 * Asks before the sheet is closed during a calculation, which goes on behind the question.
 * @param {Layer} L - the sheet « pa »
 * @returns {boolean} true when the question is shown (the sheet stays open)
 */
function paAskHalt(L) {
  if (L.props.step !== 'busy') return false;
  openLayer('pahalt', { from: L });
  return true;
}

/**
 * Takes the question away once the calculation it is about has ended.
 * @param {Layer} L - the sheet « pa »
 */
function paHaltOver(L) { layers.filter(q => q.kind === 'pahalt' && q.props.from === L).forEach(q => closeLayer(q)); }

/** Layer kind "pahalt": go on with the calculation, or stop it and close (props: from). */
KINDS.pahalt = {
  draw(L) {
    L.sheet.innerHTML = head(T('Arrêter le calcul ?'), null) +
      `<div class="sh-scroll"><p class="hint2">${T('Le calcul continue derrière cette question. Si tu l’arrêtes, il faudra le recommencer.')}</p>
      <div class="pad"><button class="btn" data-act="close">${T('Continuer le calcul')}</button></div>
      <div class="pad"><button class="btn danger" data-act="pahalt">${T('Arrêter et fermer')}</button></div><div class="sp16"></div></div>`;
  },
  update() { }
};

Object.assign(ACT, {
  /** Stops the calculation and closes the sheet (which may then ask about an earlier page not saved). */
  pahalt(t, L) { const page = L.props.from; closeLayer(L); ACT.pacancel(t, page); askClose(page); }
});

window.addEventListener('beforeunload', e => {        /* the browser asks its own question before the page is left or reloaded */
  if (layers.some(L => L.kind === 'pa' && L.props.step === 'busy')) { e.preventDefault(); e.returnValue = true; }
});
