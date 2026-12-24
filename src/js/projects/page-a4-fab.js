/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The floating button of the A4 page: in the settings, « Choisir une photo » then « Calculer la page »;
 * on the result, ✓ to check the sharing out of the markers, then the floppy disk that saves the project
 * and opens it; and the arrow back to the settings.
 */

/**
 * The floating button of the sheet, for its current step ("" when there is none).
 * @param {Object} p - the props of the sheet
 * @returns {string} HTML
 */
function paFabHTML(p) {
  if (p.step === 'set') return p.img ? `<button class="pa-fab pa-fx" data-act="pastart">${ic('next')}<span>${T('Calculer la page')}</span></button>`
    : `<label class="pa-fab pa-fx">${ic('image')}<span>${T('Choisir une photo')}</span><input type="file" accept="image/*" data-in="pafile" hidden></label>`;
  if (p.step !== 'done' || p.saved) return '';
  if (paNeedSplit(p)) return `<button class="pa-fab" data-act="pasplit" aria-label="${esc(T('Valider la répartition'))}" title="${esc(T('Valider la répartition'))}">${ic('check')}</button>`;
  return `<button class="pa-fab" data-act="paproj" aria-label="${esc(T('Enregistrer le projet'))}" title="${esc(T('Enregistrer le projet'))}">${ic('save')}</button>`;
}

/**
 * The arrow at the top left of the result: back to the settings, the photo kept.
 * @param {Object} p - the props of the sheet
 * @returns {string} HTML
 */
const paBackHTML = p => p.step === 'done' ? `<button class="ibtn s" data-act="paagain" aria-label="${esc(T('Autres réglages'))}" title="${esc(T('Autres réglages'))}">${ic('back')}</button>` : '';

/**
 * Saves the page as a project, then closes the sheet and opens the project (once the page is kept on
 * the device, so the project shows it at once). Refused while the page is made again or while the
 * markers wait to be shared out.
 * @param {Object} L - the layer of the sheet
 */
function paSave(L) {
  const p = L.props;
  if (p.saved || p.step !== 'done') return;
  if (p.retune) { toast(T('Un instant : la page se met à jour')); return; }
  if (paNeedSplit(p)) { toast(T('Valide d’abord la répartition des feutres')); return; }
  const id = paProject(L);
  Promise.resolve(p.kept).then(() => {
    if (!layers.includes(L)) return;
    closeLayer(L); openLayer('proj', { id, hl: -1, fresh: 1 });
  });
}

Object.assign(ACT, {
  /** Saves the page as a project and opens it. */
  paproj(t, L) { paSave(L); }
});
