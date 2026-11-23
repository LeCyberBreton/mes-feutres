/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « pasol »: the solution of a page, behind two checks (« sure? », then a sum).
 */

/**
 * What the sheet shows at each step: ask, sum, show.
 * @param {Object} p - props: step, q (the sum), miss (wrong answers), url (the solution, once shown)
 * @returns {string}
 */
function paSolHTML(p) {
  if (p.step === 'show') {
    return `<div class="pa-sol"><button class="pa-pv" data-act="pasolbig" aria-label="${esc(T('Agrandir la solution'))}"><img class="pa-pg" src="${esc(p.url)}" alt="${esc(T('Solution du coloriage'))}">${ic('expand')}</button></div>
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

/** Layer kind "pasol": the gate, then the solution (props: svg, name, step, q, miss, url). */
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
    p.url = URL.createObjectURL(new Blob([p.svg], { type: 'image/svg+xml' })); p.step = 'show'; KINDS.pasol.update(L);
  },
  /** Saves the solution as an SVG file. */
  pasolsave(t, L) { if (L.props.svg) deliver(paFileName('svg').replace(/(\.svg)$/, '-solution$1'), 'image/svg+xml', L.props.svg); },
  /** Opens the solution as large as the screen allows. */
  pasolbig(t, L) { openLayer('pasolbig', { url: L.props.url, name: L.props.name }); }
});

/** Layer kind "pasolbig": the solution enlarged; a tap closes it. */
KINDS.pasolbig = {
  draw(L) { L.sheet.innerHTML = head(T('Solution'), null) + `<button class="pj-big" data-act="close" aria-label="${esc(T('Fermer'))}"><img src="${esc(L.props.url)}" alt="${esc(T('Solution du coloriage'))}"></button>`; },
  update() { }
};
