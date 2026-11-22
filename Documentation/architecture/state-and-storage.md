# State and storage

[Documentation](../index.md) › [Architecture](index.md)

Where the data lives, how it is modified, saved, undone and backed up. Code: [`js/data/`](../reference/js/data/index.md).

## The state

`S` (in `data/state.js`) is the only copy of what the person saved: stock, own colours, sets, products, projects, shopping list, favourites and notes. Its shape is described in the [data model](data-model.md). The catalogue is read-only and is never copied into `S`: only the *differences* from the catalogue are saved.

## Changing the state: patches

A **patch** is a partial state. `applyPatch(target, patch)` merges it: objects are merged key by key, any other value (number, string, array) replaces, and `undefined` is ignored. Keys such as `__proto__` are never followed (`unsafeKey`).

| Function | Use |
|---|---|
| `change(patch)` | applies the patch to `S`, queues it for saving, redraws |
| `changeU(patch, message)` | the same, plus a toast with « Annuler » that applies `inversePatch(patch, S)` |
| `inversePatch(patch, current)` | the patch that puts back what the patch overwrites |
| `norm(state)` | gives a state its version `v` and its eight sections |

Rules:

- Handlers and models **never assign** to `S`: they call `change` or `changeU`. The only assignments are in `data/` (loading, snapshots, restore).
- Deleting writes a flag (`z: 1` on a set, a product or a project) instead of removing a key: a patch can only add or replace, and the flag is what lets merge and undo work.
- A patch is as small as possible, so two devices that change different things do not overwrite each other.

## Saving

```text
change(patch) ─▶ pending ──(450 ms)──▶ flush() ─▶ inflight ─▶ stored copy
```

- `pending` collects the patches not yet written; `schedule(ms)` plans `flush()`.
- `flush()` writes `pending` and keeps it as `inflight` until the write succeeds. On failure both are merged back into `pending` and `flush()` is retried after a growing delay (1.5 s × 2ⁿ, at most 30 s). Errors that retrying cannot fix (`invalid_argument`, `quota_exceeded`, `revoked`) stop it and show « Non enregistré ».
- `viewFrom(stored)` = stored copy + `inflight` + `pending`: what the person must see, so a late snapshot never hides a change.
- `data/lifecycle.js` calls `flush()` when the page is hidden or closed.

## Storage modes (`mode`)

| Mode | Where | When |
|---|---|---|
| `load` | nowhere yet | until `boot()` chooses |
| `local` | `localStorage`, key `feutres-v1` | web page, installed app, standalone zip; also the artifact when the Claude database is not available |
| `db` | the Claude document `inv/state` (`startDb()`, `onSnap()`) | Claude artifact |

In `local` mode a private build can start from `SEED`; the public build has `SEED = null` and starts empty (see [privacy and release](../guidelines/privacy-and-release.md)). `storageOK` turns false when `localStorage` is refused (private browsing): the status line then says nothing is kept.

## The save status

`setStatus(code, msg)` sets `stat`, `statusText()` words it, and every `[data-r="stat"]` region shows it. Codes: `load`, `saved`, `saving`, `wait`, `slow`, `error`, `local`, `mem`, `dead`.

## Backup, restore, merge

- `backupText()` writes `{ app: 'feutres', v: 1, at, state: S }` as JSON. The date of the last backup is kept in `localStorage` (`feutres-bk`), apart from the state.
- `parseBackup(text)` refuses anything that does not look like a state and drops hostile keys while parsing.
- `replaceState(state)` replaces everything, after waiting for the saving queue. The flags of this device (`S.f`: welcome seen, tour seen) are kept.
- `mergePlan(current, backup)` computes what a backup would bring: `keep` (only what is missing here) and `all` (also the backup's value where both differ). Both are ordinary patches, applied with `change()`.

## Next

[Data model](data-model.md) · [Reference of `js/data/`](../reference/js/data/index.md)
