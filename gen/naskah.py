FACTS = """ * Facts (Proklamasi, 16-17 Aug 1945): early 16 Aug youths (Sukarni, Wikana, Chaerul Saleh …) took Soekarno and Hatta
 * to Rengasdengklok (Karawang) to push for an immediate proclamation without waiting for Japan. That night they returned
 * to Jakarta; the text was drafted at the house of Rear Admiral Tadashi Maeda (Jl. Imam Bonjol 1). It was Ramadan: they
 * ate sahur there — no rice, "roti, telur dan ikan sardin" (Hatta's memoir). Soekarno wrote the draft by hand (with
 * crossings-out). Maeda's house only had a kanji typewriter, so one was borrowed at night from the German Navy
 * (Kriegsmarine) office of Maj. Dr. Hermann Kandeler. Sayuti Melik typed it with small edits ("tempoh"->"tempo",
 * "Wakil2 bangsa Indonesia"->"Atas nama bangsa Indonesia") and dated it "Djakarta, hari 17 boelan 8 tahoen 05" — 05 =
 * Japanese imperial year 2605. The handwritten draft was thrown into the waste basket; journalist B.M. Diah picked it up
 * and kept it until handing it to the state in May 1992 (ANRI). On the morning of 17 Aug Soekarno had malaria/fever;
 * at 10:00 he read the text on the front porch of Jl. Pegangsaan Timur 56; the flagpole was a makeshift bamboo pole.
 * The voice recording heard today was re-recorded at RRI in 1951.
 * Sources: tirto.id; ANRI press release HM.009/2020; merdeka.com; liputan6 (2013, 2023); detik.com; Kompas TV;
 * hukumonline (menu sahur); Wikipedia (Sayuti Melik, Tadashi Maeda)."""
OPTS = "{}"
POST = """{ tags: ['#proklamasi', '#17agustus', '#sejarahindonesia', '#faktaunik', '#bungkarno'],
      caption: 'Kertas paling penting di Indonesia… pernah dibuang ke tong sampah 🗑️📜\\n\\nDisusun di rumah laksamana Jepang, diketik pakai mesin tik pinjaman Angkatan Laut Jerman, tanggalnya "tahun 05". Dan naskah tulisan tangannya? Dipungut wartawan B.M. Diah dari keranjang sampah.\\n\\nKamu tim yang buang, atau tim yang mungut? Jawab di komen 👇\\n\\n#proklamasi #17agustus #sejarahindonesia #faktaunik #bungkarno #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = r"""
  // ---- Proklamasi set pieces on set 'jakarta' (era 1950 look ≈ 1945) ----
  const LK = { SK: { robe: '#f6f4ee', outfit: 'suit', hat: 'peci', bottom: '#f6f4ee' }, HT: { robe: '#e8e0cc', outfit: 'suit', hat: 'peci', glasses: true, bottom: '#e8e0cc' },
    MAEDA: { robe: '#fbfbf8', outfit: 'uniform', hat: 'police', hatColor: '#fbfbf8', bottom: '#fbfbf8', glasses: true }, SAYUTI: { robe: '#e8e2d2', outfit: 'shirt', hat: 'peci', bottom: '#4a3a2a', mustache: true },
    DIAH: { robe: '#c8b48a', outfit: 'shirt', hair: 'slick', hairColor: '#1a1418', bottom: '#3a3a42', glasses: true }, FAT: { robe: '#f4f0e6', outfit: 'dress', hat: 'kerudung', hatColor: '#fbfaf6' },
    SAMPAH: { robe: '#4a6a8a', outfit: 'tee', hat: 'caping', bottom: '#3a3a42' }, PETA: { robe: '#8a7a4a', outfit: 'uniform', hat: 'police', hatColor: '#6a5a3a', bottom: '#6a5a3a' },
    PM: [{ robe: '#e8e2d2', outfit: 'shirt', hair: 'mop', hairColor: '#1a1418', bottom: '#3a3a42' }, { robe: '#8a7a4a', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#f2ecd8', outfit: 'tee', hair: 'spike', hairColor: '#1a1418', bottom: '#4a3a2a' }, { robe: '#5a6a4a', outfit: 'shirt', hair: 'side', hairColor: '#1a1418', bottom: '#2a2a30' }],
    M: [{ robe: '#f2f0e8', outfit: 'shirt', hat: 'peci', bottom: '#3a3a42' }, { robe: '#c8b48a', outfit: 'shirt', hat: 'peci', sarung: true, bottom: '#5a3a2a' }, { robe: '#e8e2d2', outfit: 'tee', hat: 'caping', bottom: '#4a3a2a' }, { robe: '#8a6a4a', outfit: 'shirt', hair: 'slick', hairColor: '#1a1418', bottom: '#2a2a30', mustache: true }, { robe: '#5a6a4a', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30', glasses: true }],
    W: [{ robe: '#b85a4a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#4a6a8a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#c8a85a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#6a4a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#e8d8c8' }],
    K: [{ robe: '#f2ecd8', outfit: 'tee', hair: 'tuft', bottom: '#5a4a3a' }, { robe: '#c86a5a', outfit: 'dress', hair: 'bob', hairColor: '#2a2022' }, { robe: '#e8d8b0', outfit: 'tee', hair: 'mop', bottom: '#3a3a42' }] };
  const TB = { x: 9.3, z: -3.0 }, RM = { x: 0, z: 370 }, VL = { x: 16.0, z: 8.0 }, KS = { x: -15, z: 72 };   // giant basket spot, Maeda room, Soekarno's porch, village (kios zone)
  const hsh = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const ext = (W, id, look, x, z, o = {}, h = 1.6, dir = null, y = 0.18) => W.actor(id, look, x, z, o, { h, y, dir, res: 320, step: 12 });
  const hero = (W, id, look, x, z, o = {}, h = 1.66, dir = null, y = 0.18) => W.actor(id, look, x, z, o, { h, y, dir, res: 640, step: 0 });
  const mixLook = (i) => i % 3 === 2 ? LK.W[i % 4] : i % 7 === 3 ? LK.K[i % 3] : LK.M[i % 5];
  const day = (W, n = 260) => { W.era('1950'); W.light({ sun: 4.4, sunCol: '#ffcf8a', hemi: 0.5 }); W.grade({ sat: 1.12, warm: 0.16, vig: 0.32, grain: 0.04, lift: 0.02 }); W.motes(n); };
  const room = (W) => { W.era('1950'); W.light({ sun: 1.6, sunCol: '#ffb070', hemi: 1.05 }); W.grade({ sat: 1.1, warm: 0.22, vig: 0.46, grain: 0.04, lift: 0.03 }); W.motes(160, { col: '#ffe0a8' }); W.focus(RM.x, RM.z, 8);
    W.prop('ruang', (L) => L.N.ruang(), { pos: [RM.x, 0, RM.z] }); W.prop('rtong', (L) => L.N.tong(), { pos: [RM.x + 2.9, 0.01, RM.z - 2.6], scale: 1.4 }); W.prop('rkal', (L) => L.N.kalender(), { pos: [RM.x + 1.2, 1.3, RM.z - 3.42], scale: 0.6 }); };
  // people at Maeda's dining table (table top y ≈ 0.79, centre RM.z - 0.6)
  const meja = (W, tg, o = {}) => { const z0 = RM.z - 0.6;
    hero(W, 'sk', LK.SK, RM.x - 0.3, z0 - 0.95, { expr: o.skE || 'determined', hold: o.skHold ?? 'paper', armR: 1.2, talk: !!o.skT, say: o.skSay, sweat: o.skSw || 0 }, 1.66, [0, 1], 0.02);
    hero(W, 'ht', LK.HT, RM.x + 0.65, z0 - 0.95, { expr: o.htE || 'calm', talk: !!o.htT, say: o.htSay, armR: 0.5, look: -0.6 }, 1.64, [0, 1], 0.02);
    ext(W, 'sb', LK.M[4], RM.x - 1.25, z0 - 0.85, { expr: o.sbE || 'talk', talk: true, armR: 1.0, look: 0.6 }, 1.62, [0.3, 1], 0.02);
    if (o.sayuti !== false) hero(W, 'sy', LK.SAYUTI, RM.x + 1.75, z0 + 0.1, { expr: o.syE || 'calm', say: o.sySay, talk: !!o.sySay, armR: o.syArm ?? 1.3, armL: o.syArmL ?? 1.2, hold: o.syHold, signText: o.sySign }, 1.6, [-1, 0], 0.02);
    for (let i = 0; i < 6; i++) { if (o.pmR === false && i > 2) continue; ext(W, 'pm' + i, LK.PM[i % 4], RM.x - 3.2 + (i % 3) * 0.5 + (i > 2 ? 5.6 : 0), RM.z - 2.6 + Math.floor(i % 3) * 1.4, { expr: o.pmE || ['talk', 'determined', 'smile', 'worried'][i % 4], talk: i % 2 === 0, armR: i % 3 === 0 ? 2.5 : 0.4, sweat: i === 4 ? 0.5 : 0 }, 1.6, [i > 2 ? -1 : 1, 0.2], 0.02); }
    if (o.maeda) hero(W, 'md', LK.MAEDA, RM.x - 2.2, RM.z + 0.9, { expr: o.mdE || 'smile', say: o.mdSay, talk: !!o.mdSay, armR: o.mdArm ?? 0.4, hold: o.mdHold, signText: o.mdSign, signUp: o.mdUp }, 1.66, [1, -0.3], 0.02); };
  const roomCam = (W, cam, lt, sc, a, b, fov = 52) => W.cam(cam, [k(0, [RM.x + a[0], a[1], RM.z + a[2]], [RM.x + a[3], a[4], RM.z + a[5]], fov), k(sc.dur, [RM.x + b[0], b[1], RM.z + b[2]], [RM.x + b[3], b[4], RM.z + b[5]], fov - 3)], lt);
  // the street at the giant waste basket (right sidewalk, in front of the rukos)
  const tongRaksasa = (W, tg, o = {}) => { const s = o.s ?? 6.5; W.prop('gtong', (L) => L.N.tong(), { pos: [TB.x, 0.18, TB.z], scale: s, rot: [0, 0.3, 0] });
    W.prop('gkrt', (L) => L.N.kertas('tulis'), { pos: [TB.x - 0.4, 0.18 + s * 0.3, TB.z + 0.4], rot: [-0.25, -0.9, 0.22], scale: s * 0.36 });
    for (let i = 0; i < 6; i++) W.prop('gbl' + i, (L) => L.N.kertas('remuk'), { pos: [TB.x - 1.4 + hsh(i) * 2.6, 0.18, TB.z + 1.6 + hsh(i * 3) * 1.6], scale: 0.32 + hsh(i * 5) * 0.2 });
    W.prop('gclut', (L) => L.R.clutter({ r: 3.4, n: 700, seed: 3, kinds: ['leaf', 'pebble', 'straw'] }), { pos: [TB.x - 3.2, 0.2, TB.z + 3.4] });
    W.prop('gkrj', (L) => L.R.keranjang(), { pos: [TB.x - 1.9, 0.18, TB.z + 4.2] }); W.prop('gspd', (L) => L.L5.sepeda('#2a2a30'), { pos: [TB.x - 0.4, 0.18, TB.z + 5.2], rot: [0, 1.2, 0] }); W.prop('gkrt2', (L) => L.Q.krat(3, 2), { pos: [TB.x + 0.4, 0.18, TB.z + 3.4] });
    const n = o.n ?? 12; for (let i = 0; i < n; i++) { const L2 = i % 2, j = Math.floor(i / 2); const ox = L2 ? TB.x - 0.6 + j * 0.55 : TB.x - 2.6 - j * 0.35, oz = L2 ? TB.z + 3.4 + (j % 2) * 0.7 : TB.z - 1.2 - j * 0.65; ext(W, 'on' + i, mixLook(i), ox, oz, { expr: o.expr || ['shock', 'worried', 'talk', 'shock', 'laugh'][i % 5], talk: i % 5 === 2, point: i % 4 === 1 ? 1 : undefined, armR: i % 4 === 1 ? 1.4 : (i % 6 === 0 ? 2.6 : 0.3), armL: i % 6 === 0 ? 2.5 : 0.3, lookY: 0.5 }, i % 7 === 3 ? 1.06 : 1.6, [TB.x - ox, TB.z - oz]); }
    if (o.front !== false) for (let i = 0; i < 5; i++) ext(W, 'fr' + i, mixLook(i + 5), TB.x - 2.1 - (i % 2) * 0.6, TB.z + 0.6 + i * 0.5, { expr: o.expr || 'shock', point: i === 2 ? 1 : undefined, armR: i === 2 ? 1.4 : (i === 4 ? 2.6 : 0.3), armL: i === 4 ? 2.5 : 0.3, lookY: 0.8 }, i === 3 ? 1.06 : 1.6, [1, -0.4]);
    for (let i = 0; i < 8; i++) { const w = (tg * 0.02 + i * 0.125) % 1, dz = i % 2 ? 1 : -1; ext(W, 'wk' + i, mixLook(i + 3), -8.4 - (i % 3) * 0.5, -14 + (dz > 0 ? w : 1 - w) * 30, { walk: true, expr: ['calm', 'smile', 'talk'][i % 3] }, 1.6, [0, dz]); } };
  const streetCam = (W, cam, lt, sc, keys) => { W.clearEast(); W.focus(TB.x, TB.z, 18); W.cam(cam, keys.map(([t, p, l, f]) => k(t, [TB.x + p[0], p[1], TB.z + p[2]], [TB.x + l[0], l[1], TB.z + l[2]], f)), lt); };
  // the porch of Pegangsaan Timur 56 (villa teras ≈ x 15.6–17, y 0.3, facing −x; lawn x 10.4–15)
  const teras = (W, tg, o = {}) => { day(W, 220); W.focus(VL.x - 2, VL.z, 14); W.clearEast();
    const tg2 = W.prop('tiang', (L) => L.N.tiang(6.5), { pos: [12.9, 0, VL.z - 2.2] }); tg2.userData.raise(o.raise ?? 1);
    if (o.mic !== false) W.prop('mic45', (L) => L.N.mic(), { pos: [VL.x - 0.85, 0.3, VL.z + 0.1], scale: 0.95 });
    W.prop('tclut', (L) => L.R.clutter({ r: 3.6, n: 800, seed: 5, kinds: ['leaf', 'grain', 'pebble'] }), { pos: [12.2, 0.03, VL.z] });
    for (let i = 0; i < 3; i++) W.prop('tk' + i, (L) => L.R.kite(['#e83a3a', '#f4f4f0', '#f2d24a'][i], ['#f4f4f0', '#e83a3a', '#2a8ae8'][i], i + 4), { pos: [24 + i * 3, 10 + i, VL.z - 8 + i * 8] });
    hero(W, 'sk', LK.SK, VL.x - 0.35, VL.z + 0.1, { expr: o.skE || 'determined', hold: o.skHold ?? 'paper', armR: 1.15, talk: !!o.skT, sweat: o.skSw || 0, flush: o.skFl || 0, say: o.skSay }, 1.66, [-1, 0], 0.3);
    if (o.hatta !== false) hero(W, 'ht', LK.HT, VL.x - 0.15, VL.z + 1.3, { expr: o.htE || 'calm', armR: 0.4 }, 1.64, [-1, 0], 0.3);
    hero(W, 'fat', LK.FAT, VL.x + 0.2, VL.z - 1.2, { expr: o.ftE || 'smile', armR: 0.4, armL: 0.4 }, 1.52, [-1, 0.2], 0.3);
    ext(W, 'lt', LK.PETA, 13.4, VL.z - 2.0, { expr: 'determined', armR: o.raise != null && o.raise < 1 ? 2.4 : 0.3 }, 1.64, [-0.3, 1], 0.02);
    for (let i = 0; i < 20; i++) { const row = Math.floor(i / 5), col = i % 5; ext(W, 'cr' + i, i % 4 === 1 ? LK.PM[i % 4] : mixLook(i), 14.2 - row * 0.8 - (col % 2) * 0.2, VL.z - 4.8 + col * 0.95 + (row % 2) * 0.4, { expr: o.crE || ['determined', 'smile', 'calm', 'shock'][i % 4], armR: o.crCheer && i % 3 === 0 ? 2.7 : 0.3, armL: o.crCheer && i % 3 === 0 ? 2.6 : 0.3 }, i % 9 === 4 ? 1.06 : 1.6, [1, 0.5], 0.02); }
    for (let i = 0; i < 8; i++) { const w = (tg * 0.012 + i * 0.125) % 1, dz = i % 2 ? 1 : -1; ext(W, 'sw' + i, mixLook(i + 1), 8.3 + (i % 3) * 0.5, -10 + (dz > 0 ? w : 1 - w) * 36, { walk: true, expr: ['calm', 'smile', 'talk'][i % 3] }, 1.6, [0, dz]); } };
  const chapter = (ctx, lt, kick, title, dur = 1.4) => { const a = ease(lt / 0.25) * (1 - ease((lt - dur) / 0.25)); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 30); root.C3D.panel(ctx, 190, 300, 700, 220, { a }); ctx.globalAlpha = a; root.C3D.kicker(ctx, 540, 370, kick, 'gold', 'center'); ctx.font = '800 76px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(title, 540, 465); ctx.restore(); };
  const stampT = (ctx, x, y, t, a, sc = 1, col = '#ff6b6b') => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(-0.16); const kk = (1.5 - a * 0.5) * sc; ctx.scale(kk, kk); ctx.font = '900 110px Inter, sans-serif'; const w = ctx.measureText(t).width + 60; ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 140, 18); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, 0, 8); ctx.restore(); };
  const tag = (ctx, x, y, t, c = 'gold', a = 1) => root.C3D.tag(ctx, x, y, t, c, a);
  const label = (ctx, lt, t1, t2, kk) => root.C3D.label(ctx, lt, t1, t2, { kicker: kk });
  const ease = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
  const at = (sc, lt, w, d = 0.1, f = 0.35) => ease((lt - sc.wt(w) + d) / f);
  const cardBox = (ctx, kick, title, a, y = 250) => { if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 20); root.C3D.panel(ctx, 220, y, 640, 190, { a }); ctx.globalAlpha = a; root.C3D.kicker(ctx, 540, y + 62, kick, 'gold', 'center'); ctx.font = '800 62px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(title, 540, y + 148); ctx.restore(); };
"""
WORLD = {
 'hook': "day(W); tongRaksasa(W, tg); "
         "streetCam(W, cam, lt, sc, [[0, [-5.6, 0.75, 5.2], [0.0, 3.4, 0], 54], [sc.wt('dibuang') - 0.2, [-5.0, 0.8, 4.6], [0.0, 3.2, 0], 54], [sc.dur, [-4.6, 0.85, 4.2], [-0.2, 2.9, 0.2], 52]]);",
 'aneh': "day(W); tongRaksasa(W, tg, { expr: 'laugh' }); const a = ease((lt - 0.15) / 0.5); "
         "W.prop('teaseK', (L) => L.N.mesinTik(true), { pos: [TB.x - 3.6, 0.18 + (1 - a) * 9, TB.z + 1.6], rot: [0, 1.1, 0], scale: 3.2 }); W.prop('teaseS', (L) => L.N.sahur(), { pos: [TB.x - 2.0, 0.18 + (1 - ease((lt - 0.45) / 0.5)) * 9, TB.z + 3.6], rot: [0, 0.6, 0], scale: 6 }); "
         "W.prop('teaseC', (L) => L.N.kalender(), { pos: [TB.x + 1.8, 0.18 + (1 - ease((lt - 0.8) / 0.5)) * 9, TB.z + 2.2], rot: [0, -0.5, 0], scale: 2.0 }); "
         "streetCam(W, cam, lt, sc, [[0, [-6.6, 1.2, 8.6], [-0.8, 1.8, 1.6], 54], [sc.dur, [-6.0, 1.15, 7.8], [-0.8, 1.8, 1.6], 52]]);",
 'culik': "day(W); W.clearEast(); W.focus(8.6, 12, 14); const p = clamp((lt - sc.wt('Pemuda')) / 2.2), zz = 12.6 - p * 3.2; "
          "hero(W, 'sk', LK.SK, 8.7, zz, { expr: lt > sc.wt('diculik') ? 'shock' : 'calm', walk: p > 0 && p < 1, armR: 0.3 }, 1.66, [0, -1]); hero(W, 'ht', LK.HT, 9.5, zz + 0.2, { expr: lt > sc.wt('diculik') ? 'worried' : 'calm', walk: p > 0 && p < 1, armR: 0.3 }, 1.64, [0, -1]); "
          "if (lt > sc.wt('Pemuda') - 0.2) for (let i = 0; i < 4; i++) hero(W, 'pc' + i, LK.PM[i], [8.0, 10.2, 8.2, 10.0][i], zz + [0.9, 0.9, -0.9, -0.7][i], { expr: ['determined', 'smug', 'determined', 'smile'][i], walk: p > 0 && p < 1, point: i === 0 ? 1 : undefined, armR: i === 0 ? 1.3 : 0.4, say: i === 1 && lt > sc.wt('sendiri') - 0.3 ? 'Ayo, Bung!' : undefined, talk: i === 1 }, 1.6, [0, -1]); "
          "W.prop('car', (L) => L.Q.mobil('#2a2a30'), { pos: [5.2, 0.02, 10.8], rot: [0, 0, 0] }); W.prop('cclut', (L) => L.R.clutter({ r: 3, n: 600, seed: 7, kinds: ['leaf', 'pebble'] }), { pos: [8.7, 0.2, 11] }); W.prop('ckrj', (L) => L.R.keranjang(), { pos: [7.6, 0.18, 7.0] }); W.prop('ckrt', (L) => L.Q.krat(3, 4), { pos: [10.2, 0.18, 6.6] }); "
          "for (let i = 0; i < 6; i++) { const w = (tg * 0.012 + i * 0.17) % 1, dz = i % 2 ? 1 : -1; ext(W, 'sw' + i, mixLook(i), 9.6 + (i % 2) * 0.4, 16 + (dz > 0 ? w : 1 - w) * 30, { walk: true, expr: ['shock', 'calm', 'talk'][i % 3] }, 1.6, [0, dz]); } "
          "W.cam(cam, [k(0, [6.6, 1.1, 5.2], [8.9, 1.5, 12.0], 50), k(sc.dur, [6.8, 1.1, 5.0], [9.0, 1.5, 10.6], 48)], lt);",
 'dengklok': "day(W); W.clearEast(); W.focus(KS.x, KS.z, 14); for (let i = 0; i < 5; i++) hero(W, 'pd' + i, LK.PM[i % 4], KS.x + 3.6 + (i % 2) * 0.5, KS.z - 2.2 + i * 1.1, { expr: lt > sc.wt('merdeka') - 0.2 ? 'determined' : 'talk', talk: true, hold: i % 2 ? 'sign' : undefined, signText: ['', 'BURUAN|MERDEKA', '', 'JANGAN|NUNGGU|JEPANG', ''][i], signUp: lt > sc.wt('merdeka') - 0.2, armR: i % 2 ? 0.62 : (lt > sc.wt('merdeka') ? 2.7 : 1.2), armL: i % 2 ? 0.62 : 0.3 }, 1.6, [1, -0.5], 0.02); "
            "hero(W, 'sk', LK.SK, KS.x + 1.4, KS.z - 0.4, { expr: 'calm', armR: 0.4, look: 0.8 }, 1.66, [1, 0.6], 0.02); hero(W, 'ht', LK.HT, KS.x + 1.3, KS.z + 0.8, { expr: 'calm', armR: 0.4, look: 0.8 }, 1.64, [1, 0.6], 0.02); "
            "for (let i = 0; i < 4; i++) W.prop('ayam' + i, (L) => L.T.ayamKertas(i === 0 ? 'MERDEKA!' : ''), { pos: [KS.x + 2.6 + i * 0.5, 0.02, KS.z - 3.4 + (i % 2) * 0.4], rot: [0, -0.4 + i, 0], scale: 0.9 }); W.prop('dclut', (L) => L.R.clutter({ r: 3.4, n: 900, seed: 9, kinds: ['straw', 'grain', 'leaf'] }), { pos: [KS.x + 2.6, 0.03, KS.z] }); W.prop('dkrj', (L) => L.R.keranjang(), { pos: [KS.x + 4.8, 0.02, KS.z + 3.2] }); W.prop('dskr', (L) => L.R.sangkar(), { pos: [KS.x + 5.4, 0.02, KS.z - 3.0] }); "
            "for (let i = 0; i < 6; i++) ext(W, 'dv' + i, mixLook(i), KS.x - 0.25 + (i % 3) * -3, KS.z - 4.5 + Math.floor(i / 3) * 4.5 + 0.3, { noLegs: true, expr: ['shock', 'talk', 'smile'][i % 3], talk: i % 3 === 1, armR: 1.1 }, 1.5, [1, 0], 0.55); "
            "W.cam(cam, [k(0, [KS.x + 5.4, 1.15, KS.z + 4.6], [KS.x + 2.2, 1.5, KS.z - 0.4], 56), k(sc.dur, [KS.x + 5.1, 1.15, KS.z + 4.2], [KS.x + 2.2, 1.55, KS.z - 0.4], 52)], lt);",
 'maeda': "room(W); meja(W, tg, { maeda: true, mdArm: lt > sc.wt('Jepang') - 0.2 ? 1.6 : 0.4, mdSay: lt > sc.wt('Jepang') - 0.1 ? 'Silakan~' : undefined, skHold: null, skE: 'calm' }); "
          "roomCam(W, cam, lt, sc, [-0.2, 1.35, 3.1, -0.6, 1.4, -0.6], [-0.8, 1.3, 2.4, -1.0, 1.4, -0.4], 56);",
 'sahur': "room(W); meja(W, tg, { skHold: null, skE: lt > sc.wt('nasi') - 0.1 && lt < sc.wt('Menunya') ? 'frown' : 'smile', htE: 'smile', pmE: 'smile' }); const g = ease((lt - sc.wt('Menunya') + 0.2) / 0.5); "
          "W.prop('sahurBig', (L) => L.N.sahur(), { pos: [RM.x + 0.05, 0.8 + (1 - g) * 4, RM.z - 0.55], rot: [0, 0.4, 0], scale: 0.4 + g * 3.4 }); for (let i = 0; i < 4; i++) W.prop('pl' + i, (L) => L.N.sahur(), { pos: [RM.x - 1.0 + i * 0.7, 0.8, RM.z - 0.2 - (i % 2) * 0.6], rot: [0, i, 0], scale: 0.9 }); "
          "roomCam(W, cam, lt, sc, [0.3, 1.55, 2.0, 0.0, 1.0, -0.7], [0.2, 1.7, 1.4, 0.0, 1.0, -0.8], 54);",
 'coret': "room(W); meja(W, tg, { skE: 'determined', skHold: 'paper', skSw: 0.5 }); const q = ease((lt - sc.wt('Coret') + 0.2) / 0.5); "
          "const kp = W.prop('krtBig', (L) => L.N.kertas('tulis'), { pos: [RM.x - 0.3, 1.05 + q * 0.75, RM.z - 0.6], rot: [0, Math.sin(tg * 1.5) * 0.08, Math.sin(tg * 2) * 0.03], scale: 0.3 + q * 0.7 }); "
          "W.prop('pen', (L) => { const g = new L.THREE.Group(); const c = new L.THREE.Mesh(new L.THREE.CylinderGeometry(0.03, 0.01, 0.9, 8), L.KIT.MAT.color('#1a1a22', 0.4)); c.rotation.z = 0.6; g.add(c); return g; }, { pos: [RM.x - 0.3 + Math.sin(tg * 9) * 0.35 * q, 1.4 + q * 0.6 + Math.cos(tg * 13) * 0.1, RM.z - 0.6], scale: q }); "
          "roomCam(W, cam, lt, sc, [-0.4, 1.45, 1.6, -0.3, 1.5, -0.9], [-0.35, 1.5, 1.1, -0.3, 1.6, -0.9], 56);",
 'kanji': "room(W); const kj = lt > sc.wt('kanji') - 0.15; meja(W, tg, { skHold: null, skE: kj ? 'shock' : 'calm', htE: kj ? 'shock' : 'calm', syE: kj ? 'panic' : 'determined', sySay: kj ? 'Kanji??' : undefined, pmE: kj ? 'shock' : undefined, syArm: kj ? 2.6 : 1.3, syArmL: kj ? 2.5 : 1.2 }); "
          "const g = ease((lt - sc.wt('kanji') + 0.25) / 0.35); W.prop('kanjiTik', (L) => L.N.mesinTik(true), { pos: [RM.x + 0.6, 0.8, RM.z - 0.6], rot: [0, -0.2, 0], scale: 0.8 + g * 1.4 }); "
          "roomCam(W, cam, lt, sc, [1.6, 1.4, 1.8, 0.6, 1.0, -0.7], [1.4, 1.5, 1.3, 0.6, 1.1, -0.7], 54);",
 'jerman': "day(W, 120); W.light({ sun: 1.1, sunCol: '#8aa8ff', hemi: 0.42 }); W.grade({ sat: 0.95, warm: -0.12, vig: 0.52, grain: 0.04, lift: 0.04 }); W.clearEast(); const z = 30 + lt * 6.5; W.focus(-4.8, z, 16); "
           "const j = W.prop('jip', (L) => L.N.jip(), { pos: [-4.8, 0.02, z], rot: [0, -Math.PI / 2, 0] }); W.prop('jtik', (L) => L.N.mesinTik(false), { pos: [-4.8, 1.0, z - 0.6], rot: [0, Math.PI + 0.2, 0], scale: 4.2 }); "
           "for (let i = 0; i < 3; i++) hero(W, 'jp' + i, LK.PM[i], -4.8 + [-0.4, 0.4, 0.0][i], z + [0.5, 0.5, -1.7][i], { noLegs: true, expr: ['determined', 'laugh', 'panic'][i], armR: i === 2 ? 2.6 : 1.2, armL: i === 2 ? 2.5 : 0.4 }, 1.45, [0, 1], 0.85); "
           "for (let i = 0; i < 6; i++) ext(W, 'ron' + i, mixLook(i), -8.6 - (i % 2) * 0.6, z + 6 + i * 4, { expr: ['shock', 'sleepy', 'shock'][i % 3], point: i % 3 === 0 ? 1 : undefined, armR: i % 3 === 0 ? 1.4 : 0.3 }, 1.6, [1, 0]); "
           "W.fx((fx, t, hh) => { for (const s of [-0.45, 0.45]) for (let q = 0; q < 30; q++) fx.put(-4.8 + s + (hh(q) - 0.5) * 0.6, 0.5 + hh(q * 3) * 0.6, z + 2 + q * 0.35, 0.3 + q * 0.03, 0.25 * (1 - q / 30), '#fff4c8'); }); "
           "W.cam(cam, [k(0, [-1.0, 4.2, z - 6.5], [-4.8, 0.9, z + 1.0], 50), k(sc.dur, [-1.4, 3.6, z - 5.4], [-4.8, 1.2, z + 1.0], 48)], lt);",
 'twist': "room(W); const s1 = lt > sc.wt('Rumahnya') - 0.2, s2 = lt > sc.wt('Mesin') - 0.2, s3 = lt > sc.wt('Kita') - 0.2; meja(W, tg, { skHold: null, sayuti: false, pmE: s3 ? 'laugh' : 'smile' }); "
          "const sg = (id, look, x, on, txt, e, h) => hero(W, id, look, RM.x + x, RM.z + 0.9, { expr: on ? e : 'calm', hold: on ? 'sign' : undefined, signText: txt, signUp: on, armR: on ? 0.62 : 0.4, armL: on ? 0.62 : 0.4 }, h, [0, 1], 0.02); "
          "sg('md', LK.MAEDA, -1.0, s1, 'RUMAH:|JEPANG', 'smile', 1.66); sg('sy', LK.SAYUTI, 0.0, s2, 'MESIN TIK:|JERMAN', 'smug', 1.6); sg('sk2', LK.SK, 1.0, s3, 'MERDEKA:|KITA', 'laugh', 1.66); "
          "const P1 = sc.wt('Rumahnya') - 0.3, P2 = sc.wt('Mesin') - 0.3, P3 = sc.wt('Kita') - 0.3, cx = (x) => [RM.x + x * 0.6, 1.0, RM.z + 3.3], lx = (x) => [RM.x + x, 1.55, RM.z + 0.9]; W.cam(cam, [k(0, cx(0), lx(0), 64), k(P1, cx(-1.0), lx(-1.0), 60), k(P2 - 0.1, cx(-1.0), lx(-1.0), 60), k(P2 + 0.15, cx(0), lx(0), 60), k(P3 - 0.1, cx(0), lx(0), 60), k(P3 + 0.15, cx(1.0), lx(1.0), 58), k(sc.dur, cx(0.9), lx(0.9), 56)], lt);",
 'ketik': "room(W); meja(W, tg, { skHold: null, skE: 'smile', syE: 'determined', syArm: 1.5, syArmL: 1.4 }); W.prop('tik', (L) => L.N.mesinTik(false), { pos: [RM.x + 1.15, 0.8, RM.z - 0.5], rot: [0, -Math.PI / 2, 0], scale: 1.3 }); const q = ease((lt - sc.wt('Tanggalnya') + 0.2) / 0.5); "
          "W.prop('ketikBig', (L) => L.N.kertas('ketik'), { pos: [RM.x + 0.9, 1.05, RM.z - 0.5], rot: [0, 0.35, 0], scale: 0.2 + q * 1.3 }); "
          "roomCam(W, cam, lt, sc, [2.6, 1.3, 1.6, 1.2, 1.1, -0.4], [2.2, 1.4, 1.2, 1.0, 1.35, -0.5], 54);",
 'lima': "room(W); meja(W, tg, { skHold: null, skE: 'smug', syE: 'smug', sySay: lt < sc.wt('Itu') ? 'Bukan typo!' : undefined, syArm: 2.6 }); const q = ease((lt - 0.05) / 0.45); "
         "W.prop('kalBig', (L) => L.N.kalender(), { pos: [RM.x + 0.2, 0.8, RM.z - 1.6], rot: [0, 0.1, 0], scale: 0.4 + q * 1.5 }); "
         "roomCam(W, cam, lt, sc, [0.9, 1.4, 1.8, 0.2, 1.7, -1.6], [0.7, 1.45, 1.4, 0.2, 1.75, -1.6], 56);",
 'sampah': "room(W); const th = clamp((lt - sc.wt('Masuk') + 0.6) / 0.7); meja(W, tg, { skHold: null, skE: 'smile', syE: th > 0 ? 'smug' : 'calm', syArm: th > 0 && th < 1 ? 2.6 : 1.3, pmR: false }); "
           "W.prop('remA', (L) => L.N.kertas('remuk'), { pos: [RM.x + 1.6 + th * 1.3, 1.4 + Math.sin(th * Math.PI) * 1.0 - th * 0.7, RM.z - 0.4 - th * 2.2], scale: 0.3, rot: [th * 6, th * 4, 0] }); "
           "if (lt < sc.wt('Udah')) W.prop('remKrt', (L) => L.N.kertas('tulis'), { pos: [RM.x + 1.4, 1.0, RM.z - 0.2], rot: [0, -0.6, 0], scale: 0.5 }); "
           "roomCam(W, cam, lt, sc, [3.2, 1.0, 0.6, 2.2, 0.9, -1.6], [3.3, 0.95, 0.2, 2.4, 0.8, -1.9], 58);",
 'tamat': "room(W); meja(W, tg, { skHold: null, skE: 'smile', pmE: 'laugh', pmR: false }); roomCam(W, cam, lt, sc, [3.3, 0.9, -0.4, 2.9, 0.55, -2.6], [3.3, 0.9, -0.7, 2.9, 0.55, -2.6], 52);",
 'diah': "room(W); meja(W, tg, { skHold: null, skE: 'calm', sayuti: false, pmR: false }); const pk = lt > sc.wt('mungut') - 0.2; "
         "hero(W, 'diah', LK.DIAH, RM.x + 2.3, RM.z - 2.0, { expr: pk ? 'smug' : 'calm', hold: pk ? 'paper' : undefined, armR: pk ? 1.6 : 0.4, lean: pk && lt < sc.wt('itu') ? 0.3 : 0, say: lt > sc.wt('disimpen') && lt < sc.wt('Baru') ? 'Aman sama gue.' : undefined }, 1.64, [0.4, 1], 0.02); "
         "if (pk) W.fx((fx, t, hh) => { for (let q = 0; q < 40; q++) { const a = q * 0.157 + t * 0.6; fx.put(RM.x + 2.5 + Math.cos(a) * 0.5, 1.1 + Math.sin(a * 2) * 0.4 + 0.3, RM.z - 1.8 + Math.sin(a) * 0.5, 0.05, 0.7, '#fff3b0'); } }); "
         "roomCam(W, cam, lt, sc, [1.0, 1.25, 0.9, 2.4, 1.3, -2.0], [1.3, 1.3, 0.3, 2.4, 1.35, -2.0], 54);",
 'malaria': "teras(W, tg, { skE: 'dizzy', skHold: null, skSw: 0.9, skFl: 1, hatta: false, ftE: 'worried', raise: 0, mic: false, crE: 'worried' }); "
            "W.cam(cam, [k(0, [12.6, 1.25, VL.z + 2.4], [VL.x - 0.3, 1.5, VL.z - 0.2], 52), k(sc.dur, [13.0, 1.25, VL.z + 2.1], [VL.x - 0.3, 1.55, VL.z - 0.2], 48)], lt);",
 'teras': "const r = ease((lt - sc.wt('Tiang') + 0.1) / 1.4); teras(W, tg, { skT: lt < sc.wt('Tiang'), raise: lt > sc.wt('Tiang') - 0.1 ? r : 0, crE: lt > sc.wt('Bambu') ? 'shock' : 'determined', crCheer: r > 0.8 }); const up = ease((lt - sc.wt('Tiang') + 0.2) / 0.8); "
          "W.cam(cam, [k(0, [12.4, 1.2, VL.z + 3.6], [VL.x - 0.4, 1.6, VL.z - 0.4], 54), k(sc.wt('Tiang') - 0.1, [12.6, 1.2, VL.z + 3.3], [VL.x - 0.5, 1.6, VL.z - 0.4], 52), k(sc.wt('Tiang') + 0.6, [11.4, 1.0, VL.z + 1.4], [12.9, 4.0, VL.z - 2.2], 58), k(sc.dur, [11.3, 1.0, VL.z + 1.2], [12.9, 5.0, VL.z - 2.2], 58)], lt);",
 'rekaman': "room(W); W.prop('micBig', (L) => L.N.mic(), { pos: [RM.x - 0.9, 0.01, RM.z + 0.6], scale: 1.0 + ease((lt - sc.wt('rekaman') + 0.2) / 0.4) * 0.8 }); "
            "hero(W, 'sk51', LK.SK, RM.x - 0.9, RM.z - 0.3, { expr: 'determined', hold: 'paper', armR: 1.15, talk: true }, 1.66, [0, 1], 0.02); for (let i = 0; i < 3; i++) ext(W, 'rri' + i, LK.M[i + 1], RM.x + 1.2 + i * 0.7, RM.z - 1.6 + (i % 2) * 0.5, { expr: ['calm', 'smile', 'determined'][i], hold: i === 1 ? 'paper' : undefined, armR: i === 1 ? 1.2 : 0.4 }, 1.6, [-1, 0.4], 0.02); "
            "roomCam(W, cam, lt, sc, [0.6, 1.4, 2.8, -0.8, 1.6, -0.3], [0.3, 1.45, 2.2, -0.8, 1.65, -0.3], 54);",
 'punch': "day(W); tongRaksasa(W, tg, { n: 10, front: false, expr: lt > sc.wt('negara') - 0.2 ? 'shock' : 'worried' }); const st = lt > sc.wt('jangan') - 0.2; "
          "hero(W, 'tks', LK.SAMPAH, TB.x - 2.4, TB.z + 1.0, { expr: st ? 'shock' : 'calm', walk: !st, armR: 1.6, armL: 1.5, lean: 0.15 }, 1.62, [1, -0.6]); W.prop('gerSp', (L) => L.Q.gerobak('#4a6a3a', 'SAMPAH'), { pos: [TB.x - 3.6, 0.18, TB.z + 1.8], rot: [0, -0.6, 0] }); "
          "hero(W, 'stop', LK.PM[2], TB.x - 1.2, TB.z + 2.4, { expr: 'panic', armR: 2.8, armL: 2.7, say: st ? 'JANGAN!' : undefined, talk: st }, 1.6, [-0.6, -0.4]); "
          "if (lt > sc.wt('negara') - 0.2) W.fx((fx, t, hh) => { for (let q = 0; q < 90; q++) { const a = hh(q) * 6.28, r = 0.4 + ((t * 0.6 + hh(q * 3)) % 1) * 2.4; fx.put(TB.x - 0.4 + Math.cos(a) * r, 2.2 + Math.sin(a) * r * 0.8, TB.z + 0.6, 0.12, 0.8 * (1 - r / 2.8), ['#ffd166', '#ffffff', '#ff6b6b'][q % 3]); } }); "
          "streetCam(W, cam, lt, sc, [[0, [-5.4, 1.0, 7.0], [-0.8, 2.0, 0.8], 54], [sc.wt('negara') - 0.3, [-4.6, 0.85, 5.8], [-0.4, 2.6, 0.3], 52], [sc.dur, [-5.6, 0.75, 5.2], [0.0, 3.4, 0], 54]]);",
}
OVER = {
 'hook': "tag(ctx, 540, 300, 'Isinya: naskah Proklamasi', 'gold', at(sc, lt, 'sampah'));",
 'aneh': "tag(ctx, 540, 300, 'Spoiler: makin aneh', 'pink', at(sc, lt, 'aneh', 0.3));",
 'culik': "chapter(ctx, lt, 'BAB 1', 'Diculik'); const a = at(sc, lt, 'Enam', 0.1, 0.3) * (1 - at(sc, lt, 'Pelakunya', 0.1, 0.25)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt - sc.wt('Enam') + 0.1, '16 Agustus 1945', 'Subuh, Jakarta', 'TANGGAL'); ctx.restore(); } tag(ctx, 540, 300, 'Pelaku: pemuda bangsa sendiri', 'red', at(sc, lt, 'sendiri'));",
 'dengklok': "const a = ease(lt / 0.3) * (1 - at(sc, lt, 'Tuntutannya', 0.1, 0.25)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt, 'Rengasdengklok', 'Karawang, Jawa Barat', 'LOKASI'); ctx.restore(); } tag(ctx, 540, 300, 'Tuntutan: proklamasi sekarang', 'gold', at(sc, lt, 'merdeka'));",
 'maeda': "const a = at(sc, lt, 'Naskahnya', 0.1, 0.3) * (1 - at(sc, lt, 'Di', 0.1, 0.25)); tag(ctx, 540, 300, 'Malam 16 → 17 Agustus', 'blue', a); const b = at(sc, lt, 'rumah', 0.1, 0.35); if (b > 0) { ctx.save(); ctx.globalAlpha = b; label(ctx, lt - sc.wt('rumah') + 0.1, 'Rumah Laksamana Maeda', 'Perwira Angkatan Laut Jepang', 'JL. IMAM BONJOL 1'); ctx.restore(); }",
 'sahur': "tag(ctx, 540, 300, 'Bulan Ramadan', 'green', at(sc, lt, 'puasa') * (1 - at(sc, lt, 'Menunya', 0.1, 0.2))); root.C3D.card(ctx, lt - sc.wt('nasi') + 0.1, [['Nasi', '0', 0, 'red'], ['Roti', '✓', 1, 'gold'], ['Telur', '✓', 1, 'gold'], ['Ikan sarden', '✓', 1, 'blue']], { title: 'Menu sahur, 17 Agustus 1945', y0: 260, note: lt > sc.wt('sarden') - 0.1 ? 'Sumber: memoar Bung Hatta' : '' });",
 'coret': "tag(ctx, 540, 300, 'Konsep: tulisan tangan Bung Karno', 'gold', at(sc, lt, 'nulis') * (1 - at(sc, lt, 'Persis', 0.1, 0.2))); tag(ctx, 540, 300, 'Mood: PR jam 3 pagi', 'pink', at(sc, lt, 'pagi'));",
 'kanji': "stampT(ctx, 540, 560, '漢字', at(sc, lt, 'kanji', 0.05, 0.25), 1.0, '#ff6b6b');",
 'jerman': "const a = at(sc, lt, 'dipinjem', 0.1, 0.35); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt - sc.wt('dipinjem') + 0.1, 'Mesin tik pinjaman', 'Kantor Angkatan Laut Jerman', 'TENGAH MALAM'); ctx.restore(); }",
 'twist': "chapter(ctx, lt, 'PLOT TWIST', '🇯🇵 + 🇩🇪 = 🇮🇩?', 1.2);",
 'ketik': "tag(ctx, 540, 300, 'Juru ketik: Sayuti Melik', 'gold', ease(lt / 0.3) * (1 - at(sc, lt, 'Tanggalnya', 0.1, 0.2))); tag(ctx, 540, 300, 'Djakarta, 17-8-’05', 'red', at(sc, lt, 'lima'));",
 'lima': "root.C3D.card(ctx, lt - sc.wt('Itu') + 0.1, [['Tahun Jepang (kalender Kōki)', '2605', 1, 'red'], ['Tahun Masehi', '1945', 1, 'gold']], { title: 'Kenapa ’05?', y0: 260, note: lt > sc.wt('lima') - 0.1 ? '05 = 2605 = 1945' : '' });",
 'sampah': "tag(ctx, 540, 300, 'Naskah tulisan tangan → tong sampah', 'red', at(sc, lt, 'Masuk'));",
 'tamat': "const e = sc.wt('Eh'), a = lt < e - 0.05 ? 1 : 1 - ease((lt - e + 0.05) / 0.15); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#060608'; ctx.fillRect(0, 0, 1080, 1920); ctx.font = '400 120px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#f4efe2'; ctx.fillText('Tamat.', 540, 940); ctx.font = 'italic 400 64px Georgia, serif'; ctx.globalAlpha = a * ease((lt - sc.wt('Merdeka') + 0.1) / 0.3); ctx.fillText('Merdeka.', 540, 1040); ctx.restore(); } tag(ctx, 540, 300, 'Belum.', 'red', at(sc, lt, 'belum'));",
 'diah': "const a = ease(lt / 0.3) * (1 - at(sc, lt, 'disimpen', 0.1, 0.25)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt, 'B.M. Diah', 'Wartawan', 'PENYELAMAT NASKAH'); ctx.restore(); } const y = Math.round(1945 + 47 * ease((lt - sc.wt('disimpen')) / 1.6)); const b = at(sc, lt, 'disimpen', 0.1, 0.3); if (b > 0) cardBox(ctx, 'DISIMPAN SAMPAI', lt > sc.wt('dua') - 0.1 ? 'Mei 1992 → negara' : String(Math.min(y, 1992)), b);",
 'malaria': "root.C3D.card(ctx, lt - sc.wt('demam') + 0.1, [['Suhu badan', 'tinggi', 0.92, 'red'], ['Begadang', 'semalaman', 0.85, 'gold']], { title: '17 Agustus, pagi', y0: 260, note: lt > sc.wt('Malaria') - 0.1 ? 'Diagnosis: malaria' : '' });",
 'teras': "const a = ease(lt / 0.3) * (1 - at(sc, lt, 'Tiang', 0.1, 0.25)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt, 'Pegangsaan Timur 56', 'Jam 10.00 · 17 Agustus 1945', 'PROKLAMASI'); ctx.restore(); } tag(ctx, 540, 300, 'Tiang: bambu dadakan', 'gold', at(sc, lt, 'Bambu'));",
 'rekaman': "const a = at(sc, lt, 'rekaman', 0.1, 0.35); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt - sc.wt('rekaman') + 0.1, 'Rekaman ulang', 'Studio RRI, 1951', 'SUARA PROKLAMASI'); ctx.restore(); } stampT(ctx, 540, 640, '1951', at(sc, lt, 'satu', 0.05, 0.25), 0.8, '#ffd166');",
 'punch': "tag(ctx, 540, 300, 'Isinya: negara', 'gold', at(sc, lt, 'negara'));",
}
SFX = """[{ scene: 'hook', at: 0, type: 'swell', dur: 3, gain: 0.3 }, { scene: 'hook', word: 'dibuang', type: 'crumble', gain: 0.6 }, { scene: 'hook', word: 'sampah', type: 'thump', gain: 0.7 },
    { scene: 'aneh', at: 0.15, type: 'thump', gain: 0.5 }, { scene: 'aneh', at: 0.45, type: 'thump', gain: 0.5 }, { scene: 'aneh', at: 0.8, type: 'thump', gain: 0.5 }, { scene: 'aneh', word: 'aneh', type: 'boing', gain: 0.5 },
    { scene: 'culik', at: 0.05, type: 'whoosh', gain: 0.5 }, { scene: 'culik', word: 'diculik', type: 'scratch', gain: 0.6 }, { scene: 'culik', word: 'sendiri', type: 'thump', gain: 0.6 },
    { scene: 'dengklok', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'dengklok', word: 'merdeka', type: 'chatter', dur: 1.2, gain: 0.5 },
    { scene: 'maeda', at: 0.05, type: 'creak', gain: 0.4 }, { scene: 'maeda', word: 'Jepang', type: 'gong', gain: 0.35 },
    { scene: 'sahur', word: 'nasi', type: 'slideDown', gain: 0.5 }, { scene: 'sahur', word: 'roti', type: 'pop', gain: 0.5 }, { scene: 'sahur', word: 'telur', type: 'pop', gain: 0.5 }, { scene: 'sahur', word: 'sarden', type: 'boing', gain: 0.6 },
    { scene: 'coret', word: 'Coret', type: 'brush', gain: 0.5 }, { scene: 'coret', word: 'coret', type: 'brush', gain: 0.5 }, { scene: 'coret', word: 'pagi', type: 'tick', gain: 0.5 },
    { scene: 'kanji', word: 'kanji', type: 'thump', gain: 0.8 }, { scene: 'jerman', at: 0.05, type: 'rumble', dur: 2.5, gain: 0.35 }, { scene: 'jerman', word: 'Jerman', type: 'clang', gain: 0.5 },
    { scene: 'twist', word: 'Plot', type: 'scratch', gain: 0.7 }, { scene: 'twist', word: 'Rumahnya', type: 'pop', gain: 0.5 }, { scene: 'twist', word: 'Mesin', type: 'pop', gain: 0.5 }, { scene: 'twist', word: 'Kita', type: 'chime', gain: 0.6 },
    { scene: 'ketik', word: 'ngetik', type: 'clacks', dur: 1.6, gain: 0.6 }, { scene: 'ketik', word: 'lima', type: 'thump', gain: 0.7 }, { scene: 'lima', word: 'typo', type: 'boing', gain: 0.5 }, { scene: 'lima', word: 'lima', type: 'chime', gain: 0.5 },
    { scene: 'sampah', word: 'Masuk', type: 'crumble', gain: 0.6 }, { scene: 'sampah', word: 'sampah', type: 'thump', gain: 0.6 },
    { scene: 'tamat', word: 'Eh', type: 'scratch', gain: 0.7 }, { scene: 'diah', word: 'mungut', type: 'pop', gain: 0.5 }, { scene: 'diah', word: 'disimpen', type: 'tick', gain: 0.4 }, { scene: 'diah', word: 'dua', type: 'chime', gain: 0.5 },
    { scene: 'malaria', word: 'Malaria', type: 'slideDown', gain: 0.5 }, { scene: 'teras', word: 'dibacain', type: 'swell', dur: 2, gain: 0.3 }, { scene: 'teras', word: 'Bambu', type: 'boing', gain: 0.5 },
    { scene: 'rekaman', word: 'rekaman', type: 'scratch', gain: 0.5 }, { scene: 'rekaman', word: 'satu', type: 'thump', gain: 0.6 }, { scene: 'punch', word: 'diangkut', type: 'thump', gain: 0.5 }, { scene: 'punch', word: 'negara', type: 'chime', gain: 0.7 }]"""
MOOD = "{ hook: 'tense', aneh: 'light', culik: 'action', dengklok: 'light', maeda: 'calm', sahur: 'light', coret: 'light', kanji: 'tense', jerman: 'action', twist: 'light', ketik: 'light', lima: 'light', sampah: 'calm', tamat: 'silent', diah: 'light', malaria: 'tense', teras: 'calm', rekaman: 'light', punch: 'light' }"
