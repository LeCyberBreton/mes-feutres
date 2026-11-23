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
5. **Reopen**: the project keeps its colours, their places and a thumbnail (`pjThumb`: the largest of 480, 360, 240 and 150 pixels whose data URL stays under `PJ_THUMB.max` characters). **The picture itself is not stored**: it stays in memory while the project is open and is lost when the page closes.

Saved: name, notes, state, date, thumbnail (only while the stored data stay under about 800 kB), the kind of marker `g`, the colours `[hex, markerKey, x, y]`, the mode `m` and the white `w`. See the [data model](data-model.md).

## Reading modes

The card « Lecture des couleurs » lets the person choose how colours are read. The mode is stored in `m` (`PJ_MODE`).

| Mode | Value | Colour kept (`pjHexFor`) |
|---|---|---|
| Automatic white balance | `AUTO` 0 (also when `m` is absent) | `hex`: corrected with the paper as white |
| None | `NONE` 1 | `raw`: as photographed |
| White chosen by hand | `HAND` 2 | `raw` corrected with the white the person pointed at (`w`, `whiteBalance()`) |
| Exact | `EXACT` 3 | `raw` of the exact reader (screenshot or PDF page) |

`pjReread(project, mode, white)` reads the colours again at the same places; colours without a place and markers chosen by hand are kept. It needs the picture in memory (`pjCanRead`). `pjDetFor(mode)` makes the reading the first time it is needed and keeps it in `PJ.det` (photograph) or `PJ.dex` (exact). `pjIsPaper` tells the paper from a colour when the person taps the photo.

## One kind at a time

A project proposes markers of **one kind** (`acrylic`, `alcohol`, `gel`, `other`: see the [data model](data-model.md)), never a mix. The kind is stored in `g` and chosen with the switch above the list (`pjfam`, undoable).

- `pjKinds()`: the kinds you have markers of with a known colour. With fewer than two, there is no switch.
- `pjGroup(project)`: `g` while you still have markers of that kind; otherwise the kind of the first marker picked by hand; otherwise the kind of which you have the most in stock. A project saved before the kinds existed has no `g` and gets that last rule, so it never changes when other projects do.
- `pjStartGroup()`: the kind of a new project: the latest project that has one, otherwise the one you own the most of.
- `pjRows()` calls `nearest(hex, { n: 14, kind })`, so the proposals, the second choice, the « Comparer » sheet, the menu « Choisir un autre feutre » and the « à racheter » card are all of that kind. A marker picked by hand in another kind is ignored, not deleted: it comes back when the project returns to that kind.
- Searching by colour and « Couleurs proches » are not projects: they still look across every set.

## A project made from an A4 page

« Créer un projet » on the sheet « Page A4 à colorier » (`page-a4-proj.js`, `paProject`) makes a project with `a: 1`, the exact reading mode (`m` 3) and one colour per number of the page, `[hex, markerKey, null, null, n]`: the marker is the one printed in the legend, so it counts as chosen by hand, and `n` is the number on the page (`pjRows` gives it as `row.n`, and it survives a removed colour). Its thumbnail is the blank page drawn on a canvas (`paPageThumb`), the photo's when that fails.

The page itself (SVG text and PDF bytes) is too large for the notebook, so `page-a4-keep.js` keeps it in IndexedDB (`feutres-pages`, store `pages`, key = project id): `paKeepPut`, `paKeepGet`, and `paKeepPrune`, which forgets the pages of projects that are gone, each time a new page project is made. Every call resolves, never rejects: without IndexedDB, or on another device, the project shows its thumbnail and says the page is kept on the device that made it.

In the project sheet (`kind.js` → `paProjView`) the page takes the place of the photo (`data-r="ppage"`), with « Enregistrer le PDF » and « Enregistrer le SVG » (`pjpdf`, `pjsvg`) and, when the page was kept with its solution (`sol`, from 2.16), « Voir la solution » (`pjsol`, see [mystery](mystery.md)); a tap opens it in « pjimg » with `src` set to the page. The card « Lecture des couleurs » becomes `paReadHTML`: the numbered palette of the page, without the photo controls.

## The enlarged picture

The thumbnail of a project (`.pj-tb`, shown while the photo is not in memory) opens the sheet « pjimg » (`viewer.js`): the stored picture as large as the sheet allows. A tap on it, on the cross or Escape closes it. A project made before version 2.8 has a 150-pixel thumbnail; it opens too, less sharp.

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

## What to buy

`pjGaps(rows)` lists the colours your markers do not cover: no marker in stock closer than `pjOkDist` (9 for a photograph, 6 for an exact reading), a marker picked by hand always counting as covering. `pjBuyPlan(project, rows)` (`buy-plan.js`) then picks, among the sets you do not have **of the project's kind** (`pjCoverage`, `nearest(…, { pool: 'gone' })`), the one that covers most of the open colours (the closest markers in a tie), again for what is left, **three sets at most**. It returns the gaps, the sets with what each covers, and the colours no set covers. The sheet `pjbuy` (`buy.js`) shows it; a set can be put on the shopping list (`S.k.w[setId] = 1`) or marked as already owned. A set you removed counts as a set you do not have, so deleting a catalogue set you never owned is how to tell the planner what you lack.

## Files by job

| Job | Files |
|---|---|
| data and modes | `store.js`, `group.js`, `mode.js`, `detect.js`, `reread.js` |
| decisions | `rows.js`, `confidence.js` |
| markup | `html.js`, `read-html.js`, `photo.js`, `home.js` |
| sheet kind and handlers | `kind.js`, `actions.js`, `actions-read.js`, `actions-cmp.js`, `viewer.js`, `inputs.js` |
| start | `load.js`, `start.js` |
| project of an A4 page | `page-a4-proj.js`, `page-a4-keep.js` |
| what to buy | `buy-plan.js`, `buy-html.js`, `buy.js` |

## Rules for changes

- A new field of a project: add it to the type (`types/state.js`), give a default for a project that lacks it (old backups must still open), handle it in backup and merge, and test it.
- Distances and thresholds are named constants (`PJ_CLOSE`…) with a comment saying what they mean.
- Keep markup, handlers and decisions in separate files; decisions (`rows.js`, `confidence.js`, `mode.js`) never touch the page and have unit tests.

## Next

[Build and offline use](build-and-pwa.md) · [Reference of `js/projects/`](../reference/js/projects/index.md)
