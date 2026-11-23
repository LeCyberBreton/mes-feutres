/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The call to action and the strip of projects on the home screen.
 */

/**
 * The call to action, then the strip of projects, on the home screen.
 * @returns {string}
 */
function projHomeHTML() {
  if (ui.hq.trim()) return '';
  const list = pjAll();
  const file = '<input type="file" accept="image/*" data-in="pjfile" hidden>';
  if (!list.length) {
    return `<div class="pj-cta"><label class="pj-cl"><span class="pj-ci">${ic('camera')}</span><span class="pj-ct"><b>${T('Trouver les feutres d’un coloriage')}</b><small>${T('Prends en photo la palette de couleurs imprimée sur la page : l’appli cherche les feutres les plus proches dans tous tes coffrets.')}</small></span><span class="chev">${ic('next')}</span>${file}</label></div><div class="pj-cta"><button class="pj-cl" data-act="pa"><span class="pj-ci">${ic('palette')}</span><span class="pj-ct"><b>${T('Page A4 à colorier')}</b><small>${T('Transforme une photo en page numérotée à colorier, avec les feutres que tu as.')}</small></span><span class="chev">${ic('next')}</span></button></div>`;
  }
  const card = p => {
    const n = pjList(p).length, done = p.st === 1;
    return `<button class="pj-card" data-act="pj" data-id="${esc(p.id)}"><span class="pj-th">${p.t ? `<img src="${esc(p.t)}" alt="">` : ic('palette')}${done ? `<i class="pj-ok">${ic('check')}</i>` : ''}</span><b>${esc(pjName(p))}</b><small>${plural(n, T('couleur'), T('couleurs'))}</small></button>`;
  };
  return `<section class="pj-strip"><div class="pj-h"><h2>${T('Mes projets')}</h2><span class="pj-btns"><button class="pj-new" data-act="pa">${ic('palette')}${T('Page A4')}</button><label class="pj-new">${ic('camera')}${T('Nouveau')}${file}</label></span></div><div class="pj-scroll">${list.map(card).join('')}</div></section>`;
}
