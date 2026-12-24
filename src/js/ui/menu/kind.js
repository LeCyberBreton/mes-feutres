/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « menu » and openMenu().
 */

/** Layer kind "menu": a list of actions; props.items = [{ t, s?, k?, i?, c?, dg?, fn }] or a heading of a group { h }, props.title. */
KINDS.menu = {
  draw(L) {
    L.sheet.innerHTML = '<div class="grab"></div>' + (L.props.title ? `<div class="mh">${esc(L.props.title)}</div>` : '') + '<div class="sh-scroll">' + L.props.items.map((it, i) => it.h ? `<h3 class="mgh">${esc(it.h)}</h3>` : `<button class="mi${it.dg ? ' dg' : ''}${it.k ? ' k-' + it.k : ''}" data-act="mi" data-i="${i}">${it.c ? `<i class="mdot${ccs(it.c)}"></i>` : ic(it.i)}<span>${esc(it.t)}${it.s ? `<small>${esc(it.s)}</small>` : ''}</span></button>`).join('') + '<div class="sp10"></div></div>';
  },
  update() { }
};

/**
 * Opens a menu sheet.
 * @param {Array<Object>} items - menu items { t: text, s: sub-text, k: kind, i: icon, c: colour, dg: danger, fn: action }, or { h: heading of a group }
 * @param {string} [title] - heading
 */
function openMenu(items, title) { openLayer('menu', { items, title: title || '' }); }
