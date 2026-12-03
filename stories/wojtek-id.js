/* =========================================================================
 * stories/wojtek-id.js — "Beruang yang Jadi Tentara" (character-driven)
 * Facts (Wojtek, Polish II Corps): in 1942, in Iran, Polish soldiers of the
 * Anders Army bought an orphaned Syrian brown bear cub from a local boy and
 * named him Wojtek. Raised by the men, he drank condensed milk from a bottle
 * (later, konon, beer), wrestled with soldiers and loved showers. Animals were
 * not allowed on the ship to Italy (1944), so he was enlisted as a private in
 * the 22nd Artillery Supply Company with his own pay book, rank and number.
 * At Monte Cassino (1944), by the soldiers' accounts (hedged: "konon"), he
 * helped carry crates of artillery shells. The company adopted a bear-carrying-
 * a-shell emblem (drawn generic here). After the war he lived out his life at
 * Edinburgh Zoo, Scotland (d. 1963). War is backdrop only: distant puffs.
 * Music: house track (STYLE.music.curious). Framing: ENG.focus / D.bear.focus.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const BR = () => root.D.bear, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const bear = (ctx, o) => BR().bear(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const BF = (o, part) => root.D.bear.focus(o, part); // resolved at shot time (packs load before shots run in the browser)
  const BFs = (o, part = 'body') => { // pure copy of D.bear.focus so shots also work in the Node VO pipeline
    const s = (o.s || 1) * (o.cub ? 0.55 : 1), d = o.flip ? -1 : 1, y = o.y - (o.jump || 0);
    return part === 'head' ? [o.x + d * 22 * s, y - 380 * s] : [o.x, y - 250 * s];
  };
  void BF;
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const SOLD = (seed, o = {}) => ({ robe: '#8a8458', trim: '#5f5a3a', hat: 'beret_pl', seed, ...o });
  const OFFICER = { robe: '#7a7450', trim: '#4a4430', hat: 'beret_pl', mustache: true, wide: true, seed: 301 };
  const BOY = { robe: '#d8c09a', trim: '#8a6a3a', seed: 302 };
  const KEEPER = { robe: '#3f5a3a', trim: '#2a3a28', hat: 'zookeeper', seed: 303 };
  const VIS1 = { robe: '#5a6a8a', trim: '#2a2a30', hat: 'bowler', mustache: true, seed: 304 };
  const VIS2 = { robe: '#a65d6a', trim: '#f4f0e6', hat: 'bonnet', seed: 305 };

  const S = {
    ...root.STYLE.base(),
    id: 'wojtek-id', lang: 'id', title: 'Beruang yang Jadi Tentara',
    packs: ['light', 'toon', 'bear'], voMode: 'continuous', vo: root.VO && root.VO['wojtek-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.22,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '60,45,30', shade: '#e2d6c4' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const burst = (ctx, lt, c1 = '#ffd36a', c2 = '#ffbf3a', cy = 1100) => T().sunburst(ctx, 540, cy, { t: lt, c1, c2 });

  // ====================================================================== 1
  const B1 = { x: 540, y: 1740, s: 1.0 };
  S.scenes.push({
    id: 'hook',
    text: 'Dalam Perang Dunia Kedua, ada seekor beruang yang resmi jadi *tentara*.',
    shots: (sc) => [{ t: 0, ...at(BFs(B1)), zoom: 1.3 }, { t: sc.wt('tentara') - 0.12, ...at(BFs(B1, 'head')), zoom: 1.45, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tentara'), tb = sc.wt('beruang');
      BR().camp(ctx, { t: lt, ground: GY });
      const sideIn = ease.outBack(seg(lt, tb - 0.2, tb + 0.2));
      if (sideIn > 0) for (const [sd, seed] of [[-1, 311], [1, 312]]) {
        const take = lt > tt - 0.05;
        char(ctx, { ...SOLD(seed), x: 540 + sd * lerp(800, 360, sideIn), y: 1780, s: 0.85, t: lt, flip: sd > 0, expr: take ? 'shock' : 'smile', eyeScale: take ? 1.5 : 1, headScale: take ? 1.2 : 1, jump: take ? Math.max(0, Math.sin((lt - tt) * 9)) * 26 : 0, look: -sd });
      }
      const on = lt > tt - 0.12;
      const m = act(lt, [[0, { expr: 'neutral', squash: 1, jump: 0, look: 0.2 }], [tt - 0.12, { expr: 'smug', squash: 1.08, jump: 50, look: 0, _d: 0.14 }], [tt + 0.3, { jump: 0, squash: 0.96 }], [tt + 0.5, { squash: 1 }]]);
      bear(ctx, { ...B1, t: lt, ...m, salute: on, hat: on ? 'beret_pl' : undefined });
      if (on && lt - tt < 0.5) T().dust(ctx, BFs(B1, 'head')[0], BFs(B1, 'head')[1] - 80, (lt - tt + 0.12) / 0.62, { s: 0.9, color: '240,236,224' });
    },
  });

  // ====================================================================== 2
  const C2 = { x: 520, y: 1770, s: 0.95, cub: true };
  S.scenes.push({
    id: 'cub', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1942, tentara Polandia di Iran membeli anak beruang yatim.',
    shots: (sc) => [{ t: 0, x: 540, y: 1430, zoom: 1.05 }, { t: sc.wt('anak') - 0.1, ...at(BFs(C2, 'head')), zoom: 1.55 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('membeli'), ta = sc.wt('anak');
      BR().persia(ctx, { t: lt, ground: GY, trucks: true });
      char(ctx, { ...BOY, x: 270, y: 1780, s: 0.78, t: lt, expr: lt > tm ? 'smile' : 'neutral', armR: lt > tm ? 1.6 : 0.4, look: 1 });
      const walkIn = ease.outCubic(seg(lt, 0, 0.9));
      char(ctx, { ...SOLD(313), x: lerp(1300, 800, walkIn), y: 1780, s: 0.88, t: lt, walk: walkIn < 0.99, flip: true, expr: 'smile', armR: lt > tm - 0.1 ? 1.5 : 0.3, look: -1 });
      if (lt > tm) T().emanata(ctx, 640, 1260, '$', { q: seg(lt, tm, tm + 0.25), t: lt, s: 0.45, color: '#d8b13a' });
      const m = act(lt, [[0, { expr: 'sad', look: 0.6, squash: 1 }], [ta - 0.1, { expr: 'shock', eyeScale: 1.4, squash: 1.06, _d: 0.12 }], [ta + 0.5, { expr: 'happy', squash: 1 }]]);
      bear(ctx, { ...C2, t: lt, ...m });
      const q = pop(lt, sc.wt('iran') - 0.05);
      if (q > 0) root.D.label(ctx, 'IRAN · 1942', 540, 1000, { size: 64, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 3
  const C3 = { x: 540, y: 1720, s: 1.7, cub: true };
  S.scenes.push({
    id: 'name', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Mereka menamainya *Wojtek*.',
    say: 'Mereka menamainya Voytek.',
    shots: () => [{ t: 0, ...at(BFs(C3)), zoom: 1.05, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tw = sc.wt('wojtek');
      burst(ctx, lt, '#cfe6c4', '#b4d6a6');
      const m = act(lt, [[0, { expr: 'neutral', jump: 0, squash: 1 }], [tw - 0.08, { expr: 'happy', jump: 70, squash: 1.1, armL: 2.6, armR: 2.6, _d: 0.14 }], [tw + 0.35, { jump: 0, squash: 0.94 }], [tw + 0.55, { squash: 1 }]]);
      bear(ctx, { ...C3, t: lt, ...m, shadow: false });
      const q = pop(lt, tw - 0.05);
      if (q > 0) root.D.label(ctx, 'WOJTEK', 540, 720, { size: 130, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 4
  const C4 = { x: 600, y: 1760, s: 1.5, cub: true };
  S.scenes.push({
    id: 'milk', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Wojtek minum susu dari botol,',
    say: 'Voytek minum susu dari botol,',
    shots: (sc) => [{ t: 0, x: 520, y: 1420, zoom: 1.1 }, { t: sc.wt('susu') - 0.1, ...at(BFs(C4, 'head')), zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('susu');
      BR().camp(ctx, { t: lt, ground: GY });
      char(ctx, { ...SOLD(314), x: 300, y: 1780, s: 0.85, t: lt, expr: 'smile', armR: 1.3, look: 1 });
      bear(ctx, { ...C4, t: lt, expr: lt > ts ? 'love' : 'happy', bottle: 'milk', tilt: -0.08, squash: 1 + Math.sin(lt * 9) * 0.02 });
      if (lt > ts) T().emanata(ctx, BFs(C4, 'head')[0] + 40, BFs(C4, 'head')[1] - 200, '♥', { q: seg(lt, ts, ts + 0.25), t: lt, s: 0.6, color: '#e8344a' });
    },
  });

  // ====================================================================== 5
  const B5 = { x: 650, y: 1760, s: 0.95 };
  S.scenes.push({
    id: 'wrestle', trans: { type: 'cut' },
    text: 'suka gulat dengan para prajurit,',
    shots: (sc) => [{ t: 0, x: 520, y: 1520, zoom: 1.25, shake: 0.2 }, { t: sc.wt('gulat') - 0.1, x: 520, y: 1500, zoom: 1.4, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('gulat');
      BR().camp(ctx, { t: lt, ground: GY });
      const w = lt > tg - 0.1, b = Math.abs(Math.sin(lt * 8));
      char(ctx, { ...SOLD(315), x: 360, y: 1780, s: 0.9, t: lt, expr: w ? 'laugh' : 'determined', laugh: w, armL: 2.2, armR: 2.0, jump: w ? b * 90 : 0, tilt: w ? Math.sin(lt * 8) * 0.3 : 0, lean: w ? 0.25 : 0.1 });
      bear(ctx, { ...B5, t: lt, flip: true, expr: w ? 'laugh' : 'determined', armL: 2.0, armR: 1.8, lean: w ? -0.18 + Math.sin(lt * 8) * 0.05 : 0, squash: w ? 1 + (b - 0.5) * 0.08 : 1 });
      if (w) T().dust(ctx, 510, 1790, ((lt - tg) % 0.6) / 0.6, { s: 0.9 });
      if (w) T().burst(ctx, 500, 1250, 70, { scale: pop(lt, tg, 0.2), text: 'HAP!', size: 34, rot: -0.15 });
    },
  });

  // ====================================================================== 6
  const B6 = { x: 590, y: 1760, s: 0.9 };
  S.scenes.push({
    id: 'shower', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'dan paling senang mandi.',
    shots: (sc) => [{ t: 0, x: 560, y: 1330, zoom: 1.0 }, { t: sc.wt('mandi') - 0.1, ...at(BFs(B6, 'head')), zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mandi');
      BR().camp(ctx, { t: lt, ground: GY });
      BR().shower(ctx, 560, 1790, 0.95, { t: lt, on: 1 });
      bear(ctx, { ...B6, t: lt, wet: true, expr: lt > tm - 0.1 ? 'laugh' : 'happy', armL: 2.6 + Math.sin(lt * 7) * 0.2, armR: 2.6 - Math.sin(lt * 7) * 0.2, tilt: Math.sin(lt * 3) * 0.08, jump: lt > tm ? Math.abs(Math.sin(lt * 7)) * 20 : 0 });
      if (lt > tm) T().emanata(ctx, 820, 1050, '♪', { q: seg(lt, tm, tm + 0.25), t: lt, s: 0.6, color: '#3f7fc4' });
    },
  });

  // ====================================================================== 7
  const O7 = { ...OFFICER, x: 330, y: 1700, s: 0.95 }, B7 = { x: 790, y: 1700, s: 0.82 };
  S.scenes.push({
    id: 'problem', trans: { type: 'pull', dur: 0.3 },
    text: 'Masalahnya, saat pasukan mau berlayar ke Italia, kapal tidak boleh membawa *binatang*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1180, zoom: 0.95 }, { t: sc.wt('kapal') - 0.1, x: 560, y: 1150, zoom: 1.0 }, { t: sc.wt('binatang') - 0.1, x: 620, y: 1130, zoom: 1.0, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kapal'), tb = sc.wt('binatang');
      BR().dock(ctx, { t: lt });
      char(ctx, { ...O7, t: lt, expr: lt > tk ? 'determined' : 'neutral', armR: lt > tk - 0.1 ? 2.3 : 0.3, point: 1, look: 1 });
      const pq = ease.outBack(seg(lt, tk - 0.15, tk + 0.2));
      if (pq > 0) BR().papers(ctx, 560, 780, 0.68 * pq, { title: 'PERATURAN KAPAL', lines: ['TIDAK BOLEH', 'BAWA BINATANG'], stamp: seg(lt, tb - 0.1, tb + 0.1), rot: -0.03 });
      const m = act(lt, [[0, { expr: 'happy', squash: 1, headScale: 1, look: -0.4 }], [tb - 0.1, { expr: 'shock', squash: 1.1, headScale: 1.25, look: -0.8, _d: 0.12 }], [tb + 0.6, { expr: 'cry', squash: 0.9, headScale: 1.15 }]]);
      bear(ctx, { ...B7, t: lt, flip: true, ...m, hat: undefined });
      if (lt > tb) T().emanata(ctx, BFs(B7, 'head')[0], BFs(B7, 'head')[1] - 190, '!', { q: seg(lt, tb, tb + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 8
  const B8 = { x: 600, y: 1760, s: 1.0 };
  S.scenes.push({
    id: 'enlist', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Jadi mereka mendaftarkan Wojtek sebagai prajurit resmi,',
    say: 'Jadi mereka mendaftarkan Voytek sebagai prajurit resmi,',
    shots: (sc) => [{ t: 0, x: 520, y: 1450, zoom: 1.0 }, { t: sc.wt('prajurit') - 0.1, ...at(BFs(B8, 'head')), zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('prajurit');
      BR().camp(ctx, { t: lt, ground: GY });
      char(ctx, { ...OFFICER, x: 250, y: 1790, s: 0.88, t: lt, expr: lt > tp ? 'laugh' : 'smirk', laugh: lt > tp, armR: 2.0, look: 1 });
      const on = lt > tp - 0.12;
      const m = act(lt, [[0, { expr: 'neutral', squash: 1, jump: 0 }], [tp - 0.12, { expr: 'determined', squash: 1.08, jump: 40, _d: 0.14 }], [tp + 0.3, { jump: 0, squash: 0.97 }], [tp + 0.5, { squash: 1, expr: 'smug' }]]);
      bear(ctx, { ...B8, t: lt, ...m, salute: on, hat: on ? 'beret_pl' : undefined, patch: on });
      if (on && lt - tp < 0.5) T().dust(ctx, BFs(B8, 'head')[0], BFs(B8, 'head')[1] - 80, (lt - tp + 0.12) / 0.62, { s: 0.9, color: '240,236,224' });
      const q = pop(lt, tp + 0.05);
      if (q > 0) root.D.label(ctx, 'PRAJURIT RESMI', 600, 960, { size: 72, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 9
  S.scenes.push({
    id: 'paybook', trans: { type: 'cut' },
    text: 'lengkap dengan buku gaji, pangkat, dan nomor.',
    shots: () => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pangkat'), tn = sc.wt('nomor');
      ctx.fillStyle = '#4a3f2e'; ctx.fillRect(-400, -400, 1880, 2700);
      const q = ease.outBack(seg(lt, 0, 0.45));
      const rows = [['NAMA', 'WOJTEK'], ['PANGKAT', lt > tp - 0.05 ? 'PRAJURIT' : ''], ['NOMOR', lt > tn - 0.05 ? '— — —' : '']];
      BR().paybook(ctx, 540, 900, 1.15 * q, { rows, stamp: seg(lt, tn + 0.05, tn + 0.25), rot: (1 - q) * 0.4 - 0.03 });
      // the bear's own paw comes down to sign it
      const k = Math.sin(Math.PI * seg(lt, tn - 0.15, tn + 0.55));
      if (k > 0) {
        const px = 680, py = lerp(-200, 1060, k);
        root.D.line(ctx, px + 220, py - 600, px, py, root.D.INK, 120); root.D.line(ctx, px + 220, py - 600, px, py, BR().C.fur, 100);
        root.D.ell(ctx, px, py, 90, 80); root.D.fs(ctx, BR().C.fur, root.D.INK, 6);
        root.D.ell(ctx, px, py + 14, 38, 30); root.D.fs(ctx, BR().C.pad, null);
      }
    },
  });

  // ====================================================================== 10
  S.scenes.push({
    id: 'cassino', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Di pertempuran Monte Cassino, konon, menurut para tentara,',
    say: 'Di pertempuran Monte Kasino, konon, menurut para tentara,',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 0.85 }, { t: sc.wt('konon') - 0.1, x: 540, y: 1440, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('konon');
      BR().cassino(ctx, { t: lt, ground: 1300, trucks: true });
      const q = pop(lt, sc.wt('monte') - 0.05);
      if (q > 0) root.D.label(ctx, 'MONTE CASSINO · 1944', 540, 380, { size: 58, color: '#ffffff', scale: q, alpha: clamp(q) });
      for (const [x, seed, f] of [[350, 316, false], [730, 317, true]]) char(ctx, { ...SOLD(seed, { hat: 'helmet_brodie' }), x, y: 1700, s: 0.9, t: lt, flip: f, expr: lt > tk ? 'worried' : 'determined', look: f ? -0.6 : 0.6, sweat: 1, armR: lt > tk && !f ? 2.4 : 0.3, point: lt > tk && !f ? 1 : 0 });
      if (lt > tk) T().emanata(ctx, 540, 1160, '?', { q: seg(lt, tk, tk + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 11
  S.scenes.push({
    id: 'carry', trans: { type: 'cut' },
    text: 'Wojtek ikut mengangkut peti-peti peluru artileri, tanpa menjatuhkan satu pun.',
    say: 'Voytek ikut mengangkut peti-peti peluru artileri, tanpa menjatuhkan satu pun.',
    shots: (sc) => [{ t: 0, x: 500, y: 1340, zoom: 1.0 }, { t: sc.wt('satu') - 0.12, x: 560, y: 1300, zoom: 1.1, shake: 0.2 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('satu'), tm = sc.wt('mengangkut');
      BR().cassino(ctx, { t: lt, ground: 1300, puffs: true });
      for (let k = 0; k < 3; k++) BR().crate(ctx, 140 + k * 40, 1760 - k * 110, 0.55); // supply stack
      const walkIn = ease.outCubic(seg(lt, 0, ts - 0.2));
      const bx = lerp(-150, 560, walkIn), walking = walkIn < 0.99;
      bear(ctx, { x: bx, y: 1780, s: 0.95, t: lt, walk: walking, crate: true, expr: lt > ts ? 'smug' : 'determined', hat: 'beret_pl', squash: walking ? 1 : 1.02 });
      const take = lt > tm;
      char(ctx, { ...SOLD(318, { hat: 'helmet_brodie' }), x: 900, y: 1790, s: 0.88, t: lt, flip: true, expr: take ? 'shock' : 'neutral', eyeScale: take ? 1.6 : 1, headScale: take ? 1.25 : 1, jaw: 1.6, look: -1 });
      const q = pop(lt, ts + 0.05);
      if (q > 0) root.D.label(ctx, '0 JATUH ✔', 560, 760, { size: 84, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 12
  const B12 = { x: 540, y: 1640, s: 1.0 };
  S.scenes.push({
    id: 'emblem', trans: { type: 'push', dur: 0.3, focus: [540, 1000] },
    text: 'Ternyata, kompinya sampai memakai lambang beruang yang memanggul peluru.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 0.9 }, { t: sc.wt('memanggul') - 0.1, x: 540, y: 1080, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('lambang'), tg = sc.wt('memanggul');
      burst(ctx, lt, '#a8c8e8', '#8ab4dc', 900);
      const q = ease.outBack(seg(lt, tl - 0.2, tl + 0.3));
      if (q > 0) BR().emblem(ctx, 540, 690, 190 * q, { t: lt, rot: (1 - q) * 3 });
      const up = lt > tg - 0.1;
      bear(ctx, { ...B12, t: lt, crate: up, expr: up ? 'smug' : 'happy', hat: 'beret_pl', jump: up ? Math.max(0, Math.sin((lt - tg) * 6)) * 24 : 0, shadow: false });
    },
  });

  // ====================================================================== 13
  const B13 = { x: 560, y: 1640, s: 0.85 };
  S.scenes.push({
    id: 'zoo', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Setelah perang, Wojtek menghabiskan sisa hidupnya di kebun binatang Skotlandia.',
    say: 'Setelah perang, Voytek menghabiskan sisa hidupnya di kebun binatang Skotlandia.',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 1.0 }, { t: sc.wt('skotlandia') - 0.12, ...at(BFs(B13, 'head')), zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const tsk = sc.wt('skotlandia');
      BR().zoo(ctx, { t: lt, ground: GY, rails: false, wallY: 1840, signText: 'KEBUN BINATANG' });
      bear(ctx, { ...B13, t: lt, expr: 'happy', armR: 2.6 + Math.sin(lt * 6) * 0.25, tilt: 0.06 });
      const I = root.D;
      for (let k = 0; k < 24; k++) I.line(ctx, -480 + k * 90, 1840, -480 + k * 90, 1700, '#2a2a2e', 7);
      I.line(ctx, -500, 1700, 1580, 1700, '#2a2a2e', 9);
      char(ctx, { ...VIS1, x: 220, y: 1960, s: 0.8, t: lt, expr: 'smile', armR: 2.2, point: 1, look: 1 });
      char(ctx, { ...VIS2, x: 880, y: 1960, s: 0.8, t: lt, flip: true, expr: 'smile', look: -1, armL: 0.3 });
      const q = pop(lt, tsk - 0.05);
      if (q > 0) I.label(ctx, 'SKOTLANDIA', 560, 960, { size: 70, color: '#ffffff', scale: q, alpha: clamp(q) });
      void KEEPER;
    },
  });

  // ====================================================================== 14
  const B14 = { x: 540, y: 1720, s: 1.0 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Dia mungkin satu-satunya tentara yang gajinya dibayar pakai susu dan *bir*.',
    shots: (sc) => [{ t: 0, ...at(BFs(B14)), zoom: 1.3 }, { t: sc.wt('bir') - 0.12, ...at(BFs(B14, 'head')), zoom: 1.4, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('susu'), tb = sc.wt('bir');
      burst(ctx, lt, '#ffd36a', '#ffbf3a', 1000);
      const kind = lt > tb - 0.1 ? 'beer' : lt > ts - 0.1 ? 'milk' : null;
      const m = act(lt, [[0, { expr: 'smug', jump: 0, squash: 1 }], [ts - 0.1, { expr: 'happy' }], [tb - 0.1, { expr: 'laugh', jump: 50, squash: 1.1, _d: 0.12 }], [tb + 0.3, { jump: 0, squash: 0.96 }]]);
      bear(ctx, { ...B14, t: lt, ...m, hat: 'beret_pl', patch: true, bottle: kind || undefined, shadow: false });
      if (lt > tb) T().burst(ctx, 820, 1040, 80, { scale: pop(lt, tb, 0.2), text: 'BIR!', size: 38, rot: 0.15 });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'tentara', type: 'pop' },
    { scene: 'hook', word: 'tentara', type: 'boing', offset: 0.25, gain: 0.5 },
    { scene: 'cub', word: 'membeli', type: 'clink', gain: 0.5 },
    { scene: 'name', word: 'wojtek', type: 'chime', gain: 0.5 },
    { scene: 'milk', word: 'susu', type: 'pops', dur: 0.6, gain: 0.4 },
    { scene: 'wrestle', word: 'gulat', type: 'thump' },
    { scene: 'wrestle', word: 'gulat', type: 'boing', offset: 0.3, gain: 0.45 },
    { scene: 'shower', at: 0, type: 'pour', dur: 1.4, gain: 0.45 },
    { scene: 'problem', word: 'binatang', type: 'thump' },
    { scene: 'enlist', word: 'prajurit', type: 'pop' },
    { scene: 'paybook', word: 'nomor', type: 'thump', offset: 0.05 },
    { scene: 'cassino', at: 0, type: 'rumble', sceneDur: true, gain: 0.35 },
    { scene: 'carry', at: 0.1, type: 'steps', sceneDur: true, gain: 0.45 },
    { scene: 'carry', word: 'satu', type: 'chime', gain: 0.5 },
    { scene: 'emblem', word: 'lambang', type: 'pop' },
    { scene: 'zoo', word: 'skotlandia', type: 'chime', gain: 0.4 },
    { scene: 'punch', word: 'bir', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', cub: 'light', name: 'light', milk: 'calm', wrestle: 'action', shower: 'light', problem: 'tense', enlist: 'action', paybook: 'light', cassino: 'tense', carry: 'action', emblem: 'light', zoo: 'calm', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
