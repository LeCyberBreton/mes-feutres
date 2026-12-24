# js / tour

[Reference](../../index.md) › [js](../index.md) › [tour](index.md)

### `state.js`

The tour state and its small helpers.

- **`TOUR`** — The tour state: steps, DOM nodes, timers and token of the current step.
- **`tourLater(fn, ms)`** — Plans a function for later; the tour cancels them all when it stops.
  - `fn` `Function` — what to run
  - `ms` `number` — milliseconds
- **`tourQ(sel, root)`** → `?Element` — Looks an element up inside the tour's world (document by default).
  - `sel` `string` — CSS selector
  - `root` `ParentNode`
- **`tourTop()`** → `ParentNode` — The element of the top sheet, or the document.
- **`tourSeen()`** → `boolean` — True when the tour was already seen on this device.

### `steps.js`

The steps of the tour: which scene, which control, which text.

- **`tourSteps(theme)`** → `Array<Object>` — The steps of a tour: the scene the app must be in, the real control to outline, the title and the text.
  - `theme` `string` — "a4", "ranges" or "shop" for a tour on one theme; the first discovery otherwise
- **`tourStepsMain()`** → `Array<Object>` — The steps of the first tour, the discovery of the app (a minute).

### `steps-a4.js`

The tour on the A4 page to colour: from the photo to the solution.

- **`tourPaRow(title)`** → `?Element` — A row of the settings of the page, found by its title.
  - `title` `string` — the French title of the row
- **`tourStepsA4()`** → `Array<Object>` — The steps of the tour « Ma photo mystère ».

### `steps-ranges.js`

The tour on the ranges of a project: combine them, choose by size, glitter, and the type of a set.

- **`tourCard(sel)`** → `?Element` — The card of a project that holds a given control.
  - `sel` `string` — selector of a control of the card
- **`tourStepsRanges()`** → `Array<Object>` — The steps of the tour « Gammes, tailles et pailleté ». They need a project: without one, the first step says so and the others, whose controls are not there, are passed.

### `steps-shop.js`

The tour on the suppliers: where to buy a marker, its price and link, and the list of suppliers.

- **`tourStepsShop()`** → `Array<Object>` — The steps of the tour « Fournisseurs et prix ».

### `choose.js`

The choice of a tour: the discovery of the app, and one tour on each theme.

- **`tourChoose()`** — Opens the menu of tours: the discovery (a minute), then the A4 page, the ranges of a project, the suppliers.

### `load.js`

Finds the steps of the tours. The public site does not hold their texts in its page: they come with visite.js, loaded the first time a tour starts (and kept by the service worker for offline use).

- **`TOUR_URL`** — Address of the file of the tours on the public site; "" when they are inside the page.
- **`tourBook()`** → `?function(string=): Array<Object>` — The function that gives the steps of a tour, or null while visite.js is not there yet.
- **`tourFetch(auto, theme)`** → `Promise<void>` — Loads the tours, then starts the one that was asked for.
  - `auto` `boolean` — true when it started by itself: it then gives way to a person who already opened something
  - `theme` `string` — the tour on one theme

### `scene.js`

Puts the app in the state a step needs (home, product, marker).

- **`tourCloseAll()`** — Closes every sheet.
- **`tourScene(sc)`** → `boolean` — Puts the app in the state a step needs.
  - `sc` `string` — home | col | product | marker | marker-more | projects | pa | pa-size | proj | editset | sup | cart | supform
- **`tourSceneMarker(more)`** → `boolean` — Puts the card of a marker on screen, with « Plus » unfolded or not.
  - `more` `boolean` — show what is under « Plus »
- **`tourVisible(el)`** → `boolean` — True when an element is on the page and has a size.
  - `el` `Element` — the element
- **`tourDot()`** → `?Element` — The dot the tour talks about: one with a small sign on it if there is one, and never an épuisé one.
- **`tourScenePa(size)`** → `boolean` — Puts the sheet « Ma photo mystère » on screen; in size mode it also ticks two ranges (when you have two) and chooses « Par taille », for the sheet only (nothing is saved), so that the controls of that mode are there.
  - `size` `boolean` — show the settings of the mode « Par taille »

### `show.js`

Shows one step: text, progress and scrolling the control into view.

- **`tourShow(i, dir)`** — Shows step i: prepares the scene, then draws it (skipping a step whose control is not there).
  - `i` `number` — step index
  - `dir` `number` — direction travelled: 1 or −1
- **`tourRender(i)`** — Writes the text, progress and buttons of a step, then places the card.
  - `i` `number` — step index
- **`tourSizes(c, on)`** — Shows or hides the choice of the display in the card.
  - `c` `Element` — the card
  - `on` `boolean` — whether the step offers it
- **`tourReveal(el)`** — Brings the control into view; when neither side has room for the card, puts it as high as it can go.
  - `el` `Element` — the element


[← index.md](index.md) · [detail-2.md →](detail-2.md)
