/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The button of the Projets page: a picture is chosen first, then what to make of it (find the markers
 * of a printed colour chart, or a numbered A4 page to colour).
 */

/**
 * One choice of the sheet: icon, title, what it does.
 * @param {string} act - the action
 * @param {string} icon - name of the icon
 * @param {string} title - the choice
 * @param {string} text - what it does
 * @returns {string}
 */
const pjnChoice = (act, icon, title, text) => `<div class="pj-cta"><button class="pj-cl" data-act="${act}"><span class="pj-ci">${ic(icon)}</span><span class="pj-ct"><b>${title}</b><small>${text}</small></span><span class="chev">${ic('next')}</span></button></div>`;

/** Layer kind "pjnew": the chosen picture and the two things the app can make of it (props: file). */
KINDS.pjnew = {
  draw(L) {
    L.props.url = URL.createObjectURL(L.props.file);
    L.sheet.innerHTML = head(T('Que faire de cette image ?'), '') + '<div class="sh-scroll">' +
      `<div class="pjn-img"><img src="${esc(L.props.url)}" alt="${esc(T('Image choisie'))}"></div>` +
      pjnChoice('pjnfind', 'camera', T('Trouver les feutres d’un coloriage'), T('Prends en photo la palette de couleurs imprimée sur la page : l’appli cherche les feutres les plus proches dans tous tes coffrets.')) +
      pjnChoice('pjnpa', 'palette', T('Page A4 à colorier'), T('Transforme une photo en page numérotée à colorier, avec les feutres que tu as.')) +
      '<div class="pad"></div></div>';
  },
  update() {},
  close(L) { if (L.props.url) URL.revokeObjectURL(L.props.url); L.props.url = ''; }
};

Object.assign(ACT, {
  /** The picture is a printed colour chart: its markers are looked for (a new project). */
  pjnfind(t, L) { const f = L.props.file; closeLayer(L); pjStart(f); },
  /** The picture becomes an A4 page to colour: the sheet opens with the picture already given. */
  pjnpa(t, L) {
    const f = L.props.file;
    closeLayer(L);
    if (!pjKinds().length) { toast(T('Ajoute d’abord des feutres avec une couleur connue')); return; }
    paLoad(f, openLayer('pa', {}));
  }
});
