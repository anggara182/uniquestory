FACTS = """ * Facts: the save icon is a 3.5-inch floppy disk (standard capacity 1.44 MB, smaller than one modern phone photo).
 * Floppy disks date from IBM (1971); Sony, the last major maker, ended production in March 2011. Japan's government
 * still required floppy disks/CDs in over 1,000 rules; Digital Minister Taro Kono "declared war" on them, and in 2024 the
 * Digital Agency scrapped 1,034 such regulations ("we have won the war on floppy disks", June 2024). The icon lives on;
 * the "kid thinks it's a 3D-printed save icon" line is a popular joke, framed as a joke.
 * Sources: The Register; Tom's Hardware; TechRadar; PC Gamer; Sony announcements."""
OPTS = "{}"
POST = """{ tags: ['#disket', '#faktaunik', '#teknologi', '#jepang', '#asalusul'],
      caption: 'Ikon save yang kamu klik tiap hari itu gambar benda yang udah punah: disket 💾\\n\\nIsinya cuma 1,44 MB, satu selfie aja nggak muat. Sony berhenti bikin tahun 2011, dan Jepang baru menang \\"perang lawan disket\\" tahun 2024.\\n\\nKamu pernah megang disket? 👇\\n\\n#disket #faktaunik #teknologi #jepang #asalusul #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#7a4ae8', outfit: 'tee', hair: 'bob', hairColor: '#2a1a14', bottom: '#2a2a3a' },
    OJOL: { robe: '#2a9a4a', outfit: 'shirt', hat: 'helm', bottom: '#2a2a30' },
    MEN: { robe: '#2a2a34', outfit: 'suit', hair: 'side', hairColor: '#4a4a52', bottom: '#2a2a30', glasses: true, tie: true },
    PNS: { robe: '#f2f0e8', outfit: 'shirt', hair: 'slick', hairColor: '#1a1a1e', bottom: '#2a2a3a', tie: true },
    ANAK: { robe: '#ff8a3a', outfit: 'tee', hair: 'tuft', hairColor: '#2a1a14', bottom: '#3a5a8a' },
  };
  const X = 9.0, Z = 45, A = 180, PT0 = mkPT(X, Z, A), PT = (r, d = 0, y = 0.2) => PT0(r, d, y), RY = RYA(A);
  const city = (W, lt, tg) => { W.era('now'); W.clearEast(); W.preset('jalan', lt, tg); rame(W, { sun: 4.4 }); W.focus(X, Z + 3, 16); };
  const kamu = (W, o, r = -0.6, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.5, FC(A, turn));
  const dk = (W, key, set, p = PT(0.6, 0.6), s = 1, label = 'DATA PENTING') => rig(W, key, (L) => L.M3.disket({ label }), p, s, RY, set);
  const save = (W, key, set, p, s) => rig(W, key, (L) => L.M3.panel('save', { w: 1.2, h: 1.2, face: true }), p, s, RY, set);
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
"""
WORLD = {
 'hook': "city(W, lt, tg); save(W, 'sv', { look: Math.sin(lt * 2) * 0.5, brow: lt > sc.wt('punah') ? 1 : 0 }, PT(0.6, 0.7, 1.0), pop(sc, lt, 'save', 0.05, 0.3));"
   "kamu(W, { expr: lt > sc.wt('megang') ? 'worried' : lt > sc.wt('punah') ? 'shock' : 'calm', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('klik'), a: 'point' }, { t: sc.wt('punah'), a: 'startle' }, { t: sc.wt('megang'), a: 'shrug' }] });"
   "bd(W, 'h_pn', 'BENDA PUNAH 🦖', PT(0.3, 0.9, 3.05), pop(sc, lt, 'punah') * out(sc, lt, 'megang'), { ...RED, w: 1.9 }); bd(W, 'h_mg', 'PERNAH MEGANG? 🤔', PT(0.3, 0.9, 3.05), pop(sc, lt, 'megang'), { ...WHT, w: 2.1 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'sv', size: 'fs', az: A + 6 }, { who: 'kamu', toward: 'sv', size: 'fs', az: A - 4 }, sc.wt('punah'));",
 'apa': "city(W, lt, tg); dk(W, 'dk', { shutter: lt > sc.wt('besi') ? 0.5 + 0.5 * Math.sin((lt - sc.wt('besi')) * 3) : 0, look: 0.4, brow: lt > sc.wt('dibawa') ? 1 : 0 }, PT(0.5, 0.7), pop(sc, lt, 'disket', 0.05, 0.3) * 1.1);"
   "kamu(W, { expr: 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('besi'), a: 'point' }, { t: sc.wt('dibawa'), a: 'carryFront' }] }, -0.8, 0.1);"
   "bd(W, 'a_dk', 'DISKET 💾', PT(0.3, 0.9, 3.0), pop(sc, lt, 'disket') * out(sc, lt, 'semua'), { ...NAVY, w: 1.5 }); bd(W, 'a_sm', 'SEMUA FILE DI DUNIA 🌍', PT(0.3, 0.9, 3.0), pop(sc, lt, 'semua'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'dk', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'isi': "city(W, lt, tg); const nm = lt > sc.wt('muat'); dk(W, 'dk', { look: nm ? -0.6 : 0.3, brow: nm ? -1 : lt > sc.wt('banyak') ? 1 : 0 }, PT(-0.3, 0.7), 1.0);"
   "W.prop('hp', (L) => L.WK.hpJam('SELFIE', '12 MP · 4 MB'), { pos: PT(1.1, 1.0), rot: [0, RY, 0], scale: pop(sc, lt, 'selfie', 0.05, 0.3) * 0.8 });"
   "kamu(W, { expr: nm ? 'laugh' : 'calm', anim: [{ t: 0, a: 'count' }, { t: sc.wt('banyak'), a: 'thinking' }, { t: sc.wt('muat'), a: 'laughBig' }] }, -1.3, 0.2);"
   "bd(W, 'i_mb', '1,44 MB', PT(0.2, 0.9, 3.0), pop(sc, lt, 'megabyte') * out(sc, lt, 'banyak'), { ...WHT, w: 1.4 }); bd(W, 'i_by', 'BANYAK? 🤔', PT(0.2, 0.9, 3.0), pop(sc, lt, 'banyak') * out(sc, lt, 'muat'), { ...YEL, w: 1.5 });"
   "bd(W, 'i_nm', '1 SELFIE: NGGAK MUAT ❌', PT(0.2, 0.9, 3.0), pop(sc, lt, 'muat'), { ...RED, w: 2.4, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'dk', size: 'fs', az: A + 6 }, { who: [], prop: 'hp', size: 4.2, az: A - 4 }, sc.wt('selfie'));",
 'bayang': "city(W, lt, tg); W.prop('kd', (L) => L.M3.kardusDisket(16), { pos: PT(0.4, 0.6), rot: [0, RY, 0], scale: pop(sc, lt, 'kardus', 0.05, 0.3) * 1.1 });"
   "const oj = lt > sc.wt('ojol'); const op = PT(1.6 - (oj ? Math.min(1, (lt - sc.wt('ojol')) * 1.4) * 0.6 : 0), 0.4); W.actor('ojol', LK.OJOL, op[0], op[2], { expr: 'smile', walk: oj && lt < sc.wt('ojol') + 0.7, anim: oj ? 'thumbsUp' : 'idle' }, { h: 1.6, y: 0.2, dir: FC(A, -1.2) });"
   "kamu(W, { expr: oj ? 'laugh' : 'worried', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('kardus'), a: 'facepalm' }, { t: sc.wt('ojol'), a: 'laughBig' }], hold: lt < sc.wt('kardus') ? 'hp' : undefined }, -0.9, 0.1);"
   "bd(W, 'b_vd', 'KIRIM VIDEO LIBURAN 🎬', PT(0.3, 0.9, 3.0), pop(sc, lt, 'video') * out(sc, lt, 'kardus'), { ...WHT, w: 2.4, font: 'bold 50px Arial' }); bd(W, 'b_kd', 'BUTUH 1 KARDUS 📦', PT(0.3, 0.9, 3.0), pop(sc, lt, 'kardus') * out(sc, lt, 'ojol'), { ...YEL, w: 2.0 });"
   "bd(W, 'b_oj', '+ OJOL BUAT NGANGKUT 🛵', PT(0.3, 0.9, 3.0), pop(sc, lt, 'ojol'), { ...GRN, w: 2.4, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'kd', size: 'fs', az: A + 6 }, { who: ['kamu', 'ojol'], size: 'fs', az: A - 2 }, sc.wt('ojol'));",
 'punah': "city(W, lt, tg); const fall = ease((lt - sc.wt('pensiun')) / 0.5); const d = dk(W, 'dk', { eyes: lt > sc.wt('berhenti') ? 0.7 : 0, brow: -0.5 }, PT(0.2, 0.7), 1.0); d.rotation.x = -fall * 1.45;"
   "W.prop('ns', (L) => L.WK.nisan('DISKET|1971–2011'), { pos: PT(1.1, 1.0), rot: [0, RY, 0], scale: pop(sc, lt, 'pensiun', 0.05, 0.3) * 1.3 });"
   "kamu(W, { expr: lt > sc.wt('pensiun') ? 'cry' : 'worried', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('pensiun'), a: 'cry' }] }, -0.9, 0.0);"
   "bd(W, 'p_sn', 'SONY BERHENTI · 2011', PT(0.3, 0.9, 3.0), pop(sc, lt, 'Sony') * out(sc, lt, 'pensiun'), { ...NAVY, w: 2.3, font: 'bold 50px Georgia, serif' }); bd(W, 'p_ps', 'DISKET PENSIUN 🪦', PT(0.3, 0.9, 3.0), pop(sc, lt, 'pensiun'), { ...WHT, w: 2.0 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'dk', size: 'fs', az: A + 4 }, { az: A - 4 });",
 'jepang': "city(W, lt, tg); const jp = lt > sc.wt('Jepang'); dk(W, 'dk', { look: -0.5, brow: jp ? 1 : 0, eyes: jp ? 0 : 0.7 }, PT(0.7, 0.7), 0.9, 'DOKUMEN NEGARA');"
   "W.actor('pns', LK.PNS, ...[PT(-0.5, 0.4)[0], PT(-0.5, 0.4)[2]], { expr: jp ? 'smile' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Jepang'), a: 'bow' }, { t: sc.wt('minta'), a: 'present' }], hold: 'paper' }, { h: 1.6, y: 0.2, dir: FC(A, 0.5) });"
   "bd(W, 'j_tg', 'TAPI TUNGGU ✋', PT(0.3, 0.9, 3.0), pop(sc, lt, 'tunggu') * out(sc, lt, 'Jepang'), { ...WHT, w: 1.8 }); bd(W, 'j_jp', 'JEPANG 🇯🇵', PT(0.3, 0.9, 3.0), pop(sc, lt, 'Jepang') * out(sc, lt, 'minta'), { ...RED, w: 1.5 });"
   "bd(W, 'j_dk', 'DOKUMEN? KIRIM PAKE DISKET', PT(0.3, 0.9, 3.0), pop(sc, lt, 'minta'), { ...YEL, w: 2.5, font: 'bold 46px Arial' });"
   "hm(W, cam, lt, sc, { who: 'pns', size: 'fs', az: A + 6 }, { who: 'pns', prop: 'dk', size: 'fs', az: A - 4 }, sc.wt('Jepang'));",
 'perang': "city(W, lt, tg); const pr = lt > sc.wt('perang'); dk(W, 'dk', { look: -0.6, brow: pr ? -1 : 0 }, PT(0.8, 0.8), 1.0, 'DOKUMEN NEGARA');"
   "W.actor('men', LK.MEN, ...[PT(-0.5, 0.3)[0], PT(-0.5, 0.3)[2]], { expr: pr ? 'determined' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('perang'), a: 'march' }, { t: sc.wt('Disket'), a: 'point' }] }, { h: 1.65, y: 0.2, dir: FC(A, 0.9) });"
   "bd(W, 'w_tk', 'MENTERI DIGITAL: TARO KONO', PT(0.2, 0.9, 3.0), pop(sc, lt, 'Taro') * out(sc, lt, 'perang'), { ...NAVY, w: 2.5, font: 'bold 46px Georgia, serif' }); bd(W, 'w_pr', 'PERANG ⚔️', PT(0.2, 0.9, 3.0), pop(sc, lt, 'perang') * out(sc, lt, 'Disket'), { ...RED, w: 1.5 });"
   "bd(W, 'w_dk', 'LAWANNYA: DISKET 💾', PT(0.2, 0.9, 3.0), pop(sc, lt, 'Disket'), { ...YEL, w: 2.2 });"
   "hm(W, cam, lt, sc, { who: 'men', size: 'fs', az: A + 6 }, { who: 'men', prop: 'dk', size: 'fs', az: A - 4 }, sc.wt('perang'));",
 'menang': "city(W, lt, tg); const mn = lt > sc.wt('menang'); const d = dk(W, 'dk', { eyes: mn ? 1 : 0.3, brow: -1 }, PT(0.8, 0.8), 1.0, 'DOKUMEN NEGARA'); d.rotation.x = -ease((lt - sc.wt('dihapus')) / 0.5) * 1.45;"
   "W.actor('men', LK.MEN, ...[PT(-0.4, 0.3)[0], PT(-0.4, 0.3)[2]], { expr: mn ? 'laugh' : 'determined', anim: mn ? 'victory' : 'explain' }, { h: 1.65, y: 0.2, dir: FC(A, 0.3) });"
   "confetti(W, PT(0, 0.5)[0], 1.0, PT(0, 0.5)[2], sc.wt('menang'), lt);"
   "bd(W, 'm_ah', '2024: 1.034 ATURAN DIHAPUS', PT(0.2, 0.9, 3.0), pop(sc, lt, 'Dua') * out(sc, lt, 'menang'), { ...WHT, w: 2.5, font: 'bold 46px Arial' }); bd(W, 'm_mn', 'KITA MENANG! 🏆', PT(0.2, 0.9, 3.0), pop(sc, lt, 'menang'), { ...YEL, w: 1.9 });"
   "hd(W, cam, lt, sc, { who: 'men', prop: 'dk', size: 'fs', az: A + 4 }, { az: A - 4 });",
 'ikon': "city(W, lt, tg); save(W, 'sv', { look: Math.sin(lt * 2) * 0.4, brow: lt > sc.wt('abadi') ? 1 : 0 }, PT(0.3, 0.8, 1.0), pop(sc, lt, 'gambarnya', 0.05, 0.3) * 1.2);"
   "[['Word', 'WORD 📝'], ['Excel', 'EXCEL 📊'], ['game', 'GAME 🎮']].forEach(([w, t], i) => bd(W, 'k_' + i, t, PT(-0.9 + i * 0.9, 0.9, 2.15 + (i % 2) * 0.35), pop(sc, lt, w) * 0.7, { ...WHT, w: 1.3 }));"
   "bd(W, 'k_ab', 'IKON ABADI ✨', PT(0.2, 0.9, 3.05), pop(sc, lt, 'abadi'), { ...YEL, w: 1.8 });"
   "kamu(W, { expr: lt > sc.wt('gambarnya') ? 'smile' : 'cry', anim: [{ t: 0, a: 'slump' }, { t: sc.wt('gambarnya'), a: 'present' }, { t: sc.wt('abadi'), a: 'thumbsUp' }] }, -1.0, 0.2);"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'sv', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'anak': "city(W, lt, tg); dk(W, 'dk', { look: 0.5, brow: lt > sc.wt('tiga') ? -1 : 0 }, PT(0.7, 0.6), 0.8);"
   "W.actor('anak', LK.ANAK, ...[PT(-0.3, 0.2)[0], PT(-0.3, 0.2)[2]], { expr: lt > sc.wt('wah') ? 'shock' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('liat'), a: 'point' }, { t: sc.wt('wah'), a: 'hopJoy' }], say: lt > sc.wt('wah') ? 'Ikon save 3D!' : undefined }, { h: 1.2, y: 0.2, dir: FC(A, 0.8) });"
   "bd(W, 'n_lc', 'LELUCON 😂', PT(0.3, 0.9, 3.0), pop(sc, lt, 'lelucon') * out(sc, lt, 'tiga'), { ...WHT, w: 1.5 }); bd(W, 'n_3d', 'IKON SAVE VERSI 3D? 🤯', PT(0.3, 0.9, 3.0), pop(sc, lt, 'tiga'), { ...YEL, w: 2.3, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'anak', prop: 'dk', size: 'fs', az: A + 6 }, { who: 'anak', size: 'fs', az: A }, sc.wt('wah'));",
 'akhir': "city(W, lt, tg); dk(W, 'dk', { eyes: 1, brow: 0 }, PT(0.5, 0.8), 0.7); W.prop('ns', (L) => L.WK.nisan('DISKET|1971–2011'), { pos: PT(0.5, 1.1), rot: [0, RY, 0], scale: 1.2 });"
   "W.prop('pt', (L) => L.P.pot(3, 1), { pos: PT(-0.1, 0.9), rot: [0, RY, 0] }); W.prop('pt2', (L) => L.P.pot(5, 1), { pos: PT(1.1, 0.9), rot: [0, RY, 0] });"
   "kamu(W, { expr: lt > sc.wt('mega') ? 'smile' : 'calm', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('ziarah'), a: 'bow' }, { t: sc.wt('doa'), a: 'kneel' }] }, -0.7, 0.2);"
   "bd(W, 'z_zr', 'ZIARAH 🙏', PT(0.3, 0.9, 2.9), pop(sc, lt, 'ziarah') * out(sc, lt, 'mega'), { ...WHT, w: 1.5 }); bd(W, 'z_rp', 'RIP 1,44 MB 💾', PT(0.3, 0.9, 2.9), pop(sc, lt, 'mega'), { ...NAVY, w: 1.9 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'ns', size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'ns', size: 'fs', az: A - 2 }, sc.wt('ziarah'));",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'save', type: 'click', gain: 0.6 }, { scene: 'hook', word: 'punah', type: 'gong', gain: 0.45 },
    { scene: 'apa', word: 'disket', type: 'pop', gain: 0.5 }, { scene: 'apa', word: 'besi', type: 'clacks', gain: 0.5 },
    { scene: 'isi', word: 'megabyte', type: 'tick', gain: 0.5 }, { scene: 'isi', word: 'muat', type: 'boing', gain: 0.55 },
    { scene: 'bayang', word: 'kardus', type: 'thump', gain: 0.5 }, { scene: 'bayang', word: 'ojol', type: 'tin', gain: 0.4 },
    { scene: 'punah', word: 'Sony', type: 'whoosh', gain: 0.4 }, { scene: 'punah', word: 'pensiun', type: 'slideDown', gain: 0.5 },
    { scene: 'jepang', word: 'tunggu', type: 'scratch', gain: 0.55 }, { scene: 'jepang', word: 'Jepang', type: 'gong', gain: 0.45 },
    { scene: 'perang', word: 'perang', type: 'bang', gain: 0.45 }, { scene: 'perang', word: 'Disket', type: 'boing', gain: 0.5 },
    { scene: 'menang', word: 'menang', type: 'chime', gain: 0.55 },
    { scene: 'ikon', word: 'Word', type: 'pop', gain: 0.4 }, { scene: 'ikon', word: 'Excel', type: 'pop', gain: 0.4 }, { scene: 'ikon', word: 'game', type: 'pop', gain: 0.4 },
    { scene: 'anak', word: 'tiga', type: 'boing', gain: 0.5 },
    { scene: 'akhir', word: 'ziarah', type: 'chime', gain: 0.45 }, { scene: 'akhir', word: 'mega', type: 'click', gain: 0.6 }]"""
MOOD = "{ hook: 'tense', apa: 'light', isi: 'light', bayang: 'light', punah: 'calm', jepang: 'tense', perang: 'tense', menang: 'light', ikon: 'light', anak: 'light', akhir: 'calm' }"
