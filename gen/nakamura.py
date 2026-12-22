FACTS = """ * Facts: Private Teruo Nakamura (Amis name Attun Palalin; Chinese name Lee Kuang-hui), an Amis aborigine from Taiwan
 * in the Imperial Japanese Army's Takasago volunteer unit, kept holding out on Morotai (North Maluku) after WWII ended in
 * 1945. A pilot spotted his hut in mid-1974; at the request of the Japanese embassy, Indonesian Air Force personnel found
 * him on 18 December 1974. He spent years of it alone. He was repatriated to Taiwan (not Japan), where he was given the
 * Chinese name Lee Kuang-hui, which he had never used. Hiroo Onoda surrendered in the Philippines in March 1974 and returned
 * to Japan to a hero's welcome. Sources: Britannica; NYT (Dec 1974/Jan 1975); Taipei Times; Wikipedia (Teruo Nakamura)."""
OPTS = "{}"
HOOKCARD = {'text': 'PERANGNYA UDAH SELESAI\nDIA *MASIH JAGA*', 'tag': 'KISAH NYATA'}
POST = """{ tags: ['#morotai', '#sejarah', '#teruonakamura', '#perangdunia2'], line: 'Teruo Nakamura, tentara suku Amis dari Taiwan, ditemukan di hutan Morotai Desember 1974.' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + open('/home/user/uniquestory/gen/v3_helpers.txt').read() + r"""
  const LK = { NK: { robe: '#6a6a3a', outfit: 'uniform', hair: 'slick', hairColor: '#1a1414', bottom: '#5a5a32', beard: true },
    TNI: { robe: '#4a6a9a', outfit: 'uniform', hair: 'slick', hairColor: '#1a1414', bottom: '#3a4a6a' }, ON: { robe: '#7a7a4a', outfit: 'uniform', hair: 'side', hairColor: '#1a1414', bottom: '#5a5a32' } };
  const X = 1.2, Z = -23, Y = -0.15, A = 188, PT = mkPT(X, Z, A), RY = RYA(A);
  const p0 = (r, d, y = 0) => { const p = PT(r, d); return [p[0], Y + 0.02 + y, p[2]]; };
  const bd = (W, key, text, r, d, y, s, o = {}) => board(W, key, text, p0(r, d, y), s, { ...o, ry: RY });
  const who = (W, id, lk, r, d, o, turn = 0, h = 1.6) => { const p = p0(r, d); W.actor(id, lk, p[0], p[2], o, { h, y: Y + 0.02, dir: FC(A, turn) }); };
  const hutan = (W, lt, tg, crowd = false) => { W.preset(crowd ? 'pagi' : 'malam', lt, tg); rame(W, { sun: 4.0 });
    const T = [[-2.4, 1.2], [2.3, 1.6], [-1.6, 3.2], [1.5, 3.6], [-3.2, 2.4], [3.4, 3.0], [0.2, 4.6], [-2.6, 5.2], [2.6, 5.6], [-3.6, 0.2], [3.6, 0.6]];
    T.forEach(([r, d], i) => W.prop('ht' + i, (L) => i % 3 ? L.P.pohon(0.7 + (i % 2) * 0.2, 2.6 + (i % 4) * 0.7, ['#2a7a3a', '#3a8a2a', '#1f6a34'][i % 3]) : L.P.kelapa(3.4 + (i % 2)), { pos: p0(r, d), rot: [0, i, 0] }));
    for (let i = 0; i < 6; i++) W.prop('sm' + i, (L) => L.Q.batu(0.3 + (i % 3) * 0.12), { pos: p0(-3.0 + i * 1.1, 2.4 + (i % 3) * 0.6), rot: [0, i * 1.3, 0], scale: 0.25 }); };
  const gubukP = (W, r = 1.7, d = 2.7) => { const g = W.prop('gb', (L) => L.M4.gubuk(), { pos: p0(r, d), rot: [0, RY + 0.3, 0], scale: 0.9 }); const f = PT(r + 0.9, d - 1.2); W.fx((fx, t, hh) => { for (let i = 0; i < 26; i++) { const q = (t * 0.5 + hh(i)) % 1; fx.put(f[0] + (hh(i * 3) - 0.5) * 0.2 + q * 0.3, Y + 0.4 + q * 2.2, f[2], 0.08 + q * 0.25, (1 - q) * 0.5, '#d8d4cc'); } }); return g; };
  const nk = (W, o, r = -0.3, d = 0.3, turn = 0) => who(W, 'nk', LK.NK, r, d, o, turn, 1.6);
  const plane = (W, lt, t0, dur, y = 5) => { const k = (lt - t0) / dur, p = p0(-5 + k * 10, 3.5, y); W.prop('pw', (L) => L.M3.pesawat(), { pos: p, rot: [0, RY + Math.PI / 2, 0.1], scale: 1.4 }); };
"""
WORLD = {
 'hook': "hutan(W, lt, tg); gubukP(W); nk(W, { expr: 'determined', anim: [{ t: 0, a: 'salute' }, { t: sc.wt('hutan'), a: 'lookAround' }, { t: sc.wt('jaga'), a: 'salute' }] });"
   "bd(W, 'h_45', 'PERANG SELESAI: 1945 ✅', -0.2, 0.8, 2.55, pop(sc, lt, 'selesai') * out(sc, lt, 'hutan'), { ...WHT, w: 2.4 }); bd(W, 'h_29', '+29 TAHUN… MASIH JAGA 🫡', -0.2, 0.8, 2.55, pop(sc, lt, 'jaga'), { ...RED, w: 2.5 });"
   "hm(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 8 }, { who: 'nk', size: 'fs', az: A - 4, lead: 0.5 }, sc.wt('hutan'));",
 'morotai': "hutan(W, lt, tg); gubukP(W); nk(W, { expr: 'determined', anim: 'sweep' }, -0.7, 0.4, 0.4);"
   "bd(W, 'm_mr', 'PULAU MOROTAI 📍', 0, 0.6, 2.6, pop(sc, lt, 'Pulau'), { ...NAVY, w: 2.0 }); bd(W, 'm_mu', 'MALUKU UTARA', 0, 0.6, 2.1, pop(sc, lt, 'Maluku'), { ...WHT, w: 1.7 }); bd(W, 'm_74', '1974', 0, 0.6, 3.1, pop(sc, lt, 'empat'), { ...YEL, w: 1.0 });"
   "hm(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 8 }, { who: 'nk', size: 'fs', az: A - 4, lead: 0.5 }, sc.wt('Maluku'));",
 'pilot': "hutan(W, lt, tg); gubukP(W); plane(W, lt, 0, sc.dur || 5, 4.6); nk(W, { expr: lt > sc.wt('gubuk') ? 'shock' : 'determined', anim: [{ t: 0, a: 'dig' }, { t: sc.wt('aneh'), a: 'startle' }] }, -0.6, 0.6, 0.3);"
   "bd(W, 'p_gb', 'GUBUK?! 🛖👀', 0.9, 1.8, 3.1, pop(sc, lt, 'gubuk'), { ...YEL, w: 1.6 });"
   "hd(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 6, el: 16 }, { az: A - 4 });",
 'cari': "hutan(W, lt, tg); gubukP(W); const k = at(sc, lt, 'TNI', 0, 2.0); who(W, 'tni1', LK.TNI, -2.6 + k * 1.4, 0.0, { expr: 'calm', anim: k < 1 ? 'walk' : 'wave' }, 0.9); who(W, 'tni2', LK.TNI, -3.2 + k * 1.4, 0.6, { expr: 'smile', anim: k < 1 ? 'walk' : 'idle' }, 0.9);"
   "nk(W, { expr: lt > sc.wt('Nakamura') ? 'shock' : 'worried', anim: [{ t: 0, a: 'sneak' }, { t: sc.wt('nemuin'), a: 'startle' }] }, 0.7, 0.5, -0.6);"
   "bd(W, 'c_kd', 'KEDUTAAN JEPANG: TOLONG 🙏', 0, 1.2, 2.7, pop(sc, lt, 'Kedutaan') * out(sc, lt, 'Desember'), { ...WHT, w: 2.6, font: 'bold 44px Arial' }); bd(W, 'c_nm', 'TERUO NAKAMURA', 0.7, 0.8, 2.6, pop(sc, lt, 'Teruo'), { ...NAVY, w: 2.1 }); bd(W, 'c_dc', 'DESEMBER 1974', 0.7, 0.8, 3.1, pop(sc, lt, 'Desember'), { ...YEL, w: 1.7 });"
   "hm(W, cam, lt, sc, { who: ['tni1', 'nk'], size: 'fs', az: A + 6 }, { who: ['tni1', 'nk'], size: 'fs', az: A - 2 }, sc.wt('Desember'));",
 'bertahan': "hutan(W, lt, tg); gubukP(W); nk(W, { expr: lt > sc.wt('sendirian') ? 'cry' : 'frown', anim: lt > sc.wt('sendirian') ? 'slump' : 'thinking' }, -0.7, 0.4, 0.2);"
   "bd(W, 'b_th', '1945 → 1974 🗓️', -0.3, 0.8, 2.4, pop(sc, lt, 'Hampir'), { ...WHT, w: 1.9 }); bd(W, 'b_sd', 'SENDIRIAN 🥲', -0.3, 0.8, 2.95, pop(sc, lt, 'sendirian'), { ...NAVY, w: 1.7 });"
   "hm(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 10 }, { who: 'nk', size: 'fs', az: A - 2 }, sc.wt('sendirian'));",
 'twist': "hutan(W, lt, tg); gubukP(W); nk(W, { expr: lt > sc.wt('Amis') ? 'smug' : 'determined', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Taiwan'), a: 'present' }, { t: sc.wt('Amis'), a: 'smug' }] }, 0, 0.3);"
   "bd(W, 't_pt', 'PLOT TWIST 🌀', 0, 0.7, 3.1, pop(sc, lt, 'plot') * out(sc, lt, 'Taiwan'), { ...RED, w: 1.7 }); bd(W, 't_jp', 'JEPANG? ❌', 0, 0.7, 2.5, pop(sc, lt, 'Jepang') * out(sc, lt, 'Taiwan'), { ...WHT, w: 1.5 });"
   "bd(W, 't_tw', 'TAIWAN 🇹🇼', 0, 0.7, 3.1, pop(sc, lt, 'Taiwan'), { ...NAVY, w: 1.5 }); bd(W, 't_am', 'SUKU AMIS', 0, 0.7, 2.5, pop(sc, lt, 'Amis'), { ...YEL, w: 1.5 });"
   "hd(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 6 }, { size: 'fs', az: A - 4 });",
 'pulang': "hutan(W, lt, tg); plane(W, lt, sc.wt('Taiwan') - 1.5, 4, 3.2); nk(W, { expr: lt > sc.wt('denger') ? 'worried' : 'frown', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Taiwan'), a: 'wave' }, { t: sc.wt('nama'), a: 'scratchHead' }] }, -0.3, 0.3, 0.2);"
   "bd(W, 'u_jp', 'KE JEPANG? ❌', 0.2, 0.9, 2.6, pop(sc, lt, 'Jepang') * out(sc, lt, 'Taiwan'), { ...WHT, w: 1.7 }); bd(W, 'u_tw', 'PULANG KE TAIWAN ✈️', 0.2, 0.9, 2.6, pop(sc, lt, 'Taiwan') * out(sc, lt, 'nama'), { ...NAVY, w: 2.1 });"
   "bd(W, 'u_nm', '“LEE KUANG-HUI”?? 🤔', 0.2, 0.9, 2.6, pop(sc, lt, 'nama'), { ...YEL, w: 2.2 });"
   "hm(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 6 }, { who: 'nk', size: 'fs', az: A - 2 }, sc.wt('nama'));",
 'onoda': "hutan(W, lt, tg, true); who(W, 'on', LK.ON, 0, 0.4, { expr: lt > sc.wt('pahlawan') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'salute' }, { t: sc.wt('pahlawan'), a: 'victory' }] }); confetti(W, X, 1.4, Z, sc.wt('disambut') - 0.1, lt, 160);"
   "bd(W, 'o_nm', 'HIROO ONODA · FILIPINA', 0, 0.8, 2.6, pop(sc, lt, 'Hiroo'), { ...NAVY, w: 2.4 }); bd(W, 'o_ph', 'DISAMBUT PAHLAWAN 🎉', 0, 0.8, 3.15, pop(sc, lt, 'pahlawan'), { ...YEL, w: 2.3 });"
   "hm(W, cam, lt, sc, { who: 'on', size: 'fs', az: A + 6 }, { who: 'on', size: 'fs', az: A - 4 }, sc.wt('pulang'));",
 'akhir': "hutan(W, lt, tg); gubukP(W); nk(W, { expr: lt > sc.wt('buat') ? 'cry' : 'determined', anim: [{ t: 0, a: 'salute' }, { t: sc.wt('buat'), a: 'slump' }] }, -0.2, 0.3);"
   "bd(W, 'z_29', 'JAGA ±30 TAHUN 🫡', -0.2, 0.8, 2.55, pop(sc, lt, 'Jaga') * out(sc, lt, 'buat'), { ...WHT, w: 2.0 }); bd(W, 'z_pl', 'NGGAK DIBAWA PULANG 💔', -0.2, 0.8, 2.55, pop(sc, lt, 'pulang'), { ...RED, w: 2.4 });"
   "hm(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 6, lead: 0.5 }, { who: 'nk', size: 'fs', az: A - 4 }, sc.wt('buat'));",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'jaga', type: 'boom', gain: 0.35 }, { scene: 'morotai', word: 'empat', type: 'pop', gain: 0.45 }, { scene: 'pilot', word: 'gubuk', type: 'pop', gain: 0.5 },
    { scene: 'cari', word: 'Nakamura', type: 'chime', gain: 0.45 }, { scene: 'bertahan', word: 'sendirian', type: 'slideDown', gain: 0.4 }, { scene: 'twist', word: 'plot', type: 'scratch', gain: 0.45 },
    { scene: 'twist', word: 'Amis', type: 'pop', gain: 0.45 }, { scene: 'pulang', word: 'denger', type: 'boing', gain: 0.35 }, { scene: 'onoda', word: 'pahlawan', type: 'pops', gain: 0.45 }]"""
MOOD = "{ hook: 'tense', morotai: 'calm', pilot: 'tense', cari: 'tense', bertahan: 'calm', twist: 'tense', pulang: 'calm', onoda: 'light', akhir: 'calm' }"
