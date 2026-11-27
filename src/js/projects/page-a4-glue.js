/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the code the Worker runs after the module (see page-a4-worker.js).
 */

/** What the Worker runs after the module: every stage, a message before each one, then the result, the PDF and the solution; in size mode it stays open and answers a new threshold without computing the zones again; otherwise it lets the state go and waits for the next calculation. It keeps the lines and the smoothing (mysKeepEarly) for a next calculation with the same key, sent without its grid. Given the module text ({boot}), it smooths big photos by bands in helper Workers (HELP); on any trouble it smooths alone. */
const PA_GLUE = `
  let st = null, kept = null, mod = '', cores = 1, helpers = [];
  const HELP = ';onmessage = e => { const q = e.data, r = mysSmoothGrid(q.g, q.o, q.s); postMessage({ id: q.id, r }, [r.buffer]); };';
  let jobs = 0;
  const send = (re) => {
    const r = mysResult(st), pdf = mysPdf(r.draw), sol = mysSolution(r), sz = r.sz, tr = [pdf.buffer, sol.rgba.buffer];
    if (sz) tr.push(sz.rgba.buffer, sz.mm2.buffer, sz.zones.buffer);
    postMessage({ done: true, re, keep: !!st.sz, svg: r.svg, leg: mysSvgLeg(r.draw), stats: r.stats, palette: r.palette, pdf, sol, sz }, tr);
  };
  const team = (n) => {
    while (helpers.length < n) {
      const u = URL.createObjectURL(new Blob([mod + HELP], { type: 'text/javascript' }));
      helpers.push(new Worker(u)); URL.revokeObjectURL(u);
    }
    return helpers;
  };
  const warm = () => {     /* started and compiled while the lines are found: ready for the smoothing */
    try {
      const n = mysHelpers(cores), g = { w: 64, h: 64, rgb: new Uint8ClampedArray(64 * 64 * 3) };
      if (n > 0 && typeof Worker === 'function') team(n).forEach(h => h.postMessage({ id: 0, g, o: mysOptions({ preset: 'precise' }), s: 0.125 }));
    } catch (e) { helpers = []; mod = ''; }
  };
  const smooth = async () => {
    const n = mod && typeof Worker === 'function' ? mysTeamSize(st, cores) : 1;
    if (n < 2) { mysRun(st, 'smooth'); return; }
    try {
      const t0 = mysNow(), bands = mysBands(st.h, n, mysSmoothReach(st.o, st.plan.s)), hs = team(bands.length - 1);
      const out = new Uint8ClampedArray(st.grid.rgb.length), job = (b, h) => new Promise((ok, ko) => {
        const id = ++jobs;
        h.onmessage = e => { if (e.data.id === id) ok(e.data.r); }; h.onerror = ko;
        h.postMessage({ id, g: mysBandCut(st.grid, b), o: st.o, s: st.plan.s });
      });
      const parts = bands.slice(1).map((b, i) => job(b, hs[i]));
      mysBandPaste(out, mysSmoothGrid(mysBandCut(st.grid, bands[0]), st.o, st.plan.s), bands[0], st.w);
      (await Promise.all(parts)).forEach((p, i) => mysBandPaste(out, p, bands[i + 1], st.w));
      st.rgb = out; st.t.smooth = Math.round((mysNow() - t0) * 10) / 10; st.bands = bands.length;
    } catch (e) {
      helpers.forEach(h => h.terminate()); helpers = []; mod = ''; mysRun(st, 'smooth');
    }
  };
  onmessage = async e => {
    const m = e.data;
    if (m.boot != null) { mod = m.boot; cores = m.cores || 1; warm(); return; }
    if (m.th != null && st && st.sz) { mysSizeApply(st, m.th); mysRun(st, 'draw'); mysRun(st, 'svg'); send(true); return; }
    if (!m.grid && !(kept && kept.key === m.key)) { postMessage({ miss: true }); return; }
    const grid = m.grid || kept.src, names = mysStages();
    st = mysStart(grid, m.items, m.over);
    const reuse = mysReuseEarly(st, kept, m.key);
    for (let i = 0; i < names.length; i++) {
      postMessage({ p: i + 1, of: names.length });
      if (reuse && mysEarly().includes(names[i])) continue;
      if (names[i] === 'smooth') await smooth(); else mysRun(st, names[i]);
    }
    if (!reuse) kept = m.key ? Object.assign(mysKeepEarly(st, m.key), { src: grid }) : null;
    send(false);
    if (!st.sz) st = null;
  };`;
