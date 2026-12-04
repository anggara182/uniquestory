FACTS = """ * Facts: Cutting an onion breaks its cells; the enzyme alliinase turns sulfoxides into sulfenic acid, and a second enzyme,
 * lachrymatory-factor synthase (LFS), converts that acid into syn-propanethial-S-oxide, the tear gas. The gas reaches the
 * eye and triggers sensory nerves (trigeminal), and the eye produces tears to flush it. Before 2002 the tear gas was
 * thought to form spontaneously; Shinsuke Imai et al. (House Foods), Nature 419:685 (2002), found the enzyme. They got
 * the Ig Nobel Prize in Chemistry 2013. House Foods later developed a "tearless" onion (reported as Smile Ball, 2015).
 * Tips: chill the onion (less volatile) and use a sharp knife (fewer crushed cells).
 * Sources: Nature 2002 (Imai et al.); improbable.com 2013 winners; House Foods press release; Library of Congress."""
OPTS = "{}"
POST = """{ tags: ['#bawang', '#faktaunik', '#sains', '#dapur', '#kimia'],
      caption: 'Kamu nangis tiap motong bawang? Itu bukan baper. Itu SERANGAN KIMIA 🧅😭\\n\\nPas dipotong, sel bawang pecah, enzim bikin asam, terus enzim kedua (ditemuin peneliti Jepang tahun 2002) ngubahnya jadi gas bikin nangis. Penemunya dapet Ig Nobel 2013.\\n\\nTips: dinginin bawangnya, pake pisau tajem. Kamu tim nangis atau tim kacamata renang? 👇\\n\\n#bawang #faktaunik #sains #dapur #kimia #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#e84a6a', outfit: 'tee', hair: 'bob', hairColor: '#2a1a14', bottom: '#3a4a6a' },
    LAB: [{ robe: '#f4f4f0', outfit: 'shirt', hair: 'side', hairColor: '#1a1418', glasses: true, bottom: '#2a2a30' }, { robe: '#f4f4f0', outfit: 'shirt', hair: 'bob', hairColor: '#1a1418', bottom: '#3a3a44' }],
    E1: { robe: '#3aa8e8', outfit: 'tee', hat: 'worker', bottom: '#2a2a30' }, E2: { robe: '#e84a3a', outfit: 'tee', hat: 'worker', bottom: '#2a2a30' },
    WARGA: [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42', stubble: true }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }],
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const SHED = [...SKIPK, 'tr0', 'tr2', 'tr4', 'tr6', 'tr8', 'tr10', 'tr12', 'tr14', 'tr16', 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'];
  const X = 0.2, Z = -3;
  const dapur = (W, cut = 0) => { W.prop('meja', (L) => L.L5.meja(1.0, 0.55, 0.78), { pos: [X, 0.02, Z + 0.7] }); W.prop('tal', (L) => L.MG.talenan(), { pos: [X, 0.8, Z + 0.7] }); W.prop('pis', (L) => L.MG.pisau(), { pos: [X + 0.18, 0.83, Z + 0.78], rot: [0, 0.4, 0] });
    W.prop('bh', (L) => L.MG.bawang({ half: true }), { pos: [X - 0.08, 0.82, Z + 0.7], scale: 0.35 }); for (let i = 0; i < 3; i++) W.prop('bw' + i, (L) => L.MG.bawang({ face: false }), { pos: [X - 0.38 + i * 0.1, 0.8, Z + 0.55], scale: 0.2 }); };
  const kamu = (W, o) => W.actor('kamu', LK.KAMU, X, Z, o, { h: 1.5, dir: [0, 1] });
  const big = (W, key, pos, s, set = {}, o = {}) => { const m = W.prop(key, (L) => L.MG.bawang(o), { pos, rot: [0, o.ry || 0, 0], scale: s }); if (m.userData.set) m.userData.set(set); return m; };
  const gas = (W, x, y, z, k, lt, t0 = 0) => { if (lt < t0) return; W.fx((fx, t, hh) => { for (let i = 0; i < 120; i++) { const q = (t * 0.4 + hh(i)) % 1; fx.put(x + (hh(i * 3) - 0.5) * 1.2 * k + Math.sin(t * 1.5 + i) * 0.2 * k, y + q * 1.2 * k, z + (hh(i * 7) - 0.5) * 0.8 * k + q * 0.6 * k, (0.06 + q * 0.16) * k, (1 - q) * 0.55, i % 3 ? '#b8f07a' : '#e8ffb0'); } }); };
  const tears = (W, x, y, z, lt, t0 = 0) => { if (lt < t0) return; W.fx((fx, t, hh) => { for (let i = 0; i < 30; i++) { const q = (t * 1.4 + hh(i)) % 1, s = i % 2 ? 1 : -1; fx.put(x + s * (0.1 + q * 0.5), y + q * 0.5 - q * q * 1.6, z + 0.1, 0.035, 0.9 * (1 - q), '#7ac8ff'); } }); };
"""
WORLD = {
 'hook': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); dapur(W);"
   "kamu(W, { expr: lt > sc.wt('kimia') ? 'shock' : 'cry', anim: [{ t: 0, a: 'eat' }, { t: sc.wt('baper'), a: 'headShake' }, { t: sc.wt('kimia'), a: 'recoil' }] }); tears(W, X, 1.38, Z + 0.1, lt, 0);"
   "big(W, 'bG', [X + 1.5, 0.02, Z - 1.4], pop(sc, lt, 'serangan', 0.1, 0.35) * 5.0, { look: -0.7, brow: -0.9, eyes: 0.35 }, { ry: -0.4 }); gas(W, X + 1.2, 1.0, Z - 0.8, 1.0, lt, sc.wt('serangan'));"
   "board(W, 'bp', 'BUKAN BAPER', [X, 2.4, Z - 0.6], pop(sc, lt, 'baper') * out(sc, lt, 'serangan'), { ...WHT, w: 1.6 }); board(W, 'sk', 'SERANGAN KIMIA ☣️', [X - 0.2, 3.3, Z - 1.0], pop(sc, lt, 'serangan'), { ...RED, w: 2.0, font: 'bold 50px Arial' });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z, y: 0, h: 1.8, size: 2.4, az: 6, el: 12, mm: 45 }, B = { x: X + 0.6, z: Z - 0.6, y: 0, h: 2.8, size: 4.4, az: 10, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('serangan'), null, 4.6);",
 'dapur': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); dapur(W);"
   "const cuts = [sc.wt('Tiga'), sc.wt('Tiga') + 0.35, sc.wt('Tiga') + 0.7], nc = cuts.filter((t) => lt > t).length;"
   "kamu(W, { expr: nc === 0 ? 'smile' : nc < 3 ? 'sleepy' : 'cry', anim: [{ t: 0, a: 'present' }, { t: sc.wt('Tiga'), a: 'hammer' }, { t: sc.wt('drakor'), a: 'slump' }], animSpeed: 1.2 }); tears(W, X, 1.38, Z + 0.1, lt, cuts[2]);"
   "board(W, 'p1', 'DAPUR · PISAU · BAWANG', [X, 2.5, Z - 0.6], pop(sc, lt, 'Dapur') * out(sc, lt, 'Tiga'), { ...WHT, w: 2.1, font: 'bold 44px Arial' });"
   "board(W, 'p2', 'POTONG KE-' + Math.max(1, nc), [X, 2.5, Z - 0.6], nc ? popT(lt, cuts[nc - 1], 0.2) * out(sc, lt, 'drakor') : 0.001, { ...YEL, w: 1.6 });"
   "board(W, 'dk', 'EPISODE TERAKHIR 😭', [X, 2.5, Z - 0.6], pop(sc, lt, 'drakor'), { ...RED, w: 2.0, font: 'bold 48px Arial' });"
   "for (let i = 0; i < 2; i++) W.actor('n' + i, LK.WARGA[i + 1], X - 1.3 + i * 2.6, Z - 1.2, { expr: lt > sc.wt('drakor') ? 'laugh' : 'calm', anim: lt > sc.wt('drakor') ? 'laughBig' : ['sitTalk', 'read'][i], sit: i === 0 }, { h: 1.58, dir: [i ? -0.6 : 0.6, 1] });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z - 0.3, y: 0, h: 2.4, size: 3.6, az: 4, el: 10, mm: 45 }, B = { x: X, z: Z, y: 0, h: 1.8, size: 2.4, az: 6, el: 12, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('drakor'), null, 2.3);",
 'senjata': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const BX = X + 0.2, BZ = Z - 2.0;"
   "big(W, 'bG', [BX, 0.02, BZ], 5.0, { look: Math.sin(lt * 3) * 0.6, brow: lt > sc.wt('kimia') ? -0.9 : 0.4, eyes: lt > sc.wt('kimia') ? 0.3 : 0 });"
   "W.prop('kaki', (L) => L.R.papan('🚫🏃  🚫🌵', { w: 1.5, h: 0.45, posts: false, bg: '#f4f2ea', fg: '#1a1a20', font: 'bold 70px Arial' }), { pos: [BX - 1.4, 1.2, BZ + 0.9], rot: [0, 0.3, 0], scale: pop(sc, lt, 'lari') });"
   "board(W, 'nl', 'NGGAK BISA LARI', [BX, 3.4, BZ + 0.4], pop(sc, lt, 'lari') * out(sc, lt, 'duri'), { ...WHT, w: 1.7, font: 'bold 50px Arial' }); board(W, 'nd', 'NGGAK BERDURI', [BX, 3.4, BZ + 0.4], pop(sc, lt, 'duri') * out(sc, lt, 'kimia'), { ...WHT, w: 1.6, font: 'bold 50px Arial' });"
   "board(W, 'ss', 'SENJATA: KIMIA ☣️', [BX, 3.4, BZ + 0.4], pop(sc, lt, 'kimia'), { ...RED, w: 2.0, font: 'bold 50px Arial' }); gas(W, BX, 1.2, BZ + 0.6, 1.4, lt, sc.wt('kimia'));"
   "W.focus(BX, BZ, 12); const A = { x: BX, z: BZ, y: 0, h: 3.0, size: 4.2, az: 4, el: 10, mm: 45 }; W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('kimia') - 0.3, ...A, size: 3.8 }), W.shot({ t: sc.wt('kimia') + 0.3, ...A, size: 4.6 }), W.shot({ t: sc.dur, ...A, size: 4.8 })], lt);",
 'sel': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const BX = X + 0.2, BZ = Z - 2.0;"
   "const sp = clamp((lt - sc.wt('pecah') + 0.1) / 0.5);"
   "big(W, 'hL', [BX - 0.2 - ease(sp) * 0.6, 0.02, BZ], 5.0, {}, { half: true, ry: 0 }); big(W, 'hR', [BX + 0.2 + ease(sp) * 0.6, 0.02, BZ], 5.0, {}, { half: true, ry: Math.PI });"
   "const mt = clamp((lt - sc.wt('ketemu') + 0.5) / 0.6); W.actor('e1', LK.E1, BX - 1.6 + ease(mt) * 0.9, BZ + 1.4, { expr: lt > sc.wt('ketemu') ? 'laugh' : 'calm', walk: mt > 0 && mt < 1, anim: mt >= 1 ? 'wave' : 'idle' }, { h: 1.4, dir: [1, 0.5] });"
   "W.actor('e2', LK.WARGA[0], BX + 1.6 - ease(mt) * 0.9, BZ + 1.4, { expr: lt > sc.wt('ketemu') ? 'laugh' : 'calm', walk: mt > 0 && mt < 1, anim: mt >= 1 ? 'wave' : 'idle' }, { h: 1.4, dir: [-1, 0.5] });"
   "board(W, 'pc', 'SEL PECAH 💥', [BX, 3.3, BZ + 0.4], pop(sc, lt, 'pecah') * out(sc, lt, 'ketemu'), { ...YEL, w: 1.6 }); board(W, 'kt', 'KETEMU! 🤝', [BX, 3.3, BZ + 0.4], pop(sc, lt, 'ketemu'), { ...GRN, w: 1.5 });"
   "puff(W, BX, 1.4, BZ + 0.4, sc.wt('pecah'), lt, '#f2ecd0', 70, 1.0);"
   "W.focus(BX, BZ, 12); const A = { x: BX, z: BZ + 0.4, y: 0, h: 2.8, size: 4.4, az: 4, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.0);",
 'enzim': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const BX = X + 0.2, BZ = Z - 2.0;"
   "big(W, 'hL', [BX - 0.8, 0.02, BZ], 5.0, {}, { half: true, ry: 0 }); big(W, 'hR', [BX + 0.8, 0.02, BZ], 5.0, {}, { half: true, ry: Math.PI });"
   "W.actor('e1', LK.E1, BX - 0.8, BZ + 1.5, { expr: 'determined', anim: [{ t: 0, a: 'hammer' }, { t: sc.wt('kedua'), a: 'thumbsUp' }] }, { h: 1.4, dir: [0.4, 1] }); W.actor('e2', LK.E2, BX + 0.8, BZ + 1.5, { expr: lt > sc.wt('gas', 0) ? 'smug' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('kedua'), a: 'rubHands' }, { t: sc.wt('gas', 0), a: 'push' }] }, { h: 1.4, dir: [-0.4, 1] });"
   "board(W, 'e1b', 'ENZIM 1 → ASAM', [BX - 0.5, 2.25, BZ + 1.3], pop(sc, lt, 'pertama'), { ...NAVY, w: 1.4, font: 'bold 40px Arial' }); board(W, 'e2b', 'ENZIM 2 → GAS', [BX + 0.5, 2.75, BZ + 1.3], pop(sc, lt, 'kedua'), { ...RED, w: 1.4, font: 'bold 40px Arial' });"
   "gas(W, BX + 0.6, 1.0, BZ + 1.5, 1.2, lt, sc.wt('gas', 0)); board(W, 'bn', 'GAS BIKIN NANGIS 😭', [BX, 3.3, BZ + 0.9], pop(sc, lt, 'bikin'), { ...YEL, w: 1.8, font: 'bold 42px Arial' });"
   "W.focus(BX, BZ, 12); const A = { x: BX, z: BZ + 1.2, y: 0, h: 2.4, size: 3.8, az: 2, el: 10, mm: 45 }, B = { x: BX, z: BZ + 0.6, y: 0, h: 3.2, size: 4.8, az: 2, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Namanya'), null, 5.0);",
 'gas': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); dapur(W);"
   "const gx = clamp((lt) / Math.max(0.6, sc.wt('mata', 0))); gas(W, X + 1.2 - ease(gx) * 1.0, 0.8 + ease(gx) * 0.4, Z + 0.4, 0.8, lt, 0);"
   "kamu(W, { expr: lt > sc.wt('panik') ? 'cry' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('nyolek'), a: 'facepalm' }, { t: sc.wt('panik'), a: 'panic' }] }); tears(W, X, 1.38, Z + 0.1, lt, sc.wt('nyiram') - 0.6);"
   "board(W, 'ns', 'SARAF: 🚨', [X, 2.2, Z - 0.6], pop(sc, lt, 'saraf') * out(sc, lt, 'panik'), { ...RED, w: 1.4 }); board(W, 'pk', 'MATA PANIK', [X, 2.2, Z - 0.6], pop(sc, lt, 'panik') * out(sc, lt, 'nyiram'), { ...YEL, w: 1.6 }); board(W, 'ny', 'MODE NYIRAM 💦', [X, 2.2, Z - 0.6], pop(sc, lt, 'nyiram'), { ...NAVY, w: 1.8, font: 'bold 50px Arial' });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z, y: 0, h: 1.8, size: 2.4, az: 8, el: 12, mm: 50 }; hold(W, cam, lt, sc, A, 2.1);",
 'tamat': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); dapur(W);"
   "kamu(W, { expr: lt > sc.wt('belum') ? 'shock' : 'smug', anim: lt > sc.wt('belum') ? 'startle' : 'proud', animT0: lt > sc.wt('belum') ? sc.wt('belum') : 0 });"
   ""
   "board(W, 'kr', '🥽 KACAMATA RENANG', [X, 2.4, Z - 0.6], pop(sc, lt, 'kacamata') * out(sc, lt, 'Tamat'), { ...GRN, w: 1.7, font: 'bold 38px Arial' }); tamat(W, sc, lt, [X, 2.5, Z - 0.4], 0);"
   "W.focus(X, Z, 12); const A = { x: X, z: Z, y: 0, h: 2.2, size: 3.0, az: 6, el: 12, mm: 45 }; hold(W, cam, lt, sc, A, 3.4);",
 'jepang': "W.buckets(false); W.preset('warga', lt, tg, { skip: SHED }); rame(W); const GD = { x: 0, z: -24 }; W.prop('gd', (L) => L.MG.gudang('LAB 2002'), { pos: [GD.x, 0.02, GD.z] });"
   "for (let i = 0; i < 2; i++) W.actor('lab' + i, LK.LAB[i], GD.x - 0.7 + i * 1.4, GD.z + 0.3, { expr: lt > sc.wt('tukangnya') ? 'laugh' : lt > sc.wt('enzim') ? 'shock' : 'calm', anim: [{ t: 0, a: i ? 'write' : 'read' }, { t: sc.wt('enzim'), a: 'startle' }, { t: sc.wt('tukangnya'), a: i ? 'clap' : 'pointUp' }] }, { h: 1.62, dir: [i ? -0.3 : 0.3, 1] });"
   "big(W, 'bL', [GD.x, 0.82, GD.z - 0.5], 1.0, { look: 0.4, brow: lt > sc.wt('tukangnya') ? -0.8 : 0.2 }); W.prop('mj', (L) => L.L5.meja(1.2, 0.6, 0.8), { pos: [GD.x, 0.02, GD.z - 0.5] });"
   "board(W, 'hf', 'HOUSE FOODS · 2002', [GD.x, 2.95, GD.z + 1.4], pop(sc, lt, 'Dua') * out(sc, lt, 'Dulu'), { ...NAVY, w: 2.0, font: 'bold 48px Georgia, serif' });"
   "board(W, 'dl', 'DIKIRA: MUNCUL SENDIRI', [GD.x, 2.95, GD.z + 1.4], pop(sc, lt, 'Dulu') * out(sc, lt, 'tukangnya'), { ...WHT, w: 2.1, font: 'bold 42px Arial' }); board(W, 'tk', 'ADA TUKANGNYA! 👷', [GD.x, 2.95, GD.z + 1.4], pop(sc, lt, 'tukangnya'), { ...YEL, w: 2.0, font: 'bold 48px Arial' });"
   "W.actor('e2', LK.E2, GD.x + 1.3, GD.z + 1.0, { expr: 'smug', anim: 'wave' }, { h: 1.0 * (lt > sc.wt('tukangnya') ? 1 : 0.001), dir: [-0.4, 1] });"
   "W.focus(GD.x, GD.z, 12); const A = { x: GD.x, z: GD.z, y: 0, h: 2.6, size: 6.0, az: 6, el: 10, mm: 45 }, B = { x: GD.x + 0.2, z: GD.z + 0.3, y: 0, h: 2.4, size: 3.6, az: 6, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Dulu'), 7.0, 3.4);",
 'ignobel': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const SX = 0, SZ = 6;"
   "W.prop('pg', (L) => L.N.mic(), { pos: [SX + 0.9, 0.02, SZ - 0.2] });"
   "for (let i = 0; i < 2; i++) W.actor('lab' + i, LK.LAB[i], SX - 0.5 + i * 1.0, SZ - 0.4, { expr: 'laugh', anim: [{ t: 0, a: 'bow' }, { t: sc.wt('penghargaan'), a: i ? 'victory' : 'cheer' }] }, { h: 1.62, dir: [0, 1] });"
   "for (let i = 0; i < 4; i++) W.actor('pn' + i, LK.WARGA[i], SX + [-1.9, -1.5, 1.5, 1.9][i], SZ + [0.6, 1.3, 1.3, 0.6][i], { expr: lt > sc.wt('mikir') ? 'thinking' : 'laugh', anim: lt > sc.wt('mikir') ? 'thinking' : 'laughBig' }, { h: 1.6, dir: [i < 2 ? 1 : -1, 0.3] });"
   "confetti(W, SX, 1.8, SZ - 0.4, sc.wt('Ig'), lt, 160);"
   "board(W, 'ig', 'IG NOBEL 2013 🏆', [SX, 2.95, SZ - 0.8], pop(sc, lt, 'Ig') * out(sc, lt, 'ketawa'), { ...YEL, w: 1.9 }); board(W, 'ktw', 'KETAWA → MIKIR', [SX, 2.95, SZ - 0.8], pop(sc, lt, 'ketawa'), { ...NAVY, w: 1.9, font: 'bold 50px Arial' });"
   "W.focus(SX, SZ, 12); const A = { x: SX, z: SZ - 0.2, y: 0, h: 2.6, size: 4.4, az: 4, el: 10, mm: 45 }, B = { x: SX, z: SZ - 0.4, y: 0, h: 2.2, size: 3.0, az: 4, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('ketawa'), null, 2.8);",
 'smile': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const BX = X + 0.2, BZ = Z - 2.0;"
   "big(W, 'sb', [BX, 0.02, BZ], pop(sc, lt, 'bawang', 0.1, 0.35) * 5.0, { look: Math.sin(lt * 2) * 0.4, brow: 0.6, eyes: 0 }, { col: '#f0d8a8' });"
   ""
   "for (let i = 0; i < 2; i++) W.actor('lab' + i, LK.LAB[i], BX - 1.4 + i * 2.8, BZ + 0.8, { expr: 'laugh', anim: i ? 'present' : 'thumbsUp' }, { h: 1.62, dir: [i ? -0.6 : 0.6, 1] });"
   "board(W, 'sm', 'SMILE BALL 😊', [BX, 3.4, BZ + 0.4], pop(sc, lt, 'Smile'), { ...YEL, w: 1.8 }); board(W, 'kb', '(KABARNYA)', [BX, 2.9, BZ + 0.4], pop(sc, lt, 'kabarnya'), { ...WHT, w: 1.3, font: 'bold 46px Arial' });"
   "W.focus(BX, BZ, 12); const A = { x: BX, z: BZ, y: 0, h: 3.0, size: 4.6, az: 2, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.2);",
 'tips': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); dapur(W);"
   "W.prop('kul', (L) => L.R.papan('❄️ KULKAS', { w: 0.8, h: 1.7, posts: false, bg: '#e8f0f4', fg: '#2a4a6a', font: 'bold 56px Arial' }), { pos: [X - 1.4, 0.02 + 0.85, Z - 0.6], rot: [0, 0.3, 0], scale: pop(sc, lt, 'dinginin') });"
   "kamu(W, { expr: lt > sc.wt('dikit') ? 'laugh' : 'determined', anim: [{ t: 0, a: 'shrug' }, { t: sc.wt('dinginin'), a: 'count' }, { t: sc.wt('tajem'), a: 'hammer' }, { t: sc.wt('dikit'), a: 'thumbsUp' }] });"
   "gas(W, X + 0.1, 0.9, Z + 0.7, 0.4, lt, sc.dur + 1);"
   "board(W, 't1', '1. DINGININ ❄️', [X - 0.2, 2.5, Z - 0.6], pop(sc, lt, 'dinginin') * out(sc, lt, 'tajem'), { ...NAVY, w: 1.6, font: 'bold 50px Arial' }); board(W, 't2', '2. PISAU TAJEM 🔪', [X - 0.2, 2.5, Z - 0.6], pop(sc, lt, 'tajem') * out(sc, lt, 'dikit'), { ...WHT, w: 1.8, font: 'bold 50px Arial' }); board(W, 't3', 'GAS: DIKIT ✅', [X - 0.2, 2.5, Z - 0.6], pop(sc, lt, 'dikit'), { ...GRN, w: 1.6 });"
   "W.focus(X, Z, 12); const A = { x: X - 0.3, z: Z - 0.2, y: 0, h: 2.4, size: 3.4, az: 4, el: 10, mm: 45 }, B = { x: X, z: Z, y: 0, h: 1.8, size: 2.4, az: 6, el: 12, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('tajem'), null, 2.4);",
 'akhir': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); dapur(W);"
   "kamu(W, { expr: lt > sc.wt('diserang') ? 'determined' : 'cry', anim: [{ t: 0, a: 'hammer' }, { t: sc.wt('bilang'), a: 'stopHand' }, { t: sc.wt('diserang'), a: 'armsCrossed' }] }); tears(W, X, 1.38, Z + 0.1, lt, 0);"
   "for (let i = 0; i < 2; i++) W.actor('n' + i, LK.WARGA[i + 1], X - 1.3 + i * 2.6, Z - 1.2, { expr: lt > sc.wt('diserang') ? 'shock' : 'worried', anim: lt > sc.wt('diserang') ? 'startle' : 'nervous' }, { h: 1.58, dir: [i ? -0.6 : 0.6, 1] });"
   "big(W, 'bG', [X + 1.5, 0.02, Z - 1.4], pop(sc, lt, 'diserang') * 5.0, { look: -0.7, brow: -0.9, eyes: 0.35 }, { ry: -0.4 }); gas(W, X + 1.2, 1.0, Z - 0.8, 1.0, lt, sc.wt('diserang'));"
   "board(W, 'nsd', 'NGGAK SEDIH.', [X - 0.3, 2.5, Z - 0.6], pop(sc, lt, 'sedih') * out(sc, lt, 'diserang'), { ...WHT, w: 1.6 }); board(W, 'ds', 'LAGI DISERANG ☣️', [X - 0.2, 3.3, Z - 1.0], pop(sc, lt, 'diserang'), { ...RED, w: 1.9, font: 'bold 50px Arial' });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z - 0.3, y: 0, h: 2.4, size: 3.6, az: 4, el: 10, mm: 45 }, B = { x: X + 0.6, z: Z - 0.6, y: 0, h: 2.8, size: 4.4, az: 10, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('diserang'), null, 4.6);",
}
SFX = """[{ scene: 'hook', at: 0.2, type: 'brush', gain: 0.35 }, { scene: 'hook', word: 'baper', type: 'boing', gain: 0.45 }, { scene: 'hook', word: 'serangan', type: 'bang', gain: 0.55 },
    { scene: 'dapur', word: 'Tiga', type: 'tick', gain: 0.5 }, { scene: 'dapur', word: 'drakor', type: 'slideDown', gain: 0.5 },
    { scene: 'senjata', word: 'lari', type: 'pop', gain: 0.45 }, { scene: 'senjata', word: 'duri', type: 'pop', gain: 0.45 }, { scene: 'senjata', word: 'kimia', type: 'boom', gain: 0.5 },
    { scene: 'sel', word: 'pecah', type: 'crumble', gain: 0.5 }, { scene: 'sel', word: 'ketemu', type: 'chime', gain: 0.5 },
    { scene: 'enzim', word: 'pertama', type: 'clang', gain: 0.4 }, { scene: 'enzim', word: 'kedua', type: 'clang', gain: 0.45 }, { scene: 'enzim', word: 'bikin', type: 'scratch', gain: 0.5 },
    { scene: 'gas', at: 0.1, type: 'whoosh', gain: 0.4 }, { scene: 'gas', word: 'panik', type: 'whistle', gain: 0.4 }, { scene: 'gas', word: 'nyiram', type: 'pour', gain: 0.5 },
    { scene: 'tamat', word: 'kacamata', type: 'pop', gain: 0.5 }, { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'jepang', word: 'Dua', type: 'whoosh', gain: 0.4 }, { scene: 'jepang', word: 'tukangnya', type: 'boing', gain: 0.5 },
    { scene: 'ignobel', word: 'Ig', type: 'chime', gain: 0.5 }, { scene: 'ignobel', word: 'ketawa', type: 'pops', dur: 1.0, gain: 0.4 },
    { scene: 'smile', word: 'Smile', type: 'chime', gain: 0.55 },
    { scene: 'tips', word: 'dinginin', type: 'pop', gain: 0.45 }, { scene: 'tips', word: 'tajem', type: 'zip', gain: 0.45 }, { scene: 'tips', word: 'dikit', type: 'chime', gain: 0.45 },
    { scene: 'akhir', word: 'sedih', type: 'slideDown', gain: 0.4 }, { scene: 'akhir', word: 'diserang', type: 'bang', gain: 0.55 }]"""
MOOD = "{ hook: 'tense', dapur: 'light', senjata: 'tense', sel: 'calm', enzim: 'tense', gas: 'tense', tamat: 'light', jepang: 'calm', ignobel: 'light', smile: 'light', tips: 'calm', akhir: 'light' }"
