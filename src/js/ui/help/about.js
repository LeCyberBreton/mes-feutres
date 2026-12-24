/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « about »: version, licence, source code and way to the legal notice.
 */

/** Address of the licence text. */
const LICENSE_URL = 'https://www.gnu.org/licenses/agpl-3.0.html';

/** Address of the source code: the licence asks for it to be offered to the people who use the site. */
const SOURCE_URL = 'https://github.com/LeCyberBreton/mes-feutres';

/**
 * A row that opens another site in a new tab.
 * @param {string} href - the address
 * @param {string} icon - name of the icon
 * @param {string} title - first line
 * @param {string} sub - second line
 * @returns {string}
 */
const aboutLink = (href, icon, title, sub) => `<a class="abtn" href="${href}" target="_blank" rel="noopener noreferrer">${ic(icon)}<span><b>${title}</b><small>${sub}</small></span>${ic('next')}</a>`;

/** Layer kind "about": version and licence. */
KINDS.about = {
  draw(L) {
    L.sheet.innerHTML = head(T('À propos'), T('Mes feutres · version {0}', APP_VER)) + '<div class="sh-scroll"><div class="about">' +
      `<p><b>${T('Ton carnet de feutres de coloriage, et tes photos transformées en pages numérotées à colorier.')}</b></p>` +
      `<p>${T('Mes feutres est un logiciel libre et gratuit : tu peux l’utiliser, l’étudier, le modifier et le partager, selon les termes de la licence GNU AGPL v3. Il est fourni sans aucune garantie.')}</p>` +
      aboutLink(LICENSE_URL, 'book', T('Texte de la licence'), 'GNU Affero General Public License v3') +
      aboutLink(SOURCE_URL, 'link', T('Code source'), 'github.com') +
      `<button class="abtn" data-act="legal">${ic('info')}<span><b>${T('Mentions légales et données')}</b><small>${T('Éditeur, hébergeur, données et droits')}</small></span>${ic('next')}</button>` +
      `<p>${T('Pas de compte, pas de suivi, aucun service tiers : tes données restent sur cet appareil. Les pages A4 gardées avec un projet y restent aussi : elles ne sont pas dans la sauvegarde, pense à les enregistrer en PDF ou en SVG.')}</p>` +
      `<p class="fine">${T('Les marques citées (GuangNa, Flysea, Languo, Chen Rui…) appartiennent à leurs propriétaires. Ce projet est indépendant : il n’a aucun lien avec elles.')}</p>` +
      `<button class="btn ghost" data-act="tour">${ic('compass')} ${T('Visite guidée')}</button>` +
      '</div></div>';
  },
  update() { }
};
