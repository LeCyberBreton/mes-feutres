# js / ui / events

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [events](index.md)

### `clicks.js`

Dispatches clicks to ACT and input events to IN.

- **`LIVE`** — The input handlers that run while typing (the others run when the value is committed).
- **`onDocClick(e)`** — Sends a click to the handler of its data-act (a click on the dimmed background closes the sheet).
  - `e` `Event` — the DOM event
- **`onDocInput(e)`** — Sends typing in a [data-in] field to its live handler.
  - `e` `Event` — the DOM event
- **`onDocChange(e)`** — Sends a committed change of a [data-in] field to its handler.
  - `e` `Event` — the DOM event

### `longpress.js`

Long press (or right click) on a dot opens the quick menu.

- **`LP`** — Long-press bookkeeping: press timer, start position, when a press opened the menu, when a right click did.
- **`onPressStart(e)`** — Pointer down on a dot: starts the long-press timer.
  - `e` `Event` — the DOM event
- **`onPressMove(e)`** — Pointer moves: a long press is cancelled once the finger travelled too far.
  - `e` `Event` — the DOM event
- **`onPressEnd()`** — Pointer up or cancelled: cancels a pending long press.
- **`onClickAfterPress(e)`** — Swallows the click that ends a long press so it does not also open the card.
  - `e` `Event` — the DOM event
- **`onContextMenu(e)`** — Right click on a dot: opens the same quick menu (once).
  - `e` `Event` — the DOM event

### `hold.js`

The − / + buttons repeat while held.

- **`holdT`** — Timers of a − / + button held down: start delay and repeat.
- **`holdStop()`** — Stops the repeat of a held − / + button.
- **`holdStep(t)`** — One step of a − / + button of the editor (data-hold="h:-1").
  - `t` `Element` — the button
- **`onHoldStart(e)`** — Pointer down on a − / + button: one step, then repeat while held.
  - `e` `Event` — the DOM event
- **`onHoldLeave(e)`** — The pointer leaves a − / + button: stops the repeat.
  - `e` `Event` — the DOM event
- **`onHoldContextMenu(e)`** — Blocks the context menu on a − / + button.
  - `e` `Event` — the DOM event
- **`onHoldKeyClick(e)`** — A keyboard « click » (no pointer) on a − / + button makes one step.
  - `e` `Event` — the DOM event

### `keyboard.js`

Keyboard: Escape, « / » to search, arrows, Enter in the hex field and in the sum of the solution.

- **`onKeyDown(e)`** — Keyboard: Escape closes the top sheet, « / » focuses the search, ← → change marker, Enter validates the hex field and the sum that opens the solution of a page.
  - `e` `Event` — the DOM event


[← index.md](index.md)
