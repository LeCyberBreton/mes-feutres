/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « marker ».
 */

/**
 * Layer kind "marker": stock, favourite, colour, note and nearby colours of one marker. update()
 * redraws it.
 */
KINDS.marker = {
  draw(L) {
    const m = markerOf(L);
    if (!m) { closeLayer(L); return; }
    if (!$('[data-r="mka"]', L.sheet)) L.sheet.innerHTML = '<div class="grab"></div><div class="sh-scroll"><div data-r="mka"></div><div data-r="mko"></div><div data-r="mkn"></div><div data-r="mkb"></div></div>';
    const moved = L.props.shown !== m.key;
    L.props.shown = m.key;
    const set = m.set, P = set.product, i = set.list.indexOf(m.num), c = m.color, cn = c ? colorName(c) : '';
    const own = isHex(S.c[m.key]);
    const src = own ? T('Modifiée par toi') : (set.colors[m.num] ? (set.est.has(m.num) ? T('Couleur estimée — à vérifier') : (set.src || T('Couleur relevée à l’écran (approx.)'))) : T('Non définie — touche pour choisir'));
    setR(L.sheet, 'mka', `
    <div class="mk-top">
      <span class="dot${c ? ccs(c) : ' unk'}${m.o ? ' out' : ''}">${numHTML(m.num)}</span>
      <div class="mkt"><h3>${esc(P.brand)} ${esc(m.num)}</h3><p>${T('Dans le coffret {0}', esc(setShort(set)))}</p>
        <p class="sm">${m.o ? `<span class="tag">${T('Épuisé')}</span>` : ''}${T('n° {0} sur {1}', i + 1, set.list.length)}${cn ? ' · ' + esc(cn) : ''}</p></div>
      ${closeBtn}
    </div>
    <div class="cardbox">
      <div class="rowx"><span class="ico res">${ic('layers')}</span><span class="lbl">${T('En réserve')}</span>
        <div class="stepper"><button data-act="adj" data-d="-1" aria-label="${T('Retirer un feutre de la réserve')}"${m.r < 1 ? ' disabled' : ''}>${ic('minus')}</button><output>${m.r}</output><button data-act="adj" data-d="1" aria-label="${T('Ajouter un feutre à la réserve')}"${m.r > 98 ? ' disabled' : ''}>${ic('plus')}</button></div></div>
      <div class="rowx"><span class="ico buy">${ic('bag')}</span><span class="lbl">${T('Acheter plus tard')}</span>
        <button class="sw" role="switch" aria-checked="${m.b ? 'true' : 'false'}" aria-label="${T('Acheter plus tard')}" data-act="buy"></button></div>
      <div class="rowx"><span class="ico fav">${ic('star', m.fav ? 'fill' : '')}</span><span class="lbl">${T('Favori')}</span>
        <button class="sw" role="switch" aria-checked="${m.fav ? 'true' : 'false'}" aria-label="${T('Favori')}" data-act="fav"></button></div>
      <button class="rowx" data-act="color"><span class="ico sw8${ccs(c)}"></span><span class="lbl">${T('Couleur')}<small>${esc(src)}</small></span><span class="chev">${ic('next')}</span></button>
    </div>
    <div class="pad">${m.o ? `<button class="btn teal" data-act="unout">${T('Je l’ai de nouveau')}</button>` : `<button class="btn out" data-act="out">${T('Je ne l’ai plus')}</button>`}</div>`);
    if (moved || !$('[data-in="note"]', L.sheet)) setR(L.sheet, 'mkn', noteHTML(m));
    else { const ta = $('[data-in="note"]', L.sheet); if (ta && document.activeElement !== ta && ta.value !== m.note) ta.value = m.note; }
    supSectionDraw(L, m);
    setR(L.sheet, 'mkb', `${nearHTML(m)}
    <div class="navrow"><button data-act="mnav" data-d="-1"${i < 1 ? ' disabled' : ''}>${ic('back')}${T('Précédent')}</button><button data-act="mnav" data-d="1"${i >= set.list.length - 1 ? ' disabled' : ''}>${T('Suivant')}${ic('next')}</button></div>
    <div class="pad"><button class="btn danger" data-act="rmnum">${T('Retirer ce numéro du coffret')}</button></div><div class="sp16"></div>`);
    if (moved) { const sc = $('.sh-scroll', L.sheet); if (sc) sc.scrollTop = 0; }
  },
  update(L) { this.draw(L); },
  close() { noteFlush(); }
};
