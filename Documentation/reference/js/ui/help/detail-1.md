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
- **`helpFrWait`** — The French guide as it is loading (a promise), so that it is asked for once.
- **`helpSections()`** → `?Array<Array>` — The sections of the guide in the current language, or null while the French guide is not there yet.
- **`helpLoadFR()`** → `Promise<boolean>` — Loads the French guide on the public site.

### `text-fr.js`

The user guide in French: the three parts put together.

- **`helpSectionsFR(local)`** → `Array<Array>` — The sections of the guide, in French.
  - `local` `boolean` — true when the data stays on this device

### `text-fr-start.js`

The user guide in French, part 1: the app, what is new, searching, stock and shopping list.

- **`helpStartFR(local)`** → `Array<Array>` — The first sections of the guide in French: the app, what is new, searching, the stock and the shopping list.
  - `local` `boolean` — true when the data stays on this device

### `text-fr-tools.js`

The user guide in French, part 2: colours, photos, notes and export.

- **`helpToolsFR()`** → `Array<Array>` — The sections of the guide in French about colours: dot colours, the photo of a colouring page, notes, finding by colour and export.

### `text-fr-more.js`

The user guide in French, part 3: gestures, sets, backup and installation.

- **`helpMoreFR(local)`** → `Array<Array>` — The last sections of the guide in French: gestures, adding a set, backup and installation.
  - `local` `boolean` — true when the data stays on this device

### `text-en.js`

The user guide in English: the three parts put together.

- **`helpSectionsEN(local)`** → `Array<Array>` — The sections of the guide, in English.
  - `local` `boolean` — true when the data stays on this device

### `text-en-start.js`

The user guide in English, part 1: the app, what is new, searching, stock and shopping list.

- **`helpStartEN(local)`** → `Array<Array>` — The first sections of the guide in English: the app, what is new, searching, the stock and the shopping list.
  - `local` `boolean` — true when the data stays on this device

### `text-en-tools.js`

The user guide in English, part 2: colours, photos, notes and export.

- **`helpToolsEN()`** → `Array<Array>` — The sections of the guide in English about colours: dot colours, the photo of a colouring page, notes, finding by colour and export.

### `text-en-more.js`

The user guide in English, part 3: gestures, sets, backup and installation.

- **`helpMoreEN(local)`** → `Array<Array>` — The last sections of the guide in English: gestures, adding a set, backup and installation.
  - `local` `boolean` — true when the data stays on this device

### `about.js`

Layer kind « about »: version, licence and source code links.

- **`REPO_URL`** — Address of the source code.
- **`LICENSE_URL`** — Address of the licence text.
- **`changesUrl()`** — Address of the list of changes, in the language of the page.


[← index.md](index.md)
