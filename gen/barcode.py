FACTS = """ * Facts: N. Joseph Woodland (Drexel grad student) worked with Bernard Silver on a supermarket's wish for automatic checkout
 * data capture; in winter 1948-49 at his grandparents' place in Miami Beach he drew Morse dots and dashes in the sand
 * with his fingers and extended them into thin and thick lines. Patent filed 1949 (concentric "bull's-eye" code), granted
 * 7 Oct 1952 (US 2,612,994); not practical until lasers/computers. IBM's George Laurer designed the rectangular UPC (1973).
 * First UPC scan at a checkout: 26 June 1974, Marsh Supermarket, Troy, Ohio — a 10-pack of Wrigley's Juicy Fruit gum,
 * now in the Smithsonian National Museum of American History.
 * Sources: NPR / Time / NBC obituaries of Woodland (Dec 2012); Smithsonian NMAH; DC Velocity "A line in the sand"."""
OPTS = "{}"
POST = """{ tags: ['#barcode', '#faktaunik', '#sejarah', '#asalusul', '#belanja'],
      caption: 'Garis-garis barcode yang tiap hari kamu liat di kasir… awalnya digambar pake jari di PASIR PANTAI 🏖️\\n\\nMiami 1948: Joe Woodland narik kode Morse di pasir. Titik jadi garis tipis, strip jadi garis tebel. Barang pertama yang di-scan (1974)? Sebungkus permen karet. Sekarang di museum.\\n\\nKamu ke pantai ngapain? 👇\\n\\n#barcode #faktaunik #sejarah #asalusul #belanja #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#3aa8a0', outfit: 'tee', hair: 'mop', hairColor: '#2a1a14', bottom: '#2a3a5a' },
    JOE: { robe: '#f2e8c8', outfit: 'shirt', hair: 'slick', hairColor: '#3a2a1a', bottom: '#8a6a4a', glasses: true },
    KASIR: { robe: '#d8323a', outfit: 'shirt', hat: 'kerudung', hatColor: '#f4f0e6', bottom: '#2a2a30' },
    ANTRI: [{ robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30', mustache: true }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#2fa86a', outfit: 'tee', hair: 'tuft', bottom: '#2f2f38' }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }],
    MUSEUM: [{ robe: '#4a4a5a', outfit: 'suit', hair: 'side', hairColor: '#d8d0c0', bottom: '#2a2a30', glasses: true }, { robe: '#8a3a5a', outfit: 'dress', hair: 'bob', hairColor: '#2a1a14' }],
  };
  const KX = -0.4, KZ = -11.5, BX = 1.2, BZ = -23, BY = -0.15;
  const toko = (W, lt, set = {}) => { rig(W, 'ksr', (L) => L.M2.kasir(), [KX, 0.02, KZ], 1, Math.PI, set); W.actor('kasir', LK.KASIR, KX - 0.2, KZ + 0.75, { expr: 'smile', ...(set.o || {}) }, { h: 1.55, dir: [0, -1] });
    W.prop('rak', (L) => L.R.rakBotol(3), { pos: [KX + 1.6, 0.02, KZ + 1.5], rot: [0, Math.PI, 0] }); W.prop('rak2', (L) => L.R.rakBotol(7), { pos: [KX - 1.9, 0.02, KZ + 1.5], rot: [0, Math.PI, 0] }); W.prop('krj', (L) => L.R.keranjang('#c8a060'), { pos: [KX + 1.1, 0.02, KZ - 0.7] }); };
  const pantai = (W, lt, tg) => { W.preset('pagi', lt, tg); rame(W, { sun: 4.4 }); W.kite(true);
    const fam = [['b1', LK.ANTRI[2], -3.2, -25, 'wave'], ['b2', LK.ANTRI[1], 4.6, -24.4, 'laughBig'], ['b3', LK.ANTRI[0], -1.8, -21.2, 'fishing'], ['b4', LK.MUSEUM[1], 3.6, -20.6, 'hopJoy']];
    for (const [id, lk, x, z, a] of fam) W.actor(id, lk, x, z, { expr: 'laugh', anim: a }, { h: 1.5, res: 320, step: 12, dir: [x > 0 ? -0.5 : 0.5, -0.6] });
    W.prop('prh', (L) => L.P.perahu('#2a8ad8'), { pos: [-5.5, -0.2, -24.5], rot: [0, 0.6, 0] }); W.prop('pyg', (L) => L.R.kite('#ff6a3a'), { pos: [5.5, 4.5, -18], scale: 0.001 }); };
  const joe = (W, o, x = BX, z = BZ, dir = [0, -1]) => W.actor('joe', LK.JOE, x, z, o, { h: 1.65, dir });
"""
WORLD = {
 'hook': "W.preset('pagi', lt, tg); rame(W); const tt = sc.wt('Tit'); toko(W, lt, { laser: lt > tt - 0.05 && lt < tt + 0.5 ? 1 : 0.15, o: { anim: [{ t: 0, a: 'present' }, { t: tt - 0.3, a: 'nod' }] } });"
   "W.actor('kamu', LK.KAMU, KX - 1.25, KZ - 0.65, { expr: lt > sc.wt('jari') ? 'shock' : 'calm', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('jari'), a: 'startle' }, { t: sc.wt('pantai'), a: 'facepalm' }], hold: lt < sc.wt('jari') ? 'hp' : undefined }, { h: 1.5, dir: [0.7, 0.3] });"
   "rig(W, 'pk', (L) => L.M2.permenKaret(), [KX - 0.75, 0.94, KZ], 0.35, Math.PI, { look: -0.4 });"
   "rig(W, 'bcG', (L) => L.M2.art('barcode', { w: 1.6, h: 1.0, face: true }), [KX + 0.6, 1.7, KZ + 2.0], pop(sc, lt, 'garis', 0.05, 0.3) * 1.0, Math.PI + 0.15, { look: Math.sin(lt * 3) * 0.6, brow: 0.5 });"
   "board(W, 'pp', 'PASIR PANTAI 🏖️', [KX + 0.4, 3.15, KZ + 2.0], pop(sc, lt, 'pasir'), { ...YEL, w: 1.9, ry: Math.PI, font: 'bold 54px Arial' });"
   "hm(W, cam, lt, sc, { who: ['kamu', 'kasir'], size: 'fs', az: 168 }, { who: 'kasir', prop: 'bcG', size: 'fs', az: 178 }, sc.wt('awalnya'));",
 'pantai': "pantai(W, lt, tg); joe(W, { expr: lt > sc.wt('pusing') ? 'worried' : 'calm', anim: [{ t: 0, a: 'handsBack' }, { t: sc.wt('liburan'), a: 'headShake' }, { t: sc.wt('pusing'), a: 'scratchHead' }], sweat: lt > sc.wt('pusing') ? 0.7 : 0 }, BX, BZ, [-0.4, -1]);"
   "board(W, 'mi', 'MIAMI · ±1948', [BX - 0.9, 3.0, BZ + 0.3], pop(sc, lt, 'Miami'), { ...NAVY, w: 1.7, ry: Math.PI });"
   "board(W, 'nl', '❌ LIBURAN', [BX - 0.9, 2.45, BZ + 0.3], pop(sc, lt, 'liburan'), { ...WHT, w: 1.4, ry: Math.PI });"
   "hm(W, cam, lt, sc, { who: 'joe', size: 'ws', az: 196, y: BY }, { who: 'joe', size: 'fs', az: 188, y: BY }, sc.wt('Bukan'));",
 'masalah': "W.preset('pagi', lt, tg); rame(W); toko(W, lt, { laser: 0, o: { expr: lt > sc.wt('pegel') ? 'sleepy' : 'worried', anim: 'typing' } });"
   "for (let i = 0; i < 4; i++) W.actor('a' + i, LK.ANTRI[i], KX - 1.1 - i * 0.35, KZ - 0.9 - i * 0.85, { expr: lt > sc.wt('ngamuk') ? 'angry' : i % 2 ? 'sleepy' : 'worried', anim: lt > sc.wt('ngamuk') ? (i % 2 ? 'angryStomp' : 'callOut') : (i % 2 ? 'tapFoot' : 'checkWatch') }, { h: 1.5 + hsh(i) * 0.12, dir: [0.5, 1] });"
   "board(W, 'b1', 'KETIK HARGA 1-1 ⌨️', [KX, 2.6, KZ + 1.2], pop(sc, lt, 'ngetik') * out(sc, lt, 'Antrean'), { ...WHT, w: 1.9, ry: Math.PI, font: 'bold 48px Arial' });"
   "board(W, 'b2', 'ANTREAN: ∞', [KX - 1.6, 3.2, KZ - 1.6], pop(sc, lt, 'Antrean'), { ...YEL, w: 1.5, ry: Math.PI - 0.3 }); board(W, 'b3', 'PEMBELI NGAMUK 😡', [KX - 1.6, 2.6, KZ - 1.6], pop(sc, lt, 'ngamuk'), { ...RED, w: 1.9, ry: Math.PI - 0.3, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kasir', prop: 'ksr', size: 'fs', az: 190 }, { who: ['kasir', 'a1'], size: 'ws', az: 196 }, sc.wt('Antrean'));",
 'morse': "pantai(W, lt, tg); joe(W, { expr: lt > sc.wt('Morse') ? 'smug' : 'thinking', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('Morse'), a: 'pointUp' }, { t: sc.wt('Titik'), a: 'count' }, { t: sc.wt('WhatsApp'), a: 'laughBig' }] });"
   "rig(W, 'mo', (L) => L.M2.art('morse', { w: 2.2, h: 0.8 }), [BX + 1.4, 2.2, BZ - 0.4], pop(sc, lt, 'Morse'), Math.PI - 0.25);"
   "W.actor('kk', { robe: '#8a7a6a', outfit: 'shirt', hair: 'bald', bottom: '#4a3a2a', beard: true, glasses: true }, BX + 1.5, BZ - 0.6, { expr: 'laugh', anim: 'typing' }, { h: 1.45 * (lt > sc.wt('WhatsApp') ? 1 : 0.001), dir: [-0.4, -1] });"
   "board(W, 'wa', 'WA KAKEK BUYUT 📟', [BX + 1.5, 3.3, BZ - 0.6], pop(sc, lt, 'WhatsApp'), { ...GRN, w: 2.0, ry: Math.PI, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: 'joe', size: 'fs', az: 186, y: BY, toward: [BX + 1.4, BZ - 0.4] }, { who: 'joe', prop: 'mo', size: 'fs', az: 176, y: BY }, sc.wt('Titik'));",
 'pasir': "pantai(W, lt, tg); const k = clamp((lt - sc.wt('colok')) / Math.max(0.5, sc.wt('Kode') - sc.wt('colok')));"
   "joe(W, { expr: lt > sc.wt('Kode') ? 'laugh' : 'determined', anim: lt < sc.wt('Kode') ? 'squat' : 'victory' }, BX - 0.9, BZ + 0.2, [0.5, -1]);"
   "rig(W, 'gp', (L) => L.M2.garisPasir(9), [BX + 0.4, BY + 0.01, BZ - 0.3], 1, 0, { k });"
   "board(W, 'tp', '· = GARIS TIPIS', [BX + 0.4, 2.4, BZ - 1.2], pop(sc, lt, 'tipis') * out(sc, lt, 'Kode'), { ...WHT, w: 1.6, ry: Math.PI, font: 'bold 50px Arial' }); board(W, 'tb', '− = GARIS TEBEL', [BX + 0.4, 2.95, BZ - 1.2], pop(sc, lt, 'tebel') * out(sc, lt, 'Kode'), { ...WHT, w: 1.6, ry: Math.PI, font: 'bold 50px Arial' });"
   "board(W, 'kl', 'KODE GARIS LAHIR 🦀', [BX + 0.2, 2.7, BZ - 1.2], pop(sc, lt, 'Kode'), { ...YEL, w: 2.0, ry: Math.PI, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'joe', prop: 'gp', size: 'fs', az: 205, y: BY }, { who: 'joe', prop: 'gp', size: 'ms', az: 190, y: BY, el: 22 }, sc.wt('Strip'));",
 'bulat': "pantai(W, lt, tg); joe(W, { expr: lt > sc.wt('pake') ? 'cry' : 'proud', anim: [{ t: 0, a: 'present' }, { t: sc.wt('Patennya'), a: 'proud' }, { t: sc.wt('pake'), a: 'slump' }] }, BX - 0.8, BZ + 0.3, [0.6, -1]);"
   "rig(W, 'be', (L) => L.M2.art('bullseye', { w: 1.6, h: 1.6, face: true, legs: 0.4 }), [BX + 0.8, BY, BZ - 0.6], pop(sc, lt, 'bulet'), Math.PI, { look: lt > sc.wt('pake') ? 0.6 : 0, brow: lt > sc.wt('pake') ? -0.8 : 0.5, eyes: lt > sc.wt('pake') ? 0.4 : 0 });"
   "board(W, 'pt', 'PATEN 1952 ✅', [BX - 0.8, 2.6, BZ + 0.1], pop(sc, lt, 'Patennya') * out(sc, lt, 'pake'), { ...NAVY, w: 1.5, ry: Math.PI }); board(W, 'dp', 'DIPAKE: 0', [BX - 0.8, 2.6, BZ + 0.1], pop(sc, lt, 'pake'), { ...RED, w: 1.4, ry: Math.PI });"
   "hd(W, cam, lt, sc, { who: 'joe', prop: 'be', size: 'fs', az: 182, y: BY }, { az: 176 });",
 'tamat': "pantai(W, lt, tg); joe(W, { expr: lt > sc.wt('belum') ? 'shock' : 'cry', anim: lt > sc.wt('belum') ? 'startle' : 'sitSlump', animT0: lt > sc.wt('belum') ? sc.wt('belum') : 0 }, BX, BZ, [0, -1]);"
   "tamat(W, sc, lt, [BX, 2.6, BZ - 0.4], Math.PI);"
   "hd(W, cam, lt, sc, { who: 'joe', size: 'fs', az: 184, y: BY, head: 0.5 }, { size: 'fs' });",
 'laser': "W.preset('pagi', lt, tg); rame(W); toko(W, lt, { laser: lt > sc.wt('laser') ? 1 : 0, o: { expr: lt > sc.wt('kotak') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('laser'), a: 'present' }, { t: sc.wt('kotak'), a: 'thumbsUp' }] } });"
   "rig(W, 'bc', (L) => L.M2.art('bullseye', { w: 1.0, h: 1.0 }), [KX + 1.6, 1.0, KZ + 1.0], out(sc, lt, 'kotak'), Math.PI + 0.2); rig(W, 'bc2', (L) => L.M2.art('barcode', { w: 1.3, h: 0.8, face: true }), [KX + 1.6, 1.0, KZ + 1.0], pop(sc, lt, 'kotak'), Math.PI + 0.2, { look: -0.6, brow: 0.6 });"
   "board(W, 'ls', '1970-AN: LASER 🔴', [KX, 2.6, KZ + 1.4], pop(sc, lt, 'laser'), { ...RED, w: 1.8, ry: Math.PI, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kasir', prop: 'ksr', size: 'fs', az: 186 }, { who: 'kasir', prop: 'bc2', size: 'fs', az: 168 }, sc.wt('kotak'));",
 'permen': "W.preset('pagi', lt, tg); rame(W); const ts = sc.wt('permen'); toko(W, lt, { laser: lt > ts - 0.1 && lt < ts + 0.8 ? 1 : 0.1, o: { expr: lt > sc.wt('biji') ? 'smug' : lt > ts ? 'shock' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: ts - 0.3, a: 'present' }, { t: sc.wt('emas'), a: 'headShake' }] } });"
   "rig(W, 'pk', (L) => L.M2.permenKaret(), [KX - 0.75, 0.95, KZ], popT(lt, ts - 0.2) * (lt > sc.wt('Bukan') ? 0.6 : 0.4), Math.PI, { look: Math.sin(lt * 2) * 0.5, brow: 0.7 });"
   "confetti(W, KX - 0.75, 1.6, KZ, ts, lt, 120);"
   "board(W, 'oh', '26·6·1974 · OHIO', [KX + 0.2, 2.7, KZ + 1.4], pop(sc, lt, 'Ohio'), { ...NAVY, w: 1.9, ry: Math.PI }); board(W, 'sc', 'SCAN #1 = 🍬', [KX + 0.2, 3.3, KZ + 1.4], pop(sc, lt, 'permen'), { ...YEL, w: 1.6, ry: Math.PI });"
   "board(W, 'em', '❌💰 ❌💎', [KX - 1.7, 2.1, KZ + 0.2], pop(sc, lt, 'emas') * out(sc, lt, 'biji'), { ...WHT, w: 1.2, font: 'bold 70px Arial', ry: Math.PI - 0.3 });"
   "hm(W, cam, lt, sc, { who: 'kasir', prop: 'ksr', size: 'fs', az: 182 }, { who: 'kasir', prop: 'ksr', size: 'fs', az: 168, el: 14 }, sc.wt('permen'));",
 'museum': "W.preset('pagi', lt, tg); rame(W); const MX = 0, MZ = -6;"
   "W.prop('ped', (L) => L.L5.meja(0.7, 0.7, 1.0), { pos: [MX, 0.02, MZ] }); rig(W, 'pkm', (L) => L.M2.permenKaret(), [MX, 1.04, MZ], 0.4, 0, { look: 0, brow: 0.9, up: 0.5 });"
   "for (let i = 0; i < 2; i++) W.actor('m' + i, LK.MUSEUM[i], MX + (i ? 1.0 : -1.0), MZ + 0.9, { expr: lt > sc.wt('Serius') ? 'laugh' : 'shock', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('Serius'), a: i ? 'clap' : 'bow' }] }, { h: 1.6, dir: [i ? -0.8 : 0.8, -0.2] });"
   "board(W, 'mu', 'MUSEUM 🏛️ SMITHSONIAN', [MX, 2.65, MZ - 0.4], pop(sc, lt, 'museum'), { ...NAVY, w: 2.3, font: 'bold 48px Georgia, serif' }); board(W, 'sp', 'SAMPAH TERHORMAT 🏆', [MX, 2.1, MZ - 0.4], pop(sc, lt, 'Sampah'), { ...YEL, w: 2.0, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: ['m0', 'm1'], size: 'ws', az: 4 }, { who: ['m0', 'm1'], size: 'fs', az: 0, el: 12 }, sc.wt('Serius'));",
 'akhir': "pantai(W, lt, tg); W.actor('kamu', LK.KAMU, BX, BZ + 0.4, { expr: lt > sc.wt('doang') ? 'smug' : lt > sc.wt('ngapain') ? 'shock' : 'smile', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('ngapain'), a: 'startle' }, { t: sc.wt('Foto'), a: 'hopJoy' }], hold: 'hp' }, { h: 1.5, dir: [0.4, -1] });"
   "rig(W, 'gp', (L) => L.M2.garisPasir(9), [BX + 1.3, BY + 0.01, BZ - 0.6], 1, 0, { k: 1 });"
   "joe(W, { expr: 'laugh', anim: 'squat' }, BX + 1.6, BZ - 1.2, [-0.3, -1]);"
   "board(W, 'mr', 'TIT = MORSE DI PASIR', [BX + 1.2, 2.9, BZ - 1.6], pop(sc, lt, 'Morse') * out(sc, lt, 'ngapain'), { ...WHT, w: 2.1, ry: Math.PI, font: 'bold 46px Arial' });"
   "board(W, 'fs', 'FOTO BUAT STORY 🤳', [BX + 0.5, 2.9, BZ - 1.0], pop(sc, lt, 'Foto'), { ...YEL, w: 2.0, ry: Math.PI, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: ['kamu', 'joe'], size: 'fs', az: 196, y: BY }, { who: 'kamu', size: 'ms', az: 186, y: BY }, sc.wt('ngapain'));",
}
SFX = """[{ scene: 'hook', word: 'Tit', type: 'chime', gain: 0.55 }, { scene: 'hook', word: 'jari', type: 'boing', gain: 0.45 }, { scene: 'hook', word: 'pasir', type: 'pop', gain: 0.5 },
    { scene: 'pantai', word: 'Miami', type: 'whoosh', gain: 0.4 }, { scene: 'pantai', word: 'pusing', type: 'slideDown', gain: 0.4 },
    { scene: 'masalah', word: 'Antrean', type: 'tick', gain: 0.45 }, { scene: 'masalah', word: 'ngamuk', type: 'bang', gain: 0.5 },
    { scene: 'morse', word: 'Titik', type: 'tick', gain: 0.5 }, { scene: 'morse', word: 'WhatsApp', type: 'boing', gain: 0.5 },
    { scene: 'pasir', word: 'colok', type: 'brush', gain: 0.45 }, { scene: 'pasir', word: 'Kode', type: 'chime', gain: 0.55 },
    { scene: 'bulat', word: 'dart', type: 'pop', gain: 0.45 }, { scene: 'bulat', word: 'pake', type: 'slideDown', gain: 0.5 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'laser', word: 'laser', type: 'zip', gain: 0.5 }, { scene: 'laser', word: 'kotak', type: 'pop', gain: 0.45 },
    { scene: 'permen', word: 'permen', type: 'chime', gain: 0.55 }, { scene: 'permen', word: 'biji', type: 'boing', gain: 0.5 },
    { scene: 'museum', word: 'museum', type: 'swell', dur: 1.2, gain: 0.35 }, { scene: 'museum', word: 'Sampah', type: 'pops', dur: 0.8, gain: 0.4 },
    { scene: 'akhir', word: 'ngapain', type: 'whistle', gain: 0.4 }, { scene: 'akhir', word: 'doang', type: 'boing', gain: 0.5 }]"""
MOOD = "{ hook: 'tense', pantai: 'calm', masalah: 'tense', morse: 'light', pasir: 'light', bulat: 'calm', tamat: 'light', laser: 'tense', permen: 'light', museum: 'calm', akhir: 'light' }"
