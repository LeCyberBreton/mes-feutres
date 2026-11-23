/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file deliver(): hands a file to the person (Claude download, plain download or, on an iPhone or an
 * iPad, the share sheet).
 */

/**
 * Whether the share sheet should come before a plain download: only on an iPhone or an iPad, where a
 * download link opens a preview (and does nothing in an installed app) while the share sheet offers
 * « Enregistrer dans Fichiers ». Elsewhere, and above all on Android, the share sheet often has no way
 * to save the file on the device: a plain download is what keeps it.
 * @param {{userAgent?: string, platform?: string, maxTouchPoints?: number}} nav - navigator
 * @returns {boolean}
 */
const dlShareFirst = nav => {
  const ua = String((nav && nav.userAgent) || '');
  return /iPad|iPhone|iPod/.test(ua) || (!!nav && nav.platform === 'MacIntel' && (nav.maxTouchPoints | 0) > 1);
};

/**
 * Hands a file to the person: the Claude download (artifact), otherwise a plain download (the share
 * sheet first on an iPhone or an iPad, see dlShareFirst).
 * @param {string} name - file name
 * @param {string} mime - MIME type
 * @param {string|Uint8Array} data - the content
 * @returns {Promise<void>}
 */
async function deliver(name, mime, data) {
  if (DL) {
    try { await DL.save({ filename: name, data }); toast(T('Fichier enregistré')); }
    catch (e) { if (!(e && e.code === 'declined')) toast(T('Téléchargement impossible ici')); }
    return;
  }
  //#STANDALONE
  if (dlShareFirst(navigator)) {
    try {
      const f = new File([data], name, { type: mime });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: name }); toast(T('Fichier envoyé ✓')); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type: mime })); a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);    /* a phone may start the download late */
    toast(T('Téléchargement lancé : {0}', name)); return;
  } catch (e) { /* fall through */ }
  //#END
  toast(T('Téléchargement indisponible ici'));
}
