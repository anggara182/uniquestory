/* =========================================================================
 * stories/penguin-id.js — "Penguin yang Jadi Jenderal" (character-driven)
 * Facts: in 1961 the Norwegian King's Guard performed at the Edinburgh Military
 * Tattoo; officer Nils Egelien visited Edinburgh Zoo and grew fond of its king
 * penguins. In 1972 the Guard adopted a king penguin there as its mascot, named
 * Nils Olav (after Egelien and King Olav V), rank visekorporal (lance corporal).
 * It was promoted on later visits; when a penguin died another took over the
 * name (the current one is Nils Olav III). 2008: knighted, inspecting the guard
 * in a ceremony; a statue stands at the zoo. 2016 brigadier, Aug 2023 major
 * general (generalmajor). Uniforms are generic; no exact insignia.
 * Music: STYLE.music.curious. Framing: ENG.focus / Z.focus + --guides.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const Z = () => root.D.zoo, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const peng = (ctx, o) => Z().penguin(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const PF = (o, part = 'body') => { const s = o.s || 1, j = o.jump || 0; return part === 'head' ? [o.x, o.y - j - 360 * s] : [o.x, o.y - j - 220 * s]; };
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const GUARD = (seed, o = {}) => ({ robe: '#1c2436', trim: '#e8e4d8', hat: 'guard_no', seed, ...o });
  const EGEL = GUARD(301, { mustache: true });
  const KEEPER = { robe: '#4f6b3a', trim: '#2f4a2a', hat: 'zookeeper', seed: 302 };
  const VIS = [{ robe: '#a65d6a', trim: '#f4f0e6', hat: 'bonnet', seed: 311 }, { robe: '#4a6a8a', trim: '#2a2a30', hat: 'bowler', mustache: true, seed: 312 }, { robe: '#d8a13a', trim: '#6e4a2a', seed: 313 }];

  const S = {
    ...root.STYLE.base(),
    id: 'penguin-id', lang: 'id', title: 'Penguin yang Jadi Jenderal',
    packs: ['light', 'toon', 'zoo'], voMode: 'continuous', vo: root.VO && root.VO['penguin-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.22,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '40,50,80', shade: '#d8dee8' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const pen = (ctx, lt, o = {}) => Z().enclosure(ctx, { t: lt, ground: GY, ...o });
  const gold = (ctx, lt, cy = 1150) => T().sunburst(ctx, 540, cy, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });

  // ====================================================================== 1
  const P1 = { x: 540, y: 1640, s: 1.3 };
  S.scenes.push({
    id: 'hook',
    text: 'Di sebuah kebun binatang di Skotlandia, ada penguin berpangkat *jenderal*.',
    shots: (sc) => [{ t: 0, ...at(PF(P1)), zoom: 1.0 }, { t: sc.wt('jenderal') - 0.12, ...at(PF(P1, 'head')), zoom: 1.45, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('jenderal');
      pen(ctx, lt, { rail: false });
      for (const [v, x, sd] of [[VIS[0], 150, 1], [VIS[1], 930, -1]]) char(ctx, { ...v, x, y: 1760, s: 0.75, t: lt, expr: lt > tj ? 'shock' : 'smile', eyeScale: lt > tj ? 1.5 : 1, look: sd, flip: sd < 0, jump: lt > tj ? 40 * Math.max(0, 1 - (lt - tj) * 3) : 0 });
      const m = act(lt, [[0, { expr: 'neutral', chest: 0, salute: 0, squash: 1 }], [tj - 0.1, { expr: 'proud', chest: 1, salute: 1, squash: 1.1, _d: 0.14 }], [tj + 0.3, { squash: 1 }]]);
      peng(ctx, { ...P1, t: lt, waddle: lt < tj - 0.3, ...m, hat: lt > tj - 0.1 ? 'guard_no' : null, sash: lt > tj - 0.1, medal: lt > tj - 0.1 });
      if (lt > tj) T().burst(ctx, 820, 900, 80, { scale: pop(lt, tj, 0.2), text: '!', size: 70, inner: false, color: '#ffffff' });
    },
  });

  // ====================================================================== 2
  const P2 = { x: 540, y: 1700, s: 1.25 };
  S.scenes.push({
    id: 'real', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Bukan julukan. Pangkat militer sungguhan.',
    shots: (sc) => [{ t: 0, ...at(PF(P2)), zoom: 1.0 }, { t: sc.wt('sungguhan') - 0.1, ...at(PF(P2)), zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('sungguhan');
      gold(ctx, lt, 1200);
      peng(ctx, { ...P2, t: lt, expr: lt > ts ? 'smug' : 'determined', chest: 1, salute: lt > ts - 0.1 ? 1 : 0, hat: 'guard_no', sash: true, medal: true });
      const q = pop(lt, sc.wt('pangkat') - 0.05);
      if (q > 0) Z().card(ctx, 540, 900, q, 'ASLI ✔', { bg: '#ffffff', color: '#2f8a3a' });
      if (lt < sc.wt('pangkat')) T().emanata(ctx, 820, 900, '?', { q: seg(lt, 0, 0.25), t: lt, s: 0.7 });
    },
  });

  // ====================================================================== 3
  const G3 = [GUARD(321), GUARD(322), EGEL, GUARD(323), GUARD(324)];
  S.scenes.push({
    id: 'tattoo', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1961, Garda Raja Norwegia tampil di Edinburgh.',
    say: 'Tahun 1961, Garda Raja Norwegia tampil di Edinbra.',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 0.95 }, { t: sc.wt('tampil') - 0.1, x: 540, y: 1330, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tampil');
      Z().tattoo(ctx, { t: lt, ground: 1300 });
      const q = ease.outCubic(seg(lt, 0, tt));
      G3.forEach((g, i) => {
        const x = 180 + i * 180, step = Math.sin(lt * 8 + i) > 0;
        char(ctx, { ...g, x: lerp(x - 700, x, q), y: 1640, s: 0.9, t: lt, walk: q < 1, expr: 'determined', armR: q < 1 ? (step ? 0.4 : -0.1) : 0.12, armL: q < 1 ? (step ? -0.1 : 0.4) : 0.12 });
      });
      const a = pop(lt, sc.wt('1961') - 0.05);
      if (a > 0) Z().card(ctx, 540, 700, a, '1961');
      const b = pop(lt, sc.wt('edinburgh') - 0.05);
      if (b > 0) root.D.label(ctx, 'EDINBURGH MILITARY TATTOO', 540, 840, { size: 50, color: '#ffffff', scale: b, alpha: clamp(b) });
    },
  });

  // ====================================================================== 4
  const E4 = { ...EGEL, x: 330, y: 1720, s: 1.05 }, P4 = { x: 760, y: 1700, s: 1.0, flip: true };
  S.scenes.push({
    id: 'visit', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Seorang perwiranya, Nils Egelien, mampir ke kebun binatang dan jatuh cinta pada penguin raja.',
    say: 'Seorang perwiranya, Nils Egelien, mampir ke kebun binatang, dan jatuh cinta pada penguin raja.',
    shots: (sc) => [{ t: 0, ...at(F(E4, 'bust')), zoom: 1.3 }, { t: sc.wt('jatuh') - 0.1, x: 545, y: F(E4, 'bust')[1] + 40, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('jatuh'), tn = sc.wt('nils');
      pen(ctx, lt);
      const m = act(lt, [[0, { expr: 'smile', headScale: 1, look: 0.6 }], [tj - 0.1, { expr: 'laugh', headScale: 1.15, blush: 1, _d: 0.14 }]]);
      char(ctx, { ...E4, t: lt, ...m, flush: lt > tj ? 0.4 : 0, armR: lt > tj ? 1.6 : 0.2, armL: lt > tj ? 1.6 : 0.2 });
      const q = ease.outBack(seg(lt, tn, tj));
      peng(ctx, { ...P4, x: lerp(1300, P4.x, q), t: lt, waddle: q < 1, expr: lt > tj ? 'happy' : 'neutral', look: -0.6, blush: lt > tj ? 1 : 0, flapR: lt > tj ? 0.9 + Math.sin(lt * 10) * 0.3 : 0.22 });
      if (lt > tj) for (let k = 0; k < 3; k++) { const qq = (lt * 0.8 + k / 3) % 1; root.D.label(ctx, '♥', 545 + Math.sin(k * 2 + lt) * 60, 1250 - qq * 300, { size: 70, color: '#e8435a', alpha: 1 - qq }); }
      const n = pop(lt, tn - 0.05);
      if (n > 0) root.D.label(ctx, 'NILS EGELIEN', E4.x, F(E4, 'face')[1] - 230, { size: 52, color: '#ffffff', scale: n, alpha: clamp(n) });
    },
  });

  // ====================================================================== 5
  const P5 = { x: 560, y: 1700, s: 1.2 };
  S.scenes.push({
    id: 'adopt', trans: { type: 'pull', dur: 0.3 },
    text: 'Tahun 1972, Garda itu mengadopsi seekor penguin sebagai maskot.',
    shots: (sc) => [{ t: 0, x: 540, y: 1200, zoom: 1.0 }, { t: sc.wt('maskot') - 0.1, ...at(PF(P5)), zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('maskot');
      Z().parade(ctx, { t: lt });
      for (const [g, x, sd] of [[GUARD(331), 200, 1], [GUARD(332), 900, -1]]) char(ctx, { ...g, x, y: 1780, s: 0.9, t: lt, expr: 'smile', look: sd, flip: sd < 0, armR: lt > tm ? 2.4 : 0.12, laugh: lt > tm });
      const m = act(lt, [[0, { expr: 'neutral', jump: 0 }], [tm - 0.1, { expr: 'happy', jump: 60, squash: 1.1, _d: 0.12 }], [tm + 0.3, { jump: 0, squash: 0.94 }], [tm + 0.5, { squash: 1 }]]);
      peng(ctx, { ...P5, t: lt, ...m, flapL: lt > tm ? 1.2 : 0.22, flapR: lt > tm ? 1.2 : 0.22 });
      const a = pop(lt, sc.wt('1972') - 0.05);
      if (a > 0) Z().card(ctx, 540, 600, a, '1972');
      const b = pop(lt, tm - 0.05);
      if (b > 0) root.D.label(ctx, 'MASKOT GARDA', 540, 740, { size: 60, color: '#ffffff', scale: b, alpha: clamp(b) });
    },
  });

  // ====================================================================== 6
  const P6 = { x: 540, y: 1720, s: 1.25 };
  S.scenes.push({
    id: 'rank', trans: { type: 'cut' },
    text: 'Namanya Nils Olav, pangkatnya kopral.',
    say: 'Namanya Nils Olaf, pangkatnya kopral.',
    shots: (sc) => [{ t: 0, ...at(PF(P6)), zoom: 1.0 }, { t: sc.wt('kopral') - 0.1, ...at(PF(P6)), zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kopral');
      Z().parade(ctx, { t: lt, flags: false });
      peng(ctx, { ...P6, t: lt, expr: lt > tk ? 'determined' : 'happy', chest: lt > tk ? 1 : 0, salute: lt > tk - 0.05 ? 1 : 0, hat: 'guard_no' });
      const n = pop(lt, sc.wt('nils') - 0.05);
      if (n > 0) root.D.label(ctx, 'NILS OLAV', 540, 860, { size: 72, color: '#ffffff', scale: n, alpha: clamp(n) });
      const r = pop(lt, tk - 0.05);
      if (r > 0) Z().rank(ctx, 540, 1010, r * 0.8, { text: 'VISEKORPORAL', level: 1 });
    },
  });

  // ====================================================================== 7
  const P7 = { x: 540, y: 1720, s: 1.2 };
  const RANKS = [['VISEKORPORAL', 1, false], ['KORPORAL', 2, false], ['SERSAN', 3, false], ['SERSAN MAYOR', 4, false]];
  S.scenes.push({
    id: 'promote', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Setiap kali Garda itu kembali, penguinnya naik pangkat.',
    shots: (sc) => [{ t: 0, ...at(PF(P7)), zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tn = sc.wt('naik');
      gold(ctx, lt, 1150);
      const k = Math.min(RANKS.length - 1, Math.floor(seg(lt, tn - 0.6, tn + 0.6) * RANKS.length));
      const pulse = lt > tn - 0.6 ? Math.abs(Math.sin((lt - tn) * 8)) : 0;
      peng(ctx, { ...P7, t: lt, expr: lt > tn ? 'proud' : 'happy', chest: 0.4 + k * 0.2, jump: pulse * 30, hat: 'guard_no', medal: k >= 2 });
      const [txt, lvl] = RANKS[k];
      Z().rank(ctx, 540, 920, 0.9 + pulse * 0.06, { text: txt, level: lvl });
      if (lt > tn) T().emanata(ctx, 800, 960, '↑', { q: seg(lt, tn, tn + 0.25), t: lt, s: 0.7, color: '#2f8a3a' });
    },
  });

  // ====================================================================== 8
  const G8 = { ...GUARD(341, { mustache: true, wide: true }), x: 330, y: 1740, s: 1.0 }, P8 = { x: 740, y: 1720, s: 1.05, flip: true };
  S.scenes.push({
    id: 'knight', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Tahun 2008, dia dianugerahi gelar kesatria.',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 1.05 }, { t: sc.wt('kesatria') - 0.1, ...at(PF(P8, 'head')), zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kesatria');
      Z().parade(ctx, { t: lt });
      const sw = act(lt, [[0, { a: -0.6 }], [tk - 0.3, { a: 1.2, _d: 0.3 }]]);
      char(ctx, { ...G8, t: lt, expr: 'smile', armR: 1.4 + sw.a * 0.6, look: 1 });
      Z().sword(ctx, G8.x + 130, G8.y - 290, 0.9, sw.a);
      const m = act(lt, [[0, { expr: 'neutral', squash: 1 }], [tk - 0.1, { expr: 'shock', squash: 0.9, _d: 0.1 }], [tk + 0.25, { expr: 'proud', squash: 1.08, chest: 1 }]]);
      peng(ctx, { ...P8, t: lt, ...m, hat: 'guard_no', medal: lt > tk });
      const a = pop(lt, sc.wt('2008') - 0.05);
      if (a > 0) Z().card(ctx, 540, 880, a, '2008');
      if (lt > tk) T().burst(ctx, 760, 1100, 70, { scale: pop(lt, tk, 0.2), text: '✦', size: 60, inner: false, color: '#fff6c8' });
    },
  });

  // ====================================================================== 9
  const LINE = [GUARD(351), GUARD(352), GUARD(353), GUARD(354), GUARD(355)];
  S.scenes.push({
    id: 'inspect', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Lalu dia memeriksa barisan pengawal sambil berjalan oleng.',
    say: 'Lalu dia memeriksa barisan pengawal, sambil berjalan oleng.',
    shots: (sc) => [{ t: 0, x: 520, y: 1380, zoom: 1.0 }, { t: sc.wt('oleng') - 0.1, x: 560, y: 1430, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const to = sc.wt('oleng');
      Z().parade(ctx, { t: lt, flags: false });
      LINE.forEach((g, i) => char(ctx, { ...g, x: 160 + i * 190, y: 1580, s: 0.78, t: lt + i, expr: 'determined', armR: 0.05, armL: 0.05 }));
      const q = seg(lt, 0, sc.end - sc.start), px = lerp(120, 860, q);
      const wob = lt > to - 0.2 ? 1 : 0.4;
      peng(ctx, { x: px, y: 1740, s: 0.85, t: lt * 1.3, waddle: true, expr: lt > to ? 'determined' : 'proud', chest: 1, lean: Math.sin(lt * 7) * 0.12 * wob, hat: 'guard_no', sash: true, medal: true });
      if (lt > to) T().motion(ctx, px - 60, 1550, { t: lt, len: 140, h: 200, dir: -1, n: 4, color: 'rgba(28,26,32,.4)' });
    },
  });

  // ====================================================================== 10
  S.scenes.push({
    id: 'statue', trans: { type: 'pull', dur: 0.3 },
    text: 'Patungnya pun berdiri di kebun binatang.',
    shots: (sc) => [{ t: 0, x: 540, y: 1200, zoom: 1.0 }, { t: sc.wt('berdiri') - 0.1, x: 500, y: 1180, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('berdiri');
      Z().parade(ctx, { t: lt, flags: false });
      const rise = ease.outBack(seg(lt, tb - 0.25, tb + 0.15));
      ctx.save(); ctx.translate(0, (1 - rise) * 500); Z().statue(ctx, 450, 1640, 0.95, { t: lt }); ctx.restore();
      peng(ctx, { x: 830, y: 1760, s: 0.8, t: lt, expr: lt > tb ? 'smug' : 'neutral', look: -0.8, flip: true, chest: lt > tb ? 1 : 0, flapR: lt > tb ? 1.4 : 0.22 });
      if (lt > tb) T().dust(ctx, 450, 1650, seg(lt, tb, tb + 0.6), { s: 1.2 });
    },
  });

  // ====================================================================== 11
  const P11a = { x: 330, y: 1700, s: 1.0 }, P11b = { x: 760, y: 1700, s: 1.0, flip: true };
  S.scenes.push({
    id: 'twist', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Ternyata, Nils Olav bukan cuma satu penguin.',
    say: 'Ternyata, Nils Olaf bukan cuma satu penguin.',
    shots: (sc) => [{ t: 0, x: 540, y: 1460, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('satu');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#9fc8ef', c2: '#86b6e6', spin: 0.12 });
      const q = ease.outBack(seg(lt, ts - 0.1, ts + 0.25));
      peng(ctx, { ...P11a, x: lerp(540, P11a.x, q), t: lt, expr: q > 0.5 ? 'shock' : 'proud', hat: 'guard_no', look: 0.8 });
      if (q > 0) peng(ctx, { ...P11b, x: lerp(540, P11b.x, q), t: lt + 1, expr: 'shock', hat: 'guard_no', look: -0.8, seed: 3 });
      if (q > 0.6) { T().emanata(ctx, 330, 980, '?!', { q: seg(lt, ts + 0.1, ts + 0.35), t: lt, s: 0.6 }); T().emanata(ctx, 760, 980, '?!', { q: seg(lt, ts + 0.15, ts + 0.4), t: lt, s: 0.6 }); }
    },
  });

  // ====================================================================== 12
  const OLD = { x: 340, y: 1720, s: 1.0 }, NEW = { x: 760, y: 1720, s: 0.95, flip: true };
  S.scenes.push({
    id: 'succeed', trans: { type: 'cut' },
    text: 'Saat seekor mati, penguin lain meneruskan nama dan pangkatnya.',
    shots: (sc) => [{ t: 0, x: 550, y: 1470, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('meneruskan');
      Z().parade(ctx, { t: lt, flags: false });
      ctx.fillStyle = 'rgba(255,170,90,.14)'; ctx.fillRect(-400, -400, 1880, 2700);
      // the old penguin gently passes its cap on (no death shown)
      const hand = ease.inOutCubic(seg(lt, tm - 0.6, tm + 0.3));
      peng(ctx, { ...OLD, t: lt, expr: 'sleepy', squash: 0.94, tilt: 0.1, flapR: lerp(0.22, 1.3, Math.min(1, hand * 2)), hat: hand < 0.5 ? 'guard_no' : null, sash: hand < 0.5 });
      const hx = lerp(OLD.x + 40, NEW.x, hand), hy = lerp(OLD.y - 420, NEW.y - 370 * NEW.s - 40, hand) - Math.sin(hand * Math.PI) * 120;
      if (hand > 0 && hand < 1) { ctx.save(); ctx.translate(hx, hy); ctx.scale(0.9, 0.9); root.D.hat(ctx, 'guard_no', lt); ctx.restore(); }
      peng(ctx, { ...NEW, t: lt + 2, seed: 5, expr: hand >= 1 ? 'proud' : 'happy', chest: hand >= 1 ? 1 : 0, hat: hand >= 1 ? 'guard_no' : null, sash: hand >= 1, look: -0.6, jump: hand >= 1 ? 40 * Math.max(0, 1 - (lt - tm - 0.3) * 3) : 0 });
    },
  });

  // ====================================================================== 13
  const P13 = { x: 540, y: 1720, s: 1.25 };
  S.scenes.push({
    id: 'third', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Yang sekarang adalah Nils Olav yang ketiga,',
    say: 'Yang sekarang adalah Nils Olaf yang ketiga,',
    shots: (sc) => [{ t: 0, ...at(PF(P13)), zoom: 1.0 }, { t: sc.wt('ketiga') - 0.1, ...at(PF(P13)), zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('ketiga');
      pen(ctx, lt, { rail: false });
      peng(ctx, { ...P13, t: lt, expr: lt > tk ? 'wink' : 'proud', chest: 1, hat: 'guard_no', sash: true, medal: true, flapR: lt > tk ? 1.0 : 0.22 });
      const a = pop(lt, tk - 0.05);
      if (a > 0) Z().card(ctx, 540, 880, a, 'NILS OLAV III');
    },
  });

  // ====================================================================== 14
  const P14 = { x: 540, y: 1720, s: 1.25 };
  S.scenes.push({
    id: 'general', trans: { type: 'cut' },
    text: 'dan tahun 2023 dia naik pangkat jadi mayor jenderal.',
    say: 'dan tahun 2023, dia naik pangkat jadi mayor jenderal.',
    shots: (sc) => [{ t: 0, ...at(PF(P14)), zoom: 1.0 }, { t: sc.wt('mayor') - 0.1, ...at(PF(P14)), zoom: 0.95, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mayor'), tb = sc.wt('2023');
      gold(ctx, lt, 1150);
      const m = act(lt, [[0, { expr: 'happy', chest: 0.5, jump: 0, salute: 0 }], [tm - 0.1, { expr: 'proud', chest: 1, jump: 70, salute: 1, squash: 1.12, _d: 0.12 }], [tm + 0.3, { jump: 0, squash: 0.94 }], [tm + 0.5, { squash: 1 }]]);
      peng(ctx, { ...P14, t: lt, ...m, hat: 'guard_no', sash: true, medal: true });
      const a = pop(lt, tb - 0.05);
      if (a > 0 && lt < tm - 0.1) Z().card(ctx, 540, 620, a, '2023');
      const r = pop(lt, tm - 0.1);
      if (r > 0) Z().rank(ctx, 540, 700, r, { text: 'GENERALMAJOR', level: 2, star: true });
      if (lt > tm) T().speedLines(ctx, 540, 1300, { t: lt, alpha: 0.18, rIn: 520, color: '#ffffff' });
    },
  });

  // ====================================================================== 15
  const P15 = { x: 540, y: 1690, s: 1.15 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Dia tidak pernah ikut perang, tidak bisa terbang, tapi pangkatnya lebih tinggi dari hampir semua *tentara*.',
    say: 'Dia tidak pernah ikut perang, tidak bisa terbang, tapi pangkatnya lebih tinggi dari hampir semua tentara.',
    shots: (sc) => [{ t: 0, x: 540, y: 1420, zoom: 1.0 }, { t: sc.wt('terbang') - 0.1, ...at(PF(P15)), zoom: 1.2 }, { t: sc.wt('tentara') - 0.12, x: 540, y: 1440, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const tf = sc.wt('terbang'), tt = sc.wt('tentara');
      Z().parade(ctx, { t: lt, flags: false });
      // flap attempt on "terbang": hops, flaps, fails
      const flapping = lt > tf - 0.1 && lt < tt - 0.3;
      const fl = flapping ? 1.4 + Math.sin(lt * 30) * 0.9 : (lt > tt - 0.1 ? 0.22 : 0.22);
      const hopY = flapping ? Math.abs(Math.sin(lt * 9)) * 40 : 0;
      // soldiers salute the penguin on "tentara"
      const sal = lt > tt - 0.1;
      for (const [g, x, sd] of [[GUARD(361), 170, 1], [GUARD(362), 910, -1]]) char(ctx, { ...g, x, y: 1800, s: 0.85, t: lt, expr: sal ? 'shock' : 'smile', eyeScale: sal ? 1.3 : 1, look: sd, flip: sd < 0, armR: sal ? 2.75 : 0.12 });
      peng(ctx, { ...P15, t: lt, expr: sal ? 'smug' : flapping ? 'determined' : 'neutral', chest: sal ? 1 : 0.4, jump: hopY, flapL: fl, flapR: sal ? 0.4 : fl, hat: 'guard_no', sash: true, medal: true, sweat: flapping ? 1 : 0 });
      if (lt > tt - 0.1) T().burst(ctx, 540, 820, 110, { scale: pop(lt, tt - 0.1, 0.2), text: '★★', size: 60, color: '#ffd23f' });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'jenderal', type: 'slideUp', gain: 0.7 },
    { scene: 'hook', word: 'jenderal', type: 'pop', offset: 0.2 },
    { scene: 'real', word: 'sungguhan', type: 'chime', gain: 0.5 },
    { scene: 'tattoo', at: 0.05, type: 'steps', dur: 1.4, gain: 0.6 },
    { scene: 'visit', word: 'jatuh', type: 'chime', gain: 0.5 },
    { scene: 'adopt', word: 'maskot', type: 'boing', gain: 0.5 },
    { scene: 'rank', word: 'kopral', type: 'pop' },
    { scene: 'promote', word: 'naik', type: 'pops', dur: 1.0, gain: 0.5 },
    { scene: 'knight', word: 'kesatria', type: 'clink', gain: 0.6 },
    { scene: 'inspect', at: 0.1, type: 'steps', sceneDur: true, gain: 0.5 },
    { scene: 'statue', word: 'berdiri', type: 'thump' },
    { scene: 'twist', word: 'satu', type: 'boing', gain: 0.5 },
    { scene: 'succeed', word: 'meneruskan', type: 'whoosh', gain: 0.4 },
    { scene: 'third', word: 'ketiga', type: 'pop' },
    { scene: 'general', word: 'mayor', type: 'gong', gain: 0.5 },
    { scene: 'punch', word: 'terbang', type: 'slideDown', gain: 0.5 },
    { scene: 'punch', word: 'tentara', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', real: 'light', tattoo: 'action', visit: 'calm', adopt: 'light', rank: 'light', promote: 'action', knight: 'light', inspect: 'light', statue: 'light', twist: 'tense', succeed: 'calm', third: 'light', general: 'action', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
