# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `data-backup.test.js` (continued)

- backupText writes the whole state with the application name and version
- backupSummary counts reserve, out of stock, custom colours, sets, projects, favourites and notes

### `data-merge-notes.test.js`

Merging favourites and notes, hostile backups and very large notes.

- a note is added where mine is empty; my different note is kept
- a backup value of 0 or empty never removes mine; neutral entries are skipped
- "backup wins" replaces my note; keep / all are idempotent and can be undone
- hostile backups cannot reach the prototype, and legitimate neighbours still come through
- a very large note is carried as is (the screen caps it at 500 characters when reading)

### `data-merge.test.js`

Merging a backup into the current state: what is added, what differs, idempotence and undo.

- the current state is never modified by planning
- stock: new entries are kept, conflicts are only in "all", neutral entries are skipped
- colours, sets, projects and the shopping list are brought over by category
- flags and the version number are never merged
- "keep mine" is idempotent: nothing is left to add afterwards
- "backup wins" makes both states identical
- both choices can be undone with inversePatch
- edge cases: empty backup, empty state, garbage and old 2-element stock arrays

### `data-patch.test.js`

The patch engine: norm, applyPatch and inversePatch (the base of saving, undo and merging).

- norm makes any value a state with every part present
- applyPatch merges deeply and replaces leaves, arrays included
- applyPatch copies the values it stores (later changes to the patch do not leak in)
- applyPatch ignores undefined and keys that reach the prototype
- inversePatch gives the patch that undoes a change
- inversePatch does not follow hostile keys

### `data-state.test.js`

The saving flow: how a change reaches the state, the queue of pending changes and the undo.

- change updates the state, queues the patch, schedules the save and redraws
- changeU also shows a message with an undo that puts everything back
- viewFrom shows the saved state plus what is being saved plus what is waiting
- a stock change that clears the markers also resets the quantity to buy
- status texts: one per state of the saving, in the language of the page
- favourites and notes are patches on m; a note is capped at 500 characters and trimmed

### `detect-digital.test.js`

Telling a screenshot or a PDF page from a photograph (flat background) and finding the background colour.

- a digital page has most of its pixels in one exact colour, a photograph almost none
- the bar for « digital » is high: half of the picture in one colour
- the background is the most common colour, whatever its shade
- a photograph has no background colour of its own (no colour covers 8 % of it)

### `detect-exact.test.js`

The exact reader: screenshots and PDF pages give back the colours they contain, whatever the background.

- every colour comes back exactly, in reading order, on a white, cream, dark or grey page
- a number cut out of a swatch (in the colour of the page) does not hide the swatch nor change its colour
- a tap gives the colour under it, and the colour of the page when it lands on the background
- the same page read as a photograph still finds every swatch, and does not claim to be exact
- a flat page has nothing to read, in exact mode too

### `detect-flat.test.js`

Photo reader on images that have nothing to read: flat pages, screens, tiny pictures, one lonely swatch.

- a perfectly flat page (screenshot, PDF) gives its colour as paper and no swatch, without failing
- detPaper finds the paper even when no pixel is brighter than the others (flat page)
- a tiny picture comes back empty
- fewer than three swatches is not a palette
- dust and specks much smaller than the swatches are ignored

### `detect-holes.test.js`

Filling the small holes of ink shapes (the number printed in a swatch) without filling frames, letters or open shapes.

- a small hole inside a solid shape is filled
- the mask given is not modified
- the inside of a thin frame stays empty: the hole is larger than the line around it
- a gap that reaches the border of the picture is not a hole
- an open shape (a "C") is left alone
- every swatch with a hole is filled, each by the shape around it


[← detail-1.md](detail-1.md) · [detail-3.md →](detail-3.md)
