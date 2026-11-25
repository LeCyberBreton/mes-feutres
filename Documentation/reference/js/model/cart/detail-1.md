# js / model / cart

[Reference](../../../index.md) › [js](../../index.md) › [model](../index.md) › [cart](index.md)

### `settings.js`

What is stored for the shopping list: quantities, prices, links and the currency.

- **`kq(key)`** → `number` — Quantity to buy of a marker: 1 to 99, default 1.
  - `key` `string` — "setId:number"
- **`kg(sid)`** → `Object` — The price and link record of a set (S.k.g), or an empty object.
  - `sid` `string` — set id
- **`kPrice(sid)`** → `number` — Price of one marker of a set; 0 when none.
  - `sid` `string` — set id
- **`kLink(sid)`** → `string` — Shop link of a set (http or https only), or "".
  - `sid` `string` — set id
- **`kCur()`** → `string` — Currency symbol shared by the whole list (€ or $ by default).

### `parse.js`

Reading a typed price and a typed shop link.

- **`parsePrice(s)`** → `{v?: number, err?: number}` — Reads a typed price: "1,20", "1.2 €", "12". Empty gives { v: 0 }; anything else gives { err: 1 }.
  - `s` `string` — typed text
- **`parseAmount(s, max)`** → `{v: number, err: number}` — Reads an amount of money as typed or stored: « 4,90 », « 4.90 € », « € 1 234,50 », « 12 CHF ». The currency and the spaces are left out; with both separators, the last one is the decimal point.
  - `s` `*` — typed text, or a stored number
  - `max` `number` — the amount must stay under this
- **`parseLink(s)`** → `{v?: string, err?: number}` — Reads a typed shop link: "shop.example/x" becomes an https address; empty gives { v: "" }; a non- web address gives { err: 1 }.
  - `s` `string` — typed text

### `groups.js`

The shopping list grouped by set, and its totals.

- **`cartGroups()`** → `Array<Object>` — The shopping list grouped by set: markers to buy (épuisés and « acheter plus tard »), quantity, price and link.
- **`cartTotals(gs)`** → `Object` — Totals of the groups: markers, pieces, total price and how many sets have no price.
  - `gs` `Array<Object>` — groups from cartGroups()

### `plan.js`

The shopping list by supplier: the cheapest supplier of each marker, the best total shipping included, or everything at one supplier, and the comparison of the suppliers.

- **`cartMode()`** → `string` — How the list is read: by set (the prices of the sets), by supplier (« best »: the cheapest supplier of each marker; « opt »: the combination of suppliers with the lowest total, shipping included), or at one supplier.
- **`cartOne()`** → `string` — The supplier chosen for the mode « un seul fournisseur »: the one stored when it still exists, else the first.
- **`supShipping(s, sub)`** → `number` — The shipping a supplier asks for an order: nothing from the free-shipping amount, nothing for an empty order.
  - `s` `{sp: number, fr: number}` — the supplier
  - `sub` `number` — the price of the markers
- **`cartItems()`** → `Marker[]` — Every marker of the shopping list, with its quantity (m.q).
- **`cartForced(m)`** → `string` — The supplier the person chose for a marker in the list by supplier (S.k.ov), or "".
  - `m` `Marker` — the marker
- **`cartCheapest(qs)`** → `?Object` — The quote with the lowest price (the first by name in a tie).
  - `qs` `Array<Object>` — quotes from supQuotes(), priced ones
- **`cartBuild(rows, pick)`** → `{groups: Array<Object>, unpriced: Marker[], sub: number, ship: number, total: number}` — Divides the markers between suppliers, each marker going to the quote that `pick` gives it.
  - `rows` `Array<{m: Marker, qs: Object[]}>` — each marker with its priced quotes
  - `pick` `function(Marker, Object[]): ?Object` — the quote of a marker, or null for none
- **`cartRows()`** — Every marker of the list with its priced quotes. @returns {Array<{m: Marker, qs: Object[]}>}
- **`cartPlan(mode, one)`** → `Object` — The list divided between suppliers. « best »: each marker goes to the supplier that sells it the cheapest, or to the one the person chose for it. « opt »: the combination with the lowest total, shipping included. « one »: everything goes to the given supplier. A marker with no price there is left out (unpriced).
  - `mode` `string` — "best", "opt" or "one"
  - `one` `string` — the supplier of the mode « one »

### `compare.js`

The shopping list by supplier: the best total, shipping included, the plan of the current mode and the comparison of the suppliers.

- **`cartOptimal(rows)`** → `Object` — The combination of suppliers with the lowest total, shipping included: every group of at most eight suppliers is tried, each marker going to the cheapest supplier of the group; the groups that sell the most markers come first.
  - `rows` `Array<{m: Marker, qs: Object[]}>` — from cartRows()
- **`cartCurrent()`** → `?Object` — The plan of the mode the list is read in, null when it is read by set.
- **`cartCompare()`** → `Array<{s: Object, n: number, missing: number, sub: number, ship: number, total: number, best: boolean}>` — What it would cost to buy the whole list at each supplier, shipping included, to pick the best: the suppliers that sell every marker come first, the cheapest of them marked.

### `text.js`

The shopping list as plain text (share / copy) and money formatting.

- **`fmtMoney(n)`** → `string` — Formats an amount with the currency of the list.
  - `n` `number` — the amount
- **`cartText()`** → `string` — The whole list as text, quantities, prices and links included, ready for a message.
- **`cartTextGroup(g)`** → `string[]` — One supplier of the list as text: its markers with quantity and price, then its subtotal, shipping and total.
  - `g` `Object` — a group of cartPlan()
- **`cartTextSup(plan, ws)`** → `string` — The list read by supplier as text: for each supplier its markers with quantity and price, the shipping and the total, then the markers without a price and the sets to buy.
  - `plan` `Object` — from cartPlan()
  - `ws` `MarkerSet[]` — the sets to buy

### `bought.js`

The patch that records a purchase.

- **`boughtPatch(ms)`** → `Patch` — The patch that records a purchase: the quantity joins the reserve (an épuisé marker puts the first one in use) and the marker leaves the list.
  - `ms` `Marker[]` — the markers bought


[← index.md](index.md)
