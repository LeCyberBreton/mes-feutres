# js / mystery / zones

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [zones](index.md)

Zone clean-up: merge zones too small or too thin for a number, cut thin parts, compact the palette.

## Files

- [`adjacent.js`](detail-1.md) — Zone adjacency: shared border length between every pair of neighbouring zones.
- [`apply.js`](detail-1.md) — Merge the listed zones into their most similar neighbour and relabel the map.
- [`spots.js`](detail-1.md) — Where a zone number fits: exact box test on the distance map, with clearance.
- [`thin.js`](detail-1.md) — Remove the parts of zones that are too thin to colour (morphological opening).
- [`merge.js`](detail-1.md) — Remove the zones that cannot carry a number: too small or too thin.
- [`compact.js`](detail-1.md) — Palette bookkeeping around the merge step.

[detail-1.md →](detail-1.md)
