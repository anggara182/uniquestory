FACTS = """ * Facts: goosebumps happen when the tiny arrector pili muscle at each hair follicle contracts and pulls the hair upright,
 * raising the skin around it. In furry animals this fluffs the coat: it traps warm air and makes the animal look bigger
 * (a startled cat). Humans have little body hair, so the reflex is largely vestigial. Triggers: cold, fear (adrenaline)
 * and strong emotion (music, a big moment). In 2020 a Harvard team led by Ya-Chieh Hsu (Cell) showed in mice that the
 * muscle and its sympathetic nerve also form a niche that activates hair-follicle stem cells (cold → new hair growth).
 * Sources: Cell 2020 (Shwartz et al.); Harvard Gazette; Science News; Salon."""
OPTS = "{}"
POST = """{ tags: ['#merinding', '#faktaunik', '#sains', '#tubuh', '#evolusi'],
      caption: 'Merinding pas dengerin lagu galau? Itu badan kamu lagi nyoba ngembangin bulu… yang udah nggak ada 🐔\\n\\nTiap bulu punya otot mini yang narik dia berdiri. Di kucing, bulunya ngembang biar keliatan gede & anget. Di manusia? Sisa evolusi. Tapi riset Harvard 2020 nemu: sistem ini juga bantu rambut tumbuh (di tikus).\\n\\nKamu paling sering merinding pas apa? 👇\\n\\n#merinding #faktaunik #sains #tubuh #evolusi #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu2_helpers.txt').read() + open('/home/user/uniquestory/gen/minggu3_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#3a6ab8', outfit: 'tee', hair: 'bob', hairColor: '#2a1a14', bottom: '#2a2a3a', phones: true, phonesCol: '#f4f4f0' },
    DOK: { robe: '#f4f4f0', outfit: 'shirt', hair: 'bun', hairColor: '#2a2022', bottom: '#3a3a44', glasses: true },
    BAPAK: { robe: '#c83a3a', outfit: 'tee', hat: 'peci', bottom: '#2a2a30', mustache: true },
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.2, Z = -3, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg, night = false) => { W.buckets(false); W.time(night ? 'night' : 'day'); W.preset('warga', lt, tg, { skip: SKIPK }); if (!night) rame(W); W.focus(X, Z, 12); };
  const kamu = (W, o, r = -0.8, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.5, FC(A, turn));
  const kulit = (W, set, p = PT(0.6, 0.8, 0.9), s = 0.8) => rig(W, 'kl', (L) => L.M3.kulit(), p, s, RY, set);
  const kc = (W, set, p = PT(0.6, 0.6), s = 1.3) => rig(W, 'kc', (L) => L.M3.kucing(), p, s, RY + 0.4, set);
  const meja = (W, p) => W.prop('mj', (L) => L.R.mejaPenuh(2), { pos: p, rot: [0, RY, 0] });
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const upAt = (sc, lt, w, f = 0.6, n) => ease((lt - sc.wt(w, n)) / f);
  const breath = (W, p, on) => W.fx((fx, t, hh) => { if (!on) return; for (let i = 0; i < 20; i++) { const q = (t * 0.8 + hh(i)) % 1; fx.put(p[0] + q * 0.3, p[1] + q * 0.2, p[2] + 0.2, 0.06 + q * 0.12, 0.5 * (1 - q), '#eef6ff'); } });
"""
WORLD = {
 'hook': "gang(W, lt, tg, true); meja(W, PT(0.6, 0.9, 0.02)); kulit(W, { up: upAt(sc, lt, 'bulu') }, PT(0.6, 0.9, 0.82), pop(sc, lt, 'merinding', 0.05, 0.3) * 0.55);"
   "kamu(W, { expr: lt > sc.wt('nggak') ? 'shock' : 'cry', anim: [{ t: 0, a: 'groove' }, { t: sc.wt('merinding'), a: 'shiver' }, { t: sc.wt('nggak'), a: 'startle' }] });"
   "bd(W, 'h_gl', 'LAGU GALAU 🎧', PT(0.2, 0.9, 2.6), pop(sc, lt, 'galau') * out(sc, lt, 'bulu'), { ...NAVY, w: 1.8 }); bd(W, 'h_bl', 'NGEMBANGIN BULU 🐔', PT(0.2, 0.9, 2.6), pop(sc, lt, 'bulu') * out(sc, lt, 'nggak'), { ...YEL, w: 2.1 });"
   "bd(W, 'h_ng', 'BULUNYA? UDAH NGGAK ADA', PT(0.2, 0.9, 2.6), pop(sc, lt, 'nggak'), { ...RED, w: 2.4, font: 'bold 50px Arial' });"
   "hm(W, cam, lt, sc, { who: 'kamu', size: 'ms', az: A + 6 }, { who: 'kamu', prop: 'kl', size: 'fs', az: A - 4 }, sc.wt('bulu'));",
 'otot': "gang(W, lt, tg); kulit(W, { up: upAt(sc, lt, 'berdiri') }, PT(0.1, 0.9, 0.04), 1.0);"
   "rig(W, 'ay', (L) => L.M2.ayam({ col: '#f4f0e6', lobe: '#d8302a' }), PT(1.3, 1.2), pop(sc, lt, 'ayam', 0.05, 0.3) * 1.2, RY, { look: -0.4, brow: 1 });"
   "kamu(W, { expr: lt > sc.wt('ayam') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('berdiri'), a: 'pointUp' }, { t: sc.wt('ayam'), a: 'laughBig' }] }, -1.1, 0.2);"
   "bd(W, 'o_zm', 'KULIT KAMU, DI-ZOOM 🔍', PT(0.1, 1.0, 2.6), (lt < 0.15 ? popT(lt, 0) : 1) * out(sc, lt, 'otot'), { ...NAVY, w: 2.3 }); bd(W, 'o_ot', 'OTOT MINI 💪', PT(0.1, 1.0, 2.6), pop(sc, lt, 'otot') * out(sc, lt, 'ayam'), { ...WHT, w: 1.6 }); bd(W, 'o_ay', 'KULIT AYAM 🐔', PT(0.1, 1.0, 2.6), pop(sc, lt, 'ayam'), { ...YEL, w: 1.7 });"
   "hd(W, cam, lt, sc, { who: [], prop: 'kl', size: 3.6, az: A + 6, el: 22 }, { az: A - 4, size: 3.8 });",
 'kucing': "gang(W, lt, tg); const pf = upAt(sc, lt, 'ngembang', 0.4); kc(W, { puff: pf, look: 0.6, brow: pf > 0.5 ? -1 : 0 }, PT(0.4, 0.6), 1.3 + upAt(sc, lt, 'gede', 0.4) * 0.5);"
   "W.actor('bp', LK.BAPAK, ...[PT(-0.9, 0.4)[0], PT(-0.9, 0.4)[2]], { expr: lt > sc.wt('mikir') ? 'shock' : 'calm', anim: [{ t: 0, a: 'sweep' }, { t: sc.wt('kaget'), a: 'startle' }, { t: sc.wt('mikir'), a: 'recoil' }] }, { h: 1.62, dir: FC(A, 0.8) });"
   "bd(W, 'c_gd', '2× LEBIH GEDE', PT(0.3, 0.9, 2.6), pop(sc, lt, 'gede') * out(sc, lt, 'mikir'), { ...WHT, w: 1.7 }); bd(W, 'c_mk', 'MUSUH MIKIR DUA KALI 🤔', PT(0.3, 0.9, 2.6), pop(sc, lt, 'mikir'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });"
   "hd(W, cam, lt, sc, { who: 'bp', prop: 'kc', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'dingin': "gang(W, lt, tg); kc(W, { puff: 1, look: -0.3, eyes: 0.4 }, PT(0.8, 0.6), 1.4); breath(W, PT(-0.5, 0.0, 1.3), true);"
   "kamu(W, { expr: lt > sc.wt('jaket') ? 'smile' : 'worried', anim: [{ t: 0, a: 'shiver' }, { t: sc.wt('jaket'), a: 'rubHands' }] }, -0.6, 0.0);"
   "bd(W, 'd_ud', 'NANGKEP UDARA ANGET', PT(0.3, 0.9, 2.6), pop(sc, lt, 'udara') * out(sc, lt, 'jaket'), { ...WHT, w: 2.3 }); bd(W, 'd_jk', 'JAKET BAWAAN 🧥', PT(0.3, 0.9, 2.6), pop(sc, lt, 'jaket'), { ...YEL, w: 1.9 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'kc', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'manusia': "gang(W, lt, tg); kulit(W, { up: upAt(sc, lt, 'merinding') * 0.6 }, PT(0.7, 0.9, 0.04), 0.8); kc(W, { puff: 1, look: -0.5, brow: 1 }, PT(1.4, 1.4), 0.9);"
   "kamu(W, { expr: lt > sc.wt('Anget') ? 'laugh' : 'worried', anim: [{ t: 0, a: 'shrug' }, { t: sc.wt('Nakutin'), a: 'headShake' }, { t: sc.wt('Anget'), a: 'facepalm' }] }, -0.8, 0.1);"
   "bd(W, 'm_ng', 'YANG NGEMBANG: NGGAK ADA', PT(0.3, 0.9, 2.6), pop(sc, lt, 'merinding') * out(sc, lt, 'Nakutin'), { ...WHT, w: 2.4, font: 'bold 48px Arial' });"
   "bd(W, 'm_nk', 'NAKUTIN MUSUH? ❌', PT(-0.3, 0.9, 2.3), pop(sc, lt, 'Nakutin') * 0.8, { ...RED, w: 1.9 }); bd(W, 'm_an', 'ANGET? ❌', PT(0.8, 1.0, 2.75), pop(sc, lt, 'Anget') * 0.8, { ...RED, w: 1.3 });"
   "hd(W, cam, lt, sc, { who: 'kamu', prop: 'kl', size: 'fs', az: A + 6 }, { az: A - 4 });",
 'sisa': "gang(W, lt, tg); W.prop('hp', (L) => L.WK.hpJam('MERINDING', 'Aplikasi bawaan · tidak bisa dihapus'), { pos: PT(0.7, 0.8), rot: [0, RY, 0], scale: pop(sc, lt, 'aplikasi', 0.05, 0.3) * 0.8 });"
   "W.actor('dok', LK.DOK, ...[PT(-0.5, 0.3)[0], PT(-0.5, 0.3)[2]], { expr: lt > sc.wt('hapus') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('nyala'), a: 'pointUp' }, { t: sc.wt('hapus'), a: 'shrug' }] }, { h: 1.6, dir: FC(A, 0.5) });"
   "bd(W, 's_ev', 'SISA EVOLUSI 🦴', PT(0.2, 0.9, 2.95), pop(sc, lt, 'evolusi') * out(sc, lt, 'aplikasi'), { ...NAVY, w: 1.9 }); bd(W, 's_hp', 'NGGAK BISA DIHAPUS 📱', PT(0.2, 0.9, 2.95), pop(sc, lt, 'hapus'), { ...RED, w: 2.3 });"
   "hm(W, cam, lt, sc, { who: 'dok', size: 'fs', az: A + 6 }, { who: 'dok', prop: 'hp', size: 'fs', az: A - 4 }, sc.wt('aplikasi'));",
 'pemicu': "gang(W, lt, tg); const gl = lt > sc.wt('gol'); kulit(W, { up: gl ? 1 : upAt(sc, lt, 'Dingin') * 0.7 }, PT(0.8, 1.0, 0.04), 0.7);"
   "kamu(W, { expr: gl ? 'laugh' : lt > sc.wt('campur') ? 'cry' : lt > sc.wt('Takut') ? 'scream' : 'worried', anim: [{ t: 0, a: 'shiver' }, { t: sc.wt('Takut'), a: 'panic' }, { t: sc.wt('campur'), a: 'cry' }, { t: sc.wt('gol'), a: 'cheer' }] }, -0.6, 0.0);"
   "W.actor('bp', LK.BAPAK, ...[PT(-1.5, 0.6)[0], PT(-1.5, 0.6)[2]], { expr: gl ? 'laugh' : 'calm', anim: gl ? 'victory' : 'idle' }, { h: 1.62, dir: FC(A, 0.9) }); confetti(W, X, 1.0, Z, sc.wt('gol'), lt, 80);"
   "[['Dingin', 'DINGIN 🥶'], ['Takut', 'TAKUT 😱'], ['campur', 'CAMPUR ADUK 🥹']].forEach(([w, t], i) => bd(W, 'p_' + i, t, PT(-0.9 + i * 1.0, 0.9, [2.2, 2.85, 2.2][i]), pop(sc, lt, w) * 0.7, { ...WHT, w: i === 2 ? 1.8 : 1.3 }));"
   "bd(W, 'p_gl', 'TIMNAS GOL ⚽', PT(0.2, 0.9, 3.15), pop(sc, lt, 'gol'), { ...GRN, w: 1.8 });"
   "hd(W, cam, lt, sc, { who: ['bp', 'kamu'], size: 'fs', az: A + 6 }, { az: A - 4 });",
 'plot': "gang(W, lt, tg); W.prop('lab', (L) => L.MG.gudang('LAB HARVARD'), { pos: PT(0.3, 4.2, 0.02), rot: [0, RY, 0], scale: 0.7 });"
   "W.actor('dok', LK.DOK, ...[PT(-0.3, 0.4)[0], PT(-0.3, 0.4)[2]], { expr: lt > sc.wt('nganggur') ? 'shock' : 'calm', anim: [{ t: 0, a: 'read' }, { t: sc.wt('nemu'), a: 'startle' }, { t: sc.wt('nganggur'), a: 'pointUp' }], hold: 'paper' }, { h: 1.6, dir: FC(A, 0.3) });"
   "bd(W, 'x_hv', 'HARVARD · 2020 🔬', PT(0.2, 0.9, 2.95), pop(sc, lt, 'Harvard') * out(sc, lt, 'nganggur'), { ...NAVY, w: 2.0 }); bd(W, 'x_ng', 'NGGAK NGANGGUR 😮', PT(0.2, 0.9, 2.95), pop(sc, lt, 'nganggur'), { ...YEL, w: 2.0 });"
   "hm(W, cam, lt, sc, { who: 'dok', prop: 'lab', size: 'ws', az: A + 4 }, { who: 'dok', size: 'fs', az: A - 4 }, sc.wt('Harvard'));",
 'rambut': "gang(W, lt, tg); const p = PT(0.3, 0.9, 0.04); kulit(W, { up: 0.8 + 0.2 * Math.sin(lt * 3) }, p, 1.0);"
   "W.fx((fx, t, hh) => { if (lt < sc.wt('punca')) return; for (let i = 0; i < 60; i++) { const q = (t * 0.9 + hh(i)) % 1, k = i % 7; fx.put(p[0] - 0.95 + k * 0.317, 0.45 + q * 0.6, p[2] + (hh(i * 3) - 0.5) * 0.3, 0.04, 0.9 * (1 - q), '#ffe27a'); } });"
   "W.actor('dok', LK.DOK, ...[PT(-1.2, 0.3)[0], PT(-1.2, 0.3)[2]], { expr: 'smile', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('rambut'), a: 'present' }, { t: sc.wt('tumbuh'), a: 'thumbsUp' }] }, { h: 1.6, dir: FC(A, 0.6) });"
   "bd(W, 'r_tk', 'DI TIKUS 🐭', PT(0.2, 1.0, 2.6), pop(sc, lt, 'tikus') * out(sc, lt, 'punca'), { ...WHT, w: 1.5 }); bd(W, 'r_sp', 'NGEBANGUNIN SEL PUNCA ✨', PT(0.2, 1.0, 2.6), pop(sc, lt, 'punca') * out(sc, lt, 'tumbuh'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });"
   "bd(W, 'r_tb', 'BANTU RAMBUT TUMBUH 💇', PT(0.2, 1.0, 2.6), pop(sc, lt, 'tumbuh'), { ...GRN, w: 2.4, font: 'bold 50px Arial' });"
   "hd(W, cam, lt, sc, { who: 'dok', prop: 'kl', size: 'fs', az: A + 6, el: 18 }, { az: A - 4 });",
 'jadi': "gang(W, lt, tg); kulit(W, { up: 1 }, PT(0.6, 0.9, 0.04), 0.8); W.prop('bk', (L) => L.KR.bengkel('BENGKEL RAMBUT', 'DI BAWAH KULIT 24 JAM'), { pos: PT(0.3, 3.4, 0.02), rot: [0, RY, 0], scale: pop(sc, lt, 'bengkel', 0.05, 0.3) * 0.6 });"
   "kamu(W, { expr: lt > sc.wt('bengkel') ? 'smirk' : 'calm', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('bengkel'), a: 'present' }] }, -0.9, 0.1);"
   "bd(W, 'j_ss', 'BUKAN CUMA SISA', PT(0.2, 0.9, 2.6), pop(sc, lt, 'sisa') * out(sc, lt, 'bengkel'), { ...WHT, w: 2.1 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'kl', size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'bk', size: 'ws', az: A - 2 }, sc.wt('bengkel'));",
 'akhir': "gang(W, lt, tg, true); W.prop('tv', (L) => L.WK.hpJam('FILM HOROR', '👻 23:59'), { pos: PT(0.9, 0.9), rot: [0, RY - 0.3, 0], scale: 0.6 }); kulit(W, { up: upAt(sc, lt, 'horor') }, PT(0.1, 1.1, 0.04), 0.5);"
   "kamu(W, { expr: lt > sc.wt('perawatan') ? 'smirk' : lt > sc.wt('horor') ? 'scream' : 'worried', anim: [{ t: 0, a: 'sitThink' }, { t: sc.wt('horor'), a: 'panic' }, { t: sc.wt('Bilang'), a: 'shrug' }], say: lt > sc.wt('perawatan') ? 'Lagi perawatan.' : undefined }, -0.6, 0.1);"
   "bd(W, 'a_pr', 'PERAWATAN RAMBUT 💆', PT(0.2, 0.9, 2.95), pop(sc, lt, 'perawatan'), { ...YEL, w: 2.2 });"
   "hm(W, cam, lt, sc, { who: 'kamu', prop: 'tv', size: 'fs', az: A + 6 }, { who: 'kamu', size: 'ms', az: A - 2 }, sc.wt('Bilang'));",
}
OVER = { 'plot': "chapter(ctx, lt, 'PLOT TWIST', 'Harvard, 2020', 1.2);" }
SFX = """[{ scene: 'hook', word: 'merinding', type: 'swell', gain: 0.4 }, { scene: 'hook', word: 'bulu', type: 'pops', gain: 0.45 }, { scene: 'hook', word: 'nggak', type: 'scratch', gain: 0.5 },
    { scene: 'otot', word: 'berdiri', type: 'pops', gain: 0.45 }, { scene: 'otot', word: 'ayam', type: 'boing', gain: 0.5 },
    { scene: 'kucing', word: 'ngembang', type: 'slideUp', gain: 0.5 }, { scene: 'kucing', word: 'mikir', type: 'pop', gain: 0.45 },
    { scene: 'dingin', word: 'jaket', type: 'zip', gain: 0.55 },
    { scene: 'manusia', word: 'Nakutin', type: 'boing', gain: 0.45 }, { scene: 'manusia', word: 'Anget', type: 'boing', gain: 0.45 },
    { scene: 'sisa', word: 'evolusi', type: 'whoosh', gain: 0.4 }, { scene: 'sisa', word: 'hapus', type: 'click', gain: 0.55 },
    { scene: 'pemicu', word: 'Dingin', type: 'pop', gain: 0.4 }, { scene: 'pemicu', word: 'Takut', type: 'pop', gain: 0.4 }, { scene: 'pemicu', word: 'gol', type: 'chatter', gain: 0.5 },
    { scene: 'plot', word: 'Plot', type: 'scratch', gain: 0.55 }, { scene: 'plot', word: 'nganggur', type: 'pop', gain: 0.45 },
    { scene: 'rambut', word: 'punca', type: 'chime', gain: 0.5 }, { scene: 'rambut', word: 'tumbuh', type: 'slideUp', gain: 0.45 },
    { scene: 'jadi', word: 'bengkel', type: 'clang', gain: 0.45 },
    { scene: 'akhir', word: 'horor', type: 'creak', gain: 0.5 }, { scene: 'akhir', word: 'perawatan', type: 'chime', gain: 0.5 }]"""
MOOD = "{ hook: 'tense', otot: 'light', kucing: 'light', dingin: 'calm', manusia: 'light', sisa: 'calm', pemicu: 'light', plot: 'tense', rambut: 'calm', jadi: 'light', akhir: 'tense' }"
