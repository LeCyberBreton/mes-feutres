# css / base

[Reference](../../index.md) › [css](../index.md) › [base](index.md)

Tokens (colours, shadows) of both themes, the reset and respect for « reduce motion ».

## Files

- `tokens-neon.css` — Design tokens of the default « Néon » theme: black paper, one fluorescent colour per function (pink = buy, cyan = in reserve, orange = out of stock, yellow = favourite, violet = find a colour / photo).
- `tokens-light.css` — Design tokens of the « Clair » theme (the original colours); the glows (--gl-*) are transparent there. Text and the colours behind white text keep a contrast of at least 4.5:1 (WCAG AA).
- `reset.css` — Reset and page frame: box model, fonts, buttons, headings, icons, hint text, the #app column and the [hidden] attribute.
- `size.css` — The sizes: texts are in rem, so they follow the text size of the browser and the display « Grand »; --tap is the smallest side of what a finger touches (44 px, more when the texts grow).
- `motion.css` — Respect for the « reduce motion » setting of the device.

[detail-1.md →](detail-1.md)
