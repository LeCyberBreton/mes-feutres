/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « marker ».
 */

/**
 * Layer kind "marker": the large colour, the stock and what to buy; the rest (favourite, colour, suppliers, note,
 * nearby colours) is folded under « Plus » (props.more). update() redraws it.
 */
KINDS.marker = {
  draw(L) {
    const m = markerOf(L);
    if (!m) { closeLayer(L); return; }
    if (!$('[data-r="mka"]', L.sheet)) L.sheet.innerHTML = '<div class="grab"></div><div class="sh-scroll">' + ['mka', 'mkm', 'mkr', 'mkp'].map(r => `<div data-r="${r}"></div>`).join('') +
      '<div class="mk-more">' + ['mkf', 'mko', 'mkn', 'mkb'].map(r => `<div data-r="${r}"></div>`).join('') + '</div><div data-r="mkv"></div></div>';
    const moved = L.props.shown !== m.key, list = m.set.list, i = list.indexOf(m.num);
    L.props.shown = m.key;
    setR(L.sheet, 'mka', mkTopHTML(m));
    setR(L.sheet, 'mkm', mkMainHTML(m));
    setR(L.sheet, 'mkr', m.o ? nearHTML(m) : '');                    /* out of stock: what can replace it is never folded */
    setR(L.sheet, 'mkp', mkMoreHTML(!!L.props.more));
    $('.mk-more', L.sheet).hidden = !L.props.more;
    setR(L.sheet, 'mkf', mkRowsHTML(m));
    if (moved || !$('[data-in="note"]', L.sheet)) setR(L.sheet, 'mkn', noteHTML(m));
    else { const ta = $('[data-in="note"]', L.sheet); if (ta && document.activeElement !== ta && ta.value !== m.note) ta.value = m.note; }
    supSectionDraw(L, m);
    setR(L.sheet, 'mkb', `${m.o ? '' : nearHTML(m)}<div class="pad"><button class="btn danger" data-act="rmnum">${T('Retirer ce numéro du coffret')}</button></div>`);
    setR(L.sheet, 'mkv', `<div class="navrow"><button data-act="mnav" data-d="-1"${i < 1 ? ' disabled' : ''}>${ic('back')}${T('Précédent')}</button><span>${T('n° {0} sur {1}', i + 1, list.length)}</span><button data-act="mnav" data-d="1"${i >= list.length - 1 ? ' disabled' : ''}>${T('Suivant')}${ic('next')}</button></div>`);
    if (moved) { const sc = $('.sh-scroll', L.sheet); if (sc) sc.scrollTop = 0; }
  },
  update(L) { this.draw(L); },
  close() { noteFlush(); }
};
