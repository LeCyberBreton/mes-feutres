/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « form » and openForm().
 */

/** Layer kind "form": a generic form; props = { title, sub, fields, submit, extra, onSubmit }. */
KINDS.form = {
  draw(L) {
    const c = L.props;
    L.sheet.innerHTML = `<div class="grab"></div><div class="sh-head"><div class="sh-title f"><div class="tt"><h2>${esc(c.title)}</h2>${c.sub ? `<p>${esc(c.sub)}</p>` : ''}</div>${closeBtn}</div></div>
      <div class="sh-scroll"><div class="formbody">${c.fields.map(fieldHTML).join('')}<div class="prev bad ferr" data-r="ferr"></div>
      <button class="btn" data-act="fsubmit">${esc(c.submit || T('Enregistrer'))}</button>${c.extra || ''}</div></div>`;
    $$('[data-in="nums"]', L.el).forEach(el => IN.nums(el));
  },
  update() { }
};

/**
 * Opens a form sheet.
 * @param {Object} cfg - { title, sub, fields, submit, extra, onSubmit(values, L) } — onSubmit returns an error text or nothing
 * @returns {Layer}
 */
function openForm(cfg) { return openLayer('form', cfg); }
