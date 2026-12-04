FACTS = """ * Facts: Kongres Pemuda II, Batavia, 27–28 Oct 1928 (closing session at the Indonesische Clubgebouw, Kramat 106).
 * Colonial police (PID) watched the congress. Wage Rudolf Supratman (1903–1938), a journalist (Sin Po), brought his new
 * song "Indonesia Raya"; because the lyrics spoke of "merdeka", congress chair Soegondo Djojopoespito, worried the
 * authorities would break up the meeting, asked him to play it on the violin only, without the words — instrumental.
 * The lyrics were first sung openly at the PNI congress in Batavia in 1929 (Metro TV / Tirto); the song spread from
 * there. His violin is at the Museum Sumpah Pemuda, Jl. Kramat Raya 106, Jakarta, designated a national cultural
 * property (Cagar Budaya Nasional, SK Mendikbud 247/M/2013).
 * Sources: tirto.id (peran WR Supratman dalam Sumpah Pemuda; sejarah lirik Indonesia Raya); metrotvnews; RRI;
 * Museum Sumpah Pemuda (Kemdikbud)."""
OPTS = "{}"
POST = """{ tags: ['#indonesiaraya', '#sumpahpemuda', '#sejarahindonesia', '#faktaunik', '#wrsupratman'],
      caption: 'Lagu kebangsaan kamu… pertama kali dibawain tanpa SATU KATA pun 🎻🇮🇩\\n\\nKongres Pemuda II, 28 Oktober 1928: ada polisi kolonial yang ikut ngawasin. Biar acara nggak dibubarin, W.R. Supratman cuma mainin Indonesia Raya pake biola. Liriknya baru dinyanyiin terbuka tahun 1929.\\n\\nKamu masih hafal bait ketiga? Jujur di komen 👇\\n\\n#indonesiaraya #sumpahpemuda #sejarahindonesia #faktaunik #wrsupratman #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + r"""
  const LK = {
    WR: { robe: '#e8e0cc', outfit: 'suit', hat: 'peci', bottom: '#e8e0cc', mustache: true, mustacheColor: '#1a1418' },
    SG: { robe: '#2a2a34', outfit: 'suit', hat: 'peci', bottom: '#2a2a34', glasses: true },
    POL: { robe: '#a89a6a', outfit: 'uniform', hat: 'guard', bottom: '#a89a6a', mustache: true, mustacheColor: '#c8a46a' },
    KAMU: { robe: '#f4f4f0', outfit: 'shirt', hair: 'tuft', bottom: '#c8202a' },
    SIS: [{ robe: '#f4f4f0', outfit: 'shirt', hair: 'side', bottom: '#c8202a' }, { robe: '#f4f4f0', outfit: 'shirt', hat: 'kerudung', hatColor: '#f4f4f0', bottom: '#c8202a' }, { robe: '#f4f4f0', outfit: 'shirt', hair: 'mop', bottom: '#c8202a' }, { robe: '#f4f4f0', outfit: 'shirt', hair: 'bob', hairColor: '#1a1418', bottom: '#c8202a' }],
    PMD: [{ robe: '#f2ead8', outfit: 'suit', hat: 'peci', bottom: '#f2ead8' }, { robe: '#e8dcc0', outfit: 'shirt', hair: 'side', bottom: '#3a3028' }, { robe: '#c8a06a', outfit: 'dress', hair: 'bun', hairColor: '#1a1418' }, { robe: '#3a3a44', outfit: 'suit', hat: 'peci', bottom: '#3a3a44', glasses: true }, { robe: '#f4f0e6', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#8a5a3a', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f0e6' }],
  };
  const RM = { x: 0, z: 370 }, VL = { x: 16.0, z: 8.0 }, YD = { x: 12.2, z: 8.6 };
  const day = (W) => { W.era('1950'); W.light({ sun: 4.4, sunCol: '#ffcf8a', hemi: 0.5 }); W.grade({ sat: 1.15, warm: 0.16, vig: 0.32, grain: 0.03, lift: 0.02 }); };
  const room = (W) => { W.era('1950'); W.light({ sun: 1.6, sunCol: '#ffb070', hemi: 1.05 }); W.grade({ sat: 1.05, warm: 0.24, vig: 0.46, grain: 0.04, lift: 0.03 }); W.focus(RM.x, RM.z, 8); const rg = W.prop('ruang', (L) => L.N.ruang(), { pos: [RM.x, 0, RM.z] }); for (const c of rg.children) if (c.position.z > 3.3 && c.position.y > 1) c.visible = false;
    W.prop('spd', (L) => L.R.papan('KONGRES PEMOEDA II', { w: 2.4, h: 0.42, posts: false, bg: '#7a1a1a', fg: '#f2e2b0', font: 'bold 50px Georgia, serif' }), { pos: [RM.x, 2.75, RM.z - 3.38] }); };
  // W.R. Supratman playing: violin under the chin, bow arm working
  const wr = (W, x, z, lt, o = {}, play = true) => { W.actor('wr', LK.WR, x, z, { expr: 'calm', ...(play ? { armL: 2.5, armR: 1.6 + Math.sin(lt * 7) * 0.35, autoAnim: false } : {}), ...o }, { h: 1.66, dir: [0, 1], y: o.y ?? 0.02 });
    W.prop('bio', (L) => L.MG.biola(), { pos: play ? [x + 0.3, 1.18 + (o.y || 0), z + 0.18] : [x + 0.35, 0.02 + (o.y || 0), z + 0.2], rot: play ? [0.2, 0.3, 1.25] : [0, 0, 0], scale: play ? 0.85 : 0.8 }); };
  const notes = (W, x, y, z, on = 1) => W.prop('not', (L) => L.T.notes({ n: 16, spread: 1.4, rise: 2.4, size: 0.42 }), { pos: [x, y, z], scale: on ? 1 : 0.001 });
  const PS = [[-1.9, 0.5], [-2.5, 1.3], [-2.9, 0.1], [2.0, 0.4], [2.6, 1.2], [3.0, 0.0]];
  const pemuda = (W, lt, ex = 'calm', an = 'idle', n = 6) => { for (let i = 0; i < n; i++) { const x = RM.x + PS[i][0], z = RM.z + PS[i][1]; W.actor('p' + i, LK.PMD[i % 6], x, z, { expr: typeof ex === 'function' ? ex(i) : ex, anim: typeof an === 'function' ? an(i) : an }, { h: 1.56 + hsh(i) * 0.12, dir: [x > RM.x ? -1 : 1, 0.6] }); } };
  const polisi = (W, lt, o = {}) => W.actor('pol', LK.POL, RM.x - 1.5, RM.z - 1.7, { expr: 'frown', anim: 'armsCrossed', ...o }, { h: 1.74, dir: [0.4, 1] });
  const upacara = (W, lt, tg) => { day(W); W.era('now'); W.clearEast(); W.focus(YD.x, YD.z, 14); const tgP = W.prop('tiang', (L) => L.N.tiang(6.5), { pos: [YD.x - 1.5, 0, YD.z - 1.6] }); tgP.userData.raise(1);
    W.prop('sp1', (L) => L.R.papan('UPACARA BENDERA', { w: 2.0, h: 0.42, posts: false, bg: '#c8242a', fg: '#ffffff', font: 'bold 44px Arial' }), { pos: [YD.x + 0.2, 2.9, YD.z + 4.4], rot: [0, Math.PI, 0] });
    for (let i = 0; i < 6; i++) W.prop('pt' + i, (L) => L.P.pot(i * 3 + 2, 1.0 + hsh(i) * 0.5), { pos: [YD.x - 1.6 + i * 0.75, 0, YD.z + 4.2] });
    for (let i = 0; i < 8; i++) W.actor('s' + i, LK.SIS[i % 4], YD.x - 1.0 + (i % 3) * 0.95 + (i > 5 ? 0.45 : 0), YD.z + 1.6 + Math.floor(i / 3) * 0.95, { expr: 'sleepy', anim: i === 4 ? 'breathHeavy' : 'salute', animSpeed: 0.6, sweat: 0.6 }, { h: 1.45 + hsh(i) * 0.12, dir: [0, -1] }); };
"""
WORLD = {
 'hook': "room(W); wr(W, RM.x + 0.3, RM.z + 0.7, lt, { expr: 'determined' }); notes(W, RM.x + 0.5, 1.5, RM.z + 0.7); pemuda(W, lt);"
   "board(W, 'nl', 'LIRIK: 0 KATA', [RM.x - 0.6, 2.3, RM.z + 0.3], pop(sc, lt, 'kata'), { ...RED, w: 1.7 });"
   "const A = { x: RM.x, z: RM.z + 0.6, y: 0, h: 2.4, size: 2.6, az: 6, el: 10, mm: 45 }; W.cam(cam, [W.shot({ t: 0, ...A, size: 1.9 }), W.shot({ t: sc.dur, ...A })], lt);",
 'upacara': "upacara(W, lt, tg);"
   "W.actor('kamu', LK.KAMU, YD.x + 0.2, YD.z + 0.9, { expr: lt > sc.wt('dua') ? 'shock' : 'dizzy', anim: lt > sc.wt('pingsan') ? 'faint' : 'salute', animT0: sc.wt('pingsan'), sweat: 1 }, { h: 1.5, dir: [0, -1] });"
   "board(W, 'sn', 'SENIN 07.00 ☀️', [YD.x + 0.2, 2.5, YD.z + 1.4], pop(sc, lt, 'Senin') * out(sc, lt, 'Tapi'), { ...YEL, w: 1.8, ry: Math.PI });"
   "board(W, 'rb', '1928: RIBET', [YD.x + 0.2, 2.5, YD.z + 1.4], pop(sc, lt, 'ribet'), { ...RED, w: 1.7, ry: Math.PI });"
   "const A = { x: YD.x + 0.2, z: YD.z + 1.0, y: 0, h: 2.2, size: 3.0, az: 190, el: 10, mm: 45 }, B = { x: YD.x, z: YD.z + 1.8, y: 0, h: 3.0, size: 4.6, az: 175, el: 11, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Tapi'), null, 4.6);",
 'batavia': "day(W); W.clearEast(); W.focus(VL.x - 2, VL.z, 14);"
   "board(W, 'bt', 'BATAVIA · 28-10-1928', [VL.x - 1.2, 3.4, VL.z], pop(sc, lt, 'Batavia'), { ...NAVY, w: 2.1, ry: -Math.PI / 2, font: 'bold 46px Georgia, serif' });"
   "board(W, 'kp', 'KONGRES PEMUDA II', [VL.x - 1.2, 2.85, VL.z], pop(sc, lt, 'Kongres'), { ...RED, w: 2.0, ry: -Math.PI / 2, font: 'bold 46px Arial' });"
   "const wk = clamp(lt / 4); for (let i = 0; i < 6; i++) W.actor('p' + i, LK.PMD[i], 12.2 + (i % 2) * 0.8 + ease(wk) * 1.2, VL.z - 2.6 + i * 0.9, { expr: 'smile', walk: wk < 1, anim: wk >= 1 ? ['nod', 'explain', 'wave', 'idle', 'thumbsUp', 'nod'][i] : undefined }, { h: 1.56 + hsh(i) * 0.12, dir: [1, 0.1] });"
   "const pk = clamp((lt - sc.wt('polisi') + 0.6) / 0.8); for (let j = 0; j < 2; j++) W.actor('pol' + j, LK.POL, 11.0 + ease(pk) * 0.6, VL.z + 2.6 + j * 0.8, { expr: 'frown', walk: pk > 0 && pk < 1, anim: pk >= 1 ? 'armsCrossed' : undefined }, { h: 1.74, dir: [1, -0.4] });"
   "board(W, 'pl', 'POLISI 👀', [11.4, 2.5, VL.z + 3.0], pop(sc, lt, 'polisi'), { ...YEL, w: 1.4, ry: -Math.PI / 2 });"
   "const A = { x: 13.0, z: VL.z, y: 0, h: 3.0, size: 6.4, az: -80, el: 10, mm: 45, lift: 0.4 }, B = { x: 12.0, z: VL.z + 2.0, y: 0, h: 2.6, size: 4.2, az: -110, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('polisi') - 0.4, null, 3.8);",
 'wr': "room(W); pemuda(W, lt, 'smile', (i) => ['clap', 'nod', 'idle', 'clap', 'wave', 'nod'][i]); wr(W, RM.x + 0.3, RM.z + 0.7, lt, { expr: 'smile', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Namanya'), a: 'bow' }] }, false);"
   "board(W, 'nm', 'W.R. SUPRATMAN', [RM.x + 0.3, 2.3, RM.z + 0.5], pop(sc, lt, 'Wage'), { ...NAVY, w: 2.0 }); board(W, 'wt', 'WARTAWAN', [RM.x + 0.3, 2.3, RM.z + 0.5], pop(sc, lt, 'wartawan') * out(sc, lt, 'Wage'), { ...WHT, w: 1.5 });"
   "W.prop('bioG', (L) => L.MG.biola(), { pos: [RM.x + 1.1, 0.02, RM.z + 0.9], rot: [0, -0.3, 0], scale: pop(sc, lt, 'biola') * 2.0 });"
   "const A = { x: RM.x + 0.5, z: RM.z + 0.7, y: 0, h: 2.2, size: 2.8, az: 4, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 2.5);",
 'lagu': "room(W); pemuda(W, lt, (i) => lt > sc.wt('spoiler') ? 'shock' : 'calm', (i) => lt > sc.wt('spoiler') ? 'startle' : 'idle'); polisi(W, lt, { expr: lt > sc.wt('polisi') ? 'angry' : 'frown', anim: lt > sc.wt('polisi') ? 'point' : 'armsCrossed' });"
   "wr(W, RM.x - 0.3, RM.z + 0.7, lt, { expr: lt > sc.wt('spoiler') ? 'worried' : 'smile', hold: 'paper', armR: 1.3 }, false);"
   "W.prop('krt', (L) => L.MG.koran('INDONESIA RAJA', '…MERDEKA…', { date: 'W.R. SOEPRATMAN' }), { pos: [RM.x + 1.2, 0.02, RM.z + 1.0], rot: [0, -0.3, 0], scale: pop(sc, lt, 'merdeka', 0.1, 0.35) * 0.85 });"
   "board(W, 'sp', 'SPOILER!', [RM.x + 0.6, 2.7, RM.z + 0.6], pop(sc, lt, 'spoiler'), { ...RED, w: 1.4 });"
   "const A = { x: RM.x + 0.2, z: RM.z + 0.7, y: 0, h: 2.4, size: 2.8, az: -6, el: 10, mm: 45 }, B = { x: RM.x - 0.6, z: RM.z - 0.4, y: 0, h: 2.6, size: 3.6, az: 8, el: 11, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('polisi'), null, 3.6);",
 'sugondo': "room(W); pemuda(W, lt); polisi(W, lt);"
   "W.actor('sg', LK.SG, RM.x - 0.2, RM.z + 0.7, { expr: lt > sc.wt('dibubarin') ? 'shock' : 'worried', anim: [{ t: 0, a: 'nervous' }, { t: sc.wt('Kalau'), a: 'thinking' }, { t: sc.wt('dibubarin'), a: 'panic' }], sweat: 1 }, { h: 1.66, dir: [0.2, 1] });"
   "board(W, 'kt', 'KETUA: SUGONDO', [RM.x - 0.2, 2.35, RM.z + 0.5], pop(sc, lt, 'Ketua') * out(sc, lt, 'Kalau'), { ...NAVY, w: 2.0 });"
   "board(W, 'bb', 'DIBUBARIN?!', [RM.x - 0.2, 2.4, RM.z + 0.5], pop(sc, lt, 'dibubarin'), { ...RED, w: 1.7 });"
   "const A = { x: RM.x - 0.1, z: RM.z + 0.7, y: 0, h: 2.2, size: 2.5, az: 8, el: 10, mm: 50 }, B = { x: RM.x - 0.6, z: RM.z - 0.2, y: 0, h: 2.6, size: 3.6, az: 4, el: 11, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Kalau'), null, 3.6);",
 'solusi': "room(W); pemuda(W, lt, 'calm', 'nod');"
   "W.actor('sg', LK.SG, RM.x - 0.6, RM.z + 0.6, { expr: 'smile', anim: [{ t: 0, a: 'shush' }, { t: sc.wt('Tanpa'), a: 'thumbsUp' }] }, { h: 1.66, dir: [1, 0.5] });"
   "wr(W, RM.x + 0.6, RM.z + 0.7, lt, { expr: lt > sc.wt('nada') ? 'determined' : 'smile' }, lt > sc.wt('nada') - 0.2);"
   "board(W, 'ba', 'BIOLA AJA 🎻', [RM.x, 2.35, RM.z + 0.4], pop(sc, lt, 'Biola') * out(sc, lt, 'nada'), { ...YEL, w: 1.8 }); board(W, 'nd', 'CUMA NADA', [RM.x, 2.35, RM.z + 0.4], pop(sc, lt, 'nada'), { ...GRN, w: 1.6 });"
   "const A = { x: RM.x, z: RM.z + 0.7, y: 0, h: 2.2, size: 2.7, az: 0, el: 10, mm: 50 }; hold(W, cam, lt, sc, A, 2.5);",
 'main': "room(W); pemuda(W, lt, (i) => lt > sc.wt('hati') ? 'smile' : 'calm', (i) => lt > sc.wt('hati') ? ['nod', 'idle', 'nod'][i % 3] : 'idle'); polisi(W, lt, { expr: 'calm', anim: 'idle' });"
   "wr(W, RM.x + 0.2, RM.z + 0.7, lt, { expr: 'determined' }); notes(W, RM.x + 0.4, 1.5, RM.z + 0.9);"
   "if (lt > sc.wt('hati') - 0.2) W.fx((fx, t, hh) => { for (let i = 0; i < 40; i++) { const q = (t * 0.35 + hh(i)) % 1; fx.put(RM.x + (hh(i * 3) - 0.5) * 6, 1.2 + q * 1.6, RM.z + 0.6 + (hh(i * 7) - 0.5) * 2, 0.07, (1 - q) * 0.8, i % 2 ? '#ff5a6a' : '#ffd166'); } });"
   "board(W, 'ins', '♪ TANPA LIRIK', [RM.x - 0.9, 2.45, RM.z + 0.4], pop(sc, lt, 'kata'), { ...WHT, w: 1.8 });"
   "const A = { x: RM.x, z: RM.z + 0.4, y: 0, h: 2.6, size: 4.6, az: 0, el: 12, mm: 45 }, B = { x: RM.x + 0.2, z: RM.z + 0.7, y: 0, h: 2.2, size: 2.6, az: 4, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Tapi'), null, 2.6);",
 'tamat': "room(W); pemuda(W, lt, (i) => lt > sc.wt('belum') ? 'shock' : 'smile', (i) => lt > sc.wt('belum') ? 'startle' : 'clap'); wr(W, RM.x + 0.2, RM.z + 0.7, lt, { expr: lt > sc.wt('belum') ? 'shock' : 'smile', anim: 'bow' }, false); polisi(W, lt);"
   "tamat(W, sc, lt, [RM.x, 2.3, RM.z + 1.0], 0);"
   "const A = { x: RM.x, z: RM.z + 0.5, y: 0, h: 2.6, size: 4.6, az: 0, el: 12, mm: 45 }; hold(W, cam, lt, sc, A, 4.6);",
 'lirik': "day(W); W.clearEast(); W.focus(VL.x - 2, VL.z, 14);"
   "for (let i = 0; i < 8; i++) W.actor('c' + i, LK.PMD[i % 6], 12.0 + (i % 2) * 0.9, VL.z - 2.4 + i * 0.65, { expr: lt > sc.wt('dinyanyiin') ? 'laugh' : 'smile', anim: lt > sc.wt('dinyanyiin') ? ['cheer', 'armsWave', 'clap'][i % 3] : 'idle', animT0: sc.wt('dinyanyiin') + hsh(i) * 0.3 }, { h: 1.56 + hsh(i) * 0.12, dir: [-1, 0.2] });"
   "board(W, 'pn', '1929 · KONGRES PNI', [VL.x - 1.2, 3.2, VL.z], pop(sc, lt, 'setahun'), { ...NAVY, w: 2.1, ry: -Math.PI / 2, font: 'bold 46px Georgia, serif' });"
   "board(W, 'ny', 'LIRIK DINYANYIIN ✓', [VL.x - 1.2, 2.65, VL.z], pop(sc, lt, 'dinyanyiin'), { ...GRN, w: 2.1, ry: -Math.PI / 2, font: 'bold 44px Arial' });"
   "W.prop('notL', (L) => L.T.notes({ n: 18, spread: 2.0, rise: 3.0, size: 0.5 }), { pos: [12.4, 1.4, VL.z], scale: lt > sc.wt('dinyanyiin') ? 1 : 0.001 });"
   "const A = { x: 12.6, z: VL.z, y: 0, h: 3.2, size: 5.6, az: -90, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 5.0);",
 'biola': "room(W); W.prop('alas', (L) => L.L5.meja(0.8, 0.8, 0.9, '#3a2216'), { pos: [RM.x + 0.2, 0.02, RM.z + 0.9] });"
   "W.prop('bioG', (L) => L.MG.biola(), { pos: [RM.x + 0.2, 0.92, RM.z + 0.9], rot: [0, 0.1 + lt * 0.15, 0], scale: 1.6 });"
   "board(W, 'ms', 'MUSEUM SUMPAH PEMUDA', [RM.x + 0.2, 2.75, RM.z + 0.7], pop(sc, lt, 'Museum'), { ...NAVY, w: 2.1, font: 'bold 38px Georgia, serif' });"
   "board(W, 'cb', 'CAGAR BUDAYA', [RM.x + 0.2, 2.25, RM.z + 0.7], pop(sc, lt, 'cagar'), { ...YEL, w: 1.7, font: 'bold 50px Arial' });"
   "for (let i = 0; i < 4; i++) W.actor('v' + i, LK.SIS[i], RM.x + [-1.5, 1.8, -2.2, 2.5][i], RM.z + [1.4, 1.3, 0.6, 0.5][i], { expr: 'smile', anim: ['phone', 'point', 'nod', 'read'][i] }, { h: 1.45, dir: [i % 2 ? -1 : 1, -0.3] });"
   "const A = { x: RM.x + 0.2, z: RM.z + 0.9, y: 0, h: 2.6, size: 3.4, az: 0, el: 12, mm: 45 }; hold(W, cam, lt, sc, A, 2.6);",
 'akhir': "upacara(W, lt, tg);"
   "W.actor('kamu', LK.KAMU, YD.x + 0.2, YD.z + 0.9, { expr: lt > sc.wt('Kamu') ? 'laugh' : 'calm', anim: lt > sc.wt('mulut') ? 'cheer' : 'salute', animT0: sc.wt('mulut'), sweat: 0.4 }, { h: 1.5, dir: [0, -1] });"
   "wr(W, YD.x + 1.6, YD.z + 0.6, lt, { expr: 'smile' }); notes(W, YD.x + 1.6, 1.4, YD.z + 0.6, lt > sc.wt('biola') - 0.3);"
   "board(W, 'bm', 'BUKA MULUT 🎤', [YD.x + 0.2, 2.5, YD.z + 1.4], pop(sc, lt, 'mulut'), { ...YEL, w: 1.8, ry: Math.PI });"
   "const A = { x: YD.x + 0.6, z: YD.z + 1.2, y: 0, h: 2.6, size: 4.0, az: 185, el: 10, mm: 45 }, B = { x: YD.x + 0.3, z: YD.z + 1.0, y: 0, h: 2.2, size: 2.8, az: 182, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Kamu'), null, 2.8);",
}
SFX = """[{ scene: 'hook', at: 0, type: 'swell', dur: 1.5, gain: 0.3 }, { scene: 'hook', word: 'kata', type: 'scratch', gain: 0.5 },
    { scene: 'upacara', at: 0.05, type: 'whistle', gain: 0.3 }, { scene: 'upacara', word: 'pingsan', type: 'boing', gain: 0.55 }, { scene: 'upacara', word: 'ribet', type: 'bang', gain: 0.45 },
    { scene: 'batavia', at: 0.05, type: 'whoosh', gain: 0.35 }, { scene: 'batavia', word: 'Batavia', type: 'tick', gain: 0.45 }, { scene: 'batavia', word: 'polisi', type: 'whistle', gain: 0.45 },
    { scene: 'wr', word: 'biola', type: 'chime', gain: 0.5 }, { scene: 'wr', word: 'Supratman', type: 'pop', gain: 0.45 },
    { scene: 'lagu', word: 'merdeka', type: 'gong', gain: 0.45 }, { scene: 'lagu', word: 'spoiler', type: 'scratch', gain: 0.55 },
    { scene: 'sugondo', word: 'keringet', type: 'boing', gain: 0.45 }, { scene: 'sugondo', word: 'dibubarin', type: 'bang', gain: 0.5 },
    { scene: 'solusi', word: 'Biola', type: 'pop', gain: 0.5 }, { scene: 'solusi', word: 'nada', type: 'chime', gain: 0.5 },
    { scene: 'main', word: 'hati', type: 'chime', gain: 0.45 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'lirik', word: 'dinyanyiin', type: 'pops', dur: 1.5, gain: 0.4 }, { scene: 'lirik', word: 'mana', type: 'whoosh', gain: 0.35 },
    { scene: 'biola', word: 'Museum', type: 'chime', gain: 0.45 }, { scene: 'biola', word: 'cagar', type: 'gong', gain: 0.4 },
    { scene: 'akhir', word: 'dibubarin', type: 'scratch', gain: 0.45 }, { scene: 'akhir', word: 'mulut', type: 'pop', gain: 0.6 }]"""
MOOD = "{ hook: 'calm', upacara: 'light', batavia: 'tense', wr: 'calm', lagu: 'tense', sugondo: 'tense', solusi: 'calm', main: 'calm', tamat: 'light', lirik: 'light', biola: 'calm', akhir: 'light' }"
