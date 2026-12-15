FACTS = """ * Facts: helium does not make the vocal folds vibrate faster: the fundamental pitch stays about the same. Sound travels
 * much faster in helium (~927 m/s vs ~344 m/s in air, almost three times), so the resonances (formants) of the throat and
 * mouth shift up and the voice's timbre turns squeaky. A heavy gas such as sulfur hexafluoride (SF6) does the opposite and
 * makes the voice sound deep. Inhaling helium straight from a pressurised tank is dangerous: it contains no oxygen.
 * Sources: Mental Floss; Gizmodo; Michigan Tech physics demo 3B30.50; Clemson physics demos."""
OPTS = "{}"
POST = """{ tags: ['#helium', '#faktaunik', '#sains', '#fisika', '#suara'],
      caption: 'Hirup helium, suara jadi cempreng kayak tupai… tapi pita suara kamu getarannya SAMA 🎈🐿️\\n\\nDi helium, suara ngebut hampir 3× lebih cepet, jadi pantulan di mulut & tenggorokan geser ke nada tinggi. Gas berat (SF6) malah bikin suara ngebass. PENTING: jangan hirup helium langsung dari tabung, nggak ada oksigennya!\\n\\nPernah coba suara helium? 👇\\n\\n#helium #faktaunik #sains #fisika #suara #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#f2b12a', outfit: 'tee', hair: 'tuft', hairColor: '#2a1a14', bottom: '#3a4a6a' },
    OM: { robe: '#d8323a', outfit: 'shirt', hair: 'side', hairColor: '#2a2022', bottom: '#2a2a30', mustache: true, glasses: true },
    ANAK: [{ robe: '#5ec8ff', outfit: 'tee', hair: 'tuft', bottom: '#2a2a3a' }, { robe: '#ff8fc8', outfit: 'dress', hair: 'bun', hairColor: '#2a1a14' }, { robe: '#7ae582', outfit: 'tee', hair: 'mop', bottom: '#3a3a42' }],
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.2, Z = -3, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12);
    W.prop('bl1', (L) => L.M3.balon(), { pos: PT(-1.9, 1.6), rot: [0, RY, 0] }); W.prop('bl2', (L) => L.M3.balon({ n: 5 }), { pos: PT(2.0, 1.8), rot: [0, RY + 1, 0] }); };
  const kamu = (W, o, r = -0.8, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.5, FC(A, turn));
  const om = (W, o, r = 0.3, d = 0.4, turn = 0) => act(W, 'om', LK.OM, PT(r, d), o, 1.66, FC(A, turn));
  const anak = (W, lt, sc, w) => [[-1.3, 0.9], [1.3, 1.1], [-0.4, 1.6]].forEach(([r, d], i) => extra(W, 'an' + i, LK.ANAK[i], PT(r, d), { expr: lt > sc.wt(w) ? 'laugh' : 'smile', anim: lt > sc.wt(w) ? 'laughBig' : ['clap', 'idle', 'hopJoy'][i] }, FC(A, i === 1 ? -0.6 : 0.6)));
  const tab = (W, key, set, p, s = 1, o) => rig(W, key, (L) => L.M3.tabung(o || {}), p, s, RY, set);
  const meja = (W, p = PT(0.6, 1.0, 0.02)) => { W.prop('mj', (L) => L.R.mejaPenuh(4), { pos: p, rot: [0, RY, 0] }); W.prop('ku', (L) => L.MG.kue(5), { pos: [p[0], 0.8, p[2]], rot: [0, RY, 0], scale: 0.6 }); };
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
"""
WORLD = {
 'hook': "gang(W, lt, tg); meja(W); tab(W, 'tb', { look: -0.4, brow: lt > sc.wt('sama') ? 1 : 0 }, PT(1.2, 0.8), 0.9);"
   "om(W, { expr: lt > sc.wt('sama') ? 'shock' : 'laugh', anim: [{ t: 0, a: 'drink' }, { t: sc.wt('cempreng'), a: 'laughBig' }, { t: sc.wt('sama'), a: 'startle' }], say: lt > sc.wt('cempreng') && lt < sc.wt('pita') ? 'Haloooo~' : undefined });"
   "kamu(W, { expr: lt > sc.wt('sama') ? 'smirk' : 'laugh', anim: [{ t: 0, a: 'laughBig' }, { t: sc.wt('pita'), a: 'headShake' }] }, -0.9, 0.0);"
   "bd(W, 'h_tp', 'SUARA TUPAI 🐿️', PT(0.2, 0.9, 3.0), pop(sc, lt, 'tupai') * out(sc, lt, 'pita'), { ...YEL, w: 1.9 }); bd(W, 'h_sm', 'PITA SUARA: GETARNYA SAMA', PT(0.2, 0.9, 3.0), pop(sc, lt, 'sama'), { ...RED, w: 2.5, font: 'bold 46px Arial' });"
   "hm(W, cam, lt, sc, { who: 'om', size: 'fs', az: A + 6 }, { who: ['kamu', 'om'], size: 'fs', az: A - 4 }, sc.wt('pita'));",
 'ultah': "gang(W, lt, tg); meja(W); anak(W, lt, sc, 'ngakak');"
   "om(W, { expr: 'laugh', anim: [{ t: 0, a: 'present' }, { t: sc.wt('ngomong'), a: 'groove' }], say: lt > sc.wt('ngomong') && lt < sc.wt('yakin') ? 'Selamat ultaaah~' : undefined }, 0.0, 0.4);"
   "bd(W, 'u_ul', 'PESTA ULTAH 🎂', PT(0.2, 0.9, 3.05), pop(sc, lt, 'Pesta') * out(sc, lt, 'yakin'), { ...WHT, w: 1.8 }); bd(W, 'u_tg', 'SUARANYA JADI TINGGI? 🤔', PT(0.2, 0.9, 3.05), pop(sc, lt, 'tinggi'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });"
   "hd(W, cam, lt, sc, { who: 'om', prop: 'mj', size: 'ws', az: A + 6 }, { az: A - 4, size: 'fs' });",
 'tunggu': "gang(W, lt, tg); W.prop('bi', (L) => L.MG.biola(), { pos: PT(0.8, 0.8, 0.04), rot: [0, RY, 0.3], scale: pop(sc, lt, 'senar', 0.05, 0.3) * 1.6 });"
   "kamu(W, { expr: lt > sc.wt('gasnya') ? 'smirk' : 'calm', anim: [{ t: 0, a: 'stopHand' }, { t: sc.wt('senar'), a: 'present' }, { t: sc.wt('gasnya'), a: 'headShake' }] }, -0.7, 0.1);"
   "bd(W, 't_tg', 'TAPI TUNGGU ✋', PT(0.2, 0.9, 3.0), pop(sc, lt, 'tunggu') * out(sc, lt, 'senar'), { ...WHT, w: 1.8 }); bd(W, 't_sn', 'PITA SUARA = SENAR 🎻', PT(0.2, 0.9, 3.0), pop(sc, lt, 'senar') * out(sc, lt, 'gasnya'), { ...NAVY, w: 2.2 });"
   "bd(W, 't_gs', 'OTOT, BUKAN GAS', PT(0.2, 0.9, 3.0), pop(sc, lt, 'gasnya'), { ...RED, w: 2.0 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'bi', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'speaker': "gang(W, lt, tg); W.prop('bi', (L) => L.MG.biola(), { pos: PT(0.8, 0.8, 0.04), rot: [0, RY, 0.3], scale: 1.6 });"
   "om(W, { expr: 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('Tenggorokan'), a: 'point' }, { t: sc.wt('gitar'), a: 'present' }] }, -0.6, 0.3, 0.4);"
   "bd(W, 's_kt', 'YANG BERUBAH: KOTAKNYA 📦', PT(0.2, 0.9, 3.05), pop(sc, lt, 'kotak') * out(sc, lt, 'gitar'), { ...YEL, w: 2.5, font: 'bold 48px Arial' }); bd(W, 's_gt', 'MULUT = BADAN GITAR 🎸', PT(0.2, 0.9, 3.05), pop(sc, lt, 'gitar'), { ...WHT, w: 2.3 });"
   "hd(W, cam, lt, sc, { who: 'om', prop: 'bi', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'cepat': "gang(W, lt, tg); const p = PT(0.6, 0.7); tab(W, 'tb', { look: 0.5, brow: 1 }, p, pop(sc, lt, 'helium', 0.05, 0.3) * 1.2);"
   "W.fx((fx, t, hh) => { if (lt < sc.wt('ngebut')) return; for (let i = 0; i < 50; i++) { const q = (t * 3 + hh(i)) % 1; fx.put(p[0] - 2 + q * 4, 1.2 + (hh(i * 3) - 0.5) * 1.2, p[2] + 0.4, 0.04, 0.9 * (1 - q), i % 2 ? '#5ec8ff' : '#ffffff'); } });"
   "kamu(W, { expr: lt > sc.wt('cepet') ? 'shock' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('ngebut'), a: 'run' }, { t: sc.wt('cepet'), a: 'count' }] }, -0.8, 0.1);"
   "bd(W, 'c_nb', 'SUARA NGEBUT 💨', PT(0.2, 0.9, 3.05), pop(sc, lt, 'ngebut') * out(sc, lt, 'tiga'), { ...WHT, w: 1.9 }); bd(W, 'c_3x', 'HAMPIR 3× LEBIH CEPET', PT(0.2, 0.9, 3.05), pop(sc, lt, 'tiga'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'tb', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'gema': "gang(W, lt, tg); rig(W, 'gl', (L) => L.M3.panel('gelombang', { w: 1.6, h: 1.0, legs: 1.0, face: true }), PT(0.5, 0.8), pop(sc, lt, 'pantulan', 0.05, 0.3), RY, { look: Math.sin(lt * 3) * 0.5, brow: lt > sc.wt('cempreng') ? 1 : 0 });"
   "om(W, { expr: lt > sc.wt('cempreng') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'nod' }, { t: sc.wt('cempreng'), a: 'laughBig' }] }, -0.9, 0.3, 0.6);"
   "bd(W, 'g_nd', 'NADA DASAR: TETEP', PT(0.2, 0.9, 3.15), pop(sc, lt, 'dasarnya') * out(sc, lt, 'cempreng'), { ...GRN, w: 2.2 }); bd(W, 'g_cp', 'WARNANYA: CEMPRENG', PT(0.2, 0.9, 3.15), pop(sc, lt, 'cempreng'), { ...YEL, w: 2.2 });"
   "hd(W, cam, lt, sc, { who: 'om', prop: 'gl', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'gitar': "gang(W, lt, tg); W.prop('bi', (L) => L.MG.biola(), { pos: PT(-0.2, 0.8, 0.04), rot: [0, RY, 0.3], scale: 1.4 }); W.prop('kl', (L) => L.Q.drum(1, 4), { pos: PT(0.9, 0.9), rot: [0, RY, 0], scale: pop(sc, lt, 'kaleng', 0.05, 0.3) * 1.0 });"
   "bd(W, 'r_kl', 'SENAR SAMA, BADAN KALENG 🥫', PT(0.3, 0.9, 2.7), pop(sc, lt, 'kaleng') * out(sc, lt, 'Rasanya'), { ...WHT, w: 2.5, font: 'bold 46px Arial' }); bd(W, 'r_rs', 'LAGU SAMA, RASA BEDA', PT(0.3, 0.9, 2.7), pop(sc, lt, 'Rasanya'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });"
   "hd(W, cam, lt, sc, { who: [], prop: 'bi', size: 3.6, az: A + 6 }, { az: A - 4, size: 3.8 });",
 'kebalik': "gang(W, lt, tg); tab(W, 'sf', { look: -0.4, brow: -1 }, PT(0.9, 0.8), pop(sc, lt, 'sulfur', 0.05, 0.3) * 1.1, { col: '#2a2a34', label: 'SF6', sub: 'BERAT' });"
   "om(W, { expr: lt > sc.wt('mafia') ? 'sneer' : lt > sc.wt('ngebass') ? 'determined' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('ngebass'), a: 'armsCrossed' }], glasses: true, say: lt > sc.wt('mafia') ? 'Hmmm...' : undefined }, -0.3, 0.4, 0.3);"
   "bd(W, 'k_gl', 'NAH, INI GILANYA', PT(0.2, 0.9, 3.05), pop(sc, lt, 'gilanya') * out(sc, lt, 'sulfur'), { ...YEL, w: 2.0 }); bd(W, 'k_sf', 'SULFUR HEKSAFLUORIDA', PT(0.2, 0.9, 3.05), pop(sc, lt, 'sulfur') * out(sc, lt, 'ngebass'), { ...NAVY, w: 2.5, font: 'bold 46px Georgia, serif' });"
   "bd(W, 'k_bs', 'GAS BERAT = NGEBASS 🕶️', PT(0.2, 0.9, 3.05), pop(sc, lt, 'ngebass'), { ...WHT, w: 2.4, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'om', prop: 'sf', size: 'fs', az: A + 6 }, { who: 'om', size: 'ms', az: A - 2 }, sc.wt('mafia'));",
 'bahaya': "gang(W, lt, tg); tab(W, 'tb', { look: 0.3, brow: -1 }, PT(0.8, 0.7), 1.1);"
   "kamu(W, { expr: 'determined', anim: [{ t: 0, a: 'stopHand' }, { t: sc.wt('hirup'), a: 'headShake' }, { t: sc.wt('oksigennya'), a: 'point' }] }, -0.6, 0.0);"
   "bd(W, 'b_hr', '⚠️ JANGAN HIRUP DARI TABUNG', PT(0.2, 0.9, 3.05), pop(sc, lt, 'hirup') * out(sc, lt, 'oksigennya'), { ...RED, w: 2.5, font: 'bold 46px Arial' }); bd(W, 'b_ok', 'HELIUM: 0% OKSIGEN', PT(0.2, 0.9, 3.05), pop(sc, lt, 'oksigennya'), { ...YEL, w: 2.2 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'tb', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'jadi': "gang(W, lt, tg); meja(W); om(W, { expr: 'laugh', anim: 'groove', say: lt > sc.wt('speaker') ? 'Cek, cek~' : undefined }, 0.4, 0.4, -0.2);"
   "kamu(W, { expr: 'smirk', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('speaker'), a: 'pointUp' }] }, -0.8, 0.0);"
   "bd(W, 'j_sp', 'TENGGOROKAN GANTI SPEAKER 🔊', PT(0.2, 0.9, 3.05), pop(sc, lt, 'speaker'), { ...YEL, w: 2.5, font: 'bold 46px Arial' });"
   "hd(W, cam, lt, sc, { who: ['kamu', 'om'], size: 'fs', az: A + 6 }, { az: A - 4 });",
 'akhir': "gang(W, lt, tg); meja(W); anak(W, lt, sc, 'murahan'); om(W, { expr: lt > sc.wt('murahan') ? 'cry' : 'laugh', anim: [{ t: 0, a: 'drink' }, { t: sc.wt('murahan'), a: 'slump' }] }, 0.5, 0.5, -0.3);"
   "kamu(W, { expr: 'smirk', anim: [{ t: 0, a: 'armsCrossed' }, { t: sc.wt('bilang'), a: 'point' }], say: lt > sc.wt('murahan') ? 'Speakernya murahan.' : undefined }, -0.6, 0.0);"
   "bd(W, 'z_ms', 'NADA SAMA, SPEAKER MURAHAN', PT(0.2, 0.9, 3.05), pop(sc, lt, 'nadanya') * 0.95, { ...WHT, w: 2.5, font: 'bold 46px Arial' });"
   "hm(W, cam, lt, sc, { who: 'om', prop: 'mj', size: 'fs', az: A + 6 }, { who: ['kamu', 'om'], size: 'fs', az: A - 2 }, sc.wt('bilang'));",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'cempreng', type: 'slideUp', gain: 0.5 }, { scene: 'hook', word: 'sama', type: 'scratch', gain: 0.5 },
    { scene: 'ultah', word: 'Balon', type: 'pop', gain: 0.5 }, { scene: 'ultah', word: 'ngakak', type: 'chatter', gain: 0.45 }, { scene: 'ultah', word: 'tinggi', type: 'boing', gain: 0.45 },
    { scene: 'tunggu', word: 'tunggu', type: 'scratch', gain: 0.5 }, { scene: 'tunggu', word: 'gasnya', type: 'boing', gain: 0.45 },
    { scene: 'speaker', word: 'kotak', type: 'thump', gain: 0.45 }, { scene: 'speaker', word: 'mantul', type: 'boing', gain: 0.4 },
    { scene: 'cepat', word: 'ngebut', type: 'whoosh', gain: 0.5 }, { scene: 'cepat', word: 'cepet', type: 'pop', gain: 0.45 },
    { scene: 'gema', word: 'cempreng', type: 'slideUp', gain: 0.45 },
    { scene: 'gitar', word: 'kaleng', type: 'clang', gain: 0.5 },
    { scene: 'kebalik', word: 'gilanya', type: 'bang', gain: 0.45 }, { scene: 'kebalik', word: 'ngebass', type: 'rumble', gain: 0.55 }, { scene: 'kebalik', word: 'mafia', type: 'slideDown', gain: 0.45 },
    { scene: 'bahaya', word: 'stop', type: 'thump', gain: 0.5 }, { scene: 'bahaya', word: 'oksigennya', type: 'powerdown', gain: 0.45 },
    { scene: 'jadi', word: 'speaker', type: 'pop', gain: 0.5 },
    { scene: 'akhir', word: 'murahan', type: 'boing', gain: 0.55 }]"""
MOOD = "{ hook: 'tense', ultah: 'light', tunggu: 'calm', speaker: 'calm', cepat: 'light', gema: 'calm', gitar: 'light', kebalik: 'light', bahaya: 'tense', jadi: 'light', akhir: 'light' }"
