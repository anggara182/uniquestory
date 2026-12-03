/* =========================================================================
 * stories/lincoln-id.js — "Presiden yang Jago Gulat" (character-driven)
 * Facts (much is anecdotal, hedged): young Abraham Lincoln (~22, 1831) clerked
 * at a store in New Salem, Illinois; very tall (~1.93 m) and strong from
 * splitting rails. His boss bragged about him, which led to a match with Jack
 * Armstrong of the Clary's Grove Boys; accounts of the result differ, but
 * Lincoln won their respect and they became his friends and supporters. Konon
 * he wrestled ~300 matches and lost only once (Hank Thompson, 1832). He became
 * the 16th president (1861). In 1992 the National Wrestling Hall of Fame gave
 * him its "Outstanding American" honour. The punch is a joke about the
 * Lincoln–Douglas debates, not a factual claim.
 * Music: house track (STYLE.music.curious). Framing: ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const FR = () => root.D.frontier, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  // focus that respects squash (the rig scales heights about the feet)
  const F = (o, part) => { const [x, y] = root.ENG.focus(o, part); return [x, o.y - (o.y - y) * (o.squash || 1)]; };
  const at = (p) => ({ x: p[0], y: p[1] });

  const YOUNG = { robe: '#b89a68', trim: '#5a3d22', hat: 'frontier', seed: 201 };
  const PRES = { robe: '#1f1f26', trim: '#1c1a20', hat: 'stovepipe_lincoln', tie: '#1c1a20', seed: 202 };
  const ARM = { robe: '#7a4a2a', trim: '#3a2a1a', hat: 'coonskin', mustache: true, wide: true, seed: 203 };
  const GANG1 = { robe: '#5a6a4a', trim: '#2a2a1a', hat: 'coonskin', beard: true, seed: 204 };
  const GANG2 = { robe: '#6a4a5a', trim: '#2a1a20', hat: 'frontier', mustache: true, seed: 205 };
  const BOSS = { robe: '#4a5a6a', trim: '#2a2a30', hat: 'bowler', mustache: true, wide: true, seed: 206 };
  const RIVAL = { robe: '#3a2f40', trim: '#1c1a20', hat: 'tophat', wide: true, tie: '#a8323e', seed: 207 };
  const FOLK = [
    { robe: '#8a6a3a', trim: '#3a2a1a', hat: 'frontier' }, { robe: '#a65d6a', trim: '#f4f0e6', hat: 'bonnet' }, { robe: '#5d7fa6', trim: '#3a2a1a', hat: 'worker' },
    { robe: '#6a7a4a', trim: '#3a2a1a', hat: 'coonskin' }, { robe: '#a6835d', trim: '#f4f0e6', hat: 'bonnet' },
  ];
  const TALL = 1.1; // young Lincoln: lanky
  const pres = (ctx, o) => { char(ctx, o); FR().chinBeard(ctx, o); };

  const S = {
    ...root.STYLE.base(),
    id: 'lincoln-id', lang: 'id', title: 'Presiden yang Jago Gulat',
    packs: ['light', 'toon', 'frontier'], voMode: 'continuous', vo: root.VO && root.VO['lincoln-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '60,40,30', shade: '#e4d4c0' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const village = (ctx, lt, o = {}) => FR().village(ctx, { t: lt, ground: GY, ...o });

  // ====================================================================== 1
  const P1 = { ...PRES, x: 540, y: 1760, s: 1.1, squash: 1.06 };
  S.scenes.push({
    id: 'hook',
    text: 'Abraham Lincoln, presiden Amerika paling terkenal, dulunya *jago gulat*.',
    say: 'Ebraham Linkoln, presiden Amerika paling terkenal, dulunya jago gulat.',
    shots: (sc) => [{ t: 0, ...at(F(P1, 'bust')), zoom: 1.35 }, { t: sc.wt('jago') - 0.1, ...at(F(P1, 'body')), zoom: 1.1, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('jago');
      if (lt < tj - 0.1) FR().whitehouse(ctx, { t: lt, ground: GY });
      else { T().sunburst(ctx, 540, 1100, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' }); T().speedLines(ctx, 540, 1250, { t: lt, alpha: 0.18, rIn: 480 }); }
      const m = act(lt, [
        [0, { expr: 'calm', armL: 0.15, armR: 0.15, squash: 1.06, lean: 0, headScale: 1, eyeScale: 1 }],
        [tj - 0.1, { expr: 'determined', armL: 1.75, armR: 1.75, squash: 0.86, lean: 0.06, headScale: 1.15, eyeScale: 1.2, _d: 0.14 }],
      ]);
      pres(ctx, { ...P1, t: lt, ...m, shadow: lt < tj - 0.1 });
      if (lt > tj) T().emanata(ctx, 800, F(P1, 'face')[1] - 120, '!', { q: seg(lt, tj, tj + 0.25), t: lt, s: 0.7 });
    },
  });

  // ====================================================================== 2
  const Y2 = { ...YOUNG, x: 540, y: 1720, s: 1.0, squash: TALL };
  S.scenes.push({
    id: 'young', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1831, dia penjaga toko berusia 22 di New Salem.',
    say: 'Tahun 1831, dia penjaga toko berusia 22 di Nyu Selem.',
    shots: (sc) => [{ t: 0, x: 540, y: 1180, zoom: 0.95 }, { t: sc.wt('toko') - 0.1, ...at(F(Y2, 'bust')), zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      village(ctx, lt, { store: true, storeX: 540, storeS: 0.9, fenceDy: 520 });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.2, armL: 0.2 }], [sc.wt('toko') - 0.1, { expr: 'laugh', armR: 2.6, _d: 0.14 }]]);
      char(ctx, { ...Y2, t: lt, ...m });
      const q = pop(lt, 0.1);
      if (q > 0) root.D.label(ctx, 'NEW SALEM · 1831', 540, 640, { size: 64, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 3
  const Y3 = { ...YOUNG, x: 400, y: 1740, s: 1.0 };
  S.scenes.push({
    id: 'tall', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Tingginya hampir dua meter, ototnya kuat karena tiap hari membelah kayu.',
    shots: (sc) => [{ t: 0, x: 470, y: 1290, zoom: 1.1 }, { t: sc.wt('membelah') - 0.1, x: 560, y: 1380, zoom: 1.15, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('tingginya'), tm = sc.wt('meter'), to = sc.wt('ototnya'), tb = sc.wt('membelah');
      village(ctx, lt);
      const grow = 1 + 0.16 * ease.outBack(seg(lt, th, tm + 0.2));
      const m = act(lt, [
        [0, { expr: 'smile', armL: 0.2, armR: 0.2, headScale: 1 }],
        [to - 0.1, { expr: 'smirk', armL: 2.4, armR: 2.4, _d: 0.14 }], // flex
        [tb - 0.35, { expr: 'determined', armL: 2.9, armR: 2.9 }], // wind-up
        [tb - 0.05, { armL: 1.1, armR: 1.1, _d: 0.08 }], // chop
        [tb + 0.4, { expr: 'laugh', armL: 0.3, armR: 0.3 }],
      ]);
      const o = { ...Y3, t: lt, ...m, squash: grow * (lt > tb - 0.05 && lt < tb + 0.2 ? 0.92 : 1) };
      char(ctx, o);
      // height arrow
      const top = F({ ...Y3, squash: grow }, 'face')[1] - 120;
      const ha = seg(lt, th, th + 0.3);
      if (ha > 0 && lt < to) {
        ctx.globalAlpha = ha; root.D.line(ctx, 210, Y3.y, 210, top, '#ffffff', 8); root.D.line(ctx, 190, top, 230, top, '#ffffff', 8); root.D.line(ctx, 190, Y3.y, 230, Y3.y, '#ffffff', 8);
        root.D.label(ctx, '± 1,9 M', 210, top - 60, { size: 56, color: '#ffd23f' }); ctx.globalAlpha = 1;
      }
      FR().chop(ctx, 700, 1760, 0.9, { split: seg(lt, tb - 0.05, tb + 0.5), axe: false, t: lt });
      if (lt > tb - 0.05) T().burst(ctx, 700, 1500, 80, { text: 'TOK!', size: 40, scale: pop(lt, tb - 0.05, 0.2), alpha: 1 - seg(lt, tb + 0.6, tb + 0.9) });
    },
  });

  // ====================================================================== 4
  const B4 = { ...BOSS, x: 340, y: 1760, s: 1.05 }, Y4 = { ...YOUNG, x: 770, y: 1760, s: 1.0, squash: TALL, flip: true };
  S.scenes.push({
    id: 'brag', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Bosnya suka pamer: “Pegawaiku bisa mengalahkan siapa pun!”',
    shots: (sc) => [{ t: 0, x: 560, y: F(B4, 'bust')[1] - 20, zoom: 1.15 }, { t: sc.wt('pegawaiku') - 0.1, x: 540, y: F(B4, 'bust')[1] - 40, zoom: 1.05 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pegawaiku');
      village(ctx, lt, { store: true, storeX: 540, storeS: 0.9, fenceDy: 520 });
      const b = act(lt, [[0, { expr: 'smug', armR: 0.4, armL: 0.3, lean: 0 }], [tp - 0.1, { expr: 'laugh', armR: 2.3, point: 1, lean: -0.08, headScale: 1.12, _d: 0.14 }]]);
      char(ctx, { ...B4, t: lt, ...b, look: 1 });
      const y = act(lt, [[0, { expr: 'smile', flush: 0 }], [tp + 0.2, { expr: 'worried', flush: 0.7, _d: 0.25 }]]);
      char(ctx, { ...Y4, t: lt, ...y, sweat: lt > tp + 0.2 ? 1 : 0, look: -1 });
      const q = pop(lt, tp - 0.05);
      if (q > 0) { // speech pill
        ctx.save(); ctx.translate(430, 820); ctx.scale(q, q);
        ctx.beginPath(); ctx.roundRect(-300, -70, 600, 140, 40); root.D.fs(ctx, '#ffffff', root.D.INK, 7);
        root.D.label(ctx, 'PEGAWAIKU JUARA!', 0, 4, { size: 54, color: '#c8343a', stroke: false }); ctx.restore();
      }
    },
  });

  // ====================================================================== 5
  const A5 = { ...ARM, x: 560, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'gang', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Tantangan itu didengar geng paling sangar di kota, dipimpin Jack Armstrong.',
    say: 'Tantangan itu didengar geng paling sangar di kota, dipimpin Jek Armstrong.',
    shots: (sc) => [{ t: 0, x: 560, y: 1330, zoom: 1.0 }, { t: sc.wt('jack') - 0.1, ...at(F(A5, 'bust')), zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('geng'), tj = sc.wt('jack');
      village(ctx, lt, { fenceDy: 520 });
      const q = ease.outBack(seg(lt, tg - 0.2, tg + 0.3));
      for (const [o, dx] of [[{ ...GANG1, x: 250, y: 1700, s: 0.95 }, 700], [{ ...GANG2, x: 870, y: 1700, s: 0.95, flip: true }, 700]]) {
        if (q <= 0) continue;
        char(ctx, { ...o, x: o.x + (o.flip ? 1 : -1) * (1 - q) * dx, t: lt, walk: q < 1, expr: 'sneer', armL: 1.2, armR: 1.2, shake: 0 });
      }
      const m = act(lt, [[0, { expr: 'smirk', armL: 0.3, armR: 0.3, headScale: 1 }], [tg - 0.1, { expr: 'sneer', armL: 1.5, armR: 1.5, _d: 0.14 }], [tj - 0.1, { expr: 'angry', headScale: 1.15, squash: 1.06 }]]);
      const ax = lerp(1300, A5.x, ease.outBack(seg(lt, 0, 0.5)));
      char(ctx, { ...A5, x: ax, t: lt, ...m, shake: lt > tg ? 0.25 : 0, walk: lt < 0.5 });
      if (lt > tj) {
        T().vein(ctx, ax + 70, F(A5, 'face')[1] - 70, { t: lt, s: 1.2 });
        const qq = pop(lt, tj - 0.05); root.D.label(ctx, 'JACK ARMSTRONG', 540, F(A5, 'face')[1] - 260, { size: 62, color: '#ffffff', scale: qq, alpha: clamp(qq) });
      }
    },
  });

  // ====================================================================== 6
  const crowd = (ctx, lt, hot) => FOLK.forEach((f, i) => {
    const x = 150 + i * 195, y = 1480 + (i % 2) * 30, b = hot ? Math.abs(Math.sin(lt * 7 + i)) : 0;
    char(ctx, { ...f, seed: 230 + i, x, y, s: 0.66, t: lt + i, expr: hot ? 'laugh' : 'smile', armL: hot ? 2.5 : 0.3, armR: hot ? 2.5 : 0.3, jump: b * 30, shadow: false });
  });
  S.scenes.push({
    id: 'match', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Mereka pun bergulat, disaksikan seluruh warga.',
    shots: (sc) => [{ t: 0, x: 540, y: 1340, zoom: 1.0 }, { t: sc.wt('bergulat') - 0.1, x: 540, y: 1390, zoom: 1.25, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bergulat'), tw = sc.wt('disaksikan');
      village(ctx, lt, { ground: 1150, fence: false });
      crowd(ctx, lt, lt > tw - 0.1);
      FR().ring(ctx, 540, 1720, 470, 150, { dust: lt > tb ? 1 : 0, t: lt });
      const grab = ease.outBack(seg(lt, tb - 0.1, tb + 0.15));
      const circle = lt < tb - 0.1 ? Math.sin(lt * 3) * 40 : 0;
      const L = { ...YOUNG, x: 360 + circle + grab * 80, y: 1760, s: 0.95, squash: TALL };
      const A = { ...ARM, x: 720 - circle - grab * 80, y: 1760, s: 1.05, flip: true };
      const st = grab > 0 ? { armL: 1.9, armR: 1.9, lean: 0.25, squash: 0.92 } : { armL: 1.5, armR: 1.5, lean: 0.08, squash: 0.95 };
      char(ctx, { ...L, t: lt, expr: 'determined', ...st, squash: (st.squash) * TALL, shake: grab > 0 ? 0.4 : 0 });
      char(ctx, { ...A, t: lt, expr: 'angry', ...st, lean: -st.lean, shake: grab > 0 ? 0.4 : 0 });
    },
  });

  // ====================================================================== 7
  S.scenes.push({
    id: 'result', trans: { type: 'cut' },
    text: 'Hasilnya diceritakan berbeda-beda, tapi Lincoln mendapat rasa hormat mereka.',
    say: 'Hasilnya diceritakan berbeda-beda, tapi Linkoln mendapat rasa hormat mereka.',
    shots: (sc) => [{ t: 0, x: 540, y: 1360, zoom: 1.15, shake: 0.5 }, { t: sc.wt('hormat') - 0.15, x: 540, y: 1300, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('berbedabeda'), th = sc.wt('hormat');
      village(ctx, lt, { ground: 1150, fence: false });
      crowd(ctx, lt, true);
      FR().ring(ctx, 540, 1720, 470, 150, { t: lt });
      if (lt < th - 0.15) { // cartoon fight cloud, nobody visible
        const f = Math.floor(lt * 10);
        for (let k = 0; k < 9; k++) { const a = k * 0.7 + f * 0.3, r = 120 + (k % 3) * 40; root.D.ell(ctx, 540 + Math.cos(a) * r, 1560 + Math.sin(a) * r * 0.5, 110 + (k % 2) * 30, 90); root.D.fs(ctx, k % 2 ? '#f0dcb4' : '#e2c492', root.D.INK, 5); }
        for (let k = 0; k < 3; k++) { const a = f * 1.3 + k * 2; root.D.line(ctx, 540 + Math.cos(a) * 120, 1560 + Math.sin(a) * 60, 540 + Math.cos(a) * 260, 1560 + Math.sin(a) * 140, root.D.INK, 14); } // flailing limbs
        T().burst(ctx, 380 + (f % 3) * 140, 1380, 60, { text: ['BUK!', 'HUP!', 'DUG!'][f % 3], size: 30, rot: (f % 2 - 0.5) * 0.4 });
        if (lt > tb - 0.1) {
          const q = pop(lt, tb - 0.1);
          for (const [x, txt] of [[290, 'MENANG?'], [790, 'SERI?']]) { ctx.save(); ctx.translate(x, 1000); ctx.scale(q, q); ctx.beginPath(); ctx.roundRect(-170, -55, 340, 110, 30); root.D.fs(ctx, '#ffffff', root.D.INK, 6); root.D.label(ctx, txt, 0, 4, { size: 50, color: '#2a3a7a', stroke: false }); ctx.restore(); }
        }
      } else { // dust settles: handshake
        T().dust(ctx, 540, 1740, seg(lt, th - 0.15, th + 0.6), { s: 1.4 });
        const L = { ...YOUNG, x: 420, y: 1760, s: 0.95, squash: TALL }, A = { ...ARM, x: 660, y: 1760, s: 1.05, flip: true };
        char(ctx, { ...L, t: lt, expr: 'smile', armR: 1.5, sweat: 1 });
        char(ctx, { ...A, t: lt, expr: 'laugh', armR: 1.5, sweat: 1 });
        T().emanata(ctx, 540, 1150, '♥', { q: seg(lt, th, th + 0.3), t: lt, s: 0.6, color: '#e0303a' });
      }
    },
  });

  // ====================================================================== 8
  S.scenes.push({
    id: 'friends', trans: { type: 'pull', dur: 0.3 },
    text: 'Gengnya malah jadi teman, lalu pendukung setianya.',
    shots: (sc) => [{ t: 0, x: 540, y: 1240, zoom: 1.0 }, { t: sc.wt('pendukung') - 0.1, x: 540, y: 1180, zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('teman'), tp = sc.wt('pendukung');
      village(ctx, lt, { fenceDy: 520 });
      const lift = ease.outBack(seg(lt, tt - 0.1, tt + 0.35));
      const b = Math.abs(Math.sin(lt * 6)) * 20;
      for (const [o, i] of [[{ ...GANG1, x: 330 }, 0], [{ ...ARM, x: 540 }, 1], [{ ...GANG2, x: 750, flip: true }, 2]]) char(ctx, { ...o, y: 1780, s: 0.9, t: lt + i, expr: 'laugh', armL: lerp(0.4, 2.9, lift), armR: lerp(0.4, 2.9, lift), jump: lift * b });
      char(ctx, { ...YOUNG, x: 540, y: 1780, s: 0.9, squash: TALL, t: lt, jump: lift * (300 + b), expr: lt > tp ? 'laugh' : 'smile', laugh: lt > tp, armL: lerp(0.2, 2.6, lift), armR: lerp(0.2, 2.6, lift), shadow: false });
      if (lt > tp) T().emanata(ctx, 820, 900, '!!', { q: seg(lt, tp, tp + 0.25), t: lt, s: 0.7, color: '#ffd23f' });
    },
  });

  // ====================================================================== 9 + 10
  const Y9 = { ...YOUNG, x: 540, y: 1660, s: 1.0, squash: TALL };
  S.scenes.push({
    id: 'record', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Konon, dari sekitar tiga ratus pertandingan,',
    shots: () => [{ t: 0, x: 540, y: 1180, zoom: 0.95, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('tiga');
      T().sunburst(ctx, 540, 900, { t: lt, c1: '#9fd0a8', c2: '#86c094', spin: 0.12 });
      const n = Math.round(300 * ease.inOut(seg(lt, tr - 0.2, sc.end - sc.start - 0.1)));
      FR().tally(ctx, 540, 830, 1.15, { win: n, lose: 0 });
      const flex = Math.sin(lt * 6) > 0;
      char(ctx, { ...Y9, t: lt, expr: 'smug', armL: flex ? 2.4 : 2.1, armR: flex ? 2.1 : 2.4, shadow: false });
      if (lt < 0.8) { const q = pop(lt, 0); ctx.save(); ctx.translate(820, 1180); ctx.rotate(-0.2); ctx.scale(q, q); ctx.beginPath(); ctx.roundRect(-130, -45, 260, 90, 14); ctx.lineWidth = 10; ctx.strokeStyle = '#c8343a'; ctx.stroke(); root.D.label(ctx, 'KONON', 0, 4, { size: 50, color: '#c8343a', stroke: false }); ctx.restore(); }
    },
  });
  S.scenes.push({
    id: 'once', trans: { type: 'cut' },
    text: 'dia cuma kalah sekali.',
    shots: (sc) => [{ t: 0, x: 540, y: 1180, zoom: 0.95 }, { t: sc.wt('kalah') - 0.1, x: 540, y: 1140, zoom: 1.05, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kalah');
      T().sunburst(ctx, 540, 900, { t: lt, c1: '#9fd0a8', c2: '#86c094', spin: 0.12 });
      const lq = pop(lt, tk - 0.05, 0.3);
      FR().tally(ctx, 540, 830, 1.15, { win: 300, lose: lq > 0 ? 1 : 0, loseHi: lq > 0, loseScale: lq > 0 ? 1 + 0.3 * (1 - seg(lt, tk, tk + 0.4)) : 1 });
      const m = act(lt, [[0, { expr: 'smug', armL: 2.2, armR: 2.2, headScale: 1, eyeScale: 1 }], [tk - 0.05, { expr: 'shock', armL: 0.4, armR: 0.4, headScale: 1.25, eyeScale: 1.5, squash: TALL * 0.92, _d: 0.12 }]]);
      char(ctx, { ...Y9, t: lt, ...m, sweat: lt > tk ? 1 : 0, shadow: false });
      if (lt > tk) T().emanata(ctx, 760, F(Y9, 'face')[1] - 130, '!?', { q: seg(lt, tk, tk + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 11
  const P11 = { ...PRES, x: 540, y: 1760, s: 1.1, squash: 1.06 };
  S.scenes.push({
    id: 'president', trans: { type: 'pull', dur: 0.3 },
    text: 'Tahun 1861, dia menjadi presiden keenam belas Amerika.',
    shots: (sc) => [{ t: 0, x: 540, y: 1200, zoom: 0.95 }, { t: sc.wt('presiden') - 0.1, ...at(F(P11, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('presiden');
      FR().whitehouse(ctx, { t: lt, ground: GY });
      const m = act(lt, [[0, { expr: 'calm', armR: 0.15, armL: 0.15 }], [tp - 0.1, { expr: 'smile', armR: 1.2, squash: 1.1, _d: 0.2 }]]);
      pres(ctx, { ...P11, t: lt, ...m });
      const q = pop(lt, 0.05); if (q > 0) root.D.label(ctx, '1861', 540, 700, { size: 90, color: '#ffffff', scale: q, alpha: clamp(q) });
      const q2 = pop(lt, tp); if (q2 > 0) root.D.label(ctx, 'PRESIDEN KE-16', 540, F(P11, 'face')[1] - 300, { size: 64, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 12
  const P12 = { ...PRES, x: 540, y: 1780, s: 1.15, squash: 1.06 };
  S.scenes.push({
    id: 'twist', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Ternyata, dunia gulat tidak melupakannya.',
    shots: () => [{ t: 0, ...at(F(P12, 'bust')), zoom: 1.2, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('gulat');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#b8a8e8', c2: '#a294dc', spin: 0.12 });
      const m = act(lt, [[0, { expr: 'calm', armL: 0.15, armR: 0.15 }], [tg - 0.1, { expr: 'shock', eyeScale: 1.4, headScale: 1.15, _d: 0.12 }], [tg + 0.5, { expr: 'smile', eyeScale: 1, headScale: 1.1, armR: 2.5 }]]);
      pres(ctx, { ...P12, t: lt, ...m, shadow: false });
      if (lt > tg) T().emanata(ctx, 800, F(P12, 'face')[1] - 120, '?', { q: seg(lt, tg, tg + 0.25), t: lt, s: 0.7 });
    },
  });

  // ====================================================================== 13
  const P13 = { ...PRES, x: 540, y: 1720, s: 1.0, squash: 1.06 };
  S.scenes.push({
    id: 'hof', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1992, Hall of Fame gulat nasional Amerika memberinya penghargaan.',
    say: 'Tahun 1992, Hol of Fem gulat nasional Amerika memberinya penghargaan.',
    shots: () => [{ t: 0, x: 540, y: 1180, zoom: 0.98, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('hall'), tp = sc.wt('penghargaan');
      T().sunburst(ctx, 540, 900, { t: lt, c1: '#ffd36a', c2: '#ffbf3a', spin: 0.15 });
      const q = ease.outBack(seg(lt, th - 0.1, th + 0.3));
      if (q > 0) FR().plaque(ctx, 540, 820, 0.8 * q, {});
      else root.D.label(ctx, '1992', 540, 800, { size: 110, color: '#ffffff', scale: pop(lt, 0.05) });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.2, armL: 0.2, jump: 0 }], [tp - 0.1, { expr: 'laugh', armR: 2.7, armL: 2.7, jump: 50, squash: 1.12, _d: 0.14 }], [tp + 0.35, { jump: 0, squash: 1.0 }]]);
      pres(ctx, { ...P13, t: lt, ...m, shadow: false });
      if (lt > tp) FR().medal(ctx, 540, F(P13, 'bust')[1] + 40 - (m.jump || 0), 0.8);
    },
  });

  // ====================================================================== 14
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Untung saja lawan politiknya diajak debat, bukan diajak *gulat*.',
    shots: (sc) => [{ t: 0, x: 560, y: 820, zoom: 1.15 }, { t: sc.wt('gulat') - 0.12, x: 520, y: 880, zoom: 1.05, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('debat'), tg = sc.wt('gulat');
      FR().stage(ctx, { t: lt, ground: 1300 });
      const PY = 1000;
      const out = ease.outBack(seg(lt, tg - 0.12, tg + 0.15));
      const L = { ...PRES, x: 320 + out * 80, y: PY + out * 40, s: 0.9, squash: 1.06 };
      const R = { ...RIVAL, x: 780, y: PY, s: 0.78, flip: true };
      // rival talks animatedly, then panics
      const r = act(lt, [[0, { expr: 'talk', armR: 1.6, armL: 0.3 }], [td - 0.1, { expr: 'smug', armR: 2.3 }], [tg - 0.05, { expr: 'scream', jaw: 1.6, eyeScale: 1.5, armR: 2.8, armL: 2.8, headScale: 1.2, _d: 0.1 }]]);
      char(ctx, { ...R, t: lt, ...r, shake: lt > tg ? 0.6 : 0 });
      FR().podium(ctx, 780, PY + 10, 0.8);
      const m = act(lt, [[0, { expr: 'calm', armL: 0.2, armR: 1.1 }], [td - 0.1, { expr: 'smile', armR: 1.4 }], [tg - 0.12, { expr: 'determined', armL: 1.8, armR: 1.8, squash: 0.86, headScale: 1.15, jump: 0, _d: 0.12 }]]);
      if (out <= 0) { pres(ctx, { ...L, t: lt, ...m }); FR().podium(ctx, 320, PY + 10, 0.85); }
      else { FR().podium(ctx, 320, PY + 10, 0.85); pres(ctx, { ...L, t: lt, ...m }); T().speedLines(ctx, 420, 760, { t: lt, alpha: 0.15, rIn: 320 }); }
      if (lt > tg) T().burst(ctx, 640, 560, 90, { text: 'GULAT!', size: 40, scale: pop(lt, tg, 0.2) });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'jago', type: 'boing', gain: 0.6 },
    { scene: 'young', word: 'toko', type: 'pop' },
    { scene: 'tall', word: 'meter', type: 'slideUp', gain: 0.5 },
    { scene: 'tall', word: 'membelah', type: 'thump' },
    { scene: 'brag', word: 'pegawaiku', type: 'pop' },
    { scene: 'gang', word: 'jack', type: 'thump', gain: 0.7 },
    { scene: 'match', word: 'bergulat', type: 'thump' },
    { scene: 'match', word: 'disaksikan', type: 'chatter', dur: 1.0, gain: 0.5 },
    { scene: 'result', at: 0.05, type: 'pops', dur: 1.2, gain: 0.5 },
    { scene: 'result', word: 'hormat', type: 'chime', gain: 0.5 },
    { scene: 'friends', word: 'teman', type: 'chatter', dur: 1.0, gain: 0.5 },
    { scene: 'record', word: 'tiga', type: 'pops', dur: 0.8, gain: 0.5 },
    { scene: 'once', word: 'kalah', type: 'slideDown', gain: 0.6 },
    { scene: 'president', word: 'presiden', type: 'gong', gain: 0.5 },
    { scene: 'hof', word: 'hall', type: 'chime', gain: 0.6 },
    { scene: 'punch', word: 'gulat', type: 'boing', gain: 0.6 },
  ];
  S.music.mood = { hook: 'light', young: 'light', tall: 'light', brag: 'light', gang: 'tense', match: 'action', result: 'action', friends: 'light', record: 'action', once: 'calm', president: 'calm', twist: 'light', hof: 'light', punch: 'action' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
