/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file deliver(): hands a file to the person (Claude download, share sheet or plain download).
 */

/**
 * Hands a file to the person: the Claude download (artifact), the share sheet (phone) or a plain
 * download.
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
  try {
    const f = new File([data], name, { type: mime });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: name }); toast(T('Fichier envoyé ✓')); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type: mime })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast(T('Fichier enregistré')); return;
  } catch (e) { /* fall through */ }
  //#END
  toast(T('Téléchargement indisponible ici'));
}
