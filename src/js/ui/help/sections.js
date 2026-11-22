/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Chooses the guide text for the current language.
 */

/**
 * The sections of the guide in the current language.
 * @returns {Array<Array>} [icon, title, html, open?]
 */
function helpSections() {
  const local = STANDALONE || mode === 'local';
  return LANG === 'en' ? helpSectionsEN(local) : helpSectionsFR(local);
}
