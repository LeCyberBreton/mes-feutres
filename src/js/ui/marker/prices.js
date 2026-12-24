/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The card « Où l'acheter » of the marker sheet: the price and the link of the marker at each supplier.
 */

/**
 * A price as typed in the field: the decimal separator of the language, nothing when there is no price.
 * @param {number} pr - the price, 0 for none
 * @returns {string}
 */
const supPriceText = pr => (pr > 0 ? pr.toFixed(2).replace('.', LANG === 'en' ? '.' : ',') : '');

/**
 * The button that opens the link of a supplier, or the same button off when there is no link.
 * @param {Object} q - a quote from supQuotes()
 * @returns {string}
 */
const supGoHTML = q => q.ln ? `<a class="go" href="${esc(q.ln)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(T('Ouvrir le lien de {0}', q.n))}">${ic('link')}</a>` : `<span class="go off">${ic('link')}</span>`;

/**
 * The mark « Meilleur prix » of the cheapest supplier, nothing for the others.
 * @param {Object} q - a quote from supQuotes()
 * @returns {string}
 */
const supBestHTML = q => q.best ? `<span class="best">${T('Meilleur prix')}</span>` : '';

/**
 * One supplier of the card: its name, the cheapest mark, the switch « Vendu ici », the price field (with the currency),
 * the link field and the button that opens it. A price that comes from the set, not from the marker, is shown muted;
 * a supplier that does not sell the marker has a sentence instead of the fields.
 * @param {Object} q - a quote from supQuotes()
 * @param {string} key - the marker key
 * @returns {string}
 */
function supRowHTML(q, key) {
  const inh = q.pr && !q.own ? ' inh' : '', at = `data-s="${esc(q.id)}" data-k="${esc(key)}"`;
  const sell = `<span class="sup-sell" aria-hidden="true">${T('Vendu ici')}</span><button class="sw s" role="switch" aria-checked="${!q.no}" aria-label="${esc(T('{0} vend ce feutre', q.n))}" data-act="supno" ${at}></button>`;
  if (q.no) return `<div class="sup off" data-sup="${esc(q.id)}"><div class="sup-h"><span class="n">${esc(q.n)}</span>${sell}</div><p class="sup-off">${T('Ne vend pas ce feutre : la liste ne le propose jamais chez lui.')}</p></div>`;
  return `<div class="sup" data-sup="${esc(q.id)}"><div class="sup-h"><span class="n">${esc(q.n)}</span>${supBestHTML(q)}${sell}</div>
    <div class="sup-f"><span class="pw"><input class="pl${inh}" inputmode="decimal" data-in="supprice" data-s="${esc(q.id)}" data-k="${esc(key)}" value="${esc(supPriceText(q.pr))}" placeholder="–" aria-label="${esc(T('Prix chez {0}', q.n))}"><i>${esc(kCur())}</i></span>
    <input class="pl u" data-in="suplink" data-s="${esc(q.id)}" data-k="${esc(key)}" value="${esc(q.ln)}" placeholder="${esc(T('Lien'))}" aria-label="${esc(T('Lien chez {0}', q.n))}">${supGoHTML(q)}</div></div>`;
}

/**
 * Brings the card up to date without replacing the fields: the values of the fields that have no focus,
 * the cheapest mark, the buttons that open the links and the notes. What is being typed stays, and a field
 * that is about to get the focus is never taken away.
 * @param {Layer} L - the marker sheet
 * @param {Marker} m - the marker
 */
function supSectionPatch(L, m) {
  const qs = supQuotes(m), hint = $('.sup-hint', L.sheet);
  if (hint) hint.hidden = !qs.some(q => q.pr && !q.own);
  for (const q of qs) {
    const row = $('[data-sup="' + q.id + '"]', L.sheet); if (!row) continue;
    const b = $('.best', row), h = $('.sup-h', row), go = $('.go', row), pf = $('[data-in="supprice"]', row);
    if (b) b.remove();
    if (q.best) $('.sup-sell', h).insertAdjacentHTML('beforebegin', supBestHTML(q));
    if (go) go.outerHTML = supGoHTML(q);
    if (pf) pf.classList.toggle('inh', !!(q.pr && !q.own));
    [['supprice', supPriceText(q.pr)], ['suplink', q.ln]].forEach(([k, v]) => {
      const f = $('[data-in="' + k + '"]', row);
      if (f && f !== document.activeElement && f.value !== v) f.value = f.defaultValue = v;
    });
  }
}

/**
 * The card « Où l'acheter » of a marker: a line for each supplier, a button to make the same price for the whole
 * set, a button to manage the suppliers.
 * @param {Marker} m - the marker
 * @returns {string}
 */
function supSectionHTML(m) {
  const qs = supQuotes(m);
  const rows = qs.length ? qs.map(q => supRowHTML(q, m.key)).join('') : `<div class="rowx"><span class="lbl">${T('Aucun fournisseur')}<small>${T('Ajoute les boutiques où tu achètes tes feutres, avec leurs prix.')}</small></span></div>`;
  const set = qs.length ? `<button class="rowx" data-act="supset"><span class="lbl">${T('Même prix pour tout le coffret')}<small>${T('Les feutres qui ont leur propre prix gardent le leur.')}</small></span><span class="chev">${ic('next')}</span></button>` : '';
  const inh = `<p class="hint tight sup-hint"${qs.some(q => q.pr && !q.own) ? '' : ' hidden'}>${T('En gris : le prix du coffret.')}</p>`;
  return `<h4 class="sec">${T('Où l’acheter')} <small>${T('Prix d’un feutre')}</small></h4><div class="cardbox sup-card">${rows}${set}<button class="rowx" data-act="supmanage"><span class="lbl">${T('Gérer les fournisseurs')}</span><span class="chev">${ic('next')}</span></button></div>${inh}`;
}

/**
 * Draws the card « Où l'acheter » in the marker sheet: replaced when the marker, the list of suppliers or
 * the suppliers that do not sell it change, otherwise brought up to date in place (see supSectionPatch).
 * @param {Layer} L - the marker sheet
 * @param {Marker} m - the marker
 */
function supSectionDraw(L, m) {
  const box = $('[data-r="mko"]', L.sheet), sig = m.key + '|' + supQuotes(m).map(q => q.id + (q.no ? '-' : '')).join(',');
  if (box && box.dataset.sig === sig && box.firstChild) { supSectionPatch(L, m); return; }
  setR(L.sheet, 'mko', supSectionHTML(m));
  if (box) box.dataset.sig = sig;
}
