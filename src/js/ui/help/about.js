/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « about »: version, licence and source code links.
 */

/** Address of the source code. */
const REPO_URL = 'https://github.com/LeCyberBreton/mes-feutres';

/** Address of the licence text. */
const LICENSE_URL = 'https://www.gnu.org/licenses/agpl-3.0.html';

/** Address of the list of changes, in the language of the page. */
const changesUrl = () => REPO_URL + '/blob/main/' + (LANG === 'en' ? 'CHANGELOG.md' : 'CHANGELOG.fr.md');

/** Layer kind "about": version, licence and source code. */
KINDS.about = {
  draw(L) {
    const local = STANDALONE || mode === 'local';
    const link = (href, ic_, b, s) => `<a class="abtn" href="${href}" target="_blank" rel="noopener noreferrer">${ic(ic_)}<span><b>${b}</b><small>${s}</small></span>${ic('next')}</a>`;
    L.sheet.innerHTML = head(T('À propos'), T('Mes feutres · version {0}', APP_VER)) + '<div class="sh-scroll"><div class="about">' +
      `<p><b>${T('Ton carnet de feutres de coloriage, et tes photos transformées en pages numérotées à colorier.')}</b></p>` +
      `<p>${T('Mes feutres est un logiciel libre et gratuit : tu peux l’utiliser, l’étudier, le modifier et le partager, selon les termes de la licence GNU AGPL v3. Il est fourni sans aucune garantie.')}</p>` +
      link(REPO_URL, 'link', T('Code source'), 'github.com/LeCyberBreton/mes-feutres') +
      link(changesUrl(), 'spark', T('Notes de version'), T('Ce que chaque version a changé')) +
      link(REPO_URL + '/issues', 'help', T('Signaler un problème'), T('Une idée, une couleur à corriger, un bug')) +
      link(LICENSE_URL, 'book', T('Texte de la licence'), 'GNU Affero General Public License v3') +
      `<p>${local ? T('Pas de compte, pas de suivi, aucun service tiers : tes données restent sur cet appareil. Les pages A4 gardées avec un projet y restent aussi : elles ne sont pas dans la sauvegarde, pense à les enregistrer en PDF ou en SVG.') : T('Tes données sont enregistrées dans ton espace Claude.')}</p>` +
      `<p class="fine">${T('Les marques citées (GuangNa, Flysea, Languo, Chen Rui…) appartiennent à leurs propriétaires. Ce projet est indépendant : il n’a aucun lien avec elles.')}</p>` +
      `<button class="btn ghost" data-act="tour">${ic('compass')} ${T('Visite guidée')}</button>` +
      '</div></div>';
  },
  update() { }
};
