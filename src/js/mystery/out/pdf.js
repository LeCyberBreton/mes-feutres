/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Hand-written vector PDF: 1 page, or 2 when the legend has its own page.
 */

/**
 * Assemble the PDF file: objects, cross-reference table and trailer.
 * @param {Object} d page model from mysDraw
 * @returns {Uint8Array} PDF bytes
 */
function mysPdf(d) {
  const k = 72 / 25.4, parts = d.two ? ['draw', 'leg'] : [''];
  const font = (name) => '<< /Type /Font /Subtype /Type1 /BaseFont /' + name +
    ' /Encoding /WinAnsiEncoding >>';
  const objs = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [' + parts.map((_, i) => (5 + 2 * i) + ' 0 R').join(' ') + '] /Count ' +
      parts.length + ' >>',
    font('Helvetica'),
    font('Helvetica-Bold'),
  ];
  parts.forEach((part, i) => {
    const content = mysPdfContent(d, part);
    objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + (d.page.w * k).toFixed(2) + ' ' +
      (d.page.h * k).toFixed(2) + '] /Contents ' + (6 + 2 * i) + ' 0 R /Resources ' +
      '<< /Font << /F1 3 0 R /F2 4 0 R >> >> >>');
    objs.push('<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream');
  });
  let s = '%PDF-1.4\n%âãÏÓ\n';
  const off = [];
  objs.forEach((body, i) => {
    off.push(s.length);
    s += (i + 1) + ' 0 obj\n' + body + '\nendobj\n';
  });
  const xref = s.length;
  s += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n';
  off.forEach((o) => { s += String(o).padStart(10, '0') + ' 00000 n \n'; });
  s += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\n';
  s += 'startxref\n' + xref + '\n%%EOF\n';
  return Uint8Array.from(s, (ch) => ch.charCodeAt(0) & 255);
}
