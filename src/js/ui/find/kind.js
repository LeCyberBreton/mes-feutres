/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « find ».
 */

/** Layer kind "find": choose a colour and see the closest markers of every set. */
KINDS.find = {
  draw(L) {
    L.sheet.classList.add('tall');
    L.props.tab = L.props.tab || (L.props.hex ? 'fine' : 'pal');
    L.props.hsl = L.props.hex ? hexHsl(L.props.hex) : [20, 55, 60];
    L.sheet.innerHTML = head(T('Trouver par couleur'), T('Les feutres de ta collection les plus proches d’une couleur')) +
      '<div class="sh-scroll">' + edHTML(L, '<div data-r="fres"></div>') + '<div class="sp16"></div></div>';
    if (L.props.tab === 'photo') phRender(L);
    edPaint(L);
  },
  update(L) { findResults(L); }
};
