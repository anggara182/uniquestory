/* =========================================================================
 * stories/pickles-id.js — "Anjing yang Menemukan Piala Dunia" (character-driven)
 * Facts (London, 1966): on 20 March, months before England hosted the World
 * Cup, the Jules Rimet Trophy was stolen from a stamp exhibition at Methodist
 * Central Hall, Westminster. A ransom demand followed and police arrested a man
 * in a sting, but the trophy wasn't recovered. On 27 March David Corbett walked
 * his dog Pickles in Beulah Hill, South London; Pickles sniffed out a parcel
 * wrapped in newspaper near a hedge — the trophy. Corbett was briefly treated
 * as a suspect. Pickles became a national hero (medal, a year's dog food, TV,
 * a film role). England won in July; Pickles was invited to the celebration
 * (konon licking the plates). Trophy drawn generic; no crests/likenesses.
 * Music: house track (STYLE.music.bright). Framing: ENG.focus / X.focus + --guides.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const X = () => root.D.sixties, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const dog = (ctx, o) => X().dog(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  const DF = (o, part = 'body') => { const s = o.s || 1, d = o.flip ? -1 : 1, sn = clamp(o.sniff || 0); return part === 'head' ? [o.x + d * lerp(110, 170, sn) * s, o.y - lerp(196, 70, sn) * s] : [o.x + d * 20 * s, o.y - 150 * s]; };

  const CORBETT = { robe: '#5a4a3a', trim: '#2a2a2a', hat: 'flatcap', tie: '#7a2a2a', seed: 201 };
  const BOBBY = { robe: '#1f2a44', trim: '#c9cdd6', hat: 'bobby', seed: 202 };
  const DET = { robe: '#7a7058', trim: '#3a3428', hat: 'trilby', mustache: true, tie: '#2a3a5a', seed: 203 };
  const THIEF = { robe: '#2f2f36', trim: '#1c1a20', hat: 'trilby', seed: 204 };
  const GENT = { robe: '#4a5a6a', trim: '#2a2a30', hat: 'bowler', mustache: true, tie: '#a8323e', seed: 205 };
  const PLAYER = (seed) => ({ robe: '#d22630', trim: '#ffffff', seed });

  const S = {
    ...root.STYLE.base(),
    id: 'pickles-id', lang: 'id', title: 'Anjing yang Menemukan Piala Dunia',
    packs: ['light', 'toon', 'sixties'], voMode: 'continuous', vo: root.VO && root.VO['pickles-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.22,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '50,40,70', shade: '#dcd4e4' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.music = { ...S.music, ...root.STYLE.music.bright };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const street = (ctx, lt, o = {}) => X().street(ctx, { t: lt, ground: GY, ...o });
  const gold = (ctx, lt, cx = 540, cy = 1100) => T().sunburst(ctx, cx, cy, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });

  // ====================================================================== 1
  const D1 = { x: 540, y: 1580, s: 1.3 };
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1966, trofi Piala Dunia dicuri, dan yang menemukannya justru seekor *anjing*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1170, zoom: 1.15 }, { t: sc.wt('anjing') - 0.12, ...at(DF(D1)), zoom: 1.3, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('dicuri'), ta = sc.wt('anjing');
      gold(ctx, lt, 540, 1150);
      const gone = ease.inCubic(seg(lt, td - 0.1, td + 0.35));
      if (gone < 1) { X().trophy(ctx, lerp(540, -420, gone), 1400, 1.4, { t: lt, glow: 1 - gone }); if (gone > 0) T().motion(ctx, lerp(560, -380, gone) + 200, 1220, { t: lt, dir: 1, len: 300, h: 360, color: 'rgba(120,70,0,.6)' }); }
      if (lt > td + 0.2 && lt < ta - 0.1) T().emanata(ctx, 540, 1100, '?!', { q: seg(lt, td + 0.2, td + 0.45), t: lt, s: 1.1 });
      const q = ease.outBack(seg(lt, ta - 0.3, ta + 0.05));
      if (q > 0) {
        dog(ctx, { ...D1, x: lerp(1400, D1.x, q), t: lt, expr: lt > ta ? 'proud' : 'happy', wag: true, run: q < 1 ? 1 : 0, squash: lt > ta && lt < ta + 0.3 ? 1.08 : 1 });
        if (lt > ta) T().burst(ctx, 820, 1050, 70, { scale: pop(lt, ta, 0.2), text: '!', size: 60, inner: false, color: '#ffffff' });
      }
    },
  });

  // ====================================================================== 2
  const B2 = { ...BOBBY, x: 860, y: 1760, s: 0.95, flip: true };
  S.scenes.push({
    id: 'stolen', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Beberapa bulan sebelum Inggris jadi tuan rumah, trofi itu lenyap dari sebuah pameran di London.',
    shots: (sc) => [{ t: 0, x: 620, y: 1330, zoom: 1.15 }, { t: sc.wt('lenyap') - 0.1, x: 650, y: 1380, zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('lenyap'), tp = sc.wt('pameran');
      const has = lt < tl - 0.05;
      X().hall(ctx, { t: lt, floor: 1320, case: [500, 1660, 0.9, { trophy: has, glow: has ? 0.7 : 0, open: has ? 0 : 0.25 }] });
      if (!has && lt - tl < 0.6) T().dust(ctx, 500, 1340, (lt - tl + 0.05) / 0.65, { s: 0.9, color: '240,230,200' });
      const m = act(lt, [[0, { expr: 'calm', headScale: 1, eyeScale: 1, jump: 0, squash: 1, armL: 0.1, armR: 0.1 }], [tl - 0.05, { expr: 'shock', headScale: 1.3, eyeScale: 1.6, jump: 50, squash: 1.1, armL: 2.6, armR: 2.6, _d: 0.12 }], [tl + 0.35, { jump: 0, squash: 0.94 }], [tl + 0.5, { squash: 1 }]]);
      char(ctx, { ...B2, t: lt, ...m });
      const q = pop(lt, tp - 0.05);
      if (q > 0) root.D.label(ctx, 'LONDON · MARET 1966', 600, 900, { size: 56, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 3
  const G3 = { ...GENT, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'panic', trans: { type: 'pull', dur: 0.3 },
    text: 'Seluruh negeri panik.',
    shots: (sc) => [{ t: 0, x: 540, y: 1110, zoom: 0.85 }, { t: sc.wt('panik') - 0.1, ...at(F(G3, 'bust')), zoom: 1.35, shake: 0.6 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('panik');
      street(ctx, lt, { car: 760 });
      const q = ease.outBack(seg(lt, 0, 0.45));
      X().paper(ctx, { x: 540, y: 820, s: 0.75 * q, rot: (1 - q) * 5 - 0.04, masthead: 'THE DAILY NEWS', headline: 'PIALA DUNIA DICURI!', picture: (c) => { X().trophy(c, 0, 0, 0.55, {}); root.D.label(c, '?', 150, -120, { size: 120, color: '#d22630' }); } });
      const sc2 = lt > tp - 0.1;
      for (const [x, sd, sd2] of [[200, 1, 301], [880, -1, 302]]) char(ctx, { ...GENT, robe: sd > 0 ? '#6a5a7a' : '#5a7a5a', hat: sd > 0 ? 'flatcap' : 'trilby', mustache: false, seed: sd2, x, y: 1720, s: 0.85, t: lt, flip: sd < 0, expr: sc2 ? 'panic' : 'worried', shake: sc2 ? 0.6 : 0, armL: sc2 ? 2.4 : 0.2, armR: sc2 ? 2.4 : 0.2 });
      const m = act(lt, [[0, { expr: 'worried', jaw: 1, headScale: 1, eyeScale: 1, armL: 0.3, armR: 0.3 }], [tp - 0.1, { expr: 'scream', jaw: 2.1, headScale: 1.3, eyeScale: 1.5, armL: 2.8, armR: 2.8, _d: 0.12 }]]);
      char(ctx, { ...G3, t: lt, ...m, shake: sc2 ? 0.8 : 0, jump: sc2 ? Math.abs(Math.sin(lt * 9)) * 40 : 0, sweat: sc2 ? 1 : 0 });
    },
  });

  // ====================================================================== 4
  const D4 = { ...DET, x: 400, y: 1760, s: 1.0 }, T4 = { ...THIEF, x: 700, y: 1760, s: 0.95, flip: true };
  S.scenes.push({
    id: 'ransom', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Ada surat tebusan, polisi pun menangkap seorang pria,',
    shots: (sc) => [{ t: 0, x: 540, y: 1140, zoom: 0.85 }, { t: sc.wt('menangkap') - 0.1, x: 550, y: 1450, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menangkap');
      X().office(ctx, { t: lt, floor: 1320 });
      X().note(ctx, 540, 860, 0.8 * ease.outBack(seg(lt, 0, 0.4)), { rot: -0.05 });
      const grab = lt > tm - 0.1;
      const d = act(lt, [[0, { expr: 'determined', armR: 0.3, lean: 0 }], [tm - 0.1, { expr: 'smirk', armR: 1.55, lean: 0.12, _d: 0.12 }]]);
      char(ctx, { ...D4, x: lerp(220, D4.x, ease.outCubic(seg(lt, tm - 0.5, tm - 0.1))), t: lt, ...d });
      char(ctx, { ...T4, t: lt, expr: grab ? 'panic' : 'smirk', eyeScale: grab ? 1.4 : 1, shake: grab ? 0.6 : 0, armL: grab ? 2.6 : 0.2, armR: grab ? 2.6 : 0.2, jump: grab ? 30 * Math.max(0, 1 - (lt - tm) * 3) : 0 });
      if (grab) T().burst(ctx, 560, 1300, 60, { scale: pop(lt, tm - 0.05, 0.2), text: 'TAP!', size: 34 });
    },
  });

  // ====================================================================== 5
  const D5 = { ...DET, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'notfound', trans: { type: 'cut' },
    text: 'tapi trofinya tetap tidak ketemu.',
    shots: (sc) => [{ t: 0, ...at(F(D5, 'bust')), zoom: 1.3 }, { t: sc.wt('ketemu') - 0.1, ...at(F(D5, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('ketemu');
      X().office(ctx, { t: lt, floor: 1320 });
      const scratch = Math.sin(lt * 14) * 0.15;
      char(ctx, { ...D5, t: lt, expr: lt > tk - 0.1 ? 'worried' : 'frown', armR: 2.85 + scratch, armL: 0.2, tilt: 0.12, sweat: lt > tk ? 1 : 0, headScale: lt > tk - 0.1 ? 1.15 : 1 });
      if (lt > tk - 0.1) T().emanata(ctx, 760, 1130, '?', { q: seg(lt, tk - 0.1, tk + 0.15), t: lt, s: 0.9 });
    },
  });

  // ====================================================================== 6
  const C6 = { ...CORBETT, x: 450, y: 1410, s: 0.95 }, P6 = { x: 730, y: 1420, s: 0.75 };
  S.scenes.push({
    id: 'walk', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Seminggu kemudian, David Corbett mengajak anjingnya, Pickles, jalan-jalan.',
    say: 'Seminggu kemudian, Deivid Korbet mengajak anjingnya, Pikels, jalan-jalan.',
    shots: (sc) => [{ t: 0, x: 580, y: 1250, zoom: 1.3 }, { t: sc.wt('pickles') - 0.1, x: 650, y: 1270, zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      const tdv = sc.wt('david'), tp = sc.wt('pickles');
      street(ctx, lt, { scroll: lt * 170, hedge: 900, phone: 1400, car: false });
      const s = C6.s, ar = 0.9;
      const hx = C6.x + s * (48 + Math.sin(ar) * 128), hy = C6.y + s * (-225 + Math.cos(ar) * 128);
      char(ctx, { ...C6, t: lt, walk: true, expr: 'smile', armR: ar, look: 1 });
      const cx = P6.x + 86 * P6.s, cy = P6.y - 172 * P6.s;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo((hx + cx) / 2, Math.max(hy, cy) + 40, cx, cy); ctx.lineWidth = 5; ctx.strokeStyle = '#7a2a2a'; ctx.stroke();
      dog(ctx, { ...P6, t: lt, walk: true, expr: lt > tp ? 'happy' : 'neutral', wag: true, look: 0.6 });
      const q1 = pop(lt, tdv - 0.05), q2 = pop(lt, tp - 0.05);
      if (q1 > 0) root.D.label(ctx, 'DAVID CORBETT', C6.x + 80, 1000, { size: 46, color: '#ffffff', scale: q1, alpha: clamp(q1) });
      if (q2 > 0) root.D.label(ctx, 'PICKLES', P6.x + 40, 1120, { size: 58, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 7
  const P7 = { x: 560, y: 1440, s: 1.1 };
  S.scenes.push({
    id: 'sniff', trans: { type: 'push', dur: 0.3, focus: [600, 1300] },
    text: 'Pickles mengendus sesuatu di dekat semak-semak:',
    say: 'Pikels mengendus sesuatu di dekat semak-semak:',
    shots: (sc) => [{ t: 0, x: 600, y: 1290, zoom: 1.3 }, { t: sc.wt('semaksemak') - 0.1, x: 700, y: 1330, zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const te = sc.wt('mengendus');
      street(ctx, lt, { hedge: 380, hedgeW: 900, phone: false, car: false, lampX: 120 });
      const sn = lt > te - 0.1 ? 0.75 + Math.sin(lt * 10) * 0.25 : 0.2;
      dog(ctx, { ...P7, t: lt, sniff: sn, expr: 'sniff', wag: true });
      if (lt > te) { for (let k = 0; k < 3; k++) { const q = (lt * 1.5 + k / 3) % 1; root.D.label(ctx, '~', DF({ ...P7, sniff: sn }, 'head')[0] + 40 + q * 60, DF({ ...P7, sniff: sn }, 'head')[1] - 40 - q * 80, { size: 40, color: 'rgba(28,26,32,.6)', stroke: false, alpha: 1 - q }); } }
      T().emanata(ctx, 640, 1080, '?', { q: seg(lt, te, te + 0.3), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 8
  const P8 = { x: 840, y: 1480, s: 1.0, flip: true };
  S.scenes.push({
    id: 'parcel', trans: { type: 'cut' },
    text: 'sebuah bungkusan koran.',
    shots: () => [{ t: 0, x: 600, y: 1280, zoom: 1.25, creep: 0.06 }],
    draw(ctx, lt, p, sc) {
      street(ctx, lt, { hedge: 100, hedgeW: 1100, phone: false, car: false, lampX: -300 });
      X().parcel(ctx, 470, 1460, 1.15, { open: 0, t: lt });
      const paw = Math.max(0, Math.sin(lt * 9));
      dog(ctx, { ...P8, t: lt, sniff: 0.6 + paw * 0.2, expr: 'happy', wag: true, squash: 1 + paw * 0.04 });
      T().emanata(ctx, 470, 1060, '!', { q: seg(lt, 0.1, 0.35), t: lt, s: 0.9 });
    },
  });

  // ====================================================================== 9
  const C9 = { ...CORBETT, x: 300, y: 1700, s: 1.0 };
  S.scenes.push({
    id: 'open', trans: { type: 'cut' },
    text: 'Ternyata isinya trofi Piala Dunia!',
    shots: (sc) => [{ t: 0, x: 500, y: 1300, zoom: 1.1 }, { t: sc.wt('trofi') - 0.1, x: 560, y: 1260, zoom: 1.0, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('trofi');
      if (lt > tt - 0.1) gold(ctx, lt, 680, 1200); else street(ctx, lt, { hedge: 100, hedgeW: 1100, phone: false, car: false, lampX: -300 });
      const op = ease.outCubic(seg(lt, 0.1, tt));
      X().parcel(ctx, 700, 1600, 1.2, { open: op, t: lt });
      const m = act(lt, [[0, { expr: 'smile', headScale: 1, eyeScale: 1, jaw: 1, armL: 0.2, armR: 1.4 }], [tt - 0.1, { expr: 'shock', headScale: 1.4, eyeScale: 1.7, jaw: 2, armL: 2.7, armR: 2.7, jump: 40, _d: 0.12 }], [tt + 0.4, { jump: 0 }]]);
      char(ctx, { ...C9, t: lt, ...m, look: 1, shadow: lt < tt - 0.1 });
      dog(ctx, { x: 920, y: 1760, s: 0.8, flip: true, t: lt, expr: lt > tt ? 'proud' : 'happy', wag: true, jump: lt > tt ? Math.abs(Math.sin(lt * 8)) * 30 : 0 });
    },
  });

  // ====================================================================== 10
  const C10 = { ...CORBETT, x: 660, y: 1760, s: 1.0, flip: true }, D10 = { ...DET, x: 300, y: 1760, s: 1.0 };
  S.scenes.push({
    id: 'suspect', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Polisi malah sempat mencurigai Corbett.',
    say: 'Polisi malah sempat mencurigai Korbet.',
    shots: (sc) => [{ t: 0, x: 540, y: 1430, zoom: 1.1 }, { t: sc.wt('mencurigai') - 0.1, ...at(F(C10, 'bust')), zoom: 1.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mencurigai');
      X().office(ctx, { t: lt, floor: 1320 });
      const sus = lt > tm - 0.1;
      char(ctx, { ...D10, t: lt, expr: sus ? 'sneer' : 'frown', armR: sus ? 1.8 : 0.3, point: 1, lean: sus ? 0.08 : 0 });
      char(ctx, { ...C10, t: lt, expr: sus ? 'panic' : 'worried', eyeScale: sus ? 1.4 : 1, sweat: 1, shake: sus ? 0.4 : 0, armL: sus ? 2.5 : 0.3, armR: sus ? 2.5 : 0.3 });
      dog(ctx, { x: 900, y: 1790, s: 0.7, flip: true, t: lt, expr: sus ? 'angry' : 'neutral', shake: sus ? 0.3 : 0 });
      const q = pop(lt, tm - 0.05);
      if (q > 0) root.D.label(ctx, 'TERSANGKA?', 660, 1050, { size: 70, color: '#d22630', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 11
  const P11 = { x: 520, y: 1640, s: 1.4 };
  S.scenes.push({
    id: 'hero', trans: { type: 'pull', dur: 0.3 },
    text: 'Tapi Pickles jadi pahlawan nasional:',
    say: 'Tapi Pikels jadi pahlawan nasional:',
    shots: () => [{ t: 0, ...at(DF(P11)), zoom: 1.25, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('pahlawan');
      gold(ctx, lt, 540, 1250);
      const m = act(lt, [[0, { squash: 1, jump: 0 }], [th - 0.1, { squash: 1.12, jump: 60, _d: 0.12 }], [th + 0.3, { jump: 0, squash: 0.94 }], [th + 0.45, { squash: 1 }]]);
      dog(ctx, { ...P11, t: lt, expr: lt > th ? 'proud' : 'happy', wag: true, medal: lt > th - 0.1, ...m });
      const q = pop(lt, th - 0.05);
      if (q > 0) root.D.label(ctx, 'PAHLAWAN NASIONAL', 540, 1060, { size: 64, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 12
  const P12 = { x: 520, y: 1680, s: 1.4 };
  S.scenes.push({
    id: 'rewards', trans: { type: 'cut' },
    text: 'dapat medali, makanan anjing setahun penuh, sampai main film.',
    shots: () => [{ t: 0, x: 540, y: 1360, zoom: 1.05, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tme = sc.wt('medali'), tma = sc.wt('makanan'), tf = sc.wt('film');
      T().sunburst(ctx, 540, 1250, { t: lt, c1: '#8fd0ff', c2: '#6fb8f0' });
      const dropQ = ease.outBounce(seg(lt, tma - 0.15, tma + 0.35));
      if (dropQ > 0) X().crate(ctx, 250, lerp(400, 1760, dropQ), 0.9, {});
      const fq = pop(lt, tf - 0.1);
      if (fq > 0) X().clapper(ctx, 840, 1180, 0.8 * fq, { open: Math.abs(Math.sin(lt * 6)) });
      dog(ctx, { ...P12, t: lt, expr: lt > tma ? 'lick' : 'happy', tongue: true, wag: true, medal: true, jump: lt > tme && lt < tme + 0.4 ? 40 * Math.sin((lt - tme) / 0.4 * Math.PI) : 0 });
      if (lt > tme - 0.05 && lt < tme + 0.5) T().burst(ctx, 640, 1460, 50, { scale: pop(lt, tme - 0.05, 0.2), inner: false, color: '#ffffff' });
    },
  });

  // ====================================================================== 13
  S.scenes.push({
    id: 'win', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Juli itu, Inggris juara dunia.',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 1.0 }, { t: sc.wt('juara') - 0.1, x: 540, y: 1230, zoom: 1.1, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('juara');
      const cheer = lt > tj - 0.1;
      X().stadium(ctx, { t: lt, horizon: 1050, cheer, confetti: cheer ? 1 : 0 });
      for (const [x, sd, k] of [[250, 1, 401], [830, -1, 402]]) char(ctx, { ...PLAYER(k), x, y: 1760, s: 0.9, t: lt + k, flip: sd < 0, expr: cheer ? 'laugh' : 'smile', laugh: cheer, armL: cheer ? 2.7 : 0.3, armR: cheer ? 2.7 : 0.3, jump: cheer ? Math.abs(Math.sin(lt * 7 + k)) * 50 : 0 });
      const lift = cheer ? Math.abs(Math.sin(lt * 5)) * 20 : 0;
      char(ctx, { ...PLAYER(403), x: 540, y: 1720, s: 1.0, t: lt, expr: cheer ? 'laugh' : 'smile', armL: cheer ? 2.95 : 1.2, armR: cheer ? 2.95 : 1.2, jump: lift });
      X().trophy(ctx, 540, lerp(1420, 1345, ease.outBack(seg(lt, tj - 0.15, tj + 0.2))) - lift, 0.7, { t: lt, glow: cheer ? 1 : 0.3 });
      const q = pop(lt, 0.05);
      if (q > 0) root.D.label(ctx, 'JULI 1966', 540, 760, { size: 70, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 14
  S.scenes.push({
    id: 'party', trans: { type: 'pull', dur: 0.3 },
    text: 'Pickles ikut diundang ke pesta kemenangan, konon sambil menjilati piring.',
    say: 'Pikels ikut diundang ke pesta kemenangan, konon sambil menjilati piring.',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 1.05 }, { t: sc.wt('menjilati') - 0.1, x: 560, y: 1330, zoom: 1.4 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('menjilati');
      X().banquet(ctx, { t: lt, table: false });
      for (const [x, k] of [[220, 411], [860, 412]]) char(ctx, { ...PLAYER(k), x, y: 1560, s: 0.85, t: lt + k, flip: x > 540, expr: 'laugh', laugh: true, armL: -0.4, armR: -0.4 });
      X().table(ctx, 1560, { lick: lt > tj + 0.4 ? 2 : -1 });
      const licking = lt > tj - 0.1;
      dog(ctx, { x: 420, y: 1540, s: 0.85, t: lt, sniff: licking ? 0.7 : 0, expr: licking ? 'lick' : 'happy', wag: true, medal: true });
      if (licking) T().emanata(ctx, 640, 1200, '♥', { q: seg(lt, tj, tj + 0.25), t: lt, s: 0.6, color: '#e8343c' });
    },
  });

  // ====================================================================== 15
  const P15 = { x: 470, y: 1500, s: 1.2 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Bintang terbesar Piala Dunia itu bukan pemain bola, tapi seekor *anjing*.',
    shots: (sc) => [{ t: 0, x: 560, y: 1250, zoom: 1.0 }, { t: sc.wt('anjing') - 0.12, ...at(DF(P15, 'head')), zoom: 1.45, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('anjing'), tb = sc.wt('bukan');
      gold(ctx, lt, 540, 1150);
      ctx.beginPath(); ctx.rect(250, 1500, 520, 300); root.D.fs(ctx, '#2f5fa8', root.D.INK, 7);
      root.D.label(ctx, '1', 510, 1650, { size: 150, color: '#ffd23f' });
      X().trophy(ctx, 690, 1500, 0.85, { t: lt, glow: 1 });
      // a footballer slides in on "bukan" and gets shrugged off
      const pq = ease.outBack(seg(lt, tb - 0.3, tb + 0.05));
      if (pq > 0 && lt < ta) char(ctx, { ...PLAYER(421), x: lerp(1300, 950, pq), y: 1840, s: 0.8, t: lt, flip: true, expr: 'smirk', armR: 2.4 });
      const m = act(lt, [[0, { expr: 'proud', squash: 1, jump: 0 }], [ta - 0.12, { expr: 'wink', squash: 1.1, jump: 50, _d: 0.12 }], [ta + 0.3, { jump: 0, squash: 0.95 }]]);
      dog(ctx, { ...P15, t: lt, wag: true, medal: true, ...m });
      if (lt > ta) T().burst(ctx, 720, 1100, 60, { scale: pop(lt, ta, 0.2), text: '♥', size: 50, color: '#ffffff', textColor: '#e8343c' });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'dicuri', type: 'zip' },
    { scene: 'hook', word: 'anjing', type: 'pop' },
    { scene: 'stolen', word: 'lenyap', type: 'slideDown', gain: 0.6 },
    { scene: 'panic', word: 'panik', type: 'screech', dur: 0.4, gain: 0.3 },
    { scene: 'ransom', word: 'menangkap', type: 'thump' },
    { scene: 'notfound', word: 'ketemu', type: 'boing', gain: 0.5 },
    { scene: 'walk', at: 0.1, type: 'steps', sceneDur: true, gain: 0.5 },
    { scene: 'sniff', word: 'mengendus', type: 'pop', gain: 0.5 },
    { scene: 'parcel', at: 0.1, type: 'brush', dur: 0.5, gain: 0.6 },
    { scene: 'open', word: 'trofi', type: 'chime', gain: 0.7 },
    { scene: 'suspect', word: 'mencurigai', type: 'slideUp', gain: 0.5 },
    { scene: 'hero', word: 'pahlawan', type: 'gong', gain: 0.5 },
    { scene: 'rewards', word: 'medali', type: 'pop' },
    { scene: 'rewards', word: 'makanan', type: 'thump', gain: 0.7 },
    { scene: 'rewards', word: 'film', type: 'click' },
    { scene: 'win', word: 'juara', type: 'chatter', dur: 1.4, gain: 0.5 },
    { scene: 'win', word: 'juara', type: 'pops', dur: 0.8, gain: 0.4 },
    { scene: 'party', word: 'menjilati', type: 'pop', gain: 0.4 },
    { scene: 'punch', word: 'anjing', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', stolen: 'tense', panic: 'action', ransom: 'tense', notfound: 'tense', walk: 'light', sniff: 'light', parcel: 'light', open: 'action', suspect: 'tense', hero: 'action', rewards: 'light', win: 'action', party: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
