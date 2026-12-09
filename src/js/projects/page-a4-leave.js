/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the question put before a page that is not yet a project is closed.
 */

/**
 * Asks what to do when the sheet is closed on a page that is not yet a project (shown, or kept aside while
 * the settings are changed: « Enregistrer » then saves that one).
 * @param {Layer} L - the sheet « pa »
 * @returns {boolean} true when the question is shown (the sheet stays open)
 */
function paAskLeave(L) {
  if ((L.props.step !== 'done' && !L.props.prev) || L.props.saved) return false;
  openLayer('paleave', { from: L });
  return true;
}

/** Layer kind "paleave": save and close, close without saving, or go back to the page (props: from). */
KINDS.paleave = {
  draw(L) {
    L.sheet.innerHTML = head(T('Enregistrer avant de fermer ?'), null) +
      `<div class="sh-scroll"><p class="hint2">${T('Ce coloriage n’est pas encore enregistré : sans projet, il sera perdu.')}</p>
      <div class="pad"><button class="btn" data-act="pakeep">${T('Enregistrer le projet et fermer')}</button></div>
      <div class="pad"><button class="btn danger" data-act="padrop">${T('Fermer sans enregistrer')}</button></div>
      <div class="pad"><button class="btn ghost" data-act="close">${T('Revenir au coloriage')}</button></div><div class="sp16"></div></div>`;
  },
  update() { }
};

Object.assign(ACT, {
  /** Creates the project, then closes the question and the page. */
  pakeep(t, L) {
    const page = L.props.from; closeLayer(L);
    if (page.props.step !== 'done') paRestorePrev(page);
    if (paNeedSplit(page.props)) { toast(T('Valide d’abord la répartition des feutres')); return; }
    paProject(page); closeLayer(page);
  },
  /** Closes the question and the page, which is lost. */
  padrop(t, L) { const page = L.props.from; closeLayer(L); closeLayer(page); }
});
