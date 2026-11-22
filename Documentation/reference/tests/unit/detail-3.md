# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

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
- a hole bigger than 2 % of the picture stays empty: a page lying on a table is not a hole of the table

### `detect-robust.test.js`

Photo reader on hard photos: a grainy photo in a dim, coloured light, and a small page lying on a table.

- a page that covers a third of the picture, on a dark table, is read
- the same on a pale table, almost the colour of the paper
- a very grainy photo in a dim yellow light is read
- the noise of a clean photo reads as zero, so its thresholds stay as they were
- too little paper to measure the noise: the answer is zero, not a guess

### `detect.test.js`

Photo reader on synthetic photos: swatches found, colours read, coloured and uneven light, manual reading.

- every swatch of a clean page is found, in reading order, with the colour that was printed
- positions are fractions of the photo and the radius a fraction of its width
- a coloured light does not change the colours read (automatic white balance by the paper)
- a light that falls off across the page is compensated
- a little camera noise and an uneven coloured light are tolerated together
- the manual reader gives the colour under a point, corrected and raw
- a smaller working size still finds the swatches

### `detect-strokes.test.js`

Stroke reader on synthetic photos: strokes of felt-tip on white paper, in a column or a grid, under a coloured and uneven light.

- every stroke of a clean sheet is found, in order, with the colour of the ink
- a coloured light and a shade across the sheet do not change the colours read
- the streaks that a felt-tip leaves along a stroke do not change its colour
- strokes drawn in rows are read row by row, left to right, even drawn by hand
- strokes drawn at an angle are found too
- printed lines, the table around the sheet and specks of dust are not strokes
- a pale ink is found, and a blank sheet gives nothing

### `exporters.test.js`

Files the person takes away: the CSV table and the printable PDF colour chart.

- the CSV starts with a byte-order mark, has one header and one row per marker, and ends with a newline
- English uses commas; text starting like a formula cannot run in a spreadsheet; quotes are doubled
- exportSets lists the sets to export, one set or all of them
- PDF text helpers: escaping, accents, widths and truncation
- pdfBuild writes a valid file: header, objects at the offsets of the xref table, trailer
- pdfChart draws every set of the chart over as many pages as needed

### `find-range.test.js`

The « by range » view of the colour search: one group per product, the filters, and what you do not have.

- every range appears once, with at most three markers, the closest first; the ranges are in the order of their best match
- the exactness levels narrow the answer: fewer ranges, and no marker farther than the level
- « Only mine » leaves out the markers that are épuisé; « all » keeps them
- « to buy » only looks at the sets you took out; without any there is nothing to buy
- a kind of marker and a marker to skip can be left out
- the kinds offered are those of your sets and those of the sets you could buy

### `i18n.test.js`

Language: detection from the browser and the stored choice, and the T() translation function.


[← detail-2.md](detail-2.md) · [detail-4.md →](detail-4.md)
