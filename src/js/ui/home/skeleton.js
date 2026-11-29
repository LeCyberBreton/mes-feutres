/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The fixed structure of the home screen and the language button.
 */

/**
 * The fixed structure of the home screen: header, search, tiles, regions, the add button and the bottom bar.
 * @returns {string}
 */
const SKELETON = () => `
<header class="top">
  <div class="top-row">
    ${brandTitle()}
    <button class="ibtn" data-act="help" aria-label="${T('Notice d’utilisation')}">${ic('help')}</button>
  </div>
  <div class="statrow"><div class="stat" data-r="stat"></div>${langBtn()}</div>
</header>
<div class="homesearch"><label class="search">${ic('search')}<input type="search" data-in="hq" placeholder="${T('Numéro, couleur, note…')}" aria-label="${T('Rechercher coffrets et feutres')}" autocomplete="off" enterkeyhint="search"></label><button class="ibtn" data-act="find" aria-label="${T('Trouver par couleur')}">${ic('palette')}</button></div>
<div data-r="inst"></div>
<div data-r="tour"></div>
<div class="tiles" data-r="tiles"></div>
<div data-r="proj"></div>
<div data-r="bk"></div>
<main data-r="home"></main>
<button class="fab" data-act="newset" aria-label="${T('Ajouter un coffret')}">${ic('plus')}</button>
<button class="fab fab-pj" data-act="pjadd" aria-label="${T('Charger une image ou une photo')}">${ic('image')}<i class="fab-plus">${ic('plus')}</i></button>
${bbarHTML()}`;

/**
 * The language button: shows the current language and opens the FR / EN choice.
 * @returns {string}
 */
const langBtn = () => `<button class="langbtn" data-act="lang" aria-label="Langue · Language">${ic('globe')}<span>${LANG.toUpperCase()}</span></button>`;
