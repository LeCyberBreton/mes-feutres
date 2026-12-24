# js

[Reference](../index.md) › [js](index.md)

Source tree of the application (JavaScript). The build concatenates the files in the order of the index files.

## Sub-folders

- [`types/`](types/index.md) — Shared data shapes, written as JSDoc @typedef blocks. No code: this folder only explains what the objects look like. *(4 files, 14 items)*
- [`i18n/`](i18n/index.md) — Language of the interface: FR / EN detection and the T() translation function. *(2 files, 9 items)*
- [`util/`](util/index.md) — Small generic helpers with no knowledge of the application (DOM lookup, escaping, objects, text, numbers, ids). *(8 files, 14 items)*
- [`icons/`](icons/index.md) — The line-icon set (inline SVG paths) and the function that draws one. *(2 files, 2 items)*
- [`color/`](color/index.md) — Colour maths and vocabulary: conversions, CIELAB distance, names, families, sorting and the preset palette. Pure functions. *(9 files, 26 items)*
- [`detect/`](detect/index.md) — Photo reader: finds the printed colour swatches of a photographed page (or of a screenshot, read exactly) and reads their colours; a second entry reads strokes of felt-tip on white paper. Pure functions on pixel arrays; nothing leaves the phone. *(23 files, 33 items)*
- [`data/`](data/index.md) — Application state, persistence: settings, the patch engine, the saving queue, local storage, backups and merging. *(14 files, 39 items)*
- [`model/`](model/index.md) — The collection as the screens see it: products, sets and markers built from the catalogue and the state, plus every query on them. *(22 files, 87 items)*
- [`exporters/`](exporters/index.md) — Files the person takes away: CSV table, printable PDF colour chart and the hand-off of a file to the device. *(6 files, 13 items)*
- [`mystery/`](mystery/index.md) — Offline photo to numbered A4 colouring page (SVG and PDF): colours, zones, vector tracing, output. *(94 files, 255 items)*
- [`ui/`](ui/index.md) — Everything drawn on screen: layers (sheets), the home screen, each sheet kind, the click / input handlers and the global listeners. *(115 files, 343 items)*
- [`projects/`](projects/index.md) — Projects: a photo of a printed colour chart becomes a list of the closest markers you own. *(64 files, 319 items)*
- [`film/`](film/index.md) — The video of a page « Ma photo mystère » (the photo becomes a page, which colours itself), made on the device. Outside the public page: in video.js, loaded when it is asked for. *(11 files, 38 items)*
- [`calibrate/`](calibrate/index.md) — « Mesurer ma gamme »: read the real colour of the ink of your own markers from a photo of strokes on white paper, and keep it as the colour of each marker. *(9 files, 32 items)*
- [`tour/`](tour/index.md) — The guided tour: dims the screen, outlines one real control at a time and explains it. It never changes the data. *(13 files, 34 items)*
- [`boot/`](boot/index.md) — Start-up: service worker, deep links and the first render. *(3 files, 4 items)*


[detail-1.md →](detail-1.md)
