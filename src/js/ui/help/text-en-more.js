/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The user guide in English, part 3: gestures, sets, backup and installation.
 */

/**
 * The last sections of the guide in English: gestures, adding a set, backup and installation.
 * @param {boolean} local - true when the data stays on this device
 * @returns {Array<Array>} [icon, title, html, open?]
 */
function helpMoreEN(local) {
  const a = [];
  a.push(['moon', 'Gestures, theme and shortcuts', `
    <ul><li><b>Long press</b> on a dot (or right click on a computer): stock +1 / −1, out of stock, shopping list, favorite, without opening the card.</li>
    <li>⋯ › <b>Theme</b>: neon (black, bright colors), light or automatic (like the phone). This setting only applies to this device.</li>
    <li>On a computer: the <b>/</b> key puts the cursor in the search bar, and the ← → arrows move from one marker to the next.</li>${STANDALONE ? '\n    <li>Once the app is installed on Android, a long press on its icon offers shortcuts: To buy, Out of stock, Color, Search.</li>' : ''}</ul>`]);
  a.push(['plus', 'Adding or editing a set', `
    <p>The <b>+</b> button (bottom right) adds a set: enter the brand, the product, the set name and the numbers printed on the caps. Write them like this:</p>
    <ul><li><b>1-120</b>: from 1 to 120</li><li><b>001-010, 013-188</b>: with gaps</li><li><b>5, 8, 12</b>: a specific list</li></ul>
    <p>Inside a set, ⋯ › <b>Edit this set</b> changes the numbers. On a dot’s card, <b>Remove this number from the set</b> hides a number that doesn’t exist.</p>
    <p><b>Delete a set</b>: ⋯ › Delete this set, then tick the confirmation box before confirming. Nothing is lost: ⋯ › <b>Deleted sets</b> puts it back, with its stock, favorites and notes. A deleted set is no longer proposed for your projects, and “What to buy?” may suggest it.</p>`]);
  a.push(['save', 'Backing up your data', local ? `
    <p>Your data is saved <b>on this phone</b>, in the browser. If you change phones or clear the browser data, it disappears.</p>
    <p>Make a backup from time to time: ⋯ › <b>Backup and restore</b>, then save the file (or send it to yourself by message or e-mail).</p>
    <p>To restore, for example on a new phone: open the app, then ⋯ › Backup and restore › <b>Choose a file</b>.</p>
    <p>To <b>bring two devices together</b> (yours and someone else’s, for example), open the other person’s backup: the app offers to <b>add what is missing</b> without touching your data, or to let the backup win. “Undo” is still possible afterwards.</p>` : `
    <p>Your data is saved in your Claude space: it follows your account, on all your devices.</p>
    <p>You can also export a copy: ⋯ › <b>Backup and restore</b>.</p>
    <p>To <b>combine</b> another person’s backup with your data, open it in the same place: the app offers to <b>add what is missing</b> without touching your data, or to let the backup win.</p>`]);
  if (STANDALONE) a.push(['share', 'Install it like an app', `
    <p>To have it on your home screen, like a real app, open ⋯ › <b>Install the app</b>: the steps for your phone are shown. In short:</p>
    <ul><li><b>iPhone (Safari)</b>: tap the Share button, then <b>Add to Home Screen</b>.</li>
    <li><b>Android (Chrome)</b>: tap the ⋮ menu, then <b>Install app</b> (or <b>Add to Home screen</b>).</li></ul>
    <p>When a new version is available, a banner at the top of the screen says so: one tap reloads the app.</p>
    <p class="tip">Do it <b>before</b> entering your data, then always open the app from its icon: on iPhone, the icon and Safari may not share their data. If you have already entered things in Safari, make a backup, then restore it in the installed app.</p>`]);
  return a;
}
