/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Video of a page: the frames drawn and encoded on the device (WebCodecs), then put in an MP4 file.
 */

/**
 * The H.264 settings this browser accepts, from the best profile to the simplest.
 * @returns {Promise<?Object>} null when it cannot encode such a video
 */
async function filmConfig() {
  for (const codec of ['avc1.640028', 'avc1.4d0028', 'avc1.42e028', 'avc1.420028']) {
    const cfg = { codec, width: FILM.w, height: FILM.h, bitrate: 12e6, framerate: FILM.fps, avc: { format: 'avc' } };
    if ((await VideoEncoder.isConfigSupported(cfg).catch(() => ({}))).supported) return cfg;
  }
  return null;
}

/**
 * Makes the video.
 * @param {{cv: HTMLCanvasElement, draw: function(number), frames: number}} scene - see filmScene
 * @param {function(number): boolean} go - called often with the part done (0 to 1); false stops the work
 * @returns {Promise<?Blob>} the MP4 file, null when it was stopped; rejects when the browser cannot make it
 */
async function filmEncode(scene, go) {
  const cfg = await filmConfig(), out = [], rest = ms => new Promise(r => setTimeout(r, ms));
  if (!cfg) throw new Error('no encoder');
  let avcC = null, bad = null, on = true;
  const enc = new VideoEncoder({
    error: e => { bad = e; },
    output: (c, m) => {
      if (m && m.decoderConfig && m.decoderConfig.description) avcC = new Uint8Array(m.decoderConfig.description);
      const data = new Uint8Array(c.byteLength); c.copyTo(data); out.push({ data, size: data.length, key: c.type === 'key' });
    }
  });
  try {
    enc.configure(cfg);
    for (let i = 0; i < scene.frames && on && !bad; i++) {
      scene.draw(i);
      const pic = new VideoFrame(scene.cv, { timestamp: Math.round(i * 1e6 / FILM.fps), duration: Math.round(1e6 / FILM.fps) });
      enc.encode(pic, { keyFrame: i % 60 === 0 }); pic.close();
      if (i % 5 === 0) { on = go(i / scene.frames); await rest(0); }
      while (enc.encodeQueueSize > 4 && !bad && (on = go(i / scene.frames))) await rest(1);
    }
    if (on && !bad) await enc.flush();
  } finally { if (enc.state !== 'closed') enc.close(); }
  if (!on) return null;
  if (bad || !avcC || out.length !== scene.frames) throw bad || new Error('frames missing');
  return new Blob([filmHead(out, avcC, FILM), ...out.map(c => c.data)], { type: 'video/mp4' });
}
