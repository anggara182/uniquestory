/* stories/ramai-lab.js — QA lab for the density system (src3d/ramai.js + src3d/bank.js) on set 'simpang'.
 * No VO: fixed 2 s shots (overview + eye-level on every pavement). ?story=ramai-lab, or
 *   node tools/render.mjs --story ramai-lab --scale 0.5 --stills 1,3,5,7,9,11,13,15 --guides
 * Each scene sets its density with W.ramai(); scene 'sepi' vs 'padat' compares the presets on the same shot. */
(function (root) {
  'use strict';
  const S = { ...root.STYLE.base(), id: 'ramai-lab', lang: 'id', title: 'Ramai lab', packs: ['bean', 'c3d'],
    world3d: { set: 'simpang', res: 0.667, bloom: 0.32, opts: {} }, caption: { mode: 'swap', size: 60, y: 0.77 }, transition: { type: 'cut' }, light: null };
  S.hype = { ...root.STYLE.hype };
  const sc3 = (id, dens, keys, extra) => S.scenes.push({ id, dur: 2, text: id, world(W, lt, tg, sc, cam) { if (extra) extra(W, lt, tg); W.ramai(dens); W.focus(0, 0, 30); W.cam(cam, keys(W), lt); }, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const fix = (pos, look, fov = 40) => () => [{ t: 0, pos, look, fov }];
  sc3('atas', 'padat', fix([-10, 22, 16], [-10, 0, 0], 50));
  sc3('selatan', 'rame', fix([-4, 1.7, 2.6], [-20, 1.0, 7.4]));
  sc3('utara', 'rame', fix([14, 1.7, -2.6], [30, 1.0, -7.4]));
  sc3('george', 'rame', fix([3, 1.7, -14], [8.6, 1.0, -30]));
  sc3('sepi', 'sepi', fix([-4, 1.7, 2.6], [-20, 1.0, 7.4]));
  sc3('padat', 'padat', fix([-4, 1.7, 2.6], [-20, 1.0, 7.4]));
  sc3('peron', 'rame', fix([-2, 2.7, 300.6], [-16, 1.8, 304]));
  sc3('jkt', 'rame', fix([286, 1.8, 3.4], [270, 1.0, 8]), (W, lt, tg) => W.preset('jkt', lt, tg));
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
