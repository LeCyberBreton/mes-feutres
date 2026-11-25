/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Reading a backup: validation, summary and the full replacement of the state.
 */

/**
 * Reads a backup text (file content or pasted); anything that does not look like a state is refused.
 * @param {string} txt - the backup text
 * @returns {?State} the state, or null
 */
function parseBackup(txt) {
  let o; try { o = JSON.parse(txt, (k, v) => (unsafeKey(k) ? undefined : v)); } catch (e) { return null; }
  if (isObj(o) && isObj(o.state)) o = o.state;
  if (!isObj(o) || !(isObj(o.s) || isObj(o.c) || isObj(o.e) || isObj(o.p) || isObj(o.j) || isObj(o.k) || isObj(o.m) || isObj(o.t) || isObj(o.u))) return null;
  return o;
}

/**
 * One-line summary of what a backup contains.
 * @param {Object} st - state read from a backup
 * @returns {string}
 */
function backupSummary(st) {
  const n = o => Object.keys(isObj(o) ? o : {}).length;
  let res = 0, out = 0;
  for (const k in (st.s || {})) { const v = st.s[k]; if (Array.isArray(v)) { if (v[0] > 0) res++; if (v[1]) out++; } }
  const nj = Object.keys(isObj(st.j) ? st.j : {}).filter(k => isObj(st.j[k]) && !st.j[k].z).length;
  const mm = isObj(st.m) ? st.m : {}, nf = Object.keys(mm).filter(k => isObj(mm[k]) && mm[k].f).length, nn = Object.keys(mm).filter(k => isObj(mm[k]) && mkNote(mm[k].n)).length;
  return [T('{0} en réserve', res), plural(out, T('épuisé'), T('épuisés')), plural(n(st.c), T('couleur perso'), T('couleurs perso')), plural(n(st.e), T('coffret modifié'), T('coffrets modifiés'))].concat(nj ? [plural(nj, T('projet'), T('projets'))] : []).concat(nf ? [plural(nf, T('favori'), T('favoris'))] : []).concat(nn ? [plural(nn, T('note'), T('notes'))] : []).join(' · ');
}

/**
 * Replaces all the data by a state (restore): waits for the saving queue, writes, redraws. The «
 * welcome » and « tour » flags of this device are kept.
 * @param {Object} st - the new state
 * @returns {Promise<boolean>} true when it worked
 */
async function replaceState(st) {
  if (mode === 'load' || (mode === 'db' && !ready)) { toast(T('Patiente, chargement en cours…')); return false; }
  st = norm(clone(st));
  if (S.f && (S.f.w || S.f.t)) st.f = Object.assign({}, st.f, S.f.w ? { w: 1 } : {}, S.f.t ? { t: 1 } : {});        /* "welcome seen" and "tour seen" belong to this device, not to a backup */
  for (let i = 0; i < 60 && flushing; i++) await sleep(50);
  pending = {}; inflight = null; flushing = true; setStatus('saving');
  try {
    if (mode === 'db') { await ref.set(st); remoteExists = true; }
    else { try { localStorage.setItem(LS, JSON.stringify(st)); storageOK = true; } catch (e) { storageOK = false; } }
    remote = st; S = viewFrom(remote);
    setStatus(mode === 'db' ? 'saved' : (storageOK ? 'local' : 'mem'));
    renderAll(); return true;
  } catch (e) { setStatus('error', e && e.code === 'quota_exceeded' ? 'espace plein' : 'échec'); return false; }
  finally { flushing = false; }
}
