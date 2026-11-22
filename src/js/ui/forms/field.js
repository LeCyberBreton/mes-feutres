/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Markup of one form field.
 */

/**
 * Markup of one form field.
 * @param {Object} f - the field { id, label, value, ph, hint, list, area, live, im, chips }
 * @returns {string}
 */
function fieldHTML(f) {
  const id = 'f_' + f.id;
  const common = `data-f="${f.id}" id="${id}" autocomplete="off"${f.list ? ` list="${id}_l"` : ''}${f.ph ? ` placeholder="${esc(f.ph)}"` : ''}${f.live ? ' data-in="nums"' : ''}${f.im ? ` inputmode="${f.im}"` : ''}${f.im === 'url' ? ' autocapitalize="none" autocorrect="off" spellcheck="false"' : ''}${f.max ? ` maxlength="${f.max}"` : ''}`;
  const inp = f.area ? `<textarea ${common} rows="3" spellcheck="false">${esc(f.value || '')}</textarea>` : `<input type="text" ${common} value="${esc(f.value || '')}">`;
  const dl = f.list ? `<datalist id="${id}_l">${f.list.map(v => `<option value="${esc(v)}">`).join('')}</datalist>` : '';
  const chips = f.chips ? `<div class="fchips">${f.chips.map(v => `<button type="button" class="chip" data-act="fchip" data-t="${f.id}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>` : '';
  return `<label class="field"><span>${esc(f.label)}</span>${inp}${dl}${f.hint ? `<small>${f.hint}</small>` : ''}${f.live ? '<div class="prev" data-r="numprev"></div>' : ''}</label>${chips}`;
}
