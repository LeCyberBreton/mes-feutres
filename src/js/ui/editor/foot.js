/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The footer buttons of the editor (save, reset, next).
 */

/**
 * The footer buttons of the editor, which depend on the kind of sheet.
 * @param {Layer} L - the sheet (layer) the function works on
 */
function edFoot(L) {
  if (L.kind === 'find') return;
  const ok = isHex(L.props.hex);
  if (L.kind === 'qc') {
    setR(L.el, 'qfoot', `<div class="qrow"><button class="btn" data-act="qok"${ok ? '' : ' disabled'}>${T('Valider et passer au suivant')}</button></div>
      <div class="qrow"><button class="btn ghost" data-act="qskip">${T('Passer')}</button><button class="btn ghost" data-act="close">${T('Terminer')}</button></div>`);
    return;
  }
  const m = markerOf(L); if (!m) return;
  const own = isHex(S.c[m.key]);
  setR(L.el, 'qfoot', `<div class="qrow"><button class="btn" data-act="csave"${ok ? '' : ' disabled'}>${T('Enregistrer cette couleur')}</button></div>` +
    (own ? `<div class="qrow"><button class="btn ghost" data-act="creset">${m.set.colors[m.num] ? T('Revenir à la couleur d’origine') : T('Effacer la couleur')}</button></div>` : ''));
}
