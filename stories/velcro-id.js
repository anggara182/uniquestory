/* =========================================================================
 * stories/velcro-id.js — "Velcro Ditemukan Gara-gara Anjing Jalan-jalan"
 * Facts: 1941, Swiss engineer George de Mestral walked (hunting) in the Alps
 * with his dog; burdock burrs stuck to his trousers and the dog's fur. Under a
 * microscope: hundreds of tiny hooks catching loops. Roughly a decade of trials
 * (textile experts in Lyon were sceptical; cotton wore out; nylon worked).
 * Patented 1955, named from French velours (velvet) + crochet (hook). Fashion
 * reportedly found it cheap-looking ("konon"); NASA used it in the 1960s to
 * keep items from floating in spacecraft, then it spread everywhere.
 * Co-stars: the dog and the burrs. Framing via ENG.focus / dogF, `--guides` QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const AL = () => root.D.alps, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  // dog framing (same maths as D.alps.dogFocus; packs load after shots are built)
  const dogF = (o, part = 'body') => { const s = o.s || 1, d = o.flip ? -1 : 1; return part === 'head' ? [o.x + d * 110 * s, o.y - 250 * s] : [o.x + d * 30 * s, o.y - 170 * s]; };
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const GEORGE = { robe: '#3f5a7a', trim: '#c9a227', hat: 'alpine', mustache: true, seed: 151 };
  const GEORGE_IN = { robe: '#3f5a7a', trim: '#c9a227', mustache: true, tie: '#a8323e', seed: 151 };
  const EXPERT = { robe: '#5a3a4a', trim: '#2a1a20', hat: 'bowler', beard: true, glasses: true, seed: 152 };
  const DESIGNER = { robe: '#d86a9a', trim: '#ffffff', glasses: true, seed: 153 };
  const ASTRO = { robe: '#e8ecf2', trim: '#c8ccd4', hat: 'astro', seed: 154 };

  const S = {
    ...root.STYLE.base(),
    id: 'velcro-id', lang: 'id', title: 'Velcro Ditemukan Gara-gara Anjing Jalan-jalan',
    packs: ['light', 'toon', 'alps'], voMode: 'continuous', vo: root.VO && root.VO['velcro-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.22,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.22, tint: '40,60,40', shade: '#dfe8d8' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.bright };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const meadow = (ctx, lt, o = {}) => AL().meadow(ctx, { t: lt, ground: GY, ...o });
  /** burrs stuck on a character's trousers */
  const legBurrs = (ctx, o, n) => { const s = o.s || 1; for (let k = 0; k < n; k++) AL().spikyBall(ctx, o.x + (k % 2 ? 30 : -34) * s + (k > 1 ? 12 : 0) * s, o.y - (70 + k * 30) * s, 12 * s, AL().C.burr, AL().C.burrDark); };

  // ====================================================================== 1
  const D1 = { x: 620, y: 1720, s: 1.25, flip: true };
  S.scenes.push({
    id: 'hook',
    text: 'Perekat di sepatumu ditemukan gara-gara seekor *anjing*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.15 }, { t: sc.wt('anjing') - 0.12, ...at(dogF(D1, 'body')), zoom: 1.35, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('sepatumu'), ta = sc.wt('anjing');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#9fd6f2', c2: '#7fc4ea' });
      const op = ease.outBack(seg(lt, ts - 0.05, ts + 0.3));
      AL().shoe(ctx, 540, 1060, 1.15, { open: op });
      if (lt > ts && lt < ts + 0.6) T().burst(ctx, 380, 760, 90, { text: 'KRRRT!', size: 40, scale: pop(lt, ts, 0.2), rot: -0.2 });
      const q = ease.outBack(seg(lt, ta - 0.4, ta - 0.05));
      if (q > 0) {
        const d = { ...D1, x: lerp(1400, D1.x, q) };
        AL().dog(ctx, { ...d, t: lt, expr: lt > ta ? 'smug' : 'happy', burrs: 0.6, wag: true, squash: lt > ta && lt < ta + 0.3 ? 0.9 : 1 });
        if (lt > ta) T().emanata(ctx, dogF(d, 'head')[0], dogF(d, 'head')[1] - 160, '!', { q: seg(lt, ta, ta + 0.25), t: lt, s: 0.6 });
      }
    },
  });

  // ====================================================================== 2
  const G2 = { ...GEORGE, x: 360, y: 1760, s: 1.0 }, D2 = { x: 700, y: 1770, s: 0.72 };
  S.scenes.push({
    id: 'walk', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1941, insinyur Swiss George de Mestral mendaki Alpen bersama anjingnya.',
    say: 'Tahun 1941, insinyur Swiss Jorj de Mestral mendaki Alpen bersama anjingnya.',
    shots: (sc) => [{ t: 0, x: 540, y: 1420, zoom: 1.15 }, { t: sc.wt('george') - 0.1, x: 500, y: F(G2, 'bust')[1] + 60, zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      meadow(ctx, lt, { scroll: lt * 110 });
      char(ctx, { ...G2, t: lt, walk: true, expr: 'smile', armR: 0.5, look: 0.6 });
      AL().dog(ctx, { ...D2, t: lt, walk: true, expr: 'happy', wag: true });
      const q1 = pop(lt, sc.wt('1941') - 0.05), q2 = pop(lt, sc.wt('george') - 0.05);
      if (q1 > 0) root.D.label(ctx, 'SWISS · 1941', 540, 1120, { size: 66, color: '#ffffff', scale: q1, alpha: clamp(q1) });
      if (q2 > 0) root.D.label(ctx, 'GEORGE DE MESTRAL', 540, 1220, { size: 54, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 3
  const G3 = { ...GEORGE, x: 330, y: 1760, s: 0.98 }, D3 = { x: 650, y: 1770, s: 0.82 };
  S.scenes.push({
    id: 'burrs', trans: { type: 'cut' },
    text: 'Pulangnya, bulu anjing dan celananya penuh biji tanaman liar yang *nempel*.',
    shots: (sc) => [{ t: 0, x: 520, y: 1380, zoom: 1.1 }, { t: sc.wt('nempel') - 0.1, ...at(dogF(D3, 'body')), zoom: 1.45, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tn = sc.wt('nempel'), tb = sc.wt('biji');
      meadow(ctx, lt, { burdock: [150, 1560, 1.0] });
      const k = seg(lt, tb - 0.2, tn + 0.05); // burrs fly onto dog + trousers
      for (let i = 0; i < 8; i++) {
        const q = seg(k, i / 12, i / 12 + 0.45);
        if (q <= 0 || q >= 1) continue;
        const tx = i % 2 ? D3.x + (i * 12 - 50) : G3.x + (i % 3 - 1) * 30, ty = i % 2 ? D3.y - 160 : G3.y - 100;
        AL().spikyBall(ctx, lerp(170, tx, q), lerp(1260, ty, q) - Math.sin(q * Math.PI) * 220, 14, AL().C.burr, AL().C.burrDark);
      }
      const hit = lt > tn - 0.05;
      char(ctx, { ...G3, t: lt, expr: hit ? 'shock' : 'smile', eyeScale: hit ? 1.4 : 1, armL: hit ? 2.4 : 0.3, armR: hit ? 2.4 : 0.3, look: 0.5 });
      legBurrs(ctx, G3, Math.round(4 * clamp(k * 1.2)));
      AL().dog(ctx, { ...D3, t: lt, expr: hit ? 'shock' : 'happy', burrs: clamp(k * 1.1), shake: hit ? 0.5 : 0, jump: hit ? 30 * Math.abs(Math.sin(lt * 9)) : 0 });
      if (hit) T().emanata(ctx, dogF(D3, 'head')[0], dogF(D3, 'head')[1] - 150, '!?', { q: seg(lt, tn, tn + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 4
  const D4 = { x: 420, y: 1760, s: 1.05 }, G4 = { ...GEORGE, x: 840, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'pull', trans: { type: 'cut' },
    text: 'Susah sekali dicabut.',
    shots: () => [{ t: 0, x: 580, y: 1470, zoom: 1.18, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      meadow(ctx, lt, { chalet: false });
      AL().dog(ctx, { ...D4, t: lt, expr: 'grumpy', burrs: 0.7, shake: 0.4 });
      const a = 1.62, hx = G4.x - G4.s * (48 + Math.sin(a) * 128), hy = G4.y + G4.s * (-225 + Math.cos(a) * 128);
      const anchor = [D4.x + 30, D4.y - 222 * D4.s];
      const tug = 0.55 + 0.4 * Math.abs(Math.sin(lt * 5)); // pull … snap back … pull
      const bs = 0.7, dx = (hx - anchor[0]) * tug / bs, dy = (hy - anchor[1]) * tug / bs;
      AL().burr(ctx, { x: anchor[0], y: anchor[1], s: bs, t: lt, expr: 'laugh', stretch: [dx, dy] });
      char(ctx, { ...G4, t: lt, expr: 'scream', jaw: 1.2, armR: a, armL: 0.6, lean: -0.12 * tug, sweat: 1 });
    },
  });

  // ====================================================================== 5
  const G5 = { ...GEORGE_IN, x: 420, y: 1800, s: 1.15 };
  const desk = (ctx, y = 1560) => { ctx.beginPath(); ctx.rect(-100, y, 1280, 46); root.D.fs(ctx, '#8a5a32', root.D.INK, 6); ctx.fillStyle = '#5a3a20'; ctx.fillRect(-100, y + 46, 1280, 700); };
  S.scenes.push({
    id: 'micro', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Di bawah mikroskop, rahasianya terlihat:',
    shots: (sc) => [{ t: 0, x: 560, y: 1460, zoom: 1.35 }, { t: sc.wt('terlihat') - 0.1, ...at(F(G5, 'face')), zoom: 1.65 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('terlihat');
      AL().study(ctx, { t: lt, floor: 1300, desk: false });
      const m = act(lt, [[0, { expr: 'smirk', lean: 0.12, headScale: 1, eyeScale: 1 }], [tl - 0.1, { expr: 'shock', lean: -0.05, headScale: 1.3, eyeScale: 1.6, _d: 0.12 }]]);
      char(ctx, { ...G5, t: lt, ...m, armR: 1.4, armL: 1.2, look: 0.8 });
      desk(ctx, 1680);
      AL().microscope(ctx, 690, 1680, 1.0);
      AL().spikyBall(ctx, 770, 1666, 12, AL().C.burr, AL().C.burrDark);
      if (lt > tl) T().emanata(ctx, F(G5, 'face')[0] + 140, F(G5, 'face')[1] - 150, '!', { q: seg(lt, tl, tl + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 6
  S.scenes.push({
    id: 'hooks', trans: { type: 'push', dur: 0.3, focus: [540, 960] },
    text: 'ratusan kait kecil yang menyangkut di serat kain.',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kait'), tm = sc.wt('menyangkut');
      ctx.fillStyle = '#1c2230'; ctx.fillRect(-400, -400, 1880, 2700);
      AL().zoom(ctx, 540, 960, { t: lt, r: 400, catch: seg(lt, tm - 0.2, tm + 0.5) });
      AL().burr(ctx, { x: 840, y: 610, s: 0.8, t: lt, expr: lt > tm ? 'smug' : 'grin' });
      const q = pop(lt, tk - 0.05);
      if (q > 0) root.D.label(ctx, 'KAIT KECIL', 540, 470, { size: 76, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 7
  const G7 = { ...GEORGE_IN, x: 540, y: 1780, s: 1.15 };
  S.scenes.push({
    id: 'idea', trans: { type: 'pull', dur: 0.3 },
    text: 'Dia pun ingin menirunya.',
    shots: (sc) => [{ t: 0, ...at(F(G7, 'bust')), zoom: 1.3 }, { t: sc.wt('menirunya') - 0.1, ...at(F(G7, 'bust')), zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menirunya');
      AL().study(ctx, { t: lt, floor: 1300, desk: false });
      const m = act(lt, [[0, { expr: 'worried', armR: 1.2, tilt: 0.1 }], [tm - 0.1, { expr: 'smirk', armR: 2.6, tilt: -0.08, squash: 1.06, _d: 0.14 }]]);
      char(ctx, { ...G7, t: lt, ...m, look: 0.4 });
      const hx = G7.x + G7.s * (48 + Math.sin(m.armR) * 128), hy = G7.y + G7.s * (-225 + Math.cos(m.armR) * 128);
      AL().burr(ctx, { x: hx + 20, y: hy - 30, s: 0.45, t: lt, expr: 'grin' });
      const q = pop(lt, tm - 0.05);
      if (q > 0) { // light bulb
        const [fx, fy] = F(G7, 'face'); ctx.save(); ctx.translate(fx - 130, fy - 190); ctx.scale(q, q);
        root.D.ell(ctx, 0, 0, 46, 50); root.D.fs(ctx, '#ffe066', root.D.INK, 6); ctx.beginPath(); ctx.rect(-20, 44, 40, 30); root.D.fs(ctx, '#c8ccd4', root.D.INK, 4);
        for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.45; root.D.line(ctx, Math.cos(a) * 64, Math.sin(a) * 64, Math.cos(a) * 92, Math.sin(a) * 92, '#ffd23f', 7); }
        ctx.restore();
      }
    },
  });

  // ====================================================================== 8
  const E8 = { ...EXPERT, x: 250, y: 1760, s: 1.0 }, G8 = { ...GEORGE_IN, x: 830, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'doubt', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Ahli tekstil ragu. Hampir sepuluh tahun, katun terus gagal.',
    shots: (sc) => [{ t: 0, x: 540, y: 1360, zoom: 1.05 }, { t: sc.wt('gagal') - 0.1, x: 560, y: 1400, zoom: 1.2, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('ragu'), ts = sc.wt('sepuluh'), tg = sc.wt('gagal');
      AL().workshop(ctx, { t: lt, floor: 1300, table: [540, 1500] });
      const e = act(lt, [[0, { expr: 'neutral', tilt: 0 }], [tr - 0.1, { expr: 'sneer', tilt: 0.12, headScale: 1.1 }]]);
      char(ctx, { ...E8, t: lt, ...e, armR: 1.2, armL: 0.2, look: 0.8 });
      const sweat = lt > tg - 0.1;
      char(ctx, { ...G8, t: lt, expr: sweat ? 'cry' : 'worried', sweat: 1, armR: 1.3, armL: 0.3, look: 0.6, squash: sweat ? 0.92 : 1 });
      AL().strip(ctx, 540, 1440, 0.75, { open: 0.15 + 0.5 * Math.abs(Math.sin(lt * 3)), fray: seg(lt, ts, tg + 0.2), topColor: '#e8e0d0', color: '#d8ccb8' });
      if (lt > tr) T().burst(ctx, 250, 1060, 70, { text: '?', size: 60, scale: pop(lt, tr, 0.2), inner: false, color: '#ffffff', textColor: '#3f7fc4' });
      const yr = Math.round(lerp(1941, 1951, seg(lt, ts - 0.1, tg + 0.3)));
      if (lt > ts - 0.1) { ctx.beginPath(); ctx.roundRect(430, 760, 220, 90, 18); root.D.fs(ctx, '#1c1a20', '#1c1a20', 4); root.D.label(ctx, String(yr), 540, 806, { size: 58, color: '#ffd23f', stroke: false }); }
      root.D.label(ctx, 'LYON', 250, 940, { size: 46, color: '#ffffff', alpha: seg(lt, 0, 0.3) });
    },
  });

  // ====================================================================== 9
  const G9 = { ...GEORGE_IN, x: 760, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'nylon', trans: { type: 'cut' },
    text: 'Akhirnya, nilon *berhasil*.',
    shots: (sc) => [{ t: 0, x: 600, y: 1360, zoom: 1.15 }, { t: sc.wt('berhasil') - 0.1, x: 600, y: 1330, zoom: 1.05, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('berhasil');
      AL().workshop(ctx, { t: lt, floor: 1300, table: [440, 1520] });
      const op = lt < tb - 0.1 ? 0 : ease.outBack(seg(lt, tb - 0.1, tb + 0.15));
      AL().strip(ctx, 400, 1460, 0.8, { open: op * 0.9 });
      const m = act(lt, [[0, { expr: 'determined', armR: 1.5, armL: 1.3, jump: 0, squash: 1 }], [tb - 0.1, { expr: 'laugh', armR: 2.8, armL: 2.8, jump: 70, squash: 1.1, _d: 0.12 }], [tb + 0.35, { jump: 0, squash: 0.94 }]]);
      char(ctx, { ...G9, t: lt, ...m, laugh: lt > tb });
      if (lt > tb - 0.05) T().burst(ctx, 380, 1180, 110, { text: 'KRRRT!', size: 46, scale: pop(lt, tb - 0.05, 0.2), rot: -0.15 });
      if (lt > tb + 0.1) root.D.label(ctx, 'BERHASIL!', 540, 860, { size: 92, color: '#7ab048', scale: pop(lt, tb + 0.1), alpha: 1 });
    },
  });

  // ====================================================================== 10
  S.scenes.push({
    id: 'patent', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Tahun 1955 dia mematenkannya dengan nama Velcro, dari bahasa Prancis: beludru dan kait.',
    say: 'Tahun 1955 dia mematenkannya dengan nama Velkro, dari bahasa Prancis, beludru dan kait.',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mematenkannya'), tv = sc.wt('velcro'), tb = sc.wt('beludru');
      ctx.fillStyle = '#2f3a4a'; ctx.fillRect(-400, -400, 1880, 2700);
      AL().patent(ctx, 540, 960, 1.0, { open: seg(lt, 0, 0.45), title: 'PATEN', sub: '1955', stamp: lt > tm + 0.2 });
      const q1 = pop(lt, tv - 0.05), q2 = pop(lt, tb - 0.05);
      if (q1 > 0) root.D.label(ctx, 'VELOURS + CROCHET', 540, 400, { size: 62, color: '#ffffff', scale: q1, alpha: clamp(q1) });
      if (q2 > 0) root.D.label(ctx, 'BELUDRU + KAIT', 540, 480, { size: 52, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 11
  const DS = { ...DESIGNER, x: 300, y: 1780, s: 1.05 }, G11 = { ...GEORGE_IN, x: 800, y: 1780, s: 1.0, flip: true };
  S.scenes.push({
    id: 'fashion', trans: { type: 'pull', dur: 0.3 },
    text: 'Tapi konon, dunia mode menganggapnya murahan.',
    shots: (sc) => [{ t: 0, x: 550, y: 1380, zoom: 1.1 }, { t: sc.wt('murahan') - 0.1, x: 560, y: 1360, zoom: 1.2, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('murahan');
      AL().boutique(ctx, { t: lt, floor: 1300 });
      const d = act(lt, [[0, { expr: 'smile', armR: 1.6, tilt: 0 }], [tm - 0.1, { expr: 'sneer', armR: 2.2, tilt: 0.15, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...DS, t: lt, ...d, armL: 0.2, look: 0.8 });
      const hx = DS.x + DS.s * (48 + Math.sin(d.armR) * 128), hy = DS.y + DS.s * (-225 + Math.cos(d.armR) * 128);
      AL().strip(ctx, hx + 40, hy - 10, 0.25, { open: 0.3 });
      char(ctx, { ...G11, t: lt, expr: lt > tm ? 'cry' : 'smile', armR: 0.8, look: 0.8, squash: lt > tm ? 0.9 : 1 });
      if (lt > tm - 0.1) { // rubber stamp
        const k = seg(lt, tm - 0.1, tm + 0.1), s2 = lerp(2, 1, ease.outCubic(k));
        ctx.save(); ctx.translate(540, 940); ctx.rotate(-0.15); ctx.scale(s2, s2); ctx.globalAlpha = clamp(k * 2);
        ctx.beginPath(); ctx.roundRect(-280, -70, 560, 140, 16); ctx.lineWidth = 14; ctx.strokeStyle = '#d8333a'; ctx.stroke();
        root.D.label(ctx, 'MURAHAN', 0, 4, { size: 96, color: '#d8333a', stroke: false }); ctx.restore();
      }
    },
  });

  // ====================================================================== 12
  const AS = { ...ASTRO, x: 540, y: 1720, s: 1.2 };
  S.scenes.push({
    id: 'nasa', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Ternyata, yang tertarik malah NASA: supaya barang tidak melayang di pesawat luar angkasa.',
    say: 'Ternyata, yang tertarik malah Nasa, supaya barang tidak melayang di pesawat luar angkasa.',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.0 }, { t: sc.wt('tidak') - 0.1, x: 540, y: 1250, zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tn = sc.wt('nasa'), tt = sc.wt('tidak');
      AL().capsule(ctx, { t: lt });
      const st = ease.outBack(seg(lt, tt - 0.05, tt + 0.3));
      const items = [['pen', 300, 1180, 230, 1250], ['pack', 800, 1150, 850, 1250], ['book', 220, 760, 230, 1250], ['spoon', 860, 780, 850, 1250]];
      items.forEach(([k, x0, y0, x1, y1], i) => { const q = clamp(st - i * 0.05); AL().floaty(ctx, lerp(x0, x1 + (i > 1 ? (i === 2 ? -70 : 70) : 0), q), lerp(y0, y1 - 40, q), k, { t: lt, stick: q, s: 0.8 }); });
      const fl = Math.sin(lt * 1.6) * 30;
      char(ctx, { ...AS, t: lt, expr: lt > tt ? 'laugh' : 'smile', jump: 120 + fl, tilt: Math.sin(lt * 1.2) * 0.15, armL: 2.0 + Math.sin(lt * 2) * 0.3, armR: 1.8, shadow: false });
      const q = pop(lt, tn - 0.05);
      if (q > 0) root.D.label(ctx, '1960-AN', 540, 860, { size: 64, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 13
  const D13 = { x: 600, y: 1700, s: 1.15, flip: true };
  S.scenes.push({
    id: 'spread', trans: { type: 'cut' },
    text: 'Sejak itu, perekat ini ada di mana-mana.',
    shots: () => [{ t: 0, x: 540, y: 1250, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('perekat'), ta = sc.wt('ada'), tm = sc.wt('manamana');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const q1 = pop(lt, tp - 0.05), q2 = pop(lt, ta - 0.05), q3 = pop(lt, tm - 0.05);
      if (q1 > 0) AL().shoe(ctx, 290, 1060, 0.72 * q1, { open: Math.abs(Math.sin(lt * 3)) * 0.6 });
      if (q2 > 0) AL().bag(ctx, 820, 1110, 0.9 * q2, { open: Math.abs(Math.sin(lt * 3 + 1)) * 0.6 });
      if (q3 > 0) AL().jacket(ctx, 540, 820, 0.9 * q3);
      AL().dog(ctx, { ...D13, t: lt, expr: lt > tm ? 'proud' : 'smug', wag: true, burrs: 0.3, shadow: false });
    },
  });

  // ====================================================================== 14
  const D14 = { x: 660, y: 1760, s: 1.0, flip: true }, G14 = { ...GEORGE, x: 270, y: 1760, s: 0.92 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Semuanya berawal dari biji liar yang nempel di bulu seekor *anjing*.',
    shots: (sc) => [{ t: 0, x: 520, y: 1380, zoom: 1.05 }, { t: sc.wt('anjing') - 0.12, ...at(dogF(D14, 'body')), zoom: 1.35, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('anjing');
      meadow(ctx, lt, { burdock: [970, 1560, 0.8] });
      char(ctx, { ...G14, t: lt, expr: 'laugh', laugh: true, armL: -0.4, armR: -0.4 });
      legBurrs(ctx, G14, 3);
      const e = act(lt, [[0, { jump: 0, squash: 1 }], [ta - 0.12, { jump: 60, squash: 1.12, _d: 0.12 }], [ta + 0.25, { jump: 0, squash: 0.9 }], [ta + 0.4, { squash: 1 }]]);
      AL().dog(ctx, { ...D14, t: lt, expr: lt > ta - 0.12 ? 'proud' : 'happy', burrs: 1, medal: true, wag: true, ...e });
      const [hx, hy] = dogF(D14, 'head');
      AL().burr(ctx, { x: hx + 140, y: hy - 40 - (e.jump || 0), s: 0.45, t: lt, expr: 'laugh', seed: 3 });
      AL().burr(ctx, { x: D14.x + 150, y: D14.y - 330 - (e.jump || 0), s: 0.4, t: lt, expr: 'smug', seed: 5 });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'sepatumu', type: 'scratch', gain: 0.7 },
    { scene: 'hook', word: 'anjing', type: 'pop' },
    { scene: 'walk', at: 0.05, type: 'steps', sceneDur: true, gain: 0.5 },
    { scene: 'burrs', word: 'biji', type: 'pops', dur: 0.8, gain: 0.5 },
    { scene: 'burrs', word: 'nempel', type: 'boing', gain: 0.6 },
    { scene: 'pull', at: 0.1, type: 'boing', gain: 0.5 },
    { scene: 'micro', word: 'terlihat', type: 'chime', gain: 0.5 },
    { scene: 'idea', word: 'menirunya', type: 'pop' },
    { scene: 'doubt', word: 'gagal', type: 'slideDown', gain: 0.5 },
    { scene: 'nylon', word: 'berhasil', type: 'scratch', gain: 0.8 },
    { scene: 'nylon', word: 'berhasil', type: 'chime', offset: 0.2, gain: 0.5 },
    { scene: 'patent', word: 'mematenkannya', type: 'thump' },
    { scene: 'fashion', word: 'murahan', type: 'thump', gain: 0.7 },
    { scene: 'nasa', word: 'tidak', type: 'pops', dur: 0.6, gain: 0.5 },
    { scene: 'spread', word: 'perekat', type: 'pop', gain: 0.7 },
    { scene: 'spread', word: 'ada', type: 'pop', gain: 0.7 },
    { scene: 'spread', word: 'manamana', type: 'pop', gain: 0.7 },
    { scene: 'punch', word: 'anjing', type: 'boing', gain: 0.6 },
  ];
  S.music.mood = { hook: 'light', walk: 'light', burrs: 'action', pull: 'action', micro: 'calm', hooks: 'calm', idea: 'light', doubt: 'tense', nylon: 'action', patent: 'light', fashion: 'tense', nasa: 'light', spread: 'action', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
