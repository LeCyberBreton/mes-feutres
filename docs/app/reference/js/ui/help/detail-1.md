# js / ui / help

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [help](index.md)

### `welcome.js`

First visit: starts the guided tour once.

- **`welcomed`** — True once the welcome (guided tour) was started in this session.
- **`maybeWelcome()`** — On the first visit, starts the guided tour (it can be replayed from ⋯ and from the guide).

### `legend.js`

The legend of the dots shown in the guide.

- **`legendHTML()`** → `string` — The legend of the dots shown in the guide.

### `sections.js`

Chooses the guide text for the current language. The public site holds neither guide in its page: the English one comes with en.js, the French one with guide-fr.js, loaded the first time the guide opens (and kept by the service worker for offline use).

- **`HELP_FR_URL`** — Address of the file of the French guide on the public site; "" when the guide is inside the page.
- **`helpSections()`** → `?Array<Array>` — The sections of the guide in the current language, or null while the French guide is not there yet.
- **`LOADS`** — The files of the public site being loaded or loaded (promises), so that each is asked for once.
- **`loadOnce(url)`** → `Promise<boolean>` — Loads a script of the public site.
  - `url` `string` — its address
- **`helpLoadFR()`** → `Promise<boolean>` — Loads the French guide on the public site.

### `text-fr.js`

The user guide in French: the three parts put together.

- **`helpSectionsFR()`** → `Array<Array>` — The sections of the guide, in French.

### `text-fr-start.js`

The user guide in French, part 1: the app, what is new, searching, stock and shopping list.

- **`helpStartFR()`** → `Array<Array>` — The first sections of the guide in French: the app, what is new, searching, the stock and the shopping list.

### `text-fr-tools.js`

The user guide in French, part 2: colours, photos, notes and export.

- **`helpToolsFR()`** → `Array<Array>` — The sections of the guide in French about colours: dot colours, the photo of a colouring page, notes, finding by colour and export.

### `text-fr-more.js`

The user guide in French, part 3: gestures, sets, backup and installation.

- **`helpMoreFR()`** → `Array<Array>` — The last sections of the guide in French: gestures, adding a set, backup and installation.

### `text-en.js`

The user guide in English: the three parts put together.

- **`helpSectionsEN()`** → `Array<Array>` — The sections of the guide, in English.

### `text-en-start.js`

The user guide in English, part 1: the app, what is new, searching, stock and shopping list.

- **`helpStartEN()`** → `Array<Array>` — The first sections of the guide in English: the app, what is new, searching, the stock and the shopping list.

### `text-en-tools.js`

The user guide in English, part 2: colours, photos, notes and export.

- **`helpToolsEN()`** → `Array<Array>` — The sections of the guide in English about colours: dot colours, the photo of a colouring page, notes, finding by colour and export.

### `text-en-more.js`

The user guide in English, part 3: gestures, sets, backup and installation.

- **`helpMoreEN()`** → `Array<Array>` — The last sections of the guide in English: gestures, adding a set, backup and installation.

### `about.js`

Layer kind « about »: version, licence, source code and way to the legal notice.

- **`LICENSE_URL`** — Address of the licence text.
- **`SOURCE_URL`** — Address of the source code: the licence asks for it to be offered to the people who use the site.
- **`aboutLink(href, icon, title, sub)`** → `string` — A row that opens another site in a new tab.
  - `href` `string` — the address
  - `icon` `string` — name of the icon
  - `title` `string` — first line
  - `sub` `string` — second line


[← index.md](index.md)
