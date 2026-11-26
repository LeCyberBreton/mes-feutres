/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Theme: neon, light or automatic.
 */

/** localStorage key of the theme. */
const THEME_KEY = 'feutres-theme';

/**
 * The chosen theme: "light" (default), "neon" or "auto".
 * @returns {string}
 */
const getTheme = () => { const t = lsGet(THEME_KEY); return t === 'neon' || t === 'auto' ? t : 'light'; };      /* nothing chosen yet: Clair */

/**
 * True when the phone is set to a dark appearance.
 * @returns {boolean}
 */
const sysDark = () => !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);

/** Browser bar colour of each theme. */
const THEME_BG = { neon: '#000000', light: '#FBF6F1' };

/** Applies the chosen theme to the page (data-theme and the browser bar colour). */
function applyTheme() {
  const t = getTheme(), k = t === 'auto' ? (sysDark() ? 'neon' : 'light') : t;
  document.documentElement.setAttribute('data-theme', k);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.removeAttribute('media'); m.setAttribute('content', THEME_BG[k]); });
}

/**
 * Remembers a theme for this device and applies it.
 * @param {string} t - "neon", "light" or "auto"
 */
function setTheme(t) { lsSet(THEME_KEY, t); applyTheme(); }

/**
 * The name of a theme, as the theme menu shows it.
 * @param {string} t - "neon", "light" or "auto"
 * @returns {string}
 */
const themeLabel = t => (t === 'neon' ? T('Néon : noir et couleurs fluo') : t === 'auto' ? T('Automatique (comme le téléphone)') : T('Clair'));

/** Opens the theme menu. */
function openThemeMenu() {
  const t = getTheme(), mark = k => (t === k ? 'check' : 'blank');
  openMenu([
    { t: themeLabel('neon'), i: mark('neon'), fn: () => setTheme('neon') },
    { t: themeLabel('light'), i: mark('light'), fn: () => setTheme('light') },
    { t: themeLabel('auto'), i: mark('auto'), fn: () => setTheme('auto') }
  ], T('Thème'));
}
