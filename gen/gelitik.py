FACTS = """ * Facts: you can't tickle yourself because the cerebellum predicts the sensory consequences of your own movements and
 * the somatosensory response is damped (Blakemore, Wolpert & Frith, 1998/2000, University College London). With a robot
 * the subject moved a lever and a robot arm stroked their palm with foam: self-produced = less ticklish; adding a delay of
 * about 0.1-0.3 s (or changing the direction) made it feel more ticklish, because the prediction no longer matched.
 * The same mechanism helps tell your own touch from someone else's (e.g. an insect on your arm).
 * Sources: Blakemore et al., Nature Neuroscience 1998; NeuroReport 2000; UCL news; Scientific American."""
OPTS = "{}"
POST = """{ tags: ['#gelitik', '#faktaunik', '#sains', '#otak', '#psikologi'],
      caption: 'Coba gelitikin diri sendiri. Nggak geli kan? 😑 Otak kecil kamu udah nebak duluan rasanya.\\n\\nDi London, Sarah-Jayne Blakemore ngetes pake robot penggelitik: kalau kamu yang gerakin sendiri, biasa aja. Tapi pas robotnya dibikin telat sepersekian detik, langsung makin geli! 🤖🪶\\n\\nKamu paling nggak tahan digelitikin di mana? 👇\\n\\n#gelitik #faktaunik #sains #otak #psikologi #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#2ab07a', outfit: 'tee', hair: 'tuft', hairColor: '#2a1a14', bottom: '#2a2a3a' },
    TEMEN: { robe: '#ff7a3a', outfit: 'shirt', hair: 'mop', hairColor: '#3a2218', bottom: '#3a3a52' },
    DOK: { robe: '#f4f4f0', outfit: 'shirt', hair: 'bun', hairColor: '#8a4a2a', bottom: '#3a3a44', glasses: true },
    OJOL: { robe: '#2a9a4a', outfit: 'shirt', hat: 'helm', bottom: '#2a2a30' },
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.2, Z = -3, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12); };
  const kamu = (W, o, r = -0.7, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.5, FC(A, turn));
  const temen = (W, o, r = 0.6, d = 0.5, turn = -0.4) => act(W, 'temen', LK.TEMEN, PT(r, d), o, 1.6, FC(A, turn));
  const dok = (W, o, r = -0.8, d = 0.3, turn = 0.5) => act(W, 'dok', LK.DOK, PT(r, d), o, 1.6, FC(A, turn));
  const otak = (W, set, p = PT(0.7, 0.8), s = 1.1) => rig(W, 'ot', (L) => L.M3.otak(), p, s, RY, set);
  const robo = (W, set, p = PT(0.6, 0.6), s = 1.0) => rig(W, 'rb', (L) => L.M3.robot(), p, s, RY, set);
  const bulu = (W, p, s = 1, rz = 0.4) => W.prop('bu', (L) => L.M3.bulu(), { pos: p, rot: [0, RY, rz], scale: s });
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const BP = PT(0.2, 0.9, 3.05), BL = PT(0.1, 0.9, 2.45);
"""
WORLD = {
 'hook': "gang(W, lt, tg); kamu(W, { expr: lt > sc.wt('spoiler') ? 'smirk' : 'calm', anim: [{ t: 0, a: 'scratchHead' }, { t: sc.wt('Nggak'), a: 'shrug' }, { t: sc.wt('spoiler'), a: 'armsCrossed' }] }, -0.2, 0.2, 0.1);"
   "bulu(W, PT(0.9, 0.6, 0.6), pop(sc, lt, 'ketek', 0.05, 0.3) * 0.9, 0.5);"
   "bd(W, 'h_kt', 'GELITIKIN KETEK SENDIRI 🪶', BL, pop(sc, lt, 'ketek') * out(sc, lt, 'Nggak'), { ...YEL, w: 2.5, font: 'bold 48px Arial' }); bd(W, 'h_ng', 'NGGAK GELI 😑', BL, pop(sc, lt, 'Nggak') * out(sc, lt, 'spoiler'), { ...WHT, w: 1.8 });"
   "bd(W, 'h_sp', 'OTAK: SPOILER! 🙄', BL, pop(sc, lt, 'spoiler'), { ...RED, w: 2.0 });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'bu', size: 'fs', az: A - 4 }, sc.wt('spoiler'));",
 'temen': "gang(W, lt, tg); const tc = lt > sc.wt('Belum');"
   "kamu(W, { expr: lt > sc.wt('kejang') ? 'laugh' : tc ? 'panic' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Belum'), a: 'panic' }, { t: sc.wt('kejang'), a: 'laughBig' }], say: lt > sc.wt('teriak') && lt < sc.wt('kejang') ? 'AAAAA!' : undefined }, -0.6, 0.0, 0.3);"
   "temen(W, { expr: 'smirk', anim: [{ t: 0, a: 'sneak' }, { t: sc.wt('Belum'), a: 'rubHands' }] }, 0.5 - Math.min(1, lt / 2) * 0.3, 0.6);"
   "bd(W, 't_bl', 'BELUM NYENTUH 😱', BL, pop(sc, lt, 'Belum') * out(sc, lt, 'kejang'), { ...WHT, w: 2.0 }); bd(W, 't_kj', 'UDAH KEJANG 🤣', BL, pop(sc, lt, 'kejang'), { ...YEL, w: 1.9 });"
   "hd(W, cam, lt, sc, { who: ['kamu', 'temen'], size: 'fs', az: A + 6 }, { az: A - 4 });",
 'kecil': "gang(W, lt, tg); otak(W, { glow: lt > sc.wt('kecil') ? 0.6 + Math.sin(lt * 6) * 0.4 : 0, look: -0.4, brow: lt > sc.wt('nebak') ? 1 : 0 }, PT(0.7, 0.8), pop(sc, lt, 'Pelakunya', 0.05, 0.3) * 1.1);"
   "dok(W, { expr: 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('kecil'), a: 'point' }, { t: sc.wt('nebak'), a: 'pointUp' }] }, -0.7, 0.3);"
   "bd(W, 'k_ok', 'OTAK KECIL (SEREBELUM)', BP, pop(sc, lt, 'kecil') * out(sc, lt, 'nebak'), { ...NAVY, w: 2.5, font: 'bold 46px Arial' }); bd(W, 'k_nb', 'TUGAS: GERAK + NEBAK 🔮', BP, pop(sc, lt, 'nebak'), { ...YEL, w: 2.4, font: 'bold 48px Arial' });"
   "hd(W, cam, lt, sc, { who: 'dok', prop: 'ot', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'tebak': "gang(W, lt, tg); otak(W, { glow: 0.5, look: 0.4, brow: lt > sc.wt('Biasa') ? -1 : 0 }, PT(0.8, 0.9), 1.0);"
   "kamu(W, { expr: lt > sc.wt('Biasa') ? 'calm' : 'smile', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('nyentuh'), a: 'scratchHead' }, { t: sc.wt('Biasa'), a: 'shrug' }] }, -0.6, 0.1);"
   "bd(W, 'e_pr', 'PREDIKSI DULUAN 🧮', BP, pop(sc, lt, 'ngitung') * out(sc, lt, 'nyentuh'), { ...WHT, w: 2.0 }); bd(W, 'e_tau', 'OTAK: \"UDAH TAU.\"', BP, pop(sc, lt, 'nyentuh') * out(sc, lt, 'Biasa'), { ...NAVY, w: 2.2 });"
   "bd(W, 'e_bs', 'BIASA AJA 😑', BP, pop(sc, lt, 'Biasa'), { ...YEL, w: 1.8 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'ot', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'film': "gang(W, lt, tg); W.prop('mj', (L) => L.R.mejaPenuh(3), { pos: PT(1.3, 1.3, 0.02), rot: [0, RY, 0] });"
   "kamu(W, { expr: lt > sc.wt('Nggak') ? 'calm' : 'worried', anim: [{ t: 0, a: 'nervous' }, { t: sc.wt('Kaget'), a: 'shrug' }, { t: sc.wt('Nggak'), a: 'armsCrossed' }] }, -0.6, 0.1, 0.2);"
   "temen(W, { expr: 'smirk', anim: [{ t: 0, a: 'shush' }, { t: sc.wt('nongol'), a: 'point' }], say: lt > sc.wt('setannya') && lt < sc.wt('Kaget') ? 'Bentar lagi nongol' : undefined }, 0.4, 0.5);"
   "bd(W, 'f_hr', 'FILM HOROR 👻', BP, pop(sc, lt, 'horor') * out(sc, lt, 'Kaget'), { ...RED, w: 1.9 }); bd(W, 'f_sp', 'UDAH DI-SPOILER 🙄', BP, pop(sc, lt, 'Kaget'), { ...WHT, w: 2.1 });"
   "hd(W, cam, lt, sc, { who: ['kamu', 'temen'], size: 'fs', az: A + 6 }, { az: A - 4 });",
 'lab': "gang(W, lt, tg); robo(W, { arm: 0.5 + Math.sin(lt * 4) * 0.5, look: -0.5 }, PT(0.7, 0.7), pop(sc, lt, 'robot', 0.05, 0.3) * 1.0);"
   "dok(W, { expr: 'smile', anim: [{ t: 0, a: 'wave' }, { t: sc.wt('ngetes'), a: 'explain' }, { t: sc.wt('robot'), a: 'present' }] }, -0.6, 0.3);"
   "bd(W, 'l_ld', 'LONDON 🇬🇧 ILMUWAN BENERAN', BP, pop(sc, lt, 'London') * out(sc, lt, 'robot'), { ...WHT, w: 2.5, font: 'bold 46px Arial' }); bd(W, 'l_rb', 'ROBOT PENGGELITIK 🤖', BP, pop(sc, lt, 'robot'), { ...YEL, w: 2.3 });"
   "hd(W, cam, lt, sc, { who: 'dok', prop: 'rb', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'robot': "gang(W, lt, tg); robo(W, { arm: 0.5 + Math.sin(lt * 5) * 0.5, look: 0.5 }, PT(-0.6, 0.6), 1.2);"
   "kamu(W, { expr: lt > sc.wt('Biasa') ? 'calm' : 'smile', anim: [{ t: 0, a: 'push' }, { t: sc.wt('Rasanya'), a: 'shrug' }, { t: sc.wt('otaknya'), a: 'pointUp' }] }, 0.95, 0.4, -0.5);"
   "bd(W, 'r_ts', 'KAMU GERAKIN SENDIRI 🕹️', BP, pop(sc, lt, 'tuasnya') * out(sc, lt, 'Rasanya'), { ...WHT, w: 2.4, font: 'bold 48px Arial' }); bd(W, 'r_bs', 'RASANYA: BIASA 😑', BP, pop(sc, lt, 'Rasanya'), { ...YEL, w: 2.1 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'rb', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'telat': "gang(W, lt, tg); const lg = lt > sc.wt('telat'); robo(W, { arm: 0.5 + Math.sin((lt - (lg ? 0.25 : 0)) * 5) * 0.5, lag: lg ? 0.6 + Math.sin(lt * 10) * 0.4 : 0, look: 0.5, brow: lg ? 1 : 0 }, PT(-0.6, 0.6), 1.2);"
   "kamu(W, { expr: lt > sc.wt('geli') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'push' }, { t: sc.wt('geli'), a: 'laughBig' }], say: lt > sc.wt('geli') ? 'HAHAHA!' : undefined }, 0.95, 0.4, -0.5);"
   "bd(W, 'l_gl', 'NAH, INI GILANYA', BP, pop(sc, lt, 'gilanya') * out(sc, lt, 'telat'), { ...YEL, w: 2.0 }); bd(W, 'l_dl', 'DELAY ⏱️ SEPERSEKIAN DETIK', BP, pop(sc, lt, 'telat') * out(sc, lt, 'geli'), { ...RED, w: 2.5, font: 'bold 46px Arial' });"
   "bd(W, 'l_mk', 'MAKIN GELI 🤣', BP, pop(sc, lt, 'geli'), { ...WHT, w: 1.9 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'rb', size: 'fs', az: A + 6 }, { who: 'kamu', size: 'fs', az: A - 4 }, sc.wt('geli'));",
 'kenapa': "gang(W, lt, tg); otak(W, { glow: lt > sc.wt('meleset') ? 1 : 0.3, look: -0.3, brow: lt > sc.wt('meleset') ? 1 : 0 }, PT(0.7, 0.8), 1.1);"
   "W.fx((fx, t, hh) => { if (lt < sc.wt('meleset')) return; const p = PT(0.7, 0.8); for (let i = 0; i < 24; i++) { const q = (t * 1.5 + hh(i)) % 1; fx.put(p[0] + (hh(i * 5) - 0.5) * 2, 1.0 + q * 1.4, p[2] + 0.3, 0.05, 0.9 * (1 - q), i % 2 ? '#ffd23a' : '#ff6b6b'); } });"
   "dok(W, { expr: lt > sc.wt('meleset') ? 'shock' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('meleset'), a: 'startle' }, { t: sc.wt('kenceng'), a: 'count' }] }, -0.7, 0.3);"
   "bd(W, 'n_ml', 'TEBAKAN MELESET ❌', BP, pop(sc, lt, 'meleset') * out(sc, lt, 'kenceng'), { ...RED, w: 2.2 }); bd(W, 'n_kc', 'NGGAK KETEBAK = MAKIN GELI', BP, pop(sc, lt, 'kenceng'), { ...YEL, w: 2.5, font: 'bold 46px Arial' });"
   "hd(W, cam, lt, sc, { who: 'dok', prop: 'ot', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'guna': "gang(W, lt, tg); const sm = lt > sc.wt('semut');"
   "W.fx((fx, t, hh) => { if (!sm) return; const p = PT(-0.5, 0.1); for (let i = 0; i < 6; i++) { const q = (t * 0.4 + i / 6) % 1; fx.put(p[0] - 0.25 + q * 0.5, 0.9 + q * 0.2, p[2] + 0.2, 0.025, 1, '#1a1210'); } });"
   "kamu(W, { expr: sm ? 'shock' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('semut'), a: 'startle' }, { t: sc.wt('tangan'), a: 'recoil' }] }, -0.5, 0.1, 0.2);"
   "temen(W, { expr: 'smirk', anim: [{ t: 0, a: 'sneak' }, { t: sc.wt('tangan'), a: 'beckon' }] }, 0.5, 0.6);"
   "bd(W, 'g_bd', 'SENTUHAN SENDIRI VS ORANG LAIN', BP, pop(sc, lt, 'bedain') * out(sc, lt, 'semut'), { ...WHT, w: 2.5, font: 'bold 44px Arial' }); bd(W, 'g_sm', 'SEMUT? 🐜', BP, pop(sc, lt, 'semut') * out(sc, lt, 'tangan'), { ...YEL, w: 1.6 });"
   "bd(W, 'g_tg', 'TANGAN ASING? 🖐️', BP, pop(sc, lt, 'tangan'), { ...RED, w: 2.0 });"
   "hd(W, cam, lt, sc, { who: ['kamu', 'temen'], size: 'fs', az: A + 6 }, { az: A - 4 });",
 'akhir': "gang(W, lt, tg); robo(W, { arm: 0.5 + Math.sin((lt - 0.25) * 5) * 0.5, lag: 0.8, look: 0.4 }, PT(-1.0, 0.9), 1.1);"
   "kamu(W, { expr: lt > sc.wt('ojol') ? 'smirk' : 'laugh', anim: [{ t: 0, a: 'laughBig' }, { t: sc.wt('robot'), a: 'point' }, { t: sc.wt('ojol'), a: 'armsCrossed' }] }, 0.3, 0.6, -0.3);"
   "act(W, 'ojol', LK.OJOL, PT(1.1, 0.1), { expr: 'smile', anim: [{ t: 0, a: 'hurry' }, { t: sc.wt('ojol'), a: 'wave' }], say: lt > sc.wt('ojol') ? 'Maaf telat, Kak' : undefined }, 1.6, FC(A, -0.3));"
   "bd(W, 'z_bt', 'BUTUH ORANG LAIN 🤝', BP, pop(sc, lt, 'butuh') * out(sc, lt, 'robot'), { ...WHT, w: 2.1 }); bd(W, 'z_rt', 'ATAU ROBOT YANG TELAT 🤖', BP, pop(sc, lt, 'robot') * out(sc, lt, 'ojol'), { ...YEL, w: 2.4, font: 'bold 48px Arial' });"
   "bd(W, 'z_oj', 'KAYAK OJOL KAMU ⏱️', BP, pop(sc, lt, 'ojol') * 0.95, { ...RED, w: 2.1 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'rb', size: 'fs', az: A + 6 }, { who: ['kamu', 'ojol'], size: 'fs', az: A - 4 }, sc.wt('ojol'));",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'Nggak', type: 'scratch', gain: 0.45 }, { scene: 'hook', word: 'spoiler', type: 'boing', gain: 0.5 },
    { scene: 'temen', word: 'teriak', type: 'bang', gain: 0.45 }, { scene: 'temen', word: 'kejang', type: 'chatter', gain: 0.45 },
    { scene: 'kecil', word: 'kecil', type: 'pop', gain: 0.45 }, { scene: 'kecil', word: 'nebak', type: 'slideUp', gain: 0.4 },
    { scene: 'tebak', word: 'Biasa', type: 'thump', gain: 0.45 },
    { scene: 'film', word: 'nongol', type: 'scratch', gain: 0.45 },
    { scene: 'lab', word: 'robot', type: 'clang', gain: 0.45 },
    { scene: 'robot', word: 'Biasa', type: 'thump', gain: 0.4 },
    { scene: 'telat', word: 'gilanya', type: 'bang', gain: 0.45 }, { scene: 'telat', word: 'telat', type: 'slideDown', gain: 0.4 }, { scene: 'telat', word: 'geli', type: 'chatter', gain: 0.5 },
    { scene: 'kenapa', word: 'meleset', type: 'boing', gain: 0.45 },
    { scene: 'guna', word: 'semut', type: 'pop', gain: 0.45 }, { scene: 'guna', word: 'tangan', type: 'whoosh', gain: 0.45 },
    { scene: 'akhir', word: 'ojol', type: 'boing', gain: 0.55 }]"""
MOOD = "{ hook: 'tense', temen: 'light', kecil: 'calm', tebak: 'calm', film: 'tense', lab: 'calm', robot: 'calm', telat: 'light', kenapa: 'calm', guna: 'light', akhir: 'light' }"
