# js / ui / core

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [core](index.md)

The screen machinery: layer stack, history (Android back), regions, toast, sheet head and the render loop.

## Files

- [`state.js`](detail-1.md) — Screen state: the search text, the open layers and the layer counter.
- [`kinds.js`](detail-1.md) — The registry of layer kinds. Each kind (product, marker, cart…) adds draw / update / close to it.
- [`history.js`](detail-1.md) — Android / browser « back » closes the top sheet instead of leaving the app (installed and web builds only).
- [`regions.js`](detail-1.md) — Region rendering: find the layer of an element and rewrite a [data-r] region only when its HTML changed.
- [`awake.js`](detail-1.md) — The screen stays on while a sheet asks for it (awake hook of its kind): one lock for the whole app.
- [`layers.js`](detail-1.md) — openLayer() / askClose() / closeLayer(): create and remove a sheet.
- [`toast.js`](detail-1.md) — The toast message with its optional « Annuler » button.
- [`status.js`](detail-1.md) — Writes the save status line into every [data-r="stat"] region.
- [`sheet-head.js`](detail-1.md) — The header shared by the sheets: grab bar, title, subtitle and the close button.
- [`render.js`](detail-1.md) — renderAll(): rebuilds the model and refreshes the home and every open sheet.

[detail-1.md →](detail-1.md)
