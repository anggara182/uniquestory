FACTS = """ * Facts: Momofuku Ando (b. 5 Mar 1910). 1957: a credit union where he was a director went bankrupt; he lost everything
 * but a rented house in Ikeda, Osaka (Nissin founder page; nippon.com). He remembered the long post-war queues in the cold
 * for a bowl of ramen at a black-market stall. He built a shed in his backyard and worked alone for a full year without a
 * day off, sleeping ~4 h a night. Watching his wife fry tempura (moisture escaping from the batter) gave him flash-frying:
 * fried noodles are dried, keep for months and rehydrate in hot water. Chicken Ramen: 25 Aug 1958, ¥35 when a bundle of
 * udon cost ¥6 (Nissin). 1966 trip to the US: buyers broke the noodles into paper cups and ate with forks → Cup Noodles,
 * 18 Sep 1971. WINA 2024: Indonesia 2nd in the world, ~14.68 billion servings (China/HK 1st).
 * Sources: nissin.com/en_jp/about/founder; nippon.com "Ando Momofuku"; instantnoodles.org demand table; WINA press 2025."""
OPTS = "{}"
POST = """{ tags: ['#mieinstan', '#faktaunik', '#sejarah', '#jepang', '#makanan'],
      caption: 'Mi instan yang kamu seduh jam 2 pagi… diciptain bapak-bapak yang baru BANGKRUT 🍜\\n\\nMomofuku Ando, 1957–1958: kehilangan hampir semua harta, setahun ngoprek sendirian di gudang belakang rumah, dapet ide dari tempura istrinya. Lahirlah Chicken Ramen.\\n\\nKamu tim kuah diminum, atau dibuang? 👇\\n\\n#mieinstan #faktaunik #sejarah #jepang #makanan #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#e8823a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' },
    ANDO: { robe: '#3a3a44', outfit: 'shirt', hair: 'side', hairColor: '#1a1418', glasses: true, bottom: '#2a2a30' },
    MASAKO: { robe: '#c8506a', outfit: 'dress', hair: 'bun', hairColor: '#1a1418' },
    Q: [{ robe: '#5a5a62', outfit: 'shirt', hat: 'worker', bottom: '#3a3a40', stubble: true }, { robe: '#6a5a4a', outfit: 'dress', hair: 'bun', hairColor: '#1a1418' }, { robe: '#4a5a6a', outfit: 'shirt', hair: 'mop', bottom: '#2a2a30' }, { robe: '#7a6a5a', outfit: 'robe', hair: 'side', hairColor: '#2a2022', glasses: true }, { robe: '#4a4a52', outfit: 'shirt', hat: 'worker', bottom: '#2a2a30' }, { robe: '#8a4a3a', outfit: 'dress', hair: 'bob', hairColor: '#1a1418' }],
    US: [{ robe: '#c8a06a', outfit: 'suit', hair: 'side', hairColor: '#d8b45a', bottom: '#3a3a42', tie: true }, { robe: '#5a7ab8', outfit: 'shirt', hair: 'slick', hairColor: '#6a3a22', bottom: '#2a2a30' }],
    WARGA: [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42', stubble: true }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#2fa86a', outfit: 'tee', hair: 'mop', bottom: '#2f2f38' }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#7a3aa8', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f0e6' }],
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const ando = (W, x, z, o = {}, dir = [0, 1]) => W.actor('ando', LK.ANDO, x, z, { expr: 'calm', ...o }, { h: 1.66, dir });
  const mi = (W, key, pos, s, ry = 0, o = {}) => { const m = W.prop(key, (L) => L.MG.bungkusMi('CHICKEN|RAMEN', { face: true }), { pos, rot: [0, ry, 0], scale: s }); if (m.userData.set) m.userData.set(o); return m; };
  const GD = { x: 0, z: -24 };
  const shed = (W) => { W.prop('gudang', (L) => L.MG.gudang('GUDANG ANDO'), { pos: [GD.x, 0.02, GD.z] }); };
"""
WORLD = {
 'hook': "W.time('night'); W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK });"
   "const X = 0.2, Z = -2;"
   "W.actor('kamu', LK.KAMU, X, Z, { expr: lt > sc.wt('bangkrut') ? 'shock' : 'sleepy', anim: lt > sc.wt('bangkrut') ? 'startle' : 'eat', animT0: lt > sc.wt('bangkrut') ? sc.wt('bangkrut') : 0 }, { h: 1.5, dir: [0, 1] });"
   "W.prop('meja', (L) => L.L5.meja(0.8, 0.5, 0.6), { pos: [X, 0.02, Z + 0.75] });"
   "W.prop('mk', (L) => L.MG.mangkok(), { pos: [X - 0.1, 0.62, Z + 0.75], scale: 0.9 }); steam(W, X - 0.1, 0.8, Z + 0.75, 0.8);"
   "mi(W, 'miG', [X + 1.5, 0.02, Z - 1.2], pop(sc, lt, 'bangkrut', 0.1, 0.35) * 3.6, -0.3, { look: -0.6, brow: lt > sc.wt('bangkrut') ? -0.8 : 0, eyes: lt > sc.wt('bangkrut') ? 0.4 : 0 });"
   "board(W, 'b1', 'BANGKRUT', [X + 1.5, 3.05, Z - 1.1], pop(sc, lt, 'bangkrut') * out(sc, lt, 'gudang'), { ...RED, ry: -0.3 });"
   "board(W, 'b2', 'DI GUDANG!', [X + 1.4, 3.05, Z - 1.1], pop(sc, lt, 'rumah'), { ...YEL, w: 1.6, ry: -0.3 });"
   "board(W, 'jam', '02.00', [X - 1.4, 2.3, Z - 0.8], 1, { bg: '#141418', fg: '#ff4a4a', font: 'bold 80px monospace', w: 1.0, h: 0.42, ry: 0.25 });"
   "W.focus(X, Z, 12); const A = { x: X + 0.5, z: Z - 0.3, y: 0, h: 2.6, size: 3.6, az: -12, el: 10, mm: 45 };"
   "W.cam(cam, [W.shot({ t: 0, ...A, size: 2.6, x: X }), W.shot({ t: sc.wt('bangkrut') - 0.2, ...A, size: 2.9, x: X }), W.shot({ t: sc.wt('bangkrut') + 0.6, ...A }), W.shot({ t: sc.dur, ...A, size: 4.0 })], lt);",
 'bangkrut': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = -0.3, Z = -7;"
   "const crash = lt > sc.wt('bangkrut');"
   "ando(W, X, Z, { expr: crash ? (lt > sc.wt('kontrakan') ? 'worried' : 'shock') : 'smile', anim: [{ t: 0, a: 'proud' }, { t: sc.wt('Koperasi'), a: 'explain' }, { t: sc.wt('bangkrut'), a: 'recoil' }, { t: sc.wt('Sisa'), a: 'slump' }] }, [0.2, 1]);"
   "board(W, 'jp', 'JEPANG · 1957', [X + 1.5, 2.9, Z - 0.6], pop(sc, lt, 'Jepang') * out(sc, lt, 'Momofuku'), NAVY);"
   "board(W, 'nm', 'MOMOFUKU ANDO · 47', [X, 2.25, Z - 0.05], pop(sc, lt, 'Momofuku') * out(sc, lt, 'Koperasi'), { ...WHT, w: 1.8, font: 'bold 44px Arial' });"
   "const kq = clamp((lt - sc.wt('Koperasi') + 0.1) / 0.4), fall = Math.max(0, lt - sc.wt('bangkrut'));"
   "W.prop('kop', (L) => L.R.papan('KOPERASI', { w: 2.0, h: 0.55, posts: true, bg: '#2a6a3a', fg: '#ffffff', font: 'bold 64px Arial' }), { pos: [X + 1.6, 0.02, Z - 1.4], rot: [-Math.min(1.45, fall * fall * 5), -0.2, 0], scale: kq <= 0 ? 0.001 : ease(kq) });"
   "W.prop('koin', (L) => L.MG.koin(9), { pos: [X - 1.2, 0.02, Z + 0.6], scale: (crash ? Math.max(0.001, 1 - (lt - sc.wt('bangkrut')) * 1.5) : 1) * 2.4 });"
   "puff(W, X + 1.6, 0.2, Z - 0.6, sc.wt('bangkrut') + 0.25, lt, '#8a7a6a', 60, 1.0);"
   "board(W, 'sisa', 'SISA: KONTRAKAN', [X - 0.6, 2.5, Z + 0.2], pop(sc, lt, 'kontrakan'), { ...YEL, w: 1.9, font: 'bold 50px Arial', ry: 0.1 });"
   "W.focus(X, Z, 12); const A = { x: X + 0.4, z: Z - 0.4, y: 0, h: 2.4, size: 3.4, az: 18, el: 10, mm: 45 }, B = { x: X - 0.3, z: Z, y: 0, h: 2.4, size: 3.6, az: -14, el: 10, mm: 45 };"
   "W.cam(cam, [W.shot({ t: 0, ...A, size: 2.9 }), W.shot({ t: sc.wt('Koperasi') - 0.3, ...A }), W.shot({ t: sc.wt('bangkrut') + 0.3, ...A, size: 4.2 }), W.shot({ t: sc.wt('Sisa') - 0.2, ...A, size: 4.2 }), W.shot({ t: sc.wt('kontrakan') + 0.3, ...B }), W.shot({ t: sc.dur, ...B, size: 3.3 })], lt);",
 'antre': "W.buckets(false); W.preset('warga', lt, tg, { skip: [...SKIPK, 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'] }); W.light({ sun: 2.2, sunCol: '#dfe8ff', hemi: 0.7 }); W.grade({ sat: 0.75, warm: -0.05, vig: 0.4, grain: 0.04, lift: 0.03 });"
   "const Z0 = -12; W.prop('ger', (L) => L.Q.gerobak('#8a3a2a', 'RAMEN'), { pos: [0.6, 0.02, Z0 - 1.6], rot: [0, -0.3, 0] }); steam(W, 0.6, 1.3, Z0 - 1.5, 1.4, 60);"
   "for (let i = 0; i < 5; i++) W.actor('q' + i, LK.Q[i % 6], 0.7 - i * 0.12 + (i % 2) * 0.15, Z0 + i * 0.7, { expr: i % 3 ? 'sleepy' : 'worried', anim: i % 2 ? 'shiver' : 'tapFoot', animSpeed: 0.8 + hsh(i) * 0.4 }, { h: 1.55 + hsh(i * 3) * 0.15, dir: [0, -1] });"
   "W.fx((fx, t, hh) => { for (let i = 0; i < 260; i++) { const q = (t * 0.25 + hh(i)) % 1; fx.put((hh(i * 3) - 0.5) * 8, 5 - q * 5, Z0 + 4 + (hh(i * 7) - 0.5) * 12, 0.04, 0.8, '#ffffff'); } });"
   "board(W, 'th', 'ABIS PERANG', [-0.9, 2.5, Z0 + 2.2], pop(sc, lt, 'perang'), { ...WHT, ry: 0.3 }); board(W, 'rm', 'RAMEN', [0.6, 2.6, Z0 - 1.7], pop(sc, lt, 'ramen'), { ...RED, w: 1.3, ry: -0.1 });"
   "ando(W, -1.3, Z0 + 2.6, { expr: 'worried', anim: 'thinking' }, [0.4, -1]);"
   "W.focus(0, Z0, 14); const A = { x: 0.1, z: Z0 + 2, y: 0, h: 1.8, size: 4.4, az: 6, el: 9, mm: 45 }, B = { x: 0.3, z: Z0, y: 0, h: 2.6, size: 4.0, az: 4, el: 9, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('semangkuk'), 5.0, 3.8);",
 'gudang': "W.buckets(false); W.preset('warga', lt, tg, { skip: [...SKIPK, 'tr0', 'tr2', 'tr4', 'tr6', 'tr8', 'tr10', 'tr12', 'tr14', 'tr16', 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'] }); rame(W); shed(W);"
   "const wk = clamp(lt / Math.max(0.5, sc.wt('lab'))), ax = GD.x - 0.4, az = GD.z - 0.2 + (1 - ease(wk)) * 3;"
   "ando(W, ax, az, { walk: wk < 1, expr: lt > sc.wt('sendiri', 1) ? 'smug' : 'determined', anim: wk < 1 ? undefined : [{ t: 0, a: 'hammer' }, { t: sc.wt('Alatnya'), a: 'present' }, { t: sc.wt('Pegawainya'), a: 'shrug' }, { t: sc.wt('sendiri', 1), a: 'thumbsUp' }] }, wk < 1 ? [0, -1] : [0.3, 1]);"
   "board(W, 'al', 'ALAT RAKITAN', [GD.x + 0.6, 2.9, GD.z + 1.4], pop(sc, lt, 'Alatnya') * out(sc, lt, 'Pegawainya'), { ...WHT, w: 1.7, font: 'bold 50px Arial' });"
   "board(W, 'pg', 'PEGAWAI: 1', [GD.x + 0.6, 2.9, GD.z + 1.4], pop(sc, lt, 'sendiri', 0.05, 0.25, 1), { ...YEL, w: 1.6 });"
   "W.focus(GD.x, GD.z, 12); const A = { x: GD.x, z: GD.z, y: 0, h: 2.6, size: 6.0, az: 10, el: 10, mm: 45 }, B = { x: GD.x - 0.2, z: GD.z, y: 0, h: 2.4, size: 3.6, az: 14, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Alatnya'), 7.0, 3.3);",
 'gagal': "W.buckets(false); W.preset('warga', lt, tg, { skip: [...SKIPK, 'tr0', 'tr2', 'tr4', 'tr6', 'tr8', 'tr10', 'tr12', 'tr14', 'tr16', 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'] }); rame(W, { sun: 3.2 }); shed(W);"
   "const ts = [sc.wt('Gagal', 0), sc.wt('Gagal', 1), sc.wt('Gagal', 2)], nf = ts.filter((t) => lt > t - 0.05).length;"
   "ando(W, GD.x - 0.4, GD.z - 0.4, { expr: nf === 0 ? 'determined' : nf < 3 ? 'frown' : 'cry', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('Tidurnya'), a: 'breathHeavy' }, { t: ts[0], a: 'facepalm' }, { t: ts[1], a: 'headShake' }, { t: ts[2], a: 'slump' }] }, [0.2, 1]);"
   "ts.forEach((t, i) => puff(W, GD.x - 1.0, 1.4, GD.z - 0.8, t, lt, '#3a3a3a', 70, 0.6));"
   "board(W, 'th', '0 HARI LIBUR', [GD.x, 2.95, GD.z + 1.4], pop(sc, lt, 'Setahun') * out(sc, lt, 'Tidurnya'), { ...NAVY, w: 1.7, font: 'bold 52px Arial' });"
   "board(W, 'td', 'TIDUR 4 JAM', [GD.x, 2.95, GD.z + 1.4], pop(sc, lt, 'Tidurnya') * out(sc, lt, 'Gagal'), { ...WHT, w: 2.0 });"
   "board(W, 'gg', 'GAGAL ×' + Math.max(1, nf), [GD.x, 2.95, GD.z + 1.4], nf ? popT(lt, ts[nf - 1]) : 0.001, { ...RED, w: 1.9 });"
   "W.focus(GD.x, GD.z, 12); const A = { x: GD.x - 0.2, z: GD.z, y: 0, h: 2.6, size: 3.8, az: -10, el: 10, mm: 50 };"
   "W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: ts[0] - 0.2, ...A, size: 3.4 }), W.shot({ t: ts[2] + 0.1, ...A, size: 2.8 }), W.shot({ t: sc.dur, ...A, size: 2.7 })], lt);",
 'tempura': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0.3, Z = -15;"
   "W.prop('wajan', (L) => L.MG.wajan(), { pos: [X, 0.02, Z], rot: [0, 0, 0], scale: 1.15 });"
   "W.actor('masako', LK.MASAKO, X + 0.9, Z - 0.5, { expr: 'smile', anim: 'typing', animSpeed: 0.7 }, { h: 1.56, dir: [-1, 0.4] });"
   "const look = lt > sc.wt('bengong'); ando(W, X - 1.5, Z + 0.6, { expr: look ? 'shock' : 'calm', anim: look ? [{ t: 0, a: 'idle' }, { t: sc.wt('bengong'), a: 'startle' }, { t: sc.wt('Adonan'), a: 'point' }] : 'walk', say: lt > sc.wt('Adonan') - 0.2 && lt < sc.wt('kabur') + 0.4 ? 'Eh… airnya kabur!' : undefined }, [1, -0.2]);"
   "W.fx((fx, t, hh) => { for (let i = 0; i < 90; i++) { const q = (t * 0.9 + hh(i)) % 1; fx.put(X + (hh(i * 3) - 0.5) * 0.7, 0.62 + q * 1.4, Z + (hh(i * 7) - 0.5) * 0.6, 0.05 + q * 0.12, (1 - q) * 0.6, i % 4 ? '#fff6e0' : '#ffd28a'); } });"
   "board(W, 'tp', 'TEMPURA', [X + 0.4, 2.7, Z - 0.6], pop(sc, lt, 'tempura'), { ...YEL, w: 1.7 });"
   "board(W, 'bl', 'BOLONG-BOLONG', [X + 0.2, 2.2, Z - 0.6], pop(sc, lt, 'bolong'), { ...WHT, w: 1.8, font: 'bold 50px Arial' });"
   "W.focus(X, Z, 12); const A = { x: X - 0.4, z: Z, y: 0, h: 2.6, size: 4.2, az: -4, el: 10, mm: 45 }, B = { x: X, z: Z, y: 0, h: 1.3, size: 2.4, az: -4, el: 18, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Adonan'), null, 2.0);",
 'goreng': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0.2, Z = -9;"
   "ando(W, X - 1.3, Z + 0.3, { expr: lt > sc.wt('ngembang') ? 'laugh' : 'determined', anim: [{ t: 0, a: 'pointUp' }, { t: sc.wt('kering'), a: 'count' }, { t: sc.wt('ngembang'), a: 'victory' }] }, [0.6, 1]);"
   "const g0 = clamp((lt - sc.wt('ngembang') + 0.1) / 0.6); W.prop('mk', (L) => L.MG.mangkok(), { pos: [X + 0.5, 0.02, Z - 0.6], scale: (lt < sc.wt('kering') ? 0.001 : popT(lt, sc.wt('kering'), 0.3)) * (2.2 + ease(g0) * 3.2) });"
   "steam(W, X + 0.7, 0.6 + ease(g0) * 0.4, Z - 0.6, 2 + ease(g0) * 2, 50);"
   "mi(W, 'miS', [X + 1.8, 0.02, Z - 0.2], pop(sc, lt, 'kering') * 2.4, -0.4, { look: -0.8, brow: 0.5 });"
   "board(W, 'kr', 'KERING · AWET', [X + 0.4, 2.8, Z - 0.3], pop(sc, lt, 'kering') * out(sc, lt, 'disiram'), { ...WHT, w: 1.8, font: 'bold 50px Arial' });"
   "board(W, 'ng', '+ AIR = MI!', [X + 0.4, 3.4, Z - 0.6], pop(sc, lt, 'ngembang'), { ...GRN, w: 1.7 });"
   "W.focus(X, Z, 12); const A = { x: X - 0.2, z: Z - 0.2, y: 0, h: 2.6, size: 4.0, az: -6, el: 10, mm: 45 };"
   "W.cam(cam, [W.shot({ t: 0, ...A, size: 3.4, x: X - 1.0 }), W.shot({ t: sc.wt('disiram') - 0.3, ...A }), W.shot({ t: sc.wt('ngembang') + 0.5, ...A, size: 5.2, lift: 0.4 }), W.shot({ t: sc.dur, ...A, size: 5.4, lift: 0.4 })], lt);",
 'tamat': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0, Z = -4;"
   "mi(W, 'miH', [X + 0.9, 0.02, Z - 0.5], pop(sc, lt, 'Chicken', 0.1, 0.35) * 3.2, -0.2, { look: -0.4, brow: lt > sc.wt('belum') ? 1 : 0.3 });"
   "ando(W, X - 0.9, Z + 0.3, { expr: lt > sc.wt('belum') ? 'shock' : 'proud', anim: lt > sc.wt('belum') ? 'startle' : 'present', animT0: lt > sc.wt('belum') ? sc.wt('belum') : 0 }, [0.4, 1]);"
   "board(W, 'tg', '25 AGT 1958', [X + 0.9, 3.2, Z - 0.4], pop(sc, lt, 'Agustus') * out(sc, lt, 'Tamat'), { ...NAVY, w: 1.7 });"
   "confetti(W, X, 1.5, Z, sc.wt('Chicken'), lt); tamat(W, sc, lt, [X - 0.2, 2.6, Z + 0.4], 0);"
   "W.focus(X, Z, 12); const A = { x: X, z: Z, y: 0, h: 2.6, size: 4.0, az: 8, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.4);",
 'mahal': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0, Z = -4;"
   "mi(W, 'miH', [X + 0.9, 0.02, Z - 0.5], 3.2, -0.2, { look: 0.3, brow: lt > sc.wt('mewah') ? 0.8 : 0 });"
   "W.prop('udon', (L) => L.MG.mangkok({ col: '#2a6ab8' }), { pos: [X - 1.1, 0.02, Z - 0.3], scale: pop(sc, lt, 'Udon') * 2.0 });"
   "board(W, 'p1', '¥35', [X + 0.9, 2.9, Z - 0.4], pop(sc, lt, 'tiga'), { ...RED, w: 1.2, font: 'bold 80px Arial' }); board(W, 'p2', '¥6', [X - 1.1, 1.7, Z - 0.3], pop(sc, lt, 'Enam'), { ...WHT, w: 0.9, font: 'bold 80px Arial' });"
   "board(W, 'mw', 'MEWAH!', [X - 0.2, 3.5, Z - 0.6], pop(sc, lt, 'mewah'), { ...YEL, w: 1.4 });"
   "for (let i = 0; i < 3; i++) W.actor('w' + i, LK.WARGA[i + 2], X - 1.8 + i * 1.6, Z + 1.6 + (i % 2) * 0.4, { expr: lt > sc.wt('tiga') ? 'shock' : 'calm', anim: lt > sc.wt('tiga') ? ['recoil', 'facepalm', 'startle'][i] : 'idle', animT0: sc.wt('tiga') + i * 0.15, back: true }, { h: 1.6, dir: [0, -1] });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z, y: 0, h: 2.6, size: 4.6, az: 0, el: 12, mm: 45 }; W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('Udon') - 0.2, ...A }), W.shot({ t: sc.wt('Enam') + 0.3, ...A, size: 5.0, x: X - 0.3 }), W.shot({ t: sc.dur, ...A, size: 5.2, x: X - 0.3 })], lt);",
 'cup': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0, Z = 3;"
   "board(W, 'us', 'AMERIKA 1966', [X + 0.9, 2.9, Z - 1.2], pop(sc, lt, 'Amerika') * out(sc, lt, 'Lima'), { ...NAVY, w: 1.8 });"
   "for (let i = 0; i < 2; i++) { W.actor('us' + i, LK.US[i], X + 0.6 + i * 1.3, Z - 0.6 - i * 0.6, { expr: 'smile', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('matahin'), a: 'pull' }, { t: sc.wt('garpu'), a: 'eat' }] }, { h: 1.72, dir: [-0.5, 1] });"
   "  W.prop('cup' + i, (L) => L.MG.cupMi('CHICKEN|RAMEN'), { pos: [X + 0.6 + i * 1.3 + 0.35, 0.95, Z - 0.3 - i * 0.6], scale: lt > sc.wt('gelas') ? 0.6 : 0.001 }); }"
   "ando(W, X - 1.2, Z + 0.4, { expr: lt > sc.wt('garpu') ? 'shock' : 'calm', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('garpu'), a: 'pointUp' }] }, [0.6, 0.6]);"
   "const cu = clamp((lt - sc.wt('cup') + 0.1) / 0.4); W.prop('cupG', (L) => L.MG.cupMi('CUP|NOODLE'), { pos: [X + 0.2, 0.02, Z - 2.4], scale: cu <= 0 ? 0.001 : (1 + Math.sin(Math.min(1, cu) * Math.PI) * 0.2) * 7 });"
   "board(W, 'y71', '1971', [X + 0.2, 3.3, Z - 2.0], pop(sc, lt, 'cup'), YEL);"
   "W.focus(X, Z, 12); const A = { x: X + 0.2, z: Z - 0.3, y: 0, h: 2.0, size: 3.8, az: 8, el: 10, mm: 45 }, B = { x: X + 0.2, z: Z - 1.6, y: 0, h: 3.0, size: 5.4, az: 0, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Lima'), null, 5.0);",
 'indo': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0, Z = 9;"
   "W.prop('ger', (L) => L.Q.gerobak('#2f8ab8', 'WARMINDO'), { pos: [X + 1.3, 0.02, Z - 1.8], rot: [0, -0.4, 0] });"
   "for (let i = 0; i < 5; i++) { const x = X - 1.6 + i * 0.85, z = Z - 0.2 + (i % 2) * 0.6; W.actor('mk' + i, LK.WARGA[i], x, z, { expr: ['laugh', 'smile', 'talk', 'smile', 'laugh'][i], anim: i % 2 ? 'eat' : 'sitTalk', sit: i % 2 === 0 }, { h: 1.6, dir: [0, 1] }); W.prop('bw' + i, (L) => L.MG.mangkok({ col: ['#e84a3a', '#2a6ab8', '#2fa86a'][i % 3] }), { pos: [x, 0.62, z + 0.45], scale: 0.8 }); W.prop('mj' + i, (L) => L.L5.meja(0.6, 0.4, 0.6), { pos: [x, 0.02, z + 0.45] }); }"
   "steam(W, X, 0.8, Z + 0.5, 2.5, 60);"
   "board(W, 'n2', 'INDONESIA #2', [X, 2.95, Z - 1.0], pop(sc, lt, 'Indonesia') * out(sc, lt, 'Hampir'), { ...RED, w: 1.9 });"
   "board(W, 'mi', '14,7 MILIAR/TH', [X, 2.95, Z - 1.0], pop(sc, lt, 'Hampir') * out(sc, lt, 'Termasuk'), { ...YEL, w: 2.0, font: 'bold 54px Arial' });"
   "board(W, 'km', '+ PORSI KAMU', [X, 2.95, Z - 1.0], pop(sc, lt, 'kamu'), { ...GRN, w: 1.9 });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z, y: 0, h: 2.6, size: 4.6, az: 0, el: 12, mm: 45 }; hold(W, cam, lt, sc, A, 4.0);",
 'akhir': "W.time('night'); W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); const X = 0.2, Z = -2;"
   "W.actor('kamu', LK.KAMU, X, Z, { expr: lt > sc.wt('santai') ? (lt > sc.wt('Kamu', 1) ? 'laugh' : 'smile') : 'worried', anim: [{ t: 0, a: 'sitSlump' }, { t: sc.wt('santai'), a: 'eat' }, { t: sc.wt('Kamu', 1), a: 'drink' }], sit: lt < sc.wt('santai') }, { h: 1.5, dir: [0, 1] });"
   "W.prop('meja', (L) => L.L5.meja(0.8, 0.5, 0.6), { pos: [X, 0.02, Z + 0.75] }); W.prop('mk', (L) => L.MG.mangkok(), { pos: [X - 0.1, 0.62, Z + 0.75], scale: 0.9 }); steam(W, X - 0.1, 0.8, Z + 0.75, 0.8);"
   "mi(W, 'miG', [X + 1.5, 0.02, Z - 1.2], 3.6, -0.3, { look: -0.6, brow: lt > sc.wt('bangkrut') ? 0.8 : 0.2 });"
   "ando(W, X - 1.5, Z - 1.0, { expr: 'smile', anim: lt > sc.wt('bangkrut') ? 'thumbsUp' : 'wave' }, [0.3, 1]);"
   "board(W, 'jam', '02.00', [X - 1.4, 2.6, Z - 0.8], 1, { bg: '#141418', fg: '#ff4a4a', font: 'bold 80px monospace', w: 1.0, h: 0.42, ry: 0.25 });"
   "board(W, 'q', 'KUAH: MINUM/BUANG?', [X + 0.3, 3.0, Z - 1.1], pop(sc, lt, 'Kamu', 0.05, 0.25, 1), { ...YEL, w: 2.1, font: 'bold 48px Arial' });"
   "W.focus(X, Z, 12); const A = { x: X + 0.3, z: Z - 0.4, y: 0, h: 2.6, size: 4.4, az: -8, el: 10, mm: 45 }, B = { x: X, z: Z, y: 0, h: 2.6, size: 3.2, az: -12, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('santai'), null, 3.0);",
}
SFX = """[{ scene: 'hook', at: 0, type: 'pour', gain: 0.4 }, { scene: 'hook', word: 'bangkrut', type: 'scratch', gain: 0.55 }, { scene: 'hook', word: 'rumah', type: 'pop', gain: 0.5 },
    { scene: 'bangkrut', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'bangkrut', word: 'Momofuku', type: 'pop', gain: 0.45 }, { scene: 'bangkrut', word: 'bangkrut', type: 'crumble', gain: 0.55 }, { scene: 'bangkrut', word: 'kontrakan', type: 'boing', gain: 0.5 },
    { scene: 'antre', at: 0, type: 'swell', dur: 2.0, gain: 0.3 }, { scene: 'antre', word: 'ramen', type: 'chime', gain: 0.45 },
    { scene: 'gudang', at: 0, type: 'steps', dur: 1.5, gain: 0.35 }, { scene: 'gudang', word: 'lab', type: 'clang', gain: 0.4 }, { scene: 'gudang', word: 'sendiri', n: 1, type: 'boing', gain: 0.5 },
    { scene: 'gagal', word: 'Setahun', type: 'tick', gain: 0.5 }, { scene: 'gagal', word: 'Gagal', n: 0, type: 'bang', gain: 0.4 }, { scene: 'gagal', word: 'Gagal', n: 1, type: 'bang', gain: 0.45 }, { scene: 'gagal', word: 'Gagal', n: 2, type: 'powerdown', gain: 0.45 },
    { scene: 'tempura', at: 0.1, type: 'pops', dur: 2.0, gain: 0.35 }, { scene: 'tempura', word: 'bengong', type: 'pop', gain: 0.5 }, { scene: 'tempura', word: 'kabur', type: 'whoosh', gain: 0.4 },
    { scene: 'goreng', word: 'Idenya', type: 'chime', gain: 0.5 }, { scene: 'goreng', word: 'disiram', type: 'pour', gain: 0.5 }, { scene: 'goreng', word: 'ngembang', type: 'slideUp', gain: 0.55 },
    { scene: 'tamat', word: 'Chicken', type: 'chime', gain: 0.5 }, { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'mahal', word: 'tiga', type: 'clink', gain: 0.55 }, { scene: 'mahal', word: 'Enam', type: 'pop', gain: 0.5 }, { scene: 'mahal', word: 'mewah', type: 'chime', gain: 0.5 },
    { scene: 'cup', at: 0.05, type: 'whoosh', gain: 0.35 }, { scene: 'cup', word: 'matahin', type: 'crumble', gain: 0.4 }, { scene: 'cup', word: 'garpu', type: 'clink', gain: 0.5 }, { scene: 'cup', word: 'cup', type: 'boing', gain: 0.6 },
    { scene: 'indo', at: 0, type: 'chatter', dur: 2.0, gain: 0.4 }, { scene: 'indo', word: 'Indonesia', type: 'gong', gain: 0.45 }, { scene: 'indo', word: 'kamu', type: 'pop', gain: 0.55 },
    { scene: 'akhir', word: 'santai', type: 'pour', gain: 0.4 }, { scene: 'akhir', word: 'bangkrut', type: 'scratch', gain: 0.5 }, { scene: 'akhir', word: 'dibuang', type: 'pop', gain: 0.6 }]"""
MOOD = "{ hook: 'light', bangkrut: 'tense', antre: 'calm', gudang: 'light', gagal: 'tense', tempura: 'light', goreng: 'light', tamat: 'light', mahal: 'light', cup: 'light', indo: 'light', akhir: 'light' }"
