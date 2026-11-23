# js / mystery / ink

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [ink](index.md)

Ink stage: find the dark lead lines of a photo, wall the zones with them, draw the lines no border covers.

## Files

- [`filter.js`](detail-1.md) — Small pixel filters of the ink stage: luminance, window min / max, local levels.
- [`floor.js`](detail-1.md) — Global black level of a photo, so flat bright glass is never mistaken for a lead.
- [`detect.js`](detail-1.md) — Detect the dark lead lines (the "ink") of a photo: local contrast, hysteresis, size filter.
- [`light.js`](detail-1.md) — Light lines: thin, bright and nearly grey strokes of the photo (a white or silver binding, frets, a white seam) are too narrow for a number, so the merge would erase them. They are found here and kept as zones left white: the paper is their colour.
- [`skel.js`](detail-1.md) — Centre line of a mask: Zhang-Suen thinning, then removal of staircase corner pixels.
- [`walk.js`](detail-1.md) — Walk a 1 pixel wide skeleton into chains of vertices.
- [`pen.js`](detail-2.md) — Leads as zones to colour: the ink areas keep their own outline and take the darkest marker.
- [`stage.js`](detail-2.md) — The ink stage: find the lead lines, hide them from the colour stages, wall the zones with them, then draw the lines that no zone border already covers.

[detail-1.md →](detail-1.md)
