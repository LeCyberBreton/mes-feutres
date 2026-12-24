/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « pasol »: the solution of a page, behind two checks (« sure? », then a sum).
 */

/**
 * One switch of the solution.
 * @param {string} act - its action
 * @param {boolean} on - its state
 * @param {string} label - what it does
 * @param {string} small - the line under it
 * @returns {string}
 */
const paSolSw = (act, on, label, small) => `<div class="rowx"><span class="lbl">${label}<small>${small}</small></span>
        <button class="sw" role="switch" aria-checked="${!!on}" aria-label="${esc(label)}" data-act="${act}"></button></div>`;

/**
 * What the sheet shows at each step: ask, sum, show.
 * @param {Object} p - props: step, q (the sum), miss (wrong answers), url (the solution, once shown)
 * @returns {string}
 */
function paSolHTML(p) {
  if (p.step === 'show') {
    return `<div class="pa-sol"><button class="pa-pv" data-act="pasolbig" aria-label="${esc(T('Agrandir la solution'))}"><img class="pa-pg" src="${esc(p.url)}" alt="${esc(T('Solution du coloriage'))}">${ic('expand')}</button></div>
      <div class="cardbox">${paSolSw('pasolnum', p.nums, T('Afficher les numéros des zones'), T('En noir ou en blanc selon la couleur'))}
        ${paSolSw('pasolbare', p.bare, T('Masquer les contours et les numéros'), T('Seulement le dessin colorié'))}</div>
      <div class="pad"><button class="btn ghost" data-act="pasolsave">${T('Enregistrer la solution (SVG)')}</button></div>
      <div class="pad"><button class="btn ghost" data-act="close">${T('Cacher la solution')}</button></div>`;
  }
  if (p.step === 'sum') {
    return `<div class="pa-gate"><p class="pa-emo" aria-hidden="true">🧮</p><h3>${T('Dernière chance de garder la surprise !')}</h3>
      <p>${p.miss ? T('Presque ! Essaie celle-ci :') : T('Pour prouver que tu le veux vraiment, un petit calcul :')}</p>
      <label class="pa-sum"><b>${p.q.a} + ${p.q.b} =</b><input type="text" data-in="pasolin" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="${esc(T('Ta réponse'))}"></label></div>
      <div class="pad"><button class="btn" data-act="pasolok">${T('Voir la solution')}</button></div>
      <div class="pad"><button class="btn ghost" data-act="close">${T('Finalement, je garde la surprise')}</button></div>`;
  }
  return `<div class="pa-gate"><p class="pa-emo" aria-hidden="true">🙈</p><h3>${T('Tu veux vraiment voir la solution ?')}</h3>
    <p>${T('Elle montre le dessin déjà colorié. Le plus beau, c’est de le voir apparaître sous tes feutres, zone après zone…')}</p></div>
    <div class="pad"><button class="btn" data-act="close">${T('Non, je garde la surprise')}</button></div>
    <div class="pad"><button class="btn ghost" data-act="pasolyes">${T('Oui, je veux voir')}</button></div>`;
}

/**
 * The solution as shown: whole, with the numbers of the zones, or bare when the outlines and the numbers are hidden.
 * @param {Object} p - props: svg, page, leg, nums, bare
 * @returns {string} the SVG text
 */
const paSolShown = p => (p.bare ? paSolBare(p.svg) : p.nums ? paSolNums(p.svg, p.page, p.leg) : p.svg) || p.svg;

/**
 * Points the sheet at the solution as shown (a new address, the old one freed).
 * @param {Object} p - props: svg, page, leg, nums, bare, url
 */
function paSolUrl(p) {
  if (p.url) URL.revokeObjectURL(p.url);
  p.url = URL.createObjectURL(new Blob([paSolShown(p)], { type: 'image/svg+xml' }));
}

/** Layer kind "pasol": the gate, then the solution (props: svg, page, leg, name, step, q, miss, url, nums, bare). */
KINDS.pasol = {
  draw(L) {
    L.sheet.classList.add('mid');
    L.sheet.innerHTML = head(T('Solution'), esc(L.props.name || '')) + '<div class="sh-scroll" data-r="body"></div>';
    this.update(L);
  },
  update(L) {
    setR(L.el, 'body', paSolHTML(L.props));
    const inp = $('[data-in="pasolin"]', L.el); if (inp) inp.focus();
  },
  close(L) { if (L.props.url) URL.revokeObjectURL(L.props.url); L.props.url = ''; }
};

Object.assign(ACT, {
  /** First check passed: on to the sum. */
  pasolyes(t, L) { L.props.step = 'sum'; KINDS.pasol.update(L); },
  /** Second check: the right sum shows the solution, a wrong one asks another sum. */
  pasolok(t, L) {
    const p = L.props, inp = $('[data-in="pasolin"]', L.el);
    if (!paSolRight(p.q, inp && inp.value)) { p.miss++; p.q = paSolQuiz(); KINDS.pasol.update(L); return; }
    paSolUrl(p); p.step = 'show'; KINDS.pasol.update(L);
  },
  /** Hides or shows the outlines and the numbers of the solution. */
  pasolbare(t, L) { const p = L.props; p.bare = !p.bare; p.nums = false; paSolUrl(p); KINDS.pasol.update(L); },
  /** Shows or hides the numbers of the zones over the colours (the outlines come back with them). */
  pasolnum(t, L) { const p = L.props; p.nums = !p.nums; p.bare = false; paSolUrl(p); KINDS.pasol.update(L); },
  /** Saves the solution as shown (with its numbers, or without its outlines) as an SVG file. */
  pasolsave(t, L) { if (L.props.svg) deliver(paFileName('svg').replace(/(\.svg)$/, L.props.bare ? '-solution-dessin$1' : L.props.nums ? '-solution-numeros$1' : '-solution$1'), 'image/svg+xml', paSolShown(L.props)); },
  /** Opens the solution up close (×2, ×4), to read the smallest numbers. */
  pasolbig(t, L) { openLayer('pazoom', { src: L.props.url, name: T('Solution') }); }
});
