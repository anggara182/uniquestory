FACTS = """ * Facts: Harald "Bluetooth" Gormsson (Harald Blåtand), king of Denmark c. 958–986, united Danish tribes and extended his
 * rule to Norway (Jelling stone). The origin of the nickname is uncertain; one common theory is a dead, dark-bluish tooth.
 * In 1997 Intel engineer Jim Kardach, reading Frans G. Bengtsson's Viking novel "The Long Ships", proposed "Bluetooth" as a
 * temporary code name for the short-range radio standard uniting PCs and phones (with Ericsson's Sven Mattisson). The
 * planned final name "PAN" (Personal Area Networking) proved hard to trademark/search, so Bluetooth stayed (1998 SIG).
 * The logo is a bind rune merging the Younger Futhark runes Hagall (ᚼ, H) and Bjarkan (ᛒ, B): Harald's initials.
 * Sources: National Geographic; Gizmodo AU; Snopes; Bluetooth SIG "Origin of the name"."""
OPTS = "{}"
POST = """{ tags: ['#bluetooth', '#faktaunik', '#sejarah', '#viking', '#teknologi'],
      caption: 'Tiap kamu nyambungin earphone, kamu manggil nama RAJA VIKING 👑🦷\\n\\nHarald "Bluetooth", raja Denmark abad ke-10, nyatuin suku-suku Denmark sampe Norwegia. Tahun 1997 insinyur Intel pake namanya buat teknologi yang nyambungin HP sama komputer. Logonya? Rune H dan B.\\n\\nHP kamu ke earphone sering ngambek nggak? 👇\\n\\n#bluetooth #faktaunik #sejarah #viking #teknologi #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#5a8ae8', outfit: 'tee', hair: 'bob', hairColor: '#2a1a14', bottom: '#2a2a3a', phones: true, phonesCol: '#f4f4f0' },
    HAR: { robe: '#a8323a', outfit: 'robe', hat: 'emperor', beard: true, hairColor: '#d8a85a', mustache: true, trim: '#e8c84a', bottom: '#5a3a2a' },
    VIK: [{ robe: '#6a5a4a', outfit: 'robe', hair: 'mop', hairColor: '#c88a3a', beard: true, bottom: '#4a3a2a' }, { robe: '#4a5a6a', outfit: 'robe', hair: 'bun', hairColor: '#e8c88a', beard: true, bottom: '#3a3028' }],
    JIM: { robe: '#e8e4dc', outfit: 'shirt', hair: 'side', hairColor: '#4a3a2a', bottom: '#3a3a44', glasses: true, tie: true },
    NOR: [{ robe: '#3a6ab8', outfit: 'robe', hair: 'tuft', hairColor: '#e8d8a8', beard: true }, { robe: '#3a6ab8', outfit: 'dress', hair: 'bun', hairColor: '#e8d8a8' }],
    DEN: [{ robe: '#c8323a', outfit: 'robe', hair: 'mop', hairColor: '#a87a3a', beard: true }, { robe: '#c8323a', outfit: 'dress', hair: 'bob', hairColor: '#a87a3a' }],
  };
  const X = 9.0, Z = 30;
  const city = (W, lt, tg) => { W.era('now'); W.clearEast(); W.preset('jalan', lt, tg); rame(W, { sun: 4.4 }); W.focus(X, Z + 3, 16); };
  const kamu = (W, o, x = X - 0.5, z = Z + 0.3, dir = [0.6, -1]) => W.actor('kamu', LK.KAMU, x, z, o, { h: 1.5, y: 0.2, dir });
  const har = (W, o, x = X + 0.6, z = Z + 0.9, dir = [-0.6, -1]) => W.actor('har', LK.HAR, x, z, o, { h: 1.8, y: 0.2, dir });
  const gigi = (W, key, pos, s, set = {}) => rig(W, key, (L) => L.M2.art('gigi', { w: 1.2, h: 1.3, face: true }), pos, s, Math.PI, set);
  const logo = (W, key, pos, s, set = {}) => rig(W, key, (L) => L.M2.art('bluetooth', { w: 0.9, h: 1.3, face: true }), pos, s, Math.PI, set);
"""
WORLD = {
 'hook': "city(W, lt, tg); kamu(W, { expr: lt > sc.wt('Viking') ? 'shock' : 'smile', anim: [{ t: 0, a: 'groove' }, { t: sc.wt('Viking'), a: 'startle' }], hold: 'hp' });"
   "har(W, { expr: 'smug', anim: [{ t: 0, a: 'proud' }, { t: sc.wt('biru'), a: 'laughBig' }] }, X + 0.7 + (lt > sc.wt('Viking') ? 0 : 60));"
   "gigi(W, 'gg', [X + 1.6, 1.4, Z + 1.8], pop(sc, lt, 'biru', 0.05, 0.3), { look: -0.6, brow: 0.6 });"
   "board(W, 'rv', 'RAJA VIKING 👑', [X + 0.7, 3.0, Z + 1.0], pop(sc, lt, 'Viking'), { ...RED, w: 1.8, ry: Math.PI });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'ms', az: 181 }, { who: ['kamu', 'har'], size: 'fs', az: 179 }, sc.wt('Viking'));",
 'nyambung': "city(W, lt, tg); kamu(W, { expr: lt > sc.wt('biru') ? 'thinking' : 'smile', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('Bluetooth'), a: 'present' }, { t: sc.wt('gigi', 1), a: 'scratchHead' }], hold: lt < sc.wt('Bluetooth') ? 'hp' : undefined }, X, Z + 0.3, [0.3, -1]);"
   "[['earphone', 'HP → 🎧'], ['speaker', 'HP → 🔊'], ['mobil', 'HP → 🚗']].forEach(([w, t], i) => board(W, 'c' + i, t, [X + 1.0, 3.2 - i * 0.5, Z + 1.0], pop(sc, lt, w) * out(sc, lt, 'Bluetooth'), { ...WHT, w: 1.4, h: 0.42, ry: Math.PI }));"
   "logo(W, 'lg', [X + 1.1, 1.2, Z + 1.2], pop(sc, lt, 'Bluetooth'), { look: -0.5, brow: lt > sc.wt('Kenapa') ? 0.8 : 0 });"
   "board(W, 'q', 'GIGI? 🦷  BIRU? 🔵', [X + 0.4, 3.1, Z + 1.0], pop(sc, lt, 'Kenapa'), { ...YEL, w: 2.0, ry: Math.PI });"
   "hd(W, cam, lt, sc, { who: 'kamu', toward: [X + 1.1, Z + 1.2], size: 'fs', az: 182 }, { az: 180 });",
 'raja': "city(W, lt, tg); har(W, { expr: lt > sc.wt('Bluetooth') ? 'laugh' : 'smug', anim: [{ t: 0, a: 'march' }, { t: sc.wt('Harald'), a: 'proud' }, { t: sc.wt('Bluetooth'), a: 'laughBig' }] }, X, Z + 0.6, [0, -1]);"
   "for (let i = 0; i < 2; i++) W.actor('v' + i, LK.VIK[i], X + (i ? 1.0 : -1.0), Z + 1.4, { expr: 'determined', anim: lt > sc.wt('Bluetooth') ? 'cheer' : 'march', animT0: i * 0.3 }, { h: 1.7, y: 0.2, dir: [i ? -0.4 : 0.4, -1] });"
   "board(W, 'dk', 'DENMARK · ABAD 10', [X, 3.3, Z + 1.0], pop(sc, lt, 'Denmark') * out(sc, lt, 'Bluetooth'), { ...NAVY, w: 2.1, ry: Math.PI });"
   "board(W, 'hb', 'HARALD \"BLUETOOTH\"', [X, 3.3, Z + 1.0], pop(sc, lt, 'Bluetooth'), { ...RED, w: 2.3, ry: Math.PI, font: 'bold 52px Arial' });"
   "hm(W, cam, lt, sc, { who: ['v0', 'v1'], size: 'ws', az: 178 }, { who: 'har', size: 'fs', az: 180 }, sc.wt('Harald'));",
 'gigi': "city(W, lt, tg); har(W, { expr: lt > sc.wt('pemutih') ? 'smug' : 'laugh', anim: [{ t: 0, a: 'laughBig' }, { t: sc.wt('teorinya'), a: 'shrug' }, { t: sc.wt('pemutih'), a: 'armsCrossed' }] }, X + 0.3, Z + 0.6, [-0.7, -1]);"
   "gigi(W, 'gg', [X - 0.9, 1.3, Z + 1.4], 1.3, { look: -0.5, brow: lt > sc.wt('mati') ? -0.7 : 0.4, eyes: lt > sc.wt('mati') && lt < sc.wt('Pokoknya') ? 0.6 : 0 });"
   "board(W, 'tp', 'TEORI: GIGI MATI 🦷', [X - 0.4, 3.6, Z + 1.6], pop(sc, lt, 'mati') * out(sc, lt, 'pemutih'), { ...WHT, w: 2.0, ry: Math.PI, font: 'bold 50px Arial' });"
   "board(W, 'pm', 'PEMUTIH: ❌', [X - 0.4, 3.6, Z + 1.6], pop(sc, lt, 'pemutih'), { ...RED, w: 1.6, ry: Math.PI });"
   "hd(W, cam, lt, sc, { who: 'har', prop: 'gg', size: 'fs', az: 181 }, { az: 179 });",
 'satu': "city(W, lt, tg); har(W, { expr: 'proud', anim: [{ t: 0, a: 'present' }, { t: sc.wt('Norwegia'), a: 'waveBoth' }, { t: sc.wt('nyambungin'), a: 'victory' }] }, X, Z + 0.8, [0, -1]);"
   "for (let i = 0; i < 2; i++) { W.actor('d' + i, LK.DEN[i], X - 1.3 - i * 0.6, Z + 1.3 + i * 0.5, { expr: 'smile', anim: lt > sc.wt('nyambungin') ? 'cheer' : 'nod' }, { h: 1.6, y: 0.2, dir: [0.6, -1] }); W.actor('n' + i, LK.NOR[i], X + 1.3 + i * 0.6, Z + 1.3 + i * 0.5, { expr: 'smile', anim: lt > sc.wt('nyambungin') ? 'cheer' : 'idle' }, { h: 1.6 * (lt > sc.wt('Norwegia') ? 1 : 1), dir: [-0.6, -1] }); }"
   "board(W, 'dn', 'DENMARK', [X - 1.5, 2.5, Z + 1.6], pop(sc, lt, 'Denmark'), { ...RED, w: 1.3, ry: Math.PI }); board(W, 'nr', 'NORWEGIA', [X + 1.5, 2.5, Z + 1.6], pop(sc, lt, 'Norwegia'), { ...NAVY, w: 1.4, ry: Math.PI });"
   "board(W, 'tk', 'RAJA TUKANG NYAMBUNGIN 🔗', [X, 3.3, Z + 1.2], pop(sc, lt, 'nyambungin'), { ...YEL, w: 2.6, ry: Math.PI, font: 'bold 44px Arial' });"
   "hm(W, cam, lt, sc, { who: ['d0', 'har'], size: 'fs', az: 179 }, { who: ['d0', 'n0'], size: 'fs', az: 177 }, sc.wt('Norwegia'));",
 'intel': "city(W, lt, tg); W.actor('jim', LK.JIM, X - 0.2, Z + 0.4, { expr: lt > sc.wt('pusing') ? 'worried' : 'calm', anim: [{ t: 0, a: 'read' }, { t: sc.wt('pusing'), a: 'scratchHead' }], hold: lt < sc.wt('pusing') ? 'paper' : undefined, sweat: lt > sc.wt('pusing') ? 0.6 : 0 }, { h: 1.7, y: 0.2, dir: [0.6, -1] });"
   "board(W, 'yr', '1997 · INTEL', [X + 0.9, 3.2, Z + 1.0], pop(sc, lt, 'Seribu') * out(sc, lt, 'novel'), { ...NAVY, w: 1.7, ry: Math.PI }); board(W, 'nv', 'NOVEL VIKING 📖', [X + 0.9, 3.2, Z + 1.0], pop(sc, lt, 'novel') * out(sc, lt, 'pusing'), { ...WHT, w: 1.8, ry: Math.PI });"
   "board(W, 'q', '📱 + 💻 = ???', [X + 0.9, 3.2, Z + 1.0], pop(sc, lt, 'pusing'), { ...YEL, w: 1.8, ry: Math.PI });"
   "W.prop('pc', (L) => L.MG.komputer({ label: 'PC 1997' }), { pos: [X + 1.6, 0.02, Z + 1.6], rot: [0, Math.PI - 0.3, 0], scale: pop(sc, lt, 'komputer') * 0.6 });"
   "hm(W, cam, lt, sc, { who: 'jim', size: 'fs', az: 181 }, { who: 'jim', toward: [X + 1.6, Z + 1.6], size: 'ms', az: 180 }, sc.wt('pusing'));",
 'klik': "city(W, lt, tg); W.actor('jim', LK.JIM, X - 0.5, Z + 0.4, { expr: 'laugh', anim: [{ t: 0, a: 'pointUp' }, { t: sc.wt('Namanya'), a: 'present' }, { t: sc.wt('sementara'), a: 'shrug' }] }, { h: 1.7, y: 0.2, dir: [0.6, -1] });"
   "har(W, { expr: 'smug', anim: lt > sc.wt('Namanya') ? 'proud' : 'nod' }, X + 0.8, Z + 1.0, [-0.5, -1]); logo(W, 'lg', [X + 0.2, 2.3, Z + 1.3], pop(sc, lt, 'Namanya'), { look: 0, brow: 0.6 });"
   "board(W, 'ns', 'NAMA SEMENTARA ⏳', [X + 0.2, 3.5, Z + 1.3], pop(sc, lt, 'sementara'), { ...WHT, w: 2.0, ry: Math.PI, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: ['jim', 'har'], size: 'fs', az: 179 }, { who: ['jim', 'har'], size: 'fs', az: 181, lift: 0.3 }, sc.wt('Namanya'));",
 'tamat': "city(W, lt, tg); W.actor('jim', LK.JIM, X, Z + 0.4, { expr: lt > sc.wt('belum') ? 'shock' : 'smug', anim: lt > sc.wt('belum') ? 'startle' : 'proud', animT0: lt > sc.wt('belum') ? sc.wt('belum') : 0 }, { h: 1.7, y: 0.2, dir: [0, -1] });"
   "tamat(W, sc, lt, [X, 2.8, Z + 0.9], Math.PI);"
   "hd(W, cam, lt, sc, { who: 'jim', size: 'fs', az: 180, head: 0.45 }, { az: 179 });",
 'ganti': "city(W, lt, tg); const pan = lt > sc.wt('dicari'); board(W, 'pn', pan ? 'PAN ❌ SUSAH DICARI' : 'PAN?', [X - 0.3, 3.0, Z + 1.0], pop(sc, lt, 'PAN'), { ...(pan ? RED : WHT), w: pan ? 2.2 : 1.1, ry: Math.PI, font: 'bold 50px Arial' });"
   "W.actor('jim', LK.JIM, X - 0.6, Z + 0.4, { expr: pan ? 'worried' : 'calm', anim: pan ? 'facepalm' : 'explain' }, { h: 1.7, y: 0.2, dir: [0.6, -1] });"
   "har(W, { expr: lt > sc.wt('menang') ? 'laugh' : 'smug', anim: lt > sc.wt('menang') ? 'victory' : 'armsCrossed' }, X + 0.8, Z + 1.0, [-0.5, -1]);"
   "board(W, 'mn', 'VIKING MENANG 🏆', [X + 0.8, 3.6, Z + 1.2], pop(sc, lt, 'menang'), { ...YEL, w: 1.9, ry: Math.PI }); confetti(W, X + 0.8, 2.2, Z + 1.0, sc.wt('menang'), lt);"
   "hm(W, cam, lt, sc, { who: 'jim', toward: [X - 0.3, Z + 1.0], size: 'fs', az: 181 }, { who: ['jim', 'har'], size: 'fs', az: 179 }, sc.wt('Akhirnya'));",
 'logo': "city(W, lt, tg); rig(W, 'rn', (L) => L.M2.art('runes', { w: 1.6, h: 1.2, legs: 0.5 }), [X - 0.5, 0.02, Z + 1.4], pop(sc, lt, 'rune'), Math.PI + 0.15);"
   "logo(W, 'lg', [X + 0.9, 1.3, Z + 1.3], pop(sc, lt, 'Ditumpuk') * 1.1, { look: -0.4, brow: 0.6 });"
   "har(W, { expr: 'proud', anim: [{ t: 0, a: 'headShake' }, { t: sc.wt('rune'), a: 'point' }, { t: sc.wt('Inisial'), a: 'proud' }] }, X + 0.3, Z + 0.4, [-0.6, -1]);"
   "board(W, 'pt', '⚡ PETIR? ❌', [X + 0.3, 3.3, Z + 1.0], pop(sc, lt, 'petir') * out(sc, lt, 'rune'), { ...WHT, w: 1.6, ry: Math.PI }); board(W, 'hb', 'ᚼ H + ᛒ B', [X + 0.3, 3.3, Z + 1.0], pop(sc, lt, 'rune'), { ...NAVY, w: 1.6, ry: Math.PI, font: 'bold 60px Arial' });"
   "hm(W, cam, lt, sc, { who: 'har', prop: 'rn', size: 'fs', az: 180 }, { who: 'har', prop: 'lg', size: 'fs', az: 178 }, sc.wt('Ditumpuk'));",
 'akhir': "city(W, lt, tg); kamu(W, { expr: lt > sc.wt('ngambek') ? 'angry' : lt > sc.wt('inget') ? 'shock' : 'angry', anim: lt < sc.wt('inget') ? 'angryStomp' : lt < sc.wt('ngambek') ? 'startle' : 'facepalm', hold: 'hp' }, X - 0.4, Z + 0.3, [0.6, -1]);"
   "har(W, { expr: 'laugh', anim: lt > sc.wt('ngambek') ? 'laughBig' : 'proud' }, X + 0.8, Z + 1.0, [-0.5, -1]);"
   "board(W, 'k1', 'NYATUIN KERAJAAN ✅', [X + 0.8, 3.4, Z + 1.2], pop(sc, lt, 'kerajaan'), { ...GRN, w: 2.1, ry: Math.PI, font: 'bold 48px Arial' }); board(W, 'k2', 'HP 🔗 🎧 = ❌', [X - 0.3, 2.8, Z + 0.9], pop(sc, lt, 'ngambek'), { ...RED, w: 1.6, ry: Math.PI });"
   "hm(W, cam, lt, sc, { who: 'kamu', toward: [X + 0.8, Z + 1.0], size: 'ms', az: 181 }, { who: ['kamu', 'har'], size: 'fs', az: 179 }, sc.wt('inget'));",
}
SFX = """[{ scene: 'hook', at: 0.1, type: 'chime', gain: 0.35 }, { scene: 'hook', word: 'Viking', type: 'gong', gain: 0.5 }, { scene: 'hook', word: 'biru', type: 'boing', gain: 0.5 },
    { scene: 'nyambung', word: 'earphone', type: 'click', gain: 0.45 }, { scene: 'nyambung', word: 'speaker', type: 'click', gain: 0.45 }, { scene: 'nyambung', word: 'mobil', type: 'click', gain: 0.45 }, { scene: 'nyambung', word: 'Kenapa', type: 'pop', gain: 0.45 },
    { scene: 'raja', word: 'Denmark', type: 'whoosh', gain: 0.4 }, { scene: 'raja', word: 'Bluetooth', type: 'chime', gain: 0.5 },
    { scene: 'gigi', word: 'mati', type: 'slideDown', gain: 0.45 }, { scene: 'gigi', word: 'pemutih', type: 'boing', gain: 0.5 },
    { scene: 'satu', word: 'Norwegia', type: 'pop', gain: 0.45 }, { scene: 'satu', word: 'nyambungin', type: 'chime', gain: 0.5 },
    { scene: 'intel', word: 'Seribu', type: 'whoosh', gain: 0.4 }, { scene: 'intel', word: 'pusing', type: 'slideDown', gain: 0.4 },
    { scene: 'klik', word: 'Klik', type: 'click', gain: 0.55 }, { scene: 'klik', word: 'Namanya', type: 'chime', gain: 0.5 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'ganti', word: 'dicari', type: 'scratch', gain: 0.45 }, { scene: 'ganti', word: 'menang', type: 'pops', dur: 0.8, gain: 0.45 },
    { scene: 'logo', word: 'petir', type: 'zip', gain: 0.4 }, { scene: 'logo', word: 'rune', type: 'pop', gain: 0.45 }, { scene: 'logo', word: 'Ditumpuk', type: 'chime', gain: 0.5 },
    { scene: 'akhir', word: 'inget', type: 'whistle', gain: 0.4 }, { scene: 'akhir', word: 'ngambek', type: 'boing', gain: 0.5 }]"""
MOOD = "{ hook: 'tense', nyambung: 'light', raja: 'action', gigi: 'light', satu: 'action', intel: 'calm', klik: 'light', tamat: 'light', ganti: 'tense', logo: 'calm', akhir: 'light' }"
