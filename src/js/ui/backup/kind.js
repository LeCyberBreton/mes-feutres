/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « backup ».
 */

/** Layer kind "backup": export, restore and merge a backup. */
KINDS.backup = {
  draw(L) {
    L.sheet.classList.add('tall');
    const t = totals();
    L.sheet.innerHTML = head(T('Sauvegarde'), '') + `<div class="sh-scroll">
      <div class="cardbox mt6"><div class="rowx"><span class="lbl fs15"><span data-r="stat"></span><small>${T('{0} sur {1} feutres', plural(t.known, T('couleur connue'), T('couleurs connues')), t.all)}${mode === 'local' ? ' · ' + lastBackupText() : ''}</small></span></div></div>
      <h4 class="sec">${T('Exporter')}</h4>
      <div class="pad">${(DL || STANDALONE) ? `<button class="btn" data-act="bkdl">${STANDALONE ? T('Enregistrer ou partager la sauvegarde') : T('Télécharger la sauvegarde (.json)')}</button></div><div class="pad">` : ''}<button class="btn ghost" data-act="bkcopy">${T('Copier la sauvegarde')}</button></div>
      <details data-r="bkd"><summary>${T('Afficher le texte de la sauvegarde')}</summary><textarea class="paste" readonly data-r="bktext"></textarea></details>
      <h4 class="sec">${T('Restaurer')}</h4>
      <div class="pad"><label class="btn ghost ptr">${T('Choisir un fichier .json')}<input type="file" accept=".json,application/json,text/plain" data-in="bkfile" hidden></label></div>
      <div class="pad"><textarea class="paste m0" data-f="bkpaste" placeholder="${T('…ou colle ici le texte d’une sauvegarde')}" spellcheck="false"></textarea></div>
      <div class="pad"><button class="btn ghost" data-act="bkcheck">${T('Vérifier')}</button></div>
      <div class="pad" data-r="bkprev"></div><div class="sp26"></div></div>`;
    const ta = $('[data-r="bktext"]', L.el); if (ta) ta.value = backupText();
    renderStatus();
  },
  update() { }
};
