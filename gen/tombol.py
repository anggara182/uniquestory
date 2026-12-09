FACTS = """ * Facts: New York Times (27 Feb 2004, "For Exasperated Pedestrians, Buttons Do Nothing"): of the ~3,250 walk-request
 * buttons in New York City, more than 2,500 no longer did anything — signals had moved to computer-controlled timing
 * (from the late 1970s/80s); removing the buttons was judged too costly, so most stayed. Elevator "door close" buttons:
 * the elevator industry (NEII, quoted by the NYT) says many have been disabled for normal use since the Americans with
 * Disabilities Act (1990) requires doors to stay open long enough for people using wheelchairs/crutches; "door open"
 * works. Psychologist Ellen Langer (Harvard): such buttons give an illusion of control, which lowers stress. Term:
 * "placebo buttons".
 * Sources: NYT 2004 via Design Observer / 99% Invisible; CBS Boston; Global News reality check; Popular Science."""
OPTS = "{}"
POST = """{ tags: ['#tombolpalsu', '#faktaunik', '#psikologi', '#plasebo', '#kota'],
      caption: 'Tombol nyebrang yang kamu pencet berkali-kali… bisa jadi NGGAK NYAMBUNG ke mana-mana 🤡\\n\\nNew York 2004: lebih dari 2.500 tombol penyeberangan ternyata nggak ngaruh, lampunya diatur komputer. Tombol tutup pintu lift di Amerika juga banyak yang dimatiin sejak 1990. Namanya: tombol plasebo.\\n\\nKamu tim pencet sekali atau lima kali? 👇\\n\\n#tombolpalsu #faktaunik #psikologi #plasebo #kota #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#e8823a', outfit: 'tee', hair: 'tuft', hairColor: '#2a1a14', bottom: '#3a5a8a' },
    WRT: { robe: '#3a4a6a', outfit: 'suit', hair: 'side', hairColor: '#2a2022', bottom: '#2a2a30', glasses: true, tie: true },
    PSI: { robe: '#f4f4f0', outfit: 'shirt', hair: 'bun', hairColor: '#8a8a90', bottom: '#4a3a5a', glasses: true },
    TUK: [{ robe: '#3a5a8a', outfit: 'shirt', hat: 'worker', bottom: '#2a2a30' }, { robe: '#c86a2a', outfit: 'tee', hat: 'worker', bottom: '#2a2a30', stubble: true }],
    OMA: { robe: '#7a3aa8', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f0e6', glasses: true },
  };
  const JX = 300, PX = JX - 8.0, PZ = 7.0, LX = JX - 14, LZ = 8.2;
  const kota = (W, lt, tg, n = 20) => { W.preset('jkt', lt, tg); W.lampu({ r: 1, n: Math.max(1, n - Math.floor(lt)) }); rame(W, { sun: 4.4 }); W.focus(PX, PZ, 16); };
  const tiang = (W, set = {}, s = 1) => rig(W, 'tg', (L) => L.M2.tiangTombol(), [PX, 0.04, PZ], s, Math.PI, set);
  const kamu = (W, o, x = PX - 0.55, z = PZ + 0.35, dir = [0.7, -0.5]) => W.actor('kamu', LK.KAMU, x, z, o, { h: 1.55, dir });
  const press = (lt, t0, n = 5, gap = 0.28) => { const e = lt - t0; if (e < 0 || e > n * gap) return 0; return Math.max(0, Math.sin((e / gap) * Math.PI)); };
  const lift = (W, open = 0) => rig(W, 'lf', (L) => L.M2.lift({ label: 'LIFT · 13' }), [LX, 0.04, LZ], 1, Math.PI, { open });
"""
WORLD = {
 'hook': "kota(W, lt, tg, 30); const p = press(lt, 0.2, 9, 0.3); tiang(W, { press: p });"
   "kamu(W, { expr: lt > sc.wt('prank') ? 'shock' : lt > sc.wt('nggak') ? 'worried' : 'determined', anim: lt < sc.wt('nggak') ? 'push' : lt < sc.wt('prank') ? 'scratchHead' : 'startle', animT0: lt > sc.wt('prank') ? sc.wt('prank') : 0 });"
   "board(W, 'kb', 'KABEL: ❌', [PX + 0.6, 2.4, PZ - 0.2], pop(sc, lt, 'nyambung') * out(sc, lt, 'prank'), { ...WHT, w: 1.3, ry: Math.PI });"
   "board(W, 'pr', 'PRANK 🤡', [PX + 0.6, 3.0, PZ - 0.2], pop(sc, lt, 'prank'), { ...RED, w: 1.4, ry: Math.PI }); board(W, 'kt', 'BY: KOTA', [PX + 0.6, 2.45, PZ - 0.2], pop(sc, lt, 'kota'), { ...YEL, w: 1.3, ry: Math.PI });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'tg', size: 'fs', az: 196 }, { who: 'kamu', toward: 'tg', size: 'ms', az: 186 }, sc.wt('prank'));",
 'pencet': "kota(W, lt, tg, 18); const ts = ['Pencet', 'lagi', 'lima']; let p = 0; ts.forEach((w, i) => { p = Math.max(p, press(lt, sc.wt(w, i === 1 ? 0 : 0), i === 2 ? 5 : 1, 0.3)); }); tiang(W, { press: p });"
   "kamu(W, { expr: lt > sc.wt('ijo') ? 'angry' : lt > sc.wt('kasian') ? 'worried' : 'determined', anim: lt > sc.wt('ijo') ? 'angryStomp' : lt > sc.wt('kasian') ? 'rubHands' : 'push' });"
   "const nP = ts.filter((w) => lt > sc.wt(w)).length; board(W, 'cnt', 'PENCET ×' + [0, 1, 2, 5][nP], [PX + 0.6, 2.6, PZ - 0.2], nP ? popT(lt, sc.wt(ts[nP - 1]), 0.2) : 0.001, { ...WHT, w: 1.3, ry: Math.PI });"
   "board(W, 'ij', 'LAMPU: 🔴 (TETEP)', [PX + 0.6, 3.15, PZ - 0.2], pop(sc, lt, 'ijo'), { ...RED, w: 1.8, ry: Math.PI, font: 'bold 50px Arial' });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'tg', size: 'fs', az: 168 }, { az: 176 });",
 'newyork': "kota(W, lt, tg, 14); tiang(W, {}, lt > sc.wt('dua') ? 1.0 : 1); W.prop('kr', (L) => L.MG.koran('KORAN NEW YORK', 'TOMBOL MATI', { date: '2004' }), { pos: [PX - 1.4, 0.04, PZ + 0.1], rot: [0, Math.PI + 0.4, 0], scale: pop(sc, lt, 'Koran') * 1.1 });"
   "W.actor('wrt', LK.WRT, PX - 0.6, PZ + 0.4, { expr: lt > sc.wt('dua') ? 'shock' : 'determined', anim: [{ t: 0, a: 'write' }, { t: sc.wt('ngecek'), a: 'push' }, { t: sc.wt('dua'), a: 'startle' }], hold: lt < sc.wt('ngecek') ? 'paper' : undefined }, { h: 1.7, dir: [0.8, -0.4] });"
   "board(W, 'ny', 'NEW YORK · 2004 🗽', [PX - 0.3, 3.2, PZ - 0.1], pop(sc, lt, 'New') * out(sc, lt, 'dua'), { ...NAVY, w: 2.1, ry: Math.PI });"
   "board(W, 'n2', '2.500+ TOMBOL', [PX - 0.3, 3.2, PZ - 0.1], pop(sc, lt, 'dua'), { ...RED, w: 2.0, ry: Math.PI }); board(W, 'n3', 'NGGAK NGARUH ❌', [PX - 0.3, 2.62, PZ - 0.1], pop(sc, lt, 'ngaruh'), { ...YEL, w: 1.9, ry: Math.PI });"
   "hm(W, cam, lt, sc, { who: 'wrt', prop: 'tg', size: 'ws', az: 188 }, { who: 'wrt', toward: 'tg', size: 'fs', az: 196 }, sc.wt('ngecek'));",
 'mati': "kota(W, lt, tg, 10); tiang(W, { press: press(lt, 0.2, 3) }); W.prop('pc', (L) => L.MG.komputer({ label: 'JADWAL ⏱️' }), { pos: [PX + 1.6, 0.04, PZ + 0.6], rot: [0, Math.PI - 0.3, 0], scale: pop(sc, lt, 'komputer') * 0.8 });"
   "kamu(W, { expr: lt > sc.wt('hiasan') ? 'cry' : 'worried', anim: [{ t: 0, a: 'push' }, { t: sc.wt('komputer'), a: 'lookAround' }, { t: sc.wt('hiasan'), a: 'slump' }] });"
   "board(W, 'rk', 'BUKAN RUSAK', [PX + 0.4, 2.7, PZ - 0.1], pop(sc, lt, 'rusak') * out(sc, lt, 'komputer'), { ...WHT, w: 1.6, ry: Math.PI });"
   "board(W, 'hs', 'HIASAN 🎀', [PX + 0.2, 2.25, PZ - 0.1], pop(sc, lt, 'hiasan'), { ...YEL, w: 1.3, ry: Math.PI });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'tg', size: 'fs', az: 186 }, { who: 'kamu', prop: 'pc', size: 'fs', az: 200 }, sc.wt('komputer'));",
 'dicabut': "kota(W, lt, tg, 8); const pull = lt < sc.wt('dibiarin') ? Math.sin(lt * 9) * 0.04 : 0; rig(W, 'tg', (L) => L.M2.tiangTombol(), [PX, 0.04 + Math.max(0, pull), PZ], 1, Math.PI, { press: press(lt, sc.wt('pencet'), 3) });"
   "for (let i = 0; i < 2; i++) W.actor('tk' + i, LK.TUK[i], PX + (i ? 0.55 : -0.55), PZ - 0.2, { expr: lt > sc.wt('mahal') ? 'shock' : 'determined', anim: lt < sc.wt('dibiarin') ? 'pull' : 'shrug', animT0: i * 0.2 }, { h: 1.62 * (lt < sc.wt('Kamu') ? 1 : 0.001), dir: [i ? -1 : 1, -0.2] });"
   "kamu(W, { expr: lt > sc.wt('arah') ? 'cry' : 'worried', anim: lt > sc.wt('pencet') ? 'push' : 'idle' }, PX - 0.55, PZ + 0.35 + (lt < sc.wt('Kamu') ? 50 : 0));"
   "board(W, 'mh', 'CABUT = 💸💸💸', [PX, 2.8, PZ - 0.4], pop(sc, lt, 'mahal') * out(sc, lt, 'Kamu'), { ...RED, w: 1.8, ry: Math.PI });"
   "board(W, 'sa', 'HUBUNGAN SATU ARAH 💔', [PX, 2.8, PZ - 0.4], pop(sc, lt, 'satu'), { ...WHT, w: 2.3, ry: Math.PI, font: 'bold 46px Arial' });"
   "hm(W, cam, lt, sc, { who: ['tk0', 'tk1'], size: 'fs', az: 180 }, { who: 'kamu', toward: 'tg', size: 'fs', az: 174 }, sc.wt('Kamu'));",
 'lift': "kota(W, lt, tg, 6); W.focus(LX, LZ, 16); lift(W, 1); const p = press(lt, sc.wt('tutup'), 6, 0.25);"
   "kamu(W, { expr: lt > sc.wt('ngaruh') ? 'angry' : 'determined', anim: lt > sc.wt('tutup') ? 'push' : 'phone', hold: lt < sc.wt('tutup') ? 'hp' : undefined }, LX + 1.05, LZ - 0.45, [-0.6, 1]);"
   "board(W, 'gl', 'NAH, INI GILANYA', [LX, 3.2, LZ - 0.5], pop(sc, lt, 'gilanya') * out(sc, lt, 'tutup'), { ...YEL, w: 2.0, ry: Math.PI, font: 'bold 50px Arial' });"
   "board(W, 'tp', '▶◀ TUTUP = ❌', [LX, 3.2, LZ - 0.5], pop(sc, lt, 'tutup') * out(sc, lt, 'sembilan'), { ...RED, w: 1.9, ry: Math.PI });"
   "board(W, 'yr', 'SEJAK 1990', [LX, 3.2, LZ - 0.5], pop(sc, lt, 'sembilan'), { ...NAVY, w: 1.7, ry: Math.PI });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'lf', size: 'fs', az: 196 }, { who: 'kamu', toward: [LX + 1.6, LZ + 0.3], size: 'ms', az: 172 }, sc.wt('tutup'));",
 'hukum': "kota(W, lt, tg, 4); W.focus(LX, LZ, 16); lift(W, 1);"
   "const wk = clamp((lt - sc.wt('kursi') + 0.4) / 2.2); W.actor('oma', LK.OMA, LX - 1.8 + ease(wk) * 1.6, LZ - 0.6, { expr: 'smile', walk: wk > 0 && wk < 1, anim: wk >= 1 ? 'wave' : undefined, walkSpeed: 0.5 }, { h: 1.5, dir: [1, 0.4] });"
   "kamu(W, { expr: lt > sc.wt('Pajangan') ? 'shock' : 'calm', anim: [{ t: 0, a: 'nod' }, { t: sc.wt('Pajangan'), a: 'facepalm' }] }, LX + 1.05, LZ - 0.45, [-0.6, 1]);"
   "board(W, 'uu', 'UU ADA 1990 ♿', [LX, 3.2, LZ - 0.5], pop(sc, lt, 'undang') * out(sc, lt, 'Pajangan'), { ...NAVY, w: 1.8, ry: Math.PI }); board(W, 'pj', 'PAJANGAN 🖼️', [LX, 3.2, LZ - 0.5], pop(sc, lt, 'Pajangan'), { ...YEL, w: 1.6, ry: Math.PI });"
   "hd(W, cam, lt, sc, { who: ['oma', 'kamu'], prop: 'lf', size: 'fs', az: 182 }, { az: 176 });",
 'tamat': "kota(W, lt, tg, 3); W.focus(LX, LZ, 16); const op = lt > sc.wt('buka') ? clamp((lt - sc.wt('buka')) / 0.6) : 0.5 - 0.5 * clamp((lt - 0.3) / 0.6); lift(W, op);"
   "kamu(W, { expr: lt > sc.wt('jalan') ? 'shock' : lt > sc.wt('belum') ? 'worried' : 'smug', anim: lt > sc.wt('buka') ? 'startle' : 'armsCrossed', animT0: lt > sc.wt('buka') ? sc.wt('buka') : 0 }, LX + 1.05, LZ - 0.45, [-0.6, 1]);"
   "tamat(W, sc, lt, [LX + 0.3, 3.0, LZ - 0.6], Math.PI);"
   "board(W, 'bk', '◀▶ BUKA = ✅', [LX, 3.2, LZ - 0.5], pop(sc, lt, 'buka'), { ...GRN, w: 1.8, ry: Math.PI });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'lf', size: 'fs', az: 188 }, { az: 182 });",
 'plasebo': "kota(W, lt, tg, 20); const p = press(lt, sc.wt('Pencet'), 4); tiang(W, { press: p, glow: p > 0.5 ? 0.8 : 0 });"
   "W.actor('psi', LK.PSI, PX - 1.5, PZ + 0.5, { expr: 'smile', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('kendali'), a: 'pointUp' }, { t: sc.wt('tenang'), a: 'present' }] }, { h: 1.6, dir: [0.8, -0.5] });"
   "kamu(W, { expr: lt > sc.wt('tenang') ? 'laugh' : 'calm', anim: lt > sc.wt('Pencet') ? 'push' : 'idle', animT0: sc.wt('Pencet') });"
   "board(W, 'ps', 'KATA PSIKOLOG 🧠', [PX - 1.3, 3.0, PZ + 0.2], pop(sc, lt, 'psikolog') * out(sc, lt, 'kendali'), { ...NAVY, w: 1.9, ry: Math.PI });"
   "board(W, 'kd', 'RASA PUNYA KENDALI 🎮', [PX - 1.0, 3.0, PZ + 0.2], pop(sc, lt, 'kendali'), { ...YEL, w: 2.2, ry: Math.PI, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: 'psi', toward: 'tg', size: 'fs', az: 190 }, { who: ['psi', 'kamu'], size: 'fs', az: 184 }, sc.wt('Pencet'));",
 'nama': "kota(W, lt, tg, 16); tiang(W, { glow: 0.6 }); W.prop('pil', (L) => L.R.papan('💊', { w: 0.9, h: 0.9, posts: false, bg: '#ffffff', fg: '#1a1a20', font: 'bold 150px Arial' }), { pos: [PX + 0.7, 1.9, PZ - 0.2], rot: [0, Math.PI, Math.sin(lt * 3) * 0.2], scale: pop(sc, lt, 'obat') });"
   "kamu(W, { expr: lt > sc.wt('jari') ? 'laugh' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('obat'), a: 'scratchHead' }, { t: sc.wt('jari'), a: 'laughBig' }] });"
   "board(W, 'tp', 'TOMBOL PLASEBO', [PX + 0.3, 3.1, PZ - 0.3], pop(sc, lt, 'plasebo'), { ...RED, w: 2.1, ry: Math.PI }); board(W, 'jr', 'OBAT BUAT JARI ☝️', [PX + 0.3, 2.55, PZ - 0.3], pop(sc, lt, 'jari'), { ...WHT, w: 1.9, ry: Math.PI, font: 'bold 50px Arial' });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'tg', size: 'fs', az: 200 }, { az: 192 });",
 'akhir': "kota(W, lt, tg, 30); const p = press(lt, 0.2, 5); tiang(W, { press: p });"
   "kamu(W, { expr: lt > sc.wt('curhat') ? 'cry' : lt > sc.wt('sadar') ? 'shock' : 'determined', anim: lt > sc.wt('curhat') ? 'sitTalk' : lt > sc.wt('sadar') ? 'startle' : 'push', say: lt > sc.wt('curhat') ? 'Ijo dong…' : undefined, sayLeft: 'topR' }, PX - 0.5, PZ + 0.3, [0.8, -0.3]);"
   "board(W, 'l5', 'PENCET ×5 LAGI?', [PX + 0.6, 2.7, PZ - 0.2], pop(sc, lt, 'lima') * out(sc, lt, 'sadar'), { ...WHT, w: 1.8, ry: Math.PI });"
   "board(W, 'ct', 'CURHAT SAMA TIANG 🫠', [PX + 0.5, 3.0, PZ - 0.2], pop(sc, lt, 'curhat'), { ...YEL, w: 2.2, ry: Math.PI, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'tg', size: 'fs', az: 188 }, { who: 'kamu', toward: 'tg', size: 'ms', az: 196 }, sc.wt('curhat'));",
}
SFX = """[{ scene: 'hook', at: 0.2, type: 'click', gain: 0.5 }, { scene: 'hook', at: 0.5, type: 'click', gain: 0.5 }, { scene: 'hook', at: 0.8, type: 'click', gain: 0.5 }, { scene: 'hook', word: 'prank', type: 'boing', gain: 0.55 }, { scene: 'hook', word: 'kota', type: 'scratch', gain: 0.45 },
    { scene: 'pencet', word: 'Pencet', type: 'click', gain: 0.5 }, { scene: 'pencet', word: 'lagi', type: 'click', gain: 0.5 }, { scene: 'pencet', word: 'lima', type: 'clacks', gain: 0.45 }, { scene: 'pencet', word: 'ijo', type: 'slideDown', gain: 0.5 },
    { scene: 'newyork', word: 'New', type: 'whoosh', gain: 0.4 }, { scene: 'newyork', word: 'dua', type: 'bang', gain: 0.5 },
    { scene: 'mati', word: 'komputer', type: 'tick', gain: 0.45 }, { scene: 'mati', word: 'hiasan', type: 'pop', gain: 0.5 },
    { scene: 'dicabut', word: 'mahal', type: 'chime', gain: 0.4 }, { scene: 'dicabut', word: 'satu', type: 'slideDown', gain: 0.45 },
    { scene: 'lift', word: 'gilanya', type: 'whistle', gain: 0.4 }, { scene: 'lift', word: 'tutup', type: 'clacks', gain: 0.45 },
    { scene: 'hukum', word: 'Pajangan', type: 'boing', gain: 0.5 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 }, { scene: 'tamat', word: 'buka', type: 'chime', gain: 0.5 },
    { scene: 'plasebo', word: 'kendali', type: 'pop', gain: 0.45 }, { scene: 'plasebo', word: 'tenang', type: 'chime', gain: 0.45 },
    { scene: 'nama', word: 'plasebo', type: 'pop', gain: 0.5 }, { scene: 'nama', word: 'jari', type: 'boing', gain: 0.5 },
    { scene: 'akhir', word: 'sadar', type: 'whistle', gain: 0.4 }, { scene: 'akhir', word: 'curhat', type: 'slideDown', gain: 0.5 }]"""
MOOD = "{ hook: 'tense', pencet: 'light', newyork: 'tense', mati: 'calm', dicabut: 'light', lift: 'tense', hukum: 'calm', tamat: 'light', plasebo: 'calm', nama: 'light', akhir: 'light' }"
