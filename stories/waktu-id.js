/* =========================================================================
 * stories/waktu-id.js — "Penjual Waktu" (3D, ~95 s) · set simpang (London street, Greenwich zone, Jakarta)
 * Facts: John Henry Belville (1795–1856) started selling Greenwich Mean Time in London in 1836 with about 200
 * clients: he set his chronometer at the Royal Observatory, Greenwich, then visited clients so they could set their
 * clocks by it. After his death in 1856 his widow Maria ran the service until she retired in 1892 (in her eighties);
 * their daughter Ruth Belville (1854–1943) carried it on from 1892 until 1940. Each Monday she went to Greenwich,
 * had tea with the porter, checked the chronometer against the Observatory's standard clock and got a certificate
 * (Royal Museums Greenwich). Clients were mostly watch- and clockmakers and firms, paying an annual fee (about
 * £4 a year, Wikipedia) for a weekly visit; ~50 customers when she retired. The watch: a John Arnold pocket
 * chronometer (No. 485/786) she called "Arnold", made for the Duke of Sussex (Science Museum Group record); the Duke
 * reportedly rejected it, saying it looked like a bedpan (Wikipedia, after D. Rooney) — told as "katanya".
 * 1908: St John Wynne, director of the Standard Time Company (telegraph time signal), attacked her in a speech as
 * out of date and implied she used her femininity to win business; The Times printed it, reporters besieged her,
 * and the publicity increased her business — she called it free advertising. She retired in 1940 aged 85/86
 * ("delapan puluhan"). The watch is in the Clockmakers' Museum.
 * Sources: Wikipedia "Ruth Belville"; Royal Museums Greenwich ("Ruth Belville: the Greenwich Time Lady");
 * Science Museum blog + collection record co8557880; IanVisits ("The woman who could sell Time").
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const S = {
    ...root.STYLE.base(), id: 'waktu-id', lang: 'id', title: 'Penjual Waktu',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['waktu-id'],
    world3d: { set: 'simpang', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#faktaunik', '#sejarah', '#london', '#greenwich', '#jam'],
      caption: 'Jam di HP kamu gratis. Dulu di London, ada nenek yang hidup dari JUALAN WAKTU ⏱️\n\nRuth Belville, 1892–1940: tiap Senin nyocokin arloji "Arnold" di Observatorium Greenwich, terus keliling London jual jam yang tepat ke tukang jam. Langganan tahunan.\n\nKalau waktu bisa dibeli, kamu mau beli berapa jam? 👇\n\n#faktaunik #sejarah #london #greenwich #jam #kisahnyata #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.curious }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });

  const LK = {
    KAMU: { robe: '#e8823a', outfit: 'tee', hat: 'helm', bottom: '#3a5a8a' },
    RUTH: { robe: '#2e2a3e', outfit: 'dress', hair: 'bun', hairColor: '#d8d4cc', glasses: true },
    PORTER: { robe: '#1e2a3a', outfit: 'uniform', hat: 'guard', bottom: '#1e2a3a', mustache: true, mustacheColor: '#d8d4cc' },
    TUKANG: { robe: '#5a4a3a', outfit: 'shirt', hat: 'bowler', bottom: '#3a3028', glasses: true, mustache: true, mustacheColor: '#4a3a2a' },
    ISTRI: { robe: '#7a2a3a', outfit: 'dress', hat: 'bonnet' },
    JOHN: { robe: '#2a2a34', outfit: 'suit', hat: 'tophat', bottom: '#2a2a34', mustache: true, mustacheColor: '#8a8a86', tie: true },
    MARIA: { robe: '#3a2a4a', outfit: 'dress', hat: 'bonnet' },
    DUKE: { robe: '#5a2a6a', outfit: 'robe', hat: 'tophat', bottom: '#2a2a34', mustache: true, mustacheColor: '#6a4a2a' },
    WYNNE: { robe: '#1a1a22', outfit: 'suit', hat: 'tophat', bottom: '#1a1a22', mustache: true, mustacheColor: '#1a1418', tie: true },
    WARTAWAN: [{ robe: '#5a4a3a', outfit: 'suit', hat: 'bowler', bottom: '#3a3028' }, { robe: '#3a4a5a', outfit: 'shirt', hat: 'worker', bottom: '#2a2a30', stubble: true }, { robe: '#4a3a2a', outfit: 'suit', hat: 'bowler', bottom: '#2a2a30', glasses: true }],
    KLIEN: [{ robe: '#2a2a34', outfit: 'suit', hat: 'tophat', bottom: '#2a2a34', tie: true }, { robe: '#5a4a3a', outfit: 'shirt', hat: 'bowler', bottom: '#3a3028', mustache: true, mustacheColor: '#2a2022' }, { robe: '#3a4a5a', outfit: 'suit', hat: 'bowler', bottom: '#2a2a30', glasses: true }, { robe: '#8a7a5a', outfit: 'shirt', hat: 'worker', bottom: '#4a3a2a' }],
  };
  const hsh = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const JX = 300, KB = { x: JX - 9.2 - hsh(9) * 0.4, z: 0.9 + 3 * 1.25 };
  const OX = -300, OZ = 0;
  const ease = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
  const pop = (sc, lt, w, d = 0.05, f = 0.25, n) => { const a = clamp((lt - sc.wt(w, n) + d) / f); return a <= 0 ? 0.001 : a < 1 ? 1 + Math.sin(a * Math.PI) * 0.25 : 1; };
  const popT = (lt, t0, f = 0.25) => { const a = clamp((lt - t0) / f); return a <= 0 ? 0.001 : a < 1 ? 1 + Math.sin(a * Math.PI) * 0.25 : 1; };
  const out = (sc, lt, w, f = 0.2, n) => 1 - clamp((lt - sc.wt(w, n)) / f) * 0.999;
  const chapter = (ctx, lt, kick, title, dur = 1.4) => { const a = ease(lt / 0.25) * (1 - ease((lt - dur) / 0.25)); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 30); root.C3D.panel(ctx, 160, 760, 760, 220, { a }); ctx.globalAlpha = a; root.C3D.kicker(ctx, 540, 830, kick, 'gold', 'center'); ctx.font = '800 72px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(title, 540, 925); ctx.restore(); };
  const flash = (ctx, lt, t0, col = '255,244,214') => { const e = lt - t0; if (e < 0 || e > 0.6) return; ctx.save(); ctx.fillStyle = `rgba(${col},${0.85 * (1 - e / 0.6)})`; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); };
  const board = (W, key, text, pos, s, o = {}) => W.prop(key, (L) => L.R.papan(text, { w: o.w || 1.7, h: o.h || 0.46, posts: false, bg: o.bg || '#f2ecd8', fg: o.fg || '#2a2622', font: o.font || 'bold 56px Georgia, serif' }), { pos, rot: [0, o.ry || 0, 0], scale: s });
  const YEL = { bg: '#f2d24a', fg: '#1a1a20', font: 'bold 60px Arial' }, RED = { bg: '#c8242a', fg: '#ffffff', font: 'bold 60px Arial' }, NAVY = { bg: '#1a2a4a', fg: '#f2d24a', font: 'bold 60px Georgia, serif' };
  // giant Arnold (personified pocket chronometer); scale 1 ≈ 2.1 m tall
  const arnold = (W, key, pos, s, o = {}, ry = 0) => { const a = W.prop(key, (L) => L.WK.arloji(), { pos, rot: [0, ry, o.tilt || 0], scale: s }); a.userData.set({ h: o.h ?? 10.15, eyes: o.eyes ?? 0, look: o.look ?? 0, brow: o.brow ?? 0 }); return a; };
  const ruth = (W, x, z, o = {}, opt = {}) => W.actor('ruth', LK.RUTH, x, z, { expr: 'smile', ...o }, { h: 1.56, dir: [0, -1], ...opt });
  // the watchmaker's shop on the south pavement of Bridge St (shop front at z = 8.6, faces −z)
  const SHX = -20;
  const shop = (W) => { W.prop('rak', (L) => L.WK.rakJam(2), { pos: [SHX - 0.6, 0.03, 8.35], rot: [0, Math.PI, 0], scale: 0.9 }); board(W, 'shopSign', 'WATCH & CLOCK MAKER', [SHX - 0.3, 3.55, 8.45], 1, { w: 3.4, h: 0.42, ry: Math.PI, bg: '#1a2a3a', fg: '#e8c86a', font: 'bold 46px Georgia, serif' }); };

  // ---------------------------------------------------------------- 1. hook (Jakarta, today)
  sc3({ id: 'hook', text: 'Jam di HP kamu itu *gratis*.',
    world(W, lt, tg, sc, cam) { W.preset('jkt', lt, tg, { skip: [3] });
      W.actor('kamu', LK.KAMU, KB.x - 0.15, KB.z, { noLegs: true, expr: lt < sc.wt('gratis') ? 'calm' : 'smug', hold: 'hp', armR: 1.5, armL: 0.9, look: 0.3 }, { h: 1.5, y: 0.6, res: 640, dir: [0.4, 1] });
      W.lampu({ r: 1, n: 45 - Math.floor(lt * 1.2) });
      W.prop('hp', (L) => L.WK.hpJam('07:41'), { pos: [KB.x + 1.3, 0.02, KB.z - 1.6], rot: [0, -0.35, 0], scale: pop(sc, lt, 'HP', 0.1, 0.35) * 1.1 });
      board(W, 'gratis', 'GRATIS', [KB.x + 1.3, 3.75, KB.z - 1.5], pop(sc, lt, 'gratis'), { ...YEL, w: 1.5, h: 0.5, ry: -0.35, font: 'bold 80px Arial' });
      W.focus(JX - 8, 3, 16);
      const A = { x: KB.x + 0.5, z: KB.z - 0.6, y: 0, h: 2.6, size: 3.8, az: -30, el: 10, mm: 45 };
      W.cam(cam, [W.shot({ t: 0, ...A, size: 3.4 }), W.shot({ t: sc.dur, ...A, size: 4.2 })], lt); } });

  // ---------------------------------------------------------------- 2. London: the old lady who sells time
  sc3({ id: 'london', text: 'Dulu di London, ada nenek yang hidup dari jualan jam. Bukan jam tangan. Jamnya. *Waktunya*.',
    world(W, lt, tg, sc, cam) { W.speed(0.9); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(true, false);
      const x0 = -6, wk = Math.min(lt, sc.wt('Bukan')) * 0.55;
      ruth(W, x0 + wk, 6.4, { walk: lt < sc.wt('Bukan'), hold: 'sign', signText: 'JUAL|WAKTU', signUp: lt > sc.wt('jualan') ? 30 : 0, armR: 0.62, armL: 0.62, expr: lt > sc.wt('Waktunya') ? 'smug' : 'smile' }, { dir: [1, -0.2] });
      board(W, 'ldn', 'LONDON', [0, 5.2, 8.4], pop(sc, lt, 'London'), { ...NAVY, w: 2.6, h: 0.6, ry: Math.PI });
      board(W, 'jt', '⌚ ✗', [x0 + wk + 1.2, 2.6, 6.2], pop(sc, lt, 'tangan') * out(sc, lt, 'Jamnya'), { ...RED, w: 0.9, h: 0.5, ry: Math.PI, font: 'bold 70px Arial' });
      const xa = x0 + Math.min(sc.wt('Bukan'), sc.dur) * 0.55;
      arnold(W, 'arn', [xa + 1.6, 0.03, 6.9], pop(sc, lt, 'Waktunya', 0.1, 0.35) * 0.95, { brow: 0.6, look: -0.6 }, Math.PI + 0.25);
      W.focus(x0 + 2, 6, 14);
      const A = { x: x0 + 0.8, z: 6.4, y: 0, h: 1.6, size: 3.2, az: 138, el: 10, mm: 50 }, B = { x: xa + 0.8, z: 6.6, y: 0, h: 2.2, size: 3.9, az: 145, el: 10, mm: 50 };
      W.cam(cam, [W.shot({ t: 0, ...A, size: 4.4, lift: 0.8 }), W.shot({ t: sc.wt('nenek') - 0.1, ...A }), W.shot({ t: sc.wt('Bukan') - 0.2, ...A, x: xa }), W.shot({ t: sc.wt('Waktunya') - 0.4, ...B }), W.shot({ t: sc.dur, ...B, size: 4.1 })], lt); } });

  // ---------------------------------------------------------------- 3. Ruth + Arnold
  sc3({ id: 'ruth', text: 'Kenalin, Ruth Belville. Modalnya cuma satu: arloji saku tua. Namanya… Arnold. Iya. Arlojinya punya *nama*.',
    world(W, lt, tg, sc, cam) { W.speed(0.8); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(true, false);
      const RX = -2.3, RZ = 6.3;
      ruth(W, RX, RZ, { expr: lt > sc.wt('nama') ? 'laugh' : 'smile', anim: [{ t: 0, a: 'wave' }, { t: sc.wt('Modalnya'), a: 'present' }, { t: sc.wt('Arnold') - 0.1, a: 'pointUp' }, { t: sc.wt('nama'), a: 'laughBig' }], say: lt > sc.wt('Arnold') && lt < sc.wt('Arlojinya') ? 'Salam, Arnold!' : undefined }, { dir: [0.3, -1] });
      const ap = clamp((lt - sc.wt('arloji') + 0.1) / 0.5), wake = lt > sc.wt('Arnold');
      arnold(W, 'arn', [RX + 1.6, 0.03, RZ + 0.5], (ap <= 0 ? 0.001 : 0.25 + ease(ap) * 0.65) * pop(sc, lt, 'Arnold', 0, 0.3), { eyes: wake ? 0 : 1, brow: lt > sc.wt('nama') ? 1 : 0, look: wake ? -0.8 : 0 }, Math.PI + 0.2);
      board(W, 'nm', 'RUTH BELVILLE', [RX, 2.35, RZ - 0.05], pop(sc, lt, 'Ruth') * out(sc, lt, 'Modalnya'), { ...NAVY, w: 1.8, h: 0.4, ry: Math.PI, font: 'bold 50px Georgia, serif' });
      board(W, 'an', '“ARNOLD”', [RX + 1.6, 2.65, RZ + 0.45], pop(sc, lt, 'Arnold'), { ...YEL, w: 1.6, h: 0.42, ry: Math.PI + 0.2 });
      W.focus(RX, RZ, 14);
      const A = { x: RX + 0.5, z: RZ, y: 0, h: 1.6, size: 2.9, az: 215, el: 10, mm: 50 }, B = { x: RX + 0.9, z: RZ, y: 0, h: 2.6, size: 3.8, az: 205, el: 9, mm: 50 };
      W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('arloji') - 0.3, ...A, size: 3.0 }), W.shot({ t: sc.wt('Namanya') + 0.1, ...B }), W.shot({ t: sc.dur, ...B, size: 3.5 })], lt); } });

  // ---------------------------------------------------------------- 4. Greenwich every Monday
  sc3({ id: 'greenwich', text: 'Tiap Senin pagi, Ruth jalan ke Observatorium Greenwich. Ngeteh dulu sama penjaga. Terus Arnold dicocokin sama jam paling akurat se-Inggris. Dapet *sertifikat*.',
    world(W, lt, tg, sc, cam) { W.preset('obs', lt, tg); W.ramai('padat');
      const tA = sc.wt('Ngeteh') - 0.2, walkIn = clamp(lt / Math.max(0.5, tA)), rx = OX + 3.6 - (1 - ease(walkIn)) * 4, rz = OZ - 1.2 + (1 - ease(walkIn)) * 2.6;
      const tea = lt > tA && lt < sc.wt('Terus');
      W.prop('teh', (L) => L.WK.mejaTeh(), { pos: [OX + 2.9, 0.03, OZ - 2.2] });
      ruth(W, rx, rz, { walk: walkIn < 1, expr: tea ? 'smile' : lt > sc.wt('sertifikat') ? 'laugh' : 'calm', anim: tea ? 'drink' : lt > sc.wt('sertifikat') ? 'proud' : undefined, hold: lt > sc.wt('sertifikat') ? 'sign' : undefined, signText: 'SERTIFIKAT|AKURAT ✓', signUp: 30, armR: 0.62, armL: 0.62 }, { dir: [-0.6, -1] });
      W.actor('porter', LK.PORTER, OX + 2.1, OZ - 2.9, { expr: 'smile', anim: tea ? 'drink' : [{ t: 0, a: 'wave' }, { t: sc.wt('Terus'), a: 'handsBack' }], say: tea && lt < sc.wt('Ngeteh') + 1.2 ? 'Teh, Nona?' : undefined }, { h: 1.7, dir: [0.6, 1] });
      const sync = lt > sc.wt('dicocokin') - 0.3;
      arnold(W, 'arn', [OX - 4.3, 0.03, OZ - 2.5], popT(lt, sc.wt('Arnold') - 0.2) * 0.85, { h: 9 + (sync ? 0 : 0.37) * (1 - clamp((lt - sc.wt('dicocokin')) / 0.8)), look: -1, brow: sync ? 0.6 : 0 }, 0.15);
      W.prop('j24', (L) => L.WK.jam24(), { pos: [OX - 6.3, 0.02, OZ - 3.85], scale: 1.001 }).userData.set({ h: 9 + lt / 3600 });
      board(W, 'senin', 'SENIN · 09.00', [OX + 3.0, 3.0, OZ - 3.7], pop(sc, lt, 'Senin') * out(sc, lt, 'Ngeteh'), { ...YEL, w: 1.9, h: 0.45 });
      board(W, 'rog', 'ROYAL OBSERVATORY', [OX, 3.45, OZ - 4.4], pop(sc, lt, 'Observatorium'), { ...NAVY, w: 3.2, h: 0.5, font: 'bold 52px Georgia, serif' });
      board(W, 'pas', '= PAS ✓', [OX - 5.3, 3.55, OZ - 3.0], pop(sc, lt, 'akurat'), { bg: '#1a8a3a', fg: '#ffffff', font: 'bold 60px Arial', w: 1.4, h: 0.45 });
      W.focus(OX, OZ, 16);
      const A = { x: OX + 2.4, z: OZ - 1.6, y: 0, h: 3.6, size: 6.0, az: -14, el: 9, mm: 45 }, B = { x: OX + 2.7, z: OZ - 2.4, y: 0, h: 1.7, size: 3.0, az: -10, el: 10, mm: 50 }, C = { x: OX - 5.3, z: OZ - 3.0, y: 0, h: 3.3, size: 4.8, az: 6, el: 9, mm: 45 }, D = { x: OX - 1.0, z: OZ - 2.0, y: 0, h: 3.2, size: 6.6, az: 4, el: 9, mm: 45 };
      W.cam(cam, [W.shot({ t: 0, ...A, size: 9.5, lift: 3 }), W.shot({ t: tA - 0.4, ...A }), W.shot({ t: tA + 0.5, ...B }), W.shot({ t: sc.wt('Terus') - 0.1, ...B }), W.shot({ t: sc.wt('Arnold') + 0.5, ...C }), W.shot({ t: sc.wt('Dapet') - 0.3, ...C }), W.shot({ t: sc.wt('sertifikat') + 0.3, ...D }), W.shot({ t: sc.dur, ...D, size: 6.2 })], lt); } });

  // ---------------------------------------------------------------- 5. door to door
  sc3({ id: 'keliling', text: 'Abis itu, keliling London. Ketok pintu tukang jam. Mau beli jam berapa? Mereka ngintip Arnold, nyamain jam toko. Bayar tahunan. *Langganan*.',
    world(W, lt, tg, sc, cam) { W.speed(0.8); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(true, false); shop(W);
      const tK = sc.wt('Ketok'), walk = lt < tK - 0.2, rx = SHX + 2.6 - Math.min(lt, tK - 0.2) * 0.75;
      ruth(W, rx, 7.4, { walk, expr: lt > sc.wt('Langganan') ? 'smug' : 'smile', anim: walk ? undefined : [{ t: 0, a: 'idle' }, { t: tK, a: 'push' }, { t: sc.wt('Mau') - 0.1, a: 'explain' }, { t: sc.wt('Mereka'), a: 'present' }, { t: sc.wt('Langganan'), a: 'thumbsUp' }], say: lt > sc.wt('Mau') - 0.1 && lt < sc.wt('Mereka') + 0.3 ? 'Beli jam berapa?' : undefined }, { dir: [-1, 0.2] });
      const tk = lt > sc.wt('jam') + 0.2;
      W.actor('tukang', LK.TUKANG, SHX - 0.9, 7.7, { expr: lt < sc.wt('ngintip') ? 'calm' : lt < sc.wt('Bayar') ? 'shock' : 'smile', anim: !tk ? 'scratchHead' : [{ t: 0, a: 'idle' }, { t: sc.wt('ngintip'), a: 'lookAround' }, { t: sc.wt('nyamain'), a: 'checkWatch' }, { t: sc.wt('Bayar'), a: 'rubHands' }], say: lt > sc.wt('Bayar') && lt < sc.wt('Langganan') + 0.2 ? '£ setahun!' : undefined }, { h: 1.68, dir: [1, -0.4] });
      arnold(W, 'arn', [rx + 1.0, 0.03, 7.7], 0.55, { h: 10.15, look: 0.7, brow: lt > sc.wt('Langganan') ? 1 : 0 }, Math.PI - 0.15);
      board(W, 'lg', 'LANGGANAN ✓', [SHX + 0.4, 2.7, 7.2], pop(sc, lt, 'Langganan'), { ...RED, w: 2.1, h: 0.48, ry: Math.PI });
      board(W, 'thn', 'BAYAR / TAHUN', [SHX - 0.9, 2.45, 7.6], pop(sc, lt, 'tahunan') * out(sc, lt, 'Langganan'), { ...YEL, w: 1.8, h: 0.42, ry: Math.PI, font: 'bold 52px Arial' });
      W.focus(SHX, 7, 14);
      const A = { x: SHX + 1.2, z: 7.2, y: 0, h: 2.2, size: 4.4, az: 205, el: 10, mm: 45 }, B = { x: SHX + 0.5, z: 7.5, y: 0, h: 1.7, size: 4.0, az: 188, el: 10, mm: 50 };
      W.cam(cam, [W.shot({ t: 0, ...A, x: SHX + 3.2, size: 6.0, lift: 1.5 }), W.shot({ t: tK - 0.3, ...A }), W.shot({ t: sc.wt('Mereka') - 0.2, ...B }), W.shot({ t: sc.dur, ...B, size: 3.8 })], lt); } });

  // ---------------------------------------------------------------- 6. "Netflix"
  sc3({ id: 'netflix', text: 'Kayak Netflix. Tapi filmnya cuma satu judul: jarum… *jalan*.',
    world(W, lt, tg, sc, cam) { W.speed(0.8); W.preset('jalan', lt, tg, { n: 12 }); W.sigShow(false); W.lanes(true, false); shop(W);
      const AX = SHX - 0.2, AZ = 6.0, go = lt > sc.wt('jalan') - 0.05;
      arnold(W, 'arn', [AX, 0.03, AZ], 0.95, { h: 10.15 + (go ? (lt - sc.wt('jalan')) * 0.25 : 0), look: 0, brow: go ? 1 : 0 }, Math.PI);
      W.prop('flix', (L) => L.R.papan('JAMFLIX', { w: 2.0, h: 0.5, posts: false, bg: '#0e0e10', fg: '#e5091a', font: 'bold 86px Arial' }), { pos: [AX, 2.55, AZ - 0.05], rot: [0, Math.PI, 0], scale: pop(sc, lt, 'Netflix') });
      board(W, 'jdl', '1 JUDUL · 24 JAM', [AX, 2.18, AZ - 0.08], pop(sc, lt, 'judul'), { bg: '#0e0e10', fg: '#ffffff', font: 'bold 50px Arial', w: 2.0, h: 0.32, ry: Math.PI });
      [['tukang', LK.TUKANG, AX - 1.25], ['istri', LK.ISTRI, AX + 1.25]].forEach(([id, lk, x], i) => W.actor(id, lk, x, AZ - 1.6, { expr: go ? (i ? 'laugh' : 'shock') : 'calm', anim: go ? (i ? 'clap' : 'startle') : 'sit', animT0: go ? sc.wt('jalan') : undefined, sit: !go, back: true }, { h: 1.66, dir: [0, 1] }));
      W.prop('kursi1', (L) => L.L5.kursiRotan(), { pos: [AX - 1.25, 0.03, AZ - 1.7], rot: [0, Math.PI, 0] }); W.prop('kursi2', (L) => L.L5.kursiRotan(), { pos: [AX + 1.25, 0.03, AZ - 1.7], rot: [0, Math.PI, 0] });
      W.focus(AX, AZ, 12);
      const A = { x: AX, z: AZ - 0.8, y: 0, h: 2.6, size: 4.8, az: 180, el: 14, mm: 45 };
      W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('jarum') - 0.1, ...A, size: 4.2 }), W.shot({ t: sc.dur, ...A, size: 4.0 })], lt); } });

  // ---------------------------------------------------------------- 7. family business (north pavement, Great George St corner)
  sc3({ id: 'keluarga', text: 'Bisnis ini dimulai bapaknya, John, tahun delapan belas tiga puluh enam. Pelanggannya dua ratus. Bapaknya meninggal, ibunya nerusin. Ibunya pensiun, Ruth nerusin. Warisan keluarga? *Detik*.',
    world(W, lt, tg, sc, cam) { W.speed(0.8); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(false, true);
      const P1 = [16, -6.2], P2 = [18.2, -6.9], P3 = [20.4, -7.4];
      const dJ = lt > sc.wt('meninggal'), rM = lt > sc.wt('pensiun');
      if (!dJ) W.actor('john', LK.JOHN, P1[0], P1[1], { expr: lt > sc.wt('Pelanggannya') ? 'laugh' : 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('Pelanggannya'), a: 'proud' }] }, { h: 1.74, dir: [0.4, 1] });
      W.prop('nisan', (L) => L.WK.nisan('JOHN|1856'), { pos: [P1[0], 0.03, P1[1]], scale: pop(sc, lt, 'meninggal') });
      W.actor('maria', LK.MARIA, P2[0], P2[1] + (rM ? -0.2 : 0), { expr: rM ? 'smile' : lt > sc.wt('ibunya') ? 'determined' : 'worried', anim: rM ? 'stretch' : [{ t: 0, a: 'idle' }, { t: sc.wt('ibunya'), a: 'handsHips' }], say: rM && lt < sc.wt('Ruth') + 0.3 ? 'Pensiun ah~' : undefined }, { h: 1.6, dir: [0, 1] });
      ruth(W, P3[0], P3[1], { expr: lt > sc.wt('Detik') ? 'smug' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Ruth') - 0.1, a: 'salute' }, { t: sc.wt('Warisan'), a: 'present' }] }, { dir: [-0.3, 1] });
      // Arnold is handed down along the line (small → hops to the next holder)
      const k = lt < sc.wt('ibunya') ? 0 : lt < sc.wt('Ruth') ? 1 : 2, hop = (t0) => { const e = lt - t0; return e > 0 && e < 0.5 ? Math.sin(e / 0.5 * Math.PI) * 0.6 : 0; };
      const HX = [P1, P2, P3][k], big = lt > sc.wt('Detik') - 0.2;
      arnold(W, 'arn', [HX[0] + 0.7, 0.03 + hop(sc.wt('ibunya')) + hop(sc.wt('Ruth')), HX[1] + 0.3], big ? 0.95 * popT(lt, sc.wt('Detik') - 0.2) : 0.42, { h: 10 + lt * 0.02, look: -0.5, brow: big ? 1 : 0 }, 0.2);
      board(W, 'y36', '1836', [P1[0], 2.15, P1[1]], pop(sc, lt, 'tahun') * out(sc, lt, 'meninggal', 0.3), YEL);
      board(W, 'k200', '200 PELANGGAN', [P1[0] + 0.9, 2.55, P1[1] - 0.3], pop(sc, lt, 'dua') * out(sc, lt, 'Bapaknya', 0.3, 1), { ...NAVY, w: 2.3, h: 0.45, font: 'bold 52px Arial' });
      board(W, 'y56', '1856', [P2[0], 2.05, P2[1]], pop(sc, lt, 'ibunya') * out(sc, lt, 'pensiun'), YEL);
      board(W, 'y92', '1892', [P3[0], 2.05, P3[1]], pop(sc, lt, 'Ruth') * out(sc, lt, 'Warisan'), YEL);
      board(W, 'dtk', '⏱ DETIK', [P3[0] - 1.0, 2.9, P3[1] + 0.4], pop(sc, lt, 'Detik'), { ...RED, w: 1.7, h: 0.5 });
      W.focus(18, -7, 14);
      const A = { x: P1[0] + 0.4, z: P1[1], y: 0, h: 1.8, size: 3.4, az: -20, el: 10, mm: 50 }, B = { x: P2[0] + 0.1, z: P2[1], y: 0, h: 1.7, size: 3.6, az: -15, el: 10, mm: 50 }, C = { x: 18.4, z: -6.8, y: 0, h: 2.4, size: 5.2, az: -8, el: 10, mm: 45 };
      W.cam(cam, [W.shot({ t: 0, ...A, size: 3.0 }), W.shot({ t: sc.wt('Bapaknya') - 0.4, ...A }), W.shot({ t: sc.wt('ibunya') + 0.2, ...B }), W.shot({ t: sc.wt('Ruth') - 0.5, ...B }), W.shot({ t: sc.wt('Ruth') + 0.6, ...C }), W.shot({ t: sc.dur, ...C, size: 4.8 })], lt); },
    overlay(ctx, lt, p, sc) { chapter(ctx, lt, 'BAB 2', 'BISNIS KELUARGA'); } });

  // ---------------------------------------------------------------- 8. the Duke and the bedpan
  sc3({ id: 'pispot', text: 'Dan Arnold bukan arloji kaleng-kaleng. Aslinya dibikin buat Duke of Sussex. Ditolak. Katanya mirip… *pispot*.',
    world(W, lt, tg, sc, cam) { W.halt(true); W.lanes(false, true); W.preset('jalan', lt, tg, { n: 12 }); W.sigShow(false);
      const DX = -10.5, DZ = 4.0, rej = lt > sc.wt('Ditolak') - 0.1;
      W.actor('duke', LK.DUKE, DX, DZ, { expr: rej ? (lt > sc.wt('pispot') ? 'sneer' : 'frown') : 'smile', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Duke') - 0.2, a: 'present' }, { t: sc.wt('Ditolak') - 0.1, a: 'headShake' }, { t: sc.wt('mirip'), a: 'point' }], say: lt > sc.wt('pispot') - 0.1 ? 'Mirip pispot!' : rej ? 'Nggak mau.' : undefined, sayLeft: 'topR' }, { h: 1.74, dir: [1, 0.3] });
      arnold(W, 'arn', [DX - 0.6, 0.03, DZ - 1.3], 0.9, { h: 10.15, look: -0.8, brow: rej ? -1 : 0.8, eyes: lt > sc.wt('pispot') ? 0.5 : 0, tilt: lt > sc.wt('pispot') ? 0.08 : 0 }, Math.PI / 2 + 0.2);
      W.prop('pot', (L) => L.WK.pispot(), { pos: [DX - 1.3, 0.03, DZ - 2.6], rot: [0, 0.4, 0], scale: pop(sc, lt, 'pispot', 0.05, 0.3) * 3.6 });
      board(W, 'dk', 'DUKE OF SUSSEX', [DX, 2.35, DZ], pop(sc, lt, 'Duke') * out(sc, lt, 'Katanya'), { ...NAVY, w: 2.2, h: 0.42, ry: Math.PI / 2, font: 'bold 50px Georgia, serif' });
      board(W, 'tlk', 'DITOLAK', [DX - 0.6, 2.55, DZ - 1.3], pop(sc, lt, 'Ditolak') * out(sc, lt, 'pispot'), { ...RED, w: 1.5, h: 0.45, ry: Math.PI / 2 });
      board(W, 'kl', 'BUKAN KALENG-KALENG', [DX - 0.6, 2.55, DZ - 1.3], pop(sc, lt, 'kaleng') * out(sc, lt, 'Aslinya'), { ...YEL, w: 2.6, h: 0.45, ry: Math.PI / 2, font: 'bold 50px Arial' });
      W.focus(DX + 1, DZ, 14);
      const A = { x: DX - 0.3, z: DZ - 0.7, y: 0, h: 2.4, size: 3.8, az: 100, el: 10, mm: 50 }, B = { x: DX, z: DZ - 0.2, y: 0, h: 1.8, size: 3.2, az: 105, el: 10, mm: 50 }, C = { x: DX - 0.6, z: DZ - 1.3, y: 0, h: 2.4, size: 4.8, az: 98, el: 10, mm: 45 };
      W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('Aslinya') - 0.3, ...A }), W.shot({ t: sc.wt('Duke') + 0.3, ...B }), W.shot({ t: sc.wt('Katanya') - 0.2, ...B }), W.shot({ t: sc.wt('pispot') - 0.1, ...C }), W.shot({ t: sc.dur, ...C, size: 4.6 })], lt); },
    overlay(ctx, lt, p, sc) { chapter(ctx, lt, 'FUN FACT', 'ARNOLD KW SULTAN', 1.2); } });

  // ---------------------------------------------------------------- 9. the rival (sinetron)
  sc3({ id: 'musuh', text: 'Sembilan belas nol delapan. Muncul musuh. Namanya Wynne, bos perusahaan sinyal waktu lewat telegraf. Dia pidato: cara Ruth itu kuno. Malah nyindir, Ruth jualan modal pesona *cewek*.',
    world(W, lt, tg, sc, cam) { W.time('night'); W.traffic(false); W.preset('jalan', lt, tg, { n: 12 }); W.sigShow(false);
      const PX = -1.5, PZ = -1.0;
      W.prop('pod', (L) => L.L5.podium('STANDARD TIME CO.'), { pos: [PX, 0.03, PZ + 0.75], rot: [0, 0.15, 0] });
      W.actor('wynne', LK.WYNNE, PX, PZ, { expr: lt > sc.wt('nyindir') ? 'sneer' : lt > sc.wt('Muncul') ? 'smug' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Namanya'), a: 'rubHands' }, { t: sc.wt('pidato'), a: 'callOut' }, { t: sc.wt('kuno'), a: 'point' }, { t: sc.wt('nyindir'), a: 'shrug' }], say: lt > sc.wt('kuno') - 0.1 && lt < sc.wt('Malah') + 0.2 ? 'KUNO!' : undefined }, { h: 1.76, dir: [0.15, 1] });
      W.prop('tel', (L) => L.WK.kotakTelegraf(), { pos: [PX + 1.6, 0.03, PZ - 0.6], rot: [0, -0.2, 0] });
      W.prop('tiangT', (L) => L.P.tiang(7), { pos: [PX - 2.2, 0, PZ - 1.4] });
      const CR = [[-1.6, 1.7], [1.7, 1.5], [-2.2, 0.5], [2.3, 0.4], [-1.1, -0.6], [1.3, -0.8], [-2.6, 2.6]];
      CR.forEach(([x, z], i) => W.actor('crowd' + i, LK.KLIEN[i % 4], PX + x, PZ + z, { expr: lt > sc.wt('cewek') ? (i % 2 ? 'shock' : 'angry') : i % 3 ? 'calm' : 'talk', anim: lt > sc.wt('cewek') ? (i % 2 ? 'recoil' : 'facepalm') : i % 2 ? 'armsCrossed' : 'nod', animT0: sc.wt('cewek') + hsh(i) * 0.3, back: false }, { h: 1.6 + hsh(i * 3) * 0.12, dir: [-(x) * 0.2, -1] }));
      board(W, 'y08', '1908', [PX + 2.6, 2.9, PZ - 0.4], pop(sc, lt, 'Sembilan') * out(sc, lt, 'Namanya'), YEL);
      board(W, 'wn', 'WYNNE · STANDARD TIME CO.', [PX, 3.0, PZ - 0.3], pop(sc, lt, 'Wynne') * out(sc, lt, 'Dia'), { ...NAVY, w: 3.2, h: 0.42, font: 'bold 46px Georgia, serif' });
      W.fx((fx) => { if (lt < sc.wt('cewek')) return; for (let q = 0; q < 40; q++) { const ag = ((lt - sc.wt('cewek')) * 0.8 + q / 40) % 1; fx.put(PX + (hsh(q) - 0.5) * 3, 2.2 + ag * 1.5, PZ + 1.5 + (hsh(q * 3) - 0.5), 0.18, (1 - ag) * 0.8, '#ff4040'); } });
      W.focus(PX, PZ, 12);
      // sinetron zoom x3 on "musuh" (deliberate gag), then a calm hold on the speech
      const z1 = sc.wt('musuh'), A = { x: PX, z: PZ, y: 0, h: 2.4, size: 4.2, az: 8, el: 10, mm: 50 }, Z = { x: PX, z: PZ, y: 0.6, h: 1.2, size: 1.2, az: 8, el: 6, mm: 60 };
      W.cam(cam, [W.shot({ t: 0, ...A, size: 6.0, lift: 0.6 }), W.shot({ t: z1 - 0.15, ...A }), W.shot({ t: z1 + 0.15, ...A, size: 3.0 }), W.shot({ t: z1 + 0.45, ...A, size: 2.0 }), W.shot({ t: z1 + 0.75, ...Z }), W.shot({ t: sc.wt('Namanya') + 0.3, ...Z }), W.shot({ t: sc.wt('perusahaan') + 0.6, ...A }), W.shot({ t: sc.wt('cewek') - 0.3, ...A, size: 4.4 }), W.shot({ t: sc.dur, ...A, size: 5.4 })], lt); },
    overlay(ctx, lt, p, sc) { chapter(ctx, lt - sc.wt('Muncul') + 0.05, 'SINETRON MODE', 'MUSUH MUNCUL', 1.1); } });

  // ---------------------------------------------------------------- 10. backfire
  sc3({ id: 'twist', text: 'Koran heboh. Wartawan ngantri di depan rumah Ruth. Hasilnya? Senjata makan tuan. Pelanggannya malah *nambah*. Kata Ruth, makasih iklan *gratisnya*.',
    world(W, lt, tg, sc, cam) { W.speed(0.8); W.preset('jalan', lt, tg, { n: 12 }); W.sigShow(false); W.lanes(true, false);
      const HX = -45.5, HZ = 7.3;
      ruth(W, HX, HZ, { expr: lt > sc.wt('gratisnya') ? 'laugh' : lt > sc.wt('nambah') ? 'smile' : 'worried', anim: [{ t: 0, a: 'recoil' }, { t: sc.wt('Wartawan') + 0.4, a: 'shrug' }, { t: sc.wt('nambah'), a: 'clap' }, { t: sc.wt('gratisnya'), a: 'victory' }], say: lt > sc.wt('makasih') - 0.1 ? 'Makasih, Wynne!' : undefined }, { dir: [0, -1] });
      W.prop('kor', (L) => L.WK.koranTerbang(16, 2.6, 5), { pos: [HX + 0.4, 0.2, HZ - 1.4], scale: lt < sc.wt('Hasilnya') ? 1 : 0.001 });
      const reps = [[-2.0, 5.6], [-1.0, 5.2], [1.4, 5.5], [2.3, 6.0]];
      reps.forEach(([x, z], i) => W.actor('wtw' + i, LK.WARTAWAN[i % 3], HX + x, z, { expr: 'talk', talk: true, hold: i % 2 ? 'paper' : undefined, anim: [{ t: 0, a: i % 2 ? 'write' : 'callOut' }, { t: sc.wt('Senjata'), a: 'shrug' }] }, { h: 1.66, dir: [-x, 1] }));
      W.prop('cam1', (L) => L.WK.kameraKuno(), { pos: [HX - 2.9, 0.03, 5.4], rot: [0, 0.9, 0] }); W.prop('cam2', (L) => L.WK.kameraKuno(), { pos: [HX + 3.1, 0.03, 5.8], rot: [0, -0.9, 0] });
      // a queue of new clients grows along the pavement on "nambah"
      const nq = Math.floor(clamp((lt - sc.wt('nambah') + 0.2) / 1.6) * 6);
      for (let i = 0; i < 6; i++) if (i < nq) W.actor('kl' + i, LK.KLIEN[i % 4], HX + 1.4 + i * 0.85, HZ - 0.1, { expr: i % 2 ? 'smile' : 'calm', anim: i % 3 === 0 ? 'checkWatch' : i % 3 === 1 ? 'tapFoot' : 'read' }, { h: 1.62 + hsh(i) * 0.12, dir: [-1, 0] });
      board(W, 'tms', 'THE TIMES · 1908', [HX, 3.2, HZ + 0.6], pop(sc, lt, 'Koran') * out(sc, lt, 'Hasilnya'), { ...NAVY, w: 2.4, h: 0.45, ry: Math.PI });
      board(W, 'up', 'PELANGGAN ↑', [HX + 3.2, 2.8, HZ - 0.3], pop(sc, lt, 'nambah'), { bg: '#1a8a3a', fg: '#ffffff', font: 'bold 60px Arial', w: 2.1, h: 0.5, ry: Math.PI });
      board(W, 'smt', 'SENJATA MAKAN TUAN', [HX + 0.9, 2.6, HZ - 0.4], pop(sc, lt, 'Senjata') * out(sc, lt, 'Pelanggannya'), { ...RED, w: 2.8, h: 0.45, ry: Math.PI, font: 'bold 50px Arial' });
      W.focus(HX, HZ, 14);
      const A = { x: HX, z: HZ - 1.0, y: 0, h: 2.6, size: 5.4, az: 180, el: 11, mm: 45 }, B = { x: HX + 1.6, z: HZ - 0.3, y: 0, h: 2.2, size: 5.0, az: 200, el: 10, mm: 45 }, C = { x: HX, z: HZ, y: 0, h: 1.6, size: 3.0, az: 175, el: 10, mm: 50 };
      W.cam(cam, [W.shot({ t: 0, ...A, size: 6.2 }), W.shot({ t: sc.wt('Hasilnya') - 0.2, ...A }), W.shot({ t: sc.wt('nambah') + 0.2, ...B }), W.shot({ t: sc.wt('Kata') - 0.2, ...B }), W.shot({ t: sc.wt('makasih') + 0.2, ...C }), W.shot({ t: sc.dur, ...C, size: 2.8 })], lt); } });

  // ---------------------------------------------------------------- 11. 1940 + the jab
  sc3({ id: 'akhir', text: 'Ruth jualan waktu sampai sembilan belas empat puluh. Umurnya delapan puluhan. Jadi kalau kamu bilang nggak punya waktu… Ruth punya. Empat pound setahun. *Mau*?',
    world(W, lt, tg, sc, cam) { W.preset('obs', lt, tg); W.ramai('padat');
      const RX = OX - 4.4, RZ = OZ - 2.0, jab = lt > sc.wt('Jadi') - 0.1;
      W.prop('j24', (L) => L.WK.jam24(), { pos: [OX - 6.3, 0.02, OZ - 3.85], scale: 1.001 }).userData.set({ h: 9.5 + lt / 3600 });
      ruth(W, RX, RZ, { expr: jab ? (lt > sc.wt('Mau') ? 'smug' : 'smirk') : 'calm', walk: !jab && lt < sc.wt('Umurnya'), anim: jab ? [{ t: 0, a: 'idle' }, { t: sc.wt('punya', 1) - 0.1, a: 'proud' }, { t: sc.wt('Empat', 1), a: 'present' }, { t: sc.wt('Mau'), a: 'beckon' }] : lt < sc.wt('Umurnya') ? undefined : 'breathHeavy', hold: lt > sc.wt('Empat', 1) - 0.1 ? 'sign' : undefined, signText: 'WAKTU|£4 / TAHUN', signUp: 34, armR: 0.62, armL: 0.62 }, { dir: [0.2, 1] });
      arnold(W, 'arn', [RX + 1.3, 0.03, RZ + 0.1], 0.75, { h: 9.5, look: -0.6, brow: lt > sc.wt('Mau') ? 1 : 0, eyes: lt > sc.wt('Mau') + 0.2 && lt < sc.wt('Mau') + 0.6 ? 1 : 0 }, -0.15);
      board(W, 'y40', '1940', [RX - 0.3, 2.15, RZ - 0.1], pop(sc, lt, 'sembilan') * out(sc, lt, 'Jadi'), YEL);
      board(W, 'u80', 'UMUR 80-AN', [RX + 0.4, 2.7, RZ - 0.2], pop(sc, lt, 'Umurnya') * out(sc, lt, 'Jadi'), { ...NAVY, w: 1.9, h: 0.45, font: 'bold 54px Arial' });
      W.focus(OX - 4, OZ - 2, 14);
      const A = { x: RX + 0.6, z: RZ, y: 0, h: 2.6, size: 4.2, az: 10, el: 9, mm: 45 }, B = { x: RX + 0.6, z: RZ, y: 0, h: 1.6, size: 3.2, az: 6, el: 10, mm: 50 };
      W.cam(cam, [W.shot({ t: 0, ...A, size: 6.4 }), W.shot({ t: sc.wt('Jadi') - 0.4, ...A }), W.shot({ t: sc.wt('kamu') + 0.6, ...B }), W.shot({ t: sc.dur, ...B, size: 2.9 })], lt); } });

  S.sfx = [{ scene: 'hook', at: 0, type: 'tin', gain: 0.35 }, { scene: 'hook', word: 'HP', type: 'pop', gain: 0.5 }, { scene: 'hook', word: 'gratis', type: 'chime', gain: 0.55 },
    { scene: 'london', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'london', word: 'London', type: 'tick', gain: 0.45 }, { scene: 'london', word: 'tangan', type: 'pop', gain: 0.5 }, { scene: 'london', word: 'Waktunya', type: 'boing', gain: 0.6 },
    { scene: 'ruth', word: 'Ruth', type: 'pop', gain: 0.5 }, { scene: 'ruth', word: 'arloji', type: 'zip', gain: 0.45 }, { scene: 'ruth', word: 'Arnold', type: 'chime', gain: 0.5 }, { scene: 'ruth', word: 'nama', type: 'boing', gain: 0.55 },
    { scene: 'greenwich', at: 0.05, type: 'whistle', gain: 0.35 }, { scene: 'greenwich', word: 'Senin', type: 'tick', gain: 0.5 }, { scene: 'greenwich', word: 'Ngeteh', type: 'pour', gain: 0.5 }, { scene: 'greenwich', word: 'dicocokin', type: 'click', gain: 0.55 }, { scene: 'greenwich', word: 'sertifikat', type: 'gong', gain: 0.45 },
    { scene: 'keliling', at: 0, type: 'steps', dur: 2.0, gain: 0.4 }, { scene: 'keliling', word: 'Ketok', type: 'thump', gain: 0.6 }, { scene: 'keliling', word: 'ngintip', type: 'pop', gain: 0.45 }, { scene: 'keliling', word: 'Bayar', type: 'clink', gain: 0.55 }, { scene: 'keliling', word: 'Langganan', type: 'chime', gain: 0.5 },
    { scene: 'netflix', word: 'Netflix', type: 'thump', gain: 0.7 }, { scene: 'netflix', word: 'jalan', type: 'tick', gain: 0.6 },
    { scene: 'keluarga', at: 0.05, type: 'whoosh', gain: 0.35 }, { scene: 'keluarga', word: 'tahun', type: 'pop', gain: 0.45 }, { scene: 'keluarga', word: 'meninggal', type: 'powerdown', gain: 0.35 }, { scene: 'keluarga', word: 'ibunya', type: 'zip', gain: 0.45 }, { scene: 'keluarga', word: 'pensiun', type: 'creak', gain: 0.45 }, { scene: 'keluarga', word: 'Ruth', type: 'zip', gain: 0.45 }, { scene: 'keluarga', word: 'Detik', type: 'tick', gain: 0.6 },
    { scene: 'pispot', word: 'kaleng', type: 'clang', gain: 0.45 }, { scene: 'pispot', word: 'Duke', type: 'chime', gain: 0.45 }, { scene: 'pispot', word: 'Ditolak', type: 'scratch', gain: 0.55 }, { scene: 'pispot', word: 'pispot', type: 'boing', gain: 0.65 },
    { scene: 'musuh', at: 0, type: 'swell', dur: 2.0, gain: 0.3 }, { scene: 'musuh', word: 'musuh', type: 'gong', gain: 0.6 }, { scene: 'musuh', word: 'telegraf', type: 'clacks', gain: 0.4 }, { scene: 'musuh', word: 'kuno', type: 'bang', gain: 0.45 }, { scene: 'musuh', word: 'cewek', type: 'screech', gain: 0.4 },
    { scene: 'twist', at: 0, type: 'chatter', dur: 2.5, gain: 0.45 }, { scene: 'twist', word: 'Senjata', type: 'scratch', gain: 0.5 }, { scene: 'twist', word: 'nambah', type: 'slideUp', gain: 0.55 }, { scene: 'twist', word: 'gratisnya', type: 'chime', gain: 0.5 },
    { scene: 'akhir', at: 0.05, type: 'whistle', gain: 0.3 }, { scene: 'akhir', word: 'sembilan', type: 'tick', gain: 0.45 }, { scene: 'akhir', word: 'Empat', n: 1, type: 'clink', gain: 0.55 }, { scene: 'akhir', word: 'Mau', type: 'pop', gain: 0.6 }];
  S.music.mood = { hook: 'light', london: 'light', ruth: 'light', greenwich: 'calm', keliling: 'light', netflix: 'light', keluarga: 'light', pispot: 'light', musuh: 'tense', twist: 'action', akhir: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
