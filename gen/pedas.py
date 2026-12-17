FACTS = """ * Facts: the heat of chillies is capsaicin activating the heat/pain receptor (TRPV1) in mammals; it is not a taste.
 * Tewksbury & Nabhan (Nature 2001, "Directed deterrence by capsaicin in chillies"): rodents avoid hot chillies and chew
 * the seeds so they cannot germinate, while birds eat them unbothered and pass the seeds whole and viable, spreading them.
 * Sources: Nature 412:403 (2001); Scientific American; Harvard SITN (2012)."""
OPTS = "{}"
HOOKCARD = {'text': 'CABE INI NGGAK PEDES\nBUAT *SIAPA?*', 'tag': 'SAINS'}
POST = """{ tags: ['#cabe', '#pedas', '#sains', '#burung'], line: 'Pedes itu sinyal sakit dari kapsaisin. Tikus kapok, burung santai: bijinya ditelen utuh dan disebar (Tewksbury & Nabhan, Nature 2001).' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + open('/home/user/uniquestory/gen/v3_helpers.txt').read() + r"""
  const LK = { KAMU: { robe: '#2f8ae8', outfit: 'tee', hair: 'mop', hairColor: '#1a1414', bottom: '#2a2a30' }, IBU: { robe: '#e86a8a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' } };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.2, Z = -3, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12); };
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const meja = (W) => W.prop('mj', (L) => L.L5.meja(1.4, 0.7), { pos: PT(0.5, 0.4, 0) });
  const kamu = (W, o, r = -0.6, d = 0) => { const p = PT(r, d); W.actor('kamu', LK.KAMU, p[0], p[2], o, { h: 1.55, dir: FC(A, 0.4) }); };
  const api = (W, lt, x, y, z, k = 1) => W.fx((fx, t, hh) => { for (let i = 0; i < 40; i++) { const q = (t * 1.6 + hh(i)) % 1; fx.put(x + (hh(i * 3) - 0.5) * 0.25 + q * 0.5, y + q * 0.3, z + (hh(i * 5) - 0.5) * 0.2, (0.05 + q * 0.12) * k, (1 - q) * 0.9, q < 0.4 ? '#ffe08a' : '#ff6a2a'); } });
  const burung = (W, key, p, s = 2.2, peck = 0, tg = 0) => W.prop(key, (L) => manuk(L), { pos: [p[0], p[1], p[2]], rot: [Math.sin(tg * 9) * 0.25 * peck, RY + Math.PI / 2 + 0.5, 0], scale: s });
"""
WORLD = {
 'hook': "gang(W, lt, tg); meja(W); W.prop('cb', (L) => cabe(L), { pos: PT(0.6, 0.4, 0.74), rot: [0, RY + 0.4, 0], scale: 0.9 }); burung(W, 'br', PT(0.95, 0.5, 0.74), 1.8, lt > sc.wt('burung') ? 1 : 0, tg);"
   "kamu(W, { expr: lt > sc.wt('nangis') ? 'cry' : 'shock', anim: [{ t: 0, a: 'panic' }, { t: sc.wt('burung'), a: 'point' }], sweat: 1 }); if (lt < sc.wt('burung')) api(W, lt, PT(-0.45, 0)[0], 1.25, PT(-0.45, 0)[2]);"
   "bd(W, 'h_cr', 'CABE RAWIT 🌶️', PT(0.2, 1.4, 2.5), pop(sc, lt, 'Cabe') * out(sc, lt, 'kacang'), { ...RED, w: 1.8 }); bd(W, 'h_kc', 'BUAT BURUNG: KACANG 🥜', PT(0.2, 1.4, 2.5), pop(sc, lt, 'kacang', 0.05, 0.25, 0) * 1, { ...YEL, w: 2.4 });"
   "const c0 = PT(0.1, 0.3); hm(W, cam, lt, sc, { x: c0[0], z: c0[2], h: 1.3, size: 2.4, az: A + 12, el: 10 }, { who: [], prop: 'br', size: 1.6, az: A - 6 }, sc.wt('burung'));",
 'sakit': "gang(W, lt, tg); meja(W); W.prop('cb', (L) => cabe(L), { pos: PT(0.6, 0.4, 0.74), rot: [0, RY + 0.4, 0], scale: 0.9 }); kamu(W, { expr: lt > sc.wt('sakit') ? 'scream' : 'worried', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('sakit'), a: 'panic' }], sweat: 1 }, -0.4, 0.1);"
   "if (lt > sc.wt('sakit')) api(W, lt, PT(-0.25, 0.1)[0], 1.25, PT(-0.25, 0.1)[2], 1.4);"
   "bd(W, 's_rs', 'PEDES = RASA? ❌', PT(0.3, 1.2, 2.5), pop(sc, lt, 'rasa') * out(sc, lt, 'sakit'), { ...WHT, w: 2.0 }); bd(W, 's_sk', 'PEDES = SAKIT 🔥', PT(0.3, 1.2, 2.5), pop(sc, lt, 'sakit'), { ...RED, w: 2.0 });"
   "hd(W, cam, lt, sc, { who: 'kamu', size: 'ms', az: A + 4 }, { size: 'mcu' });",
 'tipu': "gang(W, lt, tg); rig(W, 'ot', (L) => L.M3.otak(), PT(0.6, 0.3, 1.15), 0.55, RY, { glow: at(sc, lt, 'kebakar', 0.1, 0.3) }); kamu(W, { expr: lt > sc.wt('kebakar') ? 'scream' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('ketipu'), a: 'dizzy' }, { t: sc.wt('kebakar'), a: 'panic' }], sweat: 1 }, -0.7, 0.1);"
   "if (lt > sc.wt('kebakar') - 0.1) { api(W, lt, PT(-0.5, 0.1)[0], 1.25, PT(-0.5, 0.1)[2], 1.6); W.fx((fx, t, hh) => { for (let i = 0; i < 60; i++) { const q = (t * 1.2 + hh(i)) % 1, p = PT(-0.7 + (hh(i * 2) - 0.5) * 1.2, 0.1); fx.put(p[0], 0.1 + q * 1.8, p[2] + 0.2, 0.12 * (1 - q) + 0.04, 1 - q, q < 0.3 ? '#ffe08a' : '#ff5a2a'); } }); }"
   "bd(W, 't_kp', 'KAPSAISIN 🧪', PT(0.2, 1.4, 2.6), pop(sc, lt, 'kapsaisin') * out(sc, lt, 'ketipu'), { ...NAVY, w: 1.8 }); bd(W, 't_sn', 'SENSOR PANAS: AKTIF 🔥', PT(0.2, 1.4, 2.6), pop(sc, lt, 'ketipu'), { ...RED, w: 2.4 });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 6 }, { who: 'kamu', size: 'ms', az: A - 4 }, sc.wt('Otak'));",
 'senjata': "gang(W, lt, tg); const g = W.prop('cbG', (L) => cabe(L), { pos: PT(0.3, 2.2, 1.7), rot: [0, RY, Math.PI / 2 - 0.15], scale: 3.2 * pop(sc, lt, 'senjata', 0.1, 0.35) });"
   "W.prop('hm', (L) => L.R.papan('', { w: 0.5, h: 0.12, posts: false, bg: '#3a4a2a' }), { pos: PT(0.3, 2.2, 3.4), rot: [0, RY, 0], scale: pop(sc, lt, 'senjata') });"
   "const tk = PT(-0.9 + clamp((lt - sc.wt('ngusir')) / 0.8) * -1.8, 0.8); W.prop('tk', (L) => tikus(L), { pos: tk, rot: [0, RY + (lt > sc.wt('ngusir') ? Math.PI : 0) - Math.PI / 2, 0], scale: 1.6 });"
   "bd(W, 'j_nh', 'NAH, INI GILANYA', PT(0.2, 1.0, 2.6), pop(sc, lt, 'gilanya') * out(sc, lt, 'senjata'), { ...WHT, w: 2.0 }); bd(W, 'j_sj', 'SENJATA ANTI-TIKUS 🐀❌', PT(0.2, 1.0, 2.6), pop(sc, lt, 'senjata'), { ...RED, w: 2.6 });"
   "hd(W, cam, lt, sc, { who: [], prop: 'cbG', size: 4.2, az: A + 8 }, { az: A - 6, size: 3.8 });",
 'tikus': "gang(W, lt, tg); W.prop('cb', (L) => cabe(L), { pos: PT(0.2, 0.3, 0.02), rot: [0, RY + 0.3, 0], scale: 1.3 }); W.prop('tk', (L) => tikus(L), { pos: PT(-0.5, 0.3, 0.02 + Math.abs(Math.sin(tg * 10)) * 0.03), rot: [0, RY - 0.2, 0], scale: 1.2 });"
   "W.fx((fx, t, hh) => { if (lt < sc.wt('ngunyah')) return; for (let i = 0; i < 40; i++) { const q = (t * 1.5 + hh(i)) % 1, p = PT(-0.05 + (hh(i * 3) - 0.5) * 0.6, 0.3); fx.put(p[0], 0.05 + Math.sin(q * 3.1) * 0.35, p[2] + 0.1, 0.035, 1 - q, '#f2e8b0'); } });"
   "bd(W, 'k_hc', 'BIJI: HANCUR 💥', PT(0.1, 1.2, 1.9), pop(sc, lt, 'hancur') * out(sc, lt, 'tumbuh'), { ...WHT, w: 1.8 }); bd(W, 'k_tb', 'NGGAK BISA TUMBUH ❌🌱', PT(0.1, 1.2, 1.9), pop(sc, lt, 'tumbuh'), { ...RED, w: 2.4 });"
   "hd(W, cam, lt, sc, { who: [], prop: 'tk', size: 2.2, az: A + 6, el: 20 }, { az: A - 6, size: 2.0 });",
 'burung': "gang(W, lt, tg); W.prop('cb', (L) => cabe(L), { pos: PT(0.0, 0.3, 0.02), rot: [0, RY + 0.3, 0], scale: at(sc, lt, 'ditelen', 0.1, 0.3) > 0.5 ? 0.001 : 1.3 }); const fl = at(sc, lt, 'keluar', 0.0, 1.0);"
   "burung(W, 'br', PT(0.5 + fl * 0.8, 0.4, 0.02 + fl * 1.0), 2.2, lt < sc.wt('ditelen') ? 1 : 0, tg);"
   "const gr = at(sc, lt, 'ketanem', 0.1, 0.8); W.prop('tn', (L) => L.P.pohon(0.4, 7, '#4a9a3a'), { pos: PT(0.9, 1.4, 0.02), scale: gr * 0.9 + 0.001 });"
   "bd(W, 'b_ok', 'PEDES? GAK KERASA 😎', PT(-0.3, 1.0, 2.2), pop(sc, lt, 'Burung') * out(sc, lt, 'utuh'), { ...YEL, w: 2.3 }); bd(W, 'b_ut', 'DITELEN UTUH → TUMBUH 🌱', PT(-0.3, 1.0, 2.2), pop(sc, lt, 'utuh'), { ...GRN, w: 2.6 });"
   "hm(W, cam, lt, sc, { who: [], prop: 'br', size: 2.6, az: A + 4 }, { who: [], prop: 'tn', size: 3.6, az: A - 8 }, sc.wt('keluar'));",
 'akhir': "gang(W, lt, tg); meja(W); W.prop('cb', (L) => cabe(L), { pos: PT(0.6, 0.4, 0.74), rot: [0, RY + 0.4, 0], scale: 0.9 }); burung(W, 'br', PT(0.95, 0.5, 0.74), 1.8, 1, tg);"
   "kamu(W, { expr: lt > sc.wt('nangis') ? 'cry' : 'frown', anim: [{ t: 0, a: 'armsCrossed' }, { t: sc.wt('kepilih'), a: 'slump' }, { t: sc.wt('nangis'), a: 'cry' }], sweat: 0.8 });"
   "bd(W, 'a_kr', 'KURIR RESMI CABE: 🐦', PT(0.2, 1.4, 2.5), pop(sc, lt, 'kurirnya') * out(sc, lt, 'kepilih'), { ...NAVY, w: 2.4 }); bd(W, 'a_kp', 'KAMU: NGGAK KEPILIH 😭', PT(0.2, 1.4, 2.5), pop(sc, lt, 'kepilih') * out(sc, lt, 'kacang'), { ...WHT, w: 2.4 }); bd(W, 'a_kc', 'BURUNG: MAKAN KACANG 🥜', PT(0.2, 1.4, 2.5), pop(sc, lt, 'kacang'), { ...YEL, w: 2.5 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'cb', size: 'fs', az: A + 8 }, { who: [], prop: 'br', size: 1.6, az: A - 6 }, sc.wt('Burungnya'));",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'nangis', type: 'boing', gain: 0.4 }, { scene: 'hook', word: 'kacang', type: 'pop', gain: 0.5 }, { scene: 'sakit', word: 'sakit', type: 'scratch', gain: 0.45 },
    { scene: 'tipu', word: 'kebakar', type: 'boom', gain: 0.35 }, { scene: 'senjata', word: 'senjata', type: 'clang', gain: 0.45 }, { scene: 'tikus', word: 'hancur', type: 'pops', gain: 0.45 },
    { scene: 'burung', word: 'utuh', type: 'chime', gain: 0.45 }, { scene: 'akhir', word: 'kacang', type: 'pop', gain: 0.5 }]"""
MOOD = "{ hook: 'light', sakit: 'light', tipu: 'tense', senjata: 'tense', tikus: 'calm', burung: 'light', akhir: 'light' }"
