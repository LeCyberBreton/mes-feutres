# js / exporters

[Reference](../../index.md) › [js](../index.md) › [exporters](index.md)

### `sets.js`

The sets an export covers.

- **`exportSets(L)`** → `MarkerSet[]` — The sets an export covers: all of them, or only the one the sheet was opened from.
  - `L` `Layer` — the sheet (layer) the function works on

### `csv.js`

The CSV table (one line per marker).

- **`csvText(sets)`** → `string` — One line per marker; opens in Excel, Numbers and Google Sheets. The separator follows the language (; in French, "," in English).
  - `sets` `MarkerSet[]` — the sets

### `deliver.js`

deliver(): hands a file to the person (Claude download, share sheet or plain download).

- **`deliver(name, mime, data)`** → `Promise<void>` — Hands a file to the person: the Claude download (artifact), the share sheet (phone) or a plain download.
  - `name` `string` — file name
  - `mime` `string` — MIME type
  - `data` `string|Uint8Array` — the content


[← index.md](index.md)
