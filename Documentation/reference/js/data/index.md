# js / data

[Reference](../../index.md) › [js](../index.md) › [data](index.md)

Application state, persistence and sync: settings, the patch engine, the saving queue, local / Claude storage, backups and merging.

## Sub-folders

- [`backup/`](backup/index.md) — Backup files: writing the state to a file, reading a file back and replacing the state with it. *(2 files, 6 items)*
- [`merge/`](merge/index.md) — Merging a backup into the current state: the comparison helpers and the plan of what is added or differs. *(2 files, 6 items)*

## Files

- [`config.js`](detail-1.md) — Build-time constants: storage key, document path, standalone flag, optional seed data and the version number.
- [`storage.js`](detail-1.md) — Safe wrappers around localStorage (it can throw in private mode) and the backup date mark.
- [`patch.js`](detail-1.md) — The patch engine: normalise a state, apply a patch, compute the patch that undoes another.
- [`state.js`](detail-1.md) — The live state S and the bookkeeping of the saving queue (pending / inflight patches, storage mode, status).
- [`change.js`](detail-1.md) — change() / changeU(): the only ways the state is modified (with or without an « Annuler » message).
- [`flush.js`](detail-1.md) — flush(): writes the pending patch to the Claude document or to localStorage, with retry on failure.
- [`remote.js`](detail-1.md) — Connection to the Claude document database: snapshot listener and start-up.
- [`local.js`](detail-1.md) — Start-up in local mode (this device only), with the optional seed data of a private build.
- [`flags.js`](detail-1.md) — flag(): reads the flags kept for this device only (« welcome seen », « tour seen »).
- [`status.js`](detail-2.md) — The save status line (« Enregistrement… », « Hors connexion »…).
- [`lifecycle.js`](detail-2.md) — Saves before the page is hidden or closed.

[detail-1.md →](detail-1.md)
