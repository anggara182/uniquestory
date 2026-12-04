FACTS = """ * Facts: Jacob Davis, a tailor in Reno, Nevada, began riveting the stress points of work trousers with copper rivets
 * around 1870–71 after a customer kept tearing his pockets. He couldn't afford the $68 patent fee, so in 1872 he wrote
 * to his denim supplier Levi Strauss in San Francisco, proposing to share the patent if Levi paid. US Patent No. 139,121
 * was granted on 20 May 1873 to Davis and Levi Strauss & Co. — the birth of blue jeans. The small front pocket was a
 * watch pocket (pocket watches); it has stayed on jeans for 150 years, and the copper rivets are still there.
 * Sources: Levi Strauss & Co. history ("The watch pocket", "Jacob Davis"); National Archives; Smithsonian."""
OPTS = "{}"
POST = """{ tags: ['#jeans', '#faktaunik', '#sejarah', '#fashion', '#levis'],
      caption: 'Kantong mini di jeans kamu… bukan buat koin, bukan buat flashdisk 👖⌚\\n\\n1870-an, Reno: penjahit Jacob Davis masang paku keling tembaga di sudut kantong biar celana kerja nggak robek. Nggak punya $68 buat paten, dia ngajak Levi Strauss. Paten keluar 20 Mei 1873. Kantong kecilnya? Buat JAM SAKU.\\n\\nKantong mini kamu isinya apa sekarang? 👇\\n\\n#jeans #faktaunik #sejarah #fashion #levis #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#e8823a', outfit: 'tee', hat: 'helm', bottom: '#3a5a8a' },
    JD: { robe: '#e8dcc0', outfit: 'shirt', hair: 'side', hairColor: '#3a2a1a', beard: true, glasses: true, bottom: '#2a3a5a' },
    LS: { robe: '#2a2a34', outfit: 'suit', hat: 'tophat', bottom: '#2a2a34', beard: true, hairColor: '#3a2a1a', tie: true },
    MIN: { robe: '#8a5a3a', outfit: 'shirt', hat: 'worker', bottom: '#5a4a3a', stubble: true },
    CW: [{ robe: '#5a4a3a', outfit: 'suit', hat: 'bowler', bottom: '#3a3028', mustache: true, mustacheColor: '#3a2a1a' }, { robe: '#3a4a5a', outfit: 'shirt', hat: 'worker', bottom: '#2a2a30', stubble: true }, { robe: '#4a3a2a', outfit: 'suit', hat: 'tophat', bottom: '#2a2a30', glasses: true }, { robe: '#7a2a3a', outfit: 'dress', hat: 'bonnet' }],
  };
  const JX = 300, KB = { x: JX - 9.2 - hsh(9) * 0.4, z: 0.9 + 3 * 1.25 };
  const kamu = (W, lt, o = {}) => W.actor('kamu', LK.KAMU, KB.x - 0.15, KB.z, { noLegs: true, hold: 'hp', armR: 1.5, armL: 0.9, look: 0.3, ...o }, { h: 1.5, y: 0.6, res: 640, dir: [0.4, 1] });
  const JP = { x: KB.x + 1.4, z: KB.z - 1.6 };   // giant jeans next to the rider at the light
  const jeansG = (W, pos, s, watch = 0, ry = 0) => { const m = W.prop('jg', (L) => L.MG.jeans(), { pos, rot: [0, ry, 0], scale: s }); if (m.userData.set) m.userData.set({ watch }); return m; };
  const jkt = (W, lt, tg, n) => { W.preset('jkt', lt, tg, { skip: [3] }); W.lampu({ r: 1, n }); W.focus(JX - 8, 3, 16); };
  const SX = -4, SZ = 6.6, PX = 14, PZ = -6.4;
  const reno = (W, lt, tg) => { W.speed(0.8); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(true, false);
    board(W, 'tl', 'J. DAVIS · TAILOR', [SX, 4.3, 8.45], 1, { ...NAVY, w: 2.2, ry: Math.PI, font: 'bold 48px Georgia, serif' }); W.focus(SX, SZ, 14); };
  const jd = (W, o, dir = [0.3, -1]) => W.actor('jd', LK.JD, SX - 0.4, SZ + 0.2, { expr: 'calm', ...o }, { h: 1.66, dir });
"""
WORLD = {
 'hook': "jkt(W, lt, tg, 30 - Math.floor(lt * 1.2));"
   "kamu(W, lt, { expr: lt > sc.wt('flashdisk') ? 'shock' : 'calm' });"
   "jeansG(W, [JP.x, 0.03, JP.z], pop(sc, lt, 'Kantong', 0.1, 0.35) * 2.6, 0, -0.35);"
   "W.prop('kn', (L) => L.MG.koin(6), { pos: [JP.x - 0.9, 0.03, JP.z + 0.6], scale: pop(sc, lt, 'koin') * 2.0 });"
   "board(W, 'b1', 'BUKAN BUAT KOIN ❌', [JP.x, 3.5, JP.z - 0.1], pop(sc, lt, 'koin') * out(sc, lt, 'flashdisk'), { ...WHT, w: 2.0, ry: -0.35, font: 'bold 48px Arial' });"
   "board(W, 'b2', 'BUKAN FLASHDISK ❌', [JP.x, 3.5, JP.z - 0.1], pop(sc, lt, 'flashdisk'), { ...RED, w: 2.0, ry: -0.35, font: 'bold 48px Arial' });"
   "const A = { x: KB.x + 0.7, z: KB.z - 0.8, y: 0, h: 3.2, size: 3.6, az: -30, el: 10, mm: 45 }; W.cam(cam, [W.shot({ t: 0, ...A, size: 3.0 }), W.shot({ t: sc.dur, ...A, size: 4.0 })], lt);",
 'tebak': "jkt(W, lt, tg, 25 - Math.floor(lt * 1.2));"
   "kamu(W, lt, { expr: lt > sc.wt('jam') ? 'shock' : 'thinking', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('jam'), a: 'startle' }] });"
   "const wk = clamp((lt - sc.wt('jam') + 0.1) / 0.5); jeansG(W, [JP.x, 0.03, JP.z], 2.6, ease(wk), -0.35);"
   "[['Permen', 'PERMEN? ❌'], ['Kunci', 'KUNCI MOTOR? ❌'], ['Struk', 'STRUK? ❌']].forEach(([w, t], i) => board(W, 'q' + i, t, [JP.x + 0.4 + i * 0.05, 3.6 - i * 0.5, JP.z - 0.1], pop(sc, lt, w) * out(sc, lt, 'jam'), { ...WHT, w: 1.8, ry: -0.35, font: 'bold 50px Arial' }));"
   "board(W, 'js', 'JAM SAKU ⌚', [JP.x, 3.5, JP.z - 0.1], pop(sc, lt, 'jam'), { ...GRN, w: 1.6, ry: -0.35 });"
   "const A = { x: KB.x + 0.8, z: KB.z - 0.9, y: 0, h: 3.6, size: 4.4, az: -26, el: 10, mm: 45 }, B = { x: JP.x, z: JP.z, y: 1.4, h: 1.6, size: 2.6, az: -22, el: 8, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('jam'), null, 2.6);",
 'reno': "reno(W, lt, tg);"
   "jd(W, { expr: lt > sc.wt('robek') ? 'worried' : 'smile', anim: [{ t: 0, a: 'write' }, { t: sc.wt('Jacob'), a: 'wave' }, { t: sc.wt('komplain'), a: 'nervous' }] });"
   "W.actor('min', LK.MIN, SX + 0.8, SZ + 0.3, { expr: lt > sc.wt('komplain') ? 'angry' : 'frown', anim: [{ t: 0, a: 'walk' }, { t: sc.wt('komplain'), a: 'angryStomp' }, { t: sc.wt('robek'), a: 'point' }] }, { h: 1.72, dir: [-0.5, -1] });"
   "jeansG(W, [SX + 1.9, 0.03, SZ + 1.0], pop(sc, lt, 'celana') * 1.4, 0, Math.PI - 0.3);"
   "board(W, 'rn', 'RENO · 1870', [SX - 0.2, 2.6, SZ - 0.3], pop(sc, lt, 'Amerika') * out(sc, lt, 'Jacob'), { ...NAVY, w: 1.6, ry: Math.PI });"
   "board(W, 'jn', 'JACOB DAVIS · PENJAHIT', [SX - 0.2, 2.6, SZ - 0.3], pop(sc, lt, 'Jacob') * out(sc, lt, 'robek'), { ...WHT, w: 2.1, ry: Math.PI, font: 'bold 42px Arial' });"
   "board(W, 'rb', 'ROBEK TERUS 😤', [SX - 0.2, 2.6, SZ - 0.3], pop(sc, lt, 'robek'), { ...RED, w: 1.8, ry: Math.PI, font: 'bold 50px Arial' });"
   "const A = { x: SX + 0.2, z: SZ + 0.2, y: 0, h: 2.4, size: 5.6, az: 175, el: 10, mm: 45, lift: 0.5 }, B = { x: SX + 0.2, z: SZ + 0.3, y: 0, h: 2.4, size: 3.6, az: 188, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Jacob'), null, 3.4);",
 'paku': "reno(W, lt, tg);"
   "jd(W, { expr: lt > sc.wt('jembatan') ? 'laugh' : 'determined', anim: [{ t: 0, a: 'pointUp' }, { t: sc.wt('dipaku'), a: 'hammer' }, { t: sc.wt('jembatan'), a: 'victory' }] }, [0.6, -0.6]);"
   "jeansG(W, [SX + 1.2, 0.03, SZ + 0.7], 1.8, 0, Math.PI - 0.2);"
   "if (lt > sc.wt('dipaku')) W.fx((fx, t, hh) => { for (let i = 0; i < 30; i++) { const q = (t * 3 + hh(i)) % 1; fx.put(SX + 0.6 + (hh(i * 3) - 0.5) * q * 0.8, 1.7 + q * 0.5 - q * q, SZ + 0.4, 0.03, 1 - q, '#ffd166'); } });"
   "W.prop('jbt', (L) => L.R.papan('🌉', { w: 0.9, h: 0.7, posts: false, bg: '#f4f2ea', fg: '#1a1a20', font: 'bold 120px Arial' }), { pos: [SX + 1.6, 1.4, SZ + 0.0], rot: [0, Math.PI, 0], scale: pop(sc, lt, 'jembatan') });"
   "board(W, 'kt', 'KELING TEMBAGA 🔩', [SX + 0.2, 2.75, SZ - 0.2], pop(sc, lt, 'tembaga') * out(sc, lt, 'jembatan'), { ...YEL, w: 1.9, ry: Math.PI, font: 'bold 48px Arial' });"
   "board(W, 'rk', 'DIRAKIT KAYAK JEMBATAN', [SX + 0.2, 2.75, SZ - 0.2], pop(sc, lt, 'jembatan'), { ...NAVY, w: 2.1, ry: Math.PI, font: 'bold 40px Arial' });"
   "const A = { x: SX + 0.3, z: SZ + 0.3, y: 0, h: 2.4, size: 3.4, az: 182, el: 10, mm: 50 }; hold(W, cam, lt, sc, A, 3.0);",
 'duit': "reno(W, lt, tg);"
   "jd(W, { expr: lt > sc.wt('punya') ? 'cry' : lt > sc.wt('Masalahnya') ? 'worried' : 'smile', anim: [{ t: 0, a: 'thumbsUp' }, { t: sc.wt('Masalahnya'), a: 'nervous' }, { t: sc.wt('punya'), a: 'shrug' }] }, [0.2, -1]);"
   "jeansG(W, [SX + 1.2, 0.03, SZ + 0.8], 1.8, 0, Math.PI - 0.2);"
   "board(W, 'pt', 'BIAYA PATEN: $68', [SX - 0.3, 2.6, SZ - 0.3], pop(sc, lt, 'paten') * out(sc, lt, 'punya'), { ...YEL, w: 1.9, ry: Math.PI, font: 'bold 50px Arial' });"
   "board(W, 'dk', 'DOMPET: $0 🕸️', [SX - 0.3, 2.6, SZ - 0.3], pop(sc, lt, 'punya'), { ...RED, w: 1.7, ry: Math.PI });"
   "const A = { x: SX - 0.1, z: SZ + 0.3, y: 0, h: 2.4, size: 3.0, az: 186, el: 10, mm: 50 }; hold(W, cam, lt, sc, A, 2.7);",
 'levi': "W.halt(true); W.lanes(false, true); W.preset('jalan', lt, tg, { n: 12 }); W.sigShow(false); W.focus(PX, PZ, 14);"
   "W.actor('ls', LK.LS, PX, PZ, { expr: lt > sc.wt('dua') ? 'laugh' : 'smile', hold: lt < sc.wt('Bayarin') ? 'paper' : undefined, armR: 1.2, anim: [{ t: 0, a: 'read' }, { t: sc.wt('Bayarin'), a: 'rubHands' }, { t: sc.wt('dua'), a: 'thumbsUp' }] }, { h: 1.74, dir: [0, 1] });"
   "W.prop('kain', (L) => L.Q.gerobak('#2a4a8a', 'DENIM'), { pos: [PX + 1.6, 0.03, PZ - 0.3], rot: [0, -0.4, 0] });"
   "board(W, 'sf', 'SAN FRANCISCO', [PX, 2.7, PZ + 0.3], pop(sc, lt, 'San') * out(sc, lt, 'Strauss'), { ...NAVY, w: 1.9, font: 'bold 50px Georgia, serif' });"
   "board(W, 'lv', 'LEVI STRAUSS', [PX, 2.7, PZ + 0.3], pop(sc, lt, 'Strauss') * out(sc, lt, 'dua'), { ...WHT, w: 1.7 }); board(W, 'bd', 'BAGI DUA 🤝', [PX, 2.7, PZ + 0.3], pop(sc, lt, 'dua'), { ...GRN, w: 1.5 });"
   "for (let i = 0; i < 2; i++) W.actor('c' + i, LK.CW[i + 2], PX + (i ? 1.6 : -1.7), PZ + 0.5, { expr: 'smile', anim: i ? 'nod' : 'read' }, { h: 1.66, dir: [0, 1] });"
   "const A = { x: PX, z: PZ, y: 0, h: 2.6, size: 3.6, az: 0, el: 10, mm: 50 }; hold(W, cam, lt, sc, A, 3.1);",
 'paten': "reno(W, lt, tg);"
   "W.prop('ptn', (L) => L.MG.paten(), { pos: [SX + 0.4, 0.03, SZ + 0.8], rot: [0, Math.PI, 0], scale: pop(sc, lt, 'Patennya') * 1.2 });"
   "jd(W, { expr: 'laugh', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Patennya'), a: 'cheer' }] }, [0.4, -1]);"
   "W.actor('ls', LK.LS, SX + 1.4, SZ + 0.3, { expr: 'laugh', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Patennya'), a: 'victory' }] }, { h: 1.74, dir: [-0.4, -1] });"
   "confetti(W, SX + 0.4, 1.8, SZ + 0.2, sc.wt('Patennya'), lt, 160);"
   "board(W, 'tg', '20 MEI 1873', [SX + 0.4, 2.75, SZ - 0.2], pop(sc, lt, 'Dua') * out(sc, lt, 'jeans'), { ...NAVY, w: 1.6, ry: Math.PI });"
   "board(W, 'jns', 'JEANS 👖', [SX + 0.4, 2.75, SZ - 0.2], pop(sc, lt, 'jeans'), { ...YEL, w: 1.5, ry: Math.PI });"
   "const A = { x: SX + 0.4, z: SZ + 0.4, y: 0, h: 2.4, size: 3.8, az: 180, el: 10, mm: 50 }; hold(W, cam, lt, sc, A, 3.4);",
 'tamat': "reno(W, lt, tg);"
   "jd(W, { expr: lt > sc.wt('belum') ? 'shock' : 'laugh', anim: lt > sc.wt('belum') ? 'startle' : 'bow', animT0: lt > sc.wt('belum') ? sc.wt('belum') : 0 }, [0.4, -1]);"
   "W.actor('ls', LK.LS, SX + 1.4, SZ + 0.3, { expr: lt > sc.wt('belum') ? 'shock' : 'laugh', anim: lt > sc.wt('belum') ? 'lookAround' : 'clap' }, { h: 1.74, dir: [-0.4, -1] });"
   "tamat(W, sc, lt, [SX + 0.5, 2.5, SZ - 0.3], Math.PI);"
   "board(W, 'mn', 'KANTONG KECILNYA MANA?', [SX + 0.5, 2.5, SZ - 0.35], pop(sc, lt, 'mana'), { ...RED, w: 2.1, ry: Math.PI, font: 'bold 40px Arial' });"
   "const A = { x: SX + 0.5, z: SZ + 0.3, y: 0, h: 2.4, size: 3.8, az: 180, el: 10, mm: 50 }; hold(W, cam, lt, sc, A, 3.4);",
 'jamsaku': "reno(W, lt, tg);"
   "for (let i = 0; i < 3; i++) W.actor('cw' + i, LK.CW[i], SX - 1.2 + i * 1.2, SZ + 0.3 + (i % 2) * 0.4, { expr: 'smug', anim: i === 1 ? 'proud' : ['read', 'nod'][i ? 1 : 0] }, { h: 1.68, dir: [0, -1] });"
   "W.prop('wt', (L) => L.WK.arloji({ r: 0.35 }), { pos: [SX + 0.0, 2.1, SZ - 0.1], rot: [0, Math.PI, Math.sin(lt * 3) * 0.25], scale: pop(sc, lt, 'jam', 0.05, 0.25, 0) });"
   "const wk = clamp((lt - sc.wt('Kantong', 0) + 0.2) / 0.5); jeansG(W, [SX + 2.0, 0.03, SZ + 0.8], 1.6, ease(wk), Math.PI - 0.3);"
   "board(W, 'kj', 'KANTONG JAM ⌚', [SX + 0.2, 2.85, SZ - 0.3], pop(sc, lt, 'Kantong'), { ...GRN, w: 1.8, ry: Math.PI });"
   "const A = { x: SX + 0.3, z: SZ + 0.3, y: 0, h: 2.6, size: 4.2, az: 180, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.8);",
 'hilang': "jkt(W, lt, tg, 20 - Math.floor(lt));"
   "kamu(W, lt, { expr: lt > sc.wt('hapus') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('Kantongnya'), a: 'shrug' }] });"
   "jeansG(W, [JP.x, 0.03, JP.z], 2.6, 0, -0.35);"
   "[['punah', '⌚ PUNAH'], ['tangan', '→ JAM TANGAN'], ['HP', '→ HP 📱']].forEach(([w, t], i) => board(W, 'h' + i, t, [JP.x - 0.1, 3.7 - i * 0.5, JP.z - 0.1], pop(sc, lt, w) * out(sc, lt, 'Tetep'), { ...WHT, w: 1.6, ry: -0.35, font: 'bold 50px Arial' }));"
   "board(W, 'ht', 'MASIH ADA: 100+ TAHUN', [JP.x, 3.6, JP.z - 0.1], pop(sc, lt, 'Tetep') * out(sc, lt, 'berani'), { ...YEL, w: 2.0, ry: -0.35, font: 'bold 44px Arial' });"
   "board(W, 'hp', 'NGGAK ADA YANG HAPUS', [JP.x, 3.6, JP.z - 0.1], pop(sc, lt, 'berani'), { ...RED, w: 2.0, ry: -0.35, font: 'bold 44px Arial' });"
   "const A = { x: KB.x + 0.8, z: KB.z - 0.9, y: 0, h: 3.6, size: 4.4, az: -26, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.0);",
 'keling': "jkt(W, lt, tg, 12 - Math.floor(lt));"
   "kamu(W, lt, { expr: lt > sc.wt('dolar') ? 'laugh' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('dolar'), a: 'laughBig' }] });"
   "jeansG(W, [JP.x, 0.03, JP.z], 2.6, 0, -0.35);"
   ""
   "board(W, 'jdk', 'WARISAN JACOB · $68', [JP.x, 3.6, JP.z - 0.1], pop(sc, lt, 'Peninggalan'), { ...NAVY, w: 2.0, ry: -0.35, font: 'bold 44px Arial' });"
   "const A = { x: JP.x, z: JP.z, y: 2.0, h: 1.6, size: 2.4, az: -22, el: 8, mm: 50 }, B = { x: KB.x + 0.8, z: KB.z - 0.9, y: 0, h: 3.6, size: 4.4, az: -26, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Peninggalan'), null, 4.4);",
 'akhir': "jkt(W, lt, tg, 5 - Math.floor(lt * 0.7));"
   "kamu(W, lt, { expr: lt > sc.wt('kosong') ? 'cry' : 'smug', anim: [{ t: 0, a: 'shrug' }, { t: sc.wt('kosong'), a: 'slump' }] });"
   "jeansG(W, [JP.x, 0.03, JP.z], 2.6, 0, -0.35);"
   "board(W, 'is', 'ISINYA APA? 👇', [JP.x, 3.5, JP.z - 0.1], pop(sc, lt, 'isinya') * out(sc, lt, 'kosong'), { ...YEL, w: 1.7, ry: -0.35 });"
   "board(W, 'ks', 'KOSONG = TANGGAL TUA', [JP.x, 3.5, JP.z - 0.1], pop(sc, lt, 'kosong'), { ...RED, w: 2.0, ry: -0.35, font: 'bold 44px Arial' });"
   "const A = { x: KB.x + 0.7, z: KB.z - 0.8, y: 0, h: 3.2, size: 3.6, az: -30, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 3.0);",
}
SFX = """[{ scene: 'hook', at: 0, type: 'tin', gain: 0.35 }, { scene: 'hook', word: 'koin', type: 'pop', gain: 0.5 }, { scene: 'hook', word: 'flashdisk', type: 'scratch', gain: 0.5 },
    { scene: 'tebak', word: 'Permen', type: 'boing', gain: 0.4 }, { scene: 'tebak', word: 'Kunci', type: 'boing', gain: 0.4 }, { scene: 'tebak', word: 'Struk', type: 'boing', gain: 0.4 }, { scene: 'tebak', word: 'jam', type: 'chime', gain: 0.55 },
    { scene: 'reno', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'reno', word: 'robek', type: 'screech', gain: 0.55 },
    { scene: 'paku', word: 'dipaku', type: 'clang', gain: 0.5 }, { scene: 'paku', word: 'tembaga', type: 'clang', gain: 0.45 }, { scene: 'paku', word: 'jembatan', type: 'pop', gain: 0.5 },
    { scene: 'duit', word: 'enam', type: 'tick', gain: 0.45 }, { scene: 'duit', word: 'punya', type: 'powerdown', gain: 0.5 },
    { scene: 'levi', word: 'Strauss', type: 'pop', gain: 0.45 }, { scene: 'levi', word: 'dua', type: 'chime', gain: 0.5 },
    { scene: 'paten', word: 'Patennya', type: 'gong', gain: 0.45 }, { scene: 'paten', word: 'jeans', type: 'chime', gain: 0.55 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'jamsaku', word: 'jam', type: 'tick', gain: 0.5 }, { scene: 'jamsaku', word: 'Kantong', type: 'pop', gain: 0.5 },
    { scene: 'hilang', word: 'punah', type: 'slideDown', gain: 0.45 }, { scene: 'hilang', word: 'hapus', type: 'bang', gain: 0.45 },
    { scene: 'keling', word: 'paku', type: 'clang', gain: 0.45 }, { scene: 'keling', word: 'dolar', type: 'chime', gain: 0.5 },
    { scene: 'akhir', word: 'isinya', type: 'pop', gain: 0.45 }, { scene: 'akhir', word: 'kosong', type: 'powerdown', gain: 0.5 }]"""
MOOD = "{ hook: 'light', tebak: 'light', reno: 'calm', paku: 'light', duit: 'tense', levi: 'calm', paten: 'light', tamat: 'light', jamsaku: 'calm', hilang: 'calm', keling: 'light', akhir: 'light' }"
