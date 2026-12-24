# Styling

[Documentation](../index.md) › [Architecture](index.md)

Where the CSS lives, how the themes work and how colours chosen at run time reach the screen without a single style attribute. Code: [`src/css/`](../reference/css/index.md) and [`js/ui/css/`](../reference/js/ui/css/index.md).

## The style sheet

`src/css/` holds the CSS in small files, one folder per part of the app: `base`, `header`, `home`, `dots`, `sheets`, `common`, `marker`, `editor`, `find`, `photo`, `help`, `lists`, `cart`, `projects`, `theme`, `tour`, `utility`. The build concatenates the files in the order of the `index.json` files and removes the comments, so **the order is the cascade**: the base first, the parts of the app next, then `theme/` (touches of the neon theme), `tour/` and `utility/`.

A new rule goes in the folder of the part of the app it styles. A new folder must be listed in `src/css/index.json`, at the right place of the cascade.

## Tokens and themes

Colours, shadows and glows are CSS custom properties, defined in two files of `base/`:

- `tokens-neon.css` — the theme « Néon » (no longer the default since 2.10): black paper and one fluorescent colour per function. `--accent` pink = buy, `--reserve` cyan = in reserve, `--out` orange = out of stock, `--fav` yellow = favourite, `--find` violet = find a colour or read a photo.
- `tokens-light.css` — the light theme, **the default since 2.10** (nothing chosen yet), selected by `:root[data-theme="light"]`.

Rules use the tokens (`var(--accent)`) for the colours of the interface, so one file is enough to restyle a theme. A literal colour is kept for what must not follow the theme: white or black outlines drawn over a photo or a colour, and translucent shadows. What exists only in the dark theme (glows, outlines) lives in `theme/neon.css`, selected by `:root:not([data-theme="light"])`. The app icons use the same colours; a test compares them.

**Backdrops.** `theme/backdrop.css` is **generated** (`python3 tools/make_backdrop.py`, code in `tools/artwork/backdrop.py`): a fixed `body::before` carries a line-art picture of the adult colouring-book kind, a mandala in Néon and botanical foliage in Clair, as an SVG data URL, so nothing is downloaded. Do not edit the file by hand: change the generator and run it. Cards and sheets are opaque, the header is slightly translucent.

`ui/menu/theme.js` sets `data-theme` on `<html>`; « auto » follows `prefers-color-scheme` and `boot()` listens for its changes. `base/motion.css` respects « reduce motion ».

## Sizes

Text sizes are in `rem`: they follow the text size of the browser. `base/size.css` holds `--tap`, the smallest side of what a finger touches, and the display « Grand » (`data-size="big"` on `<html>`, set by `ui/menu/size.js`, kept in `localStorage` under `feutres-size`), which enlarges the root size by 30 %. `theme/big.css` puts fewer things side by side in that display. The colour palette (nine columns) is the one place with smaller targets.

## No inline CSS

No element gets a `style` attribute, no template contains one, and JavaScript never writes to `element.style`. A test fails when `style=`, `.style`, `cssText`, `insertRule`, `<style` or `adoptedStyleSheets` appear in a file of `src/js` outside `src/js/ui/css/`, or when `style=` appears in a template or a style sheet.

## Values known only at run time

A colour of the collection, a percentage on a photo or a stacking level cannot be written in advance. They become **classes created on demand**, in one stylesheet that only `ui/css/` may touch. `dynSheet()` prefers a constructed stylesheet (it also works under a strict content-security policy) and falls back to a `<style>` element.

| Helper | Use |
|---|---|
| `cc(hex)`, `ccs(hex)` | the class that sets `--c` (the colour) and `--t` (the readable text colour); the CSS paints dots, mini dots and swatches with `var(--c)`. `ccs` adds a leading space. |
| `dynPct(tag, prop, v)` | a class that sets one property to a percentage (`w` width, `h` height, `l` left, `t` top): the rings on a photo |
| `dynZ(z)` | a class that sets a `z-index`: the stacking of the sheets |
| `dynClass(name, decl)` | the general form: one class for one set of declarations, created once |
| `dynRule(selector)`, `dynSet(selector, props)` | a *live* rule whose declarations move (tour spotlight, sliders): change them with `setProperty` |
| `dynDrop(prefix)` | removes the live rules of a sheet that closes |

Example: the template `` `<span class="dot${ccs(m.color)}">` `` gives `class="dot k3f7fd9"` and the stylesheet gets `.k3f7fd9{--c:#3f7fd9;--t:…}`.

The decision is always the same: a fixed look is a rule in `src/css/`; a value computed at run time goes through a helper above; never a style attribute.

## Naming and structure

- One file = one part of the screen, at most 100 lines, starting with the licence lines and a `/** @file … */` comment (the build removes it).
- Class names are short and describe the thing (`.dot`, `.tile`, `.sheet`, `.pj-cl`), not its look. States are classes switched by the code (`.on`, `.out`, `.armed`); the ones that are not tied to a part of the app are in `utility/states.css`.
- Spacing helpers used by the markup instead of style attributes are in `utility/spacing.css`.

## Next

[Translations](i18n.md) · [Guidelines for CSS](../guidelines/css.md) · [Reference of `css/`](../reference/css/index.md)
