# js / model

[Reference](../../index.md) › [js](../index.md) › [model](index.md)

The collection as the screens see it: products, sets and markers built from the catalogue and the state, plus every query on them.

## Sub-folders

- [`cart/`](cart/index.md) — The shopping list: quantities and prices, parsing what the person types, grouping by set, the text to share and the purchase patch. *(5 files, 12 items)*

## Files

- [`build.js`](detail-1.md) — buildModel(): catalogue + user changes -> products, sets and their numbers.
- [`set.js`](detail-1.md) — makeSet(): one set of the model, from its catalogue entry and the changes the person made to it.
- [`types.js`](detail-1.md) — The types of set (standard, glitter, metallic…): what a set is made of, apart from its kind of marker.
- [`kinds.js`](detail-1.md) — The kinds of marker (acrylic, alcohol, gel, other): a project proposes only one kind, never a mix.
- [`spec.js`](detail-1.md) — parseSpec(): reads a list of marker numbers such as « 1-120, 130 ».
- [`marker.js`](detail-1.md) — A marker's full information (stock, colour, favourite, note) and the lookup by layer or key.
- [`stats.js`](detail-1.md) — Counters of a set and of the whole collection.
- [`names.js`](detail-1.md) — Display names of a set.
- [`stock.js`](detail-2.md) — Stock patches: reserve, épuisé, buy later.
- [`notes.js`](detail-2.md) — Favourites and notes (S.m) and the note being typed.
- [`nearest.js`](detail-2.md) — Nearest markers to a colour across every set (CIEDE2000) and the wording of the distance.
- [`gone.js`](detail-2.md) — The sets that are not in the collection (taken out by the person): what they are, and their markers with a colour.
- [`wish.js`](detail-2.md) — The sets to buy: catalogue sets that are not in the collection and that the person put on the shopping list.
- [`suppliers.js`](detail-2.md) — The suppliers (shops and sites, not the brands of the markers) and the price and link of each marker at each of them.
- [`filter.js`](detail-2.md) — filtered(): the markers of a set that match a filter, a search text, a colour family and a sort order.

[detail-1.md →](detail-1.md)
