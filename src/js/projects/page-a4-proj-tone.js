/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The tone of the lines of a page project, changed after it was saved: the project keeps the tone
 * (`ik`), and the page kept on the device (SVG, PDF, solution) and the thumbnail follow it, also after
 * « Annuler ». Pages made before 2.35 keep their black lines.
 */

/**
 * The tone swatches above the page of a project ("" while the page is read or when it is elsewhere), or
 * the line that says why the tone cannot change.
 * @param {Object} p - the project
 * @param {?(Object|number)} pg - the page kept on the device
 * @returns {string} HTML
 */
function paProjToneHTML(p, pg) {
  if (!pg || !pg.url) return '';
  if (!pg.can) return `<p class="hint2 pa-told">${T('Traits en noir : page créée avant la version 2.35.')}</p>`;
  return paToneHTML(p.ik || paToneOfHex(mysToneOf(pg.svg)), 'pjtone');
}

/**
 * Brings the page kept on the device to the tone of its project: SVG, PDF and solution rewritten (same
 * PDF length), kept again; the thumbnail is made again once the page is shown (pg.thumb).
 * @param {Layer} L - the sheet « proj »
 * @param {Object} p - the project
 */
function paProjToneSync(L, p) {
  const pg = L.props.pg; if (!pg || !pg.url || !pg.can || !p.ik) return;
  const hex = paToneHex(p.ik); if (mysToneOf(pg.svg) === hex) return;
  pg.svg = mysToneSvg(pg.svg, hex); pg.pdf = mysTonePdf(pg.pdf, hex); if (pg.sol) pg.sol = mysToneSvg(pg.sol, hex);
  URL.revokeObjectURL(pg.url); pg.url = URL.createObjectURL(new Blob([pg.svg], { type: 'image/svg+xml' }));
  paKeepPut(p.id, pg); pg.thumb = true;
}

/**
 * Makes the thumbnail of the project again from the page shown, once it is drawn (after a change of tone).
 * @param {Layer} L - the sheet « proj »
 * @param {Object} p - the project
 */
function paProjThumb(L, p) {
  const pg = L.props.pg, img = $('[data-r="ppage"] .pa-pg', L.el); if (!pg || !pg.thumb || !img) return;
  pg.thumb = false;
  img.decode().then(() => {
    if (!L.el.isConnected) return;
    const t = paPageThumb(L), cur = pjGet(p.id);
    if (t && cur && t !== cur.t && JSON.stringify(S).length - (cur.t || '').length + t.length < 800000) change({ j: { [p.id]: { t } } });
  }).catch(() => { });
}

Object.assign(ACT, {
  /** Chooses the tone of the lines of the page of the open project (can be undone; kept for the next pages). */
  pjtone(t, L) {
    const p = pjGet(L.props.id), k = paToneKey(t.dataset.v); if (!p || p.ik === k) return;
    paToneSet(k); changeU({ j: { [p.id]: { ik: k } } }, T('Traits : {0}', paToneName(k).toLowerCase()));
  }
});
