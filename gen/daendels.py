FACTS = """ * Facts: Herman Willem Daendels became Governor-General of Java in 1808 and feared a British invasion. He had the Great
 * Post Road (Jalan Raya Pos) built from Anyer (Banten) to Panarukan (East Java), about 1,000 km, mostly 1808–1809, by
 * forced labour raised through the regents (bupati) with almost no funds. Deaths are not recorded; estimates run to the
 * thousands, often quoted as about 12,000 (hedged in the VO). Travel along Java shrank from weeks to roughly a week
 * (hedged "sekitar"). The British still invaded Java in 1811. Today the route is largely the Pantura road.
 * Sources: Wikipedia (Great Post Road, Daendels); Tirto.id; GNFI; UIN Malang journal (Damayanti et al. 2023)."""
OPTS = "{ style: 'bugis' }"
HOOKCARD = {'text': '1.000 KM JALAN\nDIBAYAR PAKE *APA?*', 'tag': 'KISAH NYATA'}
POST = """{ tags: ['#daendels', '#anyerpanarukan', '#pantura', '#sejarahindonesia'], line: 'Jalan Raya Pos Anyer–Panarukan (1808): ±1.000 km, kerja paksa, korbannya diperkirakan ribuan. Sekarang kamu lewatin tiap mudik.' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + open('/home/user/uniquestory/gen/v3_helpers.txt').read() + r"""
  const LK = {
    DAEN: { robe: '#1a2a5a', outfit: 'uniform', hair: 'side', hairColor: '#8a7a6a', bottom: '#e8e4d8', mustache: true },
    BUP: { robe: '#2a2a30', outfit: 'shirt', hat: 'udeng', bottom: '#6a4a2a', mustache: true },
    KAMU: { robe: '#e84a3a', outfit: 'tee', hair: 'tuft', hairColor: '#1a1414', bottom: '#2a3a5a' },
    ING: { robe: '#c8242a', outfit: 'uniform', hair: 'side', hairColor: '#c89a5a', bottom: '#f2f0e6' },
    RODI: [{ robe: '#8a6a4a', outfit: 'tee', hat: 'caping', bottom: '#4a3a2a' }, { robe: '#6a5a3a', outfit: 'shirt', hat: 'udeng', bottom: '#3a2a1a' }, { robe: '#a08060', outfit: 'tee', hair: 'side', hairColor: '#1a1414', bottom: '#5a4a3a' }, { robe: '#5a4a32', outfit: 'tee', hat: 'caping', bottom: '#2a2a22' }],
  };
  const X = 0, Z = 0, A = 150, PT = mkPT(X, Z, A), RY = RYA(A);
  const gy = (W, p) => [p[0], W.groundY(p[0], p[2]) + (p[1] > 0.1 ? p[1] : 0.02), p[2]];
  const lama = (W, lt, tg) => { W.time('sepia'); W.grade({ sat: 0.75, warm: 0.2, vig: 0.42, grain: 0.04, lift: 0.02 }); W.focus(X, Z, 18); };
  const kini = (W, lt, tg) => { W.time('sepia'); W.preset('kampung', lt, tg); rame(W, { sun: 4.4 }); W.grade({ sat: 1.25, warm: 0.1, vig: 0.3, grain: 0.015, lift: 0 }); W.focus(X, Z, 18); };
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, gy(W, p), s, { ...o, ry: RY });
  const rodi = (W, n, lt, o = {}) => { const spots = [[-1.6, 0.6], [1.4, 0.9], [-0.6, 2.0], [2.2, 2.4], [-2.4, 2.8], [0.6, 3.4]]; for (let i = 0; i < n; i++) { const [r, d] = spots[i]; const p = PT(r, d + (o.dz || 0));
      W.actor('rd' + i, LK.RODI[i % 4], p[0], p[2], { expr: o.expr || (i % 2 ? 'worried' : 'determined'), anim: (o.anims || ['dig', 'hammer', 'carryFront', 'dig', 'lift', 'hammer'])[i], sweat: 0.7 }, { h: 1.55, res: i < 2 ? 640 : 320, step: i < 2 ? 0 : 12, dir: FC(A, i % 2 ? 1.4 : -1.4) }); } };
  const batu = (W, key, r, d, s = 0.6, seed = 5) => W.prop(key, (L) => L.Q.batu(6, seed), { pos: gy(W, PT(r, d)), scale: s });
  const daen = (W, o, r = 0.9, d = -0.4) => { const p = PT(r, d); W.actor('daen', LK.DAEN, p[0], p[2], o, { h: 1.68, dir: FC(A, -0.5) }); };
"""
WORLD = {
 'hook': "lama(W, lt, tg); W.grade({ sat: 1.05, warm: 0.16, vig: 0.4, grain: 0.03, lift: 0 }); rodi(W, 6, lt); batu(W, 'bt1', -0.4, 1.2); batu(W, 'bt2', 1.8, 3.0, 0.8, 7);"
   "bd(W, 'h_km', 'ANYER → PANARUKAN · ±1.000 KM', PT(0.2, 3.8, 3.2), 1, { ...NAVY, w: 3.2, font: 'bold 54px Georgia, serif' }); bd(W, 'h_ex', 'EKSKAVATOR ❌', PT(-1.2, 1.4, 2.5), pop(sc, lt, 'ekskavator'), { ...WHT, w: 1.7 }); bd(W, 'h_gj', 'GAJI: Rp 0', PT(1.3, 1.4, 2.5), pop(sc, lt, 'gaji'), { ...RED, w: 1.5 });"
   "hm(W, cam, lt, sc, { who: ['rd0', 'rd1'], size: 'fs', az: A + 6 }, { who: ['rd0', 'rd1', 'rd2'], size: 'ws', az: A - 4 }, sc.wt('ekskavator'));",
 'mudik': "kini(W, lt, tg); const b = W.prop('bus', (L) => L.T.bus({ name: 'MUDIK PANTURA' }), { pos: gy(W, PT(0.4, 5.0)), rot: [0, RY, 0] }); b.userData.roll(0); const n = W.prop('nt', (L) => L.T.notes({ n: 18, spread: 2.0, rise: 3.6, size: 0.7 }), { pos: gy(W, PT(-2.4, 5.0, 1.8)) }); n.userData.on = lt > sc.wt('telolet') - 0.2 ? 1 : 0;"
   "W.prop('mtr', (L) => L.P.motor('#2a5ab8'), { pos: gy(W, PT(0.8, 1.0)), rot: [0, RY + Math.PI / 2, 0] }); const p = PT(-0.4, 0.6); W.actor('kamu', LK.KAMU, p[0], p[2], { expr: lt > sc.wt('panas') ? 'dizzy' : 'frown', anim: [{ t: 0, a: 'checkWatch' }, { t: sc.wt('panas'), a: 'breathHeavy' }, { t: sc.wt('telolet'), a: 'startle' }], sweat: 1 }, { h: 1.55, dir: FC(A, 0.3) });"
   "bd(W, 'm_mc', 'MACET 🚗🚗🚗', PT(0.3, 1.6, 2.7), pop(sc, lt, 'Macet') * out(sc, lt, 'telolet'), { ...WHT, w: 1.8 }); bd(W, 'm_pt', 'PANTURA = JALAN 1808', PT(0.3, 1.6, 2.7), pop(sc, lt, 'telolet', 0.05, 0.25), { ...YEL, w: 2.4, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 10 }, { who: 'kamu', size: 'ms', az: A - 2 }, sc.wt('panas'));",
 'daendels': "lama(W, lt, tg); daen(W, { expr: lt > sc.wt('Daendels') ? 'smug' : 'calm', anim: [{ t: 0, a: 'strut' }, { t: sc.wt('baru'), a: 'handsHips' }, { t: sc.wt('Daendels'), a: 'salute' }] }, 0, 0.4);"
   "for (let i = 0; i < 3; i++) { const p = PT(-1.6 + i * 1.5, 2.4 + (i % 2) * 0.5); W.actor('ab' + i, i ? LK.RODI[i] : LK.BUP, p[0], p[2], { expr: 'worried', anim: i ? 'bow' : 'nervous' }, { h: 1.5, res: 320, step: 12, dir: FC(A, i === 2 ? 1.2 : -1.2) }); }"
   "bd(W, 'd_08', 'JAWA · 1808', PT(-0.6, 1.6, 2.9), pop(sc, lt, 'Tahun'), { ...NAVY, w: 1.7 }); bd(W, 'd_nm', 'H.W. DAENDELS · GUBERNUR JENDERAL', PT(0.2, 1.0, 2.5), pop(sc, lt, 'Daendels'), { ...WHT, w: 3.0, font: 'bold 46px Arial' });"
   "hm(W, cam, lt, sc, { who: 'daen', size: 'ws', az: A + 8 }, { who: 'daen', size: 'ms', az: A }, sc.wt('Herman'));",
 'takut': "lama(W, lt, tg); daen(W, { expr: lt > sc.wt('nyerbu') ? 'shock' : 'worried', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('nyerbu'), a: 'startle' }, { t: sc.wt('cepet'), a: 'point' }], sweat: 0.6 }, 0.6, 0.2);"
   "for (let i = 0; i < 4; i++) { const p = PT(-2.2 + i * 0.6, 2.2 + i * 0.35); W.actor('sd' + i, { robe: '#f2f0e6', outfit: 'uniform', hair: 'side', hairColor: '#3a2a1a', bottom: '#1a2a5a' }, p[0], p[2], { expr: 'determined', anim: lt > sc.wt('pindah') ? 'run' : 'march' }, { h: 1.6, res: 320, step: 12, dir: FC(A, -1.6) }); }"
   "bd(W, 't_ig', 'INGGRIS MAU NYERBU?! 🇬🇧', PT(0.4, 1.4, 2.8), pop(sc, lt, 'Inggris') * out(sc, lt, 'pindah'), { ...RED, w: 2.6, font: 'bold 50px Arial' }); bd(W, 't_uj', 'UJUNG ↔ UJUNG JAWA', PT(0.4, 1.4, 2.8), pop(sc, lt, 'pindah'), { ...YEL, w: 2.3 });"
   "hm(W, cam, lt, sc, { who: 'daen', size: 'ms', az: A + 4 }, { who: ['daen', 'sd1'], size: 'fs', az: A - 8 }, sc.wt('Tentaranya'));",
 'perintah': "lama(W, lt, tg); daen(W, { expr: 'determined', anim: [{ t: 0, a: 'stopHand' }, { t: sc.wt('Anyer'), a: 'point' }, { t: sc.wt('Panarukan'), a: 'pointUp' }] }, -0.8, 0.2);"
   "const k1 = at(sc, lt, 'Anyer', 0.1, 0.3), k2 = at(sc, lt, 'Panarukan', 0.1, 0.3); bd(W, 'p_an', '📍 ANYER (BANTEN)', PT(0.9, 1.2, 2.9), k1 > 0 ? popT(lt, sc.wt('Anyer') - 0.05) : 0.001, { ...WHT, w: 2.1 }); bd(W, 'p_pn', '📍 PANARUKAN (JATIM)', PT(0.9, 1.2, 2.35), k2 > 0 ? popT(lt, sc.wt('Panarukan') - 0.05) : 0.001, { ...WHT, w: 2.3 });"
   "for (let i = 0; i < 9; i++) W.prop('pk' + i, (L) => L.R.papan('', { w: 0.08, h: 0.5, posts: false, bg: '#f2f0e6' }), { pos: gy(W, PT(-0.2 + i * 0.05, 1 + i * 2.2, 0.25)), rot: [0, RY, 0], scale: at(sc, lt, 'jalan', 0.1 - i * 0.08, 0.2) + 0.001 });"
   "hm(W, cam, lt, sc, { who: 'daen', size: 'fs', az: A + 6 }, { who: 'daen', size: 'fs', az: A - 10 }, sc.wt('Anyer'));",
 'duit': "lama(W, lt, tg); daen(W, { expr: lt > sc.wt('paksa') ? 'smug' : 'worried', anim: [{ t: 0, a: 'shrug' }, { t: sc.wt('Solusinya'), a: 'rubHands' }] }, 0.2, 0.1); W.prop('pt', (L) => L.MG.koin(3), { pos: gy(W, PT(0.9, 0.1, 0.9)), scale: 1.4 });"
   "const k = W.prop('kas', (L) => L.R.papan('KAS: Rp ...', { w: 1.4, h: 0.5, posts: true, bg: '#f2ecd8', fg: '#8a1a1a' }), { pos: gy(W, PT(-1.1, 0.8)), rot: [0, RY, 0] });"
   "bd(W, 'u_kp', 'KERJA PAKSA', PT(0.3, 1.2, 2.7), pop(sc, lt, 'paksa'), { ...RED, w: 2.0 });"
   "hd(W, cam, lt, sc, { who: 'daen', size: 'fs', az: A + 4 }, { size: 'ms' });",
 'rodi': "lama(W, lt, tg); rodi(W, 6, lt, { anims: ['dig', 'hammer', 'push', 'dig', 'carryOverhead', 'hammer'] }); batu(W, 'bt1', -0.6, 1.0, 0.9); batu(W, 'bt2', 1.2, 2.2, 1.2, 9); batu(W, 'bt3', -1.8, 3.4, 1.6, 11);"
   "const p = PT(2.0, 0.2); W.actor('bup', LK.BUP, p[0], p[2], { expr: 'angry', anim: [{ t: 0, a: 'callOut' }, { t: sc.wt('Cangkul'), a: 'point' }] }, { h: 1.6, dir: FC(A, -1.4) });"
   "bd(W, 'r_ck', 'CANGKUL · LINGGIS · TANGAN', PT(0.0, 2.6, 2.9), pop(sc, lt, 'Cangkul'), { ...WHT, w: 3.0, font: 'bold 48px Arial' }); bd(W, 'r_cd', 'BUKIT CADAS', PT(-1.8, 4.0, 2.4), pop(sc, lt, 'cadas'), { ...NAVY, w: 1.8 }); puff(W, PT(-1.8, 3.4)[0], 0.5, PT(-1.8, 3.4)[2], sc.wt('dipahat'), lt, '#b8a888', 60, 1.2);"
   "hm(W, cam, lt, sc, { who: ['bup', 'rd0'], size: 'fs', az: A + 6 }, { who: ['rd1', 'rd2'], size: 'fs', az: A - 12 }, sc.wt('Cangkul'));",
 'korban': "lama(W, lt, tg); W.grade({ sat: 0.45, warm: 0.12, vig: 0.55, grain: 0.05, lift: 0.03 }); for (let i = 0; i < 9; i++) W.prop('ns' + i, (L) => L.WK.nisan('|'), { pos: gy(W, PT(-2.0 + (i % 3) * 1.6, 1.2 + Math.floor(i / 3) * 1.4)), rot: [0, RY + (hsh(i) - 0.5) * 0.3, 0], scale: at(sc, lt, 'ribuan', 0.3 - i * 0.07, 0.25) * 0.8 + 0.001 });"
   "const p = PT(-0.4, -0.2); W.actor('ibu', LK.RODI[2], p[0], p[2], { expr: 'cry', anim: 'kneel' }, { h: 1.5, dir: FC(A, 3.9) });"
   "bd(W, 'k_np', 'JUMLAH PASTI: TIDAK DICATAT', PT(0.3, 3.0, 2.9), pop(sc, lt, 'nyatet') * out(sc, lt, 'ribuan'), { ...WHT, w: 3.0, font: 'bold 46px Arial' }); bd(W, 'k_rb', 'PERKIRAAN: RIBUAN · ±12.000?', PT(0.3, 3.0, 2.9), pop(sc, lt, 'ribuan'), { ...NAVY, w: 3.0, font: 'bold 46px Georgia, serif' });"
   "hd(W, cam, lt, sc, { who: 'ibu', toward: PT(0, 2.6), size: 'ws', az: A + 6 }, { az: A - 6 });",
 'cepat': "kini(W, lt, tg); const p = PT(-0.4 + (lt / sc.dur) * 1.6, 0.4); W.actor('pos', { robe: '#e8a03a', outfit: 'uniform', hat: 'peci', bottom: '#2a2a30' }, p[0], p[2], { expr: 'laugh', anim: 'hurry', hold: 'paper' }, { h: 1.55, dir: FC(A, -2.0) });"
   "W.prop('kd', (L) => L.H.kuda(), { pos: gy(W, PT(2.2, 2.8)), rot: [0, RY + 1.2, 0] });"
   "bd(W, 'c_bl', 'DULU: SEBULAN LEBIH 🐢', PT(0.2, 1.6, 2.8), pop(sc, lt, 'dulu') * out(sc, lt, 'seminggu'), { ...WHT, w: 2.5 }); bd(W, 'c_mg', 'JADI: ±SEMINGGU 🐎', PT(0.2, 1.6, 2.8), pop(sc, lt, 'seminggu'), { ...GRN, w: 2.3 });"
   "hd(W, cam, lt, sc, { who: 'pos', size: 'fs', az: A + 4 }, { az: A - 8 });",
 'inggris': "lama(W, lt, tg); for (let i = 0; i < 5; i++) { const p = PT(-2.0 + i * 0.9, 1.4 + (i % 2) * 0.6 - (lt / sc.dur) * 1.0); W.actor('ig' + i, LK.ING, p[0], p[2], { expr: lt > sc.wt('mereka') ? 'laugh' : 'smug', anim: lt > sc.wt('mereka') ? (i % 2 ? 'cheer' : 'thumbsUp') : 'march' }, { h: 1.62, res: i < 2 ? 640 : 320, step: i < 2 ? 0 : 12, dir: FC(A, 0) }); }"
   "const d = PT(2.4, 0.2); if (lt > sc.wt('mereka') - 0.3) W.actor('daen', LK.DAEN, d[0], d[2], { expr: 'cry', anim: 'facepalm' }, { h: 1.68, dir: FC(A, -1.2) });"
   "bd(W, 'i_11', 'INGGRIS · 1811', PT(-0.4, 3.2, 3.0), pop(sc, lt, 'dateng'), { ...RED, w: 1.8 }); bd(W, 'i_mk', 'MAKASIH JALANNYA 👍', PT(0.4, 1.6, 2.6), pop(sc, lt, 'mereka'), { ...YEL, w: 2.3 });"
   "hm(W, cam, lt, sc, { who: ['ig0', 'ig1'], size: 'fs', az: A + 6 }, { who: ['ig2', 'daen'], size: 'fs', az: A - 6 }, sc.wt('Jalannya'));",
 'akhir': "kini(W, lt, tg); const b = W.prop('bus', (L) => L.T.bus({ name: 'MUDIK PANTURA' }), { pos: gy(W, PT(0.4, 5.0)), rot: [0, RY, 0] }); b.userData.roll(0); W.prop('mtr', (L) => L.P.motor('#2a5ab8'), { pos: gy(W, PT(0.8, 1.0)), rot: [0, RY + Math.PI / 2, 0] });"
   "const p = PT(-0.4, 0.6); W.actor('kamu', LK.KAMU, p[0], p[2], { expr: lt > sc.wt('nyawa') ? 'shock' : 'frown', anim: [{ t: 0, a: 'angryStomp' }, { t: sc.wt('inget'), a: 'startle' }, { t: sc.wt('nyawa'), a: 'slump' }] }, { h: 1.55, dir: FC(A, 0.3) });"
   "for (let i = 0; i < 3; i++) { const q = PT(-1.8 + i * 0.7, 2.2 + i * 0.5); W.actor('gh' + i, LK.RODI[i], q[0], q[2], { expr: 'calm', anim: 'dig' }, { h: 1.55, res: 320, step: 12, dir: FC(A, 1.2) }); }"
   "bd(W, 'a_ny', 'DIBAYAR PAKE NYAWA', PT(0.2, 1.8, 2.8), pop(sc, lt, 'nyawa') * out(sc, lt, 'gaji'), { ...NAVY, w: 2.5 }); bd(W, 'a_gj', 'GAJI: Rp 0', PT(0.2, 1.8, 2.8), pop(sc, lt, 'gaji'), { ...RED, w: 1.6 });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'ms', az: A + 6 }, { who: ['kamu', 'gh0'], size: 'fs', az: A - 6 }, sc.wt('dibayar'));",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'kilometer', type: 'boom', gain: 0.35 }, { scene: 'hook', word: 'ekskavator', type: 'scratch', gain: 0.45 }, { scene: 'hook', word: 'gaji', type: 'clang', gain: 0.45 },
    { scene: 'mudik', word: 'telolet', type: 'telolet', gain: 0.4, reps: 1 }, { scene: 'daendels', word: 'Daendels', type: 'gong', gain: 0.4 },
    { scene: 'takut', word: 'nyerbu', type: 'boom', gain: 0.35 }, { scene: 'perintah', word: 'Anyer', type: 'pop', gain: 0.45 }, { scene: 'perintah', word: 'Panarukan', type: 'pop', gain: 0.45 },
    { scene: 'duit', word: 'paksa', type: 'clang', gain: 0.5 }, { scene: 'rodi', word: 'dipahat', type: 'boom', gain: 0.35 },
    { scene: 'cepat', word: 'seminggu', type: 'chime', gain: 0.45 }, { scene: 'inggris', word: 'mereka', type: 'boing', gain: 0.45 }, { scene: 'akhir', word: 'gaji', type: 'clang', gain: 0.5 }]"""
MOOD = "{ hook: 'tense', mudik: 'light', daendels: 'tense', takut: 'tense', perintah: 'tense', duit: 'calm', rodi: 'tense', korban: 'tense', cepat: 'calm', inggris: 'light', akhir: 'tense' }"
