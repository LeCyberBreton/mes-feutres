# js / ui / css

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [css](index.md)

Styling decided at run time (colours of markers, percentages, stacking). The code never writes a style attribute: it asks this folder for a class or a live rule in one dedicated stylesheet.

## Files

- [`sheet.js`](detail-1.md) — The one stylesheet the code writes into at run time (so no element ever gets a style attribute).
- [`classes.js`](detail-1.md) — Classes created on demand for a value known only at run time (percentage, stacking level).
- [`colors.js`](detail-1.md) — cc(): the class that paints an element with a colour of the collection.
- [`live.js`](detail-1.md) — Live rules: one rule per selector whose declarations the code moves (reticle, tour, sliders).

[detail-1.md →](detail-1.md)
