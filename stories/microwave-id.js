/* =========================================================================
 * stories/microwave-id.js — "Microwave Ditemukan Gara-gara Cokelat Meleleh"
 * Facts (Percy Spencer, Raytheon, USA): a self-taught engineer who never finished
 * grammar school worked on magnetrons (the tubes that power radar). Around 1945,
 * standing near an active magnetron, he found the chocolate bar in his pocket had
 * melted. He tried popcorn kernels (they popped) and an egg (it exploded, by
 * popular account in a colleague's face). Raytheon patented microwave cooking;
 * the first commercial "Radarange" (1947) was about 1.8 m tall and ~340 kg.
 * Spencer is widely reported to have received only a ~$2 bonus (hedged: konon).
 * Microwaves heat food by making water molecules vibrate (hedged wording, no
 * "from the inside" myth).
 * Music: house track (STYLE.music.bright). Framing: ENG.focus / R.chocoFocus.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const R = () => root.D.radar, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const CF = (o) => [o.x, o.y - 150 * (o.s || 1)]; // chocolate bar centre (unmelted)
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  const lbl = (ctx, txt, x, y, q, o = {}) => { if (q > 0) root.D.label(ctx, txt, x, y, { size: 70, color: '#ffffff', scale: q, alpha: clamp(q), ...o }); };
  const stamp = (ctx, txt, x, y, k, rot = -0.15, size = 84) => {
    if (k <= 0) return;
    const s2 = lerp(2, 1, ease.outCubic(k));
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s2, s2); ctx.globalAlpha = clamp(k * 2);
    ctx.font = `900 ${size}px Inter, "Arial Black", sans-serif`; const w = ctx.measureText(txt).width + 60;
    ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.8, w, size * 1.6, 16); ctx.lineWidth = 14; ctx.strokeStyle = '#d8333a'; ctx.stroke();
    root.D.label(ctx, txt, 0, 4, { size, color: '#d8333a', stroke: false }); ctx.restore();
  };

  const SP = { robe: '#e8ecf0', trim: '#9aa4b0', glasses: true, tie: '#a8323e', seed: 201 };
  const COL = { robe: '#d4dbe4', trim: '#8a93a3', mustache: true, tie: '#3f6a8a', seed: 202 };
  const BOSS = { robe: '#2f3640', trim: '#1c1a20', hat: 'trilby40', tie: '#c9a227', wide: true, mustache: true, seed: 203 };
  const MOM = { robe: '#e8708a', trim: '#ffffff', seed: 204 };

  const S = {
    ...root.STYLE.base(),
    id: 'microwave-id', lang: 'id', title: 'Microwave Ditemukan Gara-gara Cokelat Meleleh',
    packs: ['light', 'toon', 'radar'], voMode: 'continuous', vo: root.VO && root.VO['microwave-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '40,50,60', shade: '#d8dfe6' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.bright };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const FY = 1300; // lab floor line; bench top ≈ 1270
  const lab = (ctx, lt, o = {}) => R().lab(ctx, { t: lt, floor: FY, ...o });

  // ====================================================================== 1
  const MW1 = { x: 400, y: 1282, s: 1.15 }, CH1 = { x: 790, y: 1290, s: 0.95 };
  S.scenes.push({
    id: 'hook',
    text: 'Microwave di dapurmu ditemukan gara-gara sebatang cokelat *meleleh*.',
    say: 'Maikrowef di dapurmu ditemukan gara-gara sebatang cokelat meleleh.',
    shots: (sc) => [{ t: 0, x: 460, y: 1140, zoom: 1.3 }, { t: sc.wt('cokelat') - 0.1, ...at(CF(CH1)), zoom: 1.55 }, { t: sc.wt('meleleh') - 0.08, x: CH1.x - 30, y: CH1.y - 120, zoom: 1.8, shake: 0.5 }],
    draw(ctx, lt, p, sc) {
      const tc = sc.wt('cokelat'), tm = sc.wt('meleleh');
      R().kitchen(ctx, { counter: 1300 });
      R().microwave(ctx, MW1.x, MW1.y, MW1.s, { t: lt, on: 1, ding: lt > tm + 0.6 ? seg(lt, tm + 0.6, tm + 0.9) : 0 });
      if (lt > tm - 0.35) R().waves(ctx, MW1.x + 80, MW1.y - 120, { t: lt, n: 4, r: 460, alpha: 0.75, a0: -0.7, a1: 0.7 });
      const q = ease.outBack(seg(lt, tc - 0.25, tc + 0.2)), m = ease.inOut(seg(lt, tm - 0.05, tm + 1.0));
      if (q > 0) {
        const c = act(lt, [[0, { expr: 'happy', armL: 0.3, armR: 0.3, lean: 0.25 }], [tc + 0.15, { expr: 'smug', lean: 0, armR: 2.6 }], [tm - 0.08, { expr: 'scared', armL: 2.7, armR: 2.7, squash: 1.12, _d: 0.12 }], [tm + 0.5, { expr: 'cry', armL: 1.4, armR: 1.4, squash: 1 }]]);
        R().choco(ctx, { ...CH1, x: lerp(1350, CH1.x, q), t: lt, ...c, melt: m, shake: lt > tm ? 0.6 : 0, walk: q < 0.98 });
      }
      if (lt > tm) T().emanata(ctx, CH1.x + 110, CH1.y - 330, '!!', { q: seg(lt, tm, tm + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 2
  const SP2 = { ...SP, x: 560, y: 1770, s: 1.1 };
  S.scenes.push({
    id: 'who', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1945, insinyur Percy Spencer bekerja di pabrik radar Raytheon.',
    say: 'Tahun 1945, insinyur Persi Spenser bekerja di pabrik radar Reitiyon.',
    shots: (sc) => [{ t: 0, ...at(F(SP2, 'bust')), zoom: 1.3 }, { t: sc.wt('raytheon') - 0.12, x: 430, y: 1235, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('percy'), tr = sc.wt('raytheon');
      lab(ctx, lt, { sign: 'RAYTHEON' });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, armL: 0.2 }], [tp - 0.1, { expr: 'laugh', armR: 2.7, _d: 0.14 }], [tr - 0.1, { expr: 'smile', armR: 0.3, armL: 2.2, point: -1, look: -1 }]]);
      char(ctx, { ...SP2, t: lt, ...m, point: lt > tr - 0.1 ? -1 : 0 });
      lbl(ctx, 'PERCY SPENCER', 560, F(SP2, 'face')[1] - 240, pop(lt, tp - 0.05), { size: 64 });
      lbl(ctx, '1945', 260, 560, pop(lt, tr), { size: 80, color: '#ffd23f' });
    },
  });

  // ====================================================================== 3
  const SP3 = { ...SP, x: 540, y: 1820, s: 1.15 };
  S.scenes.push({
    id: 'school', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Dia bahkan tidak lulus sekolah dasar.',
    shots: () => [{ t: 0, x: 540, y: 1470, zoom: 1.35, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tidak'), td = sc.wt('dasar');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#8fd0ff', c2: '#6fb8f0' });
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3, headScale: 1 }], [tt - 0.05, { expr: 'worried', armL: 0.1, armR: 0.1, squash: 0.94 }], [td, { expr: 'smirk', armL: 1.7, armR: 1.7, squash: 1.04, headScale: 1.12, _d: 0.14 }]]);
      char(ctx, { ...SP3, t: lt, ...m, shadow: false });
      stamp(ctx, 'TIDAK LULUS SD', 540, 1060, seg(lt, tt - 0.1, tt + 0.1), -0.12, 72);
      if (lt > td + 0.1) T().emanata(ctx, 760, 1180, '✦', { q: seg(lt, td + 0.1, td + 0.3), t: lt, s: 0.6, color: '#ffd23f' });
    },
  });

  // ====================================================================== 4
  const SP4 = { ...SP, x: 330, y: 1770, s: 1.05 }, MG4 = [700, 1186, 0.7];
  S.scenes.push({
    id: 'magnetron', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Tugasnya mengurus magnetron, tabung yang menyalakan radar.',
    shots: (sc) => [{ t: 0, x: 500, y: 1380, zoom: 1.15 }, { t: sc.wt('magnetron') - 0.1, x: 640, y: 1220, zoom: 1.5 }, { t: sc.wt('radar') - 0.1, x: 810, y: 560, zoom: 1.7 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('magnetron');
      lab(ctx, lt);
      ctx.save(); ctx.beginPath(); ctx.rect(620, FY - 1020, 380, 480); ctx.clip(); R().dish(ctx, 810, FY - 560, 0.55, { t: lt }); ctx.restore();
      R().magnetron(ctx, ...MG4, { t: lt, on: lt > tg - 0.1 ? 1 : 0.15, r: 380 });
      const w = Math.sin(lt * 9) * 0.3;
      char(ctx, { ...SP4, t: lt, expr: lt > tg ? 'smile' : 'determined', armR: 1.7 + w, armL: 0.4, look: 1 });
      lbl(ctx, 'MAGNETRON', 700, 960, pop(lt, tg), { size: 60, color: '#ffd23f' });
      lbl(ctx, 'RADAR', 810, 400, pop(lt, sc.wt('radar')), { size: 56 });
    },
  });

  // ====================================================================== 5
  const SP5 = { ...SP, x: 640, y: 1780, s: 1.15, flip: true }, MG5 = [300, 1186, 0.75];
  const pocket = (o) => [o.x - 30 * o.s, o.y - 210 * o.s]; // flipped: wearer's right = screen left
  S.scenes.push({
    id: 'melt', trans: { type: 'pull', dur: 0.3 },
    text: 'Suatu hari, dia berdiri dekat magnetron yang menyala, dan cokelat di sakunya *meleleh*.',
    shots: (sc) => [{ t: 0, x: 470, y: 1330, zoom: 1.15 }, { t: sc.wt('cokelat') - 0.1, x: SP5.x - 20, y: 1490, zoom: 1.6 }, { t: sc.wt('meleleh') - 0.08, x: SP5.x - 20, y: 1475, zoom: 2.0, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tc = sc.wt('cokelat'), tm = sc.wt('meleleh'), m = ease.inOut(seg(lt, tm - 0.05, tm + 1.1));
      lab(ctx, lt);
      R().magnetron(ctx, ...MG5, { t: lt, on: 1, r: 520 });
      const sp = act(lt, [[0, { expr: 'smile', look: -1, tilt: 0, headScale: 1 }], [tm + 0.25, { expr: 'shock', look: 0.2, tilt: -0.18, headScale: 1.25, eyeScale: 1.5, _d: 0.12 }]]);
      char(ctx, { ...SP5, t: lt, ...sp, armL: 0.3, armR: 0.3 });
      const [px, py] = pocket(SP5);
      // the bar in the pocket + drips down the coat
      if (m > 0) for (let k = 0; k < 3; k++) { const l = m * (50 + k * 30); ctx.beginPath(); ctx.moveTo(px - 18 + k * 18 - 7, py + 40); ctx.lineTo(px - 18 + k * 18 - 7, py + 40 + l); ctx.quadraticCurveTo(px - 18 + k * 18, py + 52 + l, px - 18 + k * 18 + 7, py + 40 + l); ctx.lineTo(px - 18 + k * 18 + 7, py + 40); ctx.closePath(); root.D.fs(ctx, '#6b3f26', root.D.INK, 3); }
      const c = act(lt, [[0, { expr: 'happy' }], [tc, { expr: 'smug' }], [tm - 0.05, { expr: 'scared', _d: 0.1 }], [tm + 0.6, { expr: 'cry' }]]);
      R().choco(ctx, { x: px, y: py + 52, s: 0.32, t: lt, ...c, melt: m * 0.8, armL: 2.4, armR: 2.4, shake: lt > tm ? 0.7 : 0, shadow: false });
      ctx.beginPath(); ctx.rect(px - 38, py - 6, 76, 58); root.D.fs(ctx, '#d6dce3', root.D.INK, 4); // pocket
      if (lt > tm + 0.25) T().emanata(ctx, SP5.x - 10, F(SP5, 'face')[1] - 200, '?!', { q: seg(lt, tm + 0.25, tm + 0.5), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 6
  const COL6 = { ...COL, x: 540, y: 1790, s: 1.15 };
  S.scenes.push({
    id: 'doubt', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Orang lain mungkin cuma kesal.',
    shots: (sc) => [{ t: 0, ...at(F(COL6, 'bust')), zoom: 1.3 }, { t: sc.wt('kesal') - 0.1, ...at(F(COL6, 'face')), zoom: 1.6, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kesal');
      lab(ctx, lt);
      const m = act(lt, [[0, { expr: 'worried', armR: 1.6, flush: 0, fume: 0 }], [tk - 0.1, { expr: 'angry', armR: 2.6, flush: 1, fume: 1, headScale: 1.2, squash: 1.06, _d: 0.12 }]]);
      char(ctx, { ...COL6, t: lt, ...m, shake: lt > tk ? 0.6 : 0 });
      root.D.ell(ctx, COL6.x + 30, COL6.y - 210, 30, 22); root.D.fs(ctx, '#6b3f26', null); // stain
      const hx = COL6.x + COL6.s * (48 + Math.sin(m.armR) * 128), hy = COL6.y + COL6.s * (-225 + Math.cos(m.armR) * 128);
      root.D.ell(ctx, hx, hy - 20, 34, 22); root.D.fs(ctx, '#6b3f26', root.D.INK, 4); // melted bar in hand
      if (lt > tk) T().vein(ctx, COL6.x - 60, F(COL6, 'face')[1] - 70, { t: lt, s: 1.2 });
    },
  });

  // ====================================================================== 7
  const SP7 = { ...SP, x: 380, y: 1780, s: 1.08 }, MG7 = [760, 1186, 0.65];
  const KER = Array.from({ length: 9 }, (_, i) => [520 + i * 34 + (i % 2) * 6, 1262 - (i % 3) * 4]);
  S.scenes.push({
    id: 'test', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Spencer malah penasaran, lalu menaruh jagung di depannya.',
    say: 'Spenser malah penasaran, lalu menaruh jagung di depannya.',
    shots: (sc) => [{ t: 0, ...at(F(SP7, 'bust')), zoom: 1.3 }, { t: sc.wt('jagung') - 0.1, x: 620, y: 1260, zoom: 1.55 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('penasaran'), tj = sc.wt('jagung');
      lab(ctx, lt);
      R().magnetron(ctx, ...MG7, { t: lt, on: 1, r: 300 });
      const m = act(lt, [[0, { expr: 'neutral', armR: 0.3, tilt: 0 }], [tp - 0.1, { expr: 'smirk', armR: 1.2, tilt: 0.12, headScale: 1.12, _d: 0.14 }], [tj - 0.1, { expr: 'smile', armR: 2.2, tilt: 0, headScale: 1 }]]);
      char(ctx, { ...SP7, t: lt, ...m, look: 1 });
      if (lt > tp) T().emanata(ctx, SP7.x + 40, F(SP7, 'face')[1] - 190, '?', { q: seg(lt, tp, tp + 0.25), t: lt, s: 0.6 });
      KER.forEach(([x, y], i) => { const q = ease.outBack(seg(lt, tj - 0.05 + i * 0.04, tj + 0.25 + i * 0.04)); if (q > 0) R().popcorn(ctx, x, lerp(y - 80, y, q), 1, { pop: 0, t: lt }); });
      lbl(ctx, 'JAGUNG', 640, 1130, pop(lt, tj + 0.1), { size: 54, color: '#ffd23f' });
    },
  });

  // ====================================================================== 8
  const SP8 = { ...SP, x: 860, y: 1800, s: 0.95, flip: true }, MG8 = [330, 1180, 0.8];
  S.scenes.push({
    id: 'popcorn', trans: { type: 'cut' },
    text: 'Jagungnya meletus jadi *popcorn*.',
    shots: (sc) => [{ t: 0, x: 600, y: 1240, zoom: 1.35 }, { t: sc.wt('popcorn') - 0.1, x: 580, y: 1300, zoom: 1.05, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('meletus'), tp = sc.wt('popcorn');
      lab(ctx, lt);
      R().magnetron(ctx, ...MG8, { t: lt, on: 1, r: 420 });
      KER.forEach(([x, y], i) => {
        const t0 = tl - 0.05 + i * 0.07, q = seg(lt, t0, t0 + 0.7), dir = i % 2 ? 1 : -1;
        const px = x + dir * q * (60 + (i % 3) * 30), py = y - Math.sin(q * Math.PI) * (260 + (i % 4) * 60) + (q >= 1 ? 0 : 0);
        R().popcorn(ctx, px, py, lt > t0 ? 1.15 : 1, { pop: lt > t0 ? seg(lt, t0, t0 + 0.12) * 0.5 + 0.5 : 0, rot: q * 4 * dir, face: i % 3 === 0, expr: 'laugh', t: lt });
        if (lt > t0 && lt < t0 + 0.2) T().burst(ctx, x, y - 20, 34, { scale: 1, inner: false, color: '#fff8e6', n: 8 });
      });
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3 }], [tp - 0.1, { expr: 'laugh', armL: 2.6, armR: 2.6, jump: 40, laugh: true, _d: 0.12 }], [tp + 0.35, { jump: 0 }]]);
      char(ctx, { ...SP8, t: lt, ...m });
      lbl(ctx, 'POPCORN!', 560, 760, pop(lt, tp), { size: 96, color: '#ffd23f' });
    },
  });

  // ====================================================================== 9
  const COL9 = { ...COL, x: 820, y: 1790, s: 1.05, flip: true }, EGG = [600, 1268, 0.9], MG9 = [300, 1186, 0.7];
  S.scenes.push({
    id: 'egg', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Lalu dia mencoba telur.',
    shots: (sc) => [{ t: 0, x: 600, y: 1300, zoom: 1.15 }, { t: sc.wt('telur') - 0.1, x: 620, y: 1250, zoom: 1.65 }],
    draw(ctx, lt, p, sc) {
      const te = sc.wt('telur');
      lab(ctx, lt);
      R().magnetron(ctx, ...MG9, { t: lt, on: 1, r: 360 });
      const q = ease.outBack(seg(lt, te - 0.2, te + 0.15));
      if (q > 0) R().egg(ctx, EGG[0], lerp(EGG[1] - 120, EGG[1], q), EGG[2], { t: lt, wobble: seg(lt, te, te + 1.2), face: true, expr: lt > te + 0.3 ? 'scared' : 'worried' });
      const lean = ease.inOut(seg(lt, te, te + 0.8));
      char(ctx, { ...COL9, t: lt, expr: 'smile', lean: -0.18 * lean, eyeScale: 1 + 0.3 * lean, look: 1, armR: 0.8 });
      if (lt > te + 0.3) T().emanata(ctx, EGG[0] + 80, EGG[1] - 180, '?', { q: seg(lt, te + 0.3, te + 0.55), t: lt, s: 0.5 });
    },
  });

  // ====================================================================== 10
  const COL10 = { ...COL, x: 700, y: 1790, s: 1.1, flip: true }, SP10 = { ...SP, x: 230, y: 1790, s: 0.95 };
  S.scenes.push({
    id: 'boom', trans: { type: 'cut' },
    text: 'Telurnya meledak, konon tepat di wajah rekannya.',
    shots: (sc) => [{ t: 0, x: 600, y: 1260, zoom: 1.55 }, { t: sc.wt('wajah') - 0.1, ...at(F(COL10, 'face')), zoom: 1.7, shake: 0.4 }, { t: sc.wt('rekannya') + 0.15, x: 480, y: 1420, zoom: 1.05 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('meledak'), tw = sc.wt('wajah'), tk = sc.wt('konon');
      lab(ctx, lt);
      R().magnetron(ctx, ...MG9, { t: lt, on: 1, r: 360 });
      const leanK = act(lt, [[0, { lean: -0.18 }], [tb, { lean: 0.12, _d: 0.12 }]]);
      const ce = act(lt, [[0, { expr: 'smile', eyeScale: 1.3, headScale: 1 }], [tb - 0.02, { expr: 'shock', eyeScale: 1.6, headScale: 1.3, squash: 1.1, _d: 0.1 }], [tw + 0.4, { expr: 'cry', headScale: 1.2, squash: 0.95 }]]);
      const co = { ...COL10, t: lt, ...ce, lean: leanK.lean, armR: lt > tb ? 2.7 : 0.8, armL: lt > tb ? 2.4 : 0.3 };
      char(ctx, co);
      R().eggFace(ctx, co, seg(lt, tb + 0.08, tb + 0.2));
      R().egg(ctx, EGG[0], EGG[1], EGG[2], lt < tb ? { t: lt, wobble: 1, face: true, expr: 'scared' } : { t: lt, burst: seg(lt, tb, tb + 0.45) });
      char(ctx, { ...SP10, t: lt, expr: lt > tw ? 'laugh' : 'smile', laugh: lt > tw, armL: 0.3, armR: lt > tw ? -0.4 : 0.3 });
      stamp(ctx, 'KONON', 500, 1060, seg(lt, tk - 0.1, tk + 0.1), 0.12, 60);
    },
  });

  // ====================================================================== 11
  const MOL = [[650, 760, 1], [840, 1080, 0.85], [560, 1260, 0.9]];
  S.scenes.push({
    id: 'twist', trans: { type: 'push', dur: 0.32, focus: [540, 1000] },
    text: 'Ternyata, gelombang mikro dari magnetron menggetarkan air di dalam makanan sampai panas.',
    shots: (sc) => [{ t: 0, x: 540, y: 1010, zoom: 1.0, creep: 0.04 }, { t: sc.wt('panas') - 0.1, x: 640, y: 1000, zoom: 1.1, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('menggetarkan'), tp = sc.wt('panas'), v = seg(lt, tg - 0.1, tp + 0.2);
      ctx.fillStyle = '#12243c'; ctx.fillRect(-400, -400, 1880, 2700);
      for (let x = -400; x < 1500; x += 60) root.D.line(ctx, x, -400, x, 2300, 'rgba(120,170,230,.08)', 2);
      for (let y = -400; y < 2300; y += 60) root.D.line(ctx, -400, y, 1500, y, 'rgba(120,170,230,.08)', 2);
      R().magnetron(ctx, 170, 1010, 0.75, { t: lt, on: 1, waves: false });
      R().waves(ctx, 200, 1010, { t: lt, n: 6, r: 900, alpha: 0.7, a0: -0.75, a1: 0.75, color: '140,200,255' });
      MOL.forEach(([x, y, s], i) => {
        const sh = v * 26, dx = Math.sin(lt * 42 + i) * sh, dy = Math.cos(lt * 37 + i * 2) * sh * 0.7, rot = Math.sin(lt * 30 + i) * 0.35 * v;
        if (v > 0) { const g = ctx.createRadialGradient(x, y, 10, x, y, 220 * s); g.addColorStop(0, `rgba(255,90,60,${0.55 * v})`); g.addColorStop(1, 'rgba(255,90,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - 230 * s, y - 230 * s, 460 * s, 460 * s); }
        ctx.save(); ctx.translate(x + dx, y + dy); ctx.rotate(rot); ctx.scale(s, s);
        for (const a of [2.2, 0.94]) { root.D.line(ctx, 0, 0, Math.cos(a) * 110, Math.sin(a) * 110, root.D.INK, 10); root.D.ell(ctx, Math.cos(a) * 110, Math.sin(a) * 110, 46, 46); root.D.fs(ctx, '#f4f6f8', root.D.INK, 6); }
        root.D.ell(ctx, 0, 0, 82, 82); root.D.fs(ctx, lt > tp ? '#ff5a4a' : '#e0504a', root.D.INK, 7);
        const ex = lt > tp ? (i === 1 ? 'dizzy' : 'laugh') : v > 0.2 ? 'shock' : 'neutral';
        R().eyes(ctx, 0, -12, 16, ex, lt, 0, i); R().mouth(ctx, 0, 30, 40, ex, lt);
        ctx.restore();
      });
      if (lt < tp - 0.05) lbl(ctx, 'GELOMBANG MIKRO', 560, 430, pop(lt, sc.wt('gelombang')), { size: 64, color: '#9fd0ff' });
      lbl(ctx, 'AIR BERGETAR = PANAS', 580, 430, pop(lt, tp - 0.05), { size: 64, color: '#ffd23f' });
    },
  });

  // ====================================================================== 12
  const BOSS12 = { ...BOSS, x: 330, y: 1790, s: 1.1 };
  S.scenes.push({
    id: 'patent', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Raytheon langsung mematenkannya.',
    say: 'Reitiyon langsung mematenkannya.',
    shots: () => [{ t: 0, x: 540, y: 1290, zoom: 1.1, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mematenkannya');
      T().sunburst(ctx, 540, 1000, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      R().patent(ctx, 700, 980, 0.82, { open: seg(lt, 0, 0.45), rot: 0.04 });
      const m = act(lt, [[0, { expr: 'smirk', armR: 1.0 }], [tm - 0.15, { armR: 2.9, squash: 1.08, _d: 0.1 }], [tm, { armR: 1.6, expr: 'laugh', squash: 0.94, _d: 0.1 }], [tm + 0.25, { squash: 1 }]]);
      char(ctx, { ...BOSS12, t: lt, ...m, look: 1, shadow: false });
      stamp(ctx, 'DIPATENKAN', 610, 1150, seg(lt, tm - 0.05, tm + 0.12), -0.16, 56);
      if (lt > tm) { const [fx, fy] = F({ ...BOSS12, headScale: 1 }, 'face'); for (const sd of [-1, 1]) root.D.label(ctx, '$', fx + sd * 30, fy - 6, { size: 66, color: '#3fae4a', scale: pop(lt, tm + 0.1, 0.2) }); }
    },
  });

  // ====================================================================== 13
  const SP13 = { ...SP, x: 320, y: 1780, s: 1.05 }, RR = [680, 1780, 1.05];
  S.scenes.push({
    id: 'radarange', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Microwave pertama, Radarange, tingginya hampir 2 meter dan beratnya sekitar 340 kilo.',
    say: 'Maikrowef pertama, Radarenj, tingginya hampir dua meter dan beratnya sekitar tiga ratus empat puluh kilo.',
    shots: (sc) => [{ t: 0, x: 540, y: 1420, zoom: 1.05 }, { t: sc.wt('beratnya') - 0.1, x: 520, y: 1480, zoom: 1.15, shake: 0.35 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('radarange'), th = sc.wt('tingginya'), tb = sc.wt('beratnya');
      lab(ctx, lt, { bench: false });
      const d = ease.outBounce(seg(lt, tr - 0.2, tr + 0.35));
      if (d > 0) R().radarange(ctx, RR[0], lerp(500, RR[1], d), RR[2], { t: lt, on: lt > th ? 1 : 0 });
      if (d >= 1 && lt < tr + 0.6) T().dust(ctx, RR[0], RR[1], seg(lt, tr + 0.15, tr + 0.6), { s: 1.3 });
      const pushing = lt > tb - 0.1;
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3, look: 1 }], [th - 0.1, { expr: 'shock', headScale: 1.2, tilt: -0.2, eyeScale: 1.4, _d: 0.14 }], [tb - 0.1, { expr: 'scream', jaw: 1.3, headScale: 1.1, tilt: 0, armL: 1.6, armR: 1.6, lean: 0.25, _d: 0.14 }]]);
      char(ctx, { ...SP13, x: pushing ? 470 : SP13.x, t: lt, ...m, sweat: pushing ? 1 : 0, shake: pushing ? 0.5 : 0 });
      const hq = seg(lt, th - 0.05, th + 0.35);
      if (hq > 0) { const x = 860, y1 = RR[1], y0 = RR[1] - 440 * RR[2]; root.D.line(ctx, x, y1, x, lerp(y1, y0, ease.outCubic(hq)), '#ffd23f', 10); lbl(ctx, '± 1,8 M', 800, y0 - 60, pop(lt, th + 0.2), { size: 54, color: '#ffd23f' }); }
      lbl(ctx, '± 340 KG', 640, 1100, pop(lt, tb), { size: 84, color: '#ffffff' });
    },
  });

  // ====================================================================== 14
  const MOM14 = { ...MOM, x: 760, y: 1800, s: 1.05, flip: true }, MW14 = [370, 1282, 1.1];
  S.scenes.push({
    id: 'home', trans: { type: 'pull', dur: 0.3 },
    text: 'Sekarang, microwave ada di hampir setiap rumah.',
    say: 'Sekarang, maikrowef ada di hampir setiap rumah.',
    shots: (sc) => [{ t: 0, x: 550, y: 1320, zoom: 1.25 }, { t: sc.wt('rumah') - 0.1, x: 560, y: 1330, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('rumah');
      R().kitchen(ctx, { counter: 1300 });
      R().microwave(ctx, ...MW14, { t: lt, on: lt < tr ? 1 : 0, time: lt < tr ? '0:0' + Math.max(1, 9 - Math.floor(lt * 3)) : '0:00', ding: seg(lt, tr - 0.05, tr + 0.25),
        inside: (c, x, y) => { root.D.ell(c, x, y + 10, 60, 20); root.D.fs(c, '#ffffff', root.D.INK, 4); for (let k = 0; k < 4; k++) R().popcorn(c, x - 30 + k * 20, y - 6 - (k % 2) * 10, 0.6, { pop: 1 }); } });
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3 }], [tr - 0.05, { expr: 'laugh', armL: 2.6, armR: 2.6, jump: 40, _d: 0.12 }], [tr + 0.3, { jump: 0 }]]);
      char(ctx, { ...MOM14, t: lt, ...m, look: 1 });
    },
  });

  // ====================================================================== 15
  const SP15 = { ...SP, x: 420, y: 1810, s: 1.15 }, CH15 = { x: 800, y: 1660, s: 1.0 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Tapi penemunya, konon, cuma dapat bonus dua *dolar*.',
    shots: (sc) => [{ t: 0, x: 570, y: 1230, zoom: 1.12 }, { t: sc.wt('dolar') - 0.1, x: 580, y: 1200, zoom: 1.2, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bonus'), td = sc.wt('dolar');
      T().sunburst(ctx, 540, 1000, { t: lt, c1: '#ffd36a', c2: '#ffbf3a', spin: 0.2 });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, armL: 0.3 }], [tb - 0.1, { expr: 'laugh', armR: 2.8, armL: 0.3, jump: 30, _d: 0.14 }], [tb + 0.3, { jump: 0 }], [td - 0.05, { expr: 'cry', squash: 0.9, headScale: 1.15, armR: 2.3, _d: 0.2 }]]);
      char(ctx, { ...SP15, t: lt, ...m, shadow: false });
      const cq = pop(lt, tb - 0.05, 0.3);
      if (cq > 0) R().cheque(ctx, 560, 900, 0.75 * cq, { rot: -0.08 });
      if (lt > td) T().burst(ctx, 690, 860, 90, { text: '$2', size: 56, scale: pop(lt, td, 0.2), color: '#ffffff', textColor: '#c8243c' });
      ctx.beginPath(); ctx.rect(CH15.x - 120, CH15.y, 240, 150); root.D.fs(ctx, '#8a5a32', root.D.INK, 6); root.D.line(ctx, CH15.x - 120, CH15.y + 50, CH15.x + 120, CH15.y + 50, 'rgba(0,0,0,.2)', 5); // crate
      R().choco(ctx, { ...CH15, t: lt, expr: lt > td ? 'laugh' : 'smug', melt: 0.45, armL: lt > td ? 2.6 : 0.4, armR: lt > td ? 2.6 : 0.4, shadow: false });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'cokelat', type: 'zip' },
    { scene: 'hook', word: 'meleleh', type: 'slideDown', gain: 0.6 },
    { scene: 'who', word: 'percy', type: 'pop' },
    { scene: 'school', word: 'tidak', type: 'thump' },
    { scene: 'magnetron', word: 'magnetron', type: 'chime', gain: 0.5 },
    { scene: 'melt', word: 'meleleh', type: 'slideDown', gain: 0.6 },
    { scene: 'doubt', word: 'kesal', type: 'screech', dur: 0.35, gain: 0.3 },
    { scene: 'test', word: 'penasaran', type: 'slideUp', gain: 0.5 },
    { scene: 'test', word: 'jagung', type: 'pops', dur: 0.5, gain: 0.5 },
    { scene: 'popcorn', word: 'meletus', type: 'pops', dur: 1.0, gain: 0.7 },
    { scene: 'egg', word: 'telur', type: 'boing', gain: 0.5 },
    { scene: 'boom', word: 'meledak', type: 'bang', gain: 0.7 },
    { scene: 'boom', word: 'wajah', type: 'pop', gain: 0.6 },
    { scene: 'twist', word: 'menggetarkan', type: 'whoosh', gain: 0.5 },
    { scene: 'twist', word: 'panas', type: 'chime', gain: 0.5 },
    { scene: 'patent', word: 'mematenkannya', type: 'thump' },
    { scene: 'radarange', word: 'radarange', type: 'thump' },
    { scene: 'radarange', word: 'beratnya', type: 'clang', gain: 0.5 },
    { scene: 'home', word: 'rumah', type: 'chime', gain: 0.6 },
    { scene: 'punch', word: 'dolar', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', who: 'light', school: 'light', magnetron: 'light', melt: 'tense', doubt: 'light', test: 'light', popcorn: 'action', egg: 'tense', boom: 'action', twist: 'calm', patent: 'light', radarange: 'light', home: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
