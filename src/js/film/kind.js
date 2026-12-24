/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The sheet « film » and its buttons put in place: when the page starts, or when video.js arrives.
 */

/** Layer kind "film": props res (the result of the page) and photo. The page under it keeps the screen on. */
KINDS.film = {
  draw(L) {
    L.sheet.classList.add('tall'); L.props.step = 'ask';
    L.sheet.innerHTML = head(T('Vidéo du coloriage'), '') + '<div class="sh-scroll"><div class="fm-pv"></div><div data-r="body"></div></div>';
    this.update(L);
  },
  update(L) { setR(L.el, 'body', filmHTML(L.props)); }
};

Object.assign(ACT, {
  /** Makes the video. */
  filmgo(t, L) { filmGo(L); },
  /** Plays the video again, or stops it on its last picture. */
  filmplay(t, L) { filmPlay(L); },
  /** Saves the video as an MP4 file. */
  filmsave(t, L) { deliver(L.props.file.name, 'video/mp4', L.props.file); },
  /** Hands the video to the apps of the phone (or saves it where they cannot take it). */
  async filmshare(t, L) {
    try { await navigator.share({ files: [L.props.file], title: T('Mes feutres') }); } catch (e) { if (!(e && e.name === 'AbortError')) ACT.filmsave(t, L); }
  }
});
