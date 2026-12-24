# js / ui / core

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [core](index.md)

### `state.js`

Screen state: the search text, the open layers and the layer counter.

- **`ui`** — Screen state: ui.hq is the text typed in the home search, ui.tab the section that is shown: « pro » (Accueil, when the app opens) or « col » (Feutres).
- **`layers`** — The open sheets, bottom to top.
- **`lid`** — Counter that numbers the layers.

### `kinds.js`

The registry of layer kinds. Each kind (product, marker, cart…) adds draw / update / close to it.

- **`KINDS`** — Registry of layer kinds: KINDS[kind].draw(L) builds a sheet, .update(L) refreshes it, .close(L) (optional) cleans up, .ask(L) (optional) returns true to hold a close asked by the person, .awake(L) (optional) returns true while the screen must stay on.

### `history.js`

Android / browser « back » closes the top sheet instead of leaving the app (installed and web builds only).

- **`hist`** — Back-button bookkeeping: one dummy history entry exists while at least one sheet is open.
- **`histSync(now)`** — Adds or removes the dummy history entry according to whether a sheet is open.
  - `now` `boolean` — run at once instead of on the next tick
- **`onPopState()`** — Back button: ends the guided tour, otherwise closes the top sheet.

### `regions.js`

Region rendering: find the layer of an element and rewrite a [data-r] region only when its HTML changed.

- **`layerOf(el)`** → `?Layer` — The layer (sheet) an element belongs to, or null.
  - `el` `Element` — the element
- **`setHTML(el, html)`** — Sets the HTML of an element only when it changed, so untouched regions keep their focus and scroll.
  - `el` `Element` — the element
  - `html` `string` — HTML markup
- **`setR(root, name, html)`** — setHTML() on the region [data-r="name"] inside a root.
  - `root` `ParentNode` — element that contains the region
  - `name` `string` — region name
  - `html` `string` — HTML markup

### `awake.js`

The screen stays on while a sheet asks for it (awake hook of its kind): one lock for the whole app.

- **`AWAKE`** — The lock held (lock), a request on its way (asking), and whether the browser refuses or cannot (no).
- **`awakeNo(no)`** — Notes whether the screen can be kept on; when that changes, the sheets concerned say so.
  - `no` `boolean` — true when the browser refused
- **`awakeSync()`** — Asks for the lock or lets it go, according to the open sheets (also those under another one). Called when a sheet opens, changes or closes, when the app comes back to the screen (the browser drops the lock when it leaves), and at each touch: a request refused before may be accepted then.

### `layers.js`

openLayer() / askClose() / closeLayer(): create and remove a sheet.

- **`openLayer(kind, props)`** → `Layer` — Opens a sheet of a given kind on top of the others and draws it.
  - `kind` `string` — a key of KINDS
  - `props` `Object` — properties of that kind
- **`askClose(L, fromPop)`** — The person asks to close a sheet (cross, dimmed background, Escape, back button): the sheet closes, unless the ask hook of its kind keeps it open to put a question first.
  - `L` `Layer` — the sheet (layer) the function works on
  - `fromPop` `boolean` — true when the back button caused it
- **`closeLayer(L, fromPop)`** — Closes a sheet and calls the close hook of its kind.
  - `L` `Layer` — the sheet (layer) the function works on
  - `fromPop` `boolean` — true when the back button caused it

### `toast.js`

The toast message with its optional « Annuler » button.

- **`TOAST_READ`** — How long a message stays, in milliseconds: the time to read it, and to decide when it offers « Annuler ».
- **`toastTimer`** — Timer that hides the toast.
- **`toast(msg, undo)`** — Shows a message at the bottom of the screen, with an optional « Annuler » button.
  - `msg` `string` — the message
  - `undo` `Function` — called when the button is touched

### `status.js`

Writes the save status line into every [data-r="stat"] region.

- **`renderStatus()`** — Writes the save status into every status region.

### `sheet-head.js`

The header shared by the sheets: grab bar, title, subtitle and the close button.

- **`closeBtn`** — The close button of a sheet; an object that renders itself at each use so a language change is picked up.
- **`head(title, sub, extra)`** → `string` — Header of a sheet: grab bar, title, optional subtitle region and the close button.
  - `title` `string` — title (HTML)
  - `sub` `?string` — subtitle (HTML), null for none
  - `extra` `string` — buttons placed before the close button

### `render.js`

renderAll(): rebuilds the model and refreshes the home and every open sheet.

- **`renderAll()`** — Rebuilds the model, then refreshes the home screen and every open sheet.


[← index.md](index.md)
