FACTS = """ * Facts: Singapore banned the import and sale of chewing gum from 1 January 1992 (Control of Manufacture Act /
 * Regulation of Imports and Exports regulations) after years of gum litter: stuck in keyholes, mailboxes, lift buttons,
 * under seats; the trigger was vandals sticking gum on the door sensors of the new MRT trains (opened 1987), stopping
 * doors from closing and disrupting service. Offenders selling/importing face fines (first offence up to S$100,000 under
 * the current law; widely reported "up to S$2,000" for littering/spitting). Chewing itself was never illegal. In 2004,
 * after the US-Singapore Free Trade Agreement (signed 2003, in force 1 Jan 2004) and lobbying by Wrigley, therapeutic
 * / dental (health) gum became allowed, sold only by pharmacists or dentists, who initially had to record the buyer's name.
 * Sources: Singapore Infopedia (NLB) "Chewing gum ban"; BBC; Smithsonian Magazine."""
OPTS = "{}"
POST = """{ tags: ['#singapura', '#faktaunik', '#permenkaret', '#sejarah', '#mrt'],
      caption: 'Ada negara yang ngelarang jualan permen karet 🚫 dan gara-garanya… pintu kereta 🚇\\n\\nSingapura, 1 Januari 1992: jualan dan impor permen karet resmi dilarang, setelah permen bekas nempel di sensor pintu MRT sampai keretanya ketahan. Sejak 2004, permen karet kesehatan boleh, tapi belinya di apotek.\\n\\nKamu pernah nempelin permen di kolong meja? Ngaku 👇\\n\\n#singapura #faktaunik #permenkaret #sejarah #mrt #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#3a8ad8', outfit: 'tee', hair: 'tuft', hairColor: '#1a1414', bottom: '#2a2a30' },
    ISENG: { robe: '#2a2a30', outfit: 'tee', hair: 'slick', hairColor: '#1a1414', bottom: '#4a3a2a', stubble: true },
    MEN: { robe: '#f4f4f0', outfit: 'suit', hair: 'side', hairColor: '#2a2022', bottom: '#2a2a30', glasses: true, tie: true },
    US: { robe: '#2a3a6a', outfit: 'suit', hair: 'side', hairColor: '#a87a3a', bottom: '#2a2a30', tie: true },
    APT: { robe: '#f4f4f0', outfit: 'shirt', hair: 'bun', hairColor: '#2a1a14', bottom: '#3a5a7a', glasses: true },
    WARGA: [{ robe: '#c83a6a', outfit: 'dress', hair: 'bob', hairColor: '#1a1414' }, { robe: '#e8c84a', outfit: 'shirt', hair: 'side', hairColor: '#2a2022', bottom: '#2a2a30' }, { robe: '#5a9a5a', outfit: 'tee', hair: 'mop', hairColor: '#3a2a1a', bottom: '#3a3a44' }, { robe: '#8a5ab8', outfit: 'shirt', hat: 'kerudung', hatColor: '#f2e8d8', bottom: '#2a2a30' }],
  };
  const JX = 300, PX = JX - 24.0, PZ = 7.0, LX = JX - 38, LZ = 8.2;
  const kota = (W, lt, tg, f = [PX, PZ]) => { W.preset('jkt', lt, tg); W.lanes(false, true); W.lampu({ r: 1, n: 40 }); rame(W, { sun: 4.4 }); W.focus(f[0], f[1], 16); };
  const kamu = (W, o, x = PX + 0.26, z = PZ + 0.6, dir = [-0.3, -0.7]) => W.actor('kamu', LK.KAMU, x, z, o, { h: 1.55, dir });
  const pak = (W, key, s, pos, ry = 2.0, look = {}) => { const m = W.prop(key, (L) => L.M2.permenKaret({ label: 'PERMEN KARET' }), { pos, rot: [0, ry, 0], scale: s }); if (m.userData.set) m.userData.set(look); return m; };
  const blob = (W, key, pos, s) => W.prop(key, (L) => L.M2.gumpal(), { pos, scale: s });
  const RY = 2.0, fw = (dx, dz) => [LX + dx * Math.cos(RY) + dz * Math.sin(RY), LZ - dx * Math.sin(RY) + dz * Math.cos(RY)];   // local (door) → world; door faces the camera side
  const pintu = (W, open = 0, jam = 0) => rig(W, 'pk', (L) => L.M2.pintuKereta({ label: 'MRT' }), [LX, 0.04, LZ], 1, RY, { open, jam });
  const lift = (W) => rig(W, 'lf', (L) => L.M2.lift({ label: 'LIFT' }), [LX, 0.04, LZ], 1, RY, { open: 0 });
  const atw = (dx, dz, y = 0) => { const q = fw(dx, dz); return [q[0], y, q[1]]; };
  const NRM = [Math.sin(RY), Math.cos(RY)];
  const penumpang = (W, lt, sc, mad) => { for (let i = 0; i < 3; i++) W.actor('w' + i, LK.WARGA[i], ...fw(-1.5 + i * 0.75, 1.3 + (i % 2) * 0.6), { expr: mad ? ['angry', 'worried', 'frown'][i] : 'calm', anim: mad ? ['angryStomp', 'checkWatch', 'tapFoot'][i] : ['phone', 'idle', 'read'][i], hold: !mad && i === 0 ? 'hp' : undefined }, { h: 1.55 + hsh(i) * 0.1, dir: [NRM[0] + 0.3, NRM[1] + 0.4] }); };
"""
WORLD = {
 'hook': "kota(W, lt, tg); const s = pop(sc, lt, 'negara', 0.05, 0.3) * 1.3; pak(W, 'pk0', s, [PX - 0.7, 0.6, PZ + 0.1], 2.0, { brow: lt > sc.wt('ngelarang') ? 1 : 0 });"
   "kamu(W, { expr: lt > sc.wt('pintu') ? 'shock' : lt > sc.wt('ngelarang') ? 'worried' : 'smile', anim: [{ t: 0, a: 'eat' }, { t: sc.wt('ngelarang'), a: 'scratchHead' }, { t: sc.wt('pintu'), a: 'startle' }] });"
   "board(W, 'dl', '🚫 JUALAN PERMEN KARET', [PX - 0.3, 2.8, PZ - 0.1], pop(sc, lt, 'ngelarang') * out(sc, lt, 'pintu'), { ...RED, w: 2.4, ry: 2.0, font: 'bold 48px Arial' });"
   "board(W, 'pt', 'GARA-GARA: PINTU 🚪', [PX - 0.3, 2.8, PZ - 0.1], pop(sc, lt, 'pintu'), { ...YEL, w: 2.3, ry: 2.0, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'pk0', size: 'fs', az: 124 }, { who: 'kamu', toward: 'pk0', size: 'ms', az: 114 }, sc.wt('pintu'));",
 'negara': "kota(W, lt, tg); pak(W, 'pk0', 1.3, [PX - 0.7, 0.6, PZ + 0.1], 2.0, { brow: 1 });"
   "kamu(W, { expr: lt > sc.wt('dilarang') ? 'shock' : 'calm', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('Tetangga'), a: 'point' }, { t: sc.wt('dilarang'), a: 'recoil' }] });"
   "board(W, 'sg', 'SINGAPURA 🇸🇬', [PX - 0.3, 3.2, PZ - 0.1], pop(sc, lt, 'Singapura'), { ...WHT, w: 1.9, ry: 2.0 });"
   "board(W, 'tg', 'TETANGGA SEBELAH 👋', [PX - 0.3, 2.65, PZ - 0.1], pop(sc, lt, 'Tetangga') * out(sc, lt, 'sembilan'), { ...YEL, w: 2.2, ry: 2.0, font: 'bold 48px Arial' }); board(W, 'th', 'SEJAK 1992 🚫', [PX - 0.3, 2.65, PZ - 0.1], pop(sc, lt, 'sembilan'), { ...RED, w: 1.9, ry: 2.0 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'pk0', size: 'fs', az: 112 }, { az: 120 });",
 'kolong': "kota(W, lt, tg, [LX, LZ]); lift(W); blob(W, 'b1', atw(1.0, 0.16, 1.1), pop(sc, lt, 'lift') * 1.4);"
   "W.prop('bk', (L) => L.Q.bangku ? L.Q.bangku() : L.R.mejaPenuh(1), { pos: atw(-1.9, 0.6, 0.04), rot: [0, RY, 0] }); blob(W, 'b0', atw(-1.9, 0.75, 0.3), pop(sc, lt, 'kolong') * 1.6); blob(W, 'b2', atw(-1.05, 0.16, 1.05), pop(sc, lt, 'kunci') * 1.4);"
   "kamu(W, { expr: lt > sc.wt('kunci') ? 'scream' : 'sneer', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('kolong'), a: 'point' }, { t: sc.wt('lift'), a: 'recoil' }, { t: sc.wt('kunci'), a: 'facepalm' }] }, ...fw(0.2, 1.3), [NRM[0] - 0.4, NRM[1] - 0.6]);"
   "[['kolong', 'KOLONG KURSI'], ['lift', 'TOMBOL LIFT'], ['kunci', 'LUBANG KUNCI']].forEach(([w, t], i) => board(W, 'k' + i, '🩷 ' + t, atw(-0.3, 0.5, 3.0 - i * 0.48), pop(sc, lt, w), { ...WHT, w: 1.9, h: 0.4, ry: 2.0, font: 'bold 48px Arial' }));"
   "hm(W, cam, lt, sc, { who: 'kamu', toward: 'bk', size: 3.8, az: 124 }, { who: 'kamu', prop: 'lf', size: 'fs', az: 112 }, sc.wt('lift'));",
 'mrt': "kota(W, lt, tg, [LX, LZ]); const jm = clamp((lt - sc.wt('sensor')) / 0.4); const op = lt < sc.wt('nutup') ? 1 : 1 - 0.18 * (0.5 + 0.5 * Math.sin((lt - sc.wt('nutup')) * 9)); pintu(W, op, jm);"
   "W.actor('isg', LK.ISENG, ...fw(0.75, 0.55), { expr: lt > sc.wt('sensor') ? 'smirk' : 'smug', anim: [{ t: 0, a: 'eat' }, { t: sc.wt('iseng'), a: 'sneak' }, { t: sc.wt('sensor'), a: 'point' }, { t: sc.wt('nutup'), a: 'laughBig' }] }, { h: 1.6, dir: [NRM[0] * 0.3 - 0.42, NRM[1] * 0.3 - 0.91] });"
   "penumpang(W, lt, sc, lt > sc.wt('ketahan'));"
   "board(W, 'mr', 'MRT 🚇', atw(0, 0.4, 3.2), pop(sc, lt, 'MRT') * out(sc, lt, 'sensor'), { ...RED, w: 1.2, ry: 2.0 }); board(W, 'sn', 'SENSOR PINTU 🩷', atw(0, 0.4, 3.2), pop(sc, lt, 'sensor') * out(sc, lt, 'ketahan'), { ...WHT, w: 1.9, ry: 2.0 });"
   "board(W, 'kt', 'KERETA: ⏸️ KETAHAN', atw(0, 0.4, 3.2), pop(sc, lt, 'ketahan'), { ...YEL, w: 2.3, ry: 2.0, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: 'isg', toward: 'pk', size: 3.8, az: 122 }, { who: ['isg', 'w1'], size: 'fs', az: 112 }, sc.wt('nutup'));",
 'mahal': "kota(W, lt, tg, [LX, LZ]); pintu(W, 0.82, 1); const g = pop(sc, lt, 'gopek', 0.05, 0.3); blob(W, 'gb', atw(-1.3, 1.1, 0.32), 0.2 + g * 3.2);"
   "kamu(W, { expr: lt > sc.wt('gopek') ? 'laugh' : 'shock', anim: [{ t: 0, a: 'present' }, { t: sc.wt('jutaan'), a: 'count' }, { t: sc.wt('gopek'), a: 'laughBig' }] }, ...fw(0.9, 1.2), [NRM[0] - 0.3, NRM[1] - 0.6]);"
   "board(W, 'jt', 'KERETA: $ JUTAAN 💰', atw(0.3, 0.4, 3.2), pop(sc, lt, 'jutaan'), { ...NAVY, w: 2.3, ry: 2.0, font: 'bold 50px Georgia, serif' }); board(W, 'gp', 'PERMEN: GOPEK 🪙', atw(-1.3, 1.2, 1.6), pop(sc, lt, 'gopek'), { ...YEL, w: 2.0, ry: 2.0 });"
   "board(W, 'kl', 'KALAH 🏳️', atw(0.3, 0.4, 2.65), pop(sc, lt, 'Dikalahin') * out(sc, lt, 'gopek'), { ...WHT, w: 1.3, ry: 2.0 });"
   "hm(W, cam, lt, sc, { who: 'kamu', toward: 'pk', size: 3.8, az: 112 }, { who: 'kamu', prop: 'gb', size: 'fs', az: 120 }, sc.wt('gopek'));",
 'larang': "kota(W, lt, tg); const st = clamp((lt - sc.wt('larang') + 0.1) / 0.25); pak(W, 'pk0', 1.2, [PX - 0.3, 0.6, PZ - 0.6], 2.0, { brow: 1 });"
   "W.actor('men', LK.MEN, PX + 0.2, PZ + 0.5, { expr: lt > sc.wt('larang') ? 'determined' : 'frown', anim: [{ t: 0, a: 'armsCrossed' }, { t: sc.wt('larang') - 0.3, a: 'stopHand' }, { t: sc.wt('Januari'), a: 'explain' }] }, { h: 1.68, dir: [0.2, -1] });"
   "W.prop('cap', (L) => L.R.papan('DILARANG', { w: 1.5, h: 0.5, posts: false, bg: '#c8242a', fg: '#ffffff', font: 'bold 80px Arial' }), { pos: [PX - 0.2, 1.05 + (1 - st) * 2.5, PZ - 0.55], rot: [0, 2.0, -0.25], scale: lt > sc.wt('larang') - 0.1 ? 1 : 0.001 });"
   "board(W, 'jn', '1 JANUARI 1992', [PX - 0.1, 3.1, PZ - 0.1], pop(sc, lt, 'Januari'), { ...NAVY, w: 2.0, ry: 2.0 }); board(W, 'ji', 'JUAL + IMPOR = 🚫', [PX - 0.1, 2.55, PZ - 0.1], pop(sc, lt, 'impor'), { ...WHT, w: 2.0, ry: 2.0 });"
   "hm(W, cam, lt, sc, { who: 'men', toward: 'pk0', size: 'fs', az: 108 }, { who: 'men', prop: 'pk0', size: 'fs', az: 118 }, sc.wt('Januari'));",
 'denda': "kota(W, lt, tg); const kp = pop(sc, lt, 'sekoper', 0.05, 0.25); pak(W, 'kp', 0.6 + kp * 0.9, [PX + 0.2, 0.35 + kp * 0.25, PZ + 1.45], 2.0, { brow: lt > sc.wt('coba') ? 1 : 0 });"
   "kamu(W, { expr: lt > sc.wt('coba') ? 'scream' : lt > sc.wt('denda') ? 'worried' : 'smug', anim: [{ t: 0, a: 'sneak' }, { t: sc.wt('denda'), a: 'nervous' }, { t: sc.wt('sekoper'), a: 'carryFront' }, { t: sc.wt('coba'), a: 'recoil' }] });"
   "W.actor('men', LK.MEN, PX - 0.85, PZ + 0.12, { expr: 'frown', anim: lt > sc.wt('coba') ? 'headShake' : 'armsCrossed' }, { h: 1.68, dir: [1.1, 0.4] });"
   "board(W, 'dd', 'DENDA 💸💸', [PX + 0.3, 3.1, PZ], pop(sc, lt, 'denda'), { ...RED, w: 1.7, ry: 2.0 }); board(W, 'jg', 'JANGAN COBA-COBA ☝️', [PX + 0.3, 2.55, PZ], pop(sc, lt, 'coba'), { ...YEL, w: 2.3, ry: 2.0, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'kp', size: 'fs', az: 120 }, { who: ['kamu', 'men'], size: 'fs', az: 112 }, sc.wt('sekoper'));",
 'tamat': "kota(W, lt, tg); W.actor('men', LK.MEN, PX + 0.2, PZ + 0.5, { expr: lt > sc.wt('belum') ? 'shock' : 'smug', anim: lt > sc.wt('belum') ? 'startle' : 'proud', animT0: lt > sc.wt('belum') ? sc.wt('belum') : 0 }, { h: 1.68, dir: [-0.5, -0.6] });"
   "tamat(W, sc, lt, [PX - 0.2, 2.8, PZ - 0.1], 2.0);"
   "hd(W, cam, lt, sc, { who: 'men', size: 'fs', az: 112, head: 0.4 }, { az: 116 });",
 'amerika': "kota(W, lt, tg); const hs = lt > sc.wt('teken');"
   "W.actor('men', LK.MEN, PX + 0.27, PZ + 1.09, { expr: lt > sc.wt('kesehatan') ? 'smile' : 'calm', anim: hs ? 'present' : 'idle' }, { h: 1.68, dir: [0.2, -1] }); W.actor('us', LK.US, PX - 0.27, PZ - 0.09, { expr: lt > sc.wt('ngelobi') ? 'smug' : 'smile', anim: [{ t: 0, a: 'wave' }, { t: sc.wt('teken'), a: 'present' }, { t: sc.wt('ngelobi'), a: 'rubHands' }, { t: sc.wt('kesehatan'), a: 'thumbsUp' }] }, { h: 1.72, dir: [0.9, 0.5] });"
   "pak(W, 'pk0', pop(sc, lt, 'Pabrik') * 0.9, [PX - 0.9, 0.45, PZ - 0.5], 2.0, { up: 0.5 });"
   "board(W, 'fta', '2004 · 🇸🇬🤝🇺🇸', [PX, 3.2, PZ], pop(sc, lt, 'Dua') * out(sc, lt, 'ngelobi'), { ...NAVY, w: 2.0, ry: 2.0 }); board(W, 'lb', 'LOBI PABRIK PERMEN 🍬', [PX, 3.2, PZ], pop(sc, lt, 'ngelobi') * out(sc, lt, 'kesehatan'), { ...WHT, w: 2.4, ry: 2.0, font: 'bold 46px Arial' });"
   "board(W, 'ks', 'PERMEN KESEHATAN ✅', [PX, 3.2, PZ], pop(sc, lt, 'kesehatan'), { ...GRN, w: 2.4, ry: 2.0, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: ['men', 'us'], size: 'fs', az: 118 }, { who: 'us', prop: 'pk0', size: 'fs', az: 108 }, sc.wt('Pabrik'));",
 'apotek': "kota(W, lt, tg); rig(W, 'ks', (L) => L.M2.kasir(), [PX + 0.62, 0.04, PZ + 1.12], 0.55, 2.6, { laser: 0 }); W.prop('ap', (L) => L.R.papan('APOTEK 💊', { w: 1.6, h: 0.45, posts: false, bg: '#1a8a3a', fg: '#ffffff', font: 'bold 64px Arial' }), { pos: [PX + 0.85, 2.45, PZ + 1.7], rot: [0, 2.0, 0] });"
   "W.actor('apt', LK.APT, PX + 0.85, PZ + 1.55, { expr: lt > sc.wt('obat') ? 'smirk' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('apoteker'), a: 'write' }, { t: sc.wt('obat'), a: 'explain' }] }, { h: 1.62, dir: [-0.5, -1.0] });"
   "kamu(W, { expr: lt > sc.wt('obat') ? 'worried' : 'calm', anim: [{ t: 0, a: 'walk' }, { t: sc.wt('apoteker'), a: 'nervous' }, { t: sc.wt('obat'), a: 'scratchHead' }], walk: lt < sc.wt('apoteker') - 0.3 }, PX + 0.2, PZ + 0.3, [0.85, 0.9]);"
   "board(W, 'q', '\"BUAT APA? 📝\"', [PX + 0.4, 3.1, PZ + 0.8], pop(sc, lt, 'Ditanya') * out(sc, lt, 'obat'), { ...WHT, w: 1.8, ry: 2.0 }); board(W, 'ob', 'KAYAK BELI OBAT 💊', [PX + 0.4, 3.1, PZ + 0.8], pop(sc, lt, 'obat'), { ...YEL, w: 2.2, ry: 2.0, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', toward: [PX + 0.85, PZ + 1.55], size: 'fs', az: 120 }, { who: ['kamu', 'apt'], size: 'fs', az: 112 }, sc.wt('apoteker'));",
 'akhir': "kota(W, lt, tg); W.prop('mj', (L) => L.R.mejaPenuh(3), { pos: [PX - 0.15, 0.04, PZ - 0.25], rot: [0, 2.0, 0] }); blob(W, 'b0', [PX - 0.15, 0.62, PZ - 0.25], pop(sc, lt, 'kolong') * 1.8);"
   "kamu(W, { expr: lt > sc.wt('Untung') ? 'laugh' : 'smirk', anim: [{ t: 0, a: 'eat' }, { t: sc.wt('kolong'), a: 'squat' }, { t: sc.wt('Untung'), a: 'laughBig' }] }, PX + 0.3, PZ + 0.65, [-0.42, -0.91]);"
   "board(W, 'ng', 'NGAKU 👀', [PX - 0.3, 2.6, PZ], pop(sc, lt, 'kan') * out(sc, lt, 'Untung'), { ...WHT, w: 1.2, ry: 2.0 }); board(W, 'un', 'UNTUNG BUKAN 🇸🇬 😅', [PX - 0.1, 3.1, PZ], pop(sc, lt, 'Singapura'), { ...RED, w: 2.3, ry: 2.0, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'mj', size: 'fs', az: 124 }, { who: 'kamu', toward: [PX - 0.15, PZ - 0.25], size: 'ms', az: 114 }, sc.wt('Untung'));",
}
SFX = """[{ scene: 'hook', word: 'ngelarang', type: 'powerdown', gain: 0.45 }, { scene: 'hook', word: 'pintu', type: 'boing', gain: 0.5 },
    { scene: 'negara', word: 'Singapura', type: 'whoosh', gain: 0.4 }, { scene: 'negara', word: 'dilarang', type: 'powerdown', gain: 0.45 },
    { scene: 'kolong', word: 'kolong', type: 'thump', gain: 0.5 }, { scene: 'kolong', word: 'lift', type: 'thump', gain: 0.5 }, { scene: 'kolong', word: 'kunci', type: 'thump', gain: 0.55 },
    { scene: 'mrt', word: 'sensor', type: 'thump', gain: 0.5 }, { scene: 'mrt', word: 'nutup', type: 'clang', gain: 0.5 }, { scene: 'mrt', word: 'ketahan', type: 'scratch', gain: 0.5 },
    { scene: 'mahal', word: 'jutaan', type: 'clink', gain: 0.5 }, { scene: 'mahal', word: 'gopek', type: 'boing', gain: 0.55 },
    { scene: 'larang', word: 'larang', type: 'thump', gain: 0.6 }, { scene: 'larang', word: 'impor', type: 'pop', gain: 0.45 },
    { scene: 'denda', word: 'denda', type: 'clink', gain: 0.5 }, { scene: 'denda', word: 'coba', type: 'whistle', gain: 0.5 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'amerika', word: 'teken', type: 'pop', gain: 0.45 }, { scene: 'amerika', word: 'kesehatan', type: 'chime', gain: 0.5 },
    { scene: 'apotek', word: 'apotek', type: 'chime', gain: 0.5 }, { scene: 'apotek', word: 'obat', type: 'pop', gain: 0.45 },
    { scene: 'akhir', word: 'kolong', type: 'thump', gain: 0.55 }, { scene: 'akhir', word: 'Singapura', type: 'boing', gain: 0.5 }]"""
MOOD = "{ hook: 'tense', negara: 'light', kolong: 'light', mrt: 'tense', mahal: 'light', larang: 'tense', denda: 'tense', tamat: 'light', amerika: 'calm', apotek: 'light', akhir: 'light' }"
