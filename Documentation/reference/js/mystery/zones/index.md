# js / mystery / zones

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [zones](index.md)

Zone clean-up: merge zones too small or too thin for a number, cut thin parts, compact the palette.

## Files

- [`adjacent.js`](detail-1.md) — Zone adjacency: shared border length between every pair of neighbouring zones.
- [`apply.js`](detail-1.md) — Merge the listed zones into their most similar neighbour and relabel the map.
- [`unwall.js`](detail-1.md) — Open the light lines around a zone that they wall in on every side when the zone has no room for its number. The strings and frets of a guitar neck make such cells: without this the cell became a line too, then a white patch of paper. Opened, it joins the cells beyond the line.
- [`spots.js`](detail-1.md) — Where a zone number fits: exact box test on the distance map, with clearance.
- [`thin.js`](detail-1.md) — Remove the parts of zones that are too thin to colour (morphological opening).
- [`merge.js`](detail-1.md) — Remove the zones that cannot carry a number: too small or too thin.
- [`compact.js`](detail-1.md) — Palette bookkeeping around the merge step.
- [`cells.js`](detail-1.md) — Mystery cut, the cells: a jittered Voronoi tiling and the zones it makes with the colour zones (each cell keeps the colour of the zone it comes from).
- [`split.js`](detail-2.md) — Mystery cut: every colour zone is cut into cells of about `cellMm`, so the outlines no longer show the picture; neighbouring cells often carry the same number.

[detail-1.md →](detail-1.md)
