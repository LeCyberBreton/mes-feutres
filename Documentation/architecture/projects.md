# Projects

[Documentation](../index.md) › [Architecture](index.md)

A **project** is a photo, a screenshot or a PDF page of a printed colour chart, turned into a list: for each colour read, the marker to use from your boxes. Code: [`js/projects/`](../reference/js/projects/index.md). It builds on the [photo reader](photo-reader.md) and on the [model](data-model.md).

## Life of a project

```text
photo ─▶ pjLoad (canvas, thumbnail) ─▶ pjFirstRead ─▶ change({ j: { id: {…} } }) ─▶ sheet « proj »
```

1. **Start** (`start.js`): `pjPick()` opens the file chooser; `pjStart(file)` opens the sheet in a busy state, loads the picture (`load.js`) and reads it.
2. **First reading** (`pjFirstRead`): a flat picture is read exactly, anything else as a photograph. The project is saved in `S.j` with its reading mode `m`.
3. **Rows** (`pjRows`): for each colour read, the nearest markers (`nearest()`, CIEDE2000) and the one to use.
4. **Edit**: tap a ring on the photo to read another colour (`det.sample`), choose a marker by hand, rename, mark as done, delete (`z: 1`).
5. **Reopen**: the project keeps its colours, their places and a small thumbnail. **The picture itself is not stored**: it stays in memory while the project is open and is lost when the page closes.

Saved: name, notes, state, date, thumbnail (only while the stored data stay under about 800 kB), the colours `[hex, markerKey, x, y]`, the mode `m` and the white `w`. See the [data model](data-model.md).

## Reading modes

The card « Lecture des couleurs » lets the person choose how colours are read. The mode is stored in `m` (`PJ_MODE`).

| Mode | Value | Colour kept (`pjHexFor`) |
|---|---|---|
| Automatic white balance | `AUTO` 0 (also when `m` is absent) | `hex`: corrected with the paper as white |
| None | `NONE` 1 | `raw`: as photographed |
| White chosen by hand | `HAND` 2 | `raw` corrected with the white the person pointed at (`w`, `whiteBalance()`) |
| Exact | `EXACT` 3 | `raw` of the exact reader (screenshot or PDF page) |

`pjReread(project, mode, white)` reads the colours again at the same places; colours without a place and markers chosen by hand are kept. It needs the picture in memory (`pjCanRead`). `pjDetFor(mode)` makes the reading the first time it is needed and keeps it in `PJ.det` (photograph) or `PJ.dex` (exact). `pjIsPaper` tells the paper from a colour when the person taps the photo.

## Which marker is proposed

`pjRows(project)` returns one row per colour:

| Field | Meaning |
|---|---|
| `use` | the marker you still have that is nearest, never the same one for two colours of the page |
| `best` | the nearest marker of all, even épuisé |
| `miss` | `best`, when it is épuisé and not the one used |
| `pick` | the marker was chosen by hand |
| `cands`, `alt`, `gap`, `sep` | the nearest list, the second choice, how much farther it is, how far apart the two markers are |
| `conf` | `sure`, `close`, `pick` or `none` |

A poor match in stock is dropped when the ideal marker is only épuisé. The words for a distance come from `photoWord(d, exact)`: a photograph is never exact, so its scale is generous.

**Confidence** (`pjConfidence`): when the second choice is less than `PJ_CLOSE` farther than the first (1.5 for a photograph, 0.8 for an exact reading) *and* the two markers do not look alike (more than `PJ_TWIN` = 3 apart), the row is `close`: it shows a warning, and the sheet « Comparer » (`compare.js`) shows the colour read and the two markers side by side. Otherwise it is `sure`.

`pjNeeds(rows)` lists what to buy: the chosen or ideal markers that are épuisé or already on the shopping list. It feeds the « à racheter » card.

## Files by job

| Job | Files |
|---|---|
| data and modes | `store.js`, `mode.js`, `detect.js`, `reread.js` |
| decisions | `rows.js`, `confidence.js` |
| markup | `html.js`, `read-html.js`, `photo.js`, `home.js` |
| sheet kind and handlers | `kind.js`, `actions.js`, `actions-read.js`, `actions-cmp.js`, `inputs.js` |
| start | `load.js`, `start.js` |

## Rules for changes

- A new field of a project: add it to the type (`types/state.js`), give a default for a project that lacks it (old backups must still open), handle it in backup and merge, and test it.
- Distances and thresholds are named constants (`PJ_CLOSE`…) with a comment saying what they mean.
- Keep markup, handlers and decisions in separate files; decisions (`rows.js`, `confidence.js`, `mode.js`) never touch the page and have unit tests.

## Next

[Build and offline use](build-and-pwa.md) · [Reference of `js/projects/`](../reference/js/projects/index.md)
