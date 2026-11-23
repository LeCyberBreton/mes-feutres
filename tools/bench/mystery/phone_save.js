/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Phone benchmark page: save a generated file, copy the text result, show the photo.
 */

/**
 * Save a file. Inside the Claude viewer the `downloads` capability asks the person first;
 * in a normal browser a plain download link is used.
 * @param {string} name file name with extension (.svg or .pdf)
 * @param {string|Uint8Array} data file content
 * @returns {Promise<void>} resolves when the save was handled
 */
async function phSave(name, data) {
  const c = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
  if (c) {
    try {
      await c.save({ filename: name, data });
    } catch (e) {
      if (!e || e.code !== 'declined') {
        phEl('prog').textContent = 'Enregistrement impossible : ' + ((e && e.message) || e);
      }
    }
    return;
  }
  const type = /\.pdf$/.test(name) ? 'application/pdf' : 'image/svg+xml';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.click();
}

/**
 * Show the photo that will be used (the demo photo, or the file just picked).
 */
function phPick() {
  const f = phEl('file').files[0], img = phEl('thumb');
  if (f) {
    img.src = URL.createObjectURL(f);
    phEl('picnote').textContent = f.name + ' (' + Math.round(f.size / 1024) + ' Ko)';
  } else {
    img.src = 'data:image/jpeg;base64,' + PH_DEMO_B64;
    phEl('picnote').textContent = 'Photo de démonstration (tasse de café, domaine public). ' +
      'Choisis la tienne pour mesurer un cas réel.';
  }
}

/**
 * Copy the text result (clipboard when allowed, otherwise it stays selected for a manual copy).
 */
function phCopy() {
  const box = phEl('sum');
  box.select();
  try {
    navigator.clipboard.writeText(box.value).then(() => {
      phEl('prog').textContent = 'Résultat copié.';
    }, () => {});
  } catch (e) { /* selection is enough */ }
}
