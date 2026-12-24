# js / tour

[Reference](../../index.md) › [js](../index.md) › [tour](index.md)

### `place.js`

Places the spotlight and the card around the control.

- **`tourPlace()`** — Places the spotlight around the control and the card next to it (or in the middle when there is no control).

### `input.js`

Clicks and keyboard while the tour is open.

- **`tourClick(e)`** — Clicks on the card: next, previous, skip, or a display (first step).
  - `e` `Event` — the DOM event
- **`tourNext()`** — Next step, or the end.
- **`tourPrev()`** — Previous step.
- **`tourKey(e)`** — While the tour is open the keyboard belongs to it: Escape skips, ← → move, Tab stays inside the card.
  - `e` `Event` — the DOM event

### `start.js`

Starting and stopping the tour.

- **`tourStart(auto, theme)`** — Starts the tour: dims the screen and shows the first step.
  - `auto` `boolean` — true when it started by itself (first visit)
  - `theme` `string` — "a4", "ranges" or "shop" for a tour on one theme
- **`tourStop(fromPop)`** — Ends the tour, restores the screen and remembers that it was seen.
  - `fromPop` `boolean` — true when the back button caused it

### `invite.js`

The invitation card shown to returning users.

- **`tourInviteHTML()`** → `string` — The card inviting returning users to take the tour.


[← detail-1.md](detail-1.md)
