# js / tour

[Reference](../../index.md) › [js](../index.md) › [tour](index.md)

The guided tour: dims the screen, outlines one real control at a time and explains it. It never changes the data.

## Files

- [`state.js`](detail-1.md) — The tour state and its small helpers.
- [`steps.js`](detail-1.md) — The steps of the tour: which scene, which control, which text.
- [`steps-a4.js`](detail-1.md) — The tour on the A4 page to colour: from the photo to the solution.
- [`steps-ranges.js`](detail-1.md) — The tour on the ranges of a project: combine them, choose by size, glitter, and the type of a set.
- [`steps-shop.js`](detail-1.md) — The tour on the suppliers: where to buy a marker, its price and link, and the list of suppliers.
- [`choose.js`](detail-1.md) — The choice of a tour: the discovery of the app, and one tour on each theme.
- [`load.js`](detail-1.md) — Finds the steps of the tours. The public site does not hold their texts in its page: they come with visite.js, loaded the first time a tour starts (and kept by the service worker for offline use).
- [`scene.js`](detail-1.md) — Puts the app in the state a step needs (home, product, marker).
- [`show.js`](detail-1.md) — Shows one step: text, progress and scrolling the control into view.
- [`place.js`](detail-1.md) — Places the spotlight and the card around the control.
- [`input.js`](detail-2.md) — Clicks and keyboard while the tour is open.
- [`start.js`](detail-2.md) — Starting and stopping the tour.
- [`invite.js`](detail-2.md) — The invitation card shown to returning users.

[detail-1.md →](detail-1.md)
