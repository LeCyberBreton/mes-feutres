/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Browser glue test with a stubbed canvas: same result as the synchronous path.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./mystery/load');
const { scene, collection } = require('./mystery/scene');

/** Canvas stub: whatever is drawn, reading back gives the synthetic scene at the asked size. */
class FakeCanvas {
  /**
   * @param {number} w width
   * @param {number} h height
   */
  constructor(w, h) {
    this.w = w;
    this.h = h;
    FakeCanvas.last = this;
  }

  /**
   * @returns {Object} minimal 2D context
   */
  getContext() {
    return {
      fillRect() {},
      drawImage() {},
      getImageData: (x, y, w, h) => {
        const g = scene(w, h, 3), data = new Uint8ClampedArray(w * h * 4);
        for (let i = 0; i < w * h; i++) data.set([g.rgb[3 * i], g.rgb[3 * i + 1], g.rgb[3 * i + 2], 255], 4 * i);
        return { data };
      },
    };
  }
}

test('mysBuildAsync plans the grid, reports progress in order, and matches the sync path', async () => {
  const m = load({ OffscreenCanvas: FakeCanvas }), over = { preset: 'fast', colors: 12 };
  const seen = [];
  const r = await m.mysBuildAsync({ width: 330, height: 450 }, collection(), over, (n, i, c) => seen.push([n, i, c]));
  assert.deepStrictEqual(seen.map((s) => s[0]), m.mysStages());
  assert.ok(seen.every((s) => s[2] === m.mysStages().length));
  assert.deepStrictEqual([FakeCanvas.last.w, FakeCanvas.last.h], [r.w, r.h]);
  const sync = m.mysBuild(scene(r.w, r.h, 3), collection(), over);
  assert.strictEqual(r.svg, sync.svg);
});

test('worker reply carries the SVG and statistics but not the label map', () => {
  const m = load(), g = scene(220, 300, 5);
  const rep = m.mysWorkerReply({ grid: g, items: collection(), over: { preset: 'fast' } });
  assert.deepStrictEqual(Object.keys(rep).sort(), ['palette', 'stats', 'svg']);
  assert.ok(rep.svg.startsWith('<svg') && rep.stats.zones > 0);
});

test('worker reply adds the PDF bytes only when asked', () => {
  const m = load(), g = scene(220, 300, 5);
  const rep = m.mysWorkerReply({ grid: g, items: collection(), over: { preset: 'fast' }, pdf: true });
  assert.deepStrictEqual(Object.keys(rep).sort(), ['palette', 'pdf', 'stats', 'svg']);
  assert.strictEqual(Buffer.from(rep.pdf.slice(0, 5)).toString(), '%PDF-');
});
