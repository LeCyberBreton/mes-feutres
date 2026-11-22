# js / data

[Reference](../../index.md) › [js](../index.md) › [data](index.md)

### `status.js`

The save status line (« Enregistrement… », « Hors connexion »…).

- **`statusText()`** → `string` — Text of the current save status.
- **`setStatus(code, msg)`** — Sets the save status and redraws the status line.
  - `code` `string` — load | saved | saving | wait | slow | error | local | mem | dead
  - `msg` `string` — detail shown after « Non enregistré »

### `lifecycle.js`

Saves before the page is hidden or closed.

- **`onPageHide()`** — Saves when the page is closed or goes away.
- **`onVisibilityChange()`** — Saves when the tab goes to the background.


[← detail-1.md](detail-1.md)
