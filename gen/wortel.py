FACTS = """ * Facts: in WWII Britain the RAF's new airborne interception radar was secret. The Ministry of Information told the
 * press that night-fighter pilots such as John Cunningham ("Cat's Eyes", 20 kills, 19 at night) owed their success to
 * eating lots of carrots. Carrots contain beta-carotene, which the body turns into vitamin A; that cures night blindness
 * caused by deficiency but gives no extra vision. Early cultivated carrots were purple or yellow; orange carrots were
 * developed by Dutch growers around the 17th century, and the "tribute to the House of Orange" story is unproven.
 * Sources: Smithsonian Magazine; Atlas Obscura; RAF Museum (via Smithsonian); World Carrot Museum."""
OPTS = "{}"
POST = """{ tags: ['#wortel', '#faktaunik', '#sejarah', '#perangdunia', '#asalusul'],
      caption: 'Disuruh makan wortel biar mata tajam? Itu propaganda perang Inggris 🥕✈️\\n\\nWaktu Perang Dunia II, Inggris nyembunyiin radar rahasianya dengan bilang pilotnya jago nembak malem karena banyak makan wortel. Wortel memang ada vitamin A-nya, tapi nggak bikin mata jadi teropong. Dan wortel dulu warnanya ungu!\\n\\nKamu juga pernah dibilangin gitu? 👇\\n\\n#wortel #faktaunik #sejarah #perangdunia #asalusul #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#3aa86a', outfit: 'tee', hair: 'mop', hairColor: '#2a1a14', bottom: '#2a3a5a' },
    IBU: { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8', glasses: true },
    PILOT: { robe: '#6a4a2a', outfit: 'suit', hair: 'slick', hairColor: '#3a2a1a', bottom: '#3a3a44', mustache: true },
    OPS: { robe: '#4a5a7a', outfit: 'shirt', hair: 'bun', hairColor: '#8a5a2a', bottom: '#3a3a44' },
    NEWS: { robe: '#8a7a5a', outfit: 'shirt', hat: 'worker', bottom: '#3a3028' },
    TANI: { robe: '#2a5a9a', outfit: 'shirt', hair: 'side', hairColor: '#c8a050', bottom: '#5a4a3a', beard: true },
  };
  const JX = 300, PX = JX - 24.0, PZ = 7.0, A = 115, PT = mkPT(PX, PZ, A), RY = RYA(A);
  const LX = 2.0, LZ = -7.3, LA = 8, PL = mkPT(LX, LZ, LA), RL = RYA(LA);
  const kota = (W, lt, tg) => { W.preset('jkt', lt, tg); W.lanes(false, true); W.lampu({ r: 1, n: Math.max(1, 40 - Math.floor(lt)) }); rame(W, { sun: 4.4 }); W.focus(PX, PZ, 16); };
  const ldn = (W, lt, tg, night = true) => { W.era('1914'); W.time(night ? 'night' : 'day'); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(true, false); if (!night) rame(W, { sun: 4.0 }); W.focus(LX, LZ, 16);
    W.prop('dr1', (L) => L.Q.krat(4, 2), { pos: PL(-2.6, 1.8), rot: [0, RL + 0.4, 0], scale: 0.7 }); W.prop('dr2', (L) => L.S.tong(3, 2), { pos: PL(2.4, 1.6), rot: [0, RL, 0] }); W.prop('lg1', (L) => L.S.lampuGas(3.6), { pos: PL(-1.8, 2.2), rot: [0, RL, 0] }); };
  const kamu = (W, o, r = -0.7, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.5, FC(A, turn));
  const wt = (W, key, col, set, p, s = 1, ry = RY) => rig(W, key, (L) => L.M3.wortel({ col }), p, s, ry, set);
  const OR = '#f07a1a', UNGU = '#7a2a8a', KUNING = '#f2c22a';
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const bl = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RL });
  const planes = (W, lt, n = 2) => { for (let i = 0; i < n; i++) { const x = LX - 5 + ((lt * 1.6 + i * 5) % 10); W.prop('pw' + i, (L) => L.M3.pesawat(), { pos: [x, 3.0 + i * 0.7, LZ - 2.0 - i * 2.0], rot: [0, 0, 0.05], scale: 0.75 }); } };
"""
WORLD = {
 'hook': "kota(W, lt, tg); const pg = lt > sc.wt('propaganda');"
   "wt(W, 'wo', OR, { goggles: lt > sc.wt('perang'), look: pg ? -0.6 : 0.3, brow: pg ? 1 : 0 }, PT(0.7, 0.7), pop(sc, lt, 'wortel', 0.05, 0.3) * 1.3);"
   "W.actor('ibu', LK.IBU, ...[PT(-1.3, 0.3)[0], PT(-1.3, 0.3)[2]], { expr: 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('tajam'), a: 'point' }] }, { h: 1.55, dir: FC(A, 1.2) });"
   "kamu(W, { expr: pg ? 'shock' : 'worried', anim: [{ t: 0, a: 'eat' }, { t: sc.wt('Selamat'), a: 'startle' }] }, -0.4, -0.1);"
   "bd(W, 'h_tj', 'WORTEL = MATA TAJAM? 👀', PT(0.2, 0.9, 3.0), pop(sc, lt, 'tajam') * out(sc, lt, 'propaganda'), { ...WHT, w: 2.4, font: 'bold 50px Arial' });"
   "bd(W, 'h_pg', 'PROPAGANDA 📢', PT(0.2, 0.9, 3.0), pop(sc, lt, 'propaganda') * out(sc, lt, 'perang'), { ...RED, w: 1.9 }); bd(W, 'h_pr', 'PROPAGANDA PERANG ✈️', PT(0.2, 0.9, 3.0), pop(sc, lt, 'perang'), { ...NAVY, w: 2.3 });"
   "hm(W, cam, lt, sc, { who: ['ibu', 'kamu'], size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'wo', size: 'fs', az: A - 4 }, sc.wt('Selamat'));",
 'london': "ldn(W, lt, tg); planes(W, lt);"
   "act(W, 'pilot', LK.PILOT, PL(0.4, 0.5), { expr: lt > sc.wt('jago') ? 'smug' : 'determined', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('jago'), a: 'proud' }] }, 1.65, FC(LA, -0.3));"
   "[[-1.6, 1.5], [1.9, 1.8]].forEach(([r, d], i) => extra(W, 'lw' + i, [LK.OPS, LK.NEWS][i], PL(r, d), { expr: 'worried', anim: 'pointUp' }, FC(LA, i ? -0.6 : 0.6)));"
   "bl(W, 'l_ig', 'INGGRIS · PERANG DUNIA II', PL(0.3, 0.9, 3.05), pop(sc, lt, 'Inggris') * out(sc, lt, 'Gelap'), { ...NAVY, w: 2.5, font: 'bold 48px Georgia, serif' });"
   "bl(W, 'l_gl', 'MALEM. GELAP. 🌑', PL(0.3, 0.9, 3.05), pop(sc, lt, 'Gelap') * out(sc, lt, 'jago'), { ...WHT, w: 2.0 }); bl(W, 'l_jg', 'PILOT INGGRIS: JAGO 🎯', PL(0.3, 0.9, 3.05), pop(sc, lt, 'jago'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'pilot', size: 'ws', az: LA + 6, el: 4 }, { who: 'pilot', size: 'fs', az: LA - 4 }, sc.wt('jago'));",
 'radar': "ldn(W, lt, tg); planes(W, lt, 1); rig(W, 'rd', (L) => L.M3.layarRadar(), PL(0.6, 0.7), pop(sc, lt, 'Radar', 0.05, 0.3), RL);"
   "rig(W, 'rh', (L) => L.M3.panel('rahasia', { w: 1.2, h: 0.8, legs: 1.2 }), PL(-0.9, 1.0), pop(sc, lt, 'rahasia') * 1.0, RL);"
   "act(W, 'ops', LK.OPS, PL(-0.7, 0.9), { expr: lt > sc.wt('bocor') ? 'worried' : 'determined', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('rahasia'), a: 'shush' }] }, 1.58, FC(LA, 0.6));"
   "bl(W, 'r_rd', 'RADAR 📡', PL(0.3, 0.9, 3.05), pop(sc, lt, 'Radar') * out(sc, lt, 'rahasia'), { ...GRN, w: 1.5 }); bl(W, 'r_bc', 'NGGAK BOLEH BOCOR 🤫', PL(0.3, 0.9, 3.05), pop(sc, lt, 'bocor'), { ...RED, w: 2.3 });"
   "hm(W, cam, lt, sc, { who: 'ops', prop: 'rd', size: 4.6, az: LA + 6 }, { who: 'ops', prop: 'rh', size: 4.4, az: LA - 4 }, sc.wt('rahasia'));",
 'alibi': "ldn(W, lt, tg, false); W.prop('kios', (L) => L.S.kiosKoran(), { pos: PL(-1.3, 1.3), rot: [0, RL, 0] });"
   "W.prop('kr', (L) => L.MG.koran('LONDON DAILY', 'PILOT KITA MAKAN WORTEL!', { date: '1940' }), { pos: PL(0.2, 0.9), rot: [0, RL, 0], scale: pop(sc, lt, 'koran', 0.05, 0.3) * 1.1 });"
   "wt(W, 'wo', OR, { goggles: true, look: -0.4, brow: 1 }, PL(1.2, 0.8), pop(sc, lt, 'wortel', 0.05, 0.3) * 1.2, RL);"
   "act(W, 'news', LK.NEWS, PL(-0.6, 0.3), { expr: 'scream', talk: true, anim: [{ t: 0, a: 'callOut' }, { t: sc.wt('wortel'), a: 'waveBoth' }], hold: 'paper' }, 1.3, FC(LA, 0.5));"
   "bl(W, 'a_al', 'ALASAN RESMI: 🥕', PL(0.4, 0.9, 3.05), pop(sc, lt, 'wortel'), { ...YEL, w: 1.9 });"
   "hm(W, cam, lt, sc, { who: 'news', prop: 'kr', size: 'fs', az: LA + 6 }, { who: 'news', prop: 'wo', size: 'fs', az: LA - 4 }, sc.wt('wortel'));",
 'kucing': "ldn(W, lt, tg); const rd = lt > sc.wt('radar'); wt(W, 'wo', OR, { goggles: true, look: rd ? -0.6 : 0.4, brow: rd ? -1 : 1 }, PL(1.0, 0.8), 1.0, RL);"
   "rig(W, 'rd', (L) => L.M3.layarRadar(), PL(-1.1, 1.0), pop(sc, lt, 'radar', 0.05, 0.3), RL);"
   "act(W, 'pilot', LK.PILOT, PL(0, 0.3), { expr: rd ? 'smirk' : 'smug', anim: [{ t: 0, a: 'salute' }, { t: sc.wt('kucing'), a: 'proud' }, { t: sc.wt('radar'), a: 'shush' }] }, 1.65, FC(LA, 0.2));"
   "bl(W, 'k_jc', 'JOHN CUNNINGHAM ✈️', PL(0.3, 0.9, 3.05), pop(sc, lt, 'John') * out(sc, lt, 'kucing'), { ...NAVY, w: 2.3, font: 'bold 50px Georgia, serif' });"
   "bl(W, 'k_ce', \"CAT'S EYES 🐱\", PL(0.3, 0.9, 3.05), pop(sc, lt, 'kucing') * out(sc, lt, 'radar'), { ...YEL, w: 1.9 }); bl(W, 'k_rd', 'PADAHAL: RADAR 📡', PL(0.3, 0.9, 3.05), pop(sc, lt, 'radar'), { ...GRN, w: 2.1 });"
   "hm(W, cam, lt, sc, { who: 'pilot', prop: 'wo', size: 'fs', az: LA + 6 }, { who: 'pilot', prop: 'rd', size: 'fs', az: LA - 4 }, sc.wt('radar'));",
 'sains': "kota(W, lt, tg); wt(W, 'wo', OR, { look: 0.4, brow: lt > sc.wt('betanya') ? 1 : 0 }, PT(-0.1, 0.7), 1.1);"
   "rig(W, 'kr', (L) => L.M3.panel('karoten', { w: 1.3, h: 1.0, legs: 1.0 }), PT(1.0, 0.9), pop(sc, lt, 'karoten', 0.05, 0.3), RY);"
   "kamu(W, { expr: lt > sc.wt('betanya') ? 'smirk' : 'calm', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('betanya'), a: 'nod' }, { t: sc.wt('vitamin'), a: 'explain' }] }, -1.0, 0.1);"
   "bd(W, 's_bg', 'BAGUS BUAT MATA? 🤔', PT(0.3, 0.9, 3.05), pop(sc, lt, 'bagus') * out(sc, lt, 'betanya'), { ...WHT, w: 2.2 }); bd(W, 's_bt', 'ADA BETANYA 😏', PT(0.3, 0.9, 3.05), pop(sc, lt, 'betanya') * out(sc, lt, 'karoten'), { ...YEL, w: 1.9 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'kr', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'batas': "kota(W, lt, tg); W.prop('kg', (L) => L.Q.karung(5, 3), { pos: PT(0.6, 0.7), rot: [0, RY, 0], scale: pop(sc, lt, 'sekarung', 0.05, 0.3) * 1.2 });"
   "wt(W, 'wo', OR, { look: -0.5, brow: lt > sc.wt('teropong') ? -1 : 0 }, PT(1.3, 1.0), 0.8);"
   "kamu(W, { expr: lt > sc.wt('teropong') ? 'dizzy' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('sekarung'), a: 'eat' }, { t: sc.wt('teropong'), a: 'dizzy' }] }, -0.6, 0.1);"
   "bd(W, 'b_kk', 'NOLONG KALAU KEKURANGAN', PT(0.3, 0.9, 3.05), pop(sc, lt, 'kekurangan') * out(sc, lt, 'sekarung'), { ...GRN, w: 2.5, font: 'bold 48px Arial' }); bd(W, 'b_tp', 'MATA ≠ TEROPONG 🔭', PT(0.3, 0.9, 3.05), pop(sc, lt, 'teropong'), { ...RED, w: 2.2 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'kg', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'bab': "kota(W, lt, tg); wt(W, 'wo', OR, { look: 0.3, brow: -1 }, PT(-0.6, 0.8), lt < sc.wt('ungu') ? 1 : 0.001);"
   "wt(W, 'wu', UNGU, { look: 0.4, brow: 1 }, PT(0.1, 0.7), pop(sc, lt, 'ungu', 0.05, 0.3)); wt(W, 'wk', KUNING, { look: -0.4, brow: 1 }, PT(0.9, 0.9), pop(sc, lt, 'kuning', 0.05, 0.3));"
   "bd(W, 'w_or', 'DULU BUKAN ORANYE', PT(0.2, 0.9, 2.6), pop(sc, lt, 'oranye') * out(sc, lt, 'ungu'), { ...WHT, w: 2.2 }); bd(W, 'w_un', 'UNGU 🍆', PT(0.1, 0.8, 2.25), pop(sc, lt, 'ungu') * 0.8, { bg: UNGU, fg: '#fff', font: 'bold 60px Arial', w: 1.2 }); bd(W, 'w_ku', 'KUNING 🌽', PT(0.9, 1.0, 2.45), pop(sc, lt, 'kuning') * 0.8, { ...YEL, w: 1.3 });"
   "hd(W, cam, lt, sc, { who: [], prop: 'wu', size: 3.4, az: A + 6 }, { az: A - 4 });",
 'belanda': "ldn(W, lt, tg, false); W.prop('sb', (L) => L.Q.standBuah ? L.Q.standBuah() : L.R.mejaPenuh(5), { pos: PL(-1.1, 1.0), rot: [0, RL, 0] });"
   "wt(W, 'wo', OR, { look: -0.4, brow: lt > sc.wt('kebukti') ? -1 : 1 }, PL(0.8, 0.8), pop(sc, lt, 'oranye', 0.05, 0.3) * 1.1, RL);"
   "act(W, 'tani', LK.TANI, PL(-0.2, 0.3), { expr: lt > sc.wt('kebukti') ? 'worried' : 'smile', anim: [{ t: 0, a: 'dig' }, { t: sc.wt('Konon'), a: 'present' }, { t: sc.wt('kebukti'), a: 'shrug' }] }, 1.62, FC(LA, 0.4));"
   "bl(W, 'n_bl', 'PETANI BELANDA · ABAD 17', PL(0.3, 0.9, 3.05), pop(sc, lt, 'Belanda') * out(sc, lt, 'Konon'), { ...NAVY, w: 2.5, font: 'bold 46px Georgia, serif' });"
   "bl(W, 'n_kn', 'KONON: BUAT KELUARGA ORANYE 👑', PL(0.3, 0.9, 3.05), pop(sc, lt, 'Konon') * out(sc, lt, 'kebukti'), { ...YEL, w: 2.5, font: 'bold 44px Arial' }); bl(W, 'n_kb', 'BELUM KEBUKTI ❓', PL(0.3, 0.9, 3.05), pop(sc, lt, 'kebukti'), { ...RED, w: 1.9 });"
   "hm(W, cam, lt, sc, { who: 'tani', size: 'fs', az: LA + 6 }, { who: 'tani', prop: 'wo', size: 'fs', az: LA - 4 }, sc.wt('Konon'));",
 'profil': "kota(W, lt, tg); wt(W, 'wu', UNGU, { look: 0.3 }, PT(-0.8, 0.9), 0.9); wt(W, 'wo', OR, { look: 0, brow: lt > sc.wt('rahasia') ? 1 : 0 }, PT(0.2, 0.7), 1.1); wt(W, 'wa', OR, { goggles: true, look: -0.3, brow: 1 }, PT(1.2, 0.9), pop(sc, lt, 'rahasia', 0.05, 0.3) * 0.9);"
   "bd(W, 'f_1', 'DULU: UNGU', PT(-0.8, 0.9, 2.3), pop(sc, lt, 'ungu') * 0.75, { ...WHT, w: 1.3 }); bd(W, 'f_2', 'SEKARANG: ORANYE', PT(0.2, 0.8, 2.75), pop(sc, lt, 'oranye') * 0.75, { ...YEL, w: 1.8 });"
   "bd(W, 'f_3', 'SAMBILAN: AGEN RAHASIA 🕵️', PT(0.6, 1.0, 3.25), pop(sc, lt, 'rahasia') * 0.85, { ...NAVY, w: 2.4, font: 'bold 48px Arial' });"
   "hd(W, cam, lt, sc, { who: [], prop: 'wo', size: 4.0, az: A + 6 }, { az: A - 4 });",
 'akhir': "kota(W, lt, tg); wt(W, 'wo', OR, { goggles: lt > sc.wt('Komandan'), look: -0.4, brow: lt > sc.wt('aman') ? 1 : 0 }, PT(0.9, 0.8), 0.9);"
   "W.actor('ibu', LK.IBU, ...[PT(-1.3, 0.3)[0], PT(-1.3, 0.3)[2]], { expr: lt > sc.wt('Komandan') ? 'shock' : 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('Komandan'), a: 'startle' }] }, { h: 1.55, dir: FC(A, 1.2) });"
   "kamu(W, { expr: lt > sc.wt('aman') ? 'smirk' : 'smile', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('siap'), a: 'salute' }, { t: sc.wt('aman'), a: 'shush' }], say: lt > sc.wt('siap') && lt < sc.wt('Rahasia') ? 'Siap, Komandan!' : undefined }, -0.3, 0.0);"
   "bd(W, 'z_rd', 'RAHASIA RADAR: AMAN 🤫', PT(0.3, 0.9, 3.0), pop(sc, lt, 'aman'), { ...NAVY, w: 2.4, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: ['ibu', 'kamu'], size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'wo', size: 'fs', az: A - 2 }, sc.wt('siap'));",
}
OVER = { 'bab': "chapter(ctx, lt, 'BAB 2', 'Wortel bukan oranye', 1.2);" }
SFX = """[{ scene: 'hook', word: 'wortel', type: 'pop', gain: 0.45 }, { scene: 'hook', word: 'propaganda', type: 'scratch', gain: 0.55 }, { scene: 'hook', word: 'perang', type: 'boom', gain: 0.4 },
    { scene: 'london', word: 'Inggris', type: 'rumble', gain: 0.45 }, { scene: 'london', word: 'jago', type: 'gunburst', gain: 0.3 },
    { scene: 'radar', word: 'Radar', type: 'hum', gain: 0.4 }, { scene: 'radar', word: 'rahasia', type: 'thump', gain: 0.45 }, { scene: 'radar', word: 'bocor', type: 'pop', gain: 0.4 },
    { scene: 'alibi', word: 'koran', type: 'brush', gain: 0.45 }, { scene: 'alibi', word: 'wortel', type: 'boing', gain: 0.55 },
    { scene: 'kucing', word: 'kucing', type: 'pop', gain: 0.45 }, { scene: 'kucing', word: 'radar', type: 'scratch', gain: 0.5 },
    { scene: 'sains', word: 'betanya', type: 'boing', gain: 0.5 }, { scene: 'sains', word: 'vitamin', type: 'chime', gain: 0.45 },
    { scene: 'batas', word: 'sekarung', type: 'thump', gain: 0.45 }, { scene: 'batas', word: 'teropong', type: 'boing', gain: 0.5 },
    { scene: 'bab', word: 'Bab', type: 'gong', gain: 0.5 }, { scene: 'bab', word: 'ungu', type: 'pop', gain: 0.45 }, { scene: 'bab', word: 'kuning', type: 'pop', gain: 0.45 },
    { scene: 'belanda', word: 'Belanda', type: 'whoosh', gain: 0.4 }, { scene: 'belanda', word: 'kebukti', type: 'scratch', gain: 0.45 },
    { scene: 'profil', word: 'rahasia', type: 'chime', gain: 0.5 },
    { scene: 'akhir', word: 'Komandan', type: 'whistle', gain: 0.4 }, { scene: 'akhir', word: 'aman', type: 'click', gain: 0.55 }]"""
MOOD = "{ hook: 'tense', london: 'tense', radar: 'tense', alibi: 'light', kucing: 'light', sains: 'calm', batas: 'light', bab: 'calm', belanda: 'calm', profil: 'light', akhir: 'light' }"
