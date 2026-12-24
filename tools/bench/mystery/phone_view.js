/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Phone benchmark page: builds the timing table, the two big figures and the text summary.
 */

/**
 * Show the two figures a person feels: first conversion (photo decoded) and the next ones.
 * @param {Object} d measures {decode, runs}
 */
function phTiles(d) {
  const sec = (ms) => (ms / 1000).toFixed(2).replace('.', ',') + ' s';
  const w = phPair(d.runs, (x) => x.wall);
  phEl('t1').textContent = sec(d.decode + w.cold);
  phEl('t2').textContent = w.warm === null ? '–' : sec(w.warm);
}

/**
 * Fill the timing table (stages, then totals).
 * @param {Object[]} runs runs {wall, r}
 */
function phTable(runs) {
  const t = phEl('tab'), dash = (v) => (v === null ? '–' : v);
  t.textContent = '';
  const add = (cells, tag) => {
    const tr = t.insertRow();
    cells.forEach((c) => {
      const td = document.createElement(tag || 'td');
      td.textContent = c;
      tr.appendChild(td);
    });
  };
  add(['Étape (ms)', 'À froid', 'À chaud'], 'th');
  mysStages().forEach((n) => {
    const p = phPair(runs, (x) => x.r.stats.ms[n]);
    add([PH_FR[n], p.cold, dash(p.warm)]);
  });
  const a = phPair(runs, (x) => x.r.stats.total), b = phPair(runs, (x) => x.wall);
  add(['Total des étapes', a.cold, dash(a.warm)], 'th');
  add(['Total mesuré', b.cold, dash(b.warm)], 'th');
}

/**
 * One-paragraph text result that can be pasted in a chat.
 * @param {Object} d measures {preset, passes, decode, pdfMs, pdfBytes, runs}
 * @returns {string} summary
 */
function phSummary(d) {
  const a = phPair(d.runs, (x) => x.r.stats.total), b = phPair(d.runs, (x) => x.wall);
  const s = d.runs[0].r.stats, nav = navigator, kb = (n) => Math.round(n / 1024) + ' Ko';
  const dash = (v) => (v === null ? '-' : v);
  return ['Mes feutres, test de vitesse', 'qualité ' + d.preset, d.passes + ' passes',
    'grille ' + s.w + 'x' + s.h, 'décodage photo ' + d.decode + ' ms',
    'étapes à froid ' + a.cold + ' ms', 'étapes à chaud ' + dash(a.warm) + ' ms',
    'avec mise à l’échelle à froid ' + b.cold + ' ms', 'à chaud ' + dash(b.warm) + ' ms',
    'zones ' + s.zones + ' (numérotées ' + s.numbered + ')', 'couleurs ' + s.colors,
    'SVG ' + kb(s.svgBytes), 'PDF ' + kb(d.pdfBytes) + ' en ' + d.pdfMs + ' ms',
    'cœurs ' + (nav.hardwareConcurrency || '?'), 'mémoire ' + (nav.deviceMemory || '?') + ' Go',
    nav.userAgent.slice(0, 90)].join(' | ');
}
