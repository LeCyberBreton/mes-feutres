# js / ui / help

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [help](index.md)

Help: first-visit welcome, legend, the user guide (FR / EN) the about sheet and the legal notice.

## Files

- [`welcome.js`](detail-1.md) — First visit: starts the guided tour once.
- [`legend.js`](detail-1.md) — The legend of the dots shown in the guide.
- [`sections.js`](detail-1.md) — Chooses the guide text for the current language. The public site holds neither guide in its page: the English one comes with en.js, the French one with guide-fr.js, loaded the first time the guide opens (and kept by the service worker for offline use).
- [`text-fr.js`](detail-1.md) — The user guide in French: the three parts put together.
- [`text-fr-start.js`](detail-1.md) — The user guide in French, part 1: the app, what is new, searching, stock and shopping list.
- [`text-fr-tools.js`](detail-1.md) — The user guide in French, part 2: colours, photos, notes and export.
- [`text-fr-more.js`](detail-1.md) — The user guide in French, part 3: gestures, sets, backup and installation.
- [`text-en.js`](detail-1.md) — The user guide in English: the three parts put together.
- [`text-en-start.js`](detail-1.md) — The user guide in English, part 1: the app, what is new, searching, stock and shopping list.
- [`text-en-tools.js`](detail-1.md) — The user guide in English, part 2: colours, photos, notes and export.
- [`text-en-more.js`](detail-1.md) — The user guide in English, part 3: gestures, sets, backup and installation.
- `kind.js` — Layer kind « help »: the guide, or a short wait while the public site brings the French guide.
- [`about.js`](detail-1.md) — Layer kind « about »: version, licence, source code and way to the legal notice.
- `legal.js` — Layer kind « legal »: who publishes and hosts the site, what happens to the data, and the rights of the person.

[detail-1.md →](detail-1.md)
