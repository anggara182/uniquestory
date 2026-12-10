FACTS = """ * Facts: Eggshell colour is set by the hen's breed (genetics), not by feed. Rule of thumb: hens with white earlobes
 * (e.g. White Leghorn) usually lay white eggs, hens with red earlobes (e.g. Rhode Island Red) usually brown — with
 * exceptions. Araucana hens (from Chile) lay blue eggs (pigment biliverdin through the shell); their lobes are red.
 * Every shell starts white (calcium carbonate); brown hens add protoporphyrin pigment in the shell gland during the last
 * hours before laying, so it coats the outside. Nutrition of white vs brown eggs is essentially the same; differences
 * come from the hen's feed, age and freshness. Brown eggs often cost more abroad because brown-egg breeds are usually
 * larger and eat more feed.
 * Sources: USDA; Penn State Extension; Scientific American; Healthline."""
OPTS = "{}"
POST = """{ tags: ['#telur', '#faktaunik', '#sains', '#ayam', '#asalusul'],
      caption: 'Mau tau ayam bakal bertelur putih atau cokelat? Jangan liat bulunya… liat KUPINGNYA 👂🐔\\n\\nCuping telinga putih biasanya telur putih, cuping merah biasanya cokelat (ada pengecualian, ayam Araucana dari Chili telurnya biru). Semua kulit telur awalnya putih, cokelatnya dicat belakangan. Gizinya hampir sama.\\n\\nKamu tim telur putih atau cokelat? 👇\\n\\n#telur #faktaunik #sains #ayam #asalusul #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#e8a02a', outfit: 'tee', hair: 'bob', hairColor: '#2a1a14', bottom: '#3a4a6a' },
    JUAL: { robe: '#3a8a5a', outfit: 'shirt', hat: 'kerudung', hatColor: '#e85a8a', bottom: '#4a3a5a' },
    PET: { robe: '#7a5a3a', outfit: 'shirt', hat: 'caping', bottom: '#3a3a44', mustache: true },
    WARGA: [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42' }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }],
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.2, Z = -3;
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12); };
  const kamu = (W, o, x = X - 0.6, z = Z, dir = [0.7, 0.8]) => W.actor('kamu', LK.KAMU, x, z, o, { h: 1.5, dir });
  const AYP = { col: '#f4f0e6', lobe: '#f4f4f0' }, AYM = { col: '#a8582a', lobe: '#d8302a', tail: '#3a2a1a' }, AYB = { col: '#5a5048', lobe: '#d8302a', tail: '#2a2422' };
  const ayam = (W, key, look, pos, s, set = {}) => rig(W, key, (L) => L.M2.ayam(look), pos, s, 0, set);
  const telur = (W, key, col, pos, s, set = {}) => rig(W, key, (L) => L.M2.telurBesar({ col, face: true, jaket: '#b8784a' }), pos, s, 0, set);
  const PUTIH = '#f6f2ea', COKLAT = '#c08a5a', BIRU = '#9ad0d8';
  const peck = (lt, k = 0) => Math.max(0, Math.sin(lt * 5 + k)) ** 6;
"""
WORLD = {
 'hook': "gang(W, lt, tg); const hi = clamp((lt - sc.wt('kupingnya')) / 0.3); ayam(W, 'am', AYM, [X + 0.7, 0.04, Z - 0.6], pop(sc, lt, 'ayam', 0.05, 0.3) * 1.6, { peck: peck(lt), lobe: hi * (0.6 + 0.4 * Math.sin(lt * 10)), look: -0.5 });"
   "kamu(W, { expr: lt > sc.wt('kupingnya') ? 'shock' : 'worried', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('bulunya'), a: 'headShake' }, { t: sc.wt('kupingnya'), a: 'point' }] });"
   "board(W, 'hook_bl', 'LIAT BULU? ❌', [X + 0.4, 2.7, Z - 0.9], pop(sc, lt, 'bulunya') * out(sc, lt, 'kupingnya'), { ...WHT, w: 1.8 }); board(W, 'hook_kp', 'LIAT KUPING 👂', [X + 0.4, 2.7, Z - 0.9], pop(sc, lt, 'kupingnya'), { ...YEL, w: 1.9 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'am', size: 'fs', az: 8 }, { who: 'kamu', toward: [X + 0.7, Z - 0.6], size: 'fs', az: -6 }, sc.wt('kupingnya'));",
 'warung': "gang(W, lt, tg); const am = lt > sc.wt('Amerika'); telur(W, 'tc', COKLAT, [X - 0.2, 0.04, Z - 1.0], pop(sc, lt, 'warung') * 0.9, { look: am ? 0.6 : 0, brow: lt > sc.wt('agama') ? -1 : 0 }); telur(W, 'tp', PUTIH, [X + 1.0, 0.04, Z - 1.0], pop(sc, lt, 'Amerika') * 0.9, { look: -0.6, brow: lt > sc.wt('agama') ? -1 : 0 });"
   "kamu(W, { expr: lt > sc.wt('ras') ? 'smirk' : lt > sc.wt('agama') ? 'shock' : 'calm', anim: [{ t: 0, a: 'point' }, { t: sc.wt('Amerika'), a: 'present' }, { t: sc.wt('agama'), a: 'startle' }, { t: sc.wt('ras'), a: 'nod' }] }, X - 1.1, Z - 0.3, [0.7, 0.6]);"
   "board(W, 'warung_w1', 'WARUNG: COKELAT', [X + 0.4, 2.2, Z - 1.1], pop(sc, lt, 'warung') * out(sc, lt, 'Amerika') * 0.8, { ...WHT, w: 1.4 }); board(W, 'warung_w2', 'HOLLYWOOD: PUTIH', [X + 0.4, 2.2, Z - 1.1], pop(sc, lt, 'Amerika') * out(sc, lt, 'agama') * 0.8, { ...WHT, w: 1.7 });"
   "board(W, 'warung_ag', 'BEDA AGAMA? 🙏', [X + 0.4, 2.7, Z - 1.1], pop(sc, lt, 'agama') * out(sc, lt, 'ras'), { ...RED, w: 1.9 }); board(W, 'warung_rs', 'BEDA RAS 🐔', [X + 0.4, 2.7, Z - 1.1], pop(sc, lt, 'ras'), { ...YEL, w: 1.6 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'tc', size: 'fs', az: 10 }, { who: 'kamu', prop: 'tp', size: 'fs', az: 2 }, sc.wt('Amerika'));",
 'genetik': "gang(W, lt, tg); ayam(W, 'ap', AYP, [X - 0.5, 0.04, Z - 0.9], 1.3, { peck: lt > sc.wt('makanannya') ? peck(lt) : 0 }); ayam(W, 'am', AYM, [X + 0.9, 0.04, Z - 1.3], 1.3, { peck: lt > sc.wt('makanannya') ? peck(lt, 2) : 0, brow: lt > sc.wt('perasaannya') ? 1 : 0 });"
   "W.actor('pt', LK.PET, X + 1.6, Z - 0.3, { expr: lt > sc.wt('perasaannya') ? 'laugh' : 'calm', anim: lt > sc.wt('perasaannya') ? 'laughBig' : 'sweep' }, { h: 1.6, dir: [-0.6, 0.8] });"
   "board(W, 'genetik_gn', 'GENETIK 🧬', [X + 0.2, 2.7, Z - 1.2], pop(sc, lt, 'genetik'), { ...NAVY, w: 1.6 });"
   "board(W, 'genetik_mk', 'MAKANAN ❌', [X - 0.4, 2.2, Z - 1.1], pop(sc, lt, 'makanannya') * 0.8, { ...WHT, w: 1.5 }); board(W, 'genetik_ps', 'PERASAAN ❌', [X + 0.9, 2.2, Z - 1.1], pop(sc, lt, 'perasaannya') * 0.8, { ...WHT, w: 1.5 });"
   "hd(W, cam, lt, sc, { who: 'pt', prop: 'ap', size: 'fs', az: 4 }, { az: -4 });",
 'kuping': "gang(W, lt, tg); const w1 = lt > sc.wt('putih', 0), w2 = lt > sc.wt('merah');"
   "ayam(W, 'ap', AYP, [X - 0.6, 0.04, Z - 0.9], 1.5, { lobe: lt > sc.wt('cuping') && !w2 ? 0.5 + 0.5 * Math.sin(lt * 10) : 0 }); ayam(W, 'am', AYM, [X + 0.9, 0.04, Z - 1.3], 1.5, { lobe: w2 ? 0.5 + 0.5 * Math.sin(lt * 10) : 0 });"
   "telur(W, 'tp', PUTIH, [X - 0.2, 0.04, Z - 0.4], pop(sc, lt, 'putih', 0.05, 0.25, 1) * 0.5, { look: 0.4 }); telur(W, 'tc', COKLAT, [X + 1.4, 0.04, Z - 0.8], pop(sc, lt, 'cokelat') * 0.5, { look: -0.4 });"
   "board(W, 'kuping_gl', 'NAH, INI GILANYA', [X + 0.2, 2.75, Z - 1.3], pop(sc, lt, 'gilanya') * out(sc, lt, 'cuping'), { ...YEL, w: 2.0 }); board(W, 'kuping_cp', 'CUPING 👂', [X + 0.2, 2.75, Z - 1.3], pop(sc, lt, 'cuping') * out(sc, lt, 'putih', 1), { ...WHT, w: 1.4 });"
   "board(W, 'kuping_r1', 'CUPING PUTIH → TELUR PUTIH', [X - 0.5, 2.3, Z - 1.0], pop(sc, lt, 'putih', 0.05, 0.25, 1) * 0.8, { ...WHT, w: 2.2, font: 'bold 46px Arial' }); board(W, 'kuping_r2', 'CUPING MERAH → TELUR COKELAT', [X + 0.9, 2.75, Z - 1.4], pop(sc, lt, 'cokelat') * 0.8, { ...RED, w: 2.2, font: 'bold 46px Arial' });"
   "hm(W, cam, lt, sc, { who: [], prop: 'ap', size: 3.4, az: 6 }, { who: [], prop: 'am', size: 3.6, az: -4 }, sc.wt('merah'), { prop: 'ap', size: 3.6 });",
 'biru': "gang(W, lt, tg); ayam(W, 'ab', AYB, [X + 0.2, 0.04, Z - 1.0], 1.6, { look: lt > sc.wt('Kupingnya') ? -0.6 : 0, brow: lt > sc.wt('biru', 1) ? 1 : 0, lobe: lt > sc.wt('Kupingnya') ? 0.6 : 0 });"
   "telur(W, 'tb', BIRU, [X + 1.4, 0.04, Z - 0.6], pop(sc, lt, 'biru') * 0.65, { look: -0.5 });"
   "kamu(W, { expr: lt > sc.wt('biru', 1) ? 'laugh' : lt > sc.wt('biru') ? 'shock' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('biru'), a: 'recoil' }, { t: sc.wt('biru', 1), a: 'laughBig' }] }, X - 0.9, Z - 0.3, [0.7, 0.6]);"
   "board(W, 'biru_pk', 'ADA PENGECUALIAN ⚠️', [X + 0.3, 2.75, Z - 1.3], pop(sc, lt, 'pengecualian') * out(sc, lt, 'Araucana'), { ...WHT, w: 2.3, font: 'bold 48px Arial' }); board(W, 'biru_ar', 'ARAUCANA · CHILI 🇨🇱', [X + 0.3, 2.75, Z - 1.3], pop(sc, lt, 'Araucana') * out(sc, lt, 'Kupingnya'), { ...NAVY, w: 2.3, font: 'bold 50px Georgia, serif' });"
   "board(W, 'biru_kb', 'KUPING: 🔴 (BUKAN 🔵)', [X + 0.3, 2.75, Z - 1.3], pop(sc, lt, 'Kupingnya'), { ...RED, w: 2.4, font: 'bold 46px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'ab', size: 'fs', az: 6 }, { who: 'kamu', prop: 'tb', size: 'fs', az: -2 }, sc.wt('biru'));",
 'putih': "gang(W, lt, tg); const ct = clamp((lt - sc.wt('dicat')) / 0.8); telur(W, 'tp', PUTIH, [X + 0.5, 0.04, Z - 1.0], 1.1, { jacket: ct, look: lt > sc.wt('keluar') ? 0.6 : 0, brow: lt > sc.wt('dicat') ? 1 : 0 });"
   "kamu(W, { expr: lt > sc.wt('dicat') ? 'shock' : 'calm', anim: [{ t: 0, a: 'present' }, { t: sc.wt('kapur'), a: 'explain' }, { t: sc.wt('dicat'), a: 'startle' }] }, X - 0.7, Z - 0.3, [0.7, 0.6]);"
   "board(W, 'putih_aw', 'AWALNYA: SEMUA PUTIH', [X + 0.4, 2.85, Z - 1.3], pop(sc, lt, 'awalnya') * out(sc, lt, 'kapur'), { ...WHT, w: 2.2 }); board(W, 'putih_kp', 'KULIT = KAPUR 🪨', [X + 0.4, 2.85, Z - 1.3], pop(sc, lt, 'kapur') * out(sc, lt, 'dicat'), { ...YEL, w: 2.0 });"
   "board(W, 'putih_ct', 'COKELAT = CAT 🎨', [X + 0.4, 2.85, Z - 1.3], pop(sc, lt, 'dicat'), { ...RED, w: 2.0 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'tp', size: 'fs', az: 6 }, { az: -2 });",
 'jaket': "gang(W, lt, tg); const jk = clamp((lt - sc.wt('jaket') + 0.3) / 0.6); ayam(W, 'am', AYM, [X - 0.8, 0.04, Z - 1.3], 1.4, { peck: lt < sc.wt('pigmen') + 1 ? peck(lt) * 0.5 : 0, look: 0.6 });"
   "telur(W, 'tp', PUTIH, [X + 0.7, 0.04, Z - 0.9], 1.1, { jacket: Math.max(clamp((lt - sc.wt('pigmen')) / 1.5) * 0.4, jk), look: -0.4, brow: jk > 0.5 ? -1 : 0 });"
   "W.fx((fx, t, hh) => { if (lt < sc.wt('pigmen') || lt > sc.wt('jaket')) return; for (let i = 0; i < 50; i++) { const q = (t * 1.4 + hh(i)) % 1; fx.put(X - 0.2 + q * 0.9, 1.0 + Math.sin(q * 3) * 0.3 + (hh(i * 3) - 0.5) * 0.2, Z - 1.0 + (hh(i * 7) - 0.5) * 0.3, 0.06 + q * 0.04, 0.8 * (1 - q), '#a8683a'); } });"
   "board(W, 'jaket_sp', 'SEMPROT PIGMEN 🎨', [X, 2.85, Z - 1.3], pop(sc, lt, 'pigmen') * out(sc, lt, 'jaket'), { ...WHT, w: 2.1 }); board(W, 'jaket_jk', 'PUTIH + 🧥 = COKELAT', [X + 0.4, 2.85, Z - 1.3], pop(sc, lt, 'jaket'), { ...YEL, w: 1.7 });"
   "hd(W, cam, lt, sc, { who: [], prop: 'am', size: 3.4, az: 6 }, { az: -2, prop: 'tp', size: 3.0 });",
 'tamat': "gang(W, lt, tg); telur(W, 'tc', COKLAT, [X - 0.4, 0.04, Z - 1.0], 0.8, { look: 0.3, brow: lt > sc.wt('belum') ? 1 : 0 }); telur(W, 'tp', PUTIH, [X + 0.8, 0.04, Z - 1.0], 0.8, { look: -0.3, brow: lt > sc.wt('belum') ? 1 : 0 });"
   "board(W, 'tamat_sm', 'COKELAT = PUTIH', [X + 0.2, 2.2, Z - 1.1], pop(sc, lt, 'sama'), { ...WHT, w: 1.3 }); tamat(W, sc, lt, [X + 0.2, 2.5, Z - 0.6], 0);"
   "hd(W, cam, lt, sc, { who: [], prop: 'tc', size: 3.0, az: 4 }, { az: 0 });",
 'gizi': "gang(W, lt, tg); telur(W, 'tc', COKLAT, [X - 0.4, 0.04, Z - 1.0], 0.8, { look: 0.3 }); telur(W, 'tp', PUTIH, [X + 0.8, 0.04, Z - 1.0], 0.8, { look: -0.3 });"
   "kamu(W, { expr: lt > sc.wt('jaketnya') ? 'smirk' : 'calm', anim: [{ t: 0, a: 'count' }, { t: sc.wt('jaketnya'), a: 'shrug' }] }, X - 1.3, Z - 0.3, [0.7, 0.6]);"
   "board(W, 'gizi_gz', 'GIZI ≈ SAMA', [X + 0.2, 2.8, Z - 1.2], pop(sc, lt, 'Gizinya'), { ...GRN, w: 1.7 });"
   "[['makanan', 'PAKAN 🌾'], ['umurnya', 'UMUR 🎂'], ['kesegarannya', 'SEGAR 🧊']].forEach(([w, t], i) => board(W, 'gizi_f' + i, t, [X - 0.6 + i * 0.85, 2.25, Z - 1.1], pop(sc, lt, w) * 0.75, { ...WHT, w: 1.2 }));"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'tp', size: 'fs', az: 6 }, { az: -2 });",
 'mahal': "gang(W, lt, tg); const gd = pop(sc, lt, 'gede', 0.05, 0.3); ayam(W, 'am', AYM, [X + 0.6, 0.04, Z - 1.3], 1.2 + gd * 0.7, { peck: lt > sc.wt('Makannya') ? peck(lt * 1.6) : 0, look: -0.3 });"
   "W.prop('kr', (L) => L.Q.karung ? L.Q.karung(4, 2) : L.R.mejaPenuh(2), { pos: [X - 0.4, 0.04, Z - 0.9], scale: pop(sc, lt, 'banyak') * 1.3 });"
   "W.actor('pt', LK.PET, X - 1.1, Z - 0.3, { expr: lt > sc.wt('pakan') ? 'cry' : 'worried', anim: lt > sc.wt('pakan') ? 'cry' : 'carryFront' }, { h: 1.6, dir: [0.7, 0.6] });"
   "board(W, 'mahal_ln', 'LUAR NEGERI: COKELAT 💲💲', [X + 0.2, 2.85, Z - 1.4], pop(sc, lt, 'mahal') * out(sc, lt, 'gede'), { ...WHT, w: 2.5, font: 'bold 46px Arial' }); board(W, 'mahal_ag', 'AYAM LEBIH GEDE 🐔', [X + 0.2, 2.85, Z - 1.4], pop(sc, lt, 'gede') * out(sc, lt, 'pakan'), { ...YEL, w: 2.2 });"
   "board(W, 'mahal_pk', 'ONGKOS PAKAN ≠ GIZI', [X + 0.2, 2.85, Z - 1.4], pop(sc, lt, 'pakan'), { ...RED, w: 2.3, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: 'pt', prop: 'am', size: 'fs', az: 6 }, { who: 'pt', prop: 'am', size: 'ws', az: -2 }, sc.wt('gede'));",
 'akhir': "gang(W, lt, tg); W.prop('tr', (L) => L.GAG.telur(12), { pos: [X + 0.3, 0.8, Z - 0.9], scale: 1.0 }); W.prop('mj', (L) => L.R.mejaPenuh(4), { pos: [X + 0.3, 0.02, Z - 1.0] });"
   "ayam(W, 'ap', AYP, [X + 1.5, 0.04, Z - 1.5], 1.0, { peck: peck(lt), lobe: lt > sc.wt('kuping') ? 0.7 : 0 });"
   "W.actor('jl', LK.JUAL, X + 0.4, Z - 1.6, { expr: lt > sc.wt('bingung') ? 'shock' : 'smile', anim: lt > sc.wt('bingung') ? 'scratchHead' : 'present' }, { h: 1.55, dir: [0, 1] });"
   "kamu(W, { expr: lt > sc.wt('peneliti') ? 'smug' : 'determined', anim: [{ t: 0, a: 'walk' }, { t: sc.wt('warnanya'), a: 'headShake' }, { t: sc.wt('kuping'), a: 'point' }, { t: sc.wt('peneliti'), a: 'proud' }], walk: lt < sc.wt('warnanya') - 0.3, say: lt > sc.wt('peneliti') ? 'Saya peneliti.' : undefined }, X - 0.8, Z - 0.4, [0.7, 0.6]);"
   "board(W, 'akhir_lk', 'LIAT KUPINGNYA 👂', [X + 0.4, 2.85, Z - 1.6], pop(sc, lt, 'kuping') * out(sc, lt, 'peneliti'), { ...YEL, w: 2.0 });"
   "hm(W, cam, lt, sc, { who: 'kamu', toward: 'mj', size: 'fs', az: 10 }, { who: ['kamu', 'jl'], size: 'fs', az: 2 }, sc.wt('kuping'));",
}
SFX = """[{ scene: 'hook', word: 'bulunya', type: 'boing', gain: 0.45 }, { scene: 'hook', word: 'kupingnya', type: 'chime', gain: 0.55 },
    { scene: 'warung', word: 'Amerika', type: 'pop', gain: 0.45 }, { scene: 'warung', word: 'agama', type: 'scratch', gain: 0.5 }, { scene: 'warung', word: 'ras', type: 'boing', gain: 0.45 },
    { scene: 'genetik', word: 'genetik', type: 'whoosh', gain: 0.4 }, { scene: 'genetik', word: 'perasaannya', type: 'boing', gain: 0.5 },
    { scene: 'kuping', word: 'gilanya', type: 'bang', gain: 0.45 }, { scene: 'kuping', word: 'cuping', type: 'chime', gain: 0.5 }, { scene: 'kuping', word: 'merah', type: 'pop', gain: 0.45 },
    { scene: 'biru', word: 'biru', type: 'chime', gain: 0.5 }, { scene: 'biru', word: 'Kupingnya', type: 'boing', gain: 0.45 },
    { scene: 'putih', word: 'kapur', type: 'tick', gain: 0.45 }, { scene: 'putih', word: 'dicat', type: 'brush', gain: 0.5 },
    { scene: 'jaket', word: 'pigmen', type: 'pour', gain: 0.45 }, { scene: 'jaket', word: 'jaket', type: 'zip', gain: 0.55 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'gizi', word: 'Gizinya', type: 'pop', gain: 0.45 }, { scene: 'gizi', word: 'jaketnya', type: 'zip', gain: 0.45 },
    { scene: 'mahal', word: 'gede', type: 'boing', gain: 0.5 }, { scene: 'mahal', word: 'pakan', type: 'clink', gain: 0.5 },
    { scene: 'akhir', word: 'kuping', type: 'pop', gain: 0.45 }, { scene: 'akhir', word: 'peneliti', type: 'chime', gain: 0.5 }]"""
MOOD = "{ hook: 'tense', warung: 'light', genetik: 'calm', kuping: 'light', biru: 'light', putih: 'calm', jaket: 'light', tamat: 'light', gizi: 'calm', mahal: 'light', akhir: 'light' }"
