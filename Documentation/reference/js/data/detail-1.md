# js / data

[Reference](../../index.md) › [js](../index.md) › [data](index.md)

### `config.js`

Build-time constants: storage key, document path, standalone flag, optional seed data and the version number.

- **`LS`** — localStorage key of the saved data.
- **`DOC`** — Path of the document in the Claude database (artifact build).
- **`STANDALONE`** — True in the web and installed builds, false in the Claude artifact (replaced at build time).
- **`SEED`** — Optional start data of a private build, null in the public one (replaced at build time).
- **`APP_VER`** — Version number shown in the About sheet.

### `storage.js`

Safe wrappers around localStorage (it can throw in private mode) and the backup date mark.

- **`lsGet(k)`** → `?string` — localStorage.getItem that never throws (private mode, blocked storage).
  - `k` `string` — key
- **`lsSet(k, v)`** — localStorage.setItem that never throws.
  - `k` `string` — key
  - `v` `string` — value
- **`markBackup()`** — Remembers that a backup was just made (hides the reminder).

### `patch.js`

The patch engine: normalise a state, apply a patch, compute the patch that undoes another.

- **`norm(o)`** → `State` — Gives a state its version and its eight sections (a missing one becomes an empty object).
  - `o` `Object` — the state, modified in place
- **`applyPatch(t, p)`** → `Object` — Merges a patch into an object, in place: objects are merged, other values replace, undefined is ignored.
  - `t` `Object` — target (modified)
  - `p` `Patch` — the patch
- **`inversePatch(p, cur)`** → `Patch` — The patch that puts back what a patch is about to overwrite (read from the current state): lets any change be undone.
  - `p` `Patch` — the patch about to be applied
  - `cur` `Object` — the current state, or the matching part of it

### `state.js`

The live state S and the bookkeeping of the saving queue (pending / inflight patches, storage mode, status).

- **`S`** — The state: everything the person saved (see types/state.js).
- **`remote`** — Last stored copy of the document, whether it exists, and whether the first load is complete.
- **`inflight`** — The patch being written and the patch waiting to be written.
- **`mode`** — Storage mode: "load" (starting), "db" (Claude storage) or "local" (this device).
- **`ref`** — Storage handles and saving bookkeeping: document reference, download service, saving flag, timer, failure count, localStorage health.
- **`stat`** — Current save status: { code, msg }.
- **`viewFrom(r)`** → `State` — The state as the person sees it: stored copy + patch being written + patch waiting.
  - `r` `Object` — the stored copy
- **`hasPending()`** → `boolean` — True when changes are waiting to be saved.

### `change.js`

change() / changeU(): the only ways the state is modified (with or without an « Annuler » message).

- **`change(patch)`** — Applies a patch to the state, queues it for saving and redraws.
  - `patch` `Patch` — the patch
- **`changeU(patch, msg)`** — change() plus a message with an « Annuler » button that applies the inverse patch.
  - `patch` `Patch` — the patch
  - `msg` `string` — the message
- **`schedule(ms)`** — Plans the next save.
  - `ms` `number` — delay in milliseconds

### `flush.js`

flush(): writes the pending patch to the Claude document or to localStorage, with retry on failure.

- **`flush()`** → `Promise<void>` — Writes the pending patch (Claude document or localStorage); on failure it retries with a growing delay.

### `remote.js`

Connection to the Claude document database: snapshot listener and start-up.

- **`onSnap(snap)`** — Receives a snapshot of the Claude document: updates the stored copy, the state and the save status.
  - `snap` `Object` — document snapshot
- **`loadTimer`** — Timer that flags a slow first load.
- **`startDb(d)`** — Starts in Claude storage mode: subscribes to the document.
  - `d` `Object` — database handle (claude.use("db"))

### `local.js`

Start-up in local mode (this device only), with the optional seed data of a private build.

- **`startLocal()`** — Starts in local mode: loads localStorage (or the seed data of a private build), then renders.

### `flags.js`

flag(): reads the flags kept for this device only (« welcome seen », « tour seen »).

- **`flag(k)`** → `boolean` — Reads a flag kept for this device in S.f ("w": welcome seen, "t": tour seen).
  - `k` `string` — flag name


[← index.md](index.md) · [detail-2.md →](detail-2.md)
