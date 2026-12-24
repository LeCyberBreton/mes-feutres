# CSS

[Documentation](../index.md) › [Guidelines](index.md)

How styling is written. Checked by `test_no_inline_css` and `test_headers`. The mechanism is explained in [styling](../architecture/styling.md).

## The rule: no inline CSS

- No `style="…"` in a template, in `src/html/` or in a string built by JavaScript.
- No `element.style…`, `setAttribute('style', …)`, `cssText`, `insertRule`, `<style>`, `adoptedStyleSheets` or `createElement('style')` in `src/js/` — except in `src/js/ui/css/`, the one place allowed to write a style sheet at run time.
- A style that does not change belongs in `src/css/`.
- A value known only at run time goes through a helper of `ui/css/`:

| You need | Use |
|---|---|
| to paint something with a colour of the collection | `cc(hex)` or `ccs(hex)` in the `class` attribute; the CSS uses `var(--c)` and `var(--t)` |
| a width, a height, a position in percent | `dynPct(tag, prop, value)` |
| a stacking level | `dynZ(z)` |
| a value that moves while the person drags (a spotlight, a slider) | `dynSet(selector, { '--x': value })` on a live rule |
| any other value computed once | `dynClass(name, declarations)` |

A sheet that closes calls `dynDrop(prefix)` for its live rules (`closeLayer` does it).

## Writing a rule

1. Find the folder of the part of the app (`src/css/marker/`, `src/css/projects/`…). Put the rule in the file that already styles it, or add a file and list it in the folder's `index.json`.
2. Use the tokens of `base/tokens-neon.css` and `base/tokens-light.css`: `var(--accent)`, `var(--reserve)`, `var(--out)`, `var(--fav)`, `var(--find)`, `var(--card)`, `var(--ink)`, `var(--line)`… Do not write a colour of the interface as a literal.
3. A literal colour is acceptable only when it must not follow the theme: a white or black outline over a photo or a colour, a translucent shadow.
4. Something that exists only in the dark theme goes in `src/css/theme/neon.css`, selected with `:root:not([data-theme="light"])`.
5. A new token is defined in **both** token files, with a value that is readable in each theme.
6. Check the result in both themes (the menu, « Thème »), and with the display « Grand » (at 390 and 320 px wide), the text size and « reduce motion » settings of the device.

## Classes and states

- Class names are short and say what the thing is, not how it looks.
- A state is a class switched by the code (`.on`, `.out`, `.armed`); never a style.
- `utility/spacing.css` holds a few single-purpose classes marked `!important` (they replace what a style attribute used to do): add one only when a value is needed in several places; otherwise give the component its own rule.
- Media queries are rare: the layout is one column that adapts (`@media (max-width:344px)`, `(min-width:640px)`, `prefers-reduced-motion`).

## Accessibility

- Every control has a visible label or an `aria-label` written with `T()`.
- Never rely on colour alone: a marker that is out of stock also shows a cross, a favourite also shows a star.
- Keep a visible focus; keep touch targets at least `var(--tap)` wide and high (44 px, more when the texts grow).
- Write text sizes in `rem`, never in `px`, and never under `.875rem` (14 px): they follow the browser and the display « Grand ».
- Respect `prefers-reduced-motion` (`base/motion.css` turns animations off).

## Files

One part of the screen per file, at most 100 lines, with the licence lines and `/** @file … */`. The build removes comments, so write them freely.

## Next

[Translations](i18n.md) · [Reference of `css/`](../reference/css/index.md)
