# js / ui

[Reference](../../index.md) › [js](../index.md) › [ui](index.md)

Everything drawn on screen: layers (sheets), the home screen, each sheet kind, the click / input handlers and the global listeners.

## Sub-folders

- [`css/`](css/index.md) — Styling decided at run time (colours of markers, percentages, stacking). The code never writes a style attribute: it asks this folder for a class or a live rule in one dedicated stylesheet. *(4 files, 11 items)*
- [`core/`](core/index.md) — The screen machinery: layer stack, history (Android back), regions, toast, sheet head and the render loop. *(10 files, 23 items)*
- [`shared/`](shared/index.md) — Pieces of markup used by several screens: dots, number labels. *(1 files, 2 items)*
- [`home/`](home/index.md) — The home screen: header and title, section switch, search, counters, product cards, backup reminder. *(9 files, 17 items)*
- [`product/`](product/index.md) — The product sheet: its sets, filter chips and the grid of dots. *(5 files, 6 items)*
- [`marker/`](marker/index.md) — The marker card: the stock and what to buy; under « Plus », favourite, colour, prices, note and nearby colours. *(5 files, 13 items)*
- [`photo/`](photo/index.md) — Picking a colour on a photo or a screenshot (tab « Photo » of the colour editor). *(3 files, 8 items)*
- [`editor/`](editor/index.md) — The colour editor shared by the marker colour sheet, « Trouver par couleur » and the quick colour mode. *(6 files, 10 items)*
- [`find/`](find/index.md) — Find by colour: choose a colour, see the closest markers of every set, as a list or range by range. *(3 files, 7 items)*
- [`quick/`](quick/index.md) — Quick colour mode: define the colours of a whole set, one number after the other. *(2 files, 2 items)*
- [`lists/`](lists/index.md) — The lists opened from the home tiles and the menu: épuisés, réserve, favourites, notes. *(1 files, 1 items)*
- [`cart/`](cart/index.md) — The shopping list sheet: the markers to buy and the sets to buy. *(5 files, 14 items)*
- [`help/`](help/index.md) — Help: first-visit welcome, legend, the user guide (FR / EN) the about sheet and the legal notice. *(14 files, 19 items)*
- [`menu/`](menu/index.md) — Menus: the generic menu sheet, language, theme and the long-press quick menu. *(5 files, 19 items)*
- [`forms/`](forms/index.md) — Generic form sheet and the forms built on it (new set, edit set, rename product). *(5 files, 8 items)*
- [`export/`](export/index.md) — The export sheet (PDF and CSV). *(1 files, 0 items)*
- [`backup/`](backup/index.md) — The backup sheet: export, restore and merge. *(3 files, 6 items)*
- [`actions/`](actions/index.md) — Click handlers (ACT, keyed by data-act) and input handlers (IN, keyed by data-in), grouped by screen. *(13 files, 100 items)*
- [`sets/`](sets/index.md) — Taking a set out of the collection (a sheet that asks twice), bringing it back, and what to do with a set you do not have. *(5 files, 13 items)*
- [`prices/`](prices/index.md) — The suppliers (shops and sites, not brands): their list and the forms that edit them, and the price and link of each marker at each of them. *(3 files, 17 items)*
- [`update/`](update/index.md) — The « new version available » banner of the web and installed builds: it watches the service worker and offers a reload. *(3 files, 9 items)*
- [`install/`](install/index.md) — Installing the app on a phone: device detection, the invitation on the home screen and the sheet of numbered steps. *(5 files, 20 items)*
- [`events/`](events/index.md) — Global DOM listeners: clicks and inputs, long press, repeat buttons, keyboard. *(4 files, 18 items)*


[detail-1.md →](detail-1.md)
