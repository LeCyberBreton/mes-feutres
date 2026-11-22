# js / data / merge

[Reference](../../../index.md) › [js](../../index.md) › [data](../index.md) › [merge](index.md)

### `helpers.js`

Small predicates and the path writer used when comparing a backup with the current data.

- **`MG_KEYS`** — The parts of a state a backup can bring over (flags like « welcome shown » stay local).
- **`mgEmpty(v)`** → `boolean` — True for a value that carries nothing (null, "", 0, false, an array of empty values).
  - `v` `*` — the value
- **`mgSame(a, b)`** → `boolean` — True when two values are equal once compared as JSON (undefined counts as null).
  - `a` `*` — first value
  - `b` `*` — second value
- **`mgStock(v)`** → `number[]` — A stock entry as [reserve, out, buyLater] whatever its stored shape.
  - `v` `*` — stored value
- **`mgPut(o, path, v)`** — Writes a clone of a value at a path of an object, creating the objects on the way.
  - `o` `Object` — target (modified)
  - `path` `string[]` — keys from the root
  - `v` `*` — the value

### `plan.js`

mergePlan(): what a backup would bring into the current state, as ready-to-apply patches.

- **`mergePlan(cur, bk)`** → `{keep: Patch, all: Patch, cat: Object, rows: Array, add: number, diff: number}` — What the backup would bring into the current state: keep = only what is missing here; all = also the backup's value where both differ; cat = entries concerned per category; rows = the stock entries that differ; add and diff = totals.
  - `cur` `State` — the current state
  - `bk` `State` — the state read from the backup


[← index.md](index.md)
