/* =========================================================================
 * library/catalog.js — the visual asset library (source of truth for
 * library/index.html). Every entry's `code` is BOTH what draws the tile and
 * the snippet you copy into a story's draw(ctx, lt) — so snippets always work.
 *   [category, pack, name, code, view?, note?]
 *   view = [x, y, w, h] in story units (1080 x 1920), default per category.
 * Variables available in code: ctx, t (seconds), D, ENG, STYLE.
 * ========================================================================= */
(function (root) {
  'use strict';
  const V = {
    cast: [290, 1120, 500, 620], hat: [310, 1060, 460, 480], rig: [240, 940, 600, 820], costar: [190, 960, 700, 820],
    fx: [140, 560, 800, 800], bg: [0, 0, 1080, 1920], prop: [140, 560, 800, 800],
  };
  const E = [];
  const add = (cat, pack, name, code, view, note) => E.push({ cat, pack, name, code: code.trim(), view: view || V[cat], note });
  const CH = (o) => `D.char(ctx, { x: 540, y: 1700, s: 1, t, ${o} });`;

  // ---------------------------------------------------------------- KARAKTER
  for (const e of ['neutral', 'smile', 'laugh', 'smirk', 'smug', 'calm', 'talk', 'frown', 'worried', 'sneer', 'angry', 'determined', 'shock', 'scream', 'panic', 'cry', 'dizzy', 'yawn', 'sleepy'])
    add('cast', 'core', `expr: ${e}`, CH(`expr: '${e}'${e === 'laugh' ? ', laugh: true' : ''}${e === 'scream' ? ', jaw: 1.6, eyeScale: 1.3' : ''}`), null, 'D.char · ekspresi');
  const CAST = {
    // archetypes (STYLE.cast)
    'cast.scholar': '...STYLE.cast.scholar', 'cast.ruler': '...STYLE.cast.ruler', 'cast.official': '...STYLE.cast.official', 'cast.guard': '...STYLE.cast.guard',
    'cast.officer': '...STYLE.cast.officer', 'cast.scientist': '...STYLE.cast.scientist', 'cast.inmate': '...STYLE.cast.inmate', 'cast.pilot': '...STYLE.cast.pilot',
    'cast.doctor1800': '...STYLE.cast.doctor1800', 'cast.midwife': '...STYLE.cast.midwife', 'cast.ancient': '...STYLE.cast.ancient',
    // story characters (copy the recipe)
    'Mayor (emu)': "robe: '#9a8a58', trim: '#5a3d22', hat: 'cap', mustache: true, wide: true",
    'Prajurit AU (emu)': "robe: '#9a8a58', trim: '#5a3d22', hat: 'slouch'",
    'Petani (emu)': "robe: '#5d7fa6', trim: '#7a5230', hat: 'akubra'",
    'Frau Troffea (dance)': "robe: '#b8452f', trim: '#f2c94c', hat: 'coif'",
    'Dokter 1518 (dance)': "robe: '#2a2230', trim: '#8e2230', hat: 'redcap', beard: true, glasses: true",
    'Pemusik (dance)': "robe: '#d8a13a', trim: '#6e4a2a', hat: 'beret'",
    'Victor Lustig (eiffel)': "robe: '#2f3640', trim: '#1c1a20', hat: 'fedora', mustache: true, tie: '#a8323e'",
    'Poisson (eiffel)': "robe: '#6a5440', trim: '#3a2a1a', hat: 'bowler', mustache: true, wide: true, tie: '#3f6a8a'",
    'Nyonya 1920-an (eiffel)': "robe: '#7a3a6a', trim: '#e8c547', hat: 'cloche'",
    'Pejabat kolonial (rat)': "robe: '#f0ece0', trim: '#c9a227', hat: 'pith', mustache: true, wide: true",
    'Pemburu tikus (rat)': "robe: '#3a4a7a', trim: '#2a2a3a', hat: 'conical'",
    'Bazalgette (stink)': "robe: '#2f2a34', trim: '#1c1a20', hat: 'stovepipe', mustache: true, tie: '#a8323e'",
    'Nyonya Victoria (stink)': "robe: '#7a4a7a', trim: '#f2e6c8', hat: 'bonnet2'",
    'Fleming (mold)': "robe: '#f2f2ea', trim: '#c8ccd2', glasses: true, tie: '#2f5fa8'",
    'Tukang batu (pisa)': "robe: '#8a5a3a', trim: '#e8c547', hat: 'beret', beard: true",
    'Insinyur 1990-an (pisa)': "robe: '#f07a2a', trim: '#ffe14a', hat: 'hardhat', glasses: true, mustache: true",
    'Turis (pisa)': "robe: '#3fb8c8', trim: '#ffffff', hat: 'tourist'",
    'Napoleon (rabbit)': "robe: '#6f7680', trim: '#2a2e36', hat: 'bicorne'",
    'Berthier (rabbit)': "robe: '#1f3a7a', trim: '#e8c547', hat: 'bicorneFA'",
    "Mrs O'Leary (cow)": "robe: '#3f6a4a', trim: '#e8dcc0', hat: 'bonnet'",
    'Pemadam 1871 (cow)': "robe: '#2a3a6a', trim: '#e8c547', hat: 'fireman', mustache: true",
    'Wartawan (cow)': "robe: '#3a3a4a', trim: '#1c1a20', hat: 'bowler', glasses: true, mustache: true, tie: '#8a2a2a'",
    'Loper koran (moon)': "robe: '#6a4a3a', trim: '#3a2a1a', hat: 'newsboy'",
    'Manusia kelelawar (moon)': "robe: '#7a5a48', trim: '#563c2e', hat: 'batears'",
    'Pickett (pig)': "robe: '#2f3f6a', trim: '#c9a227', hat: 'kepi', beard: true, mustache: true",
    'Laksamana (pig)': "robe: '#1f2f5a', trim: '#c9a227', hat: 'admiral', beard: true, wide: true",
    'Kaisar Wilhelm (pig)': "robe: '#1f2a3a', trim: '#c9a227', hat: 'pickel', beard: true, mustache: true, wide: true",
    'Dexter (dexter)': "robe: '#7a4a8a', trim: '#f2c94c', hat: 'tricorne'",
    'Lord Dexter (dexter)': "robe: '#8a2a6a', trim: '#f2c94c', hat: 'plume', wide: true",
    'Saudagar berwig (dexter)': "robe: '#2f3a5a', trim: '#c9c4b8', hat: 'wigtri'",
    'Penjual obat (ketchup)': "robe: '#5a3a2a', trim: '#c9a227', hat: 'stovepipe', mustache: true, tie: '#a8323e'",
  };
  for (const [n, r] of Object.entries(CAST)) add('cast', n.startsWith('cast.') ? 'style' : 'cast', n, CH(`${r}, expr: 'smile'`), null, n.startsWith('cast.') ? 'STYLE.cast archetype' : 'resep karakter — salin objeknya');

  // ---------------------------------------------------------------- TOPI
  const HATS = {
    core: ['scholar', 'emperor', 'official', 'guard', 'police', 'pilot', 'laurel', 'bonnet', 'engineer', 'tophat', 'bowler', 'worker', 'rider'],
    outback: ['slouch', 'cap', 'akubra'], medieval: ['coif', 'beret', 'redcap', 'hood'], paris: ['fedora', 'cloche'], hanoi: ['pith', 'conical'],
    london: ['stovepipe', 'bonnet2'], napoleon: ['bicorne', 'bicorneFA', 'shako'], chicago: ['fireman'], lunar: ['newsboy', 'batears'],
    pisa: ['helmet', 'hardhat', 'tourist'], sanjuan: ['kepi', 'admiral', 'farmer', 'redcoat', 'pickel'], tonic: ['straw'], dexter: ['tricorne', 'wigtri', 'plume', 'planter'],
  };
  for (const [p, hs] of Object.entries(HATS)) for (const h of hs) add('hat', p, `hat: '${h}'`, CH(`hat: '${h}', expr: 'smile'`), null, p === 'core' ? 'draw.js' : `butuh pack '${p}'`);

  // ---------------------------------------------------------------- RIG & AKTING
  add('rig', 'core', 'squash & stretch', CH("expr: 'shock', squash: 1 + Math.sin(t * 4) * 0.25"), null, 'squash: >1 stretch, <1 squash (volume tetap)');
  add('rig', 'core', 'jump (bayangan tetap di tanah)', `const j = Math.abs(Math.sin(t * 3)) * 200;\n${CH("expr: 'laugh', jump: j, squash: j < 25 ? 0.88 : 1.08")}`, null, 'jump dalam unit story');
  add('rig', 'core', 'lean (poros di kaki)', CH("expr: 'determined', lean: Math.sin(t * 2) * 0.35, armR: 2.4, point: 1"));
  add('rig', 'core', 'take: headScale + eyeScale', `const k = (t % 2) > 1;\n${CH("expr: k ? 'shock' : 'neutral', headScale: k ? 1.4 : 1, eyeScale: k ? 1.6 : 1, jaw: k ? 1.8 : 1")}`, null, 'reaksi kaget berlebihan');
  add('rig', 'core', 'scream + jaw', CH("expr: 'scream', jaw: 1 + Math.abs(Math.sin(t * 3)) * 1.4, eyeScale: 1.5, armL: 2.8, armR: 2.8"));
  add('rig', 'core', 'shake + sweat', CH("expr: 'panic', shake: 1, sweat: 1, eyeScale: 1.3"));
  add('rig', 'core', 'flush + fume (marah)', CH("expr: 'angry', flush: 1, fume: 1"));
  add('rig', 'core', 'walk', CH("expr: 'smile', walk: true"));
  add('rig', 'core', 'laugh (jiggle)', CH("expr: 'laugh', laugh: true, armL: -0.5, armR: -0.5"));
  add('rig', 'core', 'arms + point', CH("expr: 'smirk', armL: 0.3, armR: 2.5, point: 1, look: 0.8"), null, 'armL/armR radian: 0 bawah, +naik');
  add('rig', 'core', 'aksesori', CH("expr: 'smile', glasses: true, mustache: true, beard: true, tie: '#a8323e', wide: true"), null, 'glasses mustache beard tie wide armor patch');
  add('rig', 'core', 'ENG.act — pose-to-pose', `const p = ENG.act(t % 3, [
  [0,   { expr: 'smile', armL: 0.2, armR: 0.2, squash: 1, headScale: 1, jump: 0 }],
  [1,   { expr: 'shock', armL: 2.8, armR: 2.8, squash: 1.12, headScale: 1.35, jump: 70, _d: 0.12 }],
  [1.4, { jump: 0, squash: 0.9 }],
  [1.6, { squash: 1 }],
]);
${CH('...p')}`, null, 'di story: key pada sc.wt(\'kata\')');
  for (const st of ['jig', 'flail', 'twist']) add('rig', 'toon', `T.dance '${st}'`, CH(`expr: 'laugh', ...D.toon.dance(t, 0, 1, '${st}')`), null, "butuh pack 'toon'");

  // ---------------------------------------------------------------- CO-STAR
  const cyc = (list) => `[${list.map((x) => `'${x}'`).join(', ')}][Math.floor(t) % ${list.length}]`;
  add('costar', 'outback', 'emu', `D.outback.emu(ctx, { x: 470, y: 1700, s: 0.8, t, expr: ${cyc(['neutral', 'smug', 'shock', 'laugh', 'angry', 'side', 'determined', 'dizzy'])} });`, null, 'expr berganti tiap detik');
  add('costar', 'outback', 'emu lari', "D.outback.emu(ctx, { x: 470, y: 1700, s: 0.8, t, run: 1, expr: 'smug' });");
  add('costar', 'hanoi', 'tikus', `D.hanoi.rat(ctx, { x: 540, y: 1700, s: 1.2, t, expr: ${cyc(['neutral', 'smile', 'smug', 'shock', 'laugh', 'side', 'angry', 'cry', 'scream'])} });`);
  add('costar', 'hanoi', 'tikus tanpa ekor', "D.hanoi.rat(ctx, { x: 540, y: 1700, s: 1.2, t, expr: 'laugh', tail: false, run: 1 });");
  add('costar', 'chicago', 'sapi', `D.chicago.cow(ctx, { x: 540, y: 1700, s: 0.9, t, expr: ${cyc(['neutral', 'innocent', 'shock', 'sad', 'smug', 'angry'])} });`);
  add('costar', 'chicago', 'sapi + halo', "D.chicago.cow(ctx, { x: 540, y: 1700, s: 0.9, t, expr: 'smug', halo: true, kick: Math.max(0, Math.sin(t * 3)) });");
  add('costar', 'sanjuan', 'babi', `D.sanjuan.pig(ctx, { x: 540, y: 1700, s: 1.1, t, expr: ${cyc(['neutral', 'munch', 'smug', 'shock', 'happy'])}, chew: true });`);
  add('costar', 'sanjuan', 'babi hantu', "D.sanjuan.pig(ctx, { x: 540, y: 1700, s: 1.1, t, expr: 'angel', ghost: 1 });");
  add('costar', 'napoleon', 'kelinci', `D.napoleon.rabbit(ctx, { x: 540, y: 1700, s: 1.2, t, hop: 1, expr: ${cyc(['cute', 'eager', 'happy', 'hungry', 'determined', 'shock', 'love', 'wink'])} });`);
  add('costar', 'napoleon', 'kawanan kelinci', 'D.napoleon.swarm(ctx, { n: 40, x0: 120, x1: 960, y0: 1350, y1: 1850, s0: 0.35, s1: 0.7, t, hop: 1, toward: [540, 1500], q: (t % 3) / 3 });');
  add('costar', 'tonic', 'tomat', `D.tonic.tomato(ctx, { x: 540, y: 1700, s: 1.1, t, mirror: true, expr: ${cyc(['neutral', 'proud', 'smug', 'shock', 'embarrassed', 'laugh', 'worried', 'side'])} });`);
  add('costar', 'london', 'kuman kolera', `D.london.germ(ctx, { x: 540, y: 1450, s: 1.4, t, expr: ${cyc(['neutral', 'smug', 'sneaky', 'laugh', 'shock', 'cry', 'dizzy'])} });`);
  add('costar', 'lab', 'bakteri', `D.lab.bug(ctx, { x: 540, y: 1400, r: 220, t, expr: ${cyc(['smug', 'happy', 'laugh', 'shock', 'scared', 'dead'])} });`);
  add('costar', 'lab', 'jamur pahlawan', `D.lab.mould(ctx, { x: 540, y: 1500, r: 170, t, expr: ${cyc(['determined', 'happy', 'smug'])} });`);
  add('costar', 'pisa', 'menara berwajah', `D.pisa.tower(ctx, 540, 1800, { floors: 8, s: 0.8, lean: 0.12, banana: 0.4, t, face: { expr: ${cyc(['neutral', 'scared', 'shock', 'sleepy', 'wink'])} } });`, [90, 560, 900, 1300]);
  add('costar', 'lunar', 'manusia kelelawar', "D.lunar.wings(ctx, 540, 1700, 1, { t, flap: 1 });\nD.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#7a5a48', trim: '#563c2e', hat: 'batears', expr: 'smug' });");
  add('costar', 'lunar', 'unicorn biru · berang-berang · bison', 'D.lunar.unicorn(ctx, 300, 1500, 0.8, { t });\nD.lunar.beaver(ctx, 760, 1500, 0.9, { t });\nD.lunar.bison(ctx, 540, 1800, 0.8, { t });', [100, 1000, 880, 900]);
  add('costar', 'core', 'kuda', 'D.horse(ctx, { x: 540, y: 1650, s: 0.9, t, gallop: 1 });');
  add('costar', 'paris', '$-eyes (trik)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#6a5440', hat: 'bowler', mustache: true, wide: true, expr: 'laugh', headScale: 1.2 });\nconst [fx, fy] = ENG.focus({ x: 540, y: 1700, s: 1 }, 'face');\nfor (const sd of [-1, 1]) D.label(ctx, '$', fx + sd * 32, fy - 4, { size: 76, color: '#3fae4a' });", null, 'label di atas mata, posisi dari ENG.focus');

  // ---------------------------------------------------------------- TOON FX
  const BG = "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\n";
  add('fx', 'toon', 'speedLines', BG + 'D.toon.speedLines(ctx, 540, 960, { t, rIn: 200 });');
  add('fx', 'toon', 'sunburst', "D.toon.sunburst(ctx, 540, 960, { t, c1: '#ffd36a', c2: '#ffbf3a' });");
  add('fx', 'toon', 'motion streaks', BG + "D.toon.motion(ctx, 600, 960, { t, color: '#1c1a20', len: 320, h: 380 });");
  add('fx', 'toon', 'burst + teks', BG + "D.toon.burst(ctx, 540, 960, 220, { text: 'DOR!', size: 110, scale: 0.8 + Math.abs(Math.sin(t * 3)) * 0.3 });");
  add('fx', 'toon', 'emanata', BG + `D.toon.emanata(ctx, 540, 960, ${cyc(['!', '?', '!?', '!!', '...'])}, { t, q: (t % 1) * 3, s: 1.6 });`);
  add('fx', 'toon', 'vein (marah)', BG + 'D.toon.vein(ctx, 540, 960, { t, s: 3 });');
  add('fx', 'toon', 'dust puff', BG + 'D.toon.dust(ctx, 540, 1100, (t % 1.2) / 1.2, { s: 1.6 });');
  add('fx', 'toon', 'dizzy stars', BG + 'D.toon.dizzy(ctx, 540, 960, { t, r: 220 });');
  add('fx', 'toon', 'sweat spray', BG + 'D.toon.spray(ctx, 540, 1000, { t, s: 1.8 });');
  add('fx', 'toon', 'smoke', BG + 'D.toon.smoke(ctx, 540, 1250, { t, s: 1.6 });');
  add('fx', 'core', 'D.label', BG + "D.label(ctx, 'LABEL!', 540, 960, { size: 120, color: '#ffd23f', scale: 0.9 + Math.sin(t * 3) * 0.1 });", null, 'judul/angka di layar');
  add('fx', 'core', 'D.zzz', BG + 'D.zzz(ctx, 500, 1050, t);');

  // ---------------------------------------------------------------- LATAR
  const bg = (pack, name, code, note) => add('bg', pack, name, code, null, note);
  bg('outback', 'ladang gandum', 'D.outback.land(ctx, { t, horizon: 1050, gums: [[920, 1080, 0.55]], windmill: [140, 1070, 0.42] });');
  bg('outback', 'ladang dimakan', "D.outback.land(ctx, { t, horizon: 760, fieldBottom: 1900, wheat: 'eaten', dam: { x: 600, y: 1300, w: 700, h: 160 } });");
  bg('medieval', 'jalan abad pertengahan', 'D.medieval.street(ctx, { t, ground: 1250, bunting: true });');
  bg('medieval', 'aula serikat', 'D.medieval.hall(ctx, { t, floor: 1300 });');
  bg('medieval', 'kapel / gua', 'D.medieval.chapel(ctx, { t });');
  bg('paris', 'Paris + Eiffel', "D.paris.skyline(ctx, { t, ground: 1250, sign: 'DIJUAL' });");
  bg('paris', 'Paris malam', 'D.paris.skyline(ctx, { t, ground: 1250, night: true });');
  bg('paris', 'salon hotel', 'D.paris.suite(ctx, { t, floor: 1300, table: [540, 1640] });');
  bg('hanoi', 'jalan kolonial', 'D.hanoi.street(ctx, { t });');
  bg('hanoi', 'selokan (cutaway)', 'D.hanoi.sewer(ctx, { t });');
  bg('london', 'Thames + Westminster', 'D.london.thames(ctx, { t, stink: 1 });');
  bg('london', 'ruang Commons', 'D.london.commons(ctx, { t });');
  bg('london', 'jalan Victoria', 'D.london.street(ctx, { t, pump: [760, 1560, 1] });');
  bg('london', 'terowongan selokan', 'D.london.sewer(ctx, { t, flow: 1 });');
  bg('london', 'peta selokan', 'D.london.map(ctx, { t, p: (t % 3) / 3 });');
  bg('lab', 'lab berantakan', 'D.lab.lab(ctx, { t, mess: 1 });');
  bg('lab', 'pantai liburan', 'D.lab.beach(ctx, { t });');
  bg('lab', 'lab Oxford', 'D.lab.oxford(ctx, { t });');
  bg('lab', 'pabrik', 'D.lab.factory(ctx, { t });');
  bg('pisa', 'Piazza + menara', 'D.pisa.piazza(ctx, { t });\nD.pisa.tower(ctx, 540, 1250, { floors: 8, s: 0.6, lean: 0.07, t });');
  bg('pisa', 'penampang tanah', 'D.pisa.soil(ctx, -100, 1100, 1280, 900, { t, dip: 0.6 });\nD.pisa.tower(ctx, 540, 1100, { floors: 3, s: 0.8, lean: 0.06, cut: true, t });');
  bg('napoleon', 'padang rumput + tenda', 'D.napoleon.meadow(ctx, { t, tent: [820, 1180, 1] });');
  bg('chicago', 'jalan Chicago 1870', 'D.chicago.street(ctx, { t });');
  bg('chicago', 'Chicago terbakar', 'D.chicago.street(ctx, { t, night: true, fire: 1 });');
  bg('chicago', 'kandang', 'D.chicago.barn(ctx, { t });');
  bg('chicago', 'dalam kandang', 'D.chicago.barn(ctx, { t, interior: true });');
  bg('chicago', 'ruang redaksi', 'D.chicago.newsroom(ctx, { t });');
  bg('chicago', 'dewan kota 1997', 'D.chicago.council(ctx, { t });');
  bg('lunar', 'New York 1830-an', 'D.lunar.street(ctx, { t, moon: [800, 420, 130] });');
  bg('lunar', 'observatorium Cape', 'D.lunar.cape(ctx, { t });');
  bg('lunar', 'lensa teleskop', 'D.lunar.scope(ctx, { t });');
  bg('sanjuan', 'pulau San Juan', 'D.sanjuan.island(ctx, { t });');
  bg('sanjuan', 'kebun kentang', 'D.sanjuan.garden(ctx, { t });');
  bg('sanjuan', 'peta sengketa', 'D.sanjuan.map(ctx, { t });');
  bg('tonic', 'alun-alun kota', 'D.tonic.square(ctx, { t });');
  bg('tonic', 'apotek', 'D.tonic.shop(ctx, { t });');
  bg('dexter', 'pelabuhan New England', 'D.dexter.harbour(ctx, { t });');
  bg('dexter', 'kota batu bara', 'D.dexter.coaltown(ctx, { t });');
  bg('dexter', 'perkebunan tebu', 'D.dexter.plantation(ctx, { t });');
  bg('dexter', 'rumah megah', 'D.dexter.mansion(ctx, { t });');
  bg('prison', 'sel (pink)', "D.prison.room(ctx, { pink: 1, window: { x: 440, y: 720, w: 200, h: 150, bars: 5 }, light: { dx: 0.3 } });", 'butuh light + prison');
  bg('prison', 'koridor penjara', 'D.prison.corridor(ctx, { t });');
  bg('rail', 'sawah + gunung', 'D.rail.landscape(ctx, { t });');
  bg('plane', 'langit', 'D.plane.sky(ctx, { t });');
  bg('plane', 'kabin pesawat', 'D.plane.cabin(ctx, { t });');
  bg('egypt', 'gurun Mesir', 'D.egypt.desert(ctx, { t, horizon: 1250 });');
  bg('egypt', 'perpustakaan kuno', 'D.egypt.library(ctx, { t });');
  bg('core', 'istana (jar)', 'D.palace(ctx, { t });');

  // ---------------------------------------------------------------- PROPERTI
  const BGP = BG;
  const pr = (pack, name, code, view, note) => add('prop', pack, name, BGP + code, view, note);
  pr('outback', 'truk 1930-an', 'D.outback.truck(ctx, { x: 540, y: 1150, s: 0.95, t, bounce: 0.6, dust: 1 });', [60, 640, 960, 620]);
  pr('outback', 'senapan Lewis', 'D.outback.gun(ctx, { x: 520, y: 960, s: 1.4, t, fire: 1, recoil: 1 });');
  pr('medieval', 'panggung', 'D.medieval.stage(ctx, 540, 1150, 700, { t });');
  pr('medieval', 'drum + seruling', 'D.medieval.drum(ctx, 400, 960, 1.6, { hit: Math.abs(Math.sin(t * 8)) });\nD.medieval.shawm(ctx, 620, 820, 1.4, 1.1);');
  pr('medieval', 'maklumat', "D.medieval.decree(ctx, 540, 960, 1, { open: Math.min(1, (t % 3)), title: 'MAKLUMAT', lines: ['BARIS SATU', 'BARIS DUA'] });");
  pr('medieval', 'kalender hari', "D.medieval.calendar(ctx, 540, 1000, 1.4, { head: 'HARI', text: 1 + Math.floor(t) % 6 });");
  pr('paris', 'Menara Eiffel', "D.paris.eiffel(ctx, 540, 1320, 720, { t, rust: 0.5, sign: 'DIJUAL' });");
  pr('paris', 'surat resmi', 'D.paris.letter(ctx, 540, 960, 1, { write: (t % 3) / 2.5 });');
  pr('paris', 'koper uang', 'D.paris.suitcase(ctx, 540, 1080, 1.4, { open: Math.min(1, (t % 3)) });');
  pr('hanoi', 'koin · ekor · gunting', 'D.hanoi.coin(ctx, 330, 900, 2.2);\nD.hanoi.tail(ctx, 600, 1000, 2, 0.3);\nD.hanoi.scissors(ctx, 700, 820, 1.1, { open: Math.abs(Math.sin(t * 4)) });');
  pr('hanoi', 'kandang tikus', 'D.hanoi.cage(ctx, 540, 1100, 1.6, { n: 3, t });');
  pr('hanoi', 'poster sayembara', "D.hanoi.poster(ctx, 540, 960, 1.1, { title: 'SAYEMBARA', lines: ['1 SEN = 1 TIKUS'] });");
  pr('london', 'Istana Westminster', 'D.london.palace(ctx, 540, 1250, 0.75, { t });', [40, 460, 1000, 900]);
  pr('london', 'pompa air', 'D.london.pump(ctx, 540, 1300, 1.0, {});');
  pr('london', 'undang-undang', 'D.london.bill(ctx, 540, 960, 1, { open: Math.min(1, t % 3), stamp: (t % 3) > 1.5 });');
  pr('lab', 'cawan petri + jamur', 'D.lab.dish(ctx, 540, 960, 330, { t, mould: { x: 0.1, y: -0.1, r: 0.22 }, halo: Math.min(1, (t % 3) / 2) });');
  pr('lab', 'mikroskop · botol · medali', "D.lab.microscope(ctx, 330, 1150, 1.3);\nD.lab.bottle(ctx, 600, 1100, 1.6, { glow: 1, t });\nD.lab.medal(ctx, 800, 900, 1.2, { t });");
  pr('lab', 'tumpukan cawan + lalat', 'D.lab.stack(ctx, 540, 1150, 1.6, 7, 2);\nD.lab.flies(ctx, 540, 820, { t });\nD.lab.stink(ctx, 540, 1000, { t });');
  pr('pisa', 'ketapel · bendera', 'D.pisa.catapult(ctx, 460, 1150, 1.3, { arm: Math.abs(Math.sin(t * 2)) });\nD.pisa.banner(ctx, 740, 1150, 1.0, t);');
  pr('pisa', 'rig bor', 'D.pisa.drill(ctx, 540, 1250, 0.9, { t });');
  pr('pisa', 'busur derajat', "D.pisa.protractor(ctx, 540, 1100, 320, 4 + Math.sin(t) * 1.5, {});");
  pr('napoleon', 'kandang kelinci', 'D.napoleon.cage(ctx, 540, 1100, 1.6, { open: Math.abs(Math.sin(t)), eyes: true, t });');
  pr('napoleon', 'kereta kerajaan', 'D.napoleon.carriage(ctx, { x: 560, y: 1150, s: 0.9, t, bounce: 0.4 });', [60, 640, 960, 640]);
  pr('napoleon', 'traktat · senapan', 'D.napoleon.treaty(ctx, 460, 960, 0.9, {});\nD.napoleon.musket(ctx, 760, 1000, 1.2, -0.6);');
  pr('chicago', 'lentera + api', 'D.chicago.lantern(ctx, 380, 1050, 1.8, { tip: Math.sin(t) * 0.5, flame: 1, t });\nD.chicago.flames(ctx, 720, 1250, 260, 360, t);');
  pr('chicago', 'palu sidang', 'D.chicago.gavel(ctx, 540, 1050, 1.8, { hit: Math.abs(Math.sin(t * 3)) });');
  pr('lunar', 'mesin cetak', 'D.lunar.press(ctx, 540, 1150, 0.8, { t, speed: 1 });');
  pr('lunar', 'teleskop raksasa', 'D.lunar.telescope(ctx, 540, 1300, 0.62, { t, ang: -0.6 });');
  pr('lunar', 'jurnal · grafik laris', 'D.lunar.journal(ctx, 380, 1000, 1.1, { closed: (t % 2) > 1 });\nD.lunar.chart(ctx, 700, 1000, 0.8, { t, p: (t % 3) / 3 });');
  pr('sanjuan', 'meriam · tenda', 'D.sanjuan.cannon(ctx, 400, 1150, 1.4, { fire: (t % 2) < 0.3 ? 1 : 0, t });\nD.sanjuan.tent(ctx, 780, 1150, 1);');
  pr('sanjuan', 'kapal perang', 'D.sanjuan.ship(ctx, 540, 1150, 0.9, { t });', [40, 560, 1000, 800]);
  pr('sanjuan', 'bendera AS / Inggris', "D.sanjuan.flag(ctx, 400, 1250, 1.3, 'us', t);\nD.sanjuan.flag(ctx, 720, 1250, 1.3, 'uk', t);");
  pr('tonic', 'gerobak obat', 'D.tonic.wagon(ctx, 540, 1200, 1, { t });', [40, 600, 1000, 800]);
  pr('tonic', 'stoples (jamur/kenari/ikan/tomat)', "['mushroom', 'walnut', 'fish', 'tomato'].forEach((k, i) => D.tonic.jar(ctx, 270 + i * 180, 1050, 1, { kind: k }));");
  pr('tonic', 'pil · poster', "D.tonic.pillbox(ctx, 340, 1100, 1.4, {});\nD.tonic.pillCut(ctx, 560, 1100, 1.2, { p: (t % 3) / 3 });\nD.tonic.poster(ctx, 790, 900, 0.45, {});");
  pr('tonic', 'WC kayu · kentang goreng · saus', "D.tonic.outhouse(ctx, 330, 1250, 0.7, { slam: Math.abs(Math.sin(t * 3)) });\nD.tonic.fries(ctx, 600, 1150, 1.0, {});\nD.tonic.bottle(ctx, 800, 1150, 0.9, {});");
  pr('dexter', 'kapal dagang', 'D.dexter.ship(ctx, 540, 1150, 0.9, { t, cargo: true });', [40, 560, 1000, 800]);
  pr('dexter', 'karung · panci · uang', "D.dexter.sack(ctx, 300, 1150, 1.4);\nD.dexter.pan(ctx, 560, 1050, 1.3, -0.5);\nD.dexter.money(ctx, 800, 1050, 1.3, { gold: (t % 2) > 1 ? 1 : 0 });");
  pr('dexter', 'buku tanpa / penuh tanda baca', "D.dexter.book(ctx, 540, 960, 0.6, { mode: (t % 4) > 2 ? 'punct' : 'plain' });");
  pr('dexter', 'tong sirup · papan protes', "D.dexter.vat(ctx, 380, 1150, 1.3, { steam: 1, t });\nD.dexter.sign(ctx, 760, 1000, 1.3, 'MOGOK');");
  pr('rail', 'koran (rail)', "D.rail.newspaper(ctx, { x: 540, y: 960, s: 0.9, masthead: 'KABAR', headline: 'JUDUL BERITA BESAR' });");
  pr('rail', 'termometer', "D.rail.thermo(ctx, { x: 540, y: 1250, s: 1.0, value: (Math.sin(t) + 1) / 2, text: '45°C' });");
  pr('egypt', 'gulungan · tongkat · bola dunia', "D.egypt.scroll(ctx, 330, 900, 0.7, { open: 1, lines: [['JUDUL', 50, '#8a2a1a'], ['baris', 36]] });\nD.egypt.globe(ctx, 760, 900, 150, { t });\nD.egypt.stick(ctx, 540, 1300, 0.8, { ang: 0.5, h: 420 });");
  pr('plane', 'pesawat jet', 'D.plane.jet(ctx, { x: 540, y: 960, s: 0.8, round: (Math.sin(t) + 1) / 2 });', [40, 660, 1000, 600]);
  pr('core', 'guci seismograf', 'D.jar(ctx, { x: 540, y: 1220, s: 0.55, t });');
  pr('core', 'lentera · cangkir · meja', 'D.lantern(ctx, 330, 900, 1.3, t);\nD.table(ctx, 640, 1200, 420);\nD.cup(ctx, 640, 1120, 1.2, Math.abs(Math.sin(t * 2)), t);');

  // per-pack catalog files (library/packs/<pack>.js) call LIB.add(cat, pack, name, code, view?, note?)
  root.LIB = { entries: E, views: V, add };
})(typeof window !== 'undefined' ? window : globalThis);
