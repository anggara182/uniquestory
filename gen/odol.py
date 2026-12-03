FACTS = """ * Facts: "Odol" — brands that became the everyday word for the thing (generic trademarks).
 * Odol: mouthwash launched 1892 in Dresden by Karl August Lingner ("Dresdener Chemisches Laboratorium Lingner"), recipe by
 * chemist Richard Seifert; famous bottle with a sideways neck ("Seithalsflasche"). Name from Greek odous (tooth) + Latin oleum
 * (oil). Odol was sold in the Dutch East Indies at least from 1894 (tirto.id); Indonesians came to call every toothpaste
 * "odol" (KBBI: odol = pasta gigi). Lingner later founded the Deutsches Hygiene-Museum (1912).
 * Common Indonesian generic uses: Sanyo (water pump), Honda (motorbike), Pampers (diaper), Aqua (bottled water).
 * Aqua: Tirto Utomo (ex-Pertamina) set up PT Golden Mississippi in Pondok Ungu, Bekasi, 23 Feb 1973; the first brand was
 * "Puritas"; people found selling water strange ("dianggap gila"); the first years ran at a loss and he paid salaries from
 * personal funds (detik, CNBC Indonesia, Warta Ekonomi). Now PT Danone Aqua.
 * Generic risk: "aspirin" was ruled generic in the US in Bayer Co. v. United Drug Co. (S.D.N.Y. 1921); "escalator" was an
 * Otis trademark, ruled generic by the US Patent Office in 1950.
 * Sources: Stadtarchiv Dresden (Erfindungen); DHM LeMO; tirto.id "Semua pasta gigi adalah odol"; detik finance (Aqua);
 * CNBC Indonesia 2023; Wikipedia (Generic trademark; Aspirin; Escalator)."""
OPTS = "{}"
POST = """{ tags: ['#odol', '#aqua', '#faktaunik', '#merek', '#kebiasaan'],
      caption: 'Tiap pagi kamu bilang "odol abis"… padahal Odol itu merek obat kumur dari Jerman, tahun 1892 🪥🇩🇪\\n\\nSama kayak Sanyo, Honda, Pampers, Aqua: merek yang saking terkenalnya jadi nama benda.\\n\\nKamu tim "odol" atau tim "pasta gigi"? Jawab di komen 👇\\n\\n#odol #aqua #faktaunik #merek #kebiasaan #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = r"""
  // ---- rame look + 3D gags (set: gang) ----
  const LK = { KAMU: { robe: '#e8823a', outfit: 'tee', hair: 'mop', hairColor: '#1a1418', sarung: true, bottom: '#3a5a8a' },
    LINGNER: { robe: '#2a2a34', outfit: 'suit', hair: 'slick', hairColor: '#4a3a2a', mustache: true, mustacheColor: '#4a3a2a', tie: true, bottom: '#2a2a34' },
    ASIS: { robe: '#f4f4f0', outfit: 'robe', hair: 'side', hairColor: '#3a2a1a', glasses: true },
    TIRTO: { robe: '#f2f0e8', outfit: 'shirt', hair: 'slick', hairColor: '#1a1418', glasses: true, bottom: '#3a3a42' },
    HAKIM: { robe: '#1a1a22', outfit: 'robe', hair: 'side', hairColor: '#e8e4e0', glasses: true },
    PENJUAL: { robe: '#3a8a5a', outfit: 'tee', hat: 'peci', bottom: '#2a2a30', stubble: true },
    TUA: [{ robe: '#d8c8a0', outfit: 'shirt', hat: 'peci', sarung: true, bottom: '#5a3a2a' }, { robe: '#c8823a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#e8e0c8', outfit: 'shirt', hat: 'udeng', hatColor: '#4a3a22', sarung: true, bottom: '#3a4a3a' }, { robe: '#8a5a7a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }],
    WARGA: [{ robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#5a7a4a', outfit: 'shirt', hair: 'slick', bottom: '#2a2a30', glasses: true }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#a83a3a', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42' }],
    KID: { robe: '#f2d24a', outfit: 'tee', hair: 'tuft', bottom: '#3a3a42' } };
  const HX = -1.0, HZ = -2.0, PB = { x: 60, z: 4 }, LB = { x: 70, z: 0 };   // hero spot in the gang, pabrik (factory) yard, lab room
  const rame = (W, x, z, seed = 1, o = {}) => { W.buckets(false); W.prop('clut' + seed, (L) => L.R.clutter({ r: 3.2, n: 900, seed }), { pos: [x, 0.03, z] });
    if (o.meja !== false) W.prop('meja' + seed, (L) => L.R.mejaPenuh(seed), { pos: o.meja || [x + 1.6, 0.02, z - 1.4], rot: [0, seed, 0] });
    W.prop('krj' + seed, (L) => L.R.keranjang(), { pos: o.krj || [x - 1.5, 0.02, z + 1.0] });
    if (o.ayam !== false) for (let i = 0; i < 3; i++) W.prop('ay' + seed + i, (L) => L.P.ayam(['#f2ebe0', '#a85a2a', '#f2ebe0'][i], i + seed), { pos: [x + (i - 1) * 1.2 + 0.4, 0.02, z + 1.4 + (i % 2) * 0.5], rot: [0, i * 2 + seed, 0], scale: 1.2 });
    if (o.kites !== false) for (let i = 0; i < 3; i++) W.prop('kt' + i, (L) => L.R.kite(['#e83a3a', '#2a8ae8', '#f2d24a'][i], ['#f2d24a', '#f4f4f0', '#e83a3a'][i], i + 1), { pos: [x - 6 + i * 6, 8, z - 18 - i * 4] });
    W.motes(280); W.light({ sun: 4.4, sunCol: '#ffcf8a', hemi: 0.5 }); W.grade({ sat: 1.3, warm: 0.12, vig: 0.3, grain: 0.015, lift: 0 }); };
  const sepia = (W, k = 1) => W.grade({ sat: 1.3 - 0.75 * k, warm: 0.12 + 0.2 * k, vig: 0.3 + 0.15 * k, grain: 0.015 + 0.03 * k, lift: 0.03 * k });
  const tubeG = (W, key, x, z, ry, s, sq = 0, o = {}) => W.prop(key, (L) => L.O.tube(o), { pos: [x, 0.02, z], rot: [0, ry, 0], scale: [s, s * (1 - 0.6 * clamp(sq)), s] });
  const hero = (W, o = {}, x = HX, z = HZ, dir = [0.15, 1]) => W.actor('kamu', LK.KAMU, x, z, { expr: 'smile', ...o }, { h: 1.62, dir });
  const pop = (sc, lt, w, d = 0.05, f = 0.25) => { const a = clamp((lt - sc.wt(w) + d) / f); return a <= 0 ? 0.001 : a < 1 ? 1 + Math.sin(a * Math.PI) * 0.25 : 1; };
  const chapter = (ctx, lt, kick, title, dur = 1.3) => { const a = ease(lt / 0.25) * (1 - ease((lt - dur) / 0.25)); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 30); root.C3D.panel(ctx, 190, 760, 700, 220, { a }); ctx.globalAlpha = a; root.C3D.kicker(ctx, 540, 830, kick, 'gold', 'center'); ctx.font = '800 76px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(title, 540, 925); ctx.restore(); };
  const stampT = (ctx, x, y, t, a, sc = 1, col = '#ff6b6b') => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(-0.16); const kk = (1.5 - a * 0.5) * sc; ctx.scale(kk, kk); ctx.font = '900 110px Inter, sans-serif'; const w = ctx.measureText(t).width + 60; ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 140, 18); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, 0, 8); ctx.restore(); };
  const tag = (ctx, x, y, t, c = 'gold', a = 1) => root.C3D.tag(ctx, x, y, t, c, a);
  const label = (ctx, lt, t1, t2, kk) => root.C3D.label(ctx, lt, t1, t2, { kicker: kk });
  const ease = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
  const at = (sc, lt, w, d = 0.1, f = 0.35) => ease((lt - sc.wt(w) + d) / f);
"""
WORLD = {
 # 0–7 s: you scream "odol abis!" with a toothbrush; a 3 m tube behind you gets squeezed flat
 'hook': "W.preset('warga', lt, tg); rame(W, HX, HZ, 1, { meja: [2.5, 0.27, -0.8] }); const sq = at(sc, lt, 'abis', 0.3, 0.5); tubeG(W, 'tube', 1.0, -4.6, Math.PI + 0.25, 1.35, sq); "
         "hero(W, { expr: lt < sc.wt('Selamat') ? 'scream' : lt < sc.wt('Jerman') - 0.1 ? 'worried' : 'shock', hold: 'sikat', armR: 1.7, say: lt < sc.wt('Selamat') + 0.4 ? 'Odol abis!' : undefined, talk: lt < sc.wt('Selamat') }); "
         "W.focus(HX, HZ, 14); W.cam(cam, [k(0, [-0.15, 1.0, 1.15], [HX - 0.1, 1.2, HZ - 1], 50), k(sc.wt('Selamat'), [-0.3, 1.05, 0.7], [HX, 1.25, HZ - 1], 48), k(sc.wt('Jerman') - 0.3, [-0.5, 1.05, 0.15], [HX, 1.35, HZ], 46), k(sc.dur, [-0.55, 1.05, 0.05], [HX, 1.35, HZ], 45)], lt);",
 # 7–14 s: Dresden 1892, Lingner's lab (sepia), a giant Odol bottle drops beside him on "Odol"
 'dresden': "W.buckets(false); W.prop('lbsign', (L) => L.R.papan('LABORATORIUM LINGNER · DRESDEN', { w: 3.4, h: 0.5, posts: false, bg: '#1a2a3a', fg: '#f2e8cc', font: 'bold 34px Georgia, serif' }), { pos: [LB.x, 2.62, LB.z - 3.88] }); "
            "W.actor('ling', LK.LINGNER, LB.x + 0.05, LB.z + 0.6, { expr: lt > sc.wt('Odol') - 0.1 ? 'smug' : 'smile', armR: lt > sc.wt('Namanya') ? 2.2 : 0.4, talk: lt > sc.wt('Namanya') && lt < sc.wt('Odol') + 0.5 }, { h: 1.72, dir: [0.2, 1] }); "
            "for (let i = 0; i < 2; i++) W.actor('as' + i, LK.ASIS, LB.x - 2.4 + i * 4.8, LB.z - 1.8, { expr: 'calm', armR: 1.6, armL: 1.4 }, { h: 1.62, dir: [0, -1] }); "
            "const dn = ease((lt - sc.wt('Odol') + 0.35) / 0.35); W.prop('bOdol', (L) => L.O.botolOdol(), { pos: [LB.x + 0.95, (1 - dn) * 4, LB.z + 0.1], rot: [0, -0.5, 0], scale: 0.8 }); "
            "W.motes(160); sepia(W, 1); W.focus(LB.x, LB.z, 10); W.cam(cam, [k(0, [LB.x + 0.6, 1.4, LB.z + 3.9], [LB.x + 0.45, 1.45, LB.z - 0.6], 58), k(sc.dur, [LB.x + 0.5, 1.35, LB.z + 3.5], [LB.x + 0.45, 1.4, LB.z - 0.2], 54)], lt);",
 # 14–21 s: the bottle as a 4 m monument in the gang; the sideways neck turns to look at you on "nengok"
 'nama': "W.preset('warga', lt, tg, { expr: 'shock' }); rame(W, 0, -4, 2, { meja: [2.3, 0.02, -2.6] }); const nk = ease((lt - sc.wt('nengok') + 0.3) / 0.45); "
         "W.prop('bOdol', (L) => L.O.botolOdol(), { pos: [0.2, 0.02, -6.4], rot: [0, -0.2 - nk * 1.25, 0], scale: 2.4 }); "
         "hero(W, { expr: lt > sc.wt('nengok') ? 'shock' : 'worried', armR: 2.5, armL: 0.4, look: 0.7, lookY: -0.6 }, -1.3, -3.4, [0.6, -0.3]); "
         "W.focus(0, -5, 14); W.cam(cam, [k(0, [0.9, 0.55, -0.6], [0.0, 2.6, -6.2], 60), k(sc.wt('Botolnya'), [0.6, 0.6, -0.9], [0.1, 2.9, -6.3], 58), k(sc.dur, [0.3, 0.7, -1.3], [0.2, 3.3, -6.3], 56)], lt);",
 # 21–27.5 s: Hindia Belanda, 1890s (sepia): rows of little Odol bottles on a table, everyone holding a toothbrush
 'masuk': "W.buckets(false); const s = 1 - at(sc, lt, 'keterusan', 0.2, 0.6); W.prop('mj', (L) => L.L5.meja(1.6, 0.7), { pos: [0.6, 0.02, 5.4] }); "
          "for (let i = 0; i < 10; i++) W.prop('bo' + i, (L) => L.O.botolOdol(), { pos: [0.0 + (i % 5) * 0.3, 0.74, 5.25 + Math.floor(i / 5) * 0.3], rot: [0, -0.4, 0], scale: 0.17 }); "
          "for (let i = 0; i < 4; i++) { const hop = lt > sc.wt('Odol', 0) ? Math.max(0, Math.sin((lt - sc.wt('Semua')) * 8 + i)) * 0.12 : 0; W.actor('tua' + i, LK.TUA[i], -1.3 + i * 0.95 + (i > 1 ? 0.7 : 0), 4.4 - (i % 2) * 0.5, { expr: lt > sc.wt('Semua') ? 'laugh' : 'smile', hold: 'sikat', armR: lt > sc.wt('keterusan') ? 2.4 : 1.5, say: i === 1 && lt > sc.wt('gigi') ? 'Odol!' : undefined, talk: i === 1 && lt > sc.wt('gigi') }, { h: i % 2 ? 1.55 : 1.64, y: 0.02 + hop, dir: [0, 1] }); } "
          "W.prop('ayx', (L) => L.P.ayam('#a85a2a', 4), { pos: [1.9, 0.02, 6.2], rot: [0, 2, 0], scale: 1.2 }); W.prop('krjx', (L) => L.R.keranjang(), { pos: [-1.6, 0.02, 6.0] }); W.prop('clx', (L) => L.R.clutter({ r: 3.2, n: 900, seed: 3 }), { pos: [0, 0.03, 5.5] }); "
          "W.motes(220); W.light({ sun: 4.2, sunCol: '#ffcf8a', hemi: 0.5 }); sepia(W, s); W.focus(0, 5, 12); W.cam(cam, [k(0, [0.4, 1.3, 9.3], [0.3, 1.1, 4.8], 52), k(sc.dur, [0.3, 1.2, 8.4], [0.3, 1.15, 4.8], 50)], lt);",
 # 27.5–31.5 s: three tubes of other brands at your feet; "Odol cuma numpang nama"
 'semua': "W.preset('warga', lt, tg); rame(W, HX, HZ, 3, { ayam: false }); "
          "[['SENYUM', '#f4f4f0', '#e8323a'], ['KINCLONG', '#2a6ae8', '#f4f4f0'], ['GIGIKU', '#2fa86a', '#f4f4f0']].forEach(([lb, c1, c2], i) => tubeG(W, 'tb' + i, HX - 0.55 + i * 0.55, HZ + 1.15 + (i % 2) * 0.2, Math.PI / 2 + 0.2 * (i - 1), 0.4, 0, { label: lb, col: c1, col2: c2, paste: false })); "
          "hero(W, { expr: lt > sc.wt('numpang') ? 'smirk' : 'calm', hold: 'sikat', armR: 1.6, lookY: -0.5 }); "
          "W.focus(HX, HZ, 12); W.cam(cam, [k(0, [HX + 0.5, 0.75, HZ + 2.9], [HX, 0.7, HZ + 0.8], 54), k(sc.wt('Odol'), [HX + 0.4, 0.95, HZ + 3.0], [HX, 0.95, HZ + 0.4], 56), k(sc.dur, [HX + 0.3, 0.95, HZ + 2.8], [HX, 0.95, HZ + 0.4], 54)], lt);",
 # 31.5–38.5 s: PLOT TWIST — a 1 m water pump, a motorbike and a kid, each gets a giant name board on its word
 'twist': "W.preset('warga', lt, tg); rame(W, 0, -3.5, 4, { meja: [2.6, 0.02, -5.6] }); const X = [-1.3, 0.1, 1.4], Z = -3.6; "
          "W.prop('pmp', (L) => L.L5.pompa(), { pos: [X[0], 0.02, Z], rot: [0, Math.PI + 0.3, 0], scale: 1.7 }); W.prop('mtr', (L) => L.P.motor('#c8323a'), { pos: [X[1], 0.02, Z], rot: [0, 0.35, 0] }); "
          "W.actor('kid', LK.KID, X[2], Z + 0.2, { expr: lt > sc.wt('Pampers') ? 'laugh' : 'smile', armR: 2.5, armL: 2.4 }, { h: 1.05, dir: [-0.2, 1] }); "
          "['Sanyo', 'Honda', 'Pampers'].forEach((w, i) => W.prop('nb' + i, (L) => L.R.papan(w.toUpperCase(), { w: 1.3, h: 0.42, posts: false, bg: ['#2a6ae8', '#e8323a', '#2fa86a'][i], fg: '#ffffff', font: 'bold 60px Arial' }), { pos: [X[i], 2.15 + (i === 2 ? 0.1 : 0), Z - 0.35], scale: 0.8 * pop(sc, lt, w) })); "
          "W.focus(0, -3.5, 12); W.cam(cam, [k(0, [-0.6, 1.3, 0.4], [-0.2, 1.3, Z], 56), k(sc.wt('Pompa'), [-1.1, 1.3, 0.3], [X[0], 1.4, Z], 52), k(sc.wt('Motor') - 0.1, [-0.8, 1.3, 0.3], [X[0] + 0.2, 1.4, Z], 52), k(sc.wt('Motor') + 0.25, [0.1, 1.3, 0.3], [X[1], 1.3, Z], 52), k(sc.wt('Popok') - 0.1, [0.3, 1.3, 0.3], [X[1] + 0.2, 1.3, Z], 52), k(sc.wt('Popok') + 0.25, [1.2, 1.2, -0.3], [X[2], 1.3, Z], 52), k(sc.dur, [1.15, 1.2, -0.45], [X[2], 1.3, Z], 50)], lt);",
 # 38.5–44 s: the warung: "Mas, Aqua satu!" — a 3.5 m water bottle wearing a crown board stands behind
 'aqua': "W.preset('warga', lt, tg); rame(W, 0, -3, 5, { meja: false }); W.prop('mjw', (L) => L.L5.meja(1.4, 0.6, 0.9, '#8a5a34'), { pos: [0.75, 0.02, -2.7] }); W.prop('rak', (L) => L.R.rakBotol(2), { pos: [1.0, 0.02, -3.6] }); "
         "for (let i = 0; i < 4; i++) W.prop('bt' + i, (L) => L.O.botol({ label: ['AIR', 'AIR', 'AIR', 'AIR'][i], cap: ['#2a6ae8', '#e8323a', '#2fa86a', '#f2b632'][i] }), { pos: [0.3 + i * 0.28, 0.92, -2.6], scale: 0.16 }); "
         "W.prop('gb', (L) => L.O.botol({ label: 'AIR MINERAL' }), { pos: [-0.5, 0.02, -7.2], rot: [0, 0.3, 0], scale: 2.1 }); W.prop('crown', (L) => L.R.papan('RAJA', { w: 1.1, h: 0.4, posts: false, bg: '#ffd23f', fg: '#7a2a0a', font: 'bold 70px Georgia, serif' }), { pos: [-0.5, 4.0, -7.0], rot: [0, 0.3, 0], scale: pop(sc, lt, 'rajanya') }); "
         "W.actor('pj', LK.PENJUAL, 1.0, -3.05, { expr: lt > sc.wt('Aqua') + 0.3 ? 'smirk' : 'smile', hold: lt > sc.wt('Aqua') ? 'botol' : undefined, botolText: 'MEREK B', botolCap: '#e8323a', armR: 1.6, say: lt > sc.wt('Aqua') + 0.5 ? 'Adanya ini ya' : undefined, talk: lt > sc.wt('Aqua') + 0.5 }, { h: 1.62, dir: [-0.6, 1] }); "
         "hero(W, { expr: 'smile', armR: lt > sc.wt('Mas') ? 2.0 : 0.4, say: lt > sc.wt('Mas') - 0.1 && lt < sc.wt('Aqua') + 0.5 ? 'Mas, Aqua satu!' : undefined, talk: lt > sc.wt('Mas') - 0.1 && lt < sc.wt('satu') + 0.3 }, 0.2, -2.0, [0.7, -0.4]); "
         "W.focus(0, -3, 12); W.cam(cam, [k(0, [0.2, 1.4, 1.2], [-0.4, 2.2, -6], 56), k(sc.wt('Ke') - 0.05, [0.2, 1.35, 0.7], [-0.3, 2.0, -6], 54), k(sc.wt('Ke') + 0.2, [0.55, 1.25, 1.5], [0.6, 1.35, -2.5], 54), k(sc.dur, [0.55, 1.25, 1.2], [0.6, 1.35, -2.5], 52)], lt);",
 # 44–51.5 s: Bekasi 1973, Tirto Utomo's little water factory; the neighbours laugh: "Jual air?!"
 'tirto': "W.buckets(false); W.prop('pbk', (L) => L.O.pabrik('PT GOLDEN MISSISSIPPI · BEKASI'), { pos: [PB.x, 0.02, PB.z] }); W.prop('trk', (L) => L.Q.truk('#2f6ab8', '#e8c86a', 2), { pos: [PB.x + 6.5, 0.02, PB.z + 4.4], rot: [0, -0.6, 0] }); "
          "W.prop('drm', (L) => L.Q.drum(3, 2), { pos: [PB.x - 4.6, 0.02, PB.z + 3.4] }); W.prop('krg', (L) => L.Q.karung(6, 3), { pos: [PB.x + 3.4, 0.02, PB.z + 3.2] }); W.prop('kr2', (L) => L.Q.krat(4, 5), { pos: [PB.x - 2.6, 0.02, PB.z + 3.0] }); W.prop('clp', (L) => L.R.clutter({ r: 4, n: 1100, seed: 6 }), { pos: [PB.x, 0.03, PB.z + 5] }); "
          "for (let i = 0; i < 6; i++) W.prop('gl' + i, (L) => L.O.galon(), { pos: [PB.x + 1.4 + (i % 3) * 0.7, 0.02, PB.z + 3.4 + Math.floor(i / 3) * 0.7], scale: 0.62 }); "
          "W.actor('tirto', LK.TIRTO, PB.x - 0.45, PB.z + 5.3, { expr: lt > sc.wt('Gila') ? 'worried' : 'smile', hold: 'botol', botolText: 'AIR', armR: 1.6 }, { h: 1.66, dir: [0.2, 1] }); "
          "for (let i = 0; i < 3; i++) W.actor('ng' + i, LK.WARGA[i + 1], PB.x + [0.7, 1.3, -1.1][i], PB.z + [3.3, 3.9, 3.5][i], { expr: lt > sc.wt('mikir') ? 'laugh' : 'calm', armR: lt > sc.wt('jual') ? 2.6 : 0.4, say: i === 0 && lt > sc.wt('jual') - 0.1 ? 'Jual air?!' : i === 2 && lt > sc.wt('Gila') ? 'Gila!' : undefined, talk: lt > sc.wt('jual') - 0.1 }, { h: 1.6, dir: [i === 2 ? 0.7 : -0.7, 0.6] }); "
          "W.motes(240); W.light({ sun: 4.4, sunCol: '#ffcf8a', hemi: 0.5 }); W.grade({ sat: 1.15, warm: 0.2, vig: 0.34, grain: 0.03, lift: 0.02 }); W.focus(PB.x, PB.z + 3, 16); "
          "W.cam(cam, [k(0, [PB.x + 1.2, 2.6, PB.z + 13], [PB.x, 2.4, PB.z], 56), k(sc.wt('orang') - 0.1, [PB.x + 0.2, 1.4, PB.z + 9.6], [PB.x + 0.1, 1.6, PB.z + 3.8], 56), k(sc.dur, [PB.x + 0.15, 1.4, PB.z + 9.0], [PB.x + 0.1, 1.6, PB.z + 3.8], 54)], lt);",
 # 51.5–57 s: losses: Tirto pays salaries out of his own pocket; a giant bottle reads PURITAS
 'rugi': "W.buckets(false); W.prop('pbk', (L) => L.O.pabrik('PT GOLDEN MISSISSIPPI · BEKASI'), { pos: [PB.x, 0.02, PB.z] }); W.prop('clp', (L) => L.R.clutter({ r: 4, n: 1100, seed: 6 }), { pos: [PB.x, 0.03, PB.z + 5] }); W.prop('drm', (L) => L.Q.drum(3, 2), { pos: [PB.x - 4.6, 0.02, PB.z + 3.4] }); "
         "W.prop('pur', (L) => L.O.botol({ label: 'PURITAS', cap: '#f4f4f0', band: '#f4f0e0', ink: '#2a4a8a' }), { pos: [PB.x - 1.1, 0.02, PB.z + 3.0], rot: [0, 0.3, 0], scale: 1.3 }); "
         "W.actor('tirto', LK.TIRTO, PB.x - 0.1, PB.z + 5.4, { expr: lt > sc.wt('gaji') ? 'determined' : 'worried', sweat: 0.6, hold: lt > sc.wt('gaji') ? 'note' : undefined, noteVal: 'Rp', armR: lt > sc.wt('gaji') ? 1.9 : 0.4 }, { h: 1.66, dir: [0.5, 1] }); "
         "for (let i = 0; i < 3; i++) W.actor('kry' + i, LK.WARGA[[0, 2, 4][i]], PB.x + 0.5 + i * 0.6, PB.z + 4.2 - (i % 2) * 0.4, { expr: lt > sc.wt('pribadi') ? 'laugh' : 'calm', hold: lt > sc.wt('pribadi') ? 'note' : undefined, noteVal: 'Rp', armR: lt > sc.wt('pribadi') ? 1.9 : 0.4 }, { h: 1.6, dir: [-0.8, 0.6] }); "
         "W.motes(200); W.light({ sun: 4.0, sunCol: '#ffcf8a', hemi: 0.5 }); W.grade({ sat: 1.0, warm: 0.2, vig: 0.38, grain: 0.03, lift: 0.02 }); W.focus(PB.x, PB.z + 3, 14); "
         "W.cam(cam, [k(0, [PB.x - 0.3, 1.3, PB.z + 9.0], [PB.x - 0.5, 1.7, PB.z + 3.4], 56), k(sc.dur, [PB.x + 0.3, 1.3, PB.z + 8.6], [PB.x + 0.4, 1.5, PB.z + 4.2], 54)], lt);",
 # 57–64.5 s: every teras has a galon called "Aqua"; "Menang total" → snap to night + a horror poster on "Nggak"
 'menang': "const nt = lt > sc.wt('Nggak') - 0.05; if (nt) W.time('night'); W.preset('warga', lt, tg, { expr: nt ? 'worried' : 'laugh' }); rame(W, HX, HZ, 6, { kites: !nt }); if (nt) W.grade({ sat: 0.7, warm: -0.05, vig: 0.55, grain: 0.05, lift: 0.02 }); "
          "for (let i = 0; i < 8; i++) W.prop('gn' + i, (L) => L.O.galon(), { pos: [(i % 2 ? 2.7 : -2.7), 0.27, -0.5 - Math.floor(i / 2) * 3.6], rot: [0, i, 0], scale: 0.72 }); "
          "W.prop('poster', (L) => L.O.poster('MEREK YANG HILANG', 'SEGERA DI BIOSKOP'), { pos: [0.3, 0.02, HZ - 3.2], rot: [0, -0.15, 0], scale: nt ? 1 : 0.001 }); "
          "hero(W, { expr: nt ? 'scream' : lt > sc.wt('Menang') ? 'laugh' : 'smile', hold: 'botol', botolText: 'AIR', armR: lt > sc.wt('Menang') && !nt ? 2.6 : 1.6, armL: lt > sc.wt('Menang') && !nt ? 2.5 : 0.4 }); "
          "W.focus(HX, HZ, 14); W.cam(cam, [k(0, [-0.3, 1.5, 1.6], [-0.6, 1.2, -4], 56), k(sc.wt('Menang'), [-0.5, 1.1, 0.9], [HX, 1.3, HZ - 1], 50), k(sc.wt('Nggak') - 0.05, [-0.5, 1.1, 0.8], [HX, 1.3, HZ - 1], 50), k(sc.wt('Nggak'), [-0.2, 1.0, 1.3], [-0.2, 1.8, HZ - 3], 52), k(sc.dur, [-0.2, 1.0, 1.0], [-0.1, 2.0, HZ - 3], 50)], lt);",
 # 64.5–67.5 s: night: the "MEREK" label peels off a giant bottle and flies away on "lepas"
 'horor': "W.time('night'); W.preset('warga', lt, tg, { expr: 'shock' }); rame(W, 0, -4, 7, { kites: false, ayam: false }); W.grade({ sat: 0.7, warm: -0.05, vig: 0.55, grain: 0.05, lift: 0.02 }); "
          "W.prop('gb', (L) => L.O.botol({ label: '' }), { pos: [0.4, 0.02, -6.4], rot: [0, 0, 0], scale: 2.1 }); const fl = clamp((lt - sc.wt('lepas') + 0.1) / 1.2); "
          "W.prop('lbl', (L) => L.R.papan('MEREK', { w: 1.3, h: 0.5, posts: false, bg: '#f4f8ff', fg: '#1a5ac8', font: 'bold 80px Arial' }), { pos: [0.4 + fl * 1.5, 1.39 + fl * fl * 4.5, -5.74 + fl * 0.8], rot: [fl * 0.6, fl * 2.5, fl * 1.4] }); "
          "hero(W, { expr: lt > sc.wt('lepas') ? 'scream' : 'worried', armR: 2.6, armL: 2.5, lookY: -0.5 }, -0.6, -3.8, [0.5, 1]); "
          "W.focus(0, -5, 12); W.cam(cam, [k(0, [-0.6, 0.9, -0.6], [0.1, 1.7, -5.8], 54), k(sc.dur, [-0.4, 0.8, -1.1], [0.3, 2.3, -5.8], 56)], lt);",
 # 67.5–74.5 s: US court, 1921, staged in the gang: a judge, a car-sized ASPIRIN pill, the gavel lands on "Dok"
 'aspirin': "W.preset('warga', lt, tg, { expr: 'shock' }); rame(W, 0, -3.5, 8, { meja: false }); W.prop('mjh', (L) => L.L5.meja(2.0, 0.9, 0.95, '#5a3a22'), { pos: [0.4, 0.02, -4.4] }); "
            "W.prop('pil', (L) => L.O.pil('ASPIRIN'), { pos: [-1.4, 0.02, -3.2], rot: [0, 0.35, 0], scale: 1.0 }); W.prop('crt', (L) => L.R.papan('PENGADILAN AS · 1921', { w: 2.6, h: 0.42, posts: true, bg: '#1a1a22', fg: '#ffd23f', font: 'bold 40px Arial' }), { pos: [1.4, 0.02, -6.2] }); "
            "const pl = W.prop('palu', (L) => L.O.palu(), { pos: [1.0, 0.97, -4.3], rot: [0, -0.3, 0], scale: 0.42 }); const tD = sc.wt('Dok'); pl.userData.hit(lt < tD - 0.35 ? 0 : lt < tD ? clamp((lt - tD + 0.35) / 0.3) : 1); "
            "W.actor('hakim', LK.HAKIM, 0.3, -4.95, { expr: lt > tD - 0.1 ? 'determined' : 'calm', armR: lt > tD - 0.4 ? 1.9 : 0.6, talk: lt > sc.wt('bilang') && lt < tD, say: lt > sc.wt('bilang') && lt < tD + 0.6 ? 'Nama umum.' : undefined }, { h: 1.7, dir: [0, 1] }); "
            "W.focus(0, -4, 12); W.cam(cam, [k(0, [-1.6, 0.8, -0.6], [-1.3, 0.8, -3.2], 52), k(sc.wt('Tahun') - 0.1, [-1.0, 0.9, -0.9], [-1.1, 0.9, -3.4], 52), k(sc.wt('Tahun') + 0.3, [0.3, 1.25, -1.0], [0.4, 1.4, -4.6], 52), k(tD - 0.1, [0.4, 1.2, -1.6], [0.5, 1.3, -4.6], 50), k(tD + 0.1, [0.6, 1.25, -2.2], [0.8, 1.05, -4.4], 46), k(sc.dur, [0.6, 1.25, -2.3], [0.8, 1.05, -4.4], 45)], lt);",
 # 74.5–78.5 s: an escalator dropped into the gang, neighbours riding it; OTIS sign → everyone's word
 'eskalator': "W.preset('warga', lt, tg); rame(W, 0, -3, 9, { meja: [2.4, 0.02, -1.8], ayam: false }); W.prop('esk', (L) => L.O.eskalator({ label: 'ESKALATOR' }), { pos: [0, 0.02, -2.6], rot: [0, 0, 0] }); "
              "W.prop('otis', (L) => L.R.papan('MEREK: OTIS', { w: 1.6, h: 0.42, posts: true, bg: '#f2ecd8', fg: '#2a2622', font: 'bold 54px Arial' }), { pos: [-1.2, 0.02, -1.6], rot: [0, 0.4, 0], scale: lt < sc.wt('Sekarang') ? 1 : 0.001 }); "
              "for (let i = 0; i < 4; i++) { const u = ((tg * 0.12 + i * 0.25) % 1); W.actor('rd' + i, LK.WARGA[i], 0.1 * (i % 2 ? 1 : -1), -2.6 - u * 6, { expr: ['laugh', 'smile', 'shock', 'laugh'][i], armR: i % 2 ? 2.4 : 0.4 }, { h: 1.6, y: 0.06 + u * 3.2, dir: [0, -1] }); } "
              "W.focus(0, -5, 14); W.cam(cam, [k(0, [1.2, 1.1, 0.8], [0, 2.0, -5], 56), k(sc.dur, [0.9, 1.0, 0.3], [0, 2.6, -5.5], 58)], lt);",
 # 78.5–85 s: callback to the hook: flat tube, "Odol abis!"; Lingner himself waves from the end of the gang on "Jerman"
 'punch': "W.preset('warga', lt, tg); rame(W, HX, HZ, 1, { meja: [2.5, 0.27, -0.8] }); tubeG(W, 'tube', 1.0, -4.6, Math.PI + 0.25, 1.35, 1); "
          "hero(W, { expr: lt > sc.wt('Odol') ? 'shock' : lt < sc.wt('inget') ? 'scream' : 'calm', hold: 'sikat', armR: 1.7, say: lt > sc.wt('teriak') - 0.1 && lt < sc.wt('inget') ? 'Odol abis!' : undefined, talk: lt > sc.wt('teriak') - 0.1 && lt < sc.wt('inget') }); "
          "if (lt > sc.wt('Odol') - 0.1) W.actor('ling', LK.LINGNER, 0.7, -9.5, { expr: 'smug', armR: 2.7 + Math.sin(tg * 9) * 0.25, say: lt > sc.wt('Jerman') - 0.2 ? 'Danke!' : undefined, talk: lt > sc.wt('Jerman') - 0.2 }, { h: 1.72, dir: [0, 1] }); "
          "W.focus(HX, HZ - 3, 14); W.cam(cam, [k(0, [-0.15, 1.0, 1.15], [HX - 0.1, 1.2, HZ - 1], 50), k(sc.wt('Odol') - 0.05, [-0.4, 1.05, 0.5], [HX, 1.3, HZ], 48), k(sc.wt('Odol') + 0.3, [-0.2, 1.3, 0.6], [0.4, 1.4, -8.5], 46), k(sc.dur, [-0.2, 1.3, 0.2], [0.5, 1.4, -8.5], 42)], lt);",
 # 85–90.7 s: you between the tube and a giant bottle; team cards
 'komen': "W.preset('warga', lt, tg); rame(W, HX, HZ, 10, { meja: [2.5, 0.27, -0.8] }); tubeG(W, 'tube2', -2.4, -4.4, 0.4, 0.9, 0); "
          "W.prop('gb2', (L) => L.O.botol({ label: 'AIR' }), { pos: [0.9, 0.02, -4.6], rot: [0, -0.3, 0], scale: 1.3 * pop(sc, lt, 'Aqua', 0.1) }); "
          "hero(W, { expr: lt > sc.wt('Aqua') ? 'smirk' : 'smile', hold: 'sikat', holdL: lt > sc.wt('Atau') ? 'botol' : undefined, botolText: 'AIR', armR: 1.6, armL: lt > sc.wt('Atau') ? 1.6 : 0.4 }, -0.6, -2.2, [0, 1]); "
          "W.focus(HX, HZ, 12); W.cam(cam, [k(0, [-0.5, 1.15, 1.4], [-0.6, 1.4, -3.2], 54), k(sc.dur, [-0.5, 1.15, 1.0], [-0.6, 1.4, -3.2], 52)], lt);",
}
OVER = {
 'hook': "tag(ctx, 540, 300, 'Odol = merek obat kumur Jerman', 'gold', at(sc, lt, 'merek'));",
 'dresden': "const a = ease(lt / 0.35); label(ctx, lt, 'Dresden, Jerman', 'Tahun 1892', 'BAB 1'); tag(ctx, 540, 470, 'Karl August Lingner', 'blue', at(sc, lt, 'Karl') * (1 - at(sc, lt, 'Namanya', 0.1, 0.2))); stampT(ctx, 540, 640, 'ODOL', at(sc, lt, 'Odol', 0.05, 0.25), 0.9, '#5ec8ff');",
 'nama': "tag(ctx, 540, 280, 'odous (Yunani) = gigi', 'gold', at(sc, lt, 'Yunani')); tag(ctx, 540, 380, 'oleum (Latin) = minyak', 'blue', at(sc, lt, 'Latin')); tag(ctx, 540, 480, 'Leher nyamping', 'pink', at(sc, lt, 'Lehernya'));",
 'masuk': "const a = 1 - at(sc, lt, 'keterusan', 0.1, 0.3); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt, 'Hindia Belanda', 'Tahun 1890-an', 'BAB 2'); ctx.restore(); } tag(ctx, 540, 300, 'Semua tapal gigi = odol', 'gold', at(sc, lt, 'Semua')); stampT(ctx, 540, 560, 'ODOL', at(sc, lt, 'Odol', 0.05, 0.25) * (lt > sc.wt('gigi') ? 1 : 0), 0.8, '#5ec8ff');",
 'semua': "tag(ctx, 540, 300, 'Mereknya beda semua', 'blue', at(sc, lt, 'mereknya') * (1 - at(sc, lt, 'Odol', 0.1, 0.2))); tag(ctx, 540, 300, 'Odol cuma numpang nama', 'gold', at(sc, lt, 'Odol'));",
 'twist': "chapter(ctx, lt, 'BAB 3', 'PLOT TWIST'); tag(ctx, 540, 300, 'Merek → nama benda', 'gold', at(sc, lt, 'Pompa') * (1 - at(sc, lt, 'Pampers', -0.6, 0.2)));",
 'aqua': "tag(ctx, 540, 300, 'Rajanya: Aqua', 'gold', at(sc, lt, 'rajanya') * (1 - at(sc, lt, 'Ke', 0.1, 0.2))); tag(ctx, 540, 300, 'Merek apa pun = Aqua', 'blue', at(sc, lt, 'merek'));",
 'tirto': "const a = at(sc, lt, 'tahun', 0.15, 0.35) * (1 - at(sc, lt, 'orang', 0.1, 0.25)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt, 'Tirto Utomo', 'Pabrik air kemasan, Bekasi, 1973', 'BAB 4'); ctx.restore(); } stampT(ctx, 540, 600, 'GILA?!', at(sc, lt, 'Gila', 0.05, 0.25), 0.9);",
 'rugi': "root.C3D.card(ctx, lt - sc.wt('Merek') + 0.1, [['Nama awal', 'Puritas', 0.4, 'blue'], ['3 tahun pertama', 'Rugi', 0.15, 'red'], ['Gaji karyawan', 'Duit pribadi', 0.7, 'gold']], { title: 'Awal mula', y0: 250 });",
 'menang': "tag(ctx, 540, 300, 'Galon apa pun = Aqua', 'gold', at(sc, lt, 'Galon') * (1 - at(sc, lt, 'Happy', 0.1, 0.2))); stampT(ctx, 540, 520, 'MENANG', at(sc, lt, 'Menang', 0.05, 0.25) * (1 - at(sc, lt, 'Happy', 0.1, 0.2)), 0.8, '#7ae582'); tag(ctx, 540, 300, 'Happy ending?', 'pink', at(sc, lt, 'Happy') * (1 - at(sc, lt, 'Nggak', 0.05, 0.1)));",
 'horor': "tag(ctx, 540, 300, 'Nama merek → nama benda', 'red', at(sc, lt, 'Kalau')); stampT(ctx, 540, 560, 'LEPAS', at(sc, lt, 'lepas', 0.05, 0.25), 0.8);",
 'aspirin': "tag(ctx, 540, 300, 'Aspirin: merek dagang Bayer', 'blue', at(sc, lt, 'Aspirin') * (1 - at(sc, lt, 'Tahun', 0.1, 0.2))); const a = at(sc, lt, 'Tahun', 0.1, 0.35); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt - sc.wt('Tahun') + 0.1, 'Aspirin = nama umum', 'Putusan pengadilan Amerika, 1921', 'AS · 1921'); ctx.restore(); } stampT(ctx, 540, 640, 'DOK!', at(sc, lt, 'Dok', 0.05, 0.2), 0.9, '#ffd166');",
 'eskalator': "tag(ctx, 540, 300, 'Dulu merek Otis', 'blue', at(sc, lt, 'Eskalator') * (1 - at(sc, lt, 'Sekarang', 0.1, 0.2))); tag(ctx, 540, 300, 'Sekarang: kata umum (1950)', 'gold', at(sc, lt, 'Sekarang'));",
 'punch': "tag(ctx, 540, 300, 'Yang abis: pasta gigi', 'blue', at(sc, lt, 'yang') * (1 - at(sc, lt, 'Odol', 0.1, 0.2))); tag(ctx, 540, 300, 'Odol: masih di Jerman', 'gold', at(sc, lt, 'Odol'));",
 'komen': "tag(ctx, 300, 320, 'Tim odol', 'gold', at(sc, lt, 'odol')); tag(ctx, 780, 420, 'Tim pasta gigi', 'blue', at(sc, lt, 'pasta')); tag(ctx, 540, 540, 'Tim Aqua?', 'pink', at(sc, lt, 'Aqua'));",
}
SFX = """[{ scene: 'hook', at: 0, type: 'swell', dur: 3, gain: 0.3 }, { scene: 'hook', word: 'teriak', type: 'boing', gain: 0.5 }, { scene: 'hook', word: 'abis', type: 'brush', gain: 0.6 }, { scene: 'hook', word: 'Selamat', type: 'chime', gain: 0.5 }, { scene: 'hook', word: 'Jerman', type: 'thump', gain: 0.7 },
    { scene: 'dresden', at: 0.05, type: 'whoosh', gain: 0.5 }, { scene: 'dresden', word: 'Odol', type: 'thump', gain: 0.7 }, { scene: 'nama', word: 'Yunani', type: 'pop', gain: 0.5 }, { scene: 'nama', word: 'Latin', type: 'pop', gain: 0.5 }, { scene: 'nama', word: 'nengok', type: 'boing', gain: 0.6 },
    { scene: 'masuk', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'masuk', word: 'keterusan', type: 'chatter', dur: 1.4, gain: 0.5 }, { scene: 'masuk', word: 'Odol', type: 'pop', gain: 0.6 }, { scene: 'semua', word: 'numpang', type: 'scratch', gain: 0.5 },
    { scene: 'twist', at: 0.05, type: 'boom', gain: 0.5 }, { scene: 'twist', word: 'Sanyo', type: 'pop', gain: 0.55 }, { scene: 'twist', word: 'Honda', type: 'pop', gain: 0.55 }, { scene: 'twist', word: 'Pampers', type: 'boing', gain: 0.6 },
    { scene: 'aqua', word: 'rajanya', type: 'chime', gain: 0.5 }, { scene: 'aqua', word: 'satu', type: 'click', gain: 0.6 }, { scene: 'tirto', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'tirto', word: 'jual', type: 'chatter', dur: 1.4, gain: 0.5 }, { scene: 'tirto', word: 'Gila', type: 'thump', gain: 0.7 },
    { scene: 'rugi', word: 'rugi', type: 'slideDown', gain: 0.5 }, { scene: 'rugi', word: 'pribadi', type: 'pops', gain: 0.5 }, { scene: 'menang', word: 'Menang', type: 'chime', gain: 0.6 }, { scene: 'menang', word: 'Nggak', type: 'scratch', gain: 0.7 }, { scene: 'menang', word: 'horor', type: 'gong', gain: 0.4 },
    { scene: 'horor', word: 'lepas', type: 'zip', gain: 0.6 }, { scene: 'aspirin', word: 'Tahun', type: 'whoosh', gain: 0.4 }, { scene: 'aspirin', word: 'Dok', type: 'thump', gain: 1.0 }, { scene: 'eskalator', word: 'Sekarang', type: 'pop', gain: 0.5 },
    { scene: 'punch', word: 'teriak', type: 'boing', gain: 0.5 }, { scene: 'punch', word: 'Odol', type: 'whoosh', gain: 0.5 }, { scene: 'punch', word: 'Jerman', type: 'chime', gain: 0.5 }, { scene: 'komen', word: 'odol', type: 'pop', gain: 0.5 }, { scene: 'komen', word: 'pasta', type: 'pop', gain: 0.5 }, { scene: 'komen', word: 'Aqua', type: 'boing', gain: 0.6 }]"""
MOOD = "{ hook: 'light', dresden: 'calm', nama: 'light', masuk: 'calm', semua: 'light', twist: 'action', aqua: 'light', tirto: 'light', rugi: 'tense', menang: 'light', horor: 'tense', aspirin: 'tense', eskalator: 'light', punch: 'light', komen: 'light' }"
