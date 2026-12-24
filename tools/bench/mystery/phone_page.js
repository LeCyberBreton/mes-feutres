/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Phone benchmark page: runs the conversion several times and shows what it measured.
 */

/**
 * Show the current stage and move the progress bar.
 * @param {string} name stage name
 * @param {number} k stage index
 * @param {number} n stage count
 * @param {number} i pass index
 * @param {number} total pass count
 */
function phStep(name, k, n, i, total) {
  phEl('bar').value = (i * n + k) / (total * n);
  phEl('prog').textContent = 'Passe ' + (i + 1) + '/' + total + ' : ' + PH_FR[name] +
    ' (' + (k + 1) + '/' + n + ')';
}

/**
 * Fill the results: figures, table, text, preview and the save buttons.
 * @param {Object} d measures
 * @returns {Promise<void>} resolves when the preview is decoded
 */
async function phShow(d) {
  const last = d.runs[d.runs.length - 1].r, kb = (n) => Math.round(n / 1024) + ' Ko';
  let t = performance.now();
  const pdf = mysPdf(last.draw);
  d.pdfMs = Math.round(performance.now() - t);
  d.pdfBytes = pdf.length;
  t = performance.now();
  phEl('preview').src = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml' }));
  try { await phEl('preview').decode(); } catch (e) { d.previewError = String(e); }
  d.previewMs = Math.round(performance.now() - t);
  phEl('svgbtn').onclick = () => phSave('page_a4.svg', last.svg);
  phEl('pdfbtn').onclick = () => phSave('page_a4.pdf', pdf);
  phTiles(d);
  phTable(d.runs);
  d.summary = phSummary(d) + ' | affichage du SVG ' + d.previewMs + ' ms';
  phEl('sum').value = d.summary;
  phEl('info').textContent = last.stats.numbered + ' zones numérotées sur ' + last.stats.zones +
    ' · SVG ' + kb(last.stats.svgBytes) + ' · PDF ' + kb(pdf.length) + ' en ' + d.pdfMs +
    ' ms · affichage du SVG ' + d.previewMs + ' ms · décodage de la photo ' + d.decode + ' ms';
  phEl('res').hidden = false;
}

/**
 * Run the benchmark with the chosen settings.
 * @returns {Promise<Object>} measures
 */
async function phRun() {
  const d = { preset: phEl('preset').value, passes: +phEl('passes').value, runs: [] };
  phEl('go').disabled = true;
  try {
    const t0 = performance.now(), src = await mysLoadImage(phEl('file').files[0] || phDemo());
    d.decode = Math.round(performance.now() - t0);
    for (let i = 0; i < d.passes; i++) {
      const w0 = performance.now();
      const r = await mysBuildAsync(src, PH_CATALOG, { preset: d.preset },
        (nm, k, n) => phStep(nm, k, n, i, d.passes));
      d.runs.push({ wall: Math.round(performance.now() - w0), r });
    }
    await phShow(d);
    phEl('bar').value = 1;
    phEl('prog').textContent = 'Terminé.';
  } catch (e) {
    d.error = String((e && e.stack) || e);
    phEl('prog').textContent = 'Erreur : ' + e;
  }
  phEl('go').disabled = false;
  return d;
}

/**
 * Wire the page; `?auto=1&preset=fast&passes=2` runs at once (used by tools/bench/chrome.js).
 */
function phInit() {
  phEl('go').onclick = phRun;
  phEl('copy').onclick = phCopy;
  phEl('file').onchange = phPick;
  phPick();
  const q = new URLSearchParams(location.search);
  if (q.get('preset')) phEl('preset').value = q.get('preset');
  if (q.get('passes')) phEl('passes').value = q.get('passes');
  if (q.get('auto')) {
    phRun().then((d) => {
      const r = d.runs[0] && d.runs[0].r;
      window.phData = { summary: d.summary, error: d.error, stats: r && r.stats,
        walls: d.runs.map((x) => x.wall), totals: d.runs.map((x) => x.r.stats.total),
        decode: d.decode, pdfMs: d.pdfMs, previewMs: d.previewMs, previewError: d.previewError };
      document.title = 'done';
    });
  }
}
phInit();
