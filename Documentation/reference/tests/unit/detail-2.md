# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `color-convert.test.js`

Colour conversions: hex parsing, RGB / HSL, linear light.

- isHex accepts six hexadecimal digits only
- hex2rgb reads the three channels
- parseHexInput cleans what a person types
- hex -> hsl -> hex gives the colour back (within one step of rounding)
- a grey keeps the previous hue, so sliders do not jump
- linear light round trip: byteHex / linHex / lin2srgb

### `color-lab.test.js`

CIELAB and the CIEDE2000 distance, against the published reference pairs.

- hex2lab: white is L=100, black is L=0, a mid grey has no chroma
- dE00 matches the published CIEDE2000 reference pairs (4 decimals)
- dE00 of a colour with itself is 0

### `color-names.test.js`

Colour vocabulary and display helpers: contrast, lightness shift, names and families.

- textOn returns white on dark colours and dark ink on light colours
- shiftL lightens or darkens and stays inside 3..97 %
- colorName gives the plain-language name, in French
- every colour belongs to one of the known families, and the sort key orders hues
- colorName speaks English when the browser does

### `data-backup.test.js`

Backups: reading a backup file safely and summarising what it holds.

- parseBackup reads a backup file, a bare state, and refuses anything else
- parseBackup drops keys that could reach the prototype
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


[← detail-1.md](detail-1.md) · [detail-3.md →](detail-3.md)
