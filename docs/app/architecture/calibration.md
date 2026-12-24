# Measuring your own range

[Documentation](../index.md) › [Architecture](index.md)

The catalogue colours are approximate: read from a screen or a photo of a box. « Mesurer ma gamme » measures the **real colour of the ink** of the person's own markers: draw a stroke of each on white paper, photograph the sheet, and each colour is kept as the person's own colour of that marker (`S.c`), which always wins over the catalogue. Code: [`js/calibrate/`](../reference/js/calibrate/index.md). It uses the [stroke reader](photo-reader.md) and the [model](data-model.md).

## Life of a measure

```text
menu or marker ─▶ calChoose (which set) ─▶ sheet « calib » ─▶ photo ─▶ calRead ─▶ check ─▶ change({ c: … })
```

1. **Which markers** (`plan.js`): `calFirst(set)` proposes the next 12 markers without a colour of their own (`CAL.first`); the person can type other numbers (`calParse`, at most 40 on one sheet, `CAL.max`). `calSpec` writes the list back as `600-611, 620`.
2. **Draw and photograph**: one stroke per marker, in the order of the numbers, from top to bottom, on white paper in daylight. `calRead(file, expect)` loads the picture (`pjCanvas`) and calls `detectStrokes`.
3. **Pairing**: the strokes are paired with the markers in reading order (`calSlots`). When it is wrong the person fixes it from the check screen: swap two rows (`calSwap`), say that a marker has no stroke (`calGap`: the next strokes move down), or drop a stroke that is a mark on the paper (`calDrop`).
4. **Doubts** (`calDoubts`): a row is flagged when its stroke is more than 10 away from the colour the marker has now *and* clearly closer to another marker of the sheet (by more than 4): the strokes are most likely out of order. A flagged row is not saved until the person confirms it. A marker without a known colour cannot be checked.
5. **Save** (`calPatch`): `{ c: { 'setId:num': 'RRGGBB' } }` through `changeU`, so a toast offers « Annuler ». The undo restores the previous colours (a colour that was absent comes back as `''`, which reads as absent).

## The stroke reader

`detectStrokes(img, { max, expect })` (`detect/strokes.js`) is the swatch reader with other rules, because a stroke is long and thin, not compact. It keeps the paper and lighting steps, then uses a loose edge test (`te` 12) and a more sensitive ink test (`ti` 5), so that a pale ink or a dry stroke still shows, and a lighter erosion. `detKeepStrokes` keeps the shapes that are thick enough, that do not touch the border and that are not huge; a printed line or a table border is too thin or too big, and dust too small. The colour is the median of the **inside** of the stroke (`detStrokeInterior`), away from its edge, where the ink is lighter and the paper shows through.

## Limits

- It measures what the camera saw through the light on this sheet: automatic white balance corrects a coloured lamp, not a glare or a hard shadow across a stroke. Draw the strokes away from the window and check the flagged rows.
- A stroke thinner than about a millimetre (a fine liner) is not found; draw it thicker.
- It never changes the catalogue: only `S.c`, and only for the markers on the sheet.

## Rules for changes

- Keep the reader (`detect/`) free of the page; the sheet and its handlers (`calibrate/`) hold no pixel code.
- The pairing and the patch are pure functions with unit tests (`tests/unit/calibrate-plan.test.js`); the journey has end-to-end tests (`tests/e2e/test_calibrate*.py`) on a drawn photograph (`fixtures.strokes_page`).
- Test a change of the stroke reader with the synthetic strokes of `tests/unit/synth-strokes.js`, then by hand with a real sheet.

## Next

[Photo reader](photo-reader.md) · [Projects](projects.md) · [Reference of `js/calibrate/`](../reference/js/calibrate/index.md)
