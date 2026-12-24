/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Handlers of the export sheet.
 */

Object.assign(ACT, {
  /** Chooses what is exported: this set or all of them. */
  xscope(t, L) { L.props.all = t.dataset.v === 'all'; KINDS.export.update(L); },
  /** Toggles « barrer les feutres épuisés » on the PDF. */
  xmark(t, L) { L.props.mark = !L.props.mark; KINDS.export.update(L); },
  /** Creates and delivers the PDF colour chart. */
  xpdf(t, L) {
    const sets = exportSets(L); if (!sets.length) return;
    deliver((LANG === 'en' ? 'my-markers-chart-' : 'mes-feutres-nuancier-') + stamp() + '.pdf', 'application/pdf', pdfChart(sets, { mark: L.props.mark }));
  },
  /** Creates and delivers the CSV table. */
  xcsv(t, L) {
    const sets = exportSets(L); if (!sets.length) return;
    deliver((LANG === 'en' ? 'my-markers-' : 'mes-feutres-') + stamp() + '.csv', 'text/csv', csvText(sets));
  }
});
