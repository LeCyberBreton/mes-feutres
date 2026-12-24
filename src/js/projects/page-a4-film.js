/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère » : the button of the video on the result. The code of the video (folder film/) is not in
 * the public page: it comes with video.js, the first time it is asked for (then kept for offline use).
 */

/** Address of the file of the video on the public site; "" when its code is inside the page. */
const PA_FILM_URL = /*FILMURL*/''/*END*/;

/**
 * The button of the video, "" where the browser cannot encode one or while the page is not final.
 * @param {Object} p - the props of the sheet « pa »
 * @returns {string} HTML
 */
const paFilmHTML = p => typeof VideoEncoder === 'function' && p.img && p.res.sol && !p.retune && !paNeedSplit(p)
  ? `<button class="pillbtn" data-act="pafilm">${ic('film')}${T('Vidéo')}</button>` : '';

Object.assign(ACT, {
  /** Opens the sheet of the video, its code loaded first on the public site. */
  async pafilm(t, L) {
    if (!KINDS.film) await loadOnce(PA_FILM_URL);
    if (!KINDS.film && window.__FILM) window.__FILM({ T, $, KINDS, ACT, head, setR, ic, plural, deliver, paFileName });
    if (!KINDS.film) { toast(T('La vidéo demande une connexion la première fois')); return; }
    if (layers[layers.length - 1] === L && L.props.step === 'done') openLayer('film', { res: L.props.res, photo: L.props.img });
  }
});
