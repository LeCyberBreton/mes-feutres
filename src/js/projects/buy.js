/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Layer kind « pjbuy » : the sets of the catalogue to buy to cover a project.
 */

/** Layer kind "pjbuy": which sets to buy for the colours of a project that your markers do not cover (props.id = project id). */
KINDS.pjbuy = {
  draw(L) {
    L.sheet.classList.add('tall');
    L.sheet.innerHTML = head(T('Quoi acheter ?'), '') + '<div class="sh-scroll" data-r="body"></div><div class="sp26"></div>';
    this.update(L);
  },
  update(L) {
    const p = pjGet(L.props.id); if (!p) { closeLayer(L); return; }
    const plan = pjBuyPlan(p, pjRows(p));
    setR(L.el, 'sub', esc(pjName(p)) + ' · ' + (plan.gaps.length ? T('{0} à couvrir', plural(plan.gaps.length, T('couleur'), T('couleurs'))) : T('tout est couvert')));
    setR(L.el, 'body', pjBuyHTML(plan, pjGroups(p)));
  }
};

Object.assign(ACT, {
  /** Opens « Quoi acheter » for the open project. */
  pjbuy(t, L) { openLayer('pjbuy', { id: L.props.id }); },
  /** Puts a set to buy on the shopping list, or takes it off (data-set), with undo. */
  bpwish(t) {
    const set = goneSets().find(s => s.id === t.dataset.set); if (!set) return;
    const on = inWish(set.id);
    changeU({ k: { w: { [set.id]: on ? 0 : 1 } } }, on ? T('Coffret retiré de la liste : {0}', setBrand(set)) : T('Coffret ajouté à la liste : {0}', setBrand(set)));
  }
});
