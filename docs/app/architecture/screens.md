# Screens

[Documentation](../index.md) › [Architecture](index.md)

How the home screen and the sheets are drawn, and how clicks and typing reach the code. Code: [`js/ui/`](../reference/js/ui/index.md).

## Sheets (layers)

Every screen above the home screen is a **sheet**, kept in the array `layers` (bottom to top). A sheet is `L = { id, kind, props, el, sheet }`.

| Function | Role |
|---|---|
| `openLayer(kind, props)` | creates the dimmed `.scrim` and the `.sheet`, pushes the layer, calls `KINDS[kind].draw(L)` |
| `closeLayer(L)` | removes it, drops its run-time CSS rules (`dynDrop`), calls `KINDS[kind].close(L)` if there is one |
| `layerOf(element)` | the layer an element belongs to, or `null` |

A **kind** is an object that its own file registers in `KINDS`: `draw(L)` builds the sheet, `update(L)` refreshes it, `close(L)` (optional) cleans up, `ask(L)` (optional) holds a close to put a question, `awake(L)` (optional) says that the screen must stay on (`core/awake.js`: one Wake Lock, held while any open sheet asks for it). `L.props` holds what the kind needs (`sid`, `num`…). A kind whose subject has disappeared (a deleted marker) closes its own layer.

```js
KINDS.cart = {
  draw(L)   { L.sheet.innerHTML = head(T('À racheter'), '') + '<div data-r="body"></div>'; this.update(L); },
  update(L) { setR(L.el, 'body', cartGroups().map(cartGroupHTML).join('')); }
};
```

Stacking: each layer gets its `z-index` from `dynZ(20 + 2 × depth)`. A dummy history entry makes the Android back button close the top sheet (`core/history.js`).

## Regions: redraw only what changed

A part of a screen that changes is a **region**: an element with `data-r="name"`. `setR(root, name, html)` calls `setHTML()`, which writes `innerHTML` only when the new HTML differs from the last one written (kept in `el.__h`). Untouched regions keep their scroll position, focus and selection.

Rules:

- `draw` writes the fixed skeleton, `update` fills the regions with `setR`.
- A redraw must not disturb a field that has focus: keep the field outside the regions it refreshes (the home search is in the skeleton, its results in a region), or leave its value alone while it is focused (the note field of `ui/marker/kind.js`).

## Redrawing

`renderAll()` = `buildModel()` + `renderHome()` + `update(L)` of every open layer. `change()` calls it, so a handler never redraws by hand.

## Clicks and typing

Controls carry `data-act` (click) or `data-in` (field). Delegated listeners on `document` (`ui/events/clicks.js`) do all the wiring:

| Event | Looks for | Calls |
|---|---|---|
| `click` | `[data-act]` | `ACT[name](element, layer, event)` |
| `input` | `[data-in]` listed in `LIVE` (`hq`, `pq`, `nums`, `hex`, `sl`, `note`) | `IN[name](element, event)` while typing |
| `change` | `[data-in]` | `IN[name](element, event)` when the value is committed |

A click on the dimmed background (`data-act="scrim"`) closes its sheet. The other listeners are `longpress.js` (long press or right click on a dot opens the quick menu), `hold.js` (the − and + buttons repeat while held) and `keyboard.js` (Escape, `/` to search, arrows, Enter in the hex field).

Handlers are registered as `ACT.name = function …` and `IN.name = …`, grouped by screen in `ui/actions/` and next to their feature (`projects/actions*.js`, `ui/update/actions.js`). A name is unique per registry. Shared helpers: `armed()` (two-step confirmation) and `copyText()`.

## Home screen

`home/skeleton.js` writes the fixed structure once; `renderHome()` (`home/render.js`) fills its regions for the section that is shown (`ui.tab`; a search always shows the markers, see `homeTab()`):

- **Accueil** (`pro`, when the app opens; `projects/home.js`): « Que veux-tu faire ? » and three large choices, always there (find the markers of a coloring page, `ACT.pjfind`; turn a photo into a page, `ACT.pa`; see the markers), then « Continuer » with the newest project that is not finished and how far it is (« 7 sur 18 coloriées »), then the other projects, with the short « 7 sur 18 » that fits under a small thumbnail (`pjFar()`).
- **Feutres** (`col`): the search, the three counters (épuisés, en réserve, à racheter), the tour invitation, the backup reminder, the product cards grouped by brand and the round `+` button (a new set).

The bottom bar (`bottombar.js`: Accueil · Feutres · Courses · Menu) is the only navigation: `bbarSync()` writes the number of markers to buy and marks the section with `aria-current`. `body[data-tab]` mirrors the section, so that the style sheet hides on Accueil what belongs to Feutres.

## A set and a marker

The sheet of a set (`ui/product/`) shows the sets, the search, the filters, then the row of colours (`families.js`: one button per colour family, `ACT.fam`) and the dots. The card of a marker (`ui/marker/`) shows the essential (`html.js`: colour, stock, « Je ne l'ai plus », « À acheter »), the replacements when it is out of stock, and folds the rest under « Plus » (`props.more`, `ACT.mkmore`). A link that leads to a price or a note opens it unfolded (`data-more`).

## Other screen services

- `toast(message, undo)`: a message at the bottom, with an optional « Annuler » button.
- `head(title, sub, extra)`: the header shared by the sheets (grab bar, title, close button).
- `ui/update/`: the « new version available » banner (see [build and offline use](build-and-pwa.md)).
- `tour/`: the guided tours outline real controls and never change the data: the discovery of the app (`steps.js`) and one tour by theme (`steps-a4.js`, `steps-ranges.js`, `steps-shop.js`), chosen from Menu › Visites guidées (`choose.js`). A step names the scene it needs (`scene.js`: home, col, product, marker, marker-more, projects, pa, pa-size, proj, editset, sup); a step whose control is not there is passed.

## Writing markup

Markup is built with template strings. Every text from the person or from the data goes through `esc()`; every visible sentence goes through `T()` (see [translations](i18n.md)); a colour of the collection is a class from `cc()` (see [styling](styling.md)). No element gets a `style` attribute. Controls are wired by `data-act` and `data-in`; a direct `addEventListener` is kept for what lives for one action (the « Annuler » button of a toast, the temporary file field of a project, the tour overlay) and for the page itself.

## Next

[Styling](styling.md) · [Reference of `js/ui/`](../reference/js/ui/index.md)
