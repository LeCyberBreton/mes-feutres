/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « film »: the video of a page (a question first, since it shows the solution, then the
 * making of it, then the file to share or to save).
 */

/**
 * What the sheet shows under the picture, at each step: ask, busy, done, fail.
 * @param {Object} p - props: step, can (the file can be shared), play
 * @returns {string}
 */
function filmHTML(p) {
  const btn = (act, cls, text, icon) => `<button class="btn${cls}" data-act="${act}">${icon ? ic(icon) : ''}${text}</button>`;
  if (p.step === 'busy') {
    return `<div class="pa-busy"><p>${T('Fabrication de la vidéo…')}</p><progress max="1" value="0"></progress><p class="hint2">${T('Reste dans l’appli jusqu’à la fin.')}</p></div>
      <div class="pjs-b">${btn('close', ' ghost', T('Interrompre'))}</div>`;
  }
  if (p.step === 'done') {
    return `<div class="pjs-b">${p.can ? btn('filmshare', '', T('Partager'), 'share') : ''}${btn('filmsave', p.can ? ' ghost' : '', T('Enregistrer la vidéo'), 'down')}
      ${btn('filmplay', ' ghost', p.play ? T('Arrêter') : T('Revoir'))}</div><p class="hint2">${T('La vidéo est faite sur ton téléphone ; rien n’est envoyé sans toi.')}</p>`;
  }
  if (p.step === 'fail') {
    return `<div class="pa-gate"><h3>${T('La vidéo n’a pas pu être fabriquée')}</h3><p>${T('Garde l’appli à l’écran pendant la fabrication. Si cela recommence, ce navigateur ne sait pas le faire : essaie avec un autre.')}</p></div>
      <div class="pjs-b">${btn('filmgo', '', T('Réessayer'))}${btn('close', ' ghost', T('Fermer'))}</div>`;
  }
  return `<div class="pa-gate"><p class="pa-emo" aria-hidden="true">🎬</p><h3>${T('Ta photo qui se colorie, en vidéo')}</h3>
    <p>${T('Douze secondes à partager : ta photo devient une page numérotée, puis se colorie feutre après feutre. Attention, la vidéo montre la solution.')}</p></div>
    <div class="pjs-b">${btn('filmgo', '', T('Fabriquer la vidéo'))}${btn('close', ' ghost', T('Non, je garde la surprise'))}</div>`;
}

/**
 * Makes the video, its frames shown as they come; closing the sheet stops the work.
 * @param {Layer} L - the sheet
 * @returns {Promise<void>}
 */
async function filmGo(L) {
  const p = L.props, show = o => { Object.assign(p, o); KINDS.film.update(L); };
  show({ step: 'busy' });
  try {
    if (!p.scene) { await new Promise(r => setTimeout(r, 50)); p.scene = await filmScene(p.res, p.photo); }      /* the bar shows first */
    if (!L.el.isConnected) return;
    p.scene.draw(0); p.scene.cv.setAttribute('role', 'img'); p.scene.cv.setAttribute('aria-label', T('Aperçu de la vidéo'));
    $('.fm-pv', L.el).replaceChildren(p.scene.cv);
    const blob = await filmEncode(p.scene, part => {       /* only the bar moves: a button drawn again would miss the touch */
      if (L.el.isConnected) $('progress', L.el).value = part;
      return L.el.isConnected;
    });
    if (blob && L.el.isConnected) show({ step: 'done', file: new File([blob], paFileName('mp4'), { type: 'video/mp4' }), can: filmCan() });
  } catch (e) { if (L.el.isConnected) { $('.fm-pv', L.el).replaceChildren(); show({ step: 'fail' }); } }
}

/**
 * Whether this browser can hand a video to the apps of the phone.
 * @returns {boolean}
 */
function filmCan() {
  try { return !!navigator.canShare && navigator.canShare({ files: [new File([''], 'x.mp4', { type: 'video/mp4' })] }); } catch (e) { return false; }
}

/**
 * Plays the video again in the sheet, from the frames themselves, until its end or the next touch.
 * @param {Layer} L - the sheet
 */
function filmPlay(L) {
  const p = L.props, from = performance.now(), run = p.play = p.play ? 0 : from, last = p.scene.frames - 1;
  const step = () => {
    if (!L.el.isConnected || p.play !== run) return;
    const i = Math.min(last, (performance.now() - from) / 1000 * FILM.fps | 0);
    p.scene.draw(i);
    if (i < last) requestAnimationFrame(step); else { p.play = 0; KINDS.film.update(L); }
  };
  if (run) step(); else p.scene.draw(last);
  KINDS.film.update(L);
}
