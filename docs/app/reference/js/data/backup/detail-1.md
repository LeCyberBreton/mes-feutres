# js / data / backup

[Reference](../../../index.md) › [js](../../index.md) › [data](../index.md) › [backup](index.md)

### `export.js`

Backup text, last backup date and its wording.

- **`backupText()`** → `string` — The whole state as a JSON backup text.
- **`lastBackup()`** → `number` — When the last backup was made (ms since 1970), 0 if never.
- **`lastBackupText()`** → `string` — The last backup date in words, or « jamais sauvegardé ».

### `restore.js`

Reading a backup: validation, summary and the full replacement of the state.

- **`parseBackup(txt)`** → `?State` — Reads a backup text (file content or pasted); anything that does not look like a state is refused.
  - `txt` `string` — the backup text
- **`backupSummary(st)`** → `string` — One-line summary of what a backup contains.
  - `st` `Object` — state read from a backup
- **`replaceState(st)`** → `Promise<boolean>` — Replaces all the data by a state (restore): waits for the saving queue, writes, redraws. The « welcome » and « tour » flags of this device are kept.
  - `st` `Object` — the new state


[← index.md](index.md)
