/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the backup sheet.
 */

Object.assign(ACT, {
  /** Copies the backup text. */
  bkcopy(t, L) {
    copyText(backupText(), T('Sauvegarde copiée')).then(ok => { if (ok) { markBackup(); renderHome(); } else { const d = $('[data-r="bkd"]', L.el); if (d) d.open = true; toast(T('Copie impossible — sélectionne le texte')); } });
  },
  /** Saves or shares the backup file. */
  async bkdl() {
    const name = (LANG === 'en' ? 'markers-backup-' : 'feutres-sauvegarde-') + stamp() + '.json', txt = backupText();
    if (DL) {
      try { await DL.save({ filename: name, data: txt }); markBackup(); renderHome(); toast(T('Fichier enregistré')); }
      catch (e) { if (!(e && e.code === 'declined')) toast(T('Téléchargement impossible — utilise « Copier »')); }
      return;
    }
    //#STANDALONE
    try {
      const f = new File([txt], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: T('Sauvegarde Mes feutres') }); markBackup(); renderHome(); toast(T('Sauvegarde envoyée ✓')); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      markBackup(); renderHome(); toast(T('Fichier enregistré')); return;
    } catch (e) { /* fall through */ }
    //#END
    toast(T('Téléchargement indisponible ici — utilise « Copier »'));
  },
  /** Checks the pasted or chosen backup and shows what it contains. */
  bkcheck(t, L) {
    const ta = $('[data-f="bkpaste"]', L.el), st = parseBackup(ta.value.trim());
    if (!st) { setR(L.el, 'bkprev', `<div class="prev bad">${T('Ce texte n’est pas une sauvegarde valide.')}</div>`); L.props.bk = null; return; }
    L.props.bk = st;
    setR(L.el, 'bkprev', bkPreviewHTML(mergePlan(S, st), st));
    const pv = $('[data-r="bkprev"]', L.el); if (pv && pv.scrollIntoView) pv.scrollIntoView({ block: 'start', behavior: 'smooth' });
  },
  /** Adds what is missing from the backup to the data (nothing else changes). */
  bkmerge(t, L) { bkMerge(L, 'keep', T('Sauvegarde ajoutée à tes données')); },
  /** Merges the backup into the data; its values win where both differ. */
  bkmergeb(t, L) { bkMerge(L, 'all', T('Sauvegarde fusionnée')); },
  /** Replaces all the data by the backup (touch twice to confirm; with undo). */
  bkapply(t, L) {
    if (!L.props.bk) return;
    armed(L, 'ap', t, T('Toucher encore pour confirmer'), async () => {
      const prev = clone(S), ok = await replaceState(L.props.bk);
      if (ok) { toast(T('Sauvegarde restaurée'), () => { replaceState(prev).then(r => { if (r) toast(T('Annulé')); }); }); closeLayer(L); }
    });
  }
});
