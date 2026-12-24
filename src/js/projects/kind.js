/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « proj » and the writers of the project.
 */

/** Layer kind "proj": a project (analysis screen, then photo, colours, shopping needs, notes). */
KINDS.proj = {
  draw(L) {
    L.sheet.classList.add('tall');
    if (L.props.busy) {
      L.sheet.innerHTML = `<div class="grab"></div><div class="sh-head"><div class="sh-title"><div class="tt"><h2>${T('Analyse de la photo…')}</h2><p>${T('Je repère les pastilles de couleur.')}</p></div>${closeBtn}</div></div><div class="pj-busy"><i class="spin"></i></div>`;
      return;
    }
    const p = pjGet(L.props.id); if (!p) { closeLayer(L); return; }
    L.sheet.innerHTML = `<div class="grab"></div><div class="sh-head"><div class="sh-title"><div class="tt"><h2 data-r="ptitle"></h2><p data-r="sub"></p></div>
      <button class="ibtn s" data-act="pjshare" aria-label="${esc(T('Partager en image'))}" title="${esc(T('Partager en image'))}">${ic('share')}</button><button class="ibtn s" data-act="pjmenu" aria-label="${esc(T('Plus d’actions'))}">${ic('more')}</button>${closeBtn}</div></div>
      <div class="pj-fix" data-r="pphoto"></div>
      <div class="sh-scroll"><div data-r="ppage"></div><div class="pj-sp" data-r="pcartup"></div><div class="pj-top"><span class="pj-tn" data-r="pthumb"></span><div class="pj-nm"><input type="text" class="pj-in" data-in="pjname" maxlength="80" autocomplete="off" aria-label="${esc(T('Nom du projet'))}" placeholder="${esc(T('Nom du projet'))}"><div class="seg" data-r="pst"></div></div></div>
        <div class="pj-sp" data-r="pread"></div>
        <h4 class="sec">${T('Feutres proposés')}</h4><div class="pj-fam" data-r="pfam"></div><p class="hint tight" data-r="phint"></p><div data-r="pprog"></div><div data-r="prows"></div>
        <div class="pj-sp" data-r="pcart"></div>
        <label class="field pj-notes"><span>${T('Notes')}</span><textarea data-in="pjnotes" rows="2" maxlength="2000" placeholder="${esc(T('Pour quel dessin, quelle technique…'))}"></textarea></label>
        <div class="pad"><button class="btn danger" data-act="pjdel">${T('Supprimer ce projet')}</button></div><div class="sp26"></div></div>`;
    const nm = $('[data-in="pjname"]', L.el); nm.value = p.n || '';
    if (L.props.fresh) { nm.classList.add('fresh'); nm.addEventListener('focus', () => nm.select(), { once: true }); }
    $('[data-in="pjnotes"]', L.el).value = p.no || '';
    this.update(L);
  },
  update(L) {
    if (L.props.busy) return;
    const p = pjGet(L.props.id); if (!p) { closeLayer(L); return; }
    const rows = pjRows(p), needs = pjNeeds(rows), hasPhoto = pjCanRead(p);
    setR(L.el, 'ptitle', esc(pjName(p)));
    setR(L.el, 'sub', plural(rows.length, T('couleur'), T('couleurs')) + (needs.length ? ' · ' + T('{0} à racheter', needs.length) : ''));
    setR(L.el, 'pthumb', hasPhoto || !p.t || p.a ? '' : `<button class="pj-tb" data-act="pjimg" aria-label="${esc(T('Agrandir la photo'))}"><img src="${esc(p.t)}" alt="">${ic('expand')}</button>`);
    setR(L.el, 'pfam', pjGammesHTML(p));
    setR(L.el, 'pst', [[0, T('En cours')], [1, T('Terminé')]].map(([v, l]) => `<button class="${(p.st | 0) === v ? 'on' : ''}" data-act="pjst" data-v="${v}">${l}</button>`).join(''));
    setR(L.el, 'pread', pjReadHTML(p, L));
    setR(L.el, 'phint', hasPhoto && !L.props.phHide ? esc(T('Touche la photo pour ajouter une couleur, ✕ pour en retirer.')) : '');
    setR(L.el, 'pprog', pjProgHTML(p, rows));
    setR(L.el, 'prows', rows.length ? pjDoneOrder(rows).map(r => pjRowHTML(r, L.props.hl === r.i)).join('') : `<p class="empty">${hasPhoto ? T('Aucune pastille repérée. Touche la photo, sur une pastille, pour en ajouter.') : T('Aucune couleur dans ce projet.')}</p>`);
    const up = !!(p.a && needs.length);                   /* a page project: what to buy comes first */
    setR(L.el, up ? 'pcartup' : 'pcart', pjCartHTML(rows)); setR(L.el, up ? 'pcart' : 'pcartup', '');
    if (p.a) paProjView(L, p); else pjPhoto(L, rows);
    const nm = $('[data-in="pjname"]', L.el); if (nm && document.activeElement !== nm && nm.value !== (p.n || '')) nm.value = p.n || '';
    awakeSync();
  },
  awake(L) { return !!(L.props.busy || (pjGet(L.props.id) || {}).a); },     /* a photo being read, or a page to colour */
  close(L) {                                              /* keep what was typed even if the field never lost focus */
    if (L.props.pg && L.props.pg.url) URL.revokeObjectURL(L.props.pg.url);
    const p = pjGet(L.props.id); if (!p) return;
    const n = $('[data-in="pjname"]', L.el), o = $('[data-in="pjnotes"]', L.el), patch = {};
    if (n && n.value.trim() !== (p.n || '')) patch.n = n.value.trim().slice(0, 80);
    if (o && o.value !== (p.no || '')) patch.no = o.value.slice(0, 2000);
    if (Object.keys(patch).length) change({ j: { [p.id]: patch } });
  }
};

/**
 * Changes a project, with an undo message when one is given.
 * @param {string} id - project id
 * @param {Object} patch - fields of the project
 * @param {string} [msg] - message (none: no undo)
 */
function pjPatch(id, patch, msg) { const p = pjGet(id); if (!p) return; const x = { j: { [p.id]: patch } }; if (msg) changeU(x, msg); else change(x); }

/**
 * Changes the open project.
 * @param {Layer} L - the sheet of the project
 * @param {Object} patch - fields of the project
 * @param {string} [msg] - message (none: no undo)
 */
function pjSet(L, patch, msg) { pjPatch(L.props.id, patch, msg); }

/**
 * The project as text to copy.
 * @param {Object} p - the project
 * @param {Array} rows - rows from pjRows()
 * @param {boolean} only - only what has to be bought
 * @returns {string}
 */
function pjText(p, rows, only) {
  const lines = (only ? pjNeeds(rows) : rows.map(r => r.use && r.use.m).filter(Boolean)).map(mLabel);
  const seen = new Set(), uniq = lines.filter(l => !seen.has(l) && seen.add(l));
  return (only ? T('À racheter pour « {0} » :', pjName(p)) : T('Feutres pour « {0} » :', pjName(p))) + '\n' + (uniq.length ? uniq.join('\n') : '–');
}
