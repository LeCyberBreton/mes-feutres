# js / ui / cart

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [cart](index.md)

### `html.js`

Markup of the shopping list: one item, one group, the footer with the total.

- **`cartItemHTML(g, m)`** → `string` — One marker of the shopping list: dot, tags, quantity buttons and the « Acheté » button.
  - `g` `Object` — its group (see cartGroups)
  - `m` `Marker` — the marker (see mInfo)
- **`cartGroupHTML(g)`** → `string` — One set of the shopping list: heading, price and link chips, items and group footer.
  - `g` `Object` — the group (see cartGroups)
- **`cartFootHTML(t)`** → `string` — Footer of the shopping list: estimated total and the share / copy buttons.
  - `t` `Object` — cartTotals()

### `wish.js`

The sets to buy in the shopping list: one line per set, with its link and the « Acheté » button.

- **`cartWishRowHTML(s)`** → `string` — One set to buy: its colours, its name, the shop link (if any) and the buttons.
  - `s` `MarkerSet` — a set from wishSets()
- **`cartWishHTML(ws)`** → `string` — The group « Coffrets à acheter » of the shopping list.
  - `ws` `MarkerSet[]` — the sets to buy (wishSets())


[← index.md](index.md)
