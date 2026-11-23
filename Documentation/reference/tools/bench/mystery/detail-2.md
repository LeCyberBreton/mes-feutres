# tools / bench / mystery

[Reference](../../../index.md) › [tools](../../index.md) › [bench](../index.md) › [mystery](index.md)

### `phone_save.js`

Phone benchmark page: save a generated file, copy the text result, show the photo.

- **`phSave(name, data)`** → `Promise<void>` — Save a file. Inside the Claude viewer the `downloads` capability asks the person first; in a normal browser a plain download link is used.
  - `name` `string` — file name with extension (.svg or .pdf)
  - `data` `string|Uint8Array` — file content
- **`phPick()`** — Show the photo that will be used (the demo photo, or the file just picked).
- **`phCopy()`** — Copy the text result (clipboard when allowed, otherwise it stays selected for a manual copy).

### `phone_page.js`

Phone benchmark page: runs the conversion several times and shows what it measured.

- **`phStep(name, k, n, i, total)`** — Show the current stage and move the progress bar.
  - `name` `string` — stage name
  - `k` `number` — stage index
  - `n` `number` — stage count
  - `i` `number` — pass index
  - `total` `number` — pass count
- **`phShow(d)`** → `Promise<void>` — Fill the results: figures, table, text, preview and the save buttons.
  - `d` `Object` — measures
- **`phRun()`** → `Promise<Object>` — Run the benchmark with the chosen settings.
- **`phInit()`** — Wire the page; `?auto=1&preset=fast&passes=2` runs at once (used by tools/bench/chrome.js).


[← detail-1.md](detail-1.md)
