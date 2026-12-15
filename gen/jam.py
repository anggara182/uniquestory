FACTS = """ * Facts: watches in adverts are set to about 10:10 for design reasons: the hands don't overlap, they stay clear of
 * the date window/subdials, they frame the brand logo under the 12, and the symmetric V reads as a smile. Hamilton was
 * among the first to use 10:10 (1920s); the earlier common setting was 8:20, which Timex once used before switching.
 * The "Lincoln / JFK / atom bomb" explanations are myths (Lincoln was shot at about 10:15 pm). Apple product shots show
 * 9:41, roughly the time Steve Jobs revealed the first iPhone on 9 Jan 2007 (hedged: "ceritanya").
 * Sources: Scientific American; Snopes; NPR; New York Times."""
OPTS = "{}"
POST = """{ tags: ['#jam', '#faktaunik', '#iklan', '#desain', '#asalusul'],
      caption: 'Coba cek iklan jam tangan mana aja… jarumnya pasti di 10:10 🕙\\n\\nBukan jam Lincoln ditembak (itu hoaks). Alasannya desain: jarum nggak numpuk, logo kebingkai, dan bentuk V-nya kayak senyum. Iklan iPhone malah selalu 9:41.\\n\\nKamu baru sadar sekarang kan? 👇\\n\\n#jam #faktaunik #iklan #desain #asalusul #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#e84a6a', outfit: 'tee', hair: 'tuft', hairColor: '#2a1a14', bottom: '#2a3a5a' },
    SPG: { robe: '#1a2a4a', outfit: 'suit', hair: 'bun', hairColor: '#2a1a14', bottom: '#1a1a20', tie: true },
    FOTO: { robe: '#f2d24a', outfit: 'tee', hat: 'peci', bottom: '#3a3a42', glasses: true },
    PRES: { robe: '#1a1a1e', outfit: 'tee', hair: 'side', hairColor: '#5a4a3a', bottom: '#3a4a6a', glasses: true },
  };
  const JX = 300, PX = JX - 24.0, PZ = 7.0, A = 115, PT = mkPT(PX, PZ, A), RY = RYA(A);
  const kota = (W, lt, tg) => { W.preset('jkt', lt, tg); W.lanes(false, true); W.lampu({ r: 1, n: Math.max(1, 30 - Math.floor(lt)) }); rame(W, { sun: 4.4 }); W.focus(PX, PZ, 16); };
  const kamu = (W, o, r = -0.7, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.55, FC(A, turn));
  const jam = (W, key, set, p = PT(0.7, 0.6), s = 1, brand = 'BRAND') => rig(W, key, (L) => L.M3.jamTangan({ brand }), p, s, RY, set);
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const swing = (lt, t0, h0, m0, h1, m1, f = 0.6) => { const e = ease((lt - t0) / f); return { h: h0 + (h1 - h0) * e, m: m0 + (m1 - m0) * e }; };
"""
WORLD = {
 'hook': "kota(W, lt, tg); const s1 = lt > sc.wt('sepuluh') ? 1 : 0;"
   "jam(W, 'jt', { h: 10, m: 10, look: Math.sin(lt * 2) * 0.5, brow: lt > sc.wt('rapat') ? 1 : 0 }, PT(0.7, 0.6), pop(sc, lt, 'iklan', 0.05, 0.3));"
   "[[1.9, 2.4], [-1.5, 2.8], [0.3, 3.4]].forEach(([r, d], i) => jam(W, 'jr' + i, { h: 10, m: 10, look: -0.4 + i * 0.4 }, PT(r, d), pop(sc, lt, 'Semua', 0.05 - i * 0.12, 0.3) * 0.7));"
   "kamu(W, { expr: lt > sc.wt('Kompak') ? 'shock' : 'calm', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('jarumnya'), a: 'point' }, { t: sc.wt('Kompak'), a: 'startle' }], hold: lt < sc.wt('jarumnya') ? 'hp' : undefined });"
   "bd(W, 'h_10', 'SELALU 10.10 🕙', PT(0.3, 0.8, 3.0), pop(sc, lt, 'sepuluh', 0.05, 0.25, 1) * out(sc, lt, 'rapat'), { ...YEL, w: 2.0 }); bd(W, 'h_rp', 'ABIS RAPAT? 🤝', PT(0.3, 0.8, 3.0), pop(sc, lt, 'rapat'), { ...WHT, w: 2.0 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'jt', size: 'fs', az: A + 8 }, { who: 'kamu', prop: 'jr2', size: 'ws', az: A - 4 }, sc.wt('Semua'));",
 'konspirasi': "kota(W, lt, tg); const hx = lt > sc.wt('Hoaks');"
   "jam(W, 'jt', { h: 10, m: 10, look: lt > sc.wt('atom') ? -0.6 : 0.6, brow: hx ? -1 : 1, eyes: 0 }, PT(0.6, 0.6), 1);"
   "kamu(W, { expr: hx ? 'smirk' : 'worried', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('Hoaks'), a: 'headShake' }, { t: sc.wt('Meleset'), a: 'laughBig' }], hold: hx ? undefined : 'hp' });"
   "bd(W, 'k_li', 'LINCOLN? 🎩', PT(-0.4, 0.9, 2.95), pop(sc, lt, 'Lincoln') * out(sc, lt, 'Hoaks'), { ...WHT, w: 1.5 }); bd(W, 'k_bm', 'BOM ATOM? 💣', PT(1.0, 0.9, 2.45), pop(sc, lt, 'atom') * out(sc, lt, 'Hoaks'), { ...WHT, w: 1.6 });"
   "bd(W, 'k_hx', 'HOAKS ❌', PT(0.3, 0.9, 3.0), pop(sc, lt, 'Hoaks') * out(sc, lt, 'Lincoln', 0.2, 1), { ...RED, w: 1.5 }); bd(W, 'k_ml', 'LINCOLN: 10.15 · MELESET', PT(0.3, 0.9, 3.0), pop(sc, lt, 'Lincoln', 0.05, 0.25, 1), { ...NAVY, w: 2.4, font: 'bold 48px Georgia, serif' });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'jt', size: 'fs', az: A + 4 }, { az: A - 6 });",
 'numpuk': "kota(W, lt, tg); const tt = sc.wt('keliatan'); const hh = swing(lt, tt - 0.4, 12, 1, 10, 10, 0.7);"
   "jam(W, 'jt', { ...hh, look: 0, brow: lt > tt ? 1 : -1, smile: lt > tt ? 0.5 : 0 }, PT(0.4, 0.5), 1.1);"
   "W.actor('spg', LK.SPG, ...[PT(-0.8, 0.3)[0], PT(-0.8, 0.3)[2]], { expr: lt > tt ? 'smile' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('numpuk'), a: 'headShake' }, { t: tt, a: 'present' }] }, { h: 1.6, dir: FC(A, 0.5) });"
   "bd(W, 'n_ds', 'DESAIN ✏️', PT(0.2, 0.7, 3.05), pop(sc, lt, 'Desain') * out(sc, lt, 'numpuk'), { ...NAVY, w: 1.5 }); bd(W, 'n_np', 'NUMPUK ❌', PT(0.2, 0.7, 3.05), pop(sc, lt, 'numpuk') * out(sc, lt, 'keliatan'), { ...RED, w: 1.5 });"
   "bd(W, 'n_kl', 'DUA-DUANYA KELIATAN ✅', PT(0.2, 0.7, 3.05), pop(sc, lt, 'keliatan'), { ...GRN, w: 2.4, font: 'bold 48px Arial' });"
   "hd(W, cam, lt, sc, { who: 'spg', prop: 'jt', size: 'fs', az: A + 6 }, { az: A - 2, size: 'ms' });",
 'logo': "kota(W, lt, tg); jam(W, 'jt', { h: 10, m: 10, look: Math.sin(lt * 1.5) * 0.3, brow: lt > sc.wt('mereknya') ? 1 : 0 }, PT(0.4, 0.5), 1.1, 'MEREK');"
   "kamu(W, { expr: lt > sc.wt('mereknya') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('nunjuk'), a: 'pointUp' }, { t: sc.wt('ketutup'), a: 'thumbsUp' }] }, -1.0, 0.1);"
   "bd(W, 'l_lg', 'LOGO DI BAWAH 12', PT(0.3, 0.7, 3.05), pop(sc, lt, 'logo') * out(sc, lt, 'mereknya'), { ...WHT, w: 2.0 }); bd(W, 'l_mr', '👉 MEREKNYA 👈', PT(0.3, 0.7, 3.05), pop(sc, lt, 'mereknya'), { ...YEL, w: 1.9 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'jt', size: 'fs', az: A + 6 }, { who: [], prop: 'jt', size: 3.4, az: A }, sc.wt('nunjuk'));",
 'senyum': "kota(W, lt, tg); const sm = at(sc, lt, 'senyum', 0.1, 0.4); jam(W, 'jt', { h: 10, m: 10, smile: sm, brow: sm > 0.5 ? 1 : 0, eyes: lt > sc.wt('pencitraan') ? 0.5 : 0 }, PT(0.4, 0.5), 1.1, 'MEREK');"
   "W.actor('foto', LK.FOTO, ...[PT(-1.1, 0.0)[0], PT(-1.1, 0.0)[2]], { expr: lt > sc.wt('pencitraan') ? 'laugh' : 'smile', anim: lt > sc.wt('pencitraan') ? 'laughBig' : 'phone', hold: 'hp' }, { h: 1.55, dir: FC(A, 1.4) });"
   "bd(W, 's_v', 'BENTUK V = 😊', PT(0.3, 0.7, 3.05), pop(sc, lt, 'huruf') * out(sc, lt, 'pencitraan'), { ...YEL, w: 1.8 }); bd(W, 's_pc', 'PENCITRAAN 📸', PT(0.3, 0.7, 3.05), pop(sc, lt, 'pencitraan'), { ...RED, w: 1.9 });"
   "hd(W, cam, lt, sc, { who: 'foto', prop: 'jt', size: 'fs', az: A + 4 }, { az: A - 4 });",
 'cemberut': "kota(W, lt, tg); const cb = lt > sc.wt('turun'); const hh = swing(lt, sc.wt('delapan'), 10, 10, 8, 20, 0.8);"
   "jam(W, 'jt', { ...hh, smile: lt > sc.wt('delapan') ? -at(sc, lt, 'cemberut', 0.1, 0.4) : 0.6, brow: cb ? -1 : 0.5, eyes: lt > sc.wt('sedih') ? 0.6 : 0 }, PT(0.4, 0.5), 1.1, 'MEREK');"
   "kamu(W, { expr: lt > sc.wt('sedih') ? 'laugh' : cb ? 'worried' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('cemberut'), a: 'facepalm' }, { t: sc.wt('sedih'), a: 'laughBig' }] }, -1.0, 0.1);"
   "W.fx((fx, t, hh2) => { if (lt < sc.wt('sedih')) return; const p = PT(0.4, 0.4, 1.9); for (let i = 0; i < 24; i++) { const q = (t * 1.2 + hh2(i)) % 1; fx.put(p[0] + (i % 2 ? 0.3 : -0.3), p[1] + 0.4 - q * 1.2, p[2], 0.05, 0.9 * (1 - q), '#5ec8ff'); } });"
   "bd(W, 'c_82', 'DULU: 8.20', PT(0.3, 0.7, 3.05), pop(sc, lt, 'delapan') * out(sc, lt, 'cemberut'), { ...WHT, w: 1.6 }); bd(W, 'c_cb', 'JAM CEMBERUT 😞', PT(0.3, 0.7, 3.05), pop(sc, lt, 'cemberut'), { ...NAVY, w: 2.1 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'jt', size: 'fs', az: A + 6 }, { az: A - 2, size: 'ms' });",
 'ganti': "kota(W, lt, tg); const tx = lt > sc.wt('Timex');"
   "jam(W, 'jt', { h: 10, m: 10, look: 0.4, brow: 0.5, smile: 0.6 }, PT(-0.3, 0.6), 1.0, 'HAMILTON');"
   "[[1.3, 1.4], [2.4, 2.4], [-1.6, 2.6]].forEach(([r, d], i) => jam(W, 'jg' + i, { ...(i === 0 && tx ? swing(lt, sc.wt('Timex'), 8, 20, 10, 10, 0.8) : { h: 10, m: 10 }), smile: 0.5, look: -0.5 }, PT(r, d), pop(sc, lt, i === 0 ? 'Timex' : 'ikut', 0.05 - i * 0.15, 0.3) * 0.75, i === 0 ? 'TIMEX' : 'BRAND'));"
   "bd(W, 'g_hm', 'HAMILTON · 1920-AN', PT(-0.3, 0.8, 2.95), pop(sc, lt, 'Hamilton') * out(sc, lt, 'Timex'), { ...NAVY, w: 2.3, font: 'bold 50px Georgia, serif' }); bd(W, 'g_tx', 'TIMEX: 8.20 → 10.10', PT(0.6, 1.2, 2.9), pop(sc, lt, 'Timex'), { ...YEL, w: 2.3, font: 'bold 50px Arial' });"
   "hd(W, cam, lt, sc, { who: [], prop: 'jt', size: 5.2, az: A + 6 }, { az: A - 2, size: 6.0 });",
 'intermisi': "kota(W, lt, tg); rig(W, 'hp', (L) => L.M3.hp941(), PT(0.5, 0.6), pop(sc, lt, 'iPhone', 0.05, 0.3) * 1.0, RY, { look: Math.sin(lt * 3) * 0.4, brow: lt > sc.wt('satu') ? 1 : 0 });"
   "kamu(W, { expr: lt > sc.wt('satu') ? 'shock' : 'calm', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('satu'), a: 'startle' }], hold: 'hp' }, -0.8, 0.1);"
   "bd(W, 'i_941', 'SELALU 9:41 📱', PT(0.4, 0.8, 2.95), pop(sc, lt, 'satu'), { ...YEL, w: 1.9 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'hp', size: 'fs', az: A + 6 }, { az: A - 2 });",
 'jobs': "kota(W, lt, tg); W.ramai('sepi'); W.prop('pg', (L) => L.T.panggung('KEYNOTE 2007'), { pos: PT(0.3, 5.6, 0.02), rot: [0, RY, 0], scale: 0.55 });"
   "rig(W, 'hp', (L) => L.M3.hp941(), PT(0.9, 0.9), 0.8, RY, { look: -0.3, brow: 1 });"
   "W.actor('pres', LK.PRES, ...[PT(-0.4, 0.8)[0], PT(-0.4, 0.8)[2]], { expr: 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('iPhone'), a: 'pointUp' }, { t: sc.wt('nostalgia'), a: 'bow' }] }, { h: 1.62, dir: FC(A, 0.3) });"
   "[[-1.8, 1.9], [-1.2, 2.2], [1.8, 2.0], [2.4, 2.4]].forEach(([r, d], i) => extra(W, 'au' + i, [LK.KAMU, LK.FOTO, LK.SPG, LK.FOTO][i], PT(r, d), { expr: lt > sc.wt('iPhone') ? 'shock' : 'smile', anim: lt > sc.wt('iPhone') ? 'clap' : 'idle' }, FC(A, i < 2 ? 0.8 : -0.8)));"
   "bd(W, 'j_07', 'IPHONE PERTAMA · 2007', PT(0.2, 1.0, 2.95), pop(sc, lt, 'tujuh') * out(sc, lt, 'nostalgia'), { ...NAVY, w: 2.4, font: 'bold 50px Georgia, serif' }); bd(W, 'j_ns', 'JAMNYA NOSTALGIA 🥲', PT(0.2, 1.0, 2.95), pop(sc, lt, 'nostalgia'), { ...WHT, w: 2.2 });"
   "hm(W, cam, lt, sc, { who: 'pres', prop: 'hp', size: 'fs', az: A + 28 }, { who: 'pres', prop: 'hp', size: 'fs', az: A + 18 }, sc.wt('tujuh'));",
 'balik': "kota(W, lt, tg); jam(W, 'jt', { h: 10, m: 10, smile: 1, brow: 1, eyes: lt > sc.wt('muka') ? 0.4 : 0 }, PT(-0.2, 0.6), 1.0, 'MEREK'); rig(W, 'hp', (L) => L.M3.hp941(), PT(1.1, 1.0), 0.75, RY, { look: -0.5 });"
   "kamu(W, { expr: lt > sc.wt('muka') ? 'smirk' : 'calm', anim: [{ t: 0, a: 'armsCrossed' }, { t: sc.wt('jujur'), a: 'headShake' }, { t: sc.wt('muka'), a: 'shrug' }] }, -1.3, 0.2);"
   "bd(W, 'b_jj', 'JUJUR SOAL WAKTU? ❌', PT(0.3, 0.9, 3.0), pop(sc, lt, 'jujur') * out(sc, lt, 'muka'), { ...RED, w: 2.3 }); bd(W, 'b_mk', 'YANG DIJUAL: 😊', PT(0.3, 0.9, 3.0), pop(sc, lt, 'muka'), { ...YEL, w: 2.0 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'jt', size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'hp', size: 'fs', az: A - 4 }, sc.wt('jual'));",
 'akhir': "kota(W, lt, tg); const v = lt > sc.wt('sepuluh'); jam(W, 'jt', { h: 10, m: 10, smile: 0.8, look: -0.5, brow: lt > sc.wt('iklan') ? 1 : 0 }, PT(1.0, 0.9), 0.9, 'MEREK');"
   "kamu(W, { expr: lt > sc.wt('ganteng') ? 'laugh' : 'smile', anim: v ? 'victory' : 'walk', say: lt > sc.wt('iklan') ? 'Cekrek!' : undefined }, -0.3, 0.2, 0.1);"
   "W.actor('foto', LK.FOTO, ...[PT(-1.4, -0.2)[0], PT(-1.4, -0.2)[2]], { expr: 'laugh', anim: 'phone', hold: 'hp' }, { h: 1.55, dir: [Math.sin(RY + 1.6), Math.cos(RY + 1.6)] });"
   "bd(W, 'a_ps', 'POSE 10.10 🙌', PT(0.2, 0.8, 2.95), pop(sc, lt, 'sepuluh') * out(sc, lt, 'iklan'), { ...YEL, w: 1.8 }); bd(W, 'a_ik', 'MINIMAL KAYAK IKLAN 📸', PT(0.2, 0.8, 2.95), pop(sc, lt, 'iklan'), { ...WHT, w: 2.4, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: ['kamu', 'foto'], size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'jt', size: 'fs', az: A }, sc.wt('sepuluh'));",
}
OVER = {
 'intermisi': "chapter(ctx, lt, 'INTERMISI', 'Cek HP kamu', 1.3);",
 'akhir': "flash(ctx, lt, sc.wt('iklan'));",
}
SFX = """[{ scene: 'hook', word: 'sepuluh', type: 'tick', gain: 0.5 }, { scene: 'hook', word: 'Kompak', type: 'pops', gain: 0.45 }, { scene: 'hook', word: 'rapat', type: 'boing', gain: 0.45 },
    { scene: 'konspirasi', word: 'Lincoln', type: 'pop', gain: 0.4 }, { scene: 'konspirasi', word: 'atom', type: 'boom', gain: 0.35 }, { scene: 'konspirasi', word: 'Hoaks', type: 'scratch', gain: 0.55 }, { scene: 'konspirasi', word: 'Meleset', type: 'boing', gain: 0.45 },
    { scene: 'numpuk', word: 'numpuk', type: 'clang', gain: 0.4 }, { scene: 'numpuk', word: 'keliatan', type: 'chime', gain: 0.5 },
    { scene: 'logo', word: 'mereknya', type: 'pop', gain: 0.5 },
    { scene: 'senyum', word: 'senyum', type: 'chime', gain: 0.45 }, { scene: 'senyum', word: 'pencitraan', type: 'click', gain: 0.6 },
    { scene: 'cemberut', word: 'cemberut', type: 'slideDown', gain: 0.5 }, { scene: 'cemberut', word: 'sedih', type: 'boing', gain: 0.4 },
    { scene: 'ganti', word: 'Hamilton', type: 'whoosh', gain: 0.4 }, { scene: 'ganti', word: 'pindah', type: 'tick', gain: 0.5 },
    { scene: 'intermisi', word: 'Intermisi', type: 'gong', gain: 0.5 }, { scene: 'intermisi', word: 'satu', type: 'pop', gain: 0.5 },
    { scene: 'jobs', word: 'iPhone', type: 'chatter', gain: 0.4 }, { scene: 'jobs', word: 'tujuh', type: 'chime', gain: 0.45 },
    { scene: 'balik', word: 'muka', type: 'pop', gain: 0.5 },
    { scene: 'akhir', word: 'sepuluh', type: 'whoosh', gain: 0.4 }, { scene: 'akhir', word: 'iklan', type: 'click', gain: 0.65 }]"""
MOOD = "{ hook: 'tense', konspirasi: 'tense', numpuk: 'calm', logo: 'light', senyum: 'light', cemberut: 'light', ganti: 'calm', intermisi: 'light', jobs: 'light', balik: 'calm', akhir: 'light' }"
