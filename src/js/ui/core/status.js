/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Writes the save status line into every [data-r="stat"] region.
 */

/** Writes the save status into every status region. */
function renderStatus() {
  const t = statusText(), bad = ['error', 'dead', 'wait'].includes(stat.code);
  $$('[data-r="stat"]').forEach(el => { el.textContent = t; el.classList.toggle('err', bad); });
}
