# js / i18n

[Reference](../../index.md) › [js](../index.md) › [i18n](index.md)

### `lang.js`

Current language (fr | en): read from the device, otherwise from the browser language.

- **`LANG_KEY`** — localStorage key of the interface language.
- **`TITLE0`** — The French page title, used as the translation key of the document title.
- **`LANG`** — Current interface language: "fr" or "en".
- **`detectLang()`** → `string` — Reads the language chosen on this device; without a choice, French browsers get French and all others English.
- **`EN`** — English translations keyed by the French sentence: filled in at build time (inline), or by the file en.js that the public site loads for English readers (window.__EN).
- **`EN_URL`** — Address of the file of English translations on the public site; "" when they are inside the page.
- **`loadEnglish(done)`** — Loads the English translations when the page does not hold them (the public site, read in French so far).
  - `done` `function(): void` — called once they are there

### `translate.js`

T() turns a French sentence into the current language; applyLang() updates the page title and the <html lang>.

- **`T(k, a)`** → `string` — Translates a French sentence into the current language and fills its {0}, {1}… placeholders.
  - `k` `string` — the French sentence (also the lookup key)
  - `a` `...*` — values for {0}, {1}…
- **`applyLang()`** — Sets <html lang>, the page title and the iOS home-screen title for the current language.


[← index.md](index.md)
