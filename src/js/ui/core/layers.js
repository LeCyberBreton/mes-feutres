/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file openLayer() / askClose() / closeLayer(): create and remove a sheet.
 */

/**
 * Opens a sheet of a given kind on top of the others and draws it.
 * @param {string} kind - a key of KINDS
 * @param {Object} [props] - properties of that kind
 * @returns {Layer}
 */
function openLayer(kind, props) {
  const el = document.createElement('div'), id = ++lid;
  el.className = 'scrim ly' + id + ' ' + dynZ(20 + layers.length * 2); el.dataset.act = 'scrim';
  el.innerHTML = '<section class="sheet" role="dialog" aria-modal="true"></section>';
  const L = { id, kind, props: props || {}, el, sheet: el.firstChild };
  $('#layers').appendChild(el); layers.push(L);
  document.body.classList.add('no-scroll');
  //#STANDALONE
  histSync(true);
  //#END
  KINDS[kind].draw(L);
  return L;
}

/**
 * The person asks to close a sheet (cross, dimmed background, Escape, back button): the sheet closes,
 * unless the ask hook of its kind keeps it open to put a question first.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {boolean} [fromPop] - true when the back button caused it
 */
function askClose(L, fromPop) {
  const k = KINDS[L.kind];
  if (!(k && k.ask && k.ask(L))) closeLayer(L, fromPop);
}

/**
 * Closes a sheet and calls the close hook of its kind.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {boolean} [fromPop] - true when the back button caused it
 */
function closeLayer(L, fromPop) {
  const i = layers.indexOf(L);
  if (i < 0) return;
  layers.splice(i, 1); L.el.remove(); dynDrop('.ly' + L.id + ' ');
  if (!layers.length) document.body.classList.remove('no-scroll');
  const k = KINDS[L.kind]; if (k && k.close) k.close(L);
  //#STANDALONE
  if (!fromPop) histSync(false);
  //#END
}
