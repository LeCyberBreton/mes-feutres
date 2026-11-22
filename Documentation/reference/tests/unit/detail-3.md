# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `detect.test.js`

Photo reader on synthetic photos: swatches found, colours read, coloured and uneven light, manual reading.

- every swatch of a clean page is found, in reading order, with the colour that was printed
- positions are fractions of the photo and the radius a fraction of its width
- a coloured light does not change the colours read (automatic white balance by the paper)
- a light that falls off across the page is compensated
- a little camera noise and an uneven coloured light are tolerated together
- the manual reader gives the colour under a point, corrected and raw
- a smaller working size still finds the swatches

### `exporters.test.js`

Files the person takes away: the CSV table and the printable PDF colour chart.

- the CSV starts with a byte-order mark, has one header and one row per marker, and ends with a newline
- English uses commas; text starting like a formula cannot run in a spreadsheet; quotes are doubled
- exportSets lists the sets to export, one set or all of them
- PDF text helpers: escaping, accents, widths and truncation
- pdfBuild writes a valid file: header, objects at the offsets of the xref table, trailer
- pdfChart draws every set of the chart over as many pages as needed

### `i18n.test.js`

Language: detection from the browser and the stored choice, and the T() translation function.

- a French browser gets French, any other gets English
- T returns the French sentence as is, and fills {0} {1} placeholders
- T translates to English when the page is in English, and falls back to the French text
- a hostile key does not reach the object prototype
- every English entry keeps the placeholders of its French key
- applyLang sets the page language and title

### `model-build.test.js`

The model built from the catalogue and the state: products, sets, markers, statistics.

- the catalogue gives five products and seven sets
- a marker carries its stock, colour, favourite and note from the state
- markerByKey finds a marker, and refuses unknown keys
- a custom product and set are added; a deleted one (z) disappears; excluded numbers are hidden
- setStats and totals add up reserve, out of stock, purchases, favourites and notes
- set names: short form drops the word "couleurs", full form adds the tag

### `model-cart.test.js`

The shopping list: prices, links, quantities, groups, totals, the text to share and the purchase patch.

- parsePrice accepts "1,20", "1.2", "12" and refuses the rest
- parseLink adds https://, and refuses scripts, other schemes, spaces and bare words
- quantity, price, link and currency read the settings safely
- the list groups the out-of-stock and to-buy markers by set, with totals
- cartText writes the list to share, and says when there is nothing to buy
- boughtPatch puts the bought quantity back in reserve and clears the flags and the quantity

### `model-search.test.js`

Searching the collection: list filters, text search, sorting by hue, and the closest marker to a colour.

- each filter keeps only the matching markers
- "nocol" lists the markers whose colour is not known yet
- a number is found whole or without its leading zeros; text is found without accents or case
- a colour name finds the markers of that colour
- a family filter keeps only that family; sorting by hue orders the markers
- nearest finds the marker with the same colour first, at distance 0
- nearest can skip a marker, ignore out-of-stock ones and cap the distance
- closeWord turns a distance into a word

### `model-spec.test.js`

Number lists of a set ("1-10, 12, A3"): ranges, padding, duplicates, errors and limits.

- a list of numbers and ranges becomes the numbers, in order, without duplicates
- leading zeros are kept across a range
- names with letters are accepted as they are
- an empty or missing text gives an empty list
- bad ranges and symbols are reported, the rest is still read
- a huge list is cut with an ellipsis instead of freezing the page

### `projects-confidence.test.js`

How sure a proposal is: second choice, hesitation between two markers that differ, and the words for the distance.

- the second choice is the next marker you still have; with nothing else the proposal is sure
- two markers that differ and are nearly as close to the colour are a hesitation
- a second marker clearly farther away is not a hesitation
- two markers that nobody tells apart are interchangeable: no need to choose
- an exact colour is held to a finer scale than a photographed one
- the same marker is never its own second choice, and a nearer one is not a second choice
- the words for a distance: generous for a photo, the usual scale for an exact colour


[← detail-2.md](detail-2.md) · [detail-4.md →](detail-4.md)
