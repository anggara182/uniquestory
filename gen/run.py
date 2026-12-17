FACTS = """ * Facts: Run is one of the Banda Islands (Maluku), about 3 km long. In the 17th century nutmeg grew only in Banda and
 * was among the most valuable spices in Europe. The English held Run; the Dutch (VOC) wanted a nutmeg monopoly; the
 * islands were fought over (Anglo-Dutch Wars). Treaty of Breda (1667): each side kept what it held — the Dutch kept Run,
 * the English kept New Amsterdam (Manhattan, renamed New York). Today Run is a small quiet island of nutmeg trees.
 * Sources: Britannica (Treaty of Breda); Giles Milton, "Nathaniel's Nutmeg" (1999); BBC; Kompas."""
OPTS = "{}"
HOOKCARD = {'text': 'PULAU INI DITUKER\nSAMA *APA?*', 'tag': 'KISAH NYATA'}
POST = """{ tags: ['#pulaurun', '#banda', '#manhattan', '#sejarahindonesia'], line: 'Perjanjian Breda 1667: Belanda tetap pegang Pulau Run (pala), Inggris tetap pegang Manhattan. Sekarang Manhattan jadi New York.' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + open('/home/user/uniquestory/gen/v3_helpers.txt').read() + r"""
  const LK = { KAMU: { robe: '#3aa8a0', outfit: 'tee', hair: 'mop', hairColor: '#2a1a14', bottom: '#2a3a5a' },
    VOC: { robe: '#1a1a20', outfit: 'suit', hair: 'side', hairColor: '#c8a87a', bottom: '#e8e0c8', mustache: true }, ING: { robe: '#c8242a', outfit: 'uniform', hair: 'side', hairColor: '#8a5a2a', bottom: '#f2f0e6', beard: true } };
  const X = 1.2, Z = -23, Y = -0.15, A = 8, PT = mkPT(X, Z, A), RY = RYA(A);
  const pantai = (W, lt, tg) => { W.preset('pagi', lt, tg); rame(W, { sun: 4.4 }); W.kite(true); };
  const p0 = (r, d, y = 0) => { const p = PT(r, d); return [p[0], Y + 0.02 + y, p[2]]; };
  const bd = (W, key, text, r, d, y, s, o = {}) => board(W, key, text, p0(r, d, y), s, { ...o, ry: RY });
  const who = (W, id, lk, r, d, o, turn = 0, h = 1.6) => { const p = p0(r, d); W.actor(id, lk, p[0], p[2], o, { h, y: Y + 0.02, dir: FC(A, turn) }); };
  const kota = (W, k) => { for (let i = 0; i < 7; i++) { const x = -9 + i * 3.1, z = -52 - (i % 3) * 4, h = 18 + hsh(i) * 26; W.prop('gd' + i, (L) => gedung(L, 3.2, h, ['#9ab0c8', '#b8c4d0', '#7a90a8'][i % 3]), { pos: [x, -0.4, z], scale: Math.max(0.001, k) }); } };
  const pulau = (W, k = 1) => { for (let i = 0; i < 5; i++) W.prop('ph' + i, (L) => L.P.pohon(0.8, 3 + i, '#3a8a3a'), { pos: [X - 5 + i * 1.3, Y, Z - 9 - (i % 2) * 1.2], scale: k }); };
"""
WORLD = {
 'hook': "pantai(W, lt, tg); kota(W, at(sc, lt, 'Manhattan', 0.2, 0.6)); who(W, 'kamu', LK.KAMU, -0.3, 0, { expr: lt > sc.wt('York') ? 'shock' : 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('Manhattan'), a: 'startle' }, { t: sc.wt('York'), a: 'point' }] }, -0.3);"
   "rig(W, 'pl', (L) => pala(L), p0(0.8, 0.4, 0.9), 1.3, RY); bd(W, 'h_mh', '⇄ MANHATTAN 🏙️', 0.2, 1.8, 3.2, pop(sc, lt, 'Manhattan'), { ...NAVY, w: 2.1 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'pl', size: 'ws', az: A - 4 }, sc.wt('Manhattan'));",
 'kecil': "pantai(W, lt, tg); pulau(W); W.prop('pr', (L) => L.P.perahu(5.2), { pos: [X - 2.5, Y - 0.2, Z - 14], rot: [0, 0.6, 0] }); who(W, 'kamu', LK.KAMU, -0.5, 0, { expr: 'smile', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('Banda'), a: 'point' }, { t: sc.wt('kilometer'), a: 'shrug' }], hold: lt < sc.wt('Banda') ? 'hp' : undefined }, 0.6);"
   "bd(W, 'k_rn', 'PULAU RUN · BANDA', 0.5, 0.8, 2.6, pop(sc, lt, 'Run'), { ...NAVY, w: 2.2 }); bd(W, 'k_3', '±3 KM DOANG 📏', 0.5, 0.8, 2.05, pop(sc, lt, 'kilometer'), { ...YEL, w: 1.8 });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 10 }, { who: 'kamu', size: 'ws', az: A - 2 }, sc.wt('Banda'));",
 'pala': "pantai(W, lt, tg); pulau(W); rig(W, 'pl', (L) => pala(L), p0(0.5, 0.6, 0.2 + Math.sin(tg * 2) * 0.05), 2.6 * pop(sc, lt, 'pala', 0.1, 0.35), RY + tg * 0.3);"
   "who(W, 'kamu', LK.KAMU, -0.9, 0, { expr: lt > sc.wt('pala') ? 'shock' : 'thinking', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('pala'), a: 'hopJoy' }] }, 0.8); W.fx((fx, t, hh) => { if (lt < sc.wt('pala')) return; const c = p0(0.5, 0.6, 1.0); for (let i = 0; i < 50; i++) { const a = hh(i) * 6.28 + t, r = 1.1 + hh(i * 3) * 0.4; fx.put(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 1.3) * 0.6, c[2] + Math.sin(a) * r * 0.4, 0.04, 0.9, '#ffe08a'); } });"
   "bd(W, 'p_rm', 'REMPAH PALING MAHAL 💰', 0.3, 1.2, 2.9, pop(sc, lt, 'mahal'), { ...YEL, w: 2.6 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 6 }, { who: [], prop: 'pl', size: 2.6, az: A - 4 }, sc.wt('pala'));",
 'harga': "pantai(W, lt, tg); const up = at(sc, lt, 'Eropa', 0.1, 1.2); rig(W, 'pl', (L) => pala(L), p0(0.4, 0.6, 0.2 + up * 2.6), 1.6, RY + tg * 0.5); if (up > 0) W.fx((fx, t, hh) => { const c = p0(0.4, 0.6, up * 2.6); for (let i = 0; i < 60; i++) { const q = (t * 2 + hh(i)) % 1; fx.put(c[0] + (hh(i * 3) - 0.5) * 0.3, c[1] - q * 1.2, c[2], 0.1 * (1 - q) + 0.03, 1 - q, q < 0.3 ? '#ffe08a' : '#ff7a2a'); } });"
   "who(W, 'kamu', LK.KAMU, -0.9, 0, { expr: lt > sc.wt('meroket') ? 'shock' : 'smile', anim: [{ t: 0, a: 'count' }, { t: sc.wt('meroket'), a: 'startle' }] }, 0.8);"
   "bd(W, 'g_bd', 'DI BANDA: MURAH 🪙', 0.3, 1.2, 2.5, pop(sc, lt, 'murah') * out(sc, lt, 'Eropa'), { ...WHT, w: 2.2 }); bd(W, 'g_er', 'DI EROPA: MEROKET 🚀', 0.3, 1.2, 2.5, pop(sc, lt, 'Eropa'), { ...RED, w: 2.3 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 6 }, { size: 'ws', az: A - 4 });",
 'rebutan': "pantai(W, lt, tg); rig(W, 'pl', (L) => pala(L), p0(0, 0.3, 0.9 + Math.sin(tg * 6) * 0.05), 1.5, RY); const pr = lt > sc.wt('rebutan');"
   "who(W, 'ing', LK.ING, -0.8, 0.2, { expr: pr ? 'angry' : 'smug', anim: pr ? 'pull' : 'armsCrossed' }, 1.2, 1.62); who(W, 'voc', LK.VOC, 0.8, 0.2, { expr: pr ? 'angry' : 'smug', anim: pr ? 'pull' : 'rubHands' }, -1.2, 1.62);"
   "if (lt > sc.wt('perang') - 0.1) puff(W, X, 0.6, Z - 0.4, sc.wt('perang') - 0.1, lt, '#8a8a8a', 70, 1.4);"
   "bd(W, 'r_ig', 'INGGRIS 🇬🇧', -1.0, 0.6, 2.2, pop(sc, lt, 'Inggris'), { ...RED, w: 1.2 }); bd(W, 'r_bl', 'BELANDA 🇳🇱', 1.0, 0.6, 2.75, pop(sc, lt, 'Belanda'), { ...NAVY, w: 1.3 }); bd(W, 'r_pr', 'PERANG ⚔️', 0, 0.8, 3.3, pop(sc, lt, 'perang'), { ...WHT, w: 1.4 });"
   "hd(W, cam, lt, sc, { who: ['ing', 'voc'], size: 'fs', az: A + 4 }, { az: A - 4 });",
 'breda': "pantai(W, lt, tg); const dl = lt > sc.wt('dapet'); who(W, 'ing', LK.ING, -0.6, 0.2, { expr: 'smile', anim: dl ? 'present' : 'nod' }, 1.2, 1.62); who(W, 'voc', LK.VOC, 0.6, 0.2, { expr: 'smile', anim: dl ? 'thumbsUp' : 'nod' }, -1.2, 1.62);"
   "W.prop('mj', (L) => L.L5.meja(1.2, 0.6), { pos: p0(0, 0.5) }); W.prop('kt', (L) => L.N.kertas('tulis'), { pos: p0(0, 0.5, 0.76), rot: [-Math.PI / 2, 0, 0.2], scale: 0.6 });"
   "bd(W, 'b_br', 'PERJANJIAN BREDA · 1667', 0, 1.0, 3.1, pop(sc, lt, 'Breda'), { ...NAVY, w: 2.8, font: 'bold 50px Georgia, serif' }); bd(W, 'b_bl', 'BELANDA: PULAU RUN 🌴', 0.5, 0.9, 2.55, pop(sc, lt, 'dapet'), { ...WHT, w: 2.3, font: 'bold 46px Arial' }); bd(W, 'b_ig', 'INGGRIS: MANHATTAN 🏙️', -0.5, 0.9, 2.0, pop(sc, lt, 'Manhattan'), { ...WHT, w: 2.4, font: 'bold 46px Arial' });"
   "hm(W, cam, lt, sc, { who: ['ing', 'voc'], size: 'fs', az: A + 6 }, { who: ['ing', 'voc'], size: 'ws', az: A - 4 }, sc.wt('Inggris'));",
 'menang': "pantai(W, lt, tg); who(W, 'voc', LK.VOC, 0, 0.2, { expr: 'laugh', anim: lt > sc.wt('jackpot') ? 'victory' : 'rubHands' }, 0, 1.62); rig(W, 'pl', (L) => pala(L), p0(0.7, 0.3, 1.3), 1.2, RY + tg); confetti(W, X, 1.4, Z, sc.wt('jackpot') - 0.1, lt, 140);"
   "bd(W, 'j_jp', 'JACKPOT 🎰', 0, 0.8, 2.9, pop(sc, lt, 'jackpot'), { ...YEL, w: 1.6 });"
   "hd(W, cam, lt, sc, { who: 'voc', size: 'fs', az: A + 4 }, { size: 'ms' });",
 'sekarang': "pantai(W, lt, tg); const kk = at(sc, lt, 'Manhattan', 0.2, 0.8); kota(W, kk); pulau(W, 1); who(W, 'kamu', LK.KAMU, -0.4, 0, { expr: lt > sc.wt('Run') ? 'frown' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('Run'), a: 'shrug' }] }, 0.3);"
   "bd(W, 's_mh', 'MANHATTAN: 🏙️🏙️🏙️', 0.6, 1.4, 3.0, pop(sc, lt, 'Manhattan') * out(sc, lt, 'Run'), { ...NAVY, w: 2.3 }); bd(W, 's_rn', 'PULAU RUN: 🌳 SEPI', 0.6, 1.4, 3.0, pop(sc, lt, 'Run'), { ...GRN, w: 2.1 });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'ws', az: A + 6 }, { who: 'kamu', size: 'fs', az: A - 4 }, sc.wt('Run'));",
 'akhir': "pantai(W, lt, tg); kota(W, 1); who(W, 'kamu', LK.KAMU, -0.3, 0, { expr: lt > sc.wt('kembalian') ? 'shock' : 'smile', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('inget'), a: 'startle' }, { t: sc.wt('pala'), a: 'facepalm' }], hold: lt < sc.wt('inget') ? 'hp' : undefined }, -0.3);"
   "rig(W, 'pl', (L) => pala(L), p0(0.8, 0.4, 0.9), 1.3, RY + tg * 0.4); bd(W, 'a_nk', 'NEW YORK = KEMBALIAN 🪙', 0.3, 1.0, 2.7, pop(sc, lt, 'kembalian'), { ...YEL, w: 2.6 });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'ws', az: A + 4 }, { who: 'kamu', prop: 'pl', size: 'fs', az: A - 4 }, sc.wt('inget'));",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'Manhattan', type: 'boom', gain: 0.35 }, { scene: 'hook', word: 'York', type: 'pop', gain: 0.5 }, { scene: 'kecil', word: 'kilometer', type: 'boing', gain: 0.4 },
    { scene: 'pala', word: 'pala', type: 'chime', gain: 0.5 }, { scene: 'harga', word: 'meroket', type: 'whoosh', gain: 0.5 }, { scene: 'rebutan', word: 'perang', type: 'boom', gain: 0.45 },
    { scene: 'breda', word: 'Manhattan', type: 'pop', gain: 0.45 }, { scene: 'menang', word: 'jackpot', type: 'chime', gain: 0.55 }, { scene: 'sekarang', word: 'Run', type: 'slideDown', gain: 0.4 }, { scene: 'akhir', word: 'pala', type: 'pop', gain: 0.5 }]"""
MOOD = "{ hook: 'light', kecil: 'calm', pala: 'light', harga: 'light', rebutan: 'tense', breda: 'calm', menang: 'light', sekarang: 'calm', akhir: 'light' }"
