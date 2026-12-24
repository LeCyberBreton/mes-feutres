# js / ui / cart

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [cart](index.md)

### `html.js`

Markup of the shopping list: one item, one group, the footer with the total.

- **`cartQtyHTML(m, at, mid)`** → `string` — The quantity buttons of a line of the list, what comes after them (a price, links) and the × that takes the marker off the list.
  - `m` `Marker` — the marker, with its quantity (m.q)
  - `at` `string` — its data-set and data-num attributes
  - `mid` `string` — markup between the quantity and the ×
- **`cartUnpricedHTML(m)`** → `string` — A marker of the list by supplier that no chosen supplier sells at a known price: its quantity, a button that opens its card to give it a price, the × and « Acheté ».
  - `m` `Marker` — the marker, with its quantity (m.q)
- **`cartItemHTML(g, m)`** → `string` — One marker of the shopping list: dot, tags, quantity buttons and the « Acheté » button.
  - `g` `Object` — its group (see cartGroups)
  - `m` `Marker` — the marker (see mInfo)
- **`cartGroupHTML(g)`** → `string` — One set of the shopping list: heading, price and link chips, items and group footer.
  - `g` `Object` — the group (see cartGroups)
- **`cartFootHTML(t)`** → `string` — Footer of the shopping list: estimated total and the share / copy buttons.
  - `t` `Object` — cartTotals(), or {priced, unpriced, total, ship, unit: "m", det} for a list read by supplier (det: the total of each supplier)

### `mode.js`

How the shopping list is read: the three choices at the top of the list and the sentence that explains the chosen one.

- **`cartModeNote(mode)`** → `string` — What each way of reading the list does, in one sentence.
  - `mode` `string` — "set", "best", "opt" or "one"
- **`cartModeHTML(mode)`** → `string` — The three ways to read the list — the price of each set, the cheapest between the suppliers (opens on the best total, shipping included; « Le moins cher de chaque feutre » is in the comparison), everything at one supplier — with the sentence that says what the chosen one does, and a way to add suppliers when there are none.
  - `mode` `string` — the current one: "set", "best", "opt" or "one"

### `supplier.js`

The shopping list by supplier: the comparison of the suppliers and the lines of each supplier with its subtotal and its shipping (the choice of how to read the list is in mode.js).

- **`cartSupSum(n, x, free)`** → `string` — One line of an amount with what it is made of: « 12 feutres · 9,50 € + port 4,90 € ».
  - `n` `number` — how many markers
  - `x` `{sub: number, ship: number}` — the price of the markers and the shipping
  - `free` `boolean` — the supplier has shipping costs, free for this order
- **`cartOptions(mode, one)`** → `Array<Object>` — The options of the comparison: the cheapest marker by marker, the best total, and each supplier alone.
  - `mode` `string` — the current mode
  - `one` `string` — the supplier of the mode « un seul fournisseur »
- **`cartCompareHTML(mode, one, open)`** → `string` — The card that compares buying the list at each supplier, shipping included. Closed it is one line with the current choice and its total; open, every option is a button that chooses it.
  - `mode` `string` — the current mode
  - `one` `string` — the supplier of the mode « un seul fournisseur »
  - `open` `boolean` — the options are shown
- **`cartSupLineHTML(l, move)`** → `string` — One line of a supplier: dot, name, quantity, price, the buttons that open the link and change the supplier, the × and « Acheté ».
  - `l` `{m: Marker, pr: number, ln: string, sub: number, many: boolean}` — the line from cartPlan()
  - `move` `boolean` — the supplier of a marker can be changed (list by supplier, not one supplier)
- **`cartSupHTML(plan, mode)`** → `string` — The list at its suppliers: for each one its lines, the price of the markers, the shipping and the total, the buttons « Tout acheté » and « Copier », then the markers that no chosen supplier sells at a known price.
  - `plan` `Object` — from cartPlan()
  - `mode` `string` — the mode of the list

### `wish.js`

The sets to buy in the shopping list: one line per set, with its link and the « Acheté » button.

- **`cartWishRowHTML(s)`** → `string` — One set to buy: its colours, its name, the shop link (if any) and the buttons.
  - `s` `MarkerSet` — a set from wishSets()
- **`cartWishHTML(ws)`** → `string` — The group « Coffrets à acheter » of the shopping list.
  - `ws` `MarkerSet[]` — the sets to buy (wishSets())


[← index.md](index.md)
