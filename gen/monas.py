FACTS = """ * Facts: Monumen Nasional, Jakarta: 132 m tall; built 1961–1975. The flame ("Lidah Api Kemerdekaan") on top is bronze,
 * ~14.5 t, ~14 m tall (77 parts), gold-plated. The original gold layer was ~35 kg; it was widely reported that 28 kg
 * of it was donated by Acehnese businessman Teuku Markam (reported, not officially documented). In 1995 (50th
 * anniversary of independence, "Indonesia Emas") the gold was re-plated and increased to ~50 kg. The observation
 * deck (pelataran puncak) is at 115 m. Inside the monument, the Ruang Kemerdekaan holds more gold items (gilded
 * "Gerbang Kemerdekaan" doors, the gold map of the archipelago). Price check: gold ~Rp 2+ juta/gram in late 2026,
 * so 28 kg ≈ puluhan miliar rupiah.
 * Sources: Kemendikbud / UPK Monas; Kompas; Detik; Tempo (Teuku Markam)."""
OPTS = "{}"
POST = """{ tags: ['#monas', '#jakarta', '#faktaunik', '#sejarahindonesia', '#emas'],
      caption: 'Di atas macetnya Jakarta ada ±50 kg EMAS… dan nggak ada yang nyolong 🔥🪙\\n\\nLidah api Monas: perunggu 14,5 ton, tinggi 14 m, dilapis emas. Kabarnya 28 kg emasnya disumbang pengusaha Aceh, Teuku Markam. Tahun 1995 lapisan emasnya ditambah jadi sekitar 50 kg.\\n\\nKalau kamu dikasih 1 kg emas Monas, buat apa? 👇\\n\\n#monas #jakarta #faktaunik #sejarahindonesia #emas #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#e8a03a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' },
    MK: { robe: '#1a1a20', outfit: 'suit', hat: 'peci', bottom: '#1a1a20', mustache: true, mustacheColor: '#1a1418', tie: true },
    POL: { robe: '#6a5232', outfit: 'uniform', hat: 'guard', bottom: '#4a3a24' },
    TUK: [{ robe: '#3a5a8a', outfit: 'shirt', hat: 'worker', bottom: '#2a2a30' }, { robe: '#c86a2a', outfit: 'tee', hat: 'worker', bottom: '#2a2a30' }],
    WARGA: [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42' }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#2fa86a', outfit: 'tee', hair: 'mop', bottom: '#2f2f38' }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }],
  };
  const MZ = 300, FZ = 60, FX = 3.2;
  const city = (W, lt, tg) => { W.era('now'); W.clearEast(); W.preset('jalan', lt, tg); rame(W, { sun: 4.4 }); const m = W.prop('monas', (L) => L.MG.monas(), { pos: [0, 0, MZ] }); if (m.userData.set) m.userData.set({ glow: 0.9 }); W.prop('flame', (L) => L.MG.monas(), { pos: [FX, -400, FZ], scale: 0.001 }); };
  // the gold flame "landed" on the east lane: the whole monument sunk 117 m so only the flame sticks out of the road
  const api = (W, lt, tg, glow = 0.35) => { W.era('now'); W.clearEast(); W.preset('jalan', lt, tg); rame(W, { sun: 4.4 }); W.prop('monas', (L) => L.MG.monas(), { pos: [0, -400, MZ], scale: 0.001 }); const f = W.prop('flame', (L) => L.MG.monas(), { pos: [FX, -116.9, FZ], scale: 1 }); if (f.userData.set) f.userData.set({ glow }); W.focus(FX + 2, FZ - 4, 16); };
  const gold = (W, key, n, pos, s, ry = 0) => W.prop(key, (L) => L.MG.emas(n), { pos, rot: [0, ry, 0], scale: s });
  const kamu = (W, x, z, o, dir = [0, 1]) => W.actor('kamu', LK.KAMU, x, z, o, { h: 1.5, dir });
"""
WORLD = {
 'hook': "city(W, lt, tg); const X = 5.0, Z = 30;"
   "kamu(W, X, Z, { expr: lt > sc.wt('nyolong') ? 'shock' : lt > sc.wt('kilo') ? 'shock' : 'sleepy', anim: [{ t: 0, a: 'tapFoot' }, { t: sc.wt('kilo'), a: 'startle' }, { t: sc.wt('satpam'), a: 'lookAround' }, { t: sc.wt('nyolong'), a: 'pointUp' }], sweat: 0.6 }, [0, -1]);"
   "board(W, 'kg', '50 KG EMAS 🪙', [0, 104, MZ - 8], pop(sc, lt, 'kilo') * 12, { ...YEL, w: 1.7, ry: Math.PI });"
   "board(W, 'sp', 'SATPAM: 0', [X, 2.6, Z + 1.4], pop(sc, lt, 'satpam'), { ...RED, w: 1.4, ry: Math.PI });"
   "W.focus(X, Z + 4, 16); const A = { x: 0, z: MZ, y: 98, h: 32, size: 42, az: 168, el: 4, mm: 50 }, B = { x: X, z: Z + 0.4, y: 0, h: 2.2, size: 3.2, az: 186, el: 6, mm: 40 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('satpam'), null, 3.6);",
 'tugu': "city(W, lt, tg); const X = 5.0, Z = 30;"
   "kamu(W, X, Z, { expr: 'smile', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('foto'), a: 'wave' }, { t: sc.wt('pucuknya'), a: 'thinking' }] }, [0.1, -1]);"
   "board(W, 'tg', 'MONAS · 132 M', [X, 2.8, Z + 1.4], pop(sc, lt, 'Monas') * out(sc, lt, 'Kamu'), { ...NAVY, w: 1.8, ry: Math.PI });"
   "board(W, 'pc', 'PUCUKNYA? 👆', [X, 2.8, Z + 1.4], pop(sc, lt, 'pucuknya'), { ...YEL, w: 1.6, ry: Math.PI });"
   "W.focus(X, Z + 4, 16); const A = { x: X, z: Z, y: 0, h: 2.0, size: 3.0, az: 184, el: 7, mm: 40 }, B = { x: 0, z: MZ, y: 96, h: 36, size: 46, az: 180, el: 2, mm: 50 };"
   "W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('pucuknya') - 0.8, ...A, size: 2.8 }), W.shot({ t: sc.wt('pucuknya') + 0.8, ...A, size: 4.2, lift: 0.6 }), W.shot({ t: sc.dur, ...A, size: 4.4, lift: 0.6 })], lt);",
 'api': "api(W, lt, tg, 0.3); const X = FX, Z = FZ - 4.8;"
   "kamu(W, X, Z, { expr: 'shock', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('perunggu'), a: 'point' }, { t: sc.wt('ton'), a: 'recoil' }] }, [0, -1]);"
   "for (let i = 0; i < 3; i++) W.actor('w' + i, LK.WARGA[i], X + [-1.3, 1.2, -0.6][i], Z + [0.5, 0.7, 1.3][i], { expr: 'shock', anim: ['phone', 'pointUp', 'startle'][i] }, { h: 1.6, dir: [0, -1] });"
   "board(W, 'lb', 'LIDAH API', [X, 2.6, Z + 0.4], pop(sc, lt, 'lidah') * out(sc, lt, 'perunggu'), { ...RED, w: 1.5, ry: Math.PI });"
   "board(W, 'pr', 'PERUNGGU', [X, 2.6, Z + 0.4], pop(sc, lt, 'perunggu') * out(sc, lt, 'ton'), { ...WHT, w: 1.5, ry: Math.PI });"
   "board(W, 'tn', '14,5 TON', [X, 2.6, Z + 0.4], pop(sc, lt, 'ton') * out(sc, lt, 'meter'), { ...YEL, w: 1.4, ry: Math.PI }); board(W, 'mt', 'TINGGI 14 M', [X, 2.6, Z + 0.4], pop(sc, lt, 'meter'), { ...NAVY, w: 1.6, ry: Math.PI });"
   "const A = { x: X, z: Z, y: 0, h: 2.2, size: 3.6, az: 178, el: 8, mm: 40 }, B = { x: FX + 1.0, z: FZ - 1.0, y: 0, h: 15, size: 16, az: 178, el: 6, mm: 35 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('ton'), null, 17);",
 'emas': "api(W, lt, tg, 0.3 + clamp((lt - sc.wt('dilapis') + 0.1) / 0.6) * 1.0); const X = FX, Z = FZ - 4.8;"
   "kamu(W, X, Z, { expr: lt > sc.wt('drama') ? 'smug' : 'shock', anim: lt > sc.wt('drama') ? 'rubHands' : 'startle', animT0: 0 }, [0, -1]);"
   "confetti(W, FX, 8, FZ, sc.wt('dilapis'), lt, 160);"
   "board(W, 'dr', 'DRAMA 🍿', [X, 2.6, Z + 0.4], pop(sc, lt, 'drama'), { ...RED, w: 1.3, ry: Math.PI });"
   "const A = { x: FX + 1.0, z: FZ - 1.0, y: 0, h: 15, size: 16, az: 178, el: 6, mm: 35 }, B = { x: X, z: Z, y: 0, h: 2.2, size: 3.4, az: 178, el: 8, mm: 40 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('drama'), null, 3.4);",
 'markam': "api(W, lt, tg, 1.0); const X = FX, Z = FZ - 4.8;"
   "W.actor('mk', LK.MK, X, Z, { expr: 'proud', anim: [{ t: 0, a: 'strut' }, { t: sc.wt('Teuku'), a: 'present' }, { t: sc.wt('Aceh'), a: 'bow' }] }, { h: 1.7, dir: [0, -1] });"
   "gold(W, 'gp', 12, [X - 1.2, 0.02, Z + 0.4], pop(sc, lt, 'dua') * 1.5, 0.3);"
   "board(W, 'kg28', '28 KG (KABARNYA)', [X, 2.6, Z + 0.3], pop(sc, lt, 'dua') * out(sc, lt, 'Teuku'), { ...YEL, w: 1.9, ry: Math.PI, font: 'bold 48px Arial' });"
   "board(W, 'nm', 'TEUKU MARKAM', [X, 2.6, Z + 0.3], pop(sc, lt, 'Teuku') * out(sc, lt, 'Aceh'), { ...NAVY, w: 1.8, ry: Math.PI }); board(W, 'ac', 'PENGUSAHA ACEH', [X, 2.6, Z + 0.3], pop(sc, lt, 'Aceh'), { ...GRN, w: 1.9, ry: Math.PI, font: 'bold 50px Arial' });"
   "W.focus(X, Z, 14); const A = { x: X, z: Z, y: 0, h: 2.2, size: 3.4, az: 178, el: 9, mm: 45 }; hold(W, cam, lt, sc, A, 3.0);",
 'bayang': "api(W, lt, tg, 1.0); const X = FX, Z = FZ - 4.8;"
   "kamu(W, X, Z, { expr: lt > sc.wt('Disumbang') ? 'cry' : 'shock', anim: [{ t: 0, a: 'count' }, { t: sc.wt('Harganya'), a: 'recoil' }, { t: sc.wt('Disumbang'), a: 'slump' }] }, [0, -1]);"
   "gold(W, 'gp', 12, [X - 1.2, 0.02, Z + 0.4], 1.5, 0.3);"
   "W.prop('dompet', (L) => L.R.papan('👛 Rp 23.500', { w: 1.2, h: 0.4, posts: false, bg: '#3a2a22', fg: '#f2e2b0', font: 'bold 54px Arial' }), { pos: [X + 0.7, 1.4, Z + 0.3], rot: [0, Math.PI * 0.85, 0], scale: pop(sc, lt, 'Disumbang') });"
   "board(W, 'mr', 'PULUHAN MILIAR 💸', [X, 2.7, Z + 0.3], pop(sc, lt, 'miliar') * out(sc, lt, 'pucuk'), { ...RED, w: 2.0, ry: Math.PI, font: 'bold 50px Arial' });"
   "board(W, 'pt', 'BUAT PUCUK TUGU', [X, 2.7, Z + 0.3], pop(sc, lt, 'pucuk'), { ...YEL, w: 1.9, ry: Math.PI, font: 'bold 50px Arial' });"
   "const A = { x: X, z: Z, y: 0, h: 2.2, size: 3.2, az: 178, el: 9, mm: 45 }; hold(W, cam, lt, sc, A, 2.8);",
 'tamat': "api(W, lt, tg, 1.3); const X = FX, Z = FZ - 4.8;"
   "kamu(W, X, Z, { expr: lt > sc.wt('belum') ? 'shock' : 'laugh', anim: lt > sc.wt('belum') ? 'startle' : 'cheer', animT0: lt > sc.wt('belum') ? sc.wt('belum') : 0 }, [0, -1]);"
   "for (let i = 0; i < 3; i++) W.actor('w' + i, LK.WARGA[i + 1], X + [-1.3, 1.2, -0.6][i], Z + [0.5, 0.7, 1.3][i], { expr: lt > sc.wt('belum') ? 'shock' : 'laugh', anim: lt > sc.wt('belum') ? 'startle' : 'clap' }, { h: 1.6, dir: [0, -1] });"
   "confetti(W, FX, 6, FZ, 0.2, lt, 160); tamat(W, sc, lt, [X, 2.5, Z + 0.6], Math.PI);"
   "const A = { x: X, z: Z + 0.3, y: 0, h: 2.4, size: 4.4, az: 178, el: 9, mm: 40 }; hold(W, cam, lt, sc, A, 4.0);",
 'tambah': "api(W, lt, tg, 1.0 + clamp((lt - sc.wt('ditambahin')) / 0.8) * 0.8); const X = FX, Z = FZ - 4.8;"
   "for (let i = 0; i < 2; i++) W.actor('tk' + i, LK.TUK[i], X + 1.2 + i * 0.7, Z + 0.8 + i * 0.6, { expr: 'determined', anim: lt > sc.wt('ditambahin') ? 'hammer' : 'push' }, { h: 1.66, dir: [0, -1] });"
   "const n = lt > sc.wt('ditambahin') ? 18 : 12; gold(W, 'gp' + n, n, [X - 1.2, 0.02, Z + 0.4], 1.5, 0.3);"
   "board(W, 'y95', '1995 · INDONESIA EMAS', [X, 2.7, Z + 0.3], pop(sc, lt, 'Sembilan') * out(sc, lt, 'ditambahin'), { ...NAVY, w: 2.1, ry: Math.PI, font: 'bold 44px Georgia, serif' });"
   "board(W, 'kg50', '≈ 50 KG', [X, 2.7, Z + 0.3], pop(sc, lt, 'ditambahin'), { ...YEL, w: 1.3, ry: Math.PI });"
   "W.focus(X, Z, 14); const A = { x: X + 0.4, z: Z + 0.3, y: 0, h: 2.4, size: 3.8, az: 178, el: 9, mm: 45 }, B = { x: FX + 1.0, z: FZ - 1.0, y: 0, h: 15, size: 16, az: 178, el: 6, mm: 35 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('ditambahin'), null, 17);",
 'nyolong': "city(W, lt, tg);"
   "board(W, 'pl', 'PELATARAN: 115 M', [0, 106, MZ - 8], pop(sc, lt, 'Pelataran') * out(sc, lt, 'atasnya') * 10, { ...NAVY, w: 2.0, ry: Math.PI, font: 'bold 50px Georgia, serif' });"
   "board(W, 'at', 'EMASNYA DI ATAS LAGI 👆', [0, 106, MZ - 8], pop(sc, lt, 'atasnya') * 10, { ...YEL, w: 2.1, ry: Math.PI, font: 'bold 42px Arial' });"
   "const A = { x: 0, z: MZ, y: 96, h: 36, size: 50, az: 168, el: 4, mm: 50 }; W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.dur, ...A, size: 42 })], lt);",
 'rencana': "city(W, lt, tg); const X = 5.0, Z = 30;"
   "kamu(W, X, Z, { expr: lt > sc.wt('polisi') ? 'nervous' : 'determined', anim: [{ t: 0, a: 'count' }, { t: sc.wt('nyali'), a: 'proud' }, { t: sc.wt('polisi'), a: 'nervous' }], hold: lt < sc.wt('polisi') ? 'ember' : undefined, sweat: lt > sc.wt('polisi') ? 1 : 0 }, [0.1, -1]);"
   "const pc = clamp((lt - sc.wt('polisi') + 0.6) / 0.6); W.actor('pol', LK.POL, X + 1.0, Z + 1.2 + (1 - ease(pc)) * 2.5, { expr: 'frown', walk: pc > 0 && pc < 1, anim: pc >= 1 ? 'armsCrossed' : undefined }, { h: 1.74, dir: [-0.5, -1] });"
   "board(W, 'tl', 'TALI ✓  NYALI ✓', [X, 2.8, Z + 1.4], pop(sc, lt, 'tali') * out(sc, lt, 'polisi'), { ...GRN, w: 1.9, ry: Math.PI, font: 'bold 50px Arial' });"
   "board(W, 'al', 'ALASAN: ❌', [X, 2.8, Z + 1.4], pop(sc, lt, 'polisi'), { ...RED, w: 1.5, ry: Math.PI });"
   "W.focus(X, Z, 14); const A = { x: X + 0.4, z: Z + 0.5, y: 0, h: 2.2, size: 3.6, az: 182, el: 8, mm: 45 }; hold(W, cam, lt, sc, A, 3.0);",
 'lagi': "W.era('1950'); W.light({ sun: 1.6, sunCol: '#ffb070', hemi: 1.05 }); W.grade({ sat: 1.15, warm: 0.2, vig: 0.46, grain: 0.03, lift: 0.03 }); const RM = { x: 0, z: 370 }; W.focus(RM.x, RM.z, 8);"
   "const rg = W.prop('ruang', (L) => L.N.ruang(), { pos: [RM.x, 0, RM.z] }); for (const c of rg.children) if (c.position.z > 3.3 && c.position.y > 1) c.visible = false;"
   "gold(W, 'g1', 18, [RM.x - 0.6, 0.8, RM.z - 0.6], 2.0, 0.2); gold(W, 'g2', 9, [RM.x + 0.7, 0.8, RM.z - 0.5], 1.8, -0.4);"
   "W.fx((fx, t, hh) => { for (let i = 0; i < 50; i++) { const q = (t * 0.5 + hh(i)) % 1; fx.put(RM.x + (hh(i * 3) - 0.5) * 2.4, 0.9 + q * 0.8, RM.z - 0.6 + (hh(i * 7) - 0.5) * 1.0, 0.05, Math.sin(q * 3.14) * 0.9, '#ffe08a'); } });"
   "kamu(W, RM.x + 0.2, RM.z + 0.7, { expr: lt > sc.wt('emas') ? 'shock' : 'smile', anim: lt > sc.wt('emas') ? 'startle' : 'lookAround', animT0: lt > sc.wt('emas') ? sc.wt('emas') : 0 }, [0, 1]);"
   "board(W, 'rk', 'RUANG KEMERDEKAAN', [RM.x, 2.7, RM.z + 0.2], pop(sc, lt, 'ruang'), { ...NAVY, w: 1.9, font: 'bold 36px Georgia, serif' });"
   "board(W, 'el', 'EMAS LAGI 🪙', [RM.x, 2.2, RM.z + 0.2], pop(sc, lt, 'emas'), { ...YEL, w: 1.6 });"
   "const A = { x: RM.x, z: RM.z + 0.3, y: 0, h: 2.4, size: 3.0, az: 0, el: 12, mm: 45 }; hold(W, cam, lt, sc, A, 2.6);",
 'akhir': "city(W, lt, tg); const m = W.prop('monas', (L) => L.MG.monas(), { pos: [0, 0, MZ] }); if (m.userData.set) m.userData.set({ glow: 1.2 }); const X = 5.0, Z = 30;"
   "kamu(W, X, Z, { expr: lt > sc.wt('dongak') ? (lt > sc.wt('ngeliatin') ? 'laugh' : 'shock') : 'frown', anim: [{ t: 0, a: 'tapFoot' }, { t: sc.wt('dompet'), a: 'shrug' }, { t: sc.wt('dongak'), a: 'pointUp' }, { t: sc.wt('ngeliatin'), a: 'wave' }] }, [0, -1]);"
   "board(W, 'dp', 'DOMPET: TIPIS', [X, 2.6, Z + 1.4], pop(sc, lt, 'dompet') * out(sc, lt, 'dongak'), { ...WHT, w: 1.7, ry: Math.PI });"
   "board(W, 'dg', 'DONGAK ☝️', [X, 2.6, Z + 1.4], pop(sc, lt, 'dongak'), { ...YEL, w: 1.4, ry: Math.PI });"
   "W.focus(X, Z + 4, 16); const A = { x: X, z: Z + 0.4, y: 0, h: 2.2, size: 3.2, az: 186, el: 6, mm: 40 }, B = { x: 0, z: MZ, y: 100, h: 30, size: 40, az: 168, el: 4, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('dongak') + 0.4, null, 36);",
}
SFX = """[{ scene: 'hook', at: 0, type: 'swell', dur: 1.5, gain: 0.3 }, { scene: 'hook', word: 'kilo', type: 'chime', gain: 0.5 }, { scene: 'hook', word: 'satpam', type: 'boing', gain: 0.45 }, { scene: 'hook', word: 'nyolong', type: 'scratch', gain: 0.5 },
    { scene: 'tugu', word: 'Monas', type: 'whoosh', gain: 0.4 }, { scene: 'tugu', word: 'foto', type: 'pop', gain: 0.5 }, { scene: 'tugu', word: 'pucuknya', type: 'slideUp', gain: 0.45 },
    { scene: 'api', at: 0.05, type: 'boom', gain: 0.45 }, { scene: 'api', word: 'ton', type: 'thump', gain: 0.55 }, { scene: 'api', word: 'meter', type: 'pop', gain: 0.45 },
    { scene: 'emas', word: 'dilapis', type: 'chime', gain: 0.55 }, { scene: 'emas', word: 'drama', type: 'gong', gain: 0.45 },
    { scene: 'markam', word: 'dua', type: 'clang', gain: 0.4 }, { scene: 'markam', word: 'Teuku', type: 'pop', gain: 0.45 },
    { scene: 'bayang', word: 'miliar', type: 'bang', gain: 0.45 }, { scene: 'bayang', word: 'Disumbang', type: 'boing', gain: 0.5 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'tambah', word: 'Sembilan', type: 'tick', gain: 0.45 }, { scene: 'tambah', word: 'ditambahin', type: 'clang', gain: 0.45 }, { scene: 'tambah', word: 'kilo', type: 'chime', gain: 0.5 },
    { scene: 'nyolong', word: 'Pelataran', type: 'slideUp', gain: 0.45 }, { scene: 'nyolong', word: 'lagi', type: 'boing', gain: 0.45 },
    { scene: 'rencana', word: 'tali', type: 'pop', gain: 0.45 }, { scene: 'rencana', word: 'polisi', type: 'whistle', gain: 0.5 },
    { scene: 'lagi', word: 'emas', type: 'chime', gain: 0.55 },
    { scene: 'akhir', word: 'dompet', type: 'powerdown', gain: 0.4 }, { scene: 'akhir', word: 'dongak', type: 'slideUp', gain: 0.5 }, { scene: 'akhir', word: 'ngeliatin', type: 'chime', gain: 0.5 }]"""
MOOD = "{ hook: 'tense', tugu: 'calm', api: 'tense', emas: 'light', markam: 'calm', bayang: 'tense', tamat: 'light', tambah: 'calm', nyolong: 'tense', rencana: 'light', lagi: 'calm', akhir: 'light' }"
