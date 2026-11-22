# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `model-wish.test.js` (continued)

- a set to buy is listed after the markers to buy, with its shop link
- only catalogue sets can be on the list: a deleted set of your own never is

### `projects-confidence.test.js`

How sure a proposal is: second choice, hesitation between two markers that differ, and the words for the distance.

- the second choice is the next marker you still have; with nothing else the proposal is sure
- two markers that differ and are nearly as close to the colour are a hesitation
- a second marker clearly farther away is not a hesitation
- two markers that nobody tells apart are interchangeable: no need to choose
- an exact colour is held to a finer scale than a photographed one
- the same marker is never its own second choice, and a nearer one is not a second choice
- the words for a distance: generous for a photo, the usual scale for an exact colour

### `projects-buy.test.js`

« Quoi acheter » : the colours of a project that nothing you own covers, and the sets of the catalogue that would.

- a colour counts as covered when a marker you own is « proche » of it on a photo, « très proche » on an exact colour
- a marker picked by hand always counts as covering the colour
- the set to buy is the one of your catalogue that covers the open colours, with the marker for each
- only the sets of the kind of the project are proposed: nothing to buy when the project is on another kind
- a colour that no set of the catalogue is close to is left without an answer
- with several sets to choose from, the ones that cover the most open colours come first, each colour once

### `projects-group.test.js`

The kind of markers of a project: which one it starts with, and that its proposals never mix two kinds.

- a new project starts with the kind of the latest project, else with the kind of which you have the most
- a project keeps its kind while you have markers of it; otherwise its first hand pick, then the biggest kind
- without any marker that has a colour there is no kind, and nothing restricts the proposals
- the proposals of a project are all of its kind: the colour of an alcohol marker gets an acrylic one in an acrylic project
- the exact marker of another kind is not proposed, but is when the project is on that kind
- a marker picked by hand in another kind is left out while the project is on a kind, and comes back with it
- what is épuisé in the kind shows as the missing ideal one, never a marker of another kind

### `projects-mode.test.js`

Reading modes of a project (automatic, none, white by hand, exact): which colour each one keeps, and reading again.

- a project without a mode was read with the automatic white balance; bad values count as automatic
- each mode keeps its own colour: corrected, as photographed, white by hand, exact
- the picture can be read again only while it is in memory and belongs to the project
- the first reading of a screenshot is exact, of a photograph is not, of a blank page finds nothing
- reading again keeps the places and changes the colours with the mode; hand-picked markers keep their key
- without the picture, reading again returns the colours as they are
- the paper is told from a colour: by the corrected white in a photo, by the page colour on a screenshot

### `projects-rows.test.js`

The rows of a project: the marker to use for each colour, the one it replaces, and how sure the choice is.

- each colour gets the nearest marker you still have, with its second choice
- two markers that differ and are almost as close are a hesitation, except for an exact colour read with a finer scale
- when the ideal marker is épuisé the next one is used and the ideal one is shown as missing
- a marker chosen by hand is kept and never questioned
- two colours of the page do not claim the same marker when a close one is free
- nothing in stock gives a row without a marker; a bad colour is skipped

### `ui-bottombar.test.js`

The bottom bar of the home screen: its four buttons and the handlers behind them.

- the bar has Collection, Scanner, Courses and Menu, in that order
- Scanner is the large button, and Courses opens the shopping list
- every button of the bar has a handler
- the bar is a labelled navigation, and the page it shows is the current one
- in English the bar speaks English

### `ui-home-tabs.test.js`

The title of the home screen and the switch between the collection and the projects.

- the title is the mark, then « Mes » and « feutres » as two words
- the switch has two buttons, the shown section is pressed, and each shows its count
- the switch has a handler, and a search always shows the collection
- in English the switch and the title speak English
- the counters keep their three buttons

### `ui-update.test.js`

The « new version available » banner: when it is offered, only once, and what its two buttons do.

- the page knows the build it was made with, and says nothing when it has none
- a service worker of another build makes the banner appear, with its two buttons
- the same build, an empty message or a page without a build do not bother anyone
- the banner is shown once per visit, even if the worker speaks again
- « Plus tard » takes the banner off, « Recharger » reloads the page

[← detail-4.md](detail-4.md) · [detail-6.md →](detail-6.md)
