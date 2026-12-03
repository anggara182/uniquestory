/* =========================================================================
 * stories/airport-id.js — "Pria yang Tinggal 18 Tahun di Bandara"
 * Facts (Mehran Karimi Nasseri, Charles de Gaulle Airport, Terminal 1,
 * 1988–2006): an Iranian refugee who arrived without valid papers (he said
 * his briefcase with his refugee documents was stolen — hedged); he could not
 * enter France and had nowhere to go, so he lived on a red bench with his
 * luggage for ~18 years, washing in the toilets, reading, writing a diary;
 * staff and travellers knew him as "Sir Alfred". His story inspired a 2004
 * Hollywood film by Steven Spielberg (konon he was paid for the rights). In
 * 1999 France offered him papers; konon he refused to sign because the name /
 * identity wasn't the one he wanted. Told with warmth: the comedy is in the
 * situations, not in him. His death is not mentioned.
 * Music: STYLE.music.mystery. Framing: ENG.focus + render --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const A = () => root.D.airport, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const NAS = { robe: '#7a6e5e', trim: '#4a3f33', mustache: true, seed: 201 };
  const OFFICER = { robe: '#22304f', trim: '#c9ced6', hat: 'officer_fr', mustache: true, seed: 202 };
  const TRAV = [
    { robe: '#c8573a', trim: '#3a2a1a', seed: 210 }, { robe: '#3f7fc4', trim: '#f2e6c8', hat: 'bowler', seed: 211 },
    { robe: '#7a3a6a', trim: '#e8c547', seed: 212 }, { robe: '#5a7a4a', trim: '#2a3a20', glasses: true, seed: 213 },
  ];
  const BARISTA = { robe: '#f4f4f0', trim: '#7a4a2e', seed: 206 };
  const DIRECTOR = { robe: '#3a3040', trim: '#1c1a20', glasses: true, beard: true, seed: 207 };

  const S = {
    ...root.STYLE.base(),
    id: 'airport-id', lang: 'id', title: 'Pria yang Tinggal 18 Tahun di Bandara',
    packs: ['light', 'toon', 'airport'], voMode: 'continuous', vo: root.VO && root.VO['airport-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.22, tint: '40,50,80', shade: '#d8dde8' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.mystery };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const FY = 1300;
  const hall = (ctx, lt, o = {}) => A().terminal(ctx, { t: lt, floor: FY, ...o });
  /** travellers hurrying across the hall (deterministic), behind the subject */
  const crowd = (ctx, lt, n = 3, y = 1560, s = 0.72) => {
    for (let i = 0; i < n; i++) {
      const dir = i % 2 ? -1 : 1, sp = 260 + i * 40, x = ((lt * sp * dir + i * 520) % 1700 + 1700) % 1700 - 300;
      char(ctx, { ...TRAV[i % TRAV.length], x, y: y + (i % 2) * 30, s, t: lt + i, walk: true, flip: dir < 0, expr: 'neutral', armR: 0.4 });
    }
  };
  /** a newspaper held at chest height for a D.char */
  const paper = (ctx, o, open = 1) => {
    const [x, y] = F(o, 'body'), s = o.s || 1;
    ctx.save(); ctx.translate(x, y - 40 * s); ctx.scale(s * open, s);
    ctx.beginPath(); ctx.rect(-120, -80, 240, 160); root.D.fs(ctx, '#efe9dc', root.D.INK, 4);
    for (let k = 0; k < 5; k++) root.D.line(ctx, -100, -50 + k * 26, k === 0 ? 60 : 100, -50 + k * 26, 'rgba(28,26,32,.4)', k === 0 ? 9 : 5);
    root.D.line(ctx, 0, -80, 0, 80, 'rgba(28,26,32,.3)', 3);
    ctx.restore();
  };

  // ====================================================================== 1
  const N1 = { ...NAS, x: 420, y: 1740, s: 1.05 }, C1 = { x: 720, y: 1760, s: 0.95 };
  S.scenes.push({
    id: 'hook',
    text: 'Selama 18 tahun, seorang pria *tinggal* di bandara.',
    shots: (sc) => [{ t: 0, x: 560, y: 1440, zoom: 1.1 }, { t: sc.wt('tinggal') - 0.1, x: 560, y: F(N1, 'bust')[1] + 30, zoom: 1.4 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tinggal');
      hall(ctx, lt);
      crowd(ctx, lt, 3, 1500, 0.62);
      A().bench(ctx, 560, 1700, 0.95, { boxes: 3, pillow: lt > tt });
      const m = act(lt, [[0, { expr: 'smile', armL: 0.2, armR: 0.3, squash: 1, jump: 0 }], [tt - 0.1, { expr: 'laugh', armL: 2.4, armR: 2.4, squash: 1.08, jump: 40, _d: 0.14 }], [tt + 0.35, { jump: 0, squash: 0.95 }], [tt + 0.55, { squash: 1, armL: 0.6, armR: 1.2 }]]);
      char(ctx, { ...N1, t: lt, ...m, look: 0.4 });
      A().cart(ctx, { ...C1, t: lt, expr: lt > tt ? 'happy' : 'neutral', look: -0.6, jump: lt > tt ? Math.max(0, Math.sin((lt - tt) * 9)) * 30 * Math.exp(-(lt - tt) * 2) : 0 });
      const q = pop(lt, 0.15);
      if (q > 0) root.D.label(ctx, '18 TAHUN', 470, 1120, { size: 96, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 2
  const N2 = { ...NAS, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'who', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Namanya Mehran Karimi Nasseri, pengungsi asal Iran.',
    say: 'Namanya Mehran Karimi Naseri, pengungsi asal Iran.',
    shots: () => [{ t: 0, ...at(F(N2, 'bust')), zoom: 1.35, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#3a4a6a', c2: '#2c3a58', spin: 0.12 });
      char(ctx, { ...N2, t: lt, expr: 'smile', armR: lt > sc.wt('namanya') + 0.2 ? 1.4 : 0.3, shadow: false });
      const q1 = pop(lt, sc.wt('mehran') - 0.05), q2 = pop(lt, sc.wt('pengungsi') - 0.05);
      const fy = F(N2, 'face')[1];
      if (q1 > 0) root.D.label(ctx, 'MEHRAN KARIMI NASSERI', 540, fy - 250, { size: 56, color: '#ffffff', scale: q1, alpha: clamp(q1) });
      if (q2 > 0) root.D.label(ctx, 'PENGUNGSI · IRAN', 540, fy - 175, { size: 42, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 3
  const N3 = { ...NAS, x: 330, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'arrive', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1988, dia mendarat tanpa dokumen. Konon, tasnya dicuri.',
    shots: (sc) => [{ t: 0, x: 560, y: 1420, zoom: 1.05 }, { t: sc.wt('dicuri') - 0.1, x: 440, y: F(N3, 'bust')[1], zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('dokumen'), tc = sc.wt('dicuri');
      hall(ctx, lt, { board: false, seats: false });
      A().booth(ctx, 760, 1720, 0.9, {
        inner: (c) => {
          const ask = lt > td - 0.1;
          char(c, { ...OFFICER, x: 0, y: -40, s: 1.0, t: lt, expr: ask ? 'frown' : 'neutral', armR: ask ? 1.6 : 0.3, look: -0.8, flip: true });
        },
      });
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3, headScale: 1, eyeScale: 1 }], [td - 0.1, { expr: 'worried', armL: -0.3, armR: -0.3, _d: 0.2 }], [tc - 0.1, { expr: 'shock', armL: 2.6, armR: 2.6, headScale: 1.25, eyeScale: 1.5, squash: 1.08, _d: 0.12 }]]);
      char(ctx, { ...N3, t: lt, ...m, look: 0.8, sweat: lt > td ? 1 : 0 });
      const q = pop(lt, 0.1);
      const tk = sc.wt('konon');
      if (q > 0 && lt < tk - 0.1) root.D.label(ctx, '1988', 440, 1060, { size: 96, color: '#ffd23f', scale: q, alpha: clamp(q) });
      if (lt > tc) { T().emanata(ctx, N3.x, F(N3, 'face')[1] - 230, '?!', { q: seg(lt, tc, tc + 0.25), t: lt, s: 0.6 }); A().stamp(ctx, 560, 1030, 0.7, 'KONON', { k: seg(lt, sc.wt('konon') - 0.1, sc.wt('konon') + 0.1) }); }
      else if (lt > sc.wt('konon') - 0.1) A().stamp(ctx, 560, 1030, 0.7, 'KONON', { k: seg(lt, sc.wt('konon') - 0.1, sc.wt('konon') + 0.1) });
    },
  });

  // ====================================================================== 4
  const N4 = { ...NAS, x: 540, y: 1760, s: 1.1 };
  const door = (ctx, x, title, k) => { // exit sign + red cross when k > 0
    ctx.beginPath(); ctx.roundRect(x - 150, 700, 300, 110, 14); root.D.fs(ctx, '#2f8a3a', root.D.INK, 6);
    root.D.label(ctx, title, x, 755, { size: 46, color: '#ffffff', stroke: false });
    if (k > 0) { ctx.save(); ctx.translate(x, 755); ctx.scale(k, k); for (const d of [1, -1]) { root.D.line(ctx, -120 * d, -90, 120 * d, 90, root.D.INK, 34); root.D.line(ctx, -120 * d, -90, 120 * d, 90, '#d8333a', 20); } ctx.restore(); }
  };
  S.scenes.push({
    id: 'stuck', trans: { type: 'pull', dur: 0.3 },
    text: 'Masuk Prancis tidak boleh, pergi pun tidak bisa.',
    shots: () => [{ t: 0, x: 540, y: 1280, zoom: 1.08, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('boleh'), tx = sc.wt('bisa');
      hall(ctx, lt, { board: false });
      door(ctx, 260, '← PRANCIS', pop(lt, tb - 0.1, 0.2));
      door(ctx, 820, 'PERGI →', pop(lt, tx - 0.1, 0.2));
      const look = lt < tb ? -1 : lt < tx ? 1 : Math.sin(lt * 10);
      char(ctx, { ...N4, t: lt, expr: lt > tx ? 'panic' : 'worried', look, tilt: look * 0.08, eyeScale: lt > tx ? 1.3 : 1, sweat: 1, armL: 0.3, armR: 0.3, shake: lt > tx ? 0.4 : 0 });
    },
  });

  // ====================================================================== 5
  const N5 = { ...NAS, x: 330, y: 1750, s: 1.0 }, C5 = { x: 820, y: 1770, s: 0.9 };
  S.scenes.push({
    id: 'bench', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Jadi dia menetap di Terminal Satu, di sebuah bangku merah.',
    shots: (sc) => [{ t: 0, x: 560, y: 1420, zoom: 1.05 }, { t: sc.wt('bangku') - 0.1, x: 570, y: 1440, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('merah');
      hall(ctx, lt, { sign: 'TERMINAL 1', board: false });
      const q = pop(lt, sc.wt('bangku') - 0.15, 0.3);
      A().bench(ctx, 560, 1700, 0.95 * Math.max(0.01, q), { boxes: 2, pillow: lt > tm });
      const m = act(lt, [[0, { expr: 'calm', squash: 1, armL: 0.2, armR: 0.2 }], [tm - 0.05, { expr: 'smile', squash: 0.9, armL: 1.2, armR: 1.2, _d: 0.25 }], [tm + 0.4, { squash: 1 }]]);
      char(ctx, { ...N5, t: lt, ...m, look: 0.6 });
      A().cart(ctx, { ...C5, t: lt, expr: lt > tm ? 'happy' : 'neutral', look: -0.8, roll: lt * 2 });
    },
  });

  // ====================================================================== 6
  const N6 = { ...NAS, x: 540, y: 1780, s: 1.1 };
  S.scenes.push({
    id: 'daily', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Dia mandi di toilet bandara, membaca, dan menulis buku harian.',
    shots: (sc) => [{ t: 0, x: 540, y: F(N6, 'bust')[1] - 40, zoom: 1.2 }, { t: sc.wt('membaca') - 0.08, x: 540, y: F(N6, 'bust')[1] - 40, zoom: 1.25 }, { t: sc.wt('menulis') - 0.08, x: 540, y: 1000, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('membaca') - 0.08, tw = sc.wt('menulis') - 0.08;
      if (lt < tr) { // washing at the sink
        A().restroom(ctx, { t: lt, floor: FY, splash: 1 });
        char(ctx, { ...N6, t: lt, expr: 'smile', armL: 1.9 + Math.sin(lt * 14) * 0.3, armR: 1.9 - Math.sin(lt * 14) * 0.3, flush: 0.2, look: 0 });
        T().spray(ctx, 540, F(N6, 'face')[1] - 20, { t: lt, s: 1.1 });
      } else if (lt < tw) { // reading on the bench
        hall(ctx, lt, { board: false });
        A().bench(ctx, 560, 1700, 0.95, { boxes: 2, pillow: true });
        char(ctx, { ...N6, x: 470, t: lt, expr: 'calm', armL: 1.5, armR: 1.5, look: 0, tilt: 0.06 });
        paper(ctx, { ...N6, x: 470 }, ease.outBack(seg(lt, tr, tr + 0.3)));
      } else { // diary close-up
        ctx.fillStyle = '#3a3044'; ctx.fillRect(-400, -400, 1880, 2700);
        A().diary(ctx, 540, 1000, 1.0, { write: seg(lt, tw, sc.dur || tw + 2), title: 'BUKU HARIAN', rot: -0.03 });
        const w = seg(lt, tw, sc.dur || tw + 2), px = 540 - 300 + ((w * 7) % 1) * 280 + (w > 0.5 ? 330 : 0), py = 1000 - 150 + Math.floor((w * 14) % 7) * 48;
        root.D.line(ctx, px, py, px + 70, py - 150, root.D.INK, 12); root.D.line(ctx, px, py, px + 70, py - 150, '#2c3d63', 6);
      }
    },
  });

  // ====================================================================== 7
  const N7 = { ...NAS, x: 540, y: 1780, s: 1.1 };
  S.scenes.push({
    id: 'alfred', trans: { type: 'pull', dur: 0.3 },
    text: 'Petugas dan penumpang mengenalnya sebagai Sir Alfred.',
    say: 'Petugas dan penumpang mengenalnya sebagai Ser Alfred.',
    shots: (sc) => [{ t: 0, x: 540, y: 1440, zoom: 1.05 }, { t: sc.wt('sir') - 0.1, ...at(F(N7, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('sir');
      A().cafe(ctx, { t: lt, floor: FY });
      char(ctx, { ...BARISTA, x: 880, y: 1650, s: 0.82, t: lt, expr: 'smile', armR: 2.5 + Math.sin(lt * 8) * 0.2, look: -0.8, flip: true });
      char(ctx, { ...TRAV[1], x: 160, y: 1740, s: 0.9, t: lt, expr: 'smile', armR: 2.4 + Math.sin(lt * 7) * 0.25, look: 0.8 });
      char(ctx, { ...N7, t: lt, expr: lt > ts ? 'laugh' : 'smile', armL: lt > ts ? 2.2 : 0.4, armR: 0.3, tilt: lt > ts ? -0.06 : 0, flush: lt > ts ? 0.4 : 0 });
      const q = pop(lt, ts - 0.05);
      if (q > 0) root.D.label(ctx, '“SIR ALFRED”', 540, F(N7, 'face')[1] - 240, { size: 78, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 8
  const N8 = { ...NAS, x: 360, y: 1760, s: 1.0 };
  S.scenes.push({
    id: 'years', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Tahun demi tahun berlalu.',
    shots: () => [{ t: 0, x: 560, y: 1300, zoom: 1.05, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const d = Math.max(1, sc.dur || 2), q = seg(lt, 0, d), yr = Math.min(2003, 1988 + Math.floor(q * 16)), night = (Math.floor(lt * 4) % 2) === 1;
      hall(ctx, lt, { board: false, night, seats: false });
      A().bench(ctx, 560, 1700, 0.95, { boxes: 2 + Math.floor(q * 3), papers: 3 + Math.floor(q * 8), pillow: true });
      char(ctx, { ...N8, t: lt, expr: night ? 'sleepy' : 'calm', armL: 0.2, armR: 0.2, tilt: night ? 0.12 : 0 });
      A().cart(ctx, { x: 840, y: 1770, s: 0.85, t: lt, expr: night ? 'sleepy' : 'neutral' });
      A().calendar(ctx, 560, 900, 0.85, { year: yr, flip: (q * 16) % 1 });
      A().clock(ctx, 880, 720, 80, { t: lt, speed: 3 });
      if (night) root.D.zzz(ctx, N8.x + 60, F(N8, 'face')[1] - 120, lt);
    },
  });

  // ====================================================================== 9
  const N9 = { ...NAS, x: 760, y: 1760, s: 1.0 }, DR = { ...DIRECTOR, x: 220, y: 1760, s: 0.95 };
  S.scenes.push({
    id: 'film', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Kisahnya bahkan jadi film Hollywood, karya Steven Spielberg.',
    say: 'Kisahnya bahkan jadi film Holiwud, karya Stiven Spilberg.',
    shots: (sc) => [{ t: 0, x: 540, y: 1380, zoom: 1.0 }, { t: sc.wt('hollywood') - 0.1, x: 540, y: 1400, zoom: 1.1, shake: 0.2 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('hollywood');
      hall(ctx, lt, { board: false });
      const q = ease.outBack(seg(lt, 0.05, 0.5));
      A().camera(ctx, lerp(-300, 330, q), 1560, 0.8, { t: lt });
      char(ctx, { ...DR, x: lerp(-200, DR.x, q), t: lt, expr: lt > th ? 'laugh' : 'smile', armR: 2.3, point: 1, look: 1 });
      A().clapper(ctx, 540, 1010, 0.8, { clap: seg(lt, th - 0.15, th + 0.05), text: 'BANDARA · TAKE 1' });
      const m = act(lt, [[0, { expr: 'neutral', headScale: 1, eyeScale: 1 }], [th - 0.05, { expr: 'shock', headScale: 1.2, eyeScale: 1.5, _d: 0.12 }], [th + 0.6, { expr: 'smile', headScale: 1.05, eyeScale: 1 }]]);
      char(ctx, { ...N9, t: lt, ...m, look: -0.8, armL: 0.4 });
      const ql = pop(lt, th);
      if (ql > 0) root.D.label(ctx, 'FILM HOLLYWOOD', 540, 830, { size: 80, color: '#ffd23f', scale: ql, alpha: clamp(ql) });
    },
  });

  // ====================================================================== 10
  const N10 = { ...NAS, x: 540, y: 1780, s: 1.12 };
  S.scenes.push({
    id: 'paid', trans: { type: 'cut' },
    text: 'Konon, dia dibayar untuk kisahnya.',
    shots: () => [{ t: 0, ...at(F(N10, 'bust')), zoom: 1.3, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('dibayar');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#ffd36a', c2: '#ffbf3a', spin: 0.15 });
      char(ctx, { ...N10, t: lt, expr: lt > tb ? 'laugh' : 'smile', armR: lt > tb ? 2.2 : 0.4, armL: 0.3, shadow: false });
      const q = pop(lt, tb - 0.05);
      if (q > 0) { // envelope with a cheque
        const [hx, hy] = F(N10, 'face');
        ctx.save(); ctx.translate(hx + 220, hy - 60); ctx.rotate(-0.15); ctx.scale(q, q);
        ctx.beginPath(); ctx.rect(-130, -70, 260, 140); root.D.fs(ctx, '#f4efe0', root.D.INK, 6);
        root.D.label(ctx, '$', 0, 2, { size: 90, color: '#2f8a3a', stroke: false }); ctx.restore();
      }
      A().stamp(ctx, 540, F(N10, 'face')[1] - 300, 0.75, 'KONON', { k: seg(lt, 0, 0.25) });
    },
  });

  // ====================================================================== 11
  const N11 = { ...NAS, x: 330, y: 1760, s: 1.05 }, O11 = { ...OFFICER, x: 760, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'papers', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Padahal, Prancis sempat menawarkan surat izin tinggal.',
    shots: (sc) => [{ t: 0, x: 560, y: 1420, zoom: 1.05 }, { t: sc.wt('izin') - 0.1, x: 560, y: 1430, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menawarkan');
      hall(ctx, lt, { board: false });
      const q = ease.outBack(seg(lt, 0, tm + 0.1));
      const o = { ...O11, x: lerp(1300, O11.x, q) };
      char(ctx, { ...o, t: lt, walk: q < 0.98, expr: 'smile', armR: 1.7, look: -0.6 });
      A().document(ctx, o.x - 170, 1330, 0.42, { rot: 0.1 });
      const m = act(lt, [[0, { expr: 'neutral', jump: 0, squash: 1 }], [sc.wt('izin') - 0.05, { expr: 'laugh', jump: 50, squash: 1.1, armL: 2.4, armR: 2.4, _d: 0.12 }], [sc.wt('izin') + 0.3, { jump: 0, squash: 0.95 }]]);
      char(ctx, { ...N11, t: lt, ...m, look: 0.8 });
    },
  });

  // ====================================================================== 12
  const N12 = { ...NAS, x: 250, y: 1800, s: 1.15 };
  S.scenes.push({
    id: 'twist', trans: { type: 'push', dur: 0.3, focus: [600, 1000] },
    text: 'Tapi ternyata, dia menolak menandatanganinya.',
    shots: () => [{ t: 0, x: 540, y: 1180, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tn = sc.wt('menolak');
      ctx.fillStyle = '#2f3a52'; ctx.fillRect(-400, -400, 1880, 2700);
      const hover = lt < tn ? Math.sin(lt * 5) * 10 : -60 * seg(lt, tn, tn + 0.3);
      A().document(ctx, 680, 980, 0.85, { pen: [-60, 200 + hover] });
      if (lt > tn) { const k = pop(lt, tn, 0.2); ctx.save(); ctx.translate(680, 980); ctx.scale(k, k); for (const d of [1, -1]) { root.D.line(ctx, -200 * d, -200, 200 * d, 200, root.D.INK, 48); root.D.line(ctx, -200 * d, -200, 200 * d, 200, '#d8333a', 30); } ctx.restore(); }
      const m = act(lt, [[0, { expr: 'neutral', armL: 0.3, armR: 0.3 }], [tn - 0.1, { expr: 'determined', armL: -0.5, armR: -0.5, _d: 0.15 }]]);
      char(ctx, { ...N12, t: lt, ...m, look: 0.9, tilt: lt > tn ? Math.sin(lt * 9) * 0.1 : 0 });
    },
  });

  // ====================================================================== 13
  const N13 = { ...NAS, x: 250, y: 1800, s: 1.15 };
  S.scenes.push({
    id: 'why', trans: { type: 'cut' },
    text: 'Konon, nama di surat itu tidak sesuai keinginannya.',
    shots: (sc) => [{ t: 0, x: 540, y: 1180, zoom: 1.0 }, { t: sc.wt('nama') - 0.1, x: 540, y: 1140, zoom: 1.12 }],
    draw(ctx, lt, p, sc) {
      const tn = sc.wt('nama');
      ctx.fillStyle = '#2f3a52'; ctx.fillRect(-400, -400, 1880, 2700);
      A().document(ctx, 680, 1000, 0.85, { circle: lt > tn, nameColor: lt > tn ? '#d8333a' : '#1c1a20' });
      char(ctx, { ...N13, t: lt, expr: lt > tn ? 'frown' : 'neutral', armR: lt > tn ? 2.2 : 0.4, point: 1, look: 1 });
      if (lt > tn + 0.2) T().emanata(ctx, 940, 760, '?', { q: seg(lt, tn + 0.2, tn + 0.45), t: lt, s: 0.7 });
      A().stamp(ctx, 760, 1180, 0.6, 'KONON', { k: seg(lt, 0, 0.25), rot: 0.08 });
    },
  });

  // ====================================================================== 14
  const N14 = { ...NAS, x: 380, y: 1750, s: 1.05 }, C14 = { x: 650, y: 1770, s: 0.85 }, O14 = { ...OFFICER, x: 860, y: 1730, s: 0.9, flip: true };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Ketika akhirnya boleh pergi, dia malah tidak mau *pergi*.',
    shots: (sc) => [{ t: 0, x: 600, y: 1400, zoom: 1.0 }, { t: sc.wt('pergi', 1) - 0.12, x: 610, y: F(N14, 'bust')[1] + 40, zoom: 1.25, shake: 0.2 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pergi', 1), tb = sc.wt('boleh');
      hall(ctx, lt, { sign: 'TERMINAL 1', board: true, flip: seg(lt, 0, 0.8) });
      A().bench(ctx, 540, 1700, 0.95, { boxes: 3, pillow: true });
      const oq = ease.outBack(seg(lt, tb - 0.2, tb + 0.2));
      if (oq > 0) char(ctx, { ...O14, x: lerp(1300, O14.x, oq), t: lt, expr: lt > tp ? 'shock' : 'smile', armR: 2.2, point: 1, look: -1, eyeScale: lt > tp ? 1.5 : 1, headScale: lt > tp ? 1.15 : 1 });
      const m = act(lt, [[0, { expr: 'calm', armL: 0.2, armR: 0.2, squash: 1 }], [tp - 0.12, { expr: 'smile', armL: -0.5, armR: -0.5, squash: 0.92, _d: 0.2 }]]);
      char(ctx, { ...N14, t: lt, ...m, look: 0.3 });
      A().cart(ctx, { ...C14, t: lt, expr: lt > tp ? 'smug' : 'neutral', look: -0.5 });
      if (lt > tp) T().emanata(ctx, O14.x, F(O14, 'face')[1] - 200, '!?', { q: seg(lt, tp, tp + 0.2), t: lt, s: 0.6 });
    },
  });

  S.sfx = [
    { scene: 'hook', at: 0, type: 'rumble', dur: 1.6, gain: 0.35 },
    { scene: 'hook', word: 'tinggal', type: 'pop' },
    { scene: 'arrive', word: 'dicuri', type: 'slideDown', gain: 0.6 },
    { scene: 'stuck', word: 'boleh', type: 'thump', gain: 0.7 },
    { scene: 'stuck', word: 'bisa', type: 'thump', gain: 0.7 },
    { scene: 'bench', word: 'merah', type: 'pop' },
    { scene: 'daily', word: 'mandi', type: 'pour', dur: 0.8, gain: 0.5 },
    { scene: 'daily', word: 'menulis', type: 'brush', dur: 0.8, gain: 0.5 },
    { scene: 'alfred', word: 'sir', type: 'chime', gain: 0.5 },
    { scene: 'years', at: 0.05, type: 'tick', gain: 0.5 },
    { scene: 'years', at: 0.5, type: 'tick', gain: 0.5 },
    { scene: 'years', at: 0.95, type: 'tick', gain: 0.5 },
    { scene: 'film', word: 'hollywood', type: 'click', gain: 1.0 },
    { scene: 'paid', word: 'dibayar', type: 'chime', gain: 0.5 },
    { scene: 'papers', word: 'izin', type: 'pop' },
    { scene: 'twist', word: 'menolak', type: 'scratch', gain: 0.8 },
    { scene: 'why', word: 'nama', type: 'boing', gain: 0.5 },
    { scene: 'punch', word: 'pergi', n: 1, type: 'pop' },
  ];
  S.music.mood = { hook: 'light', who: 'calm', arrive: 'tense', stuck: 'tense', bench: 'calm', daily: 'light', alfred: 'light', years: 'calm', film: 'light', paid: 'light', papers: 'light', twist: 'silent', why: 'tense', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
