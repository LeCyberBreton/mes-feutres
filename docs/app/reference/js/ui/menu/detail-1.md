# js / ui / menu

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [menu](index.md)

### `kind.js`

Layer kind « menu » and openMenu().

- **`openMenu(items, title)`** — Opens a menu sheet.
  - `items` `Array<Object>` — menu items { t: text, s: sub-text, k: kind, i: icon, c: colour, dg: danger, fn: action }, or { h: heading of a group }
  - `title` `string` — heading

### `language.js`

Switching the interface language.

- **`setLang(l)`** — Switches the interface language; the choice is remembered on this device.
  - `l` `string` — "fr" or "en"
- **`openLangMenu()`** — Opens the FR / EN choice.

### `theme.js`

Theme: neon, light or automatic.

- **`THEME_KEY`** — localStorage key of the theme.
- **`getTheme()`** → `string` — The chosen theme: "light" (default), "neon" or "auto".
- **`sysDark()`** → `boolean` — True when the phone is set to a dark appearance.
- **`THEME_BG`** — Browser bar colour of each theme.
- **`applyTheme()`** — Applies the chosen theme to the page (data-theme and the browser bar colour).
- **`setTheme(t)`** — Remembers a theme for this device and applies it.
  - `t` `string` — "neon", "light" or "auto"
- **`themeLabel(t)`** → `string` — The name of a theme, as the theme menu shows it.
  - `t` `string` — "neon", "light" or "auto"
- **`openThemeMenu()`** — Opens the theme menu.

### `size.js`

Display of the texts and buttons: Normal or Grand, kept on this device.

- **`SIZE_KEY`** — localStorage key of the display.
- **`getSize()`** → `string` — The chosen display (Normal until the person chooses).
- **`applySize()`** — Applies the chosen display to the page (data-size).
- **`setSize(z)`** — Saves and applies a display.
  - `z` `string` — "normal" or "big"
- **`sizeLabel(z)`** → `string` — Name of a display.
  - `z` `string` — "normal" or "big"
- **`openSizeMenu()`** — Opens the choice of the display.
- **`sizeSegHTML()`** → `string` — The two displays as a pair of buttons (first step of the guided tour).

### `quick.js`

The menu opened by a long press on a dot.

- **`quickMenu(t)`** — The menu of a long press on a dot: reserve +1 / −1, épuisé, shopping list, favourite, open the card.
  - `t` `Element` — the dot button


[← index.md](index.md)
