FACTS = """ * Facts: Bananas are rich in potassium; ~0.012% of natural potassium is the radioactive isotope K-40 (half-life 1.25 bn years),
 * which decays continuously. The "banana equivalent dose" (BED) is an informal unit ≈ 0.1 µSv. A dental X-ray ≈ 5 µSv ≈ 50 BED
 * (estimates vary); a long-haul flight gives tens of µSv (hundreds of BED). Brazil nuts are among the most radioactive foods:
 * their roots take up radium from the soil. The human body also contains K-40 (~4,000–5,000 Bq). Potassium is kept in
 * homeostasis: excess is excreted (mostly in urine), so eating bananas does not accumulate dose. Back-of-envelope lethal
 * acute dose ~3.5 Sv ≈ 35 million BED — the "35 juta pisang" is a hitungan, not literally possible.
 * Sources: Health Physics Society; Oak Ridge Associated Universities; US EPA radiation doses; ANSTO."""
OPTS = "{}"
POST = """{ tags: ['#pisang', '#faktaunik', '#sains', '#radiasi', '#fisika'],
      caption: 'Pisang yang kamu makan tadi pagi… RADIOAKTIF. Serius 🍌☢️\\n\\nPisang kaya kalium, dan sebagian kecil kalium itu kalium-40 yang radioaktif. Ilmuwan sampe bikin satuan bercanda: banana equivalent dose. Tapi tenang: kelebihan kalium dibuang badan, dan secara hitungan butuh ~35 juta pisang buat dosis bahaya.\\n\\nKamu hari ini udah makan berapa pisang? 👇\\n\\n#pisang #faktaunik #sains #radiasi #fisika #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#2a8ad8', outfit: 'tee', hair: 'mop', bottom: '#3a3a42' },
    SCI: [{ robe: '#f4f4f0', outfit: 'shirt', hair: 'side', hairColor: '#8a8a8a', glasses: true, bottom: '#2a2a30' }, { robe: '#f4f4f0', outfit: 'shirt', hair: 'bun', hairColor: '#3a2a1a', glasses: true, bottom: '#3a3a44' }],
    WARGA: [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42', stubble: true }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }],
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.0, Z = -3, BX = X + 1.5, BZ = Z - 2.4;
  const kamu = (W, o, x = X, z = Z) => W.actor('kamu', LK.KAMU, x, z, o, { h: 1.5, dir: [0, 1] });
  const pis = (W, key, pos, s, set = null, ry = -0.4) => { const m = W.prop(key, (L) => L.MG.pisangSisir(5, { face: !!set }), { pos, rot: [0, ry, 0], scale: s }); if (set && m.userData.set) m.userData.set(set); return m; };
  const gg = (W, pos, s, k) => { const m = W.prop('geiger', (L) => L.MG.geiger(), { pos, rot: [0, 0.2, 0], scale: s }); if (m.userData.set) m.userData.set({ k }); };
  const rays = (W, x, y, z, k, lt, t0 = 0, col = '#9aff5a') => { if (lt < t0) return; W.fx((fx, t, hh) => { for (let i = 0; i < 70; i++) { const q = (t * 0.8 + hh(i)) % 1, a = hh(i * 3) * 6.283, b = (hh(i * 5) - 0.3) * 1.4; fx.put(x + Math.cos(a) * q * 1.6 * k, y + Math.sin(b) * q * 1.2 * k, z + Math.sin(a) * q * 1.6 * k, 0.05 * k, (1 - q) * 0.9, i % 4 ? col : '#ffffff'); } }); };
  const base = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12); };
"""
WORLD = {
 'hook': "base(W, lt, tg);"
   "kamu(W, { expr: lt > sc.wt('radioaktif') ? 'shock' : 'smile', anim: [{ t: 0, a: 'eat' }, { t: sc.wt('radioaktif'), a: 'recoil' }, { t: sc.wt('prank'), a: 'headShake' }] });"
   "pis(W, 'pG', [BX, 0.02, BZ], pop(sc, lt, 'pisang', 0.1, 0.35) * 6.5, { look: -0.6, brow: lt > sc.wt('radioaktif') ? -0.8 : 0.3, eyes: 0 });"
   "rays(W, BX + 0.3, 1.4, BZ + 0.6, 1.2, lt, sc.wt('radioaktif')); gg(W, [X - 0.8, 1.0, Z + 0.5], 2.2, lt > sc.wt('radioaktif') ? 0.75 + Math.sin(tg * 30) * 0.15 : 0.05);"
   "board(W, 'ra', 'RADIOAKTIF ☢️', [X + 0.5, 3.2, Z - 1.4], pop(sc, lt, 'radioaktif') * out(sc, lt, 'prank'), { ...YEL, w: 1.8 }); board(W, 'bp', 'BUKAN PRANK', [X + 0.5, 3.2, Z - 1.4], pop(sc, lt, 'prank'), { ...RED, w: 1.6 });"
   "const A = { x: X + 0.3, z: Z - 0.4, y: 0, h: 2.0, size: 2.8, az: 6, el: 12, mm: 45 }, B = { x: X + 0.6, z: Z - 0.8, y: 0, h: 3.0, size: 4.4, az: 8, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('radioaktif'), null, 4.6);",
 'panik': "base(W, lt, tg);"
   "kamu(W, { expr: lt > sc.wt('tetangga') ? 'smug' : 'shock', anim: [{ t: 0, a: 'stopHand' }, { t: sc.wt('Taruh'), a: 'nervous' }, { t: sc.wt('tetangga'), a: 'push' }] });"
   "W.actor('tg', LK.WARGA[1], X - 1.6, Z - 1.6, { expr: lt > sc.wt('tetangga') ? 'angry' : 'calm', anim: lt > sc.wt('tetangga') ? 'angryStomp' : 'read' }, { h: 1.58, dir: [0.6, 1] });"
   "pis(W, 'pG', [BX, 0.02, BZ], 6.5, { look: lt > sc.wt('tetangga') ? -1 : 0.4, brow: 0.8, eyes: 0 });"
   "board(W, 'tn', 'TENANG… 🧘', [X, 2.4, Z - 0.6], pop(sc, lt, 'Tenang') * out(sc, lt, 'tetangga'), { ...WHT, w: 1.4 }); board(W, 'jl', 'JANGAN DILEMPAR!', [X, 2.4, Z - 0.6], pop(sc, lt, 'tetangga'), { ...RED, w: 1.8, font: 'bold 50px Arial' });"
   "const A = { x: X - 0.3, z: Z - 0.6, y: 0, h: 2.4, size: 3.6, az: 4, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.3);",
 'kalium': "base(W, lt, tg);"
   "pis(W, 'pG', [BX - 1.1, 0.02, BZ], 6.5, { look: Math.sin(lt * 2) * 0.5, brow: 0.3, eyes: 0 }, 0);"
   "for (let i = 0; i < 2; i++) W.actor('s' + i, LK.SCI[i], X - 1.5 + i * 3.0, Z - 0.6, { expr: lt > sc.wt('empat') ? 'shock' : 'smile', anim: [{ t: 0, a: i ? 'count' : 'explain' }, { t: sc.wt('radioaktif'), a: i ? 'startle' : 'pointUp' }] }, { h: 1.62, dir: [i ? -0.5 : 0.5, 1] });"
   "board(W, 'k', 'KALIUM (K)', [X, 3.4, Z - 1.2], pop(sc, lt, 'kalium', 0.05, 0.25, 0) * out(sc, lt, 'radioaktif'), { ...WHT, w: 1.5 });"
   "board(W, 'k40', 'K-40 ☢️', [X, 3.4, Z - 1.2], pop(sc, lt, 'empat'), { ...YEL, w: 1.3, font: 'bold 70px Arial' });"
   "rays(W, X, 1.6, Z - 1.0, 0.8, lt, sc.wt('empat'));"
   "const A = { x: X, z: Z - 1.0, y: 0, h: 3.0, size: 4.6, az: 2, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.0);",
 'luruh': "base(W, lt, tg);"
   "pis(W, 'pG', [BX - 1.1, 0.02, BZ], 6.5, { look: 0, brow: -0.6, eyes: 0.2 }, 0); rays(W, X, 1.6, Z - 1.0, 1.4, lt, 0);"
   "kamu(W, { expr: lt > sc.wt('kamu') ? 'shock' : 'worried', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('kamu'), a: 'startle' }] }, X + 1.4, Z + 0.4);"
   "board(W, 'td', 'TIAP DETIK ⏱️', [X, 3.4, Z - 1.2], pop(sc, lt, 'detik'), { ...NAVY, w: 1.6 });"
   "const A = { x: X + 0.4, z: Z - 0.6, y: 0, h: 3.0, size: 4.4, az: 6, el: 10, mm: 45 }, B = { x: X + 1.2, z: Z + 0.2, y: 0, h: 2.2, size: 3.0, az: 6, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('kamu'), null, 2.8);",
 'satuan': "base(W, lt, tg); const GD = { x: X, z: Z - 1.2 };"
   "for (let i = 0; i < 2; i++) W.actor('s' + i, LK.SCI[i], X - 0.9 + i * 1.8, Z - 0.4, { expr: lt > sc.wt('bercanda') ? 'laugh' : 'calm', anim: [{ t: 0, a: i ? 'write' : 'thinking' }, { t: sc.wt('bercanda'), a: 'laughBig' }, { t: sc.wt('pisang'), a: i ? 'clap' : 'pointUp' }] }, { h: 1.62, dir: [i ? -0.4 : 0.4, 1] });"
   "pis(W, 'pS', [X, 0.02, GD.z - 0.4], 3.0, { look: 0.3, brow: 0.6, eyes: 0 }, 0);"
   "board(W, 'bed', 'BANANA EQUIVALENT DOSE', [X, 3.0, GD.z], pop(sc, lt, 'banana'), { ...YEL, w: 1.75, font: 'bold 31px Arial' });"
   "board(W, 'sp', '1 SATUAN = 1 🍌', [X, 2.45, GD.z], pop(sc, lt, 'pisang'), { ...WHT, w: 1.7, font: 'bold 50px Arial' });"
   "const A = { x: X, z: Z - 0.6, y: 0, h: 2.6, size: 3.8, az: 2, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.4);",
 'angka': "base(W, lt, tg);"
   "pis(W, 'p1', [X - 0.9, 0.02, Z - 0.6], 2.0, { look: 0.4, brow: 0.3, eyes: 0 }, 0.2);"
   "const n = clamp((lt - sc.wt('Rontgen') + 0.1) / 1.2); for (let i = 0; i < 10; i++) pis(W, 'st' + i, [X + 0.4 + (i % 4) * 0.45, 0.02 + Math.floor(i / 4) * 0.35, Z - 0.9 - (i % 2) * 0.3], i / 10 < n ? 1.0 : 0.001, null, i * 0.7);"
   "W.actor('dk', LK.SCI[1], X + 2.2, Z - 0.1, { expr: 'smug', anim: lt > sc.wt('Rontgen') ? 'present' : 'idle' }, { h: 1.62, dir: [-0.6, 1] });"
   "board(W, 'a1', '1 🍌 ≈ 0,1 µSv', [X - 0.9, 2.3, Z - 0.6], pop(sc, lt, 'sepersepuluh'), { ...WHT, w: 1.6, font: 'bold 50px Arial' });"
   "board(W, 'a2', '🦷 RONTGEN ≈ 50 🍌', [X + 0.9, 2.95, Z - 1.0], pop(sc, lt, 'lima'), { ...YEL, w: 1.9, font: 'bold 48px Arial' });"
   "const A = { x: X, z: Z - 0.7, y: 0, h: 2.6, size: 4.2, az: 2, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.0);",
 'pesawat': "base(W, lt, tg);"
   "kamu(W, { expr: 'shock', anim: [{ t: 0, a: 'armsWave' }, { t: sc.wt('ratusan'), a: 'startle' }] }, X, Z - 0.2);"
   "for (let i = 0; i < 14; i++) pis(W, 'pw' + i, [X - 1.5 + (i % 7) * 0.5, 1.5 + Math.floor(i / 7) * 0.45 + Math.sin(lt * 3 + i) * 0.08, Z - 1.4], lt > sc.wt('ratusan') - 0.3 + i * 0.03 ? 0.9 : 0.001, null, i);"
   "board(W, 'ps', '✈️ TERBANG JAUH', [X - 0.3, 3.1, Z - 1.6], pop(sc, lt, 'Terbang') * out(sc, lt, 'ratusan'), { ...NAVY, w: 1.6, font: 'bold 48px Georgia, serif' }); board(W, 'rt', '= RATUSAN 🍌', [X + 0.2, 3.1, Z - 1.6], pop(sc, lt, 'ratusan'), { ...YEL, w: 1.6 });"
   "const A = { x: X, z: Z - 0.6, y: 0, h: 3.0, size: 4.4, az: 2, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.0);",
 'kacang': "base(W, lt, tg);"
   "W.prop('kbr', (L) => L.GAG.kardus('KACANG BRAZIL', 'ISI: RADIUM'), { pos: [X + 1.0, 0.02, Z - 1.1], rot: [0, -0.3, 0], scale: pop(sc, lt, 'Kacang') * 0.7 });"
   ""
   "kamu(W, { expr: lt > sc.wt('nyala') ? 'shock' : lt > sc.wt('radium') ? 'worried' : 'smile', anim: [{ t: 0, a: 'eat' }, { t: sc.wt('radium'), a: 'recoil' }, { t: sc.wt('nyala'), a: 'facepalm' }] });"
   "pis(W, 'pG', [X - 1.6, 0.02, Z - 1.6], 4.0, { look: 0.8, brow: -0.6, eyes: 0 }, 0.5);"
   "gg(W, [X + 1.0, 1.4, Z - 0.5], 2.0, lt > sc.wt('radium') ? 0.95 + Math.sin(tg * 40) * 0.05 : 0.2); rays(W, X + 0.9, 0.9, Z - 0.6, 1.0, lt, sc.wt('radium'), '#ff9a3a');"
   "board(W, 'kb', 'KACANG BRAZIL 🥜', [X + 0.6, 3.0, Z - 1.3], pop(sc, lt, 'Brazil') * out(sc, lt, 'radium'), { ...WHT, w: 1.8, font: 'bold 50px Arial' });"
   "board(W, 'rd', 'NYEDOT RADIUM 🥤', [X + 0.6, 3.0, Z - 1.3], pop(sc, lt, 'radium'), { ...RED, w: 1.9, font: 'bold 50px Arial' });"
   "board(W, 'jr', 'PISANG: BUKAN JUARA', [X - 1.2, 2.5, Z - 1.4], pop(sc, lt, 'juaranya') * out(sc, lt, 'Kacang'), { ...YEL, w: 1.9, font: 'bold 44px Arial' });"
   "const A = { x: X - 0.2, z: Z - 0.6, y: 0, h: 2.6, size: 4.2, az: 4, el: 10, mm: 45 }, B = { x: X + 0.3, z: Z - 0.2, y: 0, h: 2.2, size: 3.0, az: 6, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Camilan'), null, 2.8);",
 'tamat': "base(W, lt, tg);"
   "kamu(W, { expr: lt > sc.wt('belum') ? 'shock' : 'smug', anim: lt > sc.wt('belum') ? 'startle' : 'armsCrossed', animT0: lt > sc.wt('belum') ? sc.wt('belum') : 0 });"
   "pis(W, 'pG', [BX, 0.02, BZ], 6.5, { look: -0.5, brow: lt > sc.wt('belum') ? 0.9 : -0.8, eyes: 0 });"
   "board(W, 'bh', 'PISANG = BAHAYA', [X - 0.2, 2.5, Z - 0.6], pop(sc, lt, 'bahaya') * out(sc, lt, 'Tamat'), { ...RED, w: 1.7 }); tamat(W, sc, lt, [X, 2.5, Z - 0.4], 0);"
   "const A = { x: X + 0.3, z: Z - 0.6, y: 0, h: 2.6, size: 3.8, az: 4, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.5);",
 'tubuh': "base(W, lt, tg);"
   "W.actor('s0', LK.SCI[0], X - 1.2, Z - 0.3, { expr: 'smug', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('radioaktif'), a: 'point' }] }, { h: 1.62, dir: [0.7, 1] }); gg(W, [X - 0.7, 1.1, Z + 0.1], 1.6, lt > sc.wt('radioaktif') ? 0.7 + Math.sin(tg * 25) * 0.1 : 0.3);"
   "const gr = clamp((lt - sc.wt('raksasa') + 0.1) / 0.5); kamu(W, { expr: lt > sc.wt('raksasa') ? 'dizzy' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('radioaktif'), a: 'facepalm' }, { t: sc.wt('raksasa'), a: 'groove' }] }, X + 0.6, Z);"
   "pis(W, 'pK', [X + 0.6, 0.02, Z - 0.7], gr <= 0 ? 0.001 : ease(gr) * 7.5, { look: 0, brow: 0.8, eyes: 0 }, 0);"
   "board(W, 'pt', 'PLOT TWIST', [X, 3.2, Z - 1.2], pop(sc, lt, 'Plot') * out(sc, lt, 'radioaktif'), { ...NAVY, w: 1.6 }); board(W, 'kr', 'KAMU JUGA ☢️', [X, 3.2, Z - 1.2], pop(sc, lt, 'radioaktif') * out(sc, lt, 'raksasa'), { ...YEL, w: 1.6 }); board(W, 'pr', 'PISANG RAKSASA 🍌', [X, 3.4, Z - 1.4], pop(sc, lt, 'raksasa'), { ...RED, w: 1.9, font: 'bold 50px Arial' });"
   "const A = { x: X, z: Z - 0.4, y: 0, h: 2.6, size: 3.6, az: 4, el: 10, mm: 45 }, B = { x: X + 0.4, z: Z - 0.8, y: 0, h: 3.2, size: 4.8, az: 4, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('raksasa'), null, 4.8);",
 'pipis': "base(W, lt, tg);"
   "kamu(W, { expr: lt > sc.wt('pipis') ? 'laugh' : 'thinking', anim: [{ t: 0, a: 'eat' }, { t: sc.wt('Kelebihan'), a: 'thinking' }, { t: sc.wt('pipis'), a: 'laughBig' }] });"
   "W.prop('kl', (L) => L.MG.kloset(), { pos: [BX, 0.02, BZ + 0.2], rot: [0, -0.3, 0], scale: pop(sc, lt, 'pipis', 0.1, 0.35) * 4.0 });"
   "for (let i = 0; i < 4; i++) { const q = clamp((lt - sc.wt('dibuang') - i * 0.2) / 0.8); W.prop('k' + i, (L) => L.R.papan('K', { w: 0.35, h: 0.35, posts: false, bg: '#9aff5a', fg: '#1a1a20', font: 'bold 120px Arial' }), { pos: [X + 0.3 + ease(q) * (BX - X - 0.3), 1.2 + Math.sin(q * 3.14) * 1.2, Z - ease(q) * 1.4], scale: q > 0 && q < 1 ? 1 : 0.001 }); }"
   "board(W, 'nm', 'NGGAK NUMPUK ✅', [X - 0.6, 2.6, Z - 0.8], pop(sc, lt, 'numpuk') * out(sc, lt, 'pipis'), { ...GRN, w: 1.8, font: 'bold 50px Arial' }); board(W, 'lp', 'LEWAT… 🚽', [X - 0.6, 2.6, Z - 0.8], pop(sc, lt, 'pipis'), { ...YEL, w: 1.4 });"
   "const A = { x: X + 0.5, z: Z - 0.6, y: 0, h: 2.6, size: 4.0, az: 4, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.6);",
 'juta': "base(W, lt, tg);"
   "const n = clamp((lt - sc.wt('tiga') + 0.2) / 2.0); for (let i = 0; i < 30; i++) pis(W, 'pj' + i, [X - 2.0 + (i % 6) * 0.8 + (Math.floor(i / 6) % 2) * 0.35, 0.02 + Math.floor(i / 6) * 0.45, Z - 1.3 - (i % 3) * 0.3], i / 30 < n ? 2.0 : 0.001, null, i * 0.9);"
   "kamu(W, { expr: lt > sc.wt('nyerah') ? 'dizzy' : 'shock', anim: [{ t: 0, a: 'count' }, { t: sc.wt('Sekaligus'), a: 'eat' }, { t: sc.wt('nyerah'), a: 'faint' }], animT0: 0 }, X, Z + 0.4);"
   "board(W, 'jt', '35.000.000 🍌', [X, 3.3, Z - 1.6], pop(sc, lt, 'juta'), { ...RED, w: 1.9 }); board(W, 'sk', 'SEKALIGUS!', [X, 2.75, Z - 1.6], pop(sc, lt, 'Sekaligus') * out(sc, lt, 'nyerah'), { ...YEL, w: 1.5 }); board(W, 'pn', 'PERUT: NYERAH 🏳️', [X, 2.75, Z - 1.6], pop(sc, lt, 'nyerah'), { ...WHT, w: 1.8, font: 'bold 50px Arial' });"
   "const A = { x: X, z: Z - 0.6, y: 0, h: 2.4, size: 3.6, az: 2, el: 10, mm: 45 }, B = { x: X, z: Z - 0.8, y: 0, h: 3.4, size: 5.0, az: 2, el: 12, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Sekaligus'), null, 5.2);",
 'akhir': "base(W, lt, tg);"
   "kamu(W, { expr: lt > sc.wt('juga') ? 'laugh' : 'smile', anim: [{ t: 0, a: 'eat' }, { t: sc.wt('makan', 1), a: 'shrug' }, { t: sc.wt('juga'), a: 'laughBig' }] });"
   "pis(W, 'pG', [BX, 0.02, BZ], 6.5, { look: -0.6, brow: lt > sc.wt('juga') ? 0.9 : 0.2, eyes: 0 }); rays(W, X, 1.2, Z, 0.7, lt, sc.wt('juga'));"
   "gg(W, [X - 0.8, 1.0, Z + 0.5], 2.2, lt > sc.wt('juga') ? 0.85 + Math.sin(tg * 30) * 0.1 : 0.3);"
   "board(W, 'mk', 'MAKAN AJA 🍌', [X + 0.5, 3.2, Z - 1.4], pop(sc, lt, 'makan') * out(sc, lt, 'juga'), { ...GRN, w: 1.6 }); board(W, 'yj', 'YANG MAKAN JUGA ☢️', [X + 0.5, 3.2, Z - 1.4], pop(sc, lt, 'juga'), { ...YEL, w: 2.0, font: 'bold 48px Arial' });"
   "const A = { x: X + 0.6, z: Z - 0.8, y: 0, h: 3.0, size: 4.4, az: 8, el: 10, mm: 45 }, B = { x: X + 0.3, z: Z - 0.4, y: 0, h: 2.0, size: 2.8, az: 6, el: 12, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('juga'), null, 2.6);",
}
SFX = """[{ scene: 'hook', at: 0.2, type: 'pop', gain: 0.35 }, { scene: 'hook', word: 'radioaktif', type: 'chatter', dur: 1.5, gain: 0.45 }, { scene: 'hook', word: 'prank', type: 'scratch', gain: 0.5 },
    { scene: 'panik', word: 'Tenang', type: 'slideDown', gain: 0.4 }, { scene: 'panik', word: 'tetangga', type: 'boing', gain: 0.5 },
    { scene: 'kalium', word: 'kalium', type: 'pop', gain: 0.45 }, { scene: 'kalium', word: 'empat', type: 'chatter', dur: 1.2, gain: 0.45 },
    { scene: 'luruh', at: 0.1, type: 'hum', dur: 2.5, gain: 0.3 }, { scene: 'luruh', word: 'kamu', type: 'bang', gain: 0.45 },
    { scene: 'satuan', word: 'bercanda', type: 'pops', dur: 0.8, gain: 0.4 }, { scene: 'satuan', word: 'pisang', type: 'chime', gain: 0.5 },
    { scene: 'angka', word: 'sepersepuluh', type: 'tick', gain: 0.45 }, { scene: 'angka', word: 'Rontgen', type: 'zip', gain: 0.4 }, { scene: 'angka', word: 'lima', type: 'pops', dur: 1.2, gain: 0.45 },
    { scene: 'pesawat', at: 0.05, type: 'whoosh', gain: 0.45 }, { scene: 'pesawat', word: 'ratusan', type: 'pops', dur: 1.0, gain: 0.45 },
    { scene: 'kacang', word: 'Brazil', type: 'pop', gain: 0.45 }, { scene: 'kacang', word: 'radium', type: 'chatter', dur: 1.5, gain: 0.5 }, { scene: 'kacang', word: 'nyala', type: 'boing', gain: 0.45 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'tubuh', word: 'Plot', type: 'bang', gain: 0.45 }, { scene: 'tubuh', word: 'raksasa', type: 'slideUp', gain: 0.5 },
    { scene: 'pipis', word: 'dibuang', type: 'whoosh', gain: 0.4 }, { scene: 'pipis', word: 'pipis', type: 'pour', gain: 0.55 },
    { scene: 'juta', word: 'juta', type: 'chime', gain: 0.45 }, { scene: 'juta', word: 'nyerah', type: 'powerdown', gain: 0.5 },
    { scene: 'akhir', word: 'juga', type: 'chatter', dur: 1.2, gain: 0.45 }]"""
MOOD = "{ hook: 'tense', panik: 'light', kalium: 'calm', luruh: 'tense', satuan: 'light', angka: 'calm', pesawat: 'light', kacang: 'tense', tamat: 'light', tubuh: 'tense', pipis: 'light', juta: 'light', akhir: 'light' }"
