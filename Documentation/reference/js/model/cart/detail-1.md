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
- **`parseLink(s)`** → `{v?: string, err?: number}` — Reads a typed shop link: "shop.example/x" becomes an https address; empty gives { v: "" }; a non- web address gives { err: 1 }.
  - `s` `string` — typed text

### `groups.js`

The shopping list grouped by set, and its totals.

- **`cartGroups()`** → `Array<Object>` — The shopping list grouped by set: markers to buy (épuisés and « acheter plus tard »), quantity, price and link.
- **`cartTotals(gs)`** → `Object` — Totals of the groups: markers, pieces, total price and how many sets have no price.
  - `gs` `Array<Object>` — groups from cartGroups()

### `plan.js`

The shopping list by supplier: the cheapest supplier of each marker, or everything at one supplier, with the shipping costs, and the comparison of the suppliers.

- **`cartMode()`** → `string` — How the list is read: by set (the prices of the sets), by cheapest supplier of each marker, or at one supplier.
- **`cartOne()`** → `string` — The supplier chosen for the mode « un seul fournisseur »: the one stored when it still exists, else the first.
- **`supShipping(s, sub)`** → `number` — The shipping a supplier asks for an order: nothing from the free-shipping amount, nothing for an empty order.
  - `s` `{sp: number, fr: number}` — the supplier
  - `sub` `number` — the price of the markers
- **`cartItems()`** → `Marker[]` — Every marker of the shopping list, with its quantity (m.q).
- **`cartPlan(mode, one)`** → `{groups: Array<Object>, unpriced: Marker[], sub: number, ship: number, total: number}` — The list divided between suppliers. « best »: each marker goes to the supplier that sells it the cheapest. « one »: everything goes to the given supplier. A marker with no price there is left out (unpriced).
  - `mode` `string` — "best" or "one"
  - `one` `string` — the supplier of the mode « one »
- **`cartCompare()`** → `Array<{s: Object, n: number, missing: number, sub: number, ship: number, total: number, best: boolean}>` — What it would cost to buy the whole list at each supplier, shipping included, to pick the best: the suppliers that sell every marker come first, the cheapest of them marked.

### `text.js`

The shopping list as plain text (share / copy) and money formatting.

- **`fmtMoney(n)`** → `string` — Formats an amount with the currency of the list.
  - `n` `number` — the amount
- **`cartText()`** → `string` — The whole list as text, quantities, prices and links included, ready for a message.
- **`cartTextSup(plan, ws)`** → `string` — The list read by supplier as text: for each supplier its markers with quantity and price, the shipping and the total, then the markers without a price and the sets to buy.
  - `plan` `Object` — from cartPlan()
  - `ws` `MarkerSet[]` — the sets to buy

### `bought.js`

The patch that records a purchase.

- **`boughtPatch(ms)`** → `Patch` — The patch that records a purchase: the quantity joins the reserve (an épuisé marker puts the first one in use) and the marker leaves the list.
  - `ms` `Marker[]` — the markers bought


[← index.md](index.md)
