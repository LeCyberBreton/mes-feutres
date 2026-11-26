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

A **kind** is an object that its own file registers in `KINDS`: `draw(L)` builds the sheet, `update(L)` refreshes it, `close(L)` (optional) cleans up. `L.props` holds what the kind needs (`sid`, `num`…). A kind whose subject has disappeared (a deleted marker) closes its own layer.

```js
KINDS.cart = {
  draw(L)   { L.sheet.innerHTML = head(T('À racheter'), '') + '<div data-r="body"></div>'; this.update(L); },
  update(L) { setR(L.el, 'body', cartGroups().map(cartGroupHTML).join('')); }
};
```

Stacking: each layer gets its `z-index` from `dynZ(20 + 2 × depth)`. In the web and installed builds (`//#STANDALONE` blocks), a dummy history entry makes the Android back button close the top sheet (`core/history.js`).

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

`home/skeleton.js` writes the fixed structure once; `renderHome()` (`home/render.js`) fills its regions: the title (`home/brand.js`: mark, word-mark), the three counters drawn as pills (épuisés, en réserve, à racheter), then, for the section that is shown (`ui.tab`, `col` or `pro`; a search always shows the collection, see `homeTab()`), either the tour invitation, the backup reminder and the product cards grouped by brand (collection) or the call to action and the grid of projects (projects). The bottom bar (`bottombar.js`: Projets · Collection · À racheter · Menu) is the only navigation: `bbarSync()` writes the number of projects, of sets and of markers to buy, and marks the section shown with `aria-current`. `body[data-tab]` mirrors the section so that the style sheet shows the right add button: `+` (a new set) on the collection, the picture button on the projects. That one (`ACT.pjadd`) opens the photo chooser, then the sheet `pjnew` (`projects/new.js`), which asks what to make of the picture: find the markers of a printed colour chart (`pjStart`) or an A4 page (`paLoad` in the sheet `pa`).

## Other screen services

- `toast(message, undo)`: a message at the bottom, with an optional « Annuler » button.
- `head(title, sub, extra)`: the header shared by the sheets (grab bar, title, close button).
- `ui/update/`: the « new version available » banner (see [build and offline use](build-and-pwa.md)).
- `tour/`: the guided tours outline real controls and never change the data: the discovery of the app (`steps.js`) and one tour by theme (`steps-a4.js`, `steps-ranges.js`, `steps-shop.js`), chosen from Menu › Visites guidées (`choose.js`). A step names the scene it needs (`scene.js`: home, product, marker, projects, pa, pa-size, proj, editset, sup); a step whose control is not there is passed.

## Writing markup

Markup is built with template strings. Every text from the person or from the data goes through `esc()`; every visible sentence goes through `T()` (see [translations](i18n.md)); a colour of the collection is a class from `cc()` (see [styling](styling.md)). No element gets a `style` attribute. Controls are wired by `data-act` and `data-in`; a direct `addEventListener` is kept for what lives for one action (the « Annuler » button of a toast, the temporary file field of a project, the tour overlay) and for the page itself.

## Next

[Styling](styling.md) · [Reference of `js/ui/`](../reference/js/ui/index.md)
