# js / calibrate

[Reference](../../index.md) › [js](../index.md) › [calibrate](index.md)

« Mesurer ma gamme »: read the real colour of the ink of your own markers from a photo of strokes on white paper, and keep it as the colour of each marker.

## Files

- [`plan.js`](detail-1.md) — « Mesurer ma gamme » : which markers to measure, how the strokes read on the photo are paired with them, and the patch that saves the colours.
- [`doubt.js`](detail-1.md) — « Mesurer ma gamme » : the rows to check (a stroke that looks more like another marker of the sheet) and the patch that saves the colours.
- [`photo.js`](detail-1.md) — « Mesurer ma gamme » : reading the photo of the strokes and writing the numbers as a short list.
- [`state.js`](detail-1.md) — « Mesurer ma gamme » : what the check screen shows, worked out from the state of the sheet.
- [`html-prep.js`](detail-1.md) — « Mesurer ma gamme » : the first screen (which markers, how to draw the patches, the photo button) and the screen shown while the photo is read.
- [`html-review.js`](detail-1.md) — « Mesurer ma gamme » : the check screen (the photo with numbered pins, one row per marker, the button that saves).
- `kind.js` — Layer kind « calib » : « Mesurer ma gamme », the sheet that reads the real colour of the ink of your markers from a photo.
- [`actions.js`](detail-2.md) — Handlers of « Mesurer ma gamme » : the numbers, the photo, the corrections of the pairing and the save.
- [`choose.js`](detail-2.md) — « Mesurer ma gamme » from the menu: which set to measure.

[detail-1.md →](detail-1.md)
