FACTS = """ * Facts: "latchkey urgency" / "key-in-the-door syndrome": a sudden urge to urinate on arriving home, linked to overactive
 * bladder. Thought to be a conditioned (Pavlovian) response: years of going to the toilet right after getting home pair the
 * door/home with voiding. Other triggers: running water, getting into a car, seeing a toilet. Small studies (Clarkson et al.,
 * Univ. of Pittsburgh) tested brain-retraining/mindfulness approaches with early reductions in urgency.
 * Sources: Cleveland Clinic; Univ. of Pittsburgh (Clarkson 2019/2023); Neurourology & Urodynamics."""
OPTS = "{}"
HOOKCARD = {'text': 'KENAPA KEBELETNYA\nPAS DI *DEPAN PINTU?*', 'tag': 'SAINS'}
POST = """{ tags: ['#kebelet', '#sains', '#otak', '#pavlov'], line: 'Namanya latchkey urgency: otak udah dilatih bertahun-tahun kalau pintu rumah = toilet.' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + open('/home/user/uniquestory/gen/v3_helpers.txt').read() + r"""
  const LK = { KAMU: { robe: '#e8a02a', outfit: 'tee', hair: 'spiky', hairColor: '#1a1414', bottom: '#2a3a5a' }, DOK: { robe: '#f4f4f0', outfit: 'shirt', hair: 'side', hairColor: '#2a2a2a', bottom: '#3a3a44', glasses: true } };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4', 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'];
  const X = 0.2, Z = -11, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); };
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const kamu = (W, o, r = -0.5, d = 0, turn = 0.4) => { const p = PT(r, d); W.actor('kamu', LK.KAMU, p[0], p[2], o, { h: 1.55, dir: FC(A, turn) }); };
  const door = (W, k = 0, o = {}) => rig(W, 'pt', (L) => L.M4.pintuRumah(), PT(0.85, 1.1, 0), 0.85, RY - 0.3, { k, look: -0.6, smile: 0.4, ...o });
  const sweat = (W, lt, s = 1) => ({ sweat: s });
"""
WORLD = {
 'hook': "gang(W, lt, tg); const dr = lt > sc.wt('Darurat') - 0.1; door(W, at(sc, lt, 'nyolok', 0, 0.3), dr ? { smile: 1, brow: 0.6, look: -0.8 } : { eyes: lt < sc.wt('kunci') ? 0.7 : 0 }); W.ramai('rame');"
   "kamu(W, { expr: dr ? 'shock' : lt > sc.wt('Aman') ? 'smug' : 'determined', sweat: dr ? 1 : 0, anim: [{ t: 0, a: 'hurry' }, { t: sc.wt('Aman'), a: 'thumbsUp' }, { t: sc.wt('kunci'), a: 'idle' }, { t: sc.wt('Darurat') - 0.1, a: 'panic' }] }, -0.15, 0.5, 0.6);"
   "bd(W, 'h_dr', 'DARURAT 🚨🚽', PT(-0.1, 0.7, 2.25), pop(sc, lt, 'Darurat'), { ...RED, w: 1.9 });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 14 }, { who: 'kamu', size: 'fs', az: A + 4, lead: 0.6 }, sc.wt('kunci'));",
 'nama': "gang(W, lt, tg); door(W, 1); kamu(W, { expr: 'worried', sweat: 0.6, anim: 'nervous' }, -0.7, 0.3, 0.8); const p = PT(0.3, 0.6); W.actor('dok', LK.DOK, p[0], p[2], { expr: 'calm', hold: 'paper', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('latchkey'), a: 'present' }] }, { h: 1.62, dir: FC(A, -0.6) });"
   "bd(W, 'n_lk', 'LATCHKEY URGENCY 🔑', PT(0, 0.9, 2.7), pop(sc, lt, 'latchkey'), { ...NAVY, w: 2.4 }); bd(W, 'n_bk', 'BUKAN PERASAAN KAMU DOANG', PT(0, 0.9, 3.25), pop(sc, lt, 'perasaan') * out(sc, lt, 'latchkey'), { ...WHT, w: 2.6, font: 'bold 44px Arial' });"
   "hd(W, cam, lt, sc, { who: ['kamu', 'dok'], size: 'fs', az: A + 6 }, { az: A - 4 });",
 'pavlov': "gang(W, lt, tg); const kb = W.prop('kb', (L) => L.H.kambing('#f2ebe0'), { pos: PT(-0.5, 0.4, 0), rot: [0, RY + 0.5, 0], scale: 1.3 }); kb.userData.tick && kb.userData.tick(tg);"
   "bd(W, 'p_ag', 'ANJING PAVLOV*', PT(-0.5, 0.5, 1.75), pop(sc, lt, 'Pavlov'), { ...YEL, w: 1.6 }); bd(W, 'p_ag2', '*anggep aja', PT(-0.5, 0.5, 1.4), pop(sc, lt, 'Pavlov', 0.4), { ...WHT, w: 1.0, font: 'bold 40px Arial' });"
   "bd(W, 'p_bl', '🔔 → 🤤', PT(-0.4, 0.7, 2.3), pop(sc, lt, 'bel'), { ...WHT, w: 1.3 }); door(W, 1); kamu(W, { expr: lt > sc.wt('kebelet') ? 'shock' : 'smug', sweat: lt > sc.wt('kebelet') ? 1 : 0, anim: [{ t: 0, a: 'point' }, { t: sc.wt('Kamu'), a: 'idle' }, { t: sc.wt('kebelet'), a: 'jogPlace' }] }, 0.4, 0.2, -0.3);"
   "bd(W, 'p_pt', '🚪 → 😰🚽', PT(0.6, 0.6, 2.4), pop(sc, lt, 'pintu'), { ...RED, w: 1.5 });"
   "hm(W, cam, lt, sc, { prop: 'kb', size: 3.6, az: A + 24 }, { who: 'kamu', prop: 'pt', size: 'fs', az: A - 2 }, sc.wt('Kamu'));",
 'latih': "gang(W, lt, tg); door(W, 1); rig(W, 'kl', (L) => L.MG.kloset(), PT(-0.8, 0.0, 0), 0.9, RY + 0.4);"
   "const n = Math.min(4, Math.floor((lt / Math.max(0.1, sc.wt('Otak'))) * 4)); kamu(W, { expr: 'smile', anim: [{ t: 0, a: 'hurry' }, { t: sc.wt('Otak'), a: 'thinking' }] }, 0.1, 0.4, -0.4);"
   "for (let i = 0; i < 4; i++) bd(W, 'l_d' + i, 'HARI KE-' + [1, 100, 1000, 3000][i], PT(-1.2 + i * 0.8, 1.2, 2.75 - (i % 2) * 0.5), i < n && lt < sc.wt('Otak') ? 1 : 0, { ...WHT, w: 1.0, font: 'bold 40px Arial' });"
   "bd(W, 'l_eq', '🚪 = 🚽', PT(0, 0.9, 2.7), pop(sc, lt, 'toilet'), { ...YEL, w: 1.5 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'kl', size: 'fs', az: A + 6 }, { az: A - 2 });",
 'sinyal': "gang(W, lt, tg); door(W, 1); kamu(W, { expr: lt > sc.wt('lepas') ? 'shock' : 'worried', sweat: 1, anim: [{ t: 0, a: 'nervous' }, { t: sc.wt('lepas'), a: 'panic' }] }, -0.3, 0.2, 0.5);"
   "const o = PT(0.3, 0.3, 1.3); rig(W, 'ot', (L) => L.M3.otak(), o, 0.4 * pop(sc, lt, 'otak'), RY, { glow: Math.sin(tg * 14) > 0 ? 1 : 0.3 });"
   "if (lt > sc.wt('sinyal')) W.fx((fx, t, hh) => { for (let i = 0; i < 30; i++) { const q = (t * 1.5 + hh(i)) % 1; fx.put(o[0] + (hh(i * 3) - 0.5) * 0.15, o[1] - q * 1.4, o[2] + 0.2, 0.06, 1 - q, '#7ad8ff'); } });"
   "bd(W, 's_lp', 'NOTIF: BOLEH LEPAS ⚠️', PT(0.2, 0.8, 2.45), pop(sc, lt, 'lepas'), { ...RED, w: 2.2 }); bd(W, 's_kk', 'KANDUNG KEMIH 💧', PT(0.2, 0.8, 2.45), pop(sc, lt, 'Kandung') * out(sc, lt, 'lepas'), { ...WHT, w: 1.8 });"
   "hd(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 6 }, { size: 'fs', az: A - 4 });",
 'pemicu': "gang(W, lt, tg); const m = W.prop('mt', (L) => L.P.motor(), { pos: PT(0.9, 0.5, 0), rot: [0, RY - 1.2, 0] }); rig(W, 'kl', (L) => L.MG.kloset(), PT(-0.9, 0.6, 0), 0.9, RY + 0.4);"
   "kamu(W, { expr: 'shock', sweat: 1, anim: [{ t: 0, a: 'shrug' }, { t: sc.wt('air'), a: 'startle' }, { t: sc.wt('mobil'), a: 'nervous' }, { t: sc.wt('toilet') - 0.2, a: 'panic' }] }, 0, 0, 0);"
   "if (lt > sc.wt('air')) W.fx((fx, t, hh) => { const p = PT(-0.6, 0.2, 1.4); for (let i = 0; i < 40; i++) { const q = (t * 2 + hh(i)) % 1; fx.put(p[0] + (hh(i * 5) - 0.5) * 0.08, p[1] - q * 1.3, p[2], 0.04, 0.9, '#8ad0ff'); } });"
   "bd(W, 'e_ai', '💧 AIR NGALIR', PT(-0.8, 0.9, 2.9), pop(sc, lt, 'air'), { ...WHT, w: 1.5 }); bd(W, 'e_mb', '🚗 MASUK MOBIL', PT(0.8, 0.9, 2.9), pop(sc, lt, 'mobil'), { ...WHT, w: 1.6 }); bd(W, 'e_tl', '🚽 LEWAT TOILET', PT(0, 0.9, 3.45), pop(sc, lt, 'toilet'), { ...RED, w: 1.7 });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 6 }, { who: 'kamu', size: 'ws', az: A - 4 }, sc.wt('mobil'));",
 'latihan': "gang(W, lt, tg); door(W, 1); kamu(W, { expr: lt > sc.wt('berkurang') ? 'smile' : 'calm', eyes: lt < sc.wt('berkurang') ? 'closed' : undefined, sit: true, anim: 'sitFloor' }, -0.2, 0.2, 0.3); const p = PT(0.6, 0.7); W.actor('dok', LK.DOK, p[0], p[2], { expr: 'smile', hold: 'paper', anim: 'write' }, { h: 1.62, dir: FC(A, -0.8) });"
   "bd(W, 't_mf', 'MINDFULNESS 🧘', PT(-0.2, 0.7, 2.2), pop(sc, lt, 'mindfulness'), { ...GRN, w: 1.8 }); bd(W, 't_kb', 'KEBELET ↓📉', PT(0.5, 0.9, 2.8), pop(sc, lt, 'berkurang'), { ...YEL, w: 1.6 });"
   "hd(W, cam, lt, sc, { who: ['kamu', 'dok'], size: 'fs', az: A + 6 }, { az: A - 4 });",
 'akhir': "gang(W, lt, tg); const pull = lt > sc.wt('manggil'); door(W, 1, pull ? { smile: 1, brow: 0.7, look: -0.9, open: 0.35 + Math.sin(tg * 5) * 0.08 } : { look: -0.6, smile: 0.5 }); kamu(W, { expr: pull ? 'shock' : lt > sc.wt('pintu') ? 'worried' : 'smug', sweat: pull ? 1 : 0, anim: [{ t: 0, a: 'drink' }, { t: sc.wt('pintu'), a: 'startle' }, { t: sc.wt('kerasa'), a: 'nervous' }, { t: sc.wt('manggil') - 0.1, a: 'panic' }] }, -0.15, 0.6, 0.6);"
   "bd(W, 'a_ai', 'BUKAN SALAH AIR 🥤', PT(0.2, 0.7, 2.3), pop(sc, lt, 'air') * out(sc, lt, 'pintu'), { ...WHT, w: 1.9 }); bd(W, 'a_pt', 'PINTU: “SINI…” 🚪', PT(0.2, 0.7, 2.3), pop(sc, lt, 'manggil'), { ...RED, w: 1.9 });"
   "hd(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 8, lead: 0.6 }, { az: A + 2 });",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'nyolok', type: 'click', gain: 0.5 }, { scene: 'hook', word: 'Darurat', type: 'boing', gain: 0.45 }, { scene: 'nama', word: 'latchkey', type: 'pop', gain: 0.45 },
    { scene: 'pavlov', word: 'bel', type: 'chime', gain: 0.5 }, { scene: 'pavlov', word: 'kebelet', type: 'boing', gain: 0.45 }, { scene: 'latih', word: 'toilet', type: 'pop', gain: 0.45 },
    { scene: 'sinyal', word: 'lepas', type: 'whoosh', gain: 0.45 }, { scene: 'pemicu', word: 'toilet', type: 'boing', gain: 0.4 }, { scene: 'latihan', word: 'berkurang', type: 'chime', gain: 0.45 }, { scene: 'akhir', word: 'manggil', type: 'boom', gain: 0.35 }]"""
MOOD = "{ hook: 'light', nama: 'calm', pavlov: 'light', latih: 'light', sinyal: 'tense', pemicu: 'light', latihan: 'calm', akhir: 'light' }"
