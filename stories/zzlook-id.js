(function (root) {
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = { ...root.STYLE.base(), id: 'zzlook-id', lang: 'id', title: 'look', packs: ['bean', 'c3d'], world3d: { set: 'jakarta', res: 0.667, bloom: 0.45, opts: {} }, transition: { type: 'cut' }, light: null };
  const sc3 = (o) => S.scenes.push({ dur: 2, text: 'tes', ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const dress = (W, x, z) => {
    W.prop('clut', (L) => L.R.clutter({ r: 3.4, n: 900, seed: 3 }), { pos: [x + 0.8, 0.03, z] });
    W.prop('meja', (L) => L.R.mejaPenuh(2), { pos: [x + 0.9, 0.02, z - 1.2], rot: [0, 0.3, 0] });
    W.prop('sgk1', (L) => L.R.sangkar(), { pos: [x + 0.7, 0.81, z - 1.35] });
    W.prop('sgk2', (L) => L.R.sangkar('#a8844a'), { pos: [x + 2.2, 0.18, z + 1.4] });
    W.prop('krj', (L) => L.R.keranjang(), { pos: [x + 1.7, 0.02, z + 0.7] });
    W.prop('krj2', (L) => L.R.keranjang('#c8a46a'), { pos: [x - 0.6, 0.02, z - 1.9] });
    W.prop('pp', (L) => L.R.papan('TUKAR UANG', { w: 1.5, h: 0.42 }), { pos: [x - 1.0, 0.02, z - 2.1], rot: [0, Math.PI / 2 + 0.4, 0] });
    for (let i = 0; i < 4; i++) { const c = W.prop('ay' + i, (L) => L.P.ayam(['#f2ebe0', '#f2ebe0', '#a85a2a', '#f2ebe0'][i], i), { pos: [x + 0.4 + (i % 2) * 1.5 + Math.sin(i * 2) * 0.3, 0.02, z + 1.0 - i * 0.7], rot: [0, i * 1.7 + 0.5, 0], scale: 1.25 }); c.userData.peck && c.userData.peck(i * 0.7 + Date.now() * 0); }
    for (let i = 0; i < 3; i++) W.prop('kt' + i, (L) => L.R.kite(['#e83a3a', '#2a8ae8', '#f2d24a'][i], ['#f2d24a', '#f4f4f0', '#e83a3a'][i], i + 1), { pos: [x - 12 - i * 5, 4, z + 2 - i * 4] });
  };
  sc3({ id: 'a', world(W, lt, tg, sc, cam) { W.era('1950'); W.preset('kota50', lt, tg); const x = -11.6, z = 70.0; dress(W, x, z);
    W.actor('dok', { robe: '#f4f4f0', outfit: 'shirt', hair: 'side', hairColor: '#1a1418', glasses: true, tie: true, bottom: '#3a3a42' }, x, z, { expr: 'calm', hold: 'paper', armR: 1.3, talk: true }, { y: 0.02, dir: [1, 0] });
    W.focus(x, z, 14); W.motes(300); W.light({ sun: 4.6, sunCol: '#ffcf8a', hemi: 0.45 }); W.grade({ sat: 1.32, warm: 0.14, vig: 0.32, grain: 0.015, lift: 0.0 });
    W.cam(cam, [k(0, [x + 2.9, 1.05, z + 1.5], [x - 0.6, 1.7, z - 0.55], 58), k(2, [x + 2.8, 1.05, z + 1.45], [x - 0.6, 1.7, z - 0.55], 57)], lt); } });
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
