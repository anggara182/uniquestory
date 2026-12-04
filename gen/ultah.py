FACTS = """ * Facts: the tune of "Happy Birthday to You" comes from "Good Morning to All" by sisters Mildred J. Hill and Patty Smith
 * Hill, Louisville, Kentucky kindergarten teachers, published 1893 (Song Stories for the Kindergarten). The birthday
 * lyrics spread later (in print by the early 1900s/1910s). 1935: Clayton F. Summy Co. registered copyrights; the rights
 * passed (via Birch Tree Group) to Warner/Chappell in 1988, which collected licence fees estimated up to ~$2 million a
 * year; restaurants famously avoided the song. 2013: Good Morning to You Productions (filmmaker Jennifer Nelson, making a
 * documentary about the song) paid $1,500 for a licence and sued. Sept 2015: U.S. District Judge George H. King ruled
 * Warner/Chappell held no valid copyright to the lyrics; Dec 2015/Feb 2016 settlement $14 million; June 2016 the court
 * approved it and declared the song in the public domain (US).
 * Sources: Rolling Stone / NBC / CNBC / Engadget (2015–2016); Wikipedia "Happy Birthday to You"; Robert Brauneis (2010)."""
OPTS = "{}"
POST = """{ tags: ['#laguulangtahun', '#faktaunik', '#sejarah', '#hakcipta', '#musik'],
      caption: 'Lagu yang kamu nyanyiin tiap tiup lilin… dulu ada yang PUNYA. Dan dia nagih duit 🎂💸\\n\\nNadanya dari lagu TK 1893 "Good Morning to All". Hak ciptanya nyampe ke Warner, yang kabarnya dapet sampai 2 juta dolar setahun. 2015 hakim bilang klaimnya nggak sah, 2016 lagunya jadi milik semua orang.\\n\\nUlang tahun kamu kapan? Tulis di komen 👇\\n\\n#laguulangtahun #faktaunik #sejarah #hakcipta #musik #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#e8823a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' },
    KIDS: [{ robe: '#e84a6a', outfit: 'dress', hair: 'bob', hairColor: '#2a2022' }, { robe: '#3a8ae8', outfit: 'tee', hair: 'mop', bottom: '#2f2f38' }, { robe: '#f2d24a', outfit: 'tee', hair: 'tuft', bottom: '#3a3a42' }, { robe: '#2fa86a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#7a3aa8', outfit: 'tee', hair: 'side', bottom: '#2a2a30' }],
    KIDS93: [{ robe: '#8a6a4a', outfit: 'dress', hat: 'bonnet' }, { robe: '#5a6a7a', outfit: 'shirt', hat: 'worker', bottom: '#3a3028' }, { robe: '#7a4a3a', outfit: 'dress', hair: 'bun', hairColor: '#6a3a22' }, { robe: '#4a5a4a', outfit: 'shirt', hair: 'mop', hairColor: '#8a5a2a', bottom: '#3a3028' }],
    MILDRED: { robe: '#3a2a4a', outfit: 'dress', hair: 'bun', hairColor: '#6a3a22', glasses: true },
    PATTY: { robe: '#2a3a5a', outfit: 'dress', hair: 'bun', hairColor: '#3a2216' },
    JAS: { robe: '#1a1a22', outfit: 'suit', hair: 'slick', hairColor: '#1a1418', bottom: '#1a1a22', glasses: true, tie: true },
    FILM: { robe: '#c8502a', outfit: 'shirt', hair: 'bob', hairColor: '#3a2216', bottom: '#2a2a30', glasses: true },
    HAKIM: { robe: '#141418', outfit: 'robe', hair: 'side', hairColor: '#d8d4cc', glasses: true },
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const PX = 0, PZ = -4;
  const party = (W, lt, sc, o = {}) => { W.prop('meja', (L) => L.L5.meja(1.2, 0.7, 0.75), { pos: [PX, 0.02, PZ] }); const k = W.prop('kue', (L) => L.MG.kue(6), { pos: [PX, 0.77, PZ], scale: o.kue || 1.0 }); k.userData.set({ lit: o.lit ?? 1 });
    for (let i = 0; i < 4; i++) W.prop('bal' + i, (L) => L.Q.pelampung(['#e8323a', '#2a8ae8', '#f2d24a', '#e84a9a'][i]), { pos: [PX - 1.9 + i * 1.25 + (i > 1 ? 0.6 : 0), 2.4 + Math.sin(lt * 1.5 + i) * 0.08, PZ - 1.3], scale: 0.55 });
    board(W, 'hbd', 'SELAMAT ULANG TAHUN', [PX, 3.3, PZ + (o.back ? 1.6 : -1.4)], 1, { bg: '#e84a9a', fg: '#ffffff', font: 'bold 50px Arial', w: 2.8, h: 0.42, ry: o.back ? Math.PI : 0 }); };
  const kids = (W, lt, ex = 'laugh', an = 'clap', t0 = 0) => [[-1.1, 0.5], [1.1, 0.4], [-1.6, -0.4], [1.6, -0.5]].forEach(([x, z], i) => W.actor('kid' + i, LK.KIDS[i], PX + x, PZ + z, { expr: ex, anim: an, animT0: t0 + i * 0.12 }, { h: 1.1 + hsh(i) * 0.12, dir: [-x * 0.3, 1] }));
  const kamu = (W, o = {}) => W.actor('kamu', LK.KAMU, PX, PZ + 0.75, { expr: 'smile', ...o }, { h: 1.25, dir: [0, -1] });
  const SEP = (W) => { W.light({ sun: 3.2, sunCol: '#ffe0b0', hemi: 0.6 }); W.grade({ sat: 0.55, warm: 0.3, vig: 0.42, grain: 0.05, lift: 0.03 }); };
  const KX = 0, KZ = -16;   // the 1893 kindergarten corner further up the gang
"""
WORLD = {
 'hook': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); party(W, lt, sc, { lit: lt > sc.wt('punya') ? 0 : 1, back: true }); kids(W, lt, lt > sc.wt('duit') ? 'shock' : 'laugh', lt > sc.wt('duit') ? 'startle' : 'clap', lt > sc.wt('duit') ? sc.wt('duit') : 0);"
   "kamu(W, { expr: lt > sc.wt('duit') ? 'shock' : 'calm', anim: lt > sc.wt('punya') ? 'recoil' : 'idle', back: true });"
   "const tg2 = clamp((lt - sc.wt('nagih') + 0.1) / 0.45); W.prop('tag', (L) => L.MG.tagihan('TAGIHAN', 'LAGU|$$$'), { pos: [PX + 1.3, 0.02, PZ - 0.6], rot: [0, -0.3, 0], scale: tg2 <= 0 ? 0.001 : ease(tg2) * 2.3 });"
   "if (lt > sc.wt('punya')) W.fx((fx, t, hh) => { for (let i = 0; i < 30; i++) { const q = ((t - sc.wt('punya')) * 0.5 + hh(i)) % 1; fx.put(PX + (hh(i * 3) - 0.5) * 0.4, 1.3 + q, PZ + (hh(i * 5) - 0.5) * 0.4, 0.06 + q * 0.12, (1 - q) * 0.5, '#d8d8d8'); } });"
   "W.focus(PX, PZ, 12); const A = { x: PX + 0.3, z: PZ, y: 0, h: 2.4, size: 2.9, az: 180, el: 14, mm: 45 }, B = { x: PX + 0.5, z: PZ - 0.2, y: 0, h: 2.6, size: 4.0, az: 186, el: 12, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('nagih'), null, 4.3);",
 'pesta': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const t3 = sc.wt('tiga'), ko = sc.wt('ketok'); party(W, lt, sc, { lit: lt < sc.wt('happy') + 0.6 ? 1 : 0 }); kids(W, lt, lt > ko ? 'shock' : 'laugh', lt > ko ? 'startle' : lt > sc.wt('happy') ? 'cheer' : 'clap', lt > ko ? ko : 0);"
   "kamu(W, { expr: lt > ko ? 'shock' : lt > sc.wt('happy') ? 'laugh' : 'smile', anim: lt > sc.wt('happy') && lt < ko ? 'cheer' : lt > ko ? 'recoil' : 'count', animT0: lt > ko ? ko : 0 });"
   "['Satu', 'dua', 'tiga'].forEach((w, i) => board(W, 'n' + i, String(i + 1), [PX - 0.8 + i * 0.8, 2.3, PZ + 0.3], pop(sc, lt, w) * out(sc, lt, 'happy'), { ...YEL, w: 0.5, h: 0.5, font: 'bold 80px Arial' }));"
   "W.prop('not', (L) => L.T.notes({ n: 14, spread: 1.2, rise: 2.4, size: 0.4 }), { pos: [PX, 1.2, PZ], scale: lt > sc.wt('happy') && lt < ko ? 1 : 0.001 });"
   "const wk = clamp((lt - ko + 1.4) / 1.4); W.actor('jas', LK.JAS, PX + 2.8 - ease(wk) * 1.0, PZ + 2.2 - ease(wk) * 0.6, { expr: 'smug', walk: wk > 0 && wk < 1, hold: lt > ko ? 'sign' : undefined, signText: 'TAGIHAN|ROYALTI', signUp: 34, armR: 0.62, armL: 0.62, anim: wk >= 1 ? [{ t: 0, a: 'idle' }, { t: ko, a: 'push' }] : undefined }, { h: 1.76, dir: [-0.8, -0.4] });"
   "W.focus(PX, PZ, 12); const A = { x: PX, z: PZ, y: 0, h: 2.0, size: 3.4, az: 0, el: 12, mm: 45 }, B = { x: PX + 0.9, z: PZ + 0.8, y: 0, h: 2.4, size: 4.2, az: 14, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, ko - 0.6, null, 4.4);",
 'asal': "W.buckets(false); W.preset('warga', lt, tg, { skip: [...SKIPK, 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9', 'an0', 'an1', 'an2', 'an3'] }); SEP(W);"
   "board(W, 'ky', 'KENTUCKY · 1893', [KX, 3.2, KZ - 1.6], pop(sc, lt, 'Kentucky'), NAVY);"
   "W.prop('tk', (L) => L.R.papan('KINDERGARTEN', { w: 2.4, h: 0.5, posts: true, bg: '#f2ecd8', fg: '#2a2622', font: 'bold 64px Georgia, serif' }), { pos: [KX + 1.6, 0.02, KZ - 1.8], rot: [0, -0.2, 0], scale: pop(sc, lt, 'guru') });"
   "W.actor('mil', LK.MILDRED, KX - 0.6, KZ - 0.8, { expr: 'smile', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Mildred'), a: 'wave' }] }, { h: 1.62, dir: [0.2, 1] }); W.actor('pat', LK.PATTY, KX + 0.6, KZ - 0.7, { expr: 'smile', anim: [{ t: 0, a: 'handsBack' }, { t: sc.wt('Patty'), a: 'bow' }] }, { h: 1.6, dir: [-0.2, 1] });"
   "board(W, 'mh', 'MILDRED', [KX - 0.6, 2.05, KZ - 0.85], pop(sc, lt, 'Mildred'), { ...WHT, w: 1.2, h: 0.36, font: 'bold 50px Georgia, serif' }); board(W, 'ph', 'PATTY', [KX + 0.6, 2.05, KZ - 0.75], pop(sc, lt, 'Patty'), { ...WHT, w: 1.0, h: 0.36, font: 'bold 50px Georgia, serif' });"
   "for (let i = 0; i < 4; i++) W.actor('k93' + i, LK.KIDS93[i], KX - 1.5 + i * 1.0, KZ + 1.2 + (i % 2) * 0.3, { expr: 'smile', anim: 'sitFloor', sit: true, back: true }, { h: 1.05, dir: [0, -1] });"
   "W.focus(KX, KZ, 12); const A = { x: KX, z: KZ - 0.6, y: 0, h: 3.0, size: 5.4, az: 0, el: 12, mm: 45 }, B = { x: KX, z: KZ - 0.6, y: 0, h: 2.4, size: 3.6, az: 6, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Dua'), 6.5, 3.4);",
 'pagi': "W.buckets(false); W.preset('warga', lt, tg, { skip: [...SKIPK, 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9', 'an0', 'an1', 'an2', 'an3'] }); SEP(W);"
   "W.actor('mil', LK.MILDRED, KX - 0.6, KZ - 0.8, { expr: 'laugh', anim: 'armsWave' }, { h: 1.62, dir: [0.2, 1] }); W.actor('pat', LK.PATTY, KX + 0.6, KZ - 0.7, { expr: 'laugh', anim: 'clap' }, { h: 1.6, dir: [-0.2, 1] });"
   "for (let i = 0; i < 4; i++) W.actor('k93' + i, LK.KIDS93[i], KX - 1.5 + i * 1.0, KZ + 1.2 + (i % 2) * 0.3, { expr: 'laugh', anim: 'sitSwing', sit: true, back: true }, { h: 1.05, dir: [0, -1] });"
   "W.prop('not', (L) => L.T.notes({ n: 16, spread: 1.4, rise: 2.6, size: 0.45 }), { pos: [KX, 1.4, KZ - 0.7] });"
   "board(W, 'gm', 'GOOD MORNING TO ALL', [KX, 3.0, KZ - 1.3], pop(sc, lt, 'Good'), { ...YEL, w: 2.8, font: 'bold 52px Georgia, serif' });"
   "board(W, 'hb', '= NADA ULANG TAHUN 🎂', [KX, 2.45, KZ - 1.25], pop(sc, lt, 'ulang'), { ...RED, w: 2.8, font: 'bold 50px Arial' });"
   "W.focus(KX, KZ, 12); const A = { x: KX, z: KZ - 0.4, y: 0, h: 3.0, size: 4.4, az: -6, el: 11, mm: 45 }; hold(W, cam, lt, sc, A, 4.0);",
 'ganti': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); party(W, lt, sc, { back: true }); kids(W, lt, 'laugh', lt > sc.wt('sedunia') ? 'cheer' : 'groove');"
   "const sw = lt > sc.wt('birthday', 0) - 0.1; board(W, 'gm', sw ? 'HAPPY BIRTHDAY' : 'GOOD MORNING', [PX, 2.55, PZ - 0.9], sw ? popT(lt, sc.wt('birthday') - 0.1) : pop(sc, lt, 'Good'), { ...(sw ? RED : WHT), w: 2.4, font: 'bold 60px Arial' });"
   "board(W, 'sd', 'TK → SEDUNIA 🌍', [PX, 3.75, PZ - 1.5], pop(sc, lt, 'sedunia'), { ...YEL, w: 2.4, font: 'bold 54px Arial' });"
   "W.prop('not', (L) => L.T.notes({ n: 14, spread: 1.4, rise: 2.4, size: 0.4 }), { pos: [PX, 1.2, PZ] }); kamu(W, { expr: 'laugh', anim: 'cheer', back: true });"
   "W.focus(PX, PZ, 12); const A = { x: PX, z: PZ, y: 0, h: 2.6, size: 3.6, az: 180, el: 12, mm: 45 }; hold(W, cam, lt, sc, { ...A }, 4.4);",
 'hakcipta': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0, Z = -9;"
   "board(W, 'y35', '1935 · ©', [X - 1.0, 2.9, Z - 0.6], pop(sc, lt, 'Sembilan') * out(sc, lt, 'Pindah'), { ...NAVY, w: 1.8 });"
   "const hops = [sc.wt('Pindah', 0), sc.wt('Pindah', 1), sc.wt('Warner') - 0.2], who = hops.filter((t) => lt > t).length;"
   "for (let i = 0; i < 4; i++) W.actor('j' + i, { ...LK.JAS, robe: ['#3a3a44', '#2a3a4a', '#4a3a2a', '#1a1a22'][i] }, X - 1.8 + i * 1.2, Z + (i % 2) * 0.5, { expr: i === who ? 'smug' : 'calm', hold: i === who ? 'sign' : undefined, signText: '©', signUp: 30, armR: 0.62, armL: 0.62, anim: i === who ? undefined : 'idle' }, { h: 1.72 + hsh(i) * 0.06, dir: [0, 1] });"
   "board(W, 'wn', 'WARNER 🎵', [X + 1.8, 2.65, Z + 0.2], pop(sc, lt, 'Warner'), { ...RED, w: 1.7 });"
   "W.focus(X, Z, 12); const A = { x: X - 0.6, z: Z, y: 0, h: 2.6, size: 3.6, az: 6, el: 10, mm: 45 }, B = { x: X + 1.0, z: Z, y: 0, h: 2.6, size: 3.8, az: -6, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Pindah', 1), null, 3.5);",
 'tagih': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0, Z = -9;"
   "W.actor('j3', LK.JAS, X + 1.4, Z, { expr: 'smug', anim: [{ t: 0, a: 'stopHand' }, { t: sc.wt('Restoran'), a: 'point' }, { t: sc.wt('Kabarnya'), a: 'rubHands' }] }, { h: 1.74, dir: [-0.4, 1] });"
   "W.prop('cm', (L) => L.WK.kameraKuno(), { pos: [X - 1.4, 0.02, Z + 0.2], rot: [0, 0.6, 0], scale: pop(sc, lt, 'Film') });"
   "board(W, 'by', 'BAYAR!', [X - 1.4, 2.35, Z + 0.2], pop(sc, lt, 'Bayar') * out(sc, lt, 'Restoran'), { ...RED, w: 1.3 });"
   "W.prop('kafe', (L) => L.L5.meja(1.0, 0.7, 0.75), { pos: [X - 0.4, 0.02, Z - 1.2], scale: lt > sc.wt('Restoran') - 0.2 ? 1 : 0.001 });"
   "W.actor('wt', { robe: '#f4f4f0', outfit: 'shirt', hair: 'slick', bottom: '#1a1a22', tie: true }, X - 0.6, Z - 0.6, { expr: 'worried', anim: 'shush' }, { h: 1.7, dir: [0.2, 1] });"
   "board(W, 'tk', 'TAKUT NYANYI 🤫', [X - 0.6, 2.4, Z - 0.65], pop(sc, lt, 'takut') * out(sc, lt, 'Kabarnya'), { ...WHT, w: 2.0, font: 'bold 52px Arial' });"
   "W.prop('koin', (L) => L.MG.koin(14), { pos: [X + 0.3, 0.02, Z + 0.6], scale: pop(sc, lt, 'dua') * 3.0 });"
   "board(W, 'dj', '±$2 JUTA / TAHUN', [X + 0.4, 3.1, Z - 0.6], pop(sc, lt, 'dua') * out(sc, lt, 'tiup'), { ...YEL, w: 2.3, font: 'bold 54px Arial' }); board(W, 'tl', 'DARI LAGU TIUP LILIN', [X + 0.4, 3.1, Z - 0.6], pop(sc, lt, 'tiup'), { ...RED, w: 2.6, font: 'bold 48px Arial' });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z, y: 0, h: 2.6, size: 4.2, az: 0, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.8);",
 'tamat': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); party(W, lt, sc, { lit: 0 }); kids(W, lt, lt > sc.wt('belum') ? 'shock' : 'worried', lt > sc.wt('belum') ? 'startle' : 'slump', lt > sc.wt('belum') ? sc.wt('belum') : 0);"
   "tamat(W, sc, lt, [PX, 2.6, PZ + 0.6], 0);"
   "W.focus(PX, PZ, 12); const A = { x: PX, z: PZ, y: 0, h: 2.6, size: 4.0, az: 0, el: 12, mm: 45 }; hold(W, cam, lt, sc, A, 4.2);",
 'lawan': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0.3, Z = -12;"
   "W.prop('cm', (L) => L.WK.kameraKuno(), { pos: [X - 1.0, 0.02, Z + 0.2], rot: [0, 0.7, 0] });"
   "W.actor('film', LK.FILM, X, Z, { expr: lt > sc.wt('gugat') ? 'angry' : lt > sc.wt('kesel') ? 'frown' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('disuruh'), a: 'shrug' }, { t: sc.wt('kesel'), a: 'armsCrossed' }, { t: sc.wt('gugat'), a: 'angryStomp' }], hold: lt > sc.wt('gugat') ? 'sign' : undefined, signText: 'GUGAT!', signUp: 34, armR: 0.62, armL: 0.62 }, { h: 1.64, dir: [0.1, 1] });"
   "board(W, 'dk', 'FILM DOKUMENTER', [X, 2.4, Z - 0.1], pop(sc, lt, 'dokumenter') * out(sc, lt, 'seribu'), { ...NAVY, w: 2.3, font: 'bold 52px Arial' });"
   "W.prop('tag', (L) => L.MG.tagihan('LISENSI', '$1.500'), { pos: [X + 1.3, 0.02, Z - 0.3], rot: [0, -0.3, 0], scale: pop(sc, lt, 'seribu') * 1.8 });"
   "board(W, 'y13', '2013', [X + 1.3, 2.7, Z - 0.3], pop(sc, lt, 'Dua'), { ...YEL, w: 1.0 });"
   "W.focus(X, Z, 12); const A = { x: X + 0.4, z: Z, y: 0, h: 2.5, size: 3.6, az: -8, el: 10, mm: 45 }, B = { x: X, z: Z, y: 0, h: 2.0, size: 2.7, az: -4, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('kesel'), null, 2.6);",
 'hakim': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W, { sun: 3.6 }); const X = 0, Z = -12;"
   "W.prop('pod', (L) => L.L5.podium('PENGADILAN'), { pos: [X, 0.02, Z + 0.7] });"
   "W.actor('hk', LK.HAKIM, X, Z, { expr: 'determined', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('mutusin'), a: 'hammer' }, { t: sc.wt('Warner'), a: 'point' }] }, { h: 1.72, dir: [0, 1] });"
   "W.prop('palu', (L) => L.O.palu(), { pos: [X + 1.3, 0.02, Z + 0.6], rot: [0, -0.4, 0], scale: pop(sc, lt, 'mutusin') * 0.7 });"
   "board(W, 'y15', '2015', [X - 1.3, 2.6, Z + 0.1], pop(sc, lt, 'Dua') * out(sc, lt, 'Warner'), { ...YEL, w: 1.0 });"
   "board(W, 'ns', 'NGGAK SAH', [X, 2.45, Z - 0.1], pop(sc, lt, 'nggak'), { ...RED, w: 1.7 });"
   "W.prop('koin', (L) => L.MG.koin(14), { pos: [X - 1.3, 0.02, Z + 0.8], scale: pop(sc, lt, 'empat') * 3.0 }); board(W, 'g14', '$14 JUTA', [X - 1.3, 1.6, Z + 0.8], pop(sc, lt, 'empat'), { ...GRN, w: 1.4 });"
   "W.actor('film', LK.FILM, X + 1.9, Z + 1.0, { expr: lt > sc.wt('nggak') ? 'laugh' : 'worried', anim: lt > sc.wt('nggak') ? 'victory' : 'nervous' }, { h: 1.64, dir: [-0.5, 0.6] });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z + 0.2, y: 0, h: 2.6, size: 4.2, az: 0, el: 11, mm: 45 }; hold(W, cam, lt, sc, A, 3.9);",
 'bebas': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); party(W, lt, sc, { back: true }); kids(W, lt, 'laugh', 'cheer'); kamu(W, { expr: 'laugh', anim: 'victory', back: true });"
   "board(W, 'ms', 'MILIK SEMUA ORANG', [PX, 2.55, PZ - 0.9], pop(sc, lt, 'milik'), { ...GRN, w: 2.6, font: 'bold 54px Arial' }); board(W, 'y16', '2016', [PX, 3.75, PZ - 1.5], pop(sc, lt, 'Dua'), YEL);"
   "confetti(W, PX, 2.0, PZ, sc.wt('milik'), lt, 200);"
   "W.focus(PX, PZ, 12); const A = { x: PX, z: PZ, y: 0, h: 2.6, size: 3.6, az: 180, el: 12, mm: 45 }; hold(W, cam, lt, sc, A, 4.2);",
 'akhir': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); party(W, lt, sc); kids(W, lt, 'laugh', 'groove');"
   "kamu(W, { expr: lt > sc.wt('Tetep') ? 'shock' : 'laugh', anim: lt > sc.wt('Tetep') ? 'facepalm' : 'cheer', animT0: lt > sc.wt('Tetep') ? sc.wt('Tetep') : 0 });"
   "W.prop('not', (L) => L.T.notes({ n: 14, spread: 1.4, rise: 2.4, size: 0.4 }), { pos: [PX, 1.2, PZ] });"
   "board(W, 'gr', 'LAGU: GRATIS ✓', [PX - 0.6, 2.55, PZ - 0.9], pop(sc, lt, 'gratis'), { ...GRN, w: 2.0, font: 'bold 54px Arial' });"
   "board(W, 'by', 'KUE: BAYAR 💸', [PX + 0.6, 2.0, PZ - 0.9], pop(sc, lt, 'bayar'), { ...RED, w: 2.0, font: 'bold 54px Arial' });"
   "W.focus(PX, PZ, 12); const A = { x: PX, z: PZ, y: 0, h: 2.6, size: 3.8, az: 0, el: 12, mm: 45 }, B = { x: PX, z: PZ, y: 0, h: 2.2, size: 3.0, az: 0, el: 12, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Kuenya'), null, 2.8);",
}
SFX = """[{ scene: 'hook', at: 0, type: 'pops', dur: 1.0, gain: 0.35 }, { scene: 'hook', word: 'punya', type: 'whoosh', gain: 0.4 }, { scene: 'hook', word: 'duit', type: 'clink', gain: 0.6 },
    { scene: 'pesta', word: 'Satu', type: 'tick', gain: 0.5 }, { scene: 'pesta', word: 'dua', type: 'tick', gain: 0.5 }, { scene: 'pesta', word: 'tiga', type: 'tick', gain: 0.5 }, { scene: 'pesta', word: 'happy', type: 'chime', gain: 0.5 }, { scene: 'pesta', word: 'ketok', type: 'thump', gain: 0.7 }, { scene: 'pesta', word: 'tagihan', type: 'scratch', gain: 0.55 },
    { scene: 'asal', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'asal', word: 'Kentucky', type: 'pop', gain: 0.45 }, { scene: 'asal', word: 'Hill', type: 'chime', gain: 0.45 },
    { scene: 'pagi', word: 'Good', type: 'chime', gain: 0.5 }, { scene: 'pagi', word: 'ulang', type: 'boing', gain: 0.55 },
    { scene: 'ganti', word: 'birthday', type: 'pop', gain: 0.55 }, { scene: 'ganti', word: 'sedunia', type: 'gong', gain: 0.45 },
    { scene: 'hakcipta', word: 'Sembilan', type: 'clang', gain: 0.4 }, { scene: 'hakcipta', word: 'Pindah', n: 0, type: 'zip', gain: 0.45 }, { scene: 'hakcipta', word: 'Pindah', n: 1, type: 'zip', gain: 0.45 }, { scene: 'hakcipta', word: 'Warner', type: 'chime', gain: 0.5 },
    { scene: 'tagih', word: 'Bayar', type: 'clink', gain: 0.55 }, { scene: 'tagih', word: 'takut', type: 'boing', gain: 0.45 }, { scene: 'tagih', word: 'dua', type: 'clink', gain: 0.6 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'lawan', word: 'seribu', type: 'clink', gain: 0.5 }, { scene: 'lawan', word: 'gugat', type: 'bang', gain: 0.55 },
    { scene: 'hakim', word: 'mutusin', type: 'thump', gain: 0.7 }, { scene: 'hakim', word: 'nggak', type: 'gong', gain: 0.5 }, { scene: 'hakim', word: 'empat', type: 'clink', gain: 0.55 },
    { scene: 'bebas', word: 'milik', type: 'pops', dur: 1.5, gain: 0.45 }, { scene: 'bebas', word: 'kamu', type: 'chime', gain: 0.55 },
    { scene: 'akhir', word: 'gratis', type: 'chime', gain: 0.5 }, { scene: 'akhir', word: 'bayar', type: 'scratch', gain: 0.6 }]"""
MOOD = "{ hook: 'light', pesta: 'light', asal: 'calm', pagi: 'light', ganti: 'light', hakcipta: 'tense', tagih: 'tense', tamat: 'light', lawan: 'action', hakim: 'tense', bebas: 'light', akhir: 'light' }"
