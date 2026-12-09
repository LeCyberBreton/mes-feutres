/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « help »: the guide, or a short wait while the public site brings the French guide.
 */

/** Layer kind "help": the user guide. */
KINDS.help = {
  draw(L) {
    L.sheet.classList.add('tall');
    const secs = helpSections();
    if (!secs) helpLoadFR().then(ok => { if (!L.el.isConnected) return; if (ok) this.draw(L); else setR(L.el, 'hpwait', esc(T('L’aide demande une connexion la première fois.'))); });
    L.sheet.innerHTML = head(T('Notice d’utilisation'), T('Mes feutres — mode d’emploi'), langBtn()) + '<div class="sh-scroll">' +
      `<button class="hptour" data-act="tour">${ic('compass')}<span><b>${T('Visite guidée')}</b><small>${T('Découvre l’appli pas à pas, en une minute.')}</small></span>${ic('next')}</button>` +
      (secs ? secs.map(([i, t, b, open]) => `<details class="hp"${open ? ' open' : ''}><summary>${ic(i)}<span>${esc(t)}</span></summary><div class="hp-body">${b}</div></details>`).join('')
        : `<p class="hint2" data-r="hpwait">${T('Chargement de l’aide…')}</p>`) +
      `<button class="ver" data-act="about">${T('Mes feutres · version {0}', APP_VER)} · ${T('À propos et licence')}</button></div>`;
  },
  update() { }
};
