/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The 45 colours of the palette tab of the colour editor.
 */

/** The 45 preset colours of the palette tab: greys, browns, then three rows of hues. */
const PALETTE = (() => {
  const out = ['FFFFFF', 'EDEAE6', 'D3D0CB', 'B5B1AC', '8F8B87', '6E6A66', '4F4B48', '2E2A28', '000000',
    'FBE5D6', 'F3CDB0', 'E5AE85', 'CF8D5B', 'B06A3A', '8C4F28', '6B3A1E', '4D2914', 'D8C7A3'];
  for (const [s, l] of [[82, 82], [76, 58], [66, 36]]) for (let h = 0; h < 360; h += 20) out.push(hsl2hex(h, s, l));
  return out;
})();
