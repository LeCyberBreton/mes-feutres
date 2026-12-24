# js / calibrate

[Reference](../../index.md) › [js](../index.md) › [calibrate](index.md)

### `html-review.js` (continued)


### `actions.js`

Handlers of « Mesurer ma gamme » : the numbers, the photo, the corrections of the pairing and the save.

- **`calFromFile(L, file)`** — Reads a photo for the sheet: shows the waiting screen, then the check screen (or says why nothing came out).
  - `L` `Layer` — the sheet « calib »
  - `file` `File` — the photo
- **`calSet(L, slots)`** — Changes the pairing of the open sheet and draws it again; the doubts confirmed before no longer apply to the same rows.
  - `L` `Layer` — the sheet « calib »
  - `slots` `number[]` — the new rows
- **`IN.calnums(el)`** — The numbers to measure were typed: the line under the field changes, the photo button is on only if there is a marker (the button itself is not redrawn: a tap on it may be under way).
- **`ACT.calpick(t, L)`** — Opens the photo chooser for the markers listed.
- **`ACT.calredo(t, L)`** — Take another photo of the same markers.
- **`ACT.calrow(t, L)`** — A row was touched (data-i): swaps it with the row waiting for a swap, or opens the menu of what can be done with it.
- **`ACT.calfix(t, L)`** — A doubt (data-i): swaps the stroke with the marker it looks like.
- **`ACT.calok(t, L)`** — A doubt (data-i): keep that colour anyway.
- **`ACT.calsave(t, L)`** — Saves the colours that are ready as the colours of the markers, with undo.

### `choose.js`

« Mesurer ma gamme » from the menu: which set to measure.

- **`calChoose()`** — Starts « Mesurer ma gamme » from the menu: the set to measure is asked first, unless there is only one.


[← detail-1.md](detail-1.md)
