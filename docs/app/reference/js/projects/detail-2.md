# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `reread.js`

Reading the colours of a project again at the same places, and telling the paper from a colour.

- **`pjReread(p, m, white)`** → `Array<Array>` — The colours of a project read again where they were first read, for another reading mode. A colour that has no place on the photo and the markers chosen by hand are kept as they are.
  - `p` `Object` — the project
  - `m` `number` — the new reading mode
  - `white` `string` — the reference white of mode HAND ("" otherwise)
- **`pjIsPaper(sm, det)`** → `boolean` — True when what was read under a tap is the paper (or the background of a screenshot), not a colour.
  - `sm` `{hex: string, raw: string}` — the point, as the photo reader returns it
  - `det` `Detection` — the reading it comes from

### `confidence.js`

How sure the proposal for a colour is: the second choice, and whether it comes as close as the first.

- **`PJ_CLOSE`** — Two markers that are not told apart by the colour read when the second is less than this farther away (CIEDE2000).
- **`PJ_TWIN`** — Two markers closer to each other than this (CIEDE2000) are interchangeable: no need to choose.
- **`pjConfidence(use, ok, exact)`** → `{alt: ?Object, gap: number, sep: number, conf: string}` — The second choice for a colour, and what it means for the first one: when two markers that do not look alike are nearly as close to the colour read, the proposal is a hesitation (conf "close").
  - `use` `{m: Marker, d: number}` — the marker proposed
  - `ok` `Array<{m: Marker, d: number}>` — the markers you still have, nearest first
  - `exact` `boolean` — the colour was read exactly

### `rows.js`

For each colour read on the page: the marker to use and the ideal one when it is épuisé.

- **`photoWord(d, exact)`** → `string` — The word for the distance between a colour read on a picture and a marker. A printed, photographed colour is never exact, so the scale for a photo is generous; an exact colour has the usual scale.
  - `d` `number` — CIEDE2000 distance
  - `exact` `boolean` — the colour was read exactly (screenshot or PDF page)
- **`pjRows(p)`** → `Array<Object>` — One row per colour read on the page: the marker to use from your boxes, the ideal marker when you have run out of it, and how sure the choice is (conf: sure, close, pick = chosen by hand, none). Only the kinds of markers of the project are proposed (pjGroups), glitter sets never by themselves: a marker of another kind, even one picked by hand earlier, is left out while the project does not use that kind, except a glitter one, which the person chose and is kept (glits: the glitter ones to swap in, when asked for).
  - `p` `Object` — the project
- **`pjNeeds(rows)`** → `Marker[]` — Everything to buy for a project: the chosen or ideal markers that are épuisé or already on the shopping list.
  - `rows` `Array` — rows from pjRows()
- **`pjPending(rows)`** → `Object[]` — The markers a project needs that are épuisé and not yet on the shopping list.
  - `rows` `Array` — rows from pjRows()
- **`mLabel(m)`** → `string` — A marker as text: "Brand 123 (épuisé)".
  - `m` `Marker` — the marker (see mInfo)

### `done.js`

The numbers already coloured in a project: one touch on a number marks it, the rows still to colour come first, a bar shows how far the colouring is, and the project can then be marked as finished. Kept in the project as `dn` (key of a colour → 1, 0 once unmarked).

- **`pjDoneKey(e)`** → `string` — The key of a colour of the project that stays the same when other colours are removed or read again: its number on an A4 page, otherwise its place on the photo.
  - `e` `Array` — an entry of p.p
- **`pjIsDone(p, e)`** → `boolean` — Whether a colour of the project is marked as coloured.
  - `p` `Object` — the project
  - `e` `Array` — an entry of p.p
- **`pjDoneOrder(rows)`** → `Array` — The rows in the order to show them: the colours still to colour first, then the ones done.
  - `rows` `Array` — rows from pjRows()
- **`pjProgHTML(p, rows)`** → `string` — The bar of progress above the rows, the way to « À la table », and when everything is coloured the offer to mark the project as finished.
  - `p` `Object` — the project
  - `rows` `Array` — rows from pjRows()
- **`pjDoneBtn(r)`** → `string` — The button at the start of a row: the number of the page (or a circle), ticked once coloured.
  - `r` `Object` — a row from pjRows()
- **`ACT.pjdone(t, L)`** — Marks a colour of the project as coloured, or not any more (from the project or from « À la table »).

### `buy-plan.js`

« Quoi acheter » : the fewest sets of the catalogue that would cover the colours of a project that your markers do not cover.

- **`pjOkDist(exact)`** → `number` — The largest distance for which a marker covers a colour of a project: « proche » on a photo, « très proche » on an exact colour.
  - `exact` `boolean` — the colour was read exactly (screenshot or PDF page)
- **`pjGaps(rows)`** → `Array<Object>` — The colours that no marker of yours covers well enough (a marker picked by hand always counts as covering).
  - `rows` `Array<Object>` — rows from pjRows()
- **`pjCoverage(gaps, kinds)`** → `Map<MarkerSet, Map<number, {r: Object, m: Marker, d: number}>>` — For each set you do not have (of the kind of the project), the markers that cover the colours your own markers leave open.
  - `gaps` `Array<Object>` — rows from pjGaps()
  - `kinds` `string[]` — the kinds of marker of the project ([] for any)
- **`pjBuyPlan(p, rows)`** → `{gaps: Object[], picks: Array<{set: MarkerSet, hits: Array<{r: Object, m: Marker, d: number}>}>, left: Object[]}` — What to buy to cover a project: sets chosen one after the other, each time the one that covers the most colours still open (the closest markers in a tie), three sets at most.
  - `p` `Object` — the project
  - `rows` `Array<Object>` — rows from pjRows()

### `home.js`

The home screen « Que veux-tu faire ? »: the three choices, the project to go on with, then the other projects.

- **`pjChoice(icon, title, text)`** → `string` — What a choice shows: icon, title, a few words, arrow.
  - `icon` `string` — name of the icon
  - `title` `string` — the choice
  - `text` `string` — a few words under the title
- **`pjChoicesHTML()`** → `string` — The three choices, always there: find the markers of a coloring page, turn a photo into a page, see the markers.
- **`pjFar(p, wide)`** → `string` — How far a project is: « 7 sur 18 coloriées » once a colour is ticked, otherwise the number of colours.
  - `p` `Object` — the project
  - `wide` `boolean` — room for the whole sentence; without it « 7 sur 18 », never cut under a small thumbnail
- **`pjCard(p, cls)`** → `string` — A project: its thumbnail (ticked once finished), its name, how far it is.
  - `p` `Object` — the project
  - `cls` `string` — « pj-go » for the wide card of the project to go on with
- **`projHomeHTML()`** → `string` — The home screen: the choices, « Continuer » with the newest project that is not finished, then the others.


[← detail-1.md](detail-1.md) · [detail-3.md →](detail-3.md)
