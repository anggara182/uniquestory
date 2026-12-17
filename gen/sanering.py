FACTS = """ * Facts: Perppu No. 2/1959 (effective 25 Aug 1959, 06:00 Java time) cut the value of the Rp500 and Rp1,000 notes to
 * Rp50 and Rp100 (holders lost 90 %). Perppu No. 3/1959 froze 90 % of the part of bank deposits above Rp25,000 (VO:
 * "sebagian besar lebihnya"), converted into long-term state bonds (reported as 40 years at 3 %). Aim: absorb the money
 * supply that ballooned in 1957–58 and curb inflation (Finance Minister: Djuanda). Sources: BPK (Perppu 2 & 3/1959 texts),
 * detik.com, Fortune IDN, The Press (Christchurch) 27 Aug 1959."""
OPTS = "{}"
HOOKCARD = {'text': 'TIDUR PUNYA SERIBU\nBANGUN *TINGGAL?*', 'tag': 'KISAH NYATA'}
POST = """{ tags: ['#sanering', '#rupiah', '#sejarahindonesia', '#keuangan'], line: '25 Agustus 1959: uang Rp500 & Rp1.000 nilainya dipotong jadi Rp50 & Rp100, simpanan di atas Rp25.000 sebagian besar dibekukan (Perppu 2 & 3/1959).' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + open('/home/user/uniquestory/gen/v3_helpers.txt').read() + r"""
  const LK = { KAMU: { robe: '#f2ecd8', outfit: 'shirt', hat: 'peci', bottom: '#4a3a2a', mustache: true }, KAKEK: { robe: '#f2ecd8', outfit: 'shirt', hair: 'side', hairColor: '#e8e8e8', beard: true, beardColor: '#e8e8e8', bottom: '#4a3a2a' },
    NENEK: { robe: '#a05a7a', outfit: 'dress', hair: 'bun', hairColor: '#e8e8e8', glasses: true }, COPET: { robe: '#1a1a20', outfit: 'tee', hair: 'mop', hairColor: '#1a1414', bottom: '#2a2a30' } };
  const e50 = (W, lt, tg, ps = []) => { W.era('1950'); W.preset('kota50', lt, tg, {}); for (const [n, op] of ps) W.preset(n, lt, tg, op || {}); rame(W, { sun: 4.2 }); };
  const HX = -8.4, HZ = 23.6, HA = 116, PH = mkPT(HX, HZ, HA), RH = RYA(HA);
  const bh = (W, key, text, r, d, y, s, o = {}) => board(W, key, text, PH(r, d, y), s, { ...o, ry: RH });
  const kamu = (W, o, r = 0, d = 0, who = LK.KAMU) => { const p = PH(r, d); W.actor('kamu', who, p[0], p[2], o, { h: 1.6, dir: FC(HA, 0.2) }); };
  const BKX = 10, BKZ = 66;
"""
WORLD = {
 'hook': "e50(W, lt, tg); const bg = lt > sc.wt('Bangun') - 0.1; kamu(W, { expr: lt > sc.wt('seratus') ? 'scream' : bg ? 'shock' : 'sleepy', anim: bg ? 'startle' : 'breathHeavy', hold: 'note', noteVal: lt > sc.wt('seratus') - 0.1 ? '100' : '1000', armR: 1.3 });"
      "bh(W, 'h_1k', 'Rp 1.000', 0.2, 0.6, 2.35, pop(sc, lt, 'seribu') * out(sc, lt, 'seratus'), { bg: '#5a8a4a', fg: '#f4f0dc', font: 'bold 80px Georgia, serif', w: 1.7, h: 0.6 }); bh(W, 'h_100', 'Rp 100 😱', 0.2, 0.6, 2.35, pop(sc, lt, 'seratus'), { ...RED, w: 1.7, h: 0.6 });"
   "W.focus(HX, HZ, 14); hd(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: HA + 6 }, { size: 'ms' });",
 'bukan': "e50(W, lt, tg); kamu(W, { expr: lt > sc.wt('negara') ? 'shock' : 'frown', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('negara'), a: 'facepalm' }], hold: 'note', noteVal: '100', armR: 1.2 });"
   "const c = PH(1.4, 1.2); W.actor('cp', LK.COPET, c[0], c[2], { expr: 'smug', anim: lt > sc.wt('dirampok') ? 'shrug' : 'sneak' }, { h: 1.55, dir: FC(HA, -1) });"
   "bh(W, 'b_cp', 'DICOPET? ❌', -0.5, 0.8, 2.6, pop(sc, lt, 'dicopet'), { ...WHT, w: 1.5 }); bh(W, 'b_rp', 'DIRAMPOK? ❌', 0.9, 0.8, 2.6, pop(sc, lt, 'dirampok'), { ...WHT, w: 1.6 }); bh(W, 'b_ng', 'KEBIJAKAN NEGARA 🏛️', 0.2, 0.8, 3.15, pop(sc, lt, 'negara'), { ...NAVY, w: 2.4 });"
   "W.focus(HX, HZ, 14); hm(W, cam, lt, sc, { who: ['kamu', 'cp'], size: 'fs', az: HA + 6 }, { who: 'kamu', size: 'ms', az: HA }, sc.wt('negara'));",
 'tanggal': "e50(W, lt, tg, [['radio', { say: lt > sc.wt('berlaku') - 0.2 ? 'Hah?! Pagi ini?' : undefined }]]); board(W, 't_dt', '25 AGUSTUS 1959', [-8.2, 2.8, 5.6], pop(sc, lt, 'Agustus'), { ...NAVY, w: 2.2, ry: Math.PI / 2 + 0.6 }); board(W, 't_jm', 'JAM 06.00 ⏰', [-8.2, 2.25, 5.6], pop(sc, lt, 'enam'), { ...YEL, w: 1.6, ry: Math.PI / 2 + 0.6 });"
   "W.focus(-8, 6, 18); W.cam(cam, [k(0, [-4.5, 1.95, 4.0], [-8.4, 1.35, 6.6], 48), k(sc.dur, [-4.9, 1.85, 4.4], [-8.4, 1.35, 6.6], 42)], lt);",
 'uang': "e50(W, lt, tg, [['antre', { qIdx: 2, qSay: lt > sc.wt('semalem') - 0.2 ? 'Ilang 90%?!' : undefined, qExpr: 'shock' }]]); const by = (w) => pop(sc, lt, w);"
   "board(W, 'u_5', 'Rp 500 → Rp 50', [BKX - 0.2, 3.3, 60.6], by('lima') * out(sc, lt, 'seribu'), { ...WHT, w: 2.2, ry: -Math.PI / 2 + 0.5 }); board(W, 'u_1', 'Rp 1.000 → Rp 100', [BKX - 0.2, 3.3, 60.6], by('seribu') * out(sc, lt, 'Sembilan'), { ...WHT, w: 2.4, ry: -Math.PI / 2 + 0.5 }); board(W, 'u_9', '−90% DALAM SEMALEM', [BKX - 0.2, 3.3, 60.6], by('Sembilan'), { ...RED, w: 2.5, ry: -Math.PI / 2 + 0.5 });"
   "W.focus(10, 62, 28); W.cam(cam, [k(0, [4.0, 2.6, 55.5], [9.5, 2.3, 62], 52), k(sc.dur, [4.4, 2.4, 57.0], [9.5, 2.2, 62], 46)], lt);",
 'kenapa': "e50(W, lt, tg, [['pasar50', { sSay: lt > sc.wt('naik') - 0.1 ? 'Naik lagi, Bu!' : undefined, sExpr: 'talk', bExpr: lt > sc.wt('naik') ? 'shock' : 'worried', bSay: lt > sc.wt('balik') - 0.1 ? 'Disedot?!' : undefined }]]);"
   "board(W, 'k_ub', 'UANG BEREDAR: KEBANYAKAN 💸', [-11.6, 2.9, 71.6], pop(sc, lt, 'beredar') * out(sc, lt, 'naik'), { ...WHT, w: 2.8, ry: Math.PI / 2 + 0.55, font: 'bold 48px Arial' }); board(W, 'k_hg', 'HARGA ⬆️⬆️⬆️', [-11.6, 2.9, 71.6], pop(sc, lt, 'naik') * out(sc, lt, 'nyedot'), { ...RED, w: 1.9, ry: Math.PI / 2 + 0.55 }); board(W, 'k_sd', 'DISEDOT BALIK 🌀', [-11.6, 2.9, 71.6], pop(sc, lt, 'nyedot'), { ...NAVY, w: 2.1, ry: Math.PI / 2 + 0.55 });"
   "W.focus(-12, 72, 18); W.cam(cam, [k(0, [-8.0, 1.75, 69.6], [-11.4, 1.65, 72.1], 46), k(sc.dur, [-8.4, 1.7, 70.1], [-11.4, 1.6, 72.1], 42)], lt);",
 'bank': "e50(W, lt, tg, [['antre', { qIdx: 4, qSay: lt > sc.wt('dibekuin') - 0.1 ? 'Dibekuin?!' : undefined, qExpr: lt > sc.wt('dibekuin') ? 'shock' : 'worried' }]]);"
   "board(W, 'n_tw', 'TAPI TUNGGU ✋', [BKX - 0.2, 3.3, 60.6], pop(sc, lt, 'Tapi') * out(sc, lt, 'nabung'), { ...WHT, w: 1.8, ry: -Math.PI / 2 + 0.5 }); board(W, 'n_25', 'SIMPANAN > Rp 25.000', [BKX - 0.2, 3.3, 60.6], pop(sc, lt, 'Simpanan') * out(sc, lt, 'dibekuin'), { ...NAVY, w: 2.6, ry: -Math.PI / 2 + 0.5 }); board(W, 'n_bk', 'DIBEKUIN 🧊', [BKX - 0.2, 3.3, 60.6], pop(sc, lt, 'dibekuin'), { bg: '#bfe6ff', fg: '#1a3a5a', font: 'bold 60px Arial', w: 1.8, ry: -Math.PI / 2 + 0.5 });"
   "if (lt > sc.wt('dibekuin')) W.fx((fx, t, hh) => { for (let i = 0; i < 80; i++) { const q = (t * 0.3 + hh(i)) % 1; fx.put(BKX - 1.5 + (hh(i * 3) - 0.5) * 3, 4 - q * 3.5, 62 + (hh(i * 5) - 0.5) * 6, 0.05, 0.9, '#e8f6ff'); } });"
   "W.focus(10, 62, 28); W.cam(cam, [k(0, [4.0, 2.6, 55.5], [10, 2.6, 66], 52), k(sc.dur, [4.0, 2.4, 57.5], [10, 2.5, 66], 48)], lt);",
 'utang': "e50(W, lt, tg, [['antre', { qIdx: 4, qSay: lt > sc.wt('Empat') - 0.1 ? '40 tahun?!' : undefined, qExpr: 'shock' }]]);"
   "board(W, 'g_su', 'SURAT UTANG NEGARA 📜', [BKX - 0.2, 3.3, 60.6], pop(sc, lt, 'surat') * out(sc, lt, 'Empat'), { ...WHT, w: 2.6, ry: -Math.PI / 2 + 0.5 }); board(W, 'g_40', 'CAIR: 40 TAHUN LAGI ⏳', [BKX - 0.2, 3.3, 60.6], pop(sc, lt, 'Empat'), { ...RED, w: 2.6, ry: -Math.PI / 2 + 0.5 });"
   "W.focus(10, 62, 28); W.cam(cam, [k(0, [5.0, 2.0, 57.0], [8.6, 1.9, 61.0], 46), k(sc.dur, [5.3, 1.95, 57.6], [8.6, 1.9, 61.0], 40)], lt);",
 'motor': "e50(W, lt, tg); const old = lt > sc.wt('pensiun') - 0.15; kamu(W, { expr: old ? 'shock' : 'smile', anim: old ? 'slump' : [{ t: 0, a: 'proud' }, { t: sc.wt('motor'), a: 'thumbsUp' }], hold: 'note', noteVal: old ? '100' : '1000', armR: 1.2 }, -0.3, 0, old ? LK.KAKEK : LK.KAMU);"
   "W.prop('mt', (L) => L.P.motor('#2a2a30'), { pos: PH(0.9, 0.5, 0.02), rot: [0, RH + Math.PI / 2, 0] }); if (old) puff(W, PH(-0.3, 0)[0], 0.8, PH(-0.3, 0)[2], sc.wt('pensiun') - 0.15, lt, '#f2f0e8', 50, 0.7);"
   "bh(W, 'm_nb', 'NABUNG BUAT MOTOR 🏍️', 0.3, 0.8, 2.7, pop(sc, lt, 'nabung') * out(sc, lt, 'pensiun'), { ...YEL, w: 2.4 }); bh(W, 'm_ps', 'CAIR PAS PENSIUN 👴', 0.3, 0.8, 2.7, pop(sc, lt, 'pensiun'), { ...WHT, w: 2.3 });"
   "W.focus(HX, HZ, 14); hm(W, cam, lt, sc, { who: 'kamu', prop: 'mt', size: 'fs', az: HA + 4 }, { who: 'kamu', size: 'ms', az: HA - 4 }, sc.wt('pensiun'));",
 'akhir': "e50(W, lt, tg); const p = PH(0, 0); W.actor('nenek', LK.NENEK, p[0], p[2], { expr: lt > sc.wt('trauma') ? 'frown' : 'smug', anim: lt > sc.wt('trauma') ? 'armsCrossed' : 'explain', hold: lt > sc.wt('seribu') - 0.2 ? 'note' : undefined, noteVal: '1000', armR: 1.2 }, { h: 1.45, dir: FC(HA, 0.2) });"
   "W.prop('em', (L) => L.MG.emas(5), { pos: PH(0.75, 0.1, 0.55), scale: 1.4 }); W.prop('mj', (L) => L.L5.meja(0.7, 0.5), { pos: PH(0.75, 0.1, 0.02) });"
   "bh(W, 'a_em', 'EMAS > BANK 🪙', 0.3, 0.8, 2.6, pop(sc, lt, 'emas') * out(sc, lt, 'trauma'), { ...YEL, w: 1.9 }); bh(W, 'a_tr', 'BUKAN KUNO. TRAUMA.', 0.3, 0.8, 2.6, pop(sc, lt, 'trauma'), { ...NAVY, w: 2.4 });"
   "W.focus(HX, HZ, 14); hm(W, cam, lt, sc, { who: 'nenek', prop: 'em', size: 'fs', az: HA + 6 }, { who: 'nenek', size: 'fs', az: HA - 2 }, sc.wt('trauma'));",
}
OVER = {}
SFX = """[{ scene: 'hook', word: 'Bangun', type: 'boing', gain: 0.4 }, { scene: 'hook', word: 'seratus', type: 'scratch', gain: 0.5 }, { scene: 'bukan', word: 'negara', type: 'gong', gain: 0.45 },
    { scene: 'tanggal', word: 'enam', type: 'tick', gain: 0.5 }, { scene: 'uang', word: 'lima', type: 'pop', gain: 0.45 }, { scene: 'uang', word: 'seribu', type: 'pop', gain: 0.45 }, { scene: 'uang', word: 'semalem', type: 'slideDown', gain: 0.5 },
    { scene: 'kenapa', word: 'naik', type: 'boing', gain: 0.4 }, { scene: 'bank', word: 'dibekuin', type: 'chime', gain: 0.45 }, { scene: 'utang', word: 'tahun', type: 'clang', gain: 0.45 },
    { scene: 'motor', word: 'pensiun', type: 'boing', gain: 0.45 }, { scene: 'akhir', word: 'trauma', type: 'gong', gain: 0.4 }]"""
MOOD = "{ hook: 'tense', bukan: 'tense', tanggal: 'tense', uang: 'tense', kenapa: 'calm', bank: 'tense', utang: 'light', motor: 'light', akhir: 'calm' }"
