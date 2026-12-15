FACTS = """ * Facts: the hole in the top of many ballpoint pen caps (famously the BIC Cristal) is a safety feature: if a cap is
 * inhaled it lets some air through so the airway is not completely blocked. BIC's FAQ cites the ISO 11540 safety
 * standard for pen caps. A second, small hole in the barrel equalises air pressure so the ink flows and doesn't leak.
 * The cap hole is not a guarantee: choking still needs immediate help.
 * Sources: BIC FAQ; Yahoo/USA Today fact checks; ScienceAlert; IFLScience."""
OPTS = "{}"
POST = """{ tags: ['#pulpen', '#faktaunik', '#desain', '#keselamatan', '#asalusul'],
      caption: 'Lubang di tutup pulpen yang suka kamu gigit itu bukan buat gaya 😳 Itu jalur napas cadangan kalau tutupnya ketelen.\\n\\nPulpen kamu juga punya lubang kedua di badannya, buat tinta. Tapi inget: lubang itu cadangan, bukan jaminan. Stop gigit tutup pulpen!\\n\\nTutup pulpen kamu udah penyok belum? 👇\\n\\n#pulpen #faktaunik #desain #keselamatan #asalusul #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#f4f4f0', outfit: 'shirt', hair: 'mop', hairColor: '#2a1a14', bottom: '#8a2a2a', tie: true },
    GURU: { robe: '#7a5a3a', outfit: 'shirt', hat: 'kerudung', hatColor: '#3a6ab8', bottom: '#3a3a44', glasses: true },
    TEMAN: { robe: '#f4f4f0', outfit: 'shirt', hat: 'kerudung', hatColor: '#f4f4f0', bottom: '#8a2a2a' },
    PAK: { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30', mustache: true },
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.2, Z = -3, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12); };
  const kamu = (W, o, r = -0.7, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.5, FC(A, turn));
  const tutup = (W, key, set, p, s = 1) => rig(W, key, (L) => L.M3.tutup(), p, s, RY, set);
  const pen = (W, key, set, p, s = 1) => rig(W, key, (L) => L.M3.pulpen(), p, s, RY, set);
  const meja = (W, p = PT(0.3, 0.5, 0.02)) => W.prop('mj', (L) => L.R.mejaPenuh(3), { pos: p, rot: [0, RY, 0] });
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const air = (W, p, on, up = 1) => W.fx((fx, t, hh) => { if (!on) return; for (let i = 0; i < 40; i++) { const q = (t * 1.5 + hh(i)) % 1; fx.put(p[0] + (hh(i * 3) - 0.5) * 0.12 + Math.sin(t * 6 + i) * 0.03, p[1] + q * 0.9 * up, p[2] + (hh(i * 7) - 0.5) * 0.12, 0.05 + q * 0.05, 0.85 * (1 - q), '#bfe8ff'); } });
"""
WORLD = {
 'hook': "gang(W, lt, tg); const s = pop(sc, lt, 'Tutup', 0.05, 0.3); const p = PT(0.6, 0.6); tutup(W, 'tt', { dent: 1, look: -0.5, brow: lt > sc.wt('napas') ? 1 : 0 }, p, s * 1.1).rotation.x = 0.55;"
   "air(W, [p[0], 1.55, p[2] - 0.35], lt > sc.wt('napas'));"
   "kamu(W, { expr: lt > sc.wt('lubangnya') ? 'shock' : 'calm', anim: [{ t: 0, a: 'eat' }, { t: sc.wt('lubangnya'), a: 'startle' }, { t: sc.wt('napas'), a: 'point' }] });"
   "bd(W, 'h_lb', 'ADA LUBANGNYA 🕳️', PT(0.3, 0.8, 2.6), pop(sc, lt, 'lubangnya') * out(sc, lt, 'gaya'), { ...WHT, w: 2.0 }); bd(W, 'h_gy', 'BUAT GAYA? ❌', PT(0.3, 0.8, 2.6), pop(sc, lt, 'gaya') * out(sc, lt, 'napas'), { ...RED, w: 1.7 });"
   "bd(W, 'h_np', 'JALUR NAPAS CADANGAN 💨', PT(0.3, 0.8, 2.6), pop(sc, lt, 'napas'), { ...YEL, w: 2.5, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'tt', size: 'fs', az: A + 8, el: 14 }, { who: 'kamu', toward: 'tt', size: 'ms', az: A - 4, el: 16 }, sc.wt('napas'));",
 'gigit': "gang(W, lt, tg); meja(W); const g = (w) => lt > sc.wt(w); tutup(W, 'tt', { dent: g('Gigit') ? 1 : 0, look: 0.5, brow: g('Gigit') ? -1 : 0 }, PT(0.9, 0.6), 0.6);"
   "kamu(W, { expr: g('Gigit') ? 'laugh' : 'worried', anim: [{ t: 0, a: 'nod' }, { t: sc.wt('Mikir'), a: 'thinking' }, { t: sc.wt('gigit'), a: 'eat' }, { t: sc.wt('Gigit'), a: 'laughBig' }] }, -0.4, 0.2);"
   "[['Ujian', 'UJIAN 📝'], ['rapat', 'RAPAT 💼'], ['formulir', 'FORMULIR 🗂️']].forEach(([w, t], i) => bd(W, 'g_' + i, t, PT(-0.9 + i * 0.9, 0.9, 2.15 + (i % 2) * 0.4), pop(sc, lt, w) * 0.75, { ...WHT, w: 1.3 }));"
   "bd(W, 'g_gg', 'GIGIT 🦷', PT(0.2, 0.9, 2.95), pop(sc, lt, 'Gigit'), { ...RED, w: 1.4 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'tt', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'telan': "gang(W, lt, tg); const sd = lt > sc.wt('kesedot'); const fl = clamp((lt - sc.wt('kesedot')) / 0.8); const p = PT(0.6 - fl * 0.6, 0.6 - fl * 0.4, 0.04 + Math.sin(fl * Math.PI) * 1.2);"
   "tutup(W, 'tt', { dent: 1, look: -0.5, brow: 1, eyes: 0 }, p, 0.7 - fl * 0.2).rotation.z = fl * 2.4;"
   "kamu(W, { expr: lt > sc.wt('sumbat') ? 'panic' : sd ? 'shock' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('kesedot'), a: 'recoil' }, { t: sc.wt('sumbat'), a: 'panic' }] }, -0.6, 0.1);"
   "bd(W, 't_ks', 'KESEDOT 😨', PT(0.3, 0.9, 2.7), pop(sc, lt, 'kesedot') * out(sc, lt, 'saluran'), { ...WHT, w: 1.5 }); bd(W, 't_sn', 'SALURAN NAPAS ⚠️', PT(0.3, 0.9, 2.7), pop(sc, lt, 'saluran') * out(sc, lt, 'sumbat'), { ...YEL, w: 2.0 });"
   "bd(W, 't_sb', 'BENTUKNYA PAS JADI SUMBAT', PT(0.3, 0.9, 2.7), pop(sc, lt, 'sumbat'), { ...RED, w: 2.5, font: 'bold 46px Arial' });"
   "hd(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 4 }, { az: A - 6 });",
 'bab': "gang(W, lt, tg); pen(W, 'pn', { cap: 0, look: 0.4, brow: lt > sc.wt('bolong') ? 1 : 0 }, PT(0.5, 0.8), pop(sc, lt, 'Pabrik', 0.05, 0.3) * 0.9);"
   "W.actor('pak', LK.PAK, ...[PT(-0.7, 0.3)[0], PT(-0.7, 0.3)[2]], { expr: lt > sc.wt('bolong') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('sadar'), a: 'pointUp' }, { t: sc.wt('bolong'), a: 'present' }] }, { h: 1.62, dir: FC(A, 0.5) });"
   "W.prop('gdg', (L) => L.MG.gudang('PABRIK PULPEN'), { pos: PT(0.2, 4.5, 0.02), rot: [0, RY, 0], scale: 0.7 });"
   "bd(W, 'b_bc', 'BIC 🖊️', PT(0.3, 1.0, 3.05), pop(sc, lt, 'Bic') * out(sc, lt, 'bolong'), { ...NAVY, w: 1.2 }); bd(W, 'b_bl', 'TUTUPNYA DIBOLONGIN', PT(0.3, 1.0, 3.05), pop(sc, lt, 'bolong'), { ...YEL, w: 2.3, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'pak', prop: 'gdg', size: 'ws', az: A + 4 }, { who: 'pak', prop: 'pn', size: 'fs', az: A - 4 }, sc.wt('Bic'));",
 'angin': "gang(W, lt, tg); const p = PT(0.4, 0.6); tutup(W, 'tt', { dent: 0, look: 0, brow: 1, eyes: 0 }, p, 1.2).rotation.x = 0.55; air(W, [p[0], 1.7, p[2] - 0.4], lt > sc.wt('udara') - 0.2);"
   "W.actor('tl', LK.GURU, ...(() => { const q = PT(-1.0 + Math.max(0, 1.2 - Math.max(0, lt - sc.wt('ditolong')) * 2) * -1.5, 0.2); return [q[0], q[2]]; })(), { expr: 'worried', anim: lt > sc.wt('ditolong') ? 'run' : 'idle', walk: lt > sc.wt('ditolong') && lt < sc.wt('ditolong') + 0.7 }, { h: 1.6, dir: FC(A, 1.2) });"
   "bd(W, 'a_ud', 'UDARA MASIH LEWAT 💨', PT(0.3, 0.9, 2.95), pop(sc, lt, 'udara') * out(sc, lt, 'Kecil'), { ...YEL, w: 2.3 }); bd(W, 'a_kc', 'KECIL, TAPI CUKUP', PT(0.3, 0.9, 2.95), pop(sc, lt, 'Kecil') * out(sc, lt, 'ditolong'), { ...WHT, w: 2.1 });"
   "bd(W, 'a_tl', 'SAMBIL NUNGGU DITOLONG 🆘', PT(0.3, 0.9, 2.95), pop(sc, lt, 'ditolong'), { ...RED, w: 2.5, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: [], prop: 'tt', size: 3.4, az: A + 6, el: 16 }, { who: 'tl', prop: 'tt', size: 'fs', az: A - 4 }, sc.wt('ditolong'));",
 'standar': "gang(W, lt, tg); tutup(W, 'tt', { dent: 0, look: 0.4, brow: lt > sc.wt('sertifikat') ? 1 : 0 }, PT(-0.3, 0.6), 1.0);"
   "rig(W, 'iso', (L) => L.M3.panel('iso', { w: 1.4, h: 1.0, legs: 0.9 }), PT(0.9, 0.9), pop(sc, lt, 'ISO', 0.05, 0.3), RY);"
   "kamu(W, { expr: lt > sc.wt('sertifikat') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('ISO'), a: 'present' }, { t: sc.wt('sertifikat'), a: 'clap' }] }, -1.1, 0.1);"
   "bd(W, 's_st', 'STANDAR INTERNASIONAL 🌍', PT(0.2, 1.0, 3.0), pop(sc, lt, 'standar') * out(sc, lt, 'sertifikat'), { ...NAVY, w: 2.5, font: 'bold 48px Georgia, serif' }); bd(W, 's_sf', 'TUTUP BERSERTIFIKAT 🏅', PT(0.2, 1.0, 3.0), pop(sc, lt, 'sertifikat'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'iso', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'plot': "gang(W, lt, tg); const hl = lt > sc.wt('samping') ? 0.5 + 0.5 * Math.sin(lt * 10) : 0; pen(W, 'pn', { cap: 0, hole: hl, look: lt > sc.wt('samping') ? 0.6 : 0, brow: 1 }, PT(0.4, 0.6), pop(sc, lt, 'kedua', 0.05, 0.3) * 0.85);"
   "kamu(W, { expr: lt > sc.wt('kedua') ? 'shock' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('kedua'), a: 'startle' }, { t: sc.wt('samping'), a: 'point' }] }, -0.8, 0.1);"
   "bd(W, 'p_kd', 'LUBANG KEDUA 🕳️', PT(0.2, 0.9, 3.15), pop(sc, lt, 'kedua') * out(sc, lt, 'samping'), { ...RED, w: 2.0 }); bd(W, 'p_sp', '👉 DI SAMPING BADAN', PT(0.2, 0.9, 3.15), pop(sc, lt, 'samping'), { ...YEL, w: 2.3 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'pn', size: 'fs', az: A + 6 }, { who: [], prop: 'pn', size: 2.4, az: A - 2, lift: -0.3 }, sc.wt('samping'));",
 'tinta': "gang(W, lt, tg); const p = PT(0.3, 0.6); pen(W, 'pn', { cap: 0, hole: 0.6 + 0.4 * Math.sin(lt * 8), look: -0.3, brow: lt > sc.wt('bocor') ? 1 : 0 }, p, 0.85);"
   "W.fx((fx, t, hh) => { if (lt < sc.wt('tekanan')) return; for (let i = 0; i < 30; i++) { const q = (t * 1.2 + hh(i)) % 1; fx.put(p[0] - 0.9 + q * 0.75, 1.62 + Math.sin(q * 6 + i) * 0.04, p[2] + 0.2, 0.04, 0.9 * (1 - q * 0.5), '#bfe8ff'); } });"
   "kamu(W, { expr: lt > sc.wt('bocor') ? 'smile' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('tekanan'), a: 'count' }, { t: sc.wt('bocor'), a: 'thumbsUp' }] }, -1.0, 0.2);"
   "bd(W, 'n_tn', 'BUAT TINTA 🖋️', PT(0.2, 0.9, 3.15), pop(sc, lt, 'tinta') * out(sc, lt, 'tekanan'), { ...NAVY, w: 1.8 }); bd(W, 'n_tk', 'TEKANAN DALEM = LUAR', PT(0.2, 0.9, 3.15), pop(sc, lt, 'tekanan') * out(sc, lt, 'bocor'), { ...WHT, w: 2.4, font: 'bold 48px Arial' });"
   "bd(W, 'n_bc', 'NGALIR LANCAR, NGGAK BOCOR', PT(0.2, 0.9, 3.15), pop(sc, lt, 'bocor'), { ...GRN, w: 2.5, font: 'bold 46px Arial' });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'pn', size: 'fs', az: A + 4 }, { az: A - 4 });",
 'dua': "gang(W, lt, tg); pen(W, 'pn', { cap: 0, hole: lt > sc.wt('tinta') ? 0.8 : 0, look: 0.5 }, PT(-0.5, 0.7), 0.8); tutup(W, 'tt', { look: -0.5, brow: lt > sc.wt('napas', 1) ? 1 : 0 }, PT(0.8, 0.6), 0.9).rotation.x = 0.5;"
   "air(W, [PT(0.8, 0.6)[0], 1.25, PT(0.8, 0.6)[2] - 0.3], lt > sc.wt('napas', 1));"
   "bd(W, 'd_dl', 'SATU PULPEN, DUA LUBANG', PT(0.2, 0.9, 3.15), pop(sc, lt, 'dua') * out(sc, lt, 'tinta'), { ...YEL, w: 2.5, font: 'bold 50px Arial' });"
   "bd(W, 'd_1', 'TINTA NAPAS', PT(-0.5, 0.9, 2.95), pop(sc, lt, 'tinta') * 0.8, { ...WHT, w: 1.5 }); bd(W, 'd_2', 'KAMU NAPAS', PT(0.9, 0.9, 2.45), pop(sc, lt, 'napas', 0.05, 0.25, 1) * 0.8, { ...GRN, w: 1.5 });"
   "hd(W, cam, lt, sc, { who: [], prop: 'pn', size: 3.6, az: A - 14 }, { az: A - 8, size: 3.4 });",
 'jaminan': "gang(W, lt, tg); tutup(W, 'tt', { look: 0.5, brow: -1 }, PT(0.8, 0.6), 0.8);"
   "W.actor('guru', LK.GURU, ...[PT(-0.4, 0.2)[0], PT(-0.4, 0.2)[2]], { expr: lt > sc.wt('tolong') ? 'determined' : 'calm', anim: [{ t: 0, a: 'shush' }, { t: sc.wt('jaminan'), a: 'stopHand' }, { t: sc.wt('tolong'), a: 'callOut' }] }, { h: 1.6, dir: FC(A, 0.3) });"
   "bd(W, 'j_cd', 'CADANGAN ≠ JAMINAN', PT(0.2, 0.9, 3.0), pop(sc, lt, 'jaminan') * out(sc, lt, 'keselek'), { ...RED, w: 2.3 }); bd(W, 'j_tl', 'KESELEK? MINTA TOLONG 🆘', PT(0.2, 0.9, 3.0), pop(sc, lt, 'keselek'), { ...YEL, w: 2.5, font: 'bold 48px Arial' });"
   "hd(W, cam, lt, sc, { who: 'guru', prop: 'tt', size: 'fs', az: A + 6 }, { az: A - 2, size: 'ms' });",
 'akhir': "gang(W, lt, tg); meja(W); tutup(W, 'tt', { dent: 1, look: -0.7, brow: lt > sc.wt('ketauan') ? 1 : 0 }, PT(0.8, 0.6), 0.6);"
   "kamu(W, { expr: lt > sc.wt('ketauan') ? 'laugh' : lt > sc.wt('Penyok') ? 'worried' : 'calm', anim: [{ t: 0, a: 'write' }, { t: sc.wt('Penyok'), a: 'nervous' }, { t: sc.wt('ketauan'), a: 'facepalm' }] }, -0.4, 0.2);"
   "W.actor('tm', LK.TEMAN, ...[PT(-1.3, 0.5)[0], PT(-1.3, 0.5)[2]], { expr: lt > sc.wt('ketauan') ? 'laugh' : 'smile', anim: lt > sc.wt('ketauan') ? 'laughBig' : 'write' }, { h: 1.45, dir: FC(A, 0.9) });"
   "bd(W, 'k_py', 'PENYOK-PENYOK 🦷', PT(0.3, 0.9, 2.6), pop(sc, lt, 'Penyok') * out(sc, lt, 'ketauan'), { ...WHT, w: 2.0 }); bd(W, 'k_kt', 'KETAUAN 😏', PT(0.3, 0.9, 2.6), pop(sc, lt, 'ketauan'), { ...RED, w: 1.6 });"
   "hm(W, cam, lt, sc, { who: ['kamu', 'tm'], size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'tt', size: 'ms', az: A - 2 }, sc.wt('Penyok'));",
}
OVER = {
 'bab': "chapter(ctx, lt, 'BAB 2', 'Pabrik pulpen sadar', 1.2);",
 'plot': "chapter(ctx, lt, 'PLOT TWIST', 'Lubang kedua', 1.2);",
}
SFX = """[{ scene: 'hook', word: 'lubangnya', type: 'pop', gain: 0.5 }, { scene: 'hook', word: 'gaya', type: 'boing', gain: 0.45 }, { scene: 'hook', word: 'napas', type: 'whoosh', gain: 0.45 },
    { scene: 'gigit', word: 'Ujian', type: 'pop', gain: 0.4 }, { scene: 'gigit', word: 'rapat', type: 'pop', gain: 0.4 }, { scene: 'gigit', word: 'formulir', type: 'pop', gain: 0.4 }, { scene: 'gigit', word: 'Gigit', type: 'crumble', gain: 0.55 },
    { scene: 'telan', word: 'kesedot', type: 'slideUp', gain: 0.5 }, { scene: 'telan', word: 'sumbat', type: 'thump', gain: 0.5 },
    { scene: 'bab', word: 'Bab', type: 'gong', gain: 0.5 }, { scene: 'bab', word: 'bolong', type: 'pop', gain: 0.55 },
    { scene: 'angin', word: 'udara', type: 'whoosh', gain: 0.45 }, { scene: 'angin', word: 'ditolong', type: 'steps', gain: 0.45 },
    { scene: 'standar', word: 'ISO', type: 'infoCard', gain: 0.5 }, { scene: 'standar', word: 'sertifikat', type: 'chime', gain: 0.5 },
    { scene: 'plot', word: 'Plot', type: 'scratch', gain: 0.55 }, { scene: 'plot', word: 'samping', type: 'pop', gain: 0.5 },
    { scene: 'tinta', word: 'tekanan', type: 'hum', gain: 0.35 }, { scene: 'tinta', word: 'bocor', type: 'chime', gain: 0.45 },
    { scene: 'dua', word: 'tinta', type: 'pop', gain: 0.45 }, { scene: 'dua', word: 'napas', type: 'whoosh', gain: 0.4 },
    { scene: 'jaminan', word: 'jaminan', type: 'thump', gain: 0.5 },
    { scene: 'akhir', word: 'Penyok', type: 'crumble', gain: 0.5 }, { scene: 'akhir', word: 'ketauan', type: 'boing', gain: 0.55 }]"""
MOOD = "{ hook: 'tense', gigit: 'light', telan: 'tense', bab: 'calm', angin: 'calm', standar: 'light', plot: 'light', tinta: 'calm', dua: 'light', jaminan: 'calm', akhir: 'light' }"
