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

- **`tourDot()`** → `?Element` — The dot the tour talks about: one with a small sign on it if there is one, and never an épuisé one.
- **`tourSteps()`** → `Array<Object>` — The steps of the tour: the scene the app must be in, the real control to outline, the title and the text.

### `scene.js`

Puts the app in the state a step needs (home, product, marker).

- **`tourCloseAll()`** — Closes every sheet.
- **`tourScene(sc)`** → `boolean` — Puts the app in the state a step needs.
  - `sc` `string` — home | product | marker
- **`tourVisible(el)`** → `boolean` — True when an element is on the page and has a size.
  - `el` `Element` — the element

### `show.js`

Shows one step: text, progress and scrolling the control into view.

- **`tourShow(i, dir)`** — Shows step i: prepares the scene, then draws it (skipping a step whose control is not there).
  - `i` `number` — step index
  - `dir` `number` — direction travelled: 1 or −1
- **`tourRender(i)`** — Writes the text, progress and buttons of a step, then places the card.
  - `i` `number` — step index
- **`tourReveal(el)`** — Brings the control into view; when neither side has room for the card, puts it as high as it can go.
  - `el` `Element` — the element

### `place.js`

Places the spotlight and the card around the control.

- **`tourPlace()`** — Places the spotlight around the control and the card next to it (or in the middle when there is no control).

### `input.js`

Clicks and keyboard while the tour is open.

- **`tourClick(e)`** — Clicks on the card: next, previous or skip.
  - `e` `Event` — the DOM event
- **`tourNext()`** — Next step, or the end.
- **`tourPrev()`** — Previous step.
- **`tourKey(e)`** — While the tour is open the keyboard belongs to it: Escape skips, ← → move, Tab stays inside the card.
  - `e` `Event` — the DOM event

### `start.js`

Starting and stopping the tour.

- **`tourStart(auto)`** — Starts the tour: dims the screen and shows the first step.
  - `auto` `boolean` — true when it started by itself (first visit)
- **`tourStop(fromPop)`** — Ends the tour, restores the screen and remembers that it was seen.
  - `fromPop` `boolean` — true when the back button caused it

### `invite.js`

The invitation card shown to returning users.

- **`tourInviteHTML()`** → `string` — The card inviting returning users to take the tour.


[← index.md](index.md)
