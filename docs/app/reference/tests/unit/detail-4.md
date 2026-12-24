# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `i18n.test.js` (continued)

- a French browser gets French, any other gets English
- T returns the French sentence as is, and fills {0} {1} placeholders
- T translates to English when the page is in English, and falls back to the French text
- a hostile key does not reach the object prototype
- every English entry keeps the placeholders of its French key
- applyLang sets the page language and title

### `model-build.test.js`

The model built from the catalogue and the state: products, sets, markers, statistics.

- the catalogue gives six products and sixteen sets
- a marker carries its stock, colour, favourite and note from the state
- markerByKey finds a marker, and refuses unknown keys
- a custom product and set are added; a deleted one (z) disappears; excluded numbers are hidden
- setStats and totals add up reserve, out of stock, purchases, favourites and notes
- set names: short form drops the word "couleurs", full form adds the tag

### `model-cart.test.js`

The shopping list: prices, links, quantities, groups, totals, the text to share and the purchase patch.

- parsePrice accepts "1,20", "1.2", "12" and refuses the rest
- parseLink adds https://, and refuses scripts, other schemes, spaces and bare words
- quantity, price, link and currency read the settings safely
- the list groups the out-of-stock and to-buy markers by set, with totals
- cartText writes the list to share, and says when there is nothing to buy
- boughtPatch puts the bought quantity back in reserve and clears the flags and the quantity

### `model-cart-plan.test.js`

The shopping list by supplier: the cheapest supplier of each marker, one supplier for everything, shipping, the comparison and the text.

- the mode is « set » without a supplier, and reads the one stored when it still exists
- shipping is the supplier\'s, free from its threshold, nothing for an empty order
- the cheapest mode sends each marker to the supplier that sells it cheapest and adds each supplier\'s shipping
- the one-supplier mode prices everything at that supplier and leaves out what it does not sell
- a supplier above its free-shipping amount pays no shipping
- the comparison lists the suppliers that sell everything first, the cheapest marked
- a marker with no price anywhere is listed apart, and a list without any price has no total
- the list as text by supplier gives each supplier its markers, shipping and total
- the footer always shows the total line, with a hint when nothing has a price

### `model-cart-best.test.js`

The shopping list by supplier: the best total shipping included, a supplier chosen for one marker, and the options of the comparison.

- the best total can use fewer suppliers than the cheapest of each marker when shipping makes it cheaper
- the best total sells as many markers as possible before it looks at the price
- a supplier chosen for one marker wins over the cheapest one, when it sells it
- a line says whether the marker could go to another supplier
- the options of the comparison: the cheapest by marker, the best total, each supplier; the cheapest complete one is marked

### `model-cart-skip.test.js`

An épuisé marker taken off the shopping list: it leaves the list and its counters, stays épuisé, and comes back on the list when asked.

- an épuisé marker is on the list until it is taken off; it stays épuisé
- the mark is forgotten when the marker comes back, is épuisé again or is set to buy later

### `model-gone-search.test.js`

What you do not have: the search among the markers of removed sets, the stock rule, and the projects that picked them.

- the markers of the sets you do not have are searched on their own: they are what you could buy
- a removed set that is épuisé in the stock data still counts as something to buy, but never as stock
- the projects that picked a marker of a set by hand are counted

### `model-gone.test.js`

Sets taken out of the collection: the patches that remove and restore them, and the list of removed sets.

- deleting a set only flags it; deleting the last set of a product flags the product too
- a deleted catalogue set leaves the collection; its product stays while it has another set
- removed sets are listed with their product, their numbers and their catalogue colours, and marked gone
- a set the person had added and then deleted can be put back with its name and numbers
- putting a set back also puts back its product, and keeps the stock that was recorded
- a patch is undone by its inverse (the « Annuler » of the message)

### `model-kinds.test.js`

The kinds of marker: the kind of each product, the guess from a name, and the search restricted to one kind.

- the catalogue says what each product is made of
- the person can change the kind of a product; an unknown value and a product without one give « other »
- a product the person added takes its kind from its name until a kind is chosen
- a name that says « alcool », « acrylique » or « gel » tells the kind; other names tell nothing
- the kinds have names and make the choices of a form
- only the kinds that have markers with a colour are counted, with how many you still have
- nearest() can be restricted to one kind: the nearest marker of that kind, never a marker of another

[← detail-3.md](detail-3.md) · [detail-5.md →](detail-5.md)
