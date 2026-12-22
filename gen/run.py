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
  const p0 = (r, d, y = 0) => { const p = PT(r, d); return [p[0], Y + 0.02 + y, p[2]]; };
  // Banda beach, dense: nutmeg trees, boats on the sand, two padewakang at anchor, sacks/drums/baskets, a story RAMAI strip
  const pantai = (W, lt, tg) => { W.preset('pagi', lt, tg); W.kite(false); rame(W, { sun: 4.4 });
    W.ramai('run_a', { x0: X - 9, x1: X + 9, z0: Z - 1.5, z1: Z + 2.5, front: '+z', kit: 'pesisir', seed: 11, walk: [Z + 3.2, Z + 4.2] });
    [[-2.4, 2.2, 1], [2.5, 2.8, 2], [-3.8, 0.6, 3], [3.9, 1.0, 4], [0.6, 4.2, 5]].forEach(([r, d, k]) => W.prop('pp' + k, (L) => L.M4.pohonPala(k), { pos: p0(r, d), rot: [0, k, 0], scale: 0.9 }));
    W.prop('pr1', (L) => L.P.perahu(5.2), { pos: p0(3.2, 5.2, -0.05), rot: [0, RY + 1.2, 0] }); W.prop('pr2', (L) => L.P.perahu(4.6, ['#c8323a', '#f2f0e8', '#2f6ab8'], 3), { pos: p0(-3.6, 5.8, -0.05), rot: [0, RY + 1.9, 0] });
    W.prop('kp1', (L) => L.H.padewakang(1), { pos: p0(-6, 16, -0.4), rot: [0, RY + 1.4, 0], scale: 0.8 }); W.prop('kp2', (L) => L.H.padewakang(2), { pos: p0(7, 21, -0.4), rot: [0, RY + 1.8, 0], scale: 0.7 });
    W.prop('ka', (L) => L.Q.karung(5, 3), { pos: p0(-1.9, 1.0), rot: [0, 0.4, 0] }); W.prop('dr', (L) => L.Q.drum(2, 4), { pos: p0(2.3, 1.2), rot: [0, 0.3, 0] });
    for (let i = 0; i < 3; i++) W.prop('kj' + i, (L) => L.R.keranjang(['#b8925a', '#a87a4a', '#c8a26a'][i]), { pos: p0(-1.2 + i * 0.35, 1.4 + (i % 2) * 0.2), rot: [0, i, 0] }); };
  const peti = (W, r = 0.75, d = 0.35) => box3(W, 'pt', p0(r, d), 0.5);
  const box3 = (W, key, p, h) => W.prop(key, (L) => { const m = new L.THREE.Mesh(new L.THREE.BoxGeometry(0.7, h, 0.55), new L.THREE.MeshStandardMaterial({ color: '#8a6a3a', roughness: 0.9 })); m.position.y = h / 2; m.castShadow = m.receiveShadow = true; const g = new L.THREE.Group(); g.add(m); return g; }, { pos: p, rot: [0, RY, 0] });
  const palaH = (W, set = {}, r = 0.75, d = 0.35, y = 0.5, s = 0.85, spin = 0) => rig(W, 'pl', (L) => L.M4.pala(), p0(r, d, y), s, RY + spin, set);
  const bd = (W, key, text, r, d, y, s, o = {}) => board(W, key, text, p0(r, d, y), s, { ...o, ry: RY });
  const who = (W, id, lk, r, d, o, turn = 0, h = 1.6) => { const p = p0(r, d); W.actor(id, lk, p[0], p[2], o, { h, y: Y + 0.02, dir: FC(A, turn) }); };
  const kota = (W, k) => { for (let i = 0; i < 7; i++) { const x = -9 + i * 3.1, z = -58 - (i % 3) * 4, h = 18 + hsh(i) * 26; W.prop('gd' + i, (L) => gedung(L, 3.2, h, ['#9ab0c8', '#b8c4d0', '#7a90a8'][i % 3]), { pos: [x, -0.4, z], scale: Math.max(0.001, k) }); } };
"""
WORLD = {
 'hook': "pantai(W, lt, tg); kota(W, at(sc, lt, 'Manhattan', 0.1, 0.7)); peti(W); palaH(W, { look: -0.6, smile: lt > sc.wt('York') ? 1 : 0.5, brow: lt > sc.wt('Manhattan') ? 0.6 : 0 });"
   "who(W, 'kamu', LK.KAMU, -0.35, 0.1, { expr: lt > sc.wt('York') ? 'shock' : 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('Manhattan'), a: 'startle' }, { t: sc.wt('York'), a: 'point' }] }, 0.3);"
   "bd(W, 'h_ny', 'NEW YORK?! 🗽', 0.2, 0.6, 2.35, pop(sc, lt, 'York'), { ...NAVY, w: 1.7 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 6, el: 10 }, { az: A - 2 });",
 'kecil': "pantai(W, lt, tg); peti(W); palaH(W, { look: -0.5, smile: 0.7 }); who(W, 'kamu', LK.KAMU, -0.35, 0.1, { expr: 'smile', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('Banda'), a: 'point' }, { t: sc.wt('kilometer'), a: 'shrug' }] }, 0.3);"
   "bd(W, 'k_rn', 'PULAU RUN · BANDA', 0.2, 0.6, 2.35, pop(sc, lt, 'Run') * out(sc, lt, 'kilometer'), { ...NAVY, w: 2.1 }); bd(W, 'k_3', 'CUMA ±3 KM 📏', 0.2, 0.6, 2.35, pop(sc, lt, 'kilometer'), { ...YEL, w: 1.7 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 2 }, { who: 'kamu', size: 'ws', az: A - 6, el: 13 }, sc.wt('kilometer'));",
 'pala': "pantai(W, lt, tg); peti(W); const g = at(sc, lt, 'pala', 0, 0.4); palaH(W, { smile: 1, brow: 0.4, up: 0.6 }, 0.75, 0.35, 0.5, 0.85 + g * 0.6, Math.sin(tg * 1.5) * 0.15 * g);"
   "who(W, 'kamu', LK.KAMU, -0.45, 0.1, { expr: lt > sc.wt('pala') ? 'shock' : 'worried', anim: [{ t: 0, a: 'scratchHead' }, { t: sc.wt('pala'), a: 'startle' }, { t: sc.wt('mahal'), a: 'point' }] }, 0.4);"
   "W.fx((fx, t, hh) => { if (lt < sc.wt('pala')) return; const c = p0(0.75, 0.35, 1.0 + g * 0.3); for (let i = 0; i < 40; i++) { const a = hh(i) * 6.28 + t * 1.2, r = 0.9 + hh(i * 3) * 0.3; fx.put(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 1.3) * 0.5, c[2] + Math.sin(a) * r * 0.3, 0.035, 0.9, '#ffe08a'); } });"
   "bd(W, 'p_rm', 'REMPAH PALING MAHAL 💰', 0.2, 0.6, 2.45, pop(sc, lt, 'mahal'), { ...YEL, w: 2.5 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 6 }, { az: A - 2 });",
 'harga': "pantai(W, lt, tg); peti(W); const up = at(sc, lt, 'Eropa', 0.1, 1.0); palaH(W, { smile: 1, look: 0.4, up: 1 }, 0.75, 0.35, 0.5 + up * 0.9, 0.85, tg * 0.4 * up);"
   "if (up > 0) W.fx((fx, t, hh) => { const c = p0(0.75, 0.35, 0.5 + up * 0.9); for (let i = 0; i < 50; i++) { const q = (t * 2 + hh(i)) % 1; fx.put(c[0] + (hh(i * 3) - 0.5) * 0.3, c[1] - q * 0.9, c[2], 0.08 * (1 - q) + 0.03, 1 - q, q < 0.3 ? '#ffe08a' : '#ff7a2a'); } });"
   "who(W, 'kamu', LK.KAMU, -0.45, 0.1, { expr: lt > sc.wt('meroket') ? 'shock' : 'smile', anim: [{ t: 0, a: 'count' }, { t: sc.wt('meroket'), a: 'startle' }] }, 0.4);"
   "bd(W, 'g_bd', 'DI BANDA: MURAH 🪙', 0.2, 0.6, 2.45, pop(sc, lt, 'murah') * out(sc, lt, 'Eropa'), { ...WHT, w: 2.1 }); bd(W, 'g_er', 'DI EROPA: MEROKET 🚀', 0.2, 0.6, 2.45, pop(sc, lt, 'Eropa'), { ...RED, w: 2.2 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 6 }, { az: A - 2, lift: 0.2 });",
 'rebutan': "pantai(W, lt, tg); const pr = lt > sc.wt('rebutan'); const sx = pr ? Math.sin(tg * 9) * 0.12 : 0; palaH(W, { brow: pr ? -0.6 : 0, smile: pr ? -0.8 : 0.4, look: sx * 4 }, sx, 0.4, 0.72, 0.7);"
   "who(W, 'ing', LK.ING, -0.95, 0.3, { expr: pr ? 'angry' : 'smug', anim: pr ? 'pull' : 'armsCrossed' }, 1.2, 1.62); who(W, 'voc', LK.VOC, 0.95, 0.3, { expr: pr ? 'angry' : 'smug', anim: pr ? 'pull' : 'rubHands' }, -1.2, 1.62);"
   "if (lt > sc.wt('perang') - 0.1) puff(W, p0(0, 1.2)[0], 0.4, p0(0, 1.2)[2], sc.wt('perang') - 0.1, lt, '#8a8a8a', 60, 1.2);"
   "bd(W, 'r_ig', 'INGGRIS 🇬🇧', -0.8, 0.5, 2.05, pop(sc, lt, 'Inggris'), { ...RED, w: 1.2 }); bd(W, 'r_bl', 'BELANDA 🇳🇱', 0.8, 0.5, 2.05, pop(sc, lt, 'Belanda'), { ...NAVY, w: 1.25 }); bd(W, 'r_pr', 'PERANG ⚔️', 0, 0.6, 2.6, pop(sc, lt, 'perang'), { ...WHT, w: 1.3 });"
   "hd(W, cam, lt, sc, { who: ['ing', 'voc'], prop: 'pl', size: 'fs', az: A + 4 }, { az: A - 2 });",
 'breda': "pantai(W, lt, tg); const dl = lt > sc.wt('dapet'); who(W, 'ing', LK.ING, -0.65, 0.35, { expr: 'smile', anim: dl ? 'present' : 'nod' }, 1.2, 1.62); who(W, 'voc', LK.VOC, 0.65, 0.35, { expr: 'smile', anim: dl ? 'thumbsUp' : 'nod' }, -1.2, 1.62);"
   "W.prop('mj', (L) => L.L5.meja(1.2, 0.6), { pos: p0(0, 0.55), rot: [0, RY, 0] }); W.prop('kt', (L) => L.N.kertas('tulis'), { pos: p0(0, 0.55, 0.76), rot: [-Math.PI / 2, 0, 0.2], scale: 0.6 });"
   "bd(W, 'b_br', 'PERJANJIAN BREDA · 1667', 0, 0.7, 3.1, pop(sc, lt, 'Breda'), { ...NAVY, w: 2.7, font: 'bold 50px Georgia, serif' });"
   "bd(W, 'b_bl', 'BELANDA → PULAU RUN 🌴', 0, 0.7, 2.25, pop(sc, lt, 'dapet') * out(sc, lt, 'Manhattan'), { ...WHT, w: 2.4, font: 'bold 46px Arial' }); bd(W, 'b_ig', 'INGGRIS → MANHATTAN 🏙️', 0, 0.7, 2.25, pop(sc, lt, 'Manhattan'), { ...YEL, w: 2.5, font: 'bold 46px Arial' });"
   "hd(W, cam, lt, sc, { who: ['ing', 'voc'], size: 'fs', az: A + 5 }, { az: A - 3 });",
 'menang': "pantai(W, lt, tg); who(W, 'voc', LK.VOC, -0.3, 0.3, { expr: 'laugh', anim: lt > sc.wt('jackpot') ? 'victory' : 'rubHands' }, 0.3, 1.62); peti(W, 0.5, 0.3); palaH(W, { smile: 1, up: 0.8, brow: 0.5 }, 0.5, 0.3, 0.5); confetti(W, X, 1.4, Z, sc.wt('jackpot') - 0.1, lt, 140);"
   "bd(W, 'j_jp', 'JACKPOT 🎰', 0.1, 0.6, 2.4, pop(sc, lt, 'jackpot'), { ...YEL, w: 1.5 });"
   "hd(W, cam, lt, sc, { who: 'voc', prop: 'pl', size: 'fs', az: A + 4 }, { az: A - 2 });",
 'sekarang': "pantai(W, lt, tg); const kk = at(sc, lt, 'Manhattan', 0.2, 0.8); kota(W, kk); peti(W); const sad = lt > sc.wt('Run'); palaH(W, { smile: sad ? -1 : 0.3, brow: sad ? -0.7 : 0, eyes: sad ? 0.4 : 0, look: -0.5 });"
   "who(W, 'kamu', LK.KAMU, -0.35, 0.1, { expr: sad ? 'frown' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('Run'), a: 'shrug' }] }, 0.3);"
   "bd(W, 's_mh', 'MANHATTAN: 🏙️🏙️🏙️', 0.2, 0.6, 2.4, pop(sc, lt, 'Manhattan') * out(sc, lt, 'Run'), { ...NAVY, w: 2.2 }); bd(W, 's_rn', 'PULAU RUN: SEPI 🌳', 0.2, 0.6, 2.4, pop(sc, lt, 'Run'), { ...GRN, w: 2.0 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'ws', az: A + 4, el: 14 }, { who: 'kamu', prop: 'pl', size: 'fs', az: A - 2 }, sc.wt('Run'));",
 'akhir': "pantai(W, lt, tg); kota(W, 1); peti(W); palaH(W, { smile: 1, look: -0.7, brow: 0.6 }); who(W, 'kamu', LK.KAMU, -0.35, 0.1, { expr: lt > sc.wt('kembalian') ? 'shock' : 'smile', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('inget'), a: 'startle' }, { t: sc.wt('pala'), a: 'facepalm' }], hold: lt < sc.wt('inget') ? 'hp' : undefined }, 0.3);"
   "bd(W, 'a_nk', 'NEW YORK = KEMBALIAN 🪙', 0.2, 0.6, 2.4, pop(sc, lt, 'kembalian'), { ...YEL, w: 2.5 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 4 }, { az: A - 3 });",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'Manhattan', type: 'boom', gain: 0.35 }, { scene: 'hook', word: 'York', type: 'pop', gain: 0.5 }, { scene: 'kecil', word: 'kilometer', type: 'boing', gain: 0.4 },
    { scene: 'pala', word: 'pala', type: 'chime', gain: 0.5 }, { scene: 'harga', word: 'meroket', type: 'whoosh', gain: 0.5 }, { scene: 'rebutan', word: 'perang', type: 'boom', gain: 0.45 },
    { scene: 'breda', word: 'Manhattan', type: 'pop', gain: 0.45 }, { scene: 'menang', word: 'jackpot', type: 'chime', gain: 0.55 }, { scene: 'sekarang', word: 'Run', type: 'slideDown', gain: 0.4 }, { scene: 'akhir', word: 'pala', type: 'pop', gain: 0.5 }]"""
MOOD = "{ hook: 'light', kecil: 'calm', pala: 'light', harga: 'light', rebutan: 'tense', breda: 'calm', menang: 'light', sekarang: 'calm', akhir: 'light' }"
