# js / ui / backup

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [backup](index.md)

### `preview.js`

The preview shown when a backup text is checked: what it contains and what a merge would do.

- **`mgUnit(c, n)`** → `string` — The noun phrase of a merge category: "3 feutres", "2 couleurs"…
  - `c` `string` — category s | c | e | j | k | m | t | u
  - `n` `number` — how many
- **`mgList(plan, kind)`** → `string` — The categories of a merge plan listed in words.
  - `plan` `Object` — merge plan from mergePlan()
  - `kind` `string` — "add" or "diff"
- **`stockWord(a)`** → `string` — A stock entry in words: "2 en réserve, épuisé".
  - `a` `number[]` — reserve, out and buyLater counts
- **`mgRowsHTML(plan)`** → `string` — The list of the stock entries that differ between the data and the backup.
  - `plan` `Object` — merge plan from mergePlan()
- **`bkPreviewHTML(plan, st)`** → `string` — What a checked backup contains and the buttons to add, merge or replace.
  - `plan` `Object` — merge plan from mergePlan()
  - `st` `Object` — the state read from the backup

### `merge.js`

Applying a merge from the backup sheet.

- **`bkMerge(L, which, msg)`** — Applies a merge of the backup into the data (with undo) and closes the sheet.
  - `L` `Layer` — the sheet (layer) the function works on
  - `which` `string` — "keep" (only what is missing) or "all" (the backup wins)
  - `msg` `string` — message with the undo button


[← index.md](index.md)
