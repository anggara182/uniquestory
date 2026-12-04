FACTS = """ * Facts: Bubble Wrap was invented in 1957 in Hawthorne, New Jersey, by engineers Alfred Fielding and Marc Chavannes,
 * who sealed two shower curtains together (heat-sealed plastic, trapping air bubbles) hoping to sell it as textured
 * wallpaper. It failed as wallpaper and again as greenhouse insulation. In 1959 IBM launched the IBM 1401; Sealed Air
 * (founded 1960) pitched bubble wrap as protective packaging for shipping it, and IBM became its first big customer.
 * Sources: Smithsonian Magazine "The History of Bubble Wrap"; Sealed Air corporate history; TIME; Lemelson-MIT."""
OPTS = "{}"
POST = """{ tags: ['#bubblewrap', '#faktaunik', '#sejarah', '#penemuan', '#paket'],
      caption: 'Plastik gelembung yang kamu pencet tiap paket dateng… awalnya mau dijual jadi WALLPAPER 🫧\\n\\n1957, New Jersey: Al Fielding & Marc Chavannes ngepres dua tirai kamar mandi. Gagal jadi wallpaper, gagal jadi penghangat rumah kaca. Terus IBM butuh bungkus buat komputer IBM 1401 — dan jadilah bubble wrap.\\n\\nKamu tipe pencet satu-satu atau remes sekaligus? 👇\\n\\n#bubblewrap #faktaunik #sejarah #penemuan #paket #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#2fa86a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' },
    AL: { robe: '#e8e4da', outfit: 'shirt', hair: 'side', hairColor: '#4a3022', glasses: true, bottom: '#3a3a44', tie: true },
    MC: { robe: '#5a7ab8', outfit: 'shirt', hair: 'slick', hairColor: '#1a1418', bottom: '#2a2a30', mustache: true, mustacheColor: '#1a1418' },
    IBM: { robe: '#2a3a5a', outfit: 'suit', hair: 'side', hairColor: '#c8a46a', bottom: '#2a3a5a', tie: true },
    KUR: { robe: '#e84a2a', outfit: 'tee', hat: 'helm', bottom: '#2a2a30' },
    WARGA: [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42', stubble: true }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }],
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const SHED = [...SKIPK, 'tr0', 'tr2', 'tr4', 'tr6', 'tr8', 'tr10', 'tr12', 'tr14', 'tr16', 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'];
  const GD = { x: 0, z: -24 };
  const lab = (W) => { W.prop('gudang', (L) => L.MG.gudang('LAB 1957'), { pos: [GD.x, 0.02, GD.z] }); };
  const duo = (W, lt, ea, eb, aa, ab, dx = 0) => { W.actor('al', LK.AL, GD.x - 0.8 + dx, GD.z + 0.3, { expr: ea, anim: aa }, { h: 1.7, dir: [0.4, 1] }); W.actor('mc', LK.MC, GD.x + 0.8 + dx, GD.z + 0.1, { expr: eb, anim: ab }, { h: 1.66, dir: [-0.4, 1] }); };
  const wrap = (W, key, pos, s, pop = 0, ry = 0, w = 1.6, h = 1.1) => { const m = W.prop(key, (L) => L.MG.gelembung(w, h), { pos, rot: [0, ry, 0], scale: s }); if (m.userData.set) m.userData.set({ pop }); return m; };
  const plops = (sc, lt, t0, t1) => clamp((lt - t0) / Math.max(0.3, t1 - t0));
"""
WORLD = {
 'hook': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0.2, Z = -3;"
   "W.actor('kamu', LK.KAMU, X, Z, { expr: lt > sc.wt('tembok') ? 'shock' : 'smug', anim: lt > sc.wt('tembok') ? 'startle' : 'rubHands', animT0: lt > sc.wt('tembok') ? sc.wt('tembok') : 0 }, { h: 1.5, dir: [0.2, 1] });"
   "W.prop('kd', (L) => L.GAG.kardus('PAKET', 'FRAGILE'), { pos: [X + 0.9, 0.02, Z + 0.3], rot: [0, -0.3, 0], scale: 0.45 });"
   "wrap(W, 'wp', [X - 0.1, 0.55, Z + 0.55], 0.5, plops(sc, lt, 0.4, sc.wt('tembok')), 0, 1.2, 0.8);"
   "const g = clamp((lt - sc.wt('tembok') + 0.1) / 0.5); wrap(W, 'wall', [-2.05, 0.1, Z - 1.4], g <= 0 ? 0.001 : ease(g) * 1.6, 0, Math.PI / 2, 2.2, 1.6);"
   "board(W, 'tb', 'BUAT TEMBOK?!', [X - 0.6, 2.6, Z - 1.2], pop(sc, lt, 'tembok'), { ...RED, w: 1.8, ry: 0.15 });"
   "W.focus(X, Z, 12); const A = { x: X - 0.1, z: Z, y: 0, h: 1.6, size: 2.6, az: 10, el: 12, mm: 45 }, B = { x: X - 0.8, z: Z - 0.5, y: 0, h: 2.4, size: 4.0, az: 16, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('tembok'), null, 4.2);",
 'paket': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0.2, Z = -3;"
   "const ar = clamp(lt / 1.6); W.actor('kur', LK.KUR, X + 1.0, Z + 1.6 - ease(ar) * 0.9, { expr: 'smile', walk: ar < 1, anim: ar >= 1 ? 'thumbsUp' : undefined, say: lt > 1.4 && lt < 2.8 ? 'Pakeeet!' : undefined }, { h: 1.62, dir: [-0.4, -1] });"
   "W.actor('kamu', LK.KAMU, X - 0.4, Z, { expr: lt > sc.wt('Plop', 0) ? 'laugh' : 'calm', anim: [{ t: 0, a: 'wave' }, { t: sc.wt('penting'), a: 'shrug' }, { t: sc.wt('plop', 0), a: 'rubHands' }, { t: sc.wt('Ngaku'), a: 'laughBig' }] }, { h: 1.5, dir: [0.3, 1] });"
   "W.prop('kd', (L) => L.GAG.kardus('PAKET', 'FRAGILE'), { pos: [X + 0.4, 0.02, Z + 0.4], rot: [0, -0.3, 0], scale: 0.45 });"
   "wrap(W, 'wp', [X - 0.4, 0.5, Z + 0.55], 0.55, plops(sc, lt, sc.wt('plop', 0), sc.dur), 0, 1.2, 0.8);"
   "board(W, 'ip', 'ISI: ???', [X + 0.4, 2.4, Z - 0.6], pop(sc, lt, 'Isinya') * out(sc, lt, 'plop', 0), { ...WHT, w: 1.4 });"
   "board(W, 'pl', 'PLOP!', [X - 0.5, 2.4, Z - 0.6], pop(sc, lt, 'plop', 0) * out(sc, lt, 'Ngaku'), { ...YEL, w: 1.3 }); board(W, 'ng', 'NGAKU 😏', [X - 0.3, 2.4, Z - 0.6], pop(sc, lt, 'Ngaku'), { ...GRN, w: 1.5 });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z, y: 0, h: 2.2, size: 3.6, az: 6, el: 10, mm: 45 }, B = { x: X - 0.4, z: Z + 0.3, y: 0, h: 1.4, size: 2.4, az: 4, el: 16, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('plop', 0), null, 2.3);",
 'nj': "W.buckets(false); W.preset('warga', lt, tg, { skip: SHED }); rame(W); lab(W);"
   "duo(W, lt, 'smile', lt > sc.wt('wallpaper') ? 'smug' : 'calm', [{ t: 0, a: 'wave' }, { t: sc.wt('wallpaper'), a: 'pointUp' }], [{ t: 0, a: 'nod' }, { t: sc.wt('kekinian'), a: 'thumbsUp' }]);"
   "board(W, 'nj', 'NEW JERSEY · 1957', [GD.x, 2.95, GD.z + 1.4], pop(sc, lt, 'New') * out(sc, lt, 'Dua'), { ...NAVY, w: 2.0, font: 'bold 50px Georgia, serif' });"
   "board(W, 'a', 'AL FIELDING', [GD.x - 0.8, 2.3, GD.z + 0.2], pop(sc, lt, 'Al') * out(sc, lt, 'wallpaper'), { ...WHT, w: 1.5, font: 'bold 46px Arial' }); board(W, 'b', 'MARC CHAVANNES', [GD.x + 0.8, 2.75, GD.z + 0.0], pop(sc, lt, 'Marc') * out(sc, lt, 'wallpaper'), { ...WHT, w: 1.7, font: 'bold 44px Arial' });"
   "board(W, 'wk', 'WALLPAPER KEKINIAN ✨', [GD.x, 2.95, GD.z + 1.4], pop(sc, lt, 'kekinian'), { ...YEL, w: 2.1, font: 'bold 46px Arial' });"
   "W.focus(GD.x, GD.z, 12); const A = { x: GD.x, z: GD.z, y: 0, h: 2.6, size: 6.0, az: 8, el: 10, mm: 45 }, B = { x: GD.x, z: GD.z + 0.2, y: 0, h: 2.4, size: 3.6, az: 6, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Dua'), 7.0, 3.4);",
 'tirai': "W.buckets(false); W.preset('warga', lt, tg, { skip: SHED }); rame(W); lab(W);"
   "const sl = clamp((lt - sc.wt('Dipres') + 0.2) / 0.6);"
   "W.prop('t1', (L) => L.MG.tirai(), { pos: [GD.x - 0.9 + ease(sl) * 0.45, 0.02, GD.z - 0.3], scale: pop(sc, lt, 'tirai') * 0.9 }); W.prop('t2', (L) => L.MG.tirai({ col: '#ff8ab8' }), { pos: [GD.x + 0.9 - ease(sl) * 0.45, 0.02, GD.z - 0.25], scale: pop(sc, lt, 'tirai') * 0.9 });"
   "if (lt > sc.wt('Dipres') && lt < sc.wt('gelembung') + 0.2) { puff(W, GD.x, 1.0, GD.z - 0.1, sc.wt('Dipres'), lt, '#ffffff', 50, 0.8); steam(W, GD.x, 0.4, GD.z + 0.1, 2.0, 50); }"
   "wrap(W, 'gb', [GD.x, 0.02, GD.z + 0.2], lt > sc.wt('gelembung') ? popT(lt, sc.wt('gelembung'), 0.35) * 1.0 : 0.001, 0, 0, 1.6, 1.5);"
   "duo(W, lt, lt > sc.wt('gelembung') ? 'laugh' : 'determined', lt > sc.wt('gelembung') ? 'shock' : 'calm', [{ t: 0, a: 'present' }, { t: sc.wt('Dipres'), a: 'push' }, { t: sc.wt('gelembung'), a: 'cheer' }], [{ t: 0, a: 'idle' }, { t: sc.wt('Dipres'), a: 'push' }, { t: sc.wt('gelembung'), a: 'startle' }], 0);"
   "board(W, 'km', 'TIRAI KAMAR MANDI 🚿', [GD.x, 2.95, GD.z + 1.4], pop(sc, lt, 'mandi') * out(sc, lt, 'Dipres'), { ...WHT, w: 2.1, font: 'bold 46px Arial' }); board(W, 'pr', 'DIPRES PANAS 🔥', [GD.x, 2.95, GD.z + 1.4], pop(sc, lt, 'Dipres') * out(sc, lt, 'gelembung'), { ...RED, w: 1.9, font: 'bold 50px Arial' }); board(W, 'gl', 'GELEMBUNG!', [GD.x, 2.95, GD.z + 1.4], pop(sc, lt, 'gelembung'), { ...YEL, w: 1.6 });"
   "W.focus(GD.x, GD.z, 12); const A = { x: GD.x, z: GD.z, y: 0, h: 2.4, size: 4.0, az: 6, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.5);",
 'gagal': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = -0.6, Z = 2;"
   "for (let i = 0; i < 3; i++) wrap(W, 'w' + i, [-2.05, 0.1 + (i === 2 ? 1.6 : 0), Z - 2.6 + (i % 2) * 2.2], 1.4, 0, Math.PI / 2, 2.2, 1.6);"
   "W.actor('ibu', LK.WARGA[1], X, Z, { expr: lt > sc.wt('Nggak') ? 'angry' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('pindahan'), a: 'facepalm' }, { t: sc.wt('Nggak'), a: 'headShake' }] }, { h: 1.58, dir: [0.4, 1] });"
   "W.actor('al', LK.AL, X + 1.4, Z - 0.6, { expr: lt > sc.wt('Zonk') ? 'cry' : 'smile', anim: lt > sc.wt('Zonk') ? 'slump' : 'present' }, { h: 1.7, dir: [-0.4, 1] });"
   "board(W, 'pd', 'MAU PINDAHAN?', [X + 0.6, 2.7, Z - 1.0], pop(sc, lt, 'pindahan') * out(sc, lt, 'Zonk'), { ...WHT, w: 1.8, font: 'bold 50px Arial' }); board(W, 'zk', 'ZONK ❌', [X + 0.6, 2.7, Z - 1.0], pop(sc, lt, 'Zonk'), { ...RED, w: 1.4 });"
   "W.focus(X, Z, 12); const A = { x: X + 0.2, z: Z - 0.6, y: 0, h: 2.4, size: 3.8, az: 14, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.4);",
 'kaca': "W.buckets(false); W.preset('warga', lt, tg, { skip: SHED }); rame(W); lab(W);"
   "for (let i = 0; i < 5; i++) W.prop('pt' + i, (L) => L.P.pot(i * 3 + 4, 1.1 + hsh(i) * 0.4), { pos: [GD.x - 1.2 + i * 0.6, 0.02, GD.z + 1.4 + (i % 2) * 0.3] });"
   "const up = clamp((lt - sc.wt('penghangat') + 0.1) / 0.5); wrap(W, 'rk', [GD.x, 0.02, GD.z + 1.9], up <= 0 ? 0.001 : ease(up) * 1.0, 0, 0, 2.4, 1.4);"
   "W.actor('mc', LK.MC, GD.x + 0.9, GD.z + 3.0, { expr: lt > sc.wt('Zonk') ? 'cry' : 'smile', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('Hasilnya'), a: 'thinking' }, { t: sc.wt('Zonk'), a: 'slump' }] }, { h: 1.66, dir: [-0.6, 1] });"
   "W.actor('al', LK.AL, GD.x - 0.9, GD.z + 3.1, { expr: lt > sc.wt('Zonk') ? 'cry' : 'calm', anim: lt > sc.wt('Zonk') ? 'facepalm' : 'nod' }, { h: 1.7, dir: [0.6, 1] });"
   "board(W, 'r2', 'RUMAH KACA? 🌱', [GD.x, 2.9, GD.z + 1.8], pop(sc, lt, 'Rencana') * out(sc, lt, 'Zonk'), { ...GRN, w: 1.7, font: 'bold 50px Arial' }); board(W, 'z2', 'ZONK LAGI ❌❌', [GD.x, 2.9, GD.z + 1.8], pop(sc, lt, 'Zonk'), { ...RED, w: 1.9, font: 'bold 50px Arial' });"
   "W.focus(GD.x, GD.z + 2, 12); const A = { x: GD.x, z: GD.z + 2.6, y: 0, h: 2.4, size: 4.0, az: 4, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.6);",
 'tamat': "W.buckets(false); W.preset('warga', lt, tg, { skip: SHED }); rame(W); lab(W);"
   "duo(W, lt, lt > sc.wt('belum') ? 'shock' : 'cry', lt > sc.wt('belum') ? 'shock' : 'sleepy', lt > sc.wt('belum') ? 'startle' : 'slump', lt > sc.wt('belum') ? 'startle' : 'sitSlump');"
   "tamat(W, sc, lt, [GD.x, 2.3, GD.z + 1.2], 0);"
   "W.focus(GD.x, GD.z, 12); const A = { x: GD.x, z: GD.z + 0.2, y: 0, h: 2.4, size: 3.8, az: 4, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.6);",
 'ibm': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0, Z = 6;"
   "const sh = lt > sc.wt('rusak') ? Math.sin(lt * 40) * 0.05 * Math.max(0, 1 - (lt - sc.wt('rusak'))) : 0;"
   "W.prop('pc', (L) => L.MG.komputer({ label: 'IBM 1401' }), { pos: [X + sh, 0.02, Z - 1.4], rot: [0, 0, sh], scale: pop(sc, lt, 'IBM', 0.1, 0.35) * 1.0 });"
   "W.actor('ibm', LK.IBM, X - 1.4, Z + 0.2, { expr: lt > sc.wt('rusak') ? 'shock' : 'proud', anim: [{ t: 0, a: 'present' }, { t: sc.wt('Gede'), a: 'count' }, { t: sc.wt('rusak'), a: 'recoil' }] }, { h: 1.72, dir: [0.5, 1] });"
   "for (let i = 0; i < 2; i++) W.actor('ang' + i, LK.WARGA[i * 2], X + 0.6 + i * 1.1, Z + 0.4 + i * 0.3, { expr: lt > sc.wt('rusak') ? 'shock' : 'worried', anim: lt > sc.wt('rusak') ? 'startle' : 'nervous' }, { h: 1.62, dir: [-0.2, 1] });"
   "puff(W, X + 0.6, 1.4, Z - 1.0, sc.wt('rusak'), lt, '#4a4a4a', 70, 0.9);"
   "board(W, 'yr', '1959', [X - 0.3, 3.0, Z - 1.2], pop(sc, lt, 'Sembilan') * out(sc, lt, 'Gede'), { ...NAVY, w: 1.1 });"
   "board(W, 'gm', 'GEDE · MAHAL', [X - 0.3, 3.0, Z - 1.2], pop(sc, lt, 'Gede') * out(sc, lt, 'rusak'), { ...YEL, w: 1.7 }); board(W, 'rs', 'RUSAK DI JALAN 💥', [X - 0.3, 3.0, Z - 1.2], pop(sc, lt, 'rusak'), { ...RED, w: 2.0, font: 'bold 50px Arial' });"
   "W.focus(X, Z, 12); const A = { x: X - 0.4, z: Z - 0.6, y: 0, h: 2.6, size: 4.6, az: 6, el: 10, mm: 45 }, B = { x: X, z: Z - 0.6, y: 0, h: 2.4, size: 3.8, az: 0, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Gede'), null, 3.6);",
 'ide': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0, Z = 6;"
   "W.prop('pc', (L) => L.MG.komputer({ label: 'IBM 1401' }), { pos: [X, 0.02, Z - 1.4] });"
   "W.actor('al', LK.AL, X - 0.9, Z + 0.4, { expr: lt > sc.wt('gelembung') ? 'laugh' : 'thinking', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('dibungkus'), a: 'pointUp' }] }, { h: 1.7, dir: [0.5, 1] });"
   "W.actor('mc', LK.MC, X + 0.9, Z + 0.3, { expr: lt > sc.wt('gelembung') ? 'shock' : 'calm', anim: lt > sc.wt('gelembung') ? 'startle' : 'nod' }, { h: 1.66, dir: [-0.5, 1] });"
   "const u = clamp((lt - sc.wt('gelembung') + 0.1) / 0.45); wrap(W, 'gbI', [X - 0.3, 0.02, Z - 0.9], u <= 0 ? 0.001 : ease(u) * 1.4, 0, 0, 2.0, 1.0);"
   "board(W, 'gk', 'GIMANA KALAU… 💡', [X, 3.0, Z - 1.2], pop(sc, lt, 'kepikiran'), { ...YEL, w: 1.9, font: 'bold 50px Arial' });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z - 0.4, y: 0, h: 2.6, size: 4.4, az: 2, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.0);",
 'laku': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0, Z = 6;"
   "W.prop('pc', (L) => L.MG.komputer({ label: 'IBM 1401' }), { pos: [X, 0.02, Z - 1.4] }); wrap(W, 'gbI', [X - 0.3, 0.02, Z - 0.9], 1.4, 0, 0, 2.0, 1.0);"
   ""
   "W.actor('ibm', LK.IBM, X, Z + 0.5, { expr: 'laugh', anim: [{ t: 0, a: 'thumbsUp' }, { t: sc.wt('IBM'), a: 'clap' }] }, { h: 1.72, dir: [0.5, 1] });"
   "W.actor('al', LK.AL, X - 1.1, Z + 0.2, { expr: 'laugh', anim: 'victory' }, { h: 1.7, dir: [0.4, 1] }); W.actor('mc', LK.MC, X + 1.1, Z + 0.1, { expr: 'laugh', anim: 'cheer' }, { h: 1.66, dir: [-0.4, 1] });"
   "board(W, 'k1', 'KLIEN #1: IBM', [X, 3.0, Z - 1.2], pop(sc, lt, 'Pelanggan') * out(sc, lt, 'Wallpaper'), { ...NAVY, w: 1.9 }); board(W, 'bg', 'BODYGUARD BARANG', [X, 3.0, Z - 1.2], pop(sc, lt, 'bodyguard'), { ...RED, w: 2.1, font: 'bold 48px Arial' });"
   "confetti(W, X, 1.5, Z - 0.5, sc.wt('berhasil'), lt);"
   "W.focus(X, Z, 12); const A = { x: X, z: Z - 0.4, y: 0, h: 2.6, size: 4.4, az: 6, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.0);",
 'sekarang': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0.2, Z = -3;"
   "const its = [['hp', 'HP'], ['gls', 'GELAS'], ['tv', 'TV']]; its.forEach(([k, t], i) => { W.prop('kd' + k, (L) => L.GAG.kardus(t, 'FRAGILE'), { pos: [X - 1.2 + i * 1.2, 0.02, Z - 1.6], rot: [0, (i - 1) * 0.2, 0], scale: pop(sc, lt, i === 0 ? 'HP' : i === 1 ? 'gelas' : 'semua') * 0.5 }); wrap(W, 'wr' + k, [X - 1.2 + i * 1.2, 0.68, Z - 1.25], pop(sc, lt, i === 0 ? 'HP' : i === 1 ? 'gelas' : 'semua') * 0.5, 0, 0, 1.4, 0.8); });"
   "W.actor('kamu', LK.KAMU, X, Z + 0.4, { expr: lt > sc.wt('mainan') ? 'laugh' : 'smile', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('kamu'), a: 'rubHands' }, { t: sc.wt('mainan'), a: 'groove' }] }, { h: 1.5, dir: [0, 1] });"
   "wrap(W, 'wp', [X, 0.5, Z + 0.95], lt > sc.wt('kamu') ? 0.55 : 0.001, plops(sc, lt, sc.wt('mainan'), sc.dur), 0, 1.2, 0.8);"
   "board(W, 'bm', 'BONUS MAINAN 🎁', [X, 2.5, Z - 0.2], pop(sc, lt, 'mainan'), { ...YEL, w: 1.9, font: 'bold 50px Arial' });"
   "W.focus(X, Z, 12); const A = { x: X, z: Z - 0.8, y: 0, h: 2.4, size: 4.4, az: 4, el: 10, mm: 45 }, B = { x: X, z: Z + 0.2, y: 0, h: 2.0, size: 3.0, az: 6, el: 12, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('kamu'), null, 2.8);",
 'akhir': "W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); const X = 0.2, Z = -3;"
   "W.actor('kamu', LK.KAMU, X, Z, { expr: lt > sc.wt('Lanjutin') ? 'laugh' : lt > sc.wt('wallpaper') ? 'shock' : 'smug', anim: [{ t: 0, a: 'rubHands' }, { t: sc.wt('wallpaper'), a: 'startle' }, { t: sc.wt('Lanjutin'), a: 'laughBig' }] }, { h: 1.5, dir: [0.2, 1] });"
   "W.prop('kd', (L) => L.GAG.kardus('PAKET', 'FRAGILE'), { pos: [X + 0.9, 0.02, Z + 0.3], rot: [0, -0.3, 0], scale: 0.45 });"
   "wrap(W, 'wp', [X - 0.1, 0.55, Z + 0.55], 0.5, plops(sc, lt, 0.3, sc.dur), 0, 1.2, 0.8);"
   "wrap(W, 'wall', [-2.05, 0.1, Z - 1.4], lt > sc.wt('wallpaper') ? popT(lt, sc.wt('wallpaper'), 0.4) * 1.6 : 0.001, 0, Math.PI / 2, 2.2, 1.6);"
   "W.actor('al', LK.AL, X - 1.3, Z - 1.6, { expr: 'cry', anim: lt > sc.wt('wallpaper') ? 'slump' : 'idle', walk: false }, { h: 1.7, dir: [0.4, 1] });"
   "board(W, 'wg', 'WALLPAPER GAGAL #1', [X - 0.4, 2.6, Z - 1.2], pop(sc, lt, 'wallpaper') * out(sc, lt, 'Lanjutin'), { ...RED, w: 2.0, font: 'bold 50px Arial', ry: 0.15 }); board(W, 'pp', 'PLOP. 🫧', [X - 0.3, 2.6, Z - 1.2], pop(sc, lt, 'Plop'), { ...YEL, w: 1.4, ry: 0.15 });"
   "W.focus(X, Z, 12); const A = { x: X - 0.5, z: Z - 0.5, y: 0, h: 2.4, size: 4.0, az: 14, el: 10, mm: 45 }, B = { x: X, z: Z, y: 0, h: 1.6, size: 2.6, az: 8, el: 12, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Lanjutin'), null, 2.4);",
}
SFX = """[{ scene: 'hook', at: 0.4, type: 'pops', dur: 3.0, gain: 0.45 }, { scene: 'hook', word: 'tembok', type: 'scratch', gain: 0.55 },
    { scene: 'paket', at: 0.2, type: 'steps', dur: 1.2, gain: 0.35 }, { scene: 'paket', word: 'plop', n: 0, type: 'pop', gain: 0.65 }, { scene: 'paket', word: 'Plop', n: 1, type: 'pop', gain: 0.65 }, { scene: 'paket', word: 'Ngaku', type: 'boing', gain: 0.45 },
    { scene: 'nj', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'nj', word: 'New', type: 'tick', gain: 0.45 }, { scene: 'nj', word: 'kekinian', type: 'chime', gain: 0.5 },
    { scene: 'tirai', word: 'tirai', type: 'whoosh', gain: 0.4 }, { scene: 'tirai', word: 'Dipres', type: 'clang', gain: 0.45 }, { scene: 'tirai', word: 'gelembung', type: 'pops', dur: 1.2, gain: 0.5 },
    { scene: 'gagal', word: 'pindahan', type: 'boing', gain: 0.45 }, { scene: 'gagal', word: 'Zonk', type: 'powerdown', gain: 0.5 },
    { scene: 'kaca', word: 'penghangat', type: 'slideUp', gain: 0.4 }, { scene: 'kaca', word: 'Zonk', type: 'powerdown', gain: 0.5 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'ibm', word: 'IBM', type: 'chime', gain: 0.45 }, { scene: 'ibm', word: 'rusak', type: 'crumble', gain: 0.55 },
    { scene: 'ide', word: 'kepikiran', type: 'chime', gain: 0.5 }, { scene: 'ide', word: 'gelembung', type: 'pops', dur: 1.0, gain: 0.5 },
    { scene: 'laku', word: 'berhasil', type: 'chime', gain: 0.5 }, { scene: 'laku', word: 'bodyguard', type: 'bang', gain: 0.45 },
    { scene: 'sekarang', word: 'HP', type: 'pop', gain: 0.45 }, { scene: 'sekarang', word: 'mainan', type: 'pops', dur: 2.0, gain: 0.5 },
    { scene: 'akhir', word: 'wallpaper', type: 'scratch', gain: 0.45 }, { scene: 'akhir', at: 0.3, type: 'pops', dur: 4.0, gain: 0.35 }, { scene: 'akhir', word: 'Plop', type: 'pop', gain: 0.7 }]"""
MOOD = "{ hook: 'light', paket: 'light', nj: 'calm', tirai: 'light', gagal: 'tense', kaca: 'tense', tamat: 'light', ibm: 'tense', ide: 'calm', laku: 'light', sekarang: 'light', akhir: 'light' }"
