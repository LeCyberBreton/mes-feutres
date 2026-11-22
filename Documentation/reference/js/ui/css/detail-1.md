# js / ui / css

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [css](index.md)

### `sheet.js`

The one stylesheet the code writes into at run time (so no element ever gets a style attribute).

- **`DYN`** — Run-time styling state: the sheet, the class names already created and the live rules by selector.
- **`dynSheet()`** → `CSSStyleSheet` — Returns the run-time stylesheet, creating it on first use. A constructed stylesheet is preferred (it is allowed even under a strict content-security policy); a <style> element is the fallback.
- **`dynAdd(selector, decl)`** → `CSSStyleRule` — Adds one rule at the end of the run-time stylesheet.
  - `selector` `string` — CSS selector
  - `decl` `string` — declarations, e.g. "width:40%"

### `classes.js`

Classes created on demand for a value known only at run time (percentage, stacking level).

- **`dynClass(name, decl)`** → `string` — Returns the class that applies some declarations, creating it the first time the name is asked for.
  - `name` `string` — class name, unique for those declarations (letters, digits, - and _)
  - `decl` `string` — declarations, e.g. "z-index:22"
- **`dynPct(tag, prop, v)`** → `string` — Class that sets one property to a percentage (four decimals at most).
  - `tag` `string` — short prefix, one per property: w width · h height · l left · t top
  - `prop` `string` — CSS property name
  - `v` `number` — the percentage
- **`dynZ(z)`** → `string` — Class that sets the stacking level of a sheet.
  - `z` `number` — z-index

### `colors.js`

cc(): the class that paints an element with a colour of the collection.

- **`cc(hex)`** → `string` — Class that sets --c (the colour) and --t (the readable text colour on it) for an element; the stylesheet does the painting (dots, mini dots, swatches…).
  - `hex` `string` — colour as "RRGGBB" (no #)
- **`ccs(hex)`** → `string` — Same as cc() with a leading space, ready to append to a class attribute.
  - `hex` `string` — colour as "RRGGBB" (no #)

### `live.js`

Live rules: one rule per selector whose declarations the code moves (reticle, tour, sliders).

- **`dynRule(selector)`** → `CSSStyleDeclaration` — The declarations of the live rule for a selector (created empty the first time); change them with setProperty() instead of writing to an element.
  - `selector` `string` — CSS selector, e.g. ".tour-card"
- **`dynSet(selector, props)`** — Applies several properties to a live rule at once.
  - `selector` `string` — CSS selector
  - `props` `Object<string, string>` — property → value (custom properties start with --)
- **`dynDrop(prefix)`** — Removes the live rules whose selector starts with a prefix (a sheet that is closing).
  - `prefix` `string` — start of the selectors, e.g. ".ly12 "


[← index.md](index.md)
