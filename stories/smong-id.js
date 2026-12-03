/* =========================================================================
 * stories/smong-id.js — "Dongeng yang Menyelamatkan Satu Pulau" (first 3D-world story)
 * Facts: Simeulue (off Aceh) was the inhabited island closest to the epicentre of the
 * 26 Dec 2004 Indian Ocean earthquake. Of ~78,000 residents only 7 died, while in mainland
 * Aceh deaths exceeded 100,000 (Indonesia total ≈ 167,000). In 1907 a tsunami hit Simeulue;
 * when the sea receded, people went down to pick up stranded fish and many were killed.
 * Survivors passed on the warning in stories, lullabies and nandong verse: if a strong quake
 * is followed by the sea receding, run to the hills. The word for it is "smong" (Devayan).
 * In 2004 people shouted "smong" and fled uphill. No warning system existed there then.
 * World: src3d/sets/pesisir.js (coastal kampung, sea, hill). Extras via the set's presets.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, seg, ease, act } = root.ENG;
  const W3 = () => root.W3D.mod;                       // set module: TERAS, NENEK, MEN, WOMEN, KIDS, groundY
  const k = (t, pos, look, fov = 40) => ({ t, pos, look, fov });

  const S = {
    ...root.STYLE.base(),
    id: 'smong-id', lang: 'id', title: 'Dongeng yang Menyelamatkan Satu Pulau',
    packs: ['bean'], voMode: 'continuous', vo: root.VO && root.VO['smong-id'],
    world3d: { set: 'pesisir', res: 0.667, bloom: 0.32 },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.6, vignette: 0.12,
    pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 0.9 },
    light: null,
    post: {
      tags: ['#smong', '#simeulue', '#tsunami', '#aceh', '#kearifanlokal'],
      caption: 'Pulau ini paling dekat dengan pusat gempa tsunami Aceh 2004. Tapi dari 78 ribu warganya, yang meninggal cuma 7 orang 😳\n\nRahasianya bukan sirene, tapi satu kata dari dongeng nenek: "smong".\n\nFollow untuk kisah nyata unik lainnya 👀\n\n#smong #simeulue #tsunami #aceh #kearifanlokal #faktaunik #sejarah #kisahnyata #animasi #edukasi #reels',
    },
  };
  S.hype = { ...root.STYLE.hype };
  S.voice = { ...S.voice, speed: 1.15 };
  S.music = { ...S.music, ...root.STYLE.music.mystery };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };

  const scene3d = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  // night porch: nenek + three kids listening
  const porch = (W, lt, tg, sc, cam, { nenek = {}, kids = {} } = {}) => {
    const { TERAS: T, NENEK, KIDS } = W3();
    W.time('night'); W.preset('malam', lt, tg);
    W.actor('nenek', NENEK, T.x - 0.35, T.z - 0.15, { expr: 'smile', talk: true, ...nenek }, { h: 1.48, y: T.y });
    W.actor('k1', KIDS[0], T.x + 0.55, T.z + 0.85, { expr: 'calm', ...kids }, { h: 1.1, y: T.y });
    W.actor('k2', KIDS[1], T.x + 0.35, T.z - 0.95, { expr: 'calm', ...kids }, { h: 1.08, y: T.y });
    W.actor('k3', KIDS[2], T.x + 0.95, T.z + 0.05, { expr: 'smile', ...kids }, { h: 1.04, y: T.y });
  };

  // ====================================================================== 1 hook
  scene3d({
    id: 'hook', text: 'Pulau ini paling dekat dengan pusat gempa *tsunami* Aceh 2004.',
    world(W, lt, tg, sc, cam) { W.time('day'); W.preset('pagi', lt, tg); W.cam(cam, [k(0, [16, 21, -88], [0, 0, -18], 44), k(sc.dur, [8, 12, -60], [0, 1, -8], 42)], lt); },
  });
  // ====================================================================== 2 numbers
  scene3d({
    id: 'num', text: 'Tapi dari *78 ribu* warganya, yang meninggal cuma *tujuh* orang.',
    say: 'Tapi dari tujuh puluh delapan ribu warganya, yang meninggal cuma tujuh orang.',
    world(W, lt, tg, sc, cam) { W.time('day'); W.preset('pagi', lt, tg); W.cam(cam, [k(0, [0.6, 1.55, 13.5], [0, 1.25, -6], 42), k(sc.dur, [0.2, 1.5, 8.8], [-0.2, 1.2, -6], 42)], lt); },
  });
  // ====================================================================== 3 mainland (map card)
  scene3d({
    id: 'aceh', text: 'Padahal di daratan Aceh, korbannya lebih dari *seratus ribu* jiwa.',
    say: 'Padahal di daratan Aceh, korbannya lebih dari seratus ribu jiwa.',
    world(W, lt, tg, sc, cam) { W.time('day'); W.preset('pagi', lt, tg); W.cam(cam, [k(0, [-30, 40, -60], [0, 0, -20], 44), k(sc.dur, [-24, 36, -54], [0, 0, -20], 44)], lt); },
    overlay(ctx, lt, p, sc) { mapCard(ctx, lt, sc); },
  });
  // ====================================================================== 4 not technology
  scene3d({
    id: 'secret', text: 'Rahasianya bukan sirene, bukan *teknologi*.',
    world(W, lt, tg, sc, cam) {
      const { MEN } = W3(); W.time('day'); W.preset('pagi', lt, tg);
      const tk = sc.wt('teknologi');
      W.actor('pak2', MEN[1], -1.4, -15.0, act(lt, [[0, { expr: 'smug', armR: 0.4, armL: 0.4 }], [tk - 0.1, { expr: 'smirk', armR: 2.1, armL: 2.1, _d: 0.2 }]]), { h: 1.62 });
      W.actor('pak1', MEN[0], -1.8, -13.6, { expr: lt > tk ? 'smirk' : 'neutral', look: 0.6 }, { h: 1.62 });
      W.cam(cam, [k(0, [1.3, 1.45, -10.2], [-1.8, 1.2, -15], 40), k(sc.dur, [1.0, 1.4, -11.2], [-1.8, 1.2, -15], 38)], lt);
    },
  });
  // ====================================================================== 5 bedtime story
  scene3d({
    id: 'dongeng', text: 'Tapi *dongeng* sebelum tidur.',
    world(W, lt, tg, sc, cam) { porch(W, lt, tg, sc, cam); W.cam(cam, [k(0, [2.4, 1.5, 4.6], [-3.0, 1.0, 0.4], 38), k(sc.dur, [1.7, 1.35, 3.4], [-3.0, 1.0, 0.4], 36)], lt); },
  });
  // ====================================================================== 6 1907
  scene3d({
    id: 'y1907', text: 'Tahun 1907, tsunami pernah *menyapu* pulau ini.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.preset('pagi', lt, tg); W.cam(cam, [k(0, [-12, 18, -64], [0, 1, -10], 42), k(sc.dur, [-8, 12, -50], [0, 1, -10], 42)], lt); },
  });
  // ====================================================================== 7 sea recedes, people go for fish
  scene3d({
    id: 'surut', text: 'Waktu itu air laut tiba-tiba *surut*. Warga malah turun ke pantai, memungut *ikan*.',
    world(W, lt, tg, sc, cam) {
      W.time('sepia'); const rc = ease.inOut(seg(lt, 0.2, sc.wt('ikan') + 0.2)); W.sea({ recede: rc }); W.preset('pantai', lt, tg);
      W.cam(cam, [k(0, [6, 2.0, -17], [-2, 0.2, -36], 46), k(sc.dur, [5, 1.8, -20], [-2, -0.2, -42], 44)], lt);
    },
  });
  // ====================================================================== 8 the wave
  scene3d({
    id: 'datang', text: 'Lalu gelombang *datang*.',
    world(W, lt, tg, sc, cam) {
      W.time('sepia'); W.sea({ recede: 1, wave: 0.25 + 0.5 * ease.inOut(clamp(lt / sc.dur)) }); W.preset('pantai', lt, tg, { alarm: true });
      W.cam(cam, [k(0, [2.5, 1.5, -21], [0, 2.2, -70], 50), k(sc.dur, [2.2, 1.3, -23], [0, 3.6, -70], 54)], lt);
    },
  });
  // ====================================================================== 9 the message
  scene3d({
    id: 'pesan', text: 'Yang selamat mewariskan satu pesan: kalau gempa kuat, lalu laut surut, *lari ke bukit*.',
    world(W, lt, tg, sc, cam) {
      const tl = sc.wt('lari');
      porch(W, lt, tg, sc, cam, { nenek: act(lt, [[0, { expr: 'neutral', armR: 0.4 }], [tl - 0.1, { expr: 'determined', armR: 2.5, point: 1, _d: 0.2 }]]), kids: { expr: lt > tl ? 'shock' : 'worried' } });
      W.cam(cam, [k(0, [1.6, 1.35, 3.3], [-3.1, 1.05, 0.3], 36), k(sc.dur, [1.0, 1.3, 2.4], [-3.2, 1.1, 0.2], 34)], lt);
    },
  });
  // ====================================================================== 10 the word
  scene3d({
    id: 'kata', text: 'Mereka menyebutnya: *smong*.',
    world(W, lt, tg, sc, cam) {
      const ts = sc.wt('smong');
      porch(W, lt, tg, sc, cam, { nenek: { expr: lt > ts ? 'smug' : 'smile', say: lt > ts ? 'SMONG' : null, sayLeft: 'top', talk: lt < ts + 0.4 }, kids: { expr: 'shock' } });
      W.cam(cam, [k(0, [0.0, 1.5, 2.6], [-2.7, 1.55, 0.55], 40), k(sc.dur, [-0.4, 1.48, 2.2], [-2.7, 1.58, 0.55], 38)], lt);
    },
  });
  // ====================================================================== 11 2004: quake, sea recedes
  scene3d({
    id: 'gempa', text: 'Hampir seratus tahun kemudian, bumi berguncang *lagi*. Laut *surut*.',
    world(W, lt, tg, sc, cam) {
      const tg2 = sc.wt('lagi') - 0.25, tsr = sc.wt('surut') - 0.35;
      W.time('day'); W.quake(lt < tg2 ? 0 : lt < tsr ? 1 : 0.35); W.preset('lari', lt, tg, { run: 99 });
      W.sea({ recede: ease.inOut(seg(lt, tsr, sc.dur)) });
      W.cam(cam, [k(0, [0.5, 1.5, 9], [0, 1.25, -8], 42), k(tsr - 0.01, [0.3, 1.45, 7], [0, 1.25, -8], 42), k(tsr, [2, 3.2, -16], [0, 0, -46], 44), k(sc.dur, [1.5, 3.0, -18], [0, -0.2, -48], 44)], lt);
    },
  });
  // ====================================================================== 12 run to the hill
  scene3d({
    id: 'lari', text: 'Kali ini tak ada yang turun ke pantai. Semua berteriak *smong*, dan lari ke *bukit*!',
    world(W, lt, tg, sc, cam) {
      W.time('day'); W.sea({ recede: 1 }); W.quake(lt < 0.6 ? 0.3 : 0); W.preset('lari', lt, tg, { run: 0.25 });
      W.cam(cam, [k(0, [0.4, 1.7, 12], [0, 1.2, -10], 44), k(sc.dur, [0.2, 3.6, 21], [0, 1.6, 0], 46)], lt);
    },
  });
  // ====================================================================== 13 safe
  scene3d({
    id: 'selamat', text: 'Mereka selamat, karena *dongeng nenek*.',
    world(W, lt, tg, sc, cam) {
      const { NENEK, groundY } = W3(); W.time('day'); W.sea({ recede: 1 - 0.6 * ease.inOut(clamp(lt / sc.dur)), wave: 0.6 + 0.4 * ease.inOut(clamp(lt / sc.dur)) }); W.preset('bukit', lt, tg);
      W.actor('nenek', NENEK, 0.4, 19.4, { expr: lt > sc.wt('nenek') ? 'smile' : 'calm' }, { h: 1.48, y: groundY(0.4, 19.4), dir: [0, -1] });
      W.cam(cam, [k(0, [-0.8, 4.6, 25.5], [0, 1.6, 15], 46), k(sc.dur, [-1.2, 7.2, 28], [0, -0.5, -30], 46)], lt);
    },
  });
  // ====================================================================== 14 still told
  scene3d({
    id: 'kini', text: 'Sampai sekarang, dongeng itu masih diceritakan *setiap malam*.',
    world(W, lt, tg, sc, cam) { porch(W, lt, tg, sc, cam); W.cam(cam, [k(0, [1.4, 1.3, 2.8], [-3.0, 1.05, 0.4], 36), k(sc.dur, [1.1, 2.6, 7.2], [-3.0, 1.1, 0.2], 40)], lt); },
  });

  // ---------------------------------------------------------------- map card (scene 3 overlay)
  function mapCard(ctx, lt, sc) {
    const a = ease.outBack(seg(lt, 0.05, 0.4)), x0 = 140, y0 = 330, w = 800, h = 760;
    ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(540, y0 + h / 2); ctx.scale(0.85 + 0.15 * a, 0.85 + 0.15 * a); ctx.translate(-540, -(y0 + h / 2));
    ctx.fillStyle = 'rgba(16,40,60,.82)'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#f4efe2'; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 36); ctx.clip();
    // sea grid
    ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 2; for (let gx = x0; gx < x0 + w; gx += 60) { ctx.beginPath(); ctx.moveTo(gx, y0); ctx.lineTo(gx, y0 + h); ctx.stroke(); } for (let gy = y0; gy < y0 + h; gy += 60) { ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(x0 + w, gy); ctx.stroke(); }
    // mainland Aceh / North Sumatra (stylised)
    const land = [[560, 330], [700, 360], [860, 420], [940, 520], [940, 1090], [800, 1090], [720, 980], [640, 860], [560, 760], [500, 640], [470, 520], [500, 420]];
    ctx.beginPath(); land.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fillStyle = '#7fae6a'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#2b2233'; ctx.stroke();
    // Simeulue island
    ctx.save(); ctx.translate(330, 790); ctx.rotate(-0.55); ctx.beginPath(); ctx.ellipse(0, 0, 70, 22, 0, 0, 7); ctx.fillStyle = '#9fc48a'; ctx.fill(); ctx.stroke(); ctx.restore();
    // epicentre: pulsing rings + star
    const ex = 270, ey = 600, pr = (lt * 0.8) % 1;
    for (const q of [pr, (pr + 0.5) % 1]) { ctx.beginPath(); ctx.arc(ex, ey, 30 + q * 170, 0, 7); ctx.lineWidth = 6; ctx.strokeStyle = `rgba(255,90,70,${0.7 * (1 - q)})`; ctx.stroke(); }
    ctx.fillStyle = '#ff5a46'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 12 : 28; ctx.lineTo(ex + Math.cos(an) * rr, ey + Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2b2233'; ctx.stroke();
    const lab = (t, x, y, c = '#fff', sz = 40) => { ctx.font = `800 ${sz}px Inter, sans-serif`; ctx.textAlign = 'center'; ctx.lineWidth = 9; ctx.strokeStyle = '#1a1420'; ctx.strokeText(t, x, y); ctx.fillStyle = c; ctx.fillText(t, x, y); };
    lab('SIMEULUE', 330, 880, '#ffffff', 40); lab('7 korban', 330, 930, '#9fe08a', 36);
    lab('ACEH', 740, 660, '#ffffff', 52); lab('>100.000 korban', 730, 720, '#ffb0a0', 36);
    lab('pusat gempa', ex, 540, '#ff8a76', 32);
    ctx.restore(); ctx.restore();
  }

  S.sfx = [
    { scene: 'hook', at: 0, type: 'waves', dur: 12, gain: 0.7 },
    { scene: 'num', word: 'tujuh', type: 'pop' },
    { scene: 'aceh', at: 0.05, type: 'whoosh', gain: 0.5 },
    { scene: 'aceh', word: 'seratus', type: 'thump', gain: 0.6 },
    { scene: 'secret', word: 'teknologi', type: 'boing', gain: 0.4 },
    { scene: 'dongeng', at: 0, type: 'cicada', dur: 3, gain: 0.5 },
    { scene: 'dongeng', word: 'dongeng', type: 'chime', gain: 0.5 },
    { scene: 'y1907', at: 0, type: 'waves', dur: 14, gain: 0.6 },
    { scene: 'surut', word: 'surut', type: 'slideDown', dur: 1.2, gain: 0.5 },
    { scene: 'datang', at: 0, type: 'rumble', dur: 2.2, gain: 0.8 },
    { scene: 'datang', at: 0.2, type: 'swell', dur: 2.2, gain: 0.9 },
    { scene: 'pesan', at: 0, type: 'cicada', dur: 4, gain: 0.4 },
    { scene: 'pesan', word: 'lari', type: 'pop' },
    { scene: 'kata', word: 'smong', type: 'gong', gain: 0.6 },
    { scene: 'gempa', word: 'lagi', type: 'rumble', dur: 2.6, gain: 1.1 },
    { scene: 'gempa', word: 'surut', type: 'slideDown', dur: 1.2, gain: 0.5 },
    { scene: 'lari', at: 0.2, type: 'steps', dur: 4, gain: 0.8 },
    { scene: 'lari', word: 'smong', type: 'chatter', gain: 0.5 },
    { scene: 'selamat', at: 0.3, type: 'swell', dur: 3, gain: 0.6 },
    { scene: 'selamat', word: 'nenek', type: 'chime', gain: 0.5 },
    { scene: 'kini', at: 0, type: 'cicada', dur: 5, gain: 0.45 },
  ];
  S.music.mood = { hook: 'light', num: 'light', aceh: 'tense', secret: 'light', dongeng: 'calm', y1907: 'tense', surut: 'tense', datang: 'tense', pesan: 'calm', kata: 'calm', gempa: 'action', lari: 'action', selamat: 'calm', kini: 'calm' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
