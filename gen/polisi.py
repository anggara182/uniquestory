FACTS = """ * Facts: Arthur Holly Compton (1892–1962), American physicist, Nobel Prize in Physics 1927 (Compton effect). Led the
 * Manhattan Project's Metallurgical Laboratory (Chicago) in WWII. Chancellor of Washington University in St. Louis
 * (1945–1953). Annoyed by cars speeding past Brookings Hall, he had raised "traffic control bumps" installed on campus
 * in 1953 — widely cited as the first modern speed bumps. Called "sleeping policeman" in the UK, "polisi tidur" in Indonesia.
 * Sources: Washington University in St. Louis (Source magazine); Britannica (Compton); NobelPrize.org; Smithsonian."""
OPTS = "{}"
HOOKCARD = {'text': 'POLISI TIDUR\nDITEMUIN SAMA *SIAPA?*', 'tag': 'SEJARAH'}
POST = """{ tags: ['#polisitidur', '#sejarah', '#nobel', '#fisika'], line: 'Arthur Compton, Nobel Fisika 1927, masang gundukan di kampus Washington University St. Louis tahun 1953.' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + open('/home/user/uniquestory/gen/v3_helpers.txt').read() + r"""
  const LK = { KAMU: { robe: '#2fb86a', outfit: 'tee', hair: 'mop', hairColor: '#1a1414', bottom: '#2a2a30', hat: 'helm' },
    AC: { robe: '#2a2a34', outfit: 'suit', hair: 'side', hairColor: '#d8d4cc', bottom: '#2a2a34', mustache: true, glasses: true } };
  const JX = 300, PX = JX - 24.0, PZ = 7.0, A = 115, PT = mkPT(PX, PZ, A), RY = RYA(A), AZ = A - 16;
  const kota = (W, lt, tg) => { W.preset('jkt', lt, tg); W.lanes(false, true); W.lampu({ r: 1, n: Math.max(1, 30 - Math.floor(lt)) }); W.ramai('sepi'); rame(W, { sun: 4.4 }); W.focus(PX, PZ, 16); };
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const kamu = (W, o, r = -0.7, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.55, FC(A, turn));
  const ac = (W, o, r = 0.4, d = 0.3, turn = -0.4) => act(W, 'ac', LK.AC, PT(r, d), o, 1.66, FC(A, turn));
  const hump = (W, s = 1, d = 0.9, o = {}) => rig(W, 'gd', (L) => L.M4.polisiTidur(2.8), PT(0.2, d, 0.16), [1.2, Math.max(0.001, s) * 1.2, 1.2], RY, o);
  // motorbike rolling along the staging line r: r0 → r1 over [t0, t0 + dur], bouncing at the hump (r ≈ 0)
  const ride = (W, key, lt, t0, dur, r0, r1, d = 0.9, col = '#c8323a') => { const k = Math.max(0, Math.min(1, (lt - t0) / dur)), r = r0 + (r1 - r0) * k, b = Math.max(0, 1 - Math.abs(r) / 0.5);
    const p = PT(r, d, 0.16 + b * 0.3); W.prop(key, (L) => L.P.motor(col), { pos: p, rot: [0, RY + (r1 > r0 ? 0 : Math.PI) - Math.PI / 2, b * 0.25 * Math.sin(r * 9)] }); return b; };
  const medali = (W, key, p, s) => W.prop(key, (L) => L.MG.koin('NOBEL'), { pos: p, rot: [Math.PI / 2, 0, 0], scale: Math.max(0.001, s) });
"""
WORLD = {
 'hook': "kota(W, lt, tg); const b = ride(W, 'mt', lt, 0.2, 3.2, -2.4, 2.4); hump(W, 1, 0.9, { squash: b, eyes: b > 0.2 ? 0 : 0.85, smile: b > 0.2 ? -1 : 0.4 });"
   "kamu(W, { expr: b > 0.3 ? 'shock' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: 1.4, a: 'startle' }, { t: sc.wt('Nobel'), a: 'point' }] }, -0.9, 0.5, 0.5);"
   "bd(W, 'h_nb', 'PENEMUNYA: PEMENANG NOBEL 🏅', PT(0.2, 1.2, 2.6), pop(sc, lt, 'Nobel'), { ...YEL, w: 2.8 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'gd', size: 'fs', az: AZ + 10, el: 12 }, { who: 'kamu', prop: 'gd', size: 'fs', az: AZ + 2, el: 12 }, 1.2);",
 'compton': "kota(W, lt, tg); hump(W); ac(W, { expr: 'smug', anim: [{ t: 0, a: 'proud' }, { t: sc.wt('Nobel'), a: 'victory' }] }, -0.3, 0.3, 0.3);"
   "bd(W, 'c_nm', 'ARTHUR COMPTON 🇺🇸', PT(0, 0.6, 2.55), pop(sc, lt, 'Arthur'), { ...NAVY, w: 2.2 }); bd(W, 'c_nb', 'NOBEL FISIKA 1927 🏅', PT(0, 0.6, 3.1), pop(sc, lt, 'Nobel'), { ...YEL, w: 2.2 }); confetti(W, PX, 1.4, PZ, sc.wt('tujuh') - 0.1, lt, 120); W.prop('md', (L) => L.M4.medali(), { pos: PT(0.55, 0.5, 0.16), rot: [0, RY, 0], scale: Math.max(0.001, pop(sc, lt, 'Nobel') * 0.75) });"
   "hm(W, cam, lt, sc, { who: 'ac', prop: 'gd', size: 'fs', az: AZ + 6 }, { who: 'ac', size: 'fs', az: AZ - 4, lead: 0.6 }, sc.wt('Nobel'));",
 'atom': "kota(W, lt, tg); ac(W, { expr: 'worried', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('atom'), a: 'recoil' }] }, -0.5, 0.2, 0.3); puff(W, PT(0.9, 2.5)[0], 0.5, PT(0.9, 2.5)[2], sc.wt('atom') - 0.05, lt, '#ffb84a', 90, 1.8);"
   "bd(W, 'a_bm', 'PROYEK BOM ATOM ☢️', PT(0.3, 0.8, 2.7), pop(sc, lt, 'proyek'), { ...RED, w: 2.2 }); bd(W, 'a_pd', 'PERANG DUNIA II', PT(0.3, 0.8, 2.15), pop(sc, lt, 'Perang'), { ...WHT, w: 1.9 });"
   "hd(W, cam, lt, sc, { who: 'ac', size: 'fs', az: AZ + 8 }, { size: 'ws', az: AZ - 4 });",
 'kampus': "kota(W, lt, tg); ac(W, { expr: lt > sc.wt('ngebut') ? 'angry' : 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('musuh'), a: 'armsCrossed' }, { t: sc.wt('ngebut'), a: 'angryStomp' }] }, -0.4, 0.2, 0.4);"
   "const b = ride(W, 'mb', lt, sc.wt('ngebut') - 0.3, 0.9, 3, -3, 0.9, '#2a5ab8'); bd(W, 'k_rk', 'REKTOR · ST. LOUIS 🎓', PT(0.3, 0.8, 2.7), pop(sc, lt, 'rektor'), { ...NAVY, w: 2.3 }); bd(W, 'k_ms', 'MUSUH: 🏎️💨', PT(0.3, 0.8, 2.15), pop(sc, lt, 'musuh'), { ...RED, w: 1.7 });"
   "hd(W, cam, lt, sc, { who: 'ac', size: 'fs', az: AZ + 6 }, { size: 'ws', az: AZ - 4 });",
 'solusi': "kota(W, lt, tg); const t1 = sc.wt('gundukan'); hump(W, at(sc, lt, 'gundukan', 0, 0.35), 0.9, { eyes: 0, smile: 1 }); ride(W, 'mb', lt, 0.1, 1.2, 3, -3, 0.9, '#2a5ab8');"
   "ac(W, { expr: lt > sc.wt('jenius') ? 'smug' : 'angry', anim: [{ t: 0, a: 'facepalm' }, { t: sc.wt('jenius'), a: 'pointUp' }, { t: t1, a: 'present' }] }, -0.8, 0.3, 0.6);"
   "bd(W, 's_gd', 'SOLUSI: GUNDUKAN 💡', PT(0.2, 1.1, 2.6), pop(sc, lt, 'gundukan'), { ...YEL, w: 2.2 });"
   "hm(W, cam, lt, sc, { who: 'ac', size: 'fs', az: AZ + 6 }, { who: 'ac', prop: 'gd', size: 'ws', az: AZ - 2 }, sc.wt('jenius'));",
 'pasang': "kota(W, lt, tg); const b = ride(W, 'mt', lt, 0.3, 4.5, -2.6, 2.6, 0.9, '#c8323a'); hump(W, 1, 0.9, { squash: b, eyes: b > 0.2 ? 0 : 0.85, smile: b > 0.2 ? -1 : 0.4 }); ac(W, { expr: 'laugh', anim: [{ t: 0, a: 'rubHands' }, { t: sc.wt('pelan'), a: 'thumbsUp' }] }, -0.9, 0.6, 0.5);"
   "bd(W, 'p_53', '1953 · GUNDUKAN PERTAMA', PT(0.2, 1.2, 2.6), pop(sc, lt, 'Tahun'), { ...NAVY, w: 2.6 }); bd(W, 'p_pl', 'TERPAKSA PELAN 🐢', PT(0.2, 1.2, 2.05), pop(sc, lt, 'pelan'), { ...GRN, w: 1.9 });"
   "hd(W, cam, lt, sc, { who: 'ac', prop: 'gd', size: 'fs', az: AZ - 12 }, { size: 'ws', az: AZ - 20 });",
 'nama': "kota(W, lt, tg); hump(W); const p = PT(0.6, 0.9); W.actor('pol', { robe: '#3a4a6a', outfit: 'uniform', hat: 'bobby', hairColor: '#5a3a2a', bottom: '#2a2a34' }, p[0], p[2], { expr: 'sleepy', sit: true, anim: 'sitSlump', say: lt > sc.wt('policeman') ? 'Zzz…' : undefined }, { h: 1.6, dir: FC(A, -0.3) });"
   "kamu(W, { expr: lt > sc.wt('tidur') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Kita'), a: 'point' }, { t: sc.wt('tidur'), a: 'laughBig' }] }, -0.8, 0.2, 0.5);"
   "bd(W, 'n_uk', '🇬🇧 SLEEPING POLICEMAN', PT(0.1, 1.2, 2.7), pop(sc, lt, 'sleeping'), { ...NAVY, w: 2.5 }); bd(W, 'n_id', '🇮🇩 POLISI TIDUR', PT(0.1, 1.2, 2.15), pop(sc, lt, 'Polisi'), { ...RED, w: 2.0 });"
   "hd(W, cam, lt, sc, { who: ['kamu', 'pol'], size: 'fs', az: AZ + 6 }, { az: AZ - 4 });",
 'akhir': "kota(W, lt, tg); const b = ride(W, 'mt', lt, 0.2, 2.6, -2.4, 2.4); hump(W, 1, 0.9, { squash: b, eyes: b > 0.2 ? 0 : 0.85, smile: b > 0.2 ? -1 : 0.4 }); const sk = lt > sc.wt('pinggang');"
   "kamu(W, { expr: sk ? 'cry' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('nge'), a: 'startle' }, { t: sc.wt('pinggang'), a: 'limp' }], say: sk ? 'Pinggang|ku!' : undefined, sayLeft: 'topR' }, -0.7, 0.2, 0.4);"
   "bd(W, 'z_ot', 'OTAK NOBEL 🧠🏅', PT(0.3, 1.1, 2.7), pop(sc, lt, 'Nobel'), { ...YEL, w: 2.0 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'gd', size: 'fs', az: AZ + 6, el: 12 }, { who: 'kamu', size: 'fs', az: AZ - 2, lead: 0.5 }, sc.wt('pinggang'));",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'gang', type: 'boing', gain: 0.45 }, { scene: 'hook', word: 'Nobel', type: 'chime', gain: 0.5 }, { scene: 'compton', word: 'tujuh', type: 'pops', gain: 0.4 },
    { scene: 'atom', word: 'atom', type: 'boom', gain: 0.4 }, { scene: 'kampus', word: 'ngebut', type: 'whoosh', gain: 0.5 }, { scene: 'solusi', word: 'gundukan', type: 'pop', gain: 0.5 },
    { scene: 'pasang', word: 'pelan', type: 'boing', gain: 0.4 }, { scene: 'nama', word: 'tidur', type: 'pop', gain: 0.45 }, { scene: 'akhir', word: 'nge', type: 'clang', gain: 0.4 }, { scene: 'akhir', word: 'Nobel', type: 'chime', gain: 0.5 }]"""
MOOD = "{ hook: 'light', compton: 'calm', atom: 'tense', kampus: 'light', solusi: 'light', pasang: 'light', nama: 'light', akhir: 'light' }"
