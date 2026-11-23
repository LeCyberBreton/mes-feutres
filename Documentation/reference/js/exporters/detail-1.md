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

deliver(): hands a file to the person (Claude download, plain download or, on an iPhone or an iPad, the share sheet).

- **`dlShareFirst(nav)`** → `boolean` — Whether the share sheet should come before a plain download: only on an iPhone or an iPad, where a download link opens a preview (and does nothing in an installed app) while the share sheet offers « Enregistrer dans Fichiers ». Elsewhere, and above all on Android, the share sheet often has no way to save the file on the device: a plain download is what keeps it.
  - `nav` `{userAgent?: string, platform?: string, maxTouchPoints?: number}` — navigator
- **`deliver(name, mime, data)`** → `Promise<void>` — Hands a file to the person: the Claude download (artifact), otherwise a plain download (the share sheet first on an iPhone or an iPad, see dlShareFirst).
  - `name` `string` — file name
  - `mime` `string` — MIME type
  - `data` `string|Uint8Array` — the content


[← index.md](index.md)
