/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Input handlers of the project sheet.
 */

Object.assign(IN, {
  /** A photo chosen to start a project. */
  pjfile(el) { const f = el.files && el.files[0]; el.value = ''; if (f) pjStart(f); },
  /** Project name field. */
  pjname(el) { const L = layerOf(el), p = L && pjGet(L.props.id); if (!p) return; const v = el.value.trim().slice(0, 80); if (v !== (p.n || '')) change({ j: { [p.id]: { n: v } } }); },
  /** Project notes field. */
  pjnotes(el) { const L = layerOf(el), p = L && pjGet(L.props.id); if (!p) return; const v = el.value.slice(0, 2000); if (v !== (p.no || '')) change({ j: { [p.id]: { no: v } } }); }
});
