FACTS = """ * Facts: The 802.11b standard (IEEE, 1999) had an unmarketable name ("IEEE 802.11b Direct Sequence"). The Wireless
 * Ethernet Compatibility Alliance (WECA, founded 1999; renamed Wi-Fi Alliance in 2002) hired the brand agency Interbrand,
 * which proposed about ten names; "Wi-Fi" won, a play on "Hi-Fi" (high fidelity audio). It means nothing. Board members
 * worried a name without meaning would confuse people, so the tagline "The Standard for Wireless Fidelity" was added
 * (and dropped soon after); it created the myth that Wi-Fi stands for "Wireless Fidelity". Phil Belanger, a WECA founding
 * member, wrote in 2005 that the tagline was a mistake and that Wi-Fi is not an acronym and does not mean anything.
 * Sources: Boing Boing (Belanger, 2005); Wi-Fi Alliance; Interbrand case notes; Wired."""
OPTS = "{}"
POST = """{ tags: ['#wifi', '#faktaunik', '#teknologi', '#asalusul', '#internet'],
      caption: 'Wi-Fi itu singkatan dari… NGGAK ADA 😶 Bukan Wireless Fidelity.\\n\\n1999: nama teknisnya \"IEEE 802.11b\" bikin ngantuk, jadi agensi Interbrand nyodorin 10 nama. Yang menang: Wi-Fi, plesetan Hi-Fi. Slogan \"Wireless Fidelity\" cuma tempelan, dan salah satu pendirinya, Phil Belanger, ngaku itu kesalahan.\\n\\nKamu dari dulu ngiranya singkatan apa? 👇\\n\\n#wifi #faktaunik #teknologi #asalusul #internet #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#2fa86a', outfit: 'tee', hair: 'tuft', hairColor: '#1a1414', bottom: '#2a2a30' },
    TEMAN: { robe: '#e8823a', outfit: 'shirt', hair: 'side', hairColor: '#2a1a14', bottom: '#3a4a6a', glasses: true },
    ENG: [{ robe: '#e8e4dc', outfit: 'shirt', hair: 'side', hairColor: '#3a2a1a', glasses: true, bottom: '#2a2a30', tie: true }, { robe: '#5a7a9a', outfit: 'shirt', hair: 'mop', hairColor: '#5a3a2a', bottom: '#3a3a44', beard: true }],
    BRAND: { robe: '#1a1a20', outfit: 'suit', hair: 'slick', hairColor: '#1a1414', bottom: '#1a1a20', tie: true },
    BOS: [{ robe: '#3a4a6a', outfit: 'suit', hair: 'none', bottom: '#2a2a30', tie: true, mustache: true }, { robe: '#5a3a3a', outfit: 'suit', hair: 'side', hairColor: '#8a8a90', bottom: '#2a2a30', tie: true, glasses: true }],
    PHIL: { robe: '#4a6a8a', outfit: 'shirt', hair: 'side', hairColor: '#b8b4ac', bottom: '#3a3a44', glasses: true },
    BAPAK: { robe: '#c8a04a', outfit: 'shirt', hair: 'slick', hairColor: '#1a1414', bottom: '#4a3a2a', mustache: true },
    WARGA: [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42' }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }],
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const SHED = [...SKIPK, 'tr0', 'tr2', 'tr4', 'tr6', 'tr8', 'tr10', 'tr12', 'tr14', 'tr16', 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'];
  const X = 0.2, Z = -3, GD = { x: 0, z: -24 };
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12); };
  const kantor = (W, lt, tg, label = 'LAB 1999') => { W.buckets(false); W.preset('warga', lt, tg, { skip: SHED }); rame(W); W.prop('gd' + label, (L) => L.MG.gudang(label), { pos: [GD.x, 0.02, GD.z] });
    W.prop('pc', (L) => L.MG.komputer({ label: '802.11b' }), { pos: [GD.x + 1.6, 0.02, GD.z - 0.6], rot: [0, -0.3, 0], scale: 0.7 }); W.focus(GD.x, GD.z, 12); };
  const kamu = (W, o, x = X, z = Z, dir = [0.5, 1]) => W.actor('kamu', LK.KAMU, x, z, o, { h: 1.5, dir });
  const teman = (W, o, x = X + 1.1, z = Z - 0.8, dir = [-0.6, 1]) => W.actor('tmn', LK.TEMAN, x, z, o, { h: 1.55, dir });
  const router = (W, lt, pos, s, o = {}) => rig(W, 'rt', (L) => L.M2.router({ face: true }), pos, s, 0, { t: lt, on: 1, ...o });
  const kartu = (W, key, text, pos, s, col) => board(W, key, text, pos, s, { ...(col || WHT), w: 1.0, h: 0.34, font: 'bold 44px Arial' });
"""
WORLD = {
 'hook': "gang(W, lt, tg); router(W, lt, [X + 1.1, 1.2, Z - 1.9], pop(sc, lt, 'Wi', 0.05, 0.3) * 2.4, { look: lt > sc.wt('Salah') ? -0.5 : 0.5, brow: lt > sc.wt('Kosong') ? -1 : 0 });"
   "kamu(W, { expr: lt > sc.wt('ada') ? 'shock' : lt > sc.wt('Salah') ? 'worried' : 'smug', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('Salah'), a: 'recoil' }, { t: sc.wt('ada'), a: 'scratchHead' }] });"
   "board(W, 'wf', 'WIRELESS FIDELITY?', [X + 0.2, 2.75, Z - 0.6], pop(sc, lt, 'Wireless') * out(sc, lt, 'Salah'), { ...WHT, w: 2.2, font: 'bold 50px Arial' }); board(W, 'sl', 'SALAH ❌', [X + 0.2, 2.75, Z - 0.6], pop(sc, lt, 'Salah') * out(sc, lt, 'ada'), { ...RED, w: 1.4 });"
   "board(W, 'ks', 'SINGKATAN: ( ... )', [X + 0.3, 2.75, Z - 0.6], pop(sc, lt, 'ada'), { ...YEL, w: 2.1, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', toward: [X + 1.1, Z - 1.9], size: 'fs', az: -14 }, { who: 'kamu', prop: 'rt', size: 'fs', az: -6 }, sc.wt('Salah'));",
 'pass': "gang(W, lt, tg); router(W, lt, [X - 1.3, 1.0, Z - 1.5], 1.6, { look: 0.6 }); const pw = lt > sc.wt('password');"
   "kamu(W, { expr: pw ? 'smile' : 'calm', sit: true, anim: pw ? 'sitTalk' : 'sit', hold: 'hp', say: pw ? 'Password-nya apa?' : undefined }, X - 0.3, Z, [0.6, 1]);"
   "teman(W, { expr: pw ? 'sneer' : 'smile', sit: true, anim: pw ? 'facepalm' : 'sitTalk', say: !pw && lt > sc.wt('kabar') - 0.6 ? 'Apa kabar?' : undefined });"
   "board(W, 'ak', '\"APA KABAR?\" ❌', [X + 0.4, 2.85, Z - 1.2], pop(sc, lt, 'kabar') * out(sc, lt, 'password'), { ...WHT, w: 1.9 }); board(W, 'pw', 'PRIORITAS #1: 🔑 WI-FI', [X + 0.4, 2.85, Z - 1.2], pop(sc, lt, 'password'), { ...YEL, w: 2.3, font: 'bold 48px Arial' });"
   "hm(W, cam, lt, sc, { who: ['kamu', 'tmn'], size: 'fs', az: 6 }, { who: 'kamu', toward: [X + 1.1, Z - 0.8], size: 'ms', az: -8 }, sc.wt('password'));",
 'nama': "kantor(W, lt, tg); for (let i = 0; i < 2; i++) W.actor('e' + i, LK.ENG[i], GD.x - 0.7 + i * 1.3, GD.z + 0.6 + i * 0.4, { expr: lt > sc.wt('ngantuk') ? 'yawn' : 'calm', anim: lt > sc.wt('ngantuk') ? ['stretch', 'sitSlump'][i] : ['typing', 'read'][i], sit: i === 1 && lt > sc.wt('ngantuk') }, { h: 1.65, dir: [i ? -0.6 : 0.6, 1] });"
   "board(W, 'th', '1999', [GD.x - 0.3, 1.9, GD.z + 1.6], pop(sc, lt, 'Sembilan') * out(sc, lt, 'triple') * 0.8, { ...NAVY, w: 1.2 });"
   "board(W, 'ie', 'IEEE 802.11b 😴', [GD.x - 0.1, 1.9, GD.z + 1.6], pop(sc, lt, 'triple') * 0.75, { ...WHT, w: 2.1 });"
   "hd(W, cam, lt, sc, { who: ['e0', 'e1'], size: 'fs', az: 6 }, { az: -2, size: 'ms' });",
 'jual': "gang(W, lt, tg); kamu(W, { expr: lt > sc.wt('kabur') ? 'worried' : 'determined', hold: 'sign', signText: 'IEEE|802.11b|DIRECT SEQ.', armR: 0.62, armL: 0.62, anim: lt > sc.wt('kabur') ? 'slump' : 'callOut' }, X, Z, [0.2, 1]);"
   "for (let i = 0; i < 3; i++) { const k = clamp((lt - sc.wt('kabur') - i * 0.15) / 1.6); W.actor('n' + i, LK.WARGA[i], X - 1.3 + i * 1.3 + (i - 1) * k * 2.5, Z - 1.5 - k * 3, { expr: k > 0 ? 'scream' : 'calm', walk: k > 0 && k < 1, walkSpeed: 1.6, anim: k > 0 ? 'run' : ['idle', 'phone', 'checkWatch'][i] }, { h: 1.56, dir: k > 0 ? [(i - 1) * 0.5, -1] : [0, 1] }); }"
   "board(W, 'cb', 'COBA JUALAN 🛒', [X + 0.2, 2.9, Z - 0.6], pop(sc, lt, 'Coba') * out(sc, lt, 'kabur'), { ...YEL, w: 1.8 }); board(W, 'kb', 'PEMBELI: KABUR 🏃', [X + 0.2, 2.9, Z - 0.6], pop(sc, lt, 'kabur'), { ...RED, w: 2.1 });"
   "hd(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: 4 }, { az: 10, size: 'ws' });",
 'agensi': "kantor(W, lt, tg, 'INTERBRAND'); W.actor('br', LK.BRAND, GD.x - 0.8, GD.z + 0.7, { expr: lt > sc.wt('menang') ? 'smug' : 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('sepuluh'), a: 'count' }, { t: sc.wt('menang'), a: 'pointUp' }] }, { h: 1.7, dir: [0.6, 1] });"
   "const nm = ['FLANKSPEED', '???', '???', 'DRAGONFLY', '???', '???', '???', '???', '???', 'WI-FI']; nm.forEach((n, i) => { const win = i === 9 && lt > sc.wt('menang'); kartu(W, 'nm' + i, n, [GD.x + 0.1 + (i % 3) * 0.95, 0.95 + Math.floor(i / 3) * 0.48 + (win ? 0.6 : 0), GD.z + 1.4], popT(lt, sc.wt('sepuluh') + i * 0.08) * (lt > sc.wt('menang') && !win ? 0.7 : win ? 1.6 : 0.95), win ? GRN : WHT); });"
   "board(W, 'ib', 'AGENSI: INTERBRAND', [GD.x - 0.2, 1.9, GD.z + 1.6], pop(sc, lt, 'Interbrand') * out(sc, lt, 'menang') * 0.75, { ...NAVY, w: 2.3 });"
   "hm(W, cam, lt, sc, { who: 'br', toward: [GD.x + 0.9, GD.z + 1.4], size: 'fs', az: -8 }, { who: 'br', toward: [GD.x + 0.9, GD.z + 1.4], size: 'ws', az: 6 }, sc.wt('sepuluh'));",
 'hifi': "kantor(W, lt, tg, 'HI-FI 1970'); W.prop('rd', (L) => L.L5.radio(), { pos: [GD.x + 0.8, 0.02, GD.z + 1.0], rot: [0, -0.3, 0], scale: pop(sc, lt, 'tape') * 2.2 });"
   "W.actor('bp', LK.BAPAK, GD.x - 0.6, GD.z + 0.8, { expr: lt > sc.wt('Artinya') ? 'shock' : 'laugh', anim: lt > sc.wt('Artinya') ? 'shrug' : lt > sc.wt('bapak') ? 'groove' : 'idle' }, { h: 1.66, dir: [0.6, 1] });"
   "board(W, 'hf', 'HI-FI 📻 → WI-FI 📶', [GD.x, 1.9, GD.z + 1.6], pop(sc, lt, 'Hi') * out(sc, lt, 'Artinya') * 0.7, { ...YEL, w: 2.4, font: 'bold 44px Arial' }); board(W, 'ar', 'ARTINYA? ( ... )', [GD.x, 1.9, GD.z + 1.6], pop(sc, lt, 'Artinya') * 0.7, { ...RED, w: 2.2 });"
   "hm(W, cam, lt, sc, { who: 'bp', toward: [GD.x + 0.8, GD.z + 1.0], size: 'fs', az: -8 }, { who: 'bp', prop: 'rd', size: 'fs', az: 6 }, sc.wt('bapak'));",
 'slogan': "kantor(W, lt, tg, 'WECA 1999'); for (let i = 0; i < 2; i++) W.actor('b' + i, LK.BOS[i], GD.x - 0.6 + i * 1.2, GD.z + 0.8, { expr: lt > sc.wt('ditempelin') ? 'smile' : 'worried', anim: lt > sc.wt('ditempelin') ? ['thumbsUp', 'clap'][i] : ['thinking', 'scratchHead'][i] }, { h: 1.68, dir: [i ? -0.6 : 0.6, 1] });"
   "board(W, 'wl', 'Wi-Fi', [GD.x, 2.4, GD.z + 1.6], 0.8, { ...GRN, w: 1.3, font: 'bold 70px Arial' });"
   "const tp = clamp((lt - sc.wt('ditempelin')) / 0.35); board(W, 'sg', 'THE STANDARD FOR WIRELESS FIDELITY', [GD.x, 2.06 - (1 - tp) * 0.5, GD.z + 1.62], tp * 0.6, { ...WHT, w: 3.0, h: 0.3, font: 'bold 30px Arial', rz: 0.04 });"
   "board(W, 'na', 'NAMA TANPA ARTI?? 😰', [GD.x, 2.06, GD.z + 1.6], pop(sc, lt, 'Masa') * out(sc, lt, 'ditempelin') * 0.6, { ...RED, w: 2.3, font: 'bold 40px Arial' });"
   "hd(W, cam, lt, sc, { who: ['b0', 'b1'], size: 'fs', az: 4 }, { az: -4 });",
 'blunder': "gang(W, lt, tg); for (let i = 0; i < 3; i++) W.actor('n' + i, LK.WARGA[i], X - 1.3 + i * 1.3, Z - 0.9 - (i % 2) * 0.5, { expr: lt > sc.wt('tempelan') ? 'shock' : 'smug', anim: lt > sc.wt('tempelan') ? 'startle' : ['nod', 'explain', 'thumbsUp'][i], animT0: lt > sc.wt('tempelan') ? sc.wt('tempelan') + i * 0.15 : 0, hold: i === 1 ? 'paper' : undefined }, { h: 1.56, dir: [(1 - i) * 0.4, 1] });"
   "board(W, 'bl', 'BLUNDER 🤦', [X, 2.8, Z - 1.4], pop(sc, lt, 'blundernya') * out(sc, lt, 'langsung'), { ...RED, w: 1.6 }); board(W, 'wf', 'Wi-Fi = WIRELESS FIDELITY ✅?', [X, 2.8, Z - 1.4], pop(sc, lt, 'langsung') * out(sc, lt, 'tempelan'), { ...WHT, w: 2.8, font: 'bold 44px Arial' });"
   "board(W, 'tp', 'CUMA TEMPELAN 🩹', [X, 2.8, Z - 1.4], pop(sc, lt, 'tempelan'), { ...YEL, w: 2.1 });"
   "hd(W, cam, lt, sc, { who: ['n0', 'n2'], size: 'fs', az: 4 }, { az: -2 });",
 'tamat': "gang(W, lt, tg); for (let i = 0; i < 2; i++) W.actor('n' + i, LK.WARGA[i], X - 0.6 + i * 1.2, Z - 0.8, { expr: lt > sc.wt('belum') ? 'shock' : 'laugh', anim: lt > sc.wt('belum') ? 'startle' : 'clap', animT0: lt > sc.wt('belum') ? sc.wt('belum') + i * 0.15 : 0 }, { h: 1.56, dir: [0, 1] });"
   "tamat(W, sc, lt, [X, 2.6, Z - 0.3], 0);"
   "hd(W, cam, lt, sc, { who: ['n0', 'n1'], size: 'fs', az: 4, head: 0.4 }, { az: 0 });",
 'ngaku': "kantor(W, lt, tg, 'WECA'); W.actor('phil', LK.PHIL, GD.x - 0.5, GD.z + 0.8, { expr: lt > sc.wt('kesalahan') ? 'worried' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('kesalahan'), a: 'facepalm' }, { t: sc.wt('singkatan'), a: 'headShake' }] }, { h: 1.68, dir: [0.4, 1] });"
   "board(W, 'pb', 'PHIL BELANGER', [GD.x - 0.3, 1.9, GD.z + 1.6], pop(sc, lt, 'Phil') * out(sc, lt, 'kesalahan') * 0.75, { ...NAVY, w: 2.0 }); board(W, 'ks', 'SLOGAN = KESALAHAN 🙈', [GD.x - 0.3, 1.9, GD.z + 1.6], pop(sc, lt, 'kesalahan') * out(sc, lt, 'singkatan') * 0.7, { ...RED, w: 2.4, font: 'bold 42px Arial' });"
   "board(W, 'na', 'Wi-Fi = ( ... )', [GD.x - 0.3, 1.9, GD.z + 1.6], pop(sc, lt, 'singkatan') * 0.75, { ...YEL, w: 1.9 });"
   "hd(W, cam, lt, sc, { who: 'phil', size: 'fs', az: -6 }, { az: 2 });",
 'akhir': "gang(W, lt, tg); router(W, lt, [X + 2.0, 1.1, Z - 1.6], 1.4, { look: -0.5 });"
   "teman(W, { expr: lt > sc.wt('salah') ? 'shock' : 'smug', anim: lt > sc.wt('salah') ? 'recoil' : 'explain', say: lt > sc.wt('Wireless') && lt < sc.wt('salah') ? 'Wireless|Fidelity!' : undefined });"
   "kamu(W, { expr: lt > sc.wt('password') ? 'smirk' : 'sneer', anim: [{ t: 0, a: 'armsCrossed' }, { t: sc.wt('salah'), a: 'headShake' }, { t: sc.wt('password'), a: 'beckon' }], say: lt > sc.wt('password') ? 'Password?' : lt > sc.wt('salah') ? 'Salah.' : undefined, sayLeft: 'topR' }, X - 0.5, Z, [0.6, 1]);"
   "board(W, 'sp', 'SOK PINTER 🤓', [X + 1.0, 2.9, Z - 1.0], pop(sc, lt, 'pinter') * out(sc, lt, 'salah'), { ...WHT, w: 1.7 }); board(W, 'pw', 'MINTA PASSWORD 🔑', [X + 0.3, 3.1, Z - 1.2], pop(sc, lt, 'password'), { ...YEL, w: 2.1 });"
   "hm(W, cam, lt, sc, { who: 'tmn', toward: [X - 0.5, Z], size: 'fs', az: 8 }, { who: ['kamu', 'tmn'], size: 'fs', az: 2 }, sc.wt('salah'));",
}
SFX = """[{ scene: 'hook', word: 'Salah', type: 'boing', gain: 0.5 }, { scene: 'hook', word: 'Kosong', type: 'slideDown', gain: 0.45 },
    { scene: 'pass', word: 'kabar', type: 'pop', gain: 0.45 }, { scene: 'pass', word: 'password', type: 'chime', gain: 0.5 },
    { scene: 'nama', word: 'Sembilan', type: 'whoosh', gain: 0.4 }, { scene: 'nama', word: 'ngantuk', type: 'slideDown', gain: 0.45 },
    { scene: 'jual', word: 'Coba', type: 'pop', gain: 0.45 }, { scene: 'jual', word: 'kabur', type: 'scamper', gain: 0.5 },
    { scene: 'agensi', word: 'sepuluh', type: 'pops', gain: 0.45 }, { scene: 'agensi', word: 'menang', type: 'chime', gain: 0.55 },
    { scene: 'hifi', word: 'tape', type: 'pop', gain: 0.45 }, { scene: 'hifi', word: 'Artinya', type: 'scratch', gain: 0.5 },
    { scene: 'slogan', word: 'Masa', type: 'boing', gain: 0.4 }, { scene: 'slogan', word: 'ditempelin', type: 'thump', gain: 0.5 },
    { scene: 'blunder', word: 'blundernya', type: 'bang', gain: 0.45 }, { scene: 'blunder', word: 'tempelan', type: 'boing', gain: 0.5 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'ngaku', word: 'kesalahan', type: 'slideDown', gain: 0.45 }, { scene: 'ngaku', word: 'singkatan', type: 'pop', gain: 0.45 },
    { scene: 'akhir', word: 'salah', type: 'boing', gain: 0.5 }, { scene: 'akhir', word: 'password', type: 'chime', gain: 0.5 }]"""
MOOD = "{ hook: 'tense', pass: 'light', nama: 'calm', jual: 'light', agensi: 'light', hifi: 'light', slogan: 'calm', blunder: 'tense', tamat: 'light', ngaku: 'calm', akhir: 'light' }"
