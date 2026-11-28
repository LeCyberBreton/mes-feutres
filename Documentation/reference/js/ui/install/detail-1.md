# js / ui / install

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [install](index.md)

### `platform.js`

Installing on a phone: which device and browser this is, and whether the app already runs from its icon.

- **`INST_KEY`** — localStorage key set once the invitation to install was refused, or the app installed (a setting of this device).
- **`instPlatform(nav)`** → `string` — The kind of device and browser: "ios" (Safari), "iosother", "android" (Chrome and alike), "samsung", "firefox", "inapp" (a browser built into another app, which cannot install) or "desktop".
  - `nav` `{userAgent?: string, maxTouchPoints?: number}` — navigator
- **`instRunning()`** → `boolean` — True when the app runs from its icon on the home screen.
- **`instPossible()`** → `boolean` — True when installing makes sense here: a page served by a web site, not opened from its icon.

### `steps.js`

Installing on a phone: the numbered steps of each device and browser.

- **`instStepsIOS(safari)`** → `string[]` — The steps to follow on an iPhone or an iPad.
  - `safari` `boolean` — true in Safari, false in another browser
- **`instSteps(p)`** → `string[]` — The steps to follow for a kind of device and browser.
  - `p` `string` — a result of instPlatform(), other than "inapp" and "desktop"
- **`instListHTML(steps)`** → `string` — A numbered list of steps.
  - `steps` `string[]` — HTML of each step

### `kind.js`

Layer kind « install »: how to put the app on the home screen of this phone.

- **`instPrompt`** — The browser's own install request (Android), kept until the person asks for it; null when there is none.
- **`instUrl()`** → `string` — The address of the app, to open it in another browser or on a phone.
- **`instCopyHTML()`** → `string` — The address of the app, with the button that copies it.
- **`instBodyHTML(p)`** → `string` — The part of the sheet that depends on the device: the steps, the install button, or how to get to a browser that can install.
  - `p` `string` — a result of instPlatform()
- **`instDataHTML(p)`** → `string` — On an iPhone, the warning about data already entered in the browser: the installed app may not see it.
  - `p` `string` — a result of instPlatform()

### `card.js`

The invitation to install, on the home screen of a phone, and the buttons of the invitation and of the sheet.

- **`instCardHTML()`** → `string` — The card inviting to install the app: on a phone, in the browser, until it is refused or done.
- **`ACT.inst()`** — « Comment faire »: opens the steps to install.
- **`ACT.instno()`** — Refuses the invitation for good on this device; the menu ⋯ still has the steps.
- **`ACT.instcopy()`** — Copies the address of the app.
- **`ACT.instgo()`** — « Installer maintenant »: shows the browser's own install window (its request can be used once).

### `watch.js`

Listening to the browser: it can offer to install (Android), and says when the app was installed.

- **`instRedraw()`** — Draws the open install sheets again.
- **`instOnPrompt(e)`** — Keeps the browser's install request on a phone, so that the sheet offers one button instead of steps.
  - `e` `Event` — the beforeinstallprompt event
- **`instOnInstalled()`** — The app is installed: the invitation goes away and a message says where to find the app.


[← index.md](index.md)
