FACTS = """ * Facts: the earliest known "O.K." is in the Boston Morning Post of 23 March 1839 (editor Charles Gordon Greene), part of a
 * late-1830s fad among Boston/New York newspaper writers for comic abbreviations of deliberately misspelled phrases
 * (O.W. "oll wright", K.G. "know go", K.Y. "know yuse"); O.K. = "oll korrect" = all correct. Most such jokes faded, but
 * in 1840 supporters of President Martin Van Buren ("Old Kinderhook", from his home town Kinderhook NY), running for
 * re-election, formed O.K. Clubs and used it as a slogan; Van Buren lost to Harrison, the word stayed and spread
 * (telegraph era). Established by Allen Walker Read (American Speech, 1963–64). Folk etymologies (Choctaw "okeh",
 * Greek "ola kala", telegraph "open key") are not supported.
 * Sources: Allen Walker Read via Smithsonian / CBS Boston 2021 / Allan Metcalf "OK: The Improbable Story of America's
 * Greatest Word" (2010); Merriam-Webster "The Origin of OK"."""
OPTS = "{}"
POST = """{ tags: ['#asalusulkata', '#faktaunik', '#sejarah', '#bahasa', '#ok'],
      caption: 'Kata yang paling sering kamu ketik hari ini… awalnya SALAH KETIK. Sengaja. 🤯\\n\\nBoston, 1839: wartawan lagi demen bikin singkatan dari ejaan yang dibikin salah. "Oll korrect" → O.K. Setahun kemudian, kampanye "Old Kinderhook" bikin kata ini nyebar ke seluruh dunia.\\n\\nKamu tim bales "ok", "oke", atau "k"? 👇\\n\\n#asalusulkata #faktaunik #sejarah #bahasa #ok #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = open('/home/user/uniquestory/gen/minggu_helpers.txt').read() + r"""
  const LK = {
    KAMU: { robe: '#e8823a', outfit: 'tee', hat: 'helm', bottom: '#3a5a8a' },
    NENEK: { robe: '#7a3aa8', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f0e6', glasses: true },
    VB: { robe: '#2a2a34', outfit: 'suit', hat: 'tophat', bottom: '#2a2a34', beard: true, hairColor: '#d8d0c0', tie: true },
    WTW: [{ robe: '#5a4a3a', outfit: 'suit', hat: 'bowler', bottom: '#3a3028', mustache: true, mustacheColor: '#3a2a1a' }, { robe: '#3a4a5a', outfit: 'shirt', hat: 'worker', bottom: '#2a2a30', stubble: true }, { robe: '#4a3a2a', outfit: 'suit', hat: 'tophat', bottom: '#2a2a30', glasses: true }, { robe: '#6a3a3a', outfit: 'suit', hat: 'bowler', bottom: '#2a2a30' }],
    FANS: [{ robe: '#2a2a34', outfit: 'suit', hat: 'tophat', bottom: '#2a2a34', tie: true }, { robe: '#5a4a3a', outfit: 'shirt', hat: 'bowler', bottom: '#3a3028', mustache: true }, { robe: '#7a2a3a', outfit: 'dress', hat: 'bonnet' }, { robe: '#3a4a5a', outfit: 'suit', hat: 'bowler', bottom: '#2a2a30', glasses: true }, { robe: '#8a7a5a', outfit: 'shirt', hat: 'worker', bottom: '#4a3a2a' }, { robe: '#3a2a4a', outfit: 'dress', hat: 'bonnet' }],
  };
  const JX = 300, KB = { x: JX - 9.2 - hsh(9) * 0.4, z: 0.9 + 3 * 1.25 };
  const kamu = (W, lt, o = {}) => W.actor('kamu', LK.KAMU, KB.x - 0.15, KB.z, { noLegs: true, hold: 'hp', armR: 1.5, armL: 0.9, look: 0.3, ...o }, { h: 1.5, y: 0.6, res: 640, dir: [0.4, 1] });
  const OKB = { bg: '#e8323a', fg: '#ffffff', font: 'bold 150px Arial' };
  const wtw = (W, i, x, z, o = {}, dir = [0, -1]) => W.actor('w' + i, LK.WTW[i % 4], x, z, { expr: 'talk', ...o }, { h: 1.66 + hsh(i) * 0.1, dir });
  const SX = -4, SZ = 6.6;   // the newspaper corner on the south pavement of Bridge St ("Boston" for the day)
  const stall = (W) => { W.prop('kios', (L) => L.S.kiosKoran(), { pos: [SX + 2.8, 0.03, SZ + 1.1], rot: [0, Math.PI, 0] }); board(W, 'bos', 'BOSTON · 1839', [SX, 4.4, 8.45], 1, { ...NAVY, w: 2.6, ry: Math.PI }); };
"""
WORLD = {
 'hook': "W.preset('jkt', lt, tg, { skip: [3] }); W.lampu({ r: 1, n: 30 - Math.floor(lt * 1.2) });"
   "kamu(W, lt, { expr: lt < sc.wt('salah') ? 'calm' : lt < sc.wt('sengaja') ? 'shock' : 'smug' });"
   "board(W, 'o', 'O', [KB.x + 1.0, 2.6, KB.z - 1.6], pop(sc, lt, 'kata', 0.1, 0.3), { ...OKB, w: 0.8, h: 0.8, ry: -0.35 }); board(W, 'k', 'K', [KB.x + 1.9, 2.6, KB.z - 1.9], pop(sc, lt, 'paling', 0.1, 0.3), { ...OKB, w: 0.8, h: 0.8, ry: -0.35 });"
   "board(W, 'ty', 'SALAH KETIK', [KB.x + 1.45, 3.35, KB.z - 1.7], pop(sc, lt, 'salah') * out(sc, lt, 'sengaja'), { ...YEL, w: 2.0, ry: -0.35 });"
   "board(W, 'sj', 'SENGAJA!', [KB.x + 1.45, 3.35, KB.z - 1.7], pop(sc, lt, 'sengaja'), { ...RED, w: 1.6, ry: -0.35 });"
   "W.focus(JX - 8, 3, 16); const A = { x: KB.x + 0.7, z: KB.z - 0.8, y: 0, h: 2.8, size: 3.8, az: -30, el: 10, mm: 45 };"
   "W.cam(cam, [W.shot({ t: 0, ...A, size: 3.3 }), W.shot({ t: sc.dur, ...A, size: 4.2 })], lt);",
 'dua': "W.preset('jkt', lt, tg, { skip: [3] }); W.lampu({ r: 1, n: 24 - Math.floor(lt * 1.2) });"
   "kamu(W, lt, { expr: lt > sc.wt('mantan') ? 'sneer' : 'calm', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('mantan'), a: 'shrug' }] });"
   "[['ojol', 'OJOL: ok'], ['dosen', 'DOSEN: ok'], ['mantan', 'MANTAN: ok']].forEach(([w, t], i) => board(W, 'c' + i, t, [KB.x + 1.3 + i * 0.1, 3.4 - i * 0.55, KB.z - 1.7 - i * 0.1], pop(sc, lt, w), { ...(i === 2 ? RED : WHT), w: 1.9, h: 0.42, ry: -0.35, font: 'bold 54px Arial' }));"
   "board(W, 'ok', 'O.K.', [KB.x + 1.3, 4.0, KB.z - 1.6], pop(sc, lt, 'Dua'), { ...OKB, w: 1.4, h: 0.6, ry: -0.35, font: 'bold 110px Arial' });"
   "W.focus(JX - 8, 3, 16); const A = { x: KB.x + 0.8, z: KB.z - 0.9, y: 0, h: 3.4, size: 4.6, az: -26, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.2);",
 'boston': "W.speed(0.8); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(true, false); stall(W);"
   "W.prop('kr', (L) => L.MG.koran('BOSTON MORNING POST', 'NEWS', { date: '1839' }), { pos: [SX + 1.4, 0.03, SZ + 0.9], rot: [0, Math.PI - 0.3, 0], scale: 1.0 });"
   "wtw(W, 0, SX - 0.6, SZ, { hold: 'paper', armR: 1.2, anim: [{ t: 0, a: 'read' }, { t: sc.wt('tren'), a: 'laughBig' }] }, [0.4, -1]); wtw(W, 1, SX + 0.4, SZ + 0.5, { anim: [{ t: 0, a: 'explain' }, { t: sc.wt('tren'), a: 'clap' }] }, [-0.5, -1]); wtw(W, 2, SX - 1.5, SZ + 0.8, { anim: 'write', hold: 'paper' }, [0.6, -1]);"
   "board(W, 'tr', 'TREN ANEH', [SX - 0.4, 2.55, SZ - 0.2], pop(sc, lt, 'aneh'), { ...YEL, w: 1.6, ry: Math.PI });"
   "W.focus(SX, SZ, 14); const A = { x: SX, z: SZ, y: 0, h: 2.4, size: 6.0, az: 170, el: 10, mm: 45, lift: 0.6 }, B = { x: SX - 0.3, z: SZ + 0.3, y: 0, h: 2.6, size: 3.8, az: 190, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('wartawan'), null, 3.5);",
 'tren': "W.speed(0.8); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(true, false); stall(W);"
   "const ti = lt > sc.wt('topi');"
   "wtw(W, 0, SX - 0.6, SZ, { hold: 'sign', signText: lt > sc.wt('salah') ? 'OLL|KORRECT' : 'ALL|CORRECT', signUp: 28, armR: 0.62, armL: 0.62, expr: lt > sc.wt('bego') ? 'laugh' : 'smug' }, [0.3, -1]);"
   "wtw(W, 1, SX + 0.7, SZ + 0.4, { expr: lt > sc.wt('bego') ? 'laugh' : 'talk', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('bego'), a: 'laughBig' }] }, [-0.5, -1]);"
   "W.actor('th', { ...LK.WTW[2], hat: ti ? 'tophat' : 'bowler' }, SX - 1.6, SZ + 0.9, { expr: ti ? 'smug' : 'talk', anim: ti ? 'strut' : 'nod' }, { h: 1.7, dir: [0.6, -1] });"
   "board(W, 'al', 'BAHASA ALAY', [SX - 0.2, 2.75, SZ - 0.3], pop(sc, lt, 'alay') * out(sc, lt, 'Versi'), { ...RED, w: 2.0, ry: Math.PI });"
   "board(W, 'tt', 'VERSI 🎩', [SX - 1.4, 2.75, SZ + 0.6], pop(sc, lt, 'topi'), { ...YEL, w: 1.5, ry: Math.PI });"
   "W.focus(SX, SZ, 14); const A = { x: SX, z: SZ + 0.2, y: 0, h: 2.6, size: 3.6, az: 180, el: 10, mm: 50 }, B = { x: SX - 0.9, z: SZ + 0.5, y: 0, h: 2.6, size: 3.8, az: 200, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('alay'), null, 3.4);",
 'contoh': "W.speed(0.8); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(true, false); stall(W);"
   "const L3 = [['Know', 'K.G. = KNOW GO'], ['Oll', 'O.W. = OLL WRIGHT']]; L3.forEach(([w, t], i) => board(W, 'e' + i, t, [SX - 0.6 + i * 1.2, 2.3 + i * 0.5, SZ - 0.3], pop(sc, lt, w, 0.05, 0.25, i === 1 ? 0 : 0) * out(sc, lt, 'ngetop'), { ...WHT, w: 2.2, h: 0.42, ry: Math.PI, font: 'bold 46px Arial' }));"
   "const big = clamp((lt - sc.wt('ngetop') - 0.2) / 0.5); board(W, 'okk', 'O.K.', [SX, 1.6 + ease(big) * 1.4, SZ - 0.4], big <= 0 ? 0.001 : ease(big) * popT(lt, sc.wt('ok')), { ...OKB, w: 1.8, h: 0.8, ry: Math.PI, font: 'bold 130px Arial' });"
   "board(W, 'olk', 'OLL KORRECT', [SX, 1.5, SZ - 0.35], pop(sc, lt, 'oll', 0.05, 0.25, 1), { ...YEL, w: 1.9, h: 0.4, ry: Math.PI, font: 'bold 50px Arial' });"
   "for (let i = 0; i < 3; i++) wtw(W, i, SX - 1.4 + i * 1.4, SZ + 0.9 + (i % 2) * 0.3, { expr: lt > sc.wt('ngetop') ? 'laugh' : 'smile', anim: lt > sc.wt('ngetop') ? ['clap', 'cheer', 'laughBig'][i] : ['nod', 'idle', 'read'][i], animT0: sc.wt('ngetop') + i * 0.15 }, [0, -1]);"
   "confetti(W, SX, 2.6, SZ - 0.2, sc.wt('ngetop') + 0.6, lt);"
   "W.focus(SX, SZ, 14); const A = { x: SX, z: SZ, y: 0, h: 3.0, size: 4.4, az: 180, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.0);",
 'terbit': "W.speed(0.8); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(true, false); stall(W);"
   "const kp = clamp((lt - sc.wt('koran') + 0.1) / 0.5); W.prop('krG', (L) => L.MG.koran('BOSTON MORNING POST', 'O.K.', { date: 'SATURDAY, MARCH 23, 1839' }), { pos: [SX + 0.3, 0.03, SZ - 0.2], rot: [0, Math.PI, 0], scale: kp <= 0 ? 0.001 : ease(kp) * 2.3 });"
   "board(W, 'dt', '23 MARET 1839', [SX - 1.4, 2.9, SZ + 0.2], pop(sc, lt, 'Dua') * out(sc, lt, 'Artinya'), { ...NAVY, w: 2.0, ry: Math.PI });"
   "board(W, 'ac', '= ALL CORRECT ✓', [SX + 0.3, 3.5, SZ - 0.25], pop(sc, lt, 'All'), { ...GRN, w: 2.2, ry: Math.PI, font: 'bold 54px Arial' });"
   "wtw(W, 0, SX - 1.3, SZ + 0.8, { expr: lt > sc.wt('beres') ? 'laugh' : 'smug', anim: [{ t: 0, a: 'present' }, { t: sc.wt('beres'), a: 'thumbsUp' }] }, [0.5, -1]);"
   "W.focus(SX, SZ, 14); const A = { x: SX - 0.4, z: SZ + 0.2, y: 0, h: 3.2, size: 4.8, az: 185, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.3);",
 'tamat': "W.speed(0.8); W.preset('jalan', lt, tg, { n: 14 }); W.sigShow(false); W.lanes(true, false); stall(W);"
   "const fl = clamp((lt - sc.wt('dilupain')) / 1.2); W.prop('fly', (L) => L.WK.koranTerbang(10, 2.2, 7), { pos: [SX, 0.4 + ease(fl) * 2, SZ - 0.6], scale: fl > 0 ? 1 : 0.001 });"
   "for (let i = 0; i < 3; i++) wtw(W, i, SX - 1.2 + i * 1.2, SZ + 0.6, { expr: lt > sc.wt('belum') ? 'shock' : 'sleepy', anim: lt > sc.wt('belum') ? 'startle' : ['stretch', 'phone', 'slump'][i], animT0: lt > sc.wt('belum') ? sc.wt('belum') + i * 0.1 : 0 }, [0, -1]);"
   "board(W, 'tt', 'TREN MINGGU LALU', [SX + 1.2, 2.6, SZ - 0.2], pop(sc, lt, 'tren') * out(sc, lt, 'Tamat'), { ...WHT, w: 2.2, ry: Math.PI, font: 'bold 48px Arial' });"
   "tamat(W, sc, lt, [SX, 2.7, SZ - 0.4], Math.PI);"
   "W.focus(SX, SZ, 14); const A = { x: SX, z: SZ, y: 0, h: 2.8, size: 4.4, az: 180, el: 10, mm: 45 }; hold(W, cam, lt, sc, A, 4.6);",
 'vanburen': "W.halt(true); W.lanes(false, true); W.preset('jalan', lt, tg, { n: 12 }); W.sigShow(false); const PX = 14, PZ = -6.4;"
   "W.prop('pod', (L) => L.L5.podium('VAN BUREN 1840'), { pos: [PX, 0.03, PZ + 0.75], rot: [0, 0, 0] });"
   "W.actor('vb', LK.VB, PX, PZ, { expr: lt > sc.wt('Disingkat') ? 'smug' : 'smile', anim: [{ t: 0, a: 'wave' }, { t: sc.wt('Julukannya'), a: 'proud' }, { t: sc.wt('Disingkat'), a: 'pointUp' }] }, { h: 1.72, dir: [0, 1] });"
   "board(W, 'nm', 'MARTIN VAN BUREN', [PX, 2.95, PZ - 0.1], pop(sc, lt, 'Martin') * out(sc, lt, 'Julukannya'), { ...NAVY, w: 2.6, font: 'bold 52px Georgia, serif' });"
   "board(W, 'kd', 'OLD KINDERHOOK', [PX, 2.95, PZ - 0.1], pop(sc, lt, 'Kinderhook') * out(sc, lt, 'Disingkat'), { ...WHT, w: 2.4, font: 'bold 54px Georgia, serif' });"
   "board(W, 'ok', 'O.K.', [PX, 3.0, PZ - 0.1], pop(sc, lt, 'Disingkat', -0.6), { ...OKB, w: 1.5, h: 0.7, font: 'bold 120px Arial' });"
   "for (let i = 0; i < 4; i++) W.actor('f' + i, LK.FANS[i], PX + (i % 2 ? 1 : -1) * (1.7 + (i > 1 ? 0.9 : 0)), PZ + 0.6 + (i > 1 ? 0.5 : 0), { expr: 'smile', anim: i % 2 ? 'clap' : 'nod' }, { h: 1.62 + hsh(i) * 0.1, dir: [0, 1] });"
   "W.focus(PX, PZ, 14); const A = { x: PX, z: PZ, y: 0, h: 2.6, size: 4.0, az: 0, el: 10, mm: 45 }, B = { x: PX, z: PZ, y: 0, h: 3.0, size: 3.4, az: -10, el: 9, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Julukannya'), 5.2, 3.2);",
 'klub': "W.halt(true); W.lanes(false, true); W.preset('jalan', lt, tg, { n: 12 }); W.sigShow(false); const PX = 14, PZ = -6.4;"
   "W.prop('spd', (L) => L.R.papan('O.K. CLUB', { w: 3.2, h: 0.7, posts: true, bg: '#e8323a', fg: '#ffffff', font: 'bold 96px Arial' }), { pos: [PX, 0.03, PZ - 1.6], scale: pop(sc, lt, 'Club') });"
   "for (let i = 0; i < 6; i++) { const x = PX - 2.0 + (i % 3) * 2.0 + (i > 2 ? 1.0 : 0), z = PZ + (i > 2 ? 1.2 : 0); W.actor('f' + i, LK.FANS[i], x, z, { expr: lt > sc.wt('Teriak') ? 'laugh' : 'smile', hold: i % 2 ? 'sign' : undefined, signText: 'O.K.!', signUp: lt > sc.wt('Teriak') ? 40 + Math.sin(tg * 9 + i) * 10 : 24, armR: 0.62, armL: 0.62, anim: i % 2 ? undefined : ['cheer', 'armsWave', 'jump'][i % 3] }, { h: 1.6 + hsh(i) * 0.12, dir: [0, 1] }); }"
   "board(W, 'jk', 'JARGON KAMPANYE', [PX, 3.25, PZ - 1.5], pop(sc, lt, 'jargon'), { ...YEL, w: 2.6, font: 'bold 54px Arial' });"
   "confetti(W, PX, 2.2, PZ, sc.wt('Teriak'), lt, 160);"
   "W.focus(PX, PZ, 14); const A = { x: PX, z: PZ, y: 0, h: 3.2, size: 5.0, az: 0, el: 11, mm: 45 }; hold(W, cam, lt, sc, A, 4.4);",
 'kalah': "W.halt(true); W.lanes(false, true); W.preset('jalan', lt, tg, { n: 12 }); W.sigShow(false); const PX = 14, PZ = -6.4;"
   "W.actor('vb', LK.VB, PX - 0.8, PZ, { expr: lt > sc.wt('Menang') ? 'shock' : 'cry', anim: lt > sc.wt('Menang') ? 'startle' : 'slump', animT0: lt > sc.wt('Menang') ? sc.wt('Menang') : 0 }, { h: 1.72, dir: [0.3, 1] });"
   "board(W, 'kl', 'KALAH PEMILU', [PX - 0.8, 2.6, PZ - 0.1], pop(sc, lt, 'Kalah') * out(sc, lt, 'Tapi'), { ...RED, w: 2.1 });"
   "const up = clamp((lt - sc.wt('Menang') + 0.1) / 0.6); board(W, 'ok', 'O.K.', [PX + 0.9, 1.2 + ease(up) * 1.9, PZ - 0.4], up <= 0 ? 0.001 : ease(up) * 1.3, { ...OKB, w: 1.5, h: 0.7, font: 'bold 120px Arial' });"
   "board(W, 'mn', 'MENANG', [PX + 0.9, 2.45, PZ - 0.35], pop(sc, lt, 'Menang', -0.2), { ...GRN, w: 1.5 });"
   "W.prop('tel', (L) => L.WK.kotakTelegraf(), { pos: [PX + 2.0, 0.03, PZ + 0.4], rot: [0, -0.3, 0], scale: pop(sc, lt, 'telegraf') * 1.6 });"
   "W.prop('kr', (L) => L.MG.koran('THE DAILY NEWS', 'O.K.!', { date: '1840' }), { pos: [PX - 2.0, 0.03, PZ + 0.4], rot: [0, 0.3, 0], scale: pop(sc, lt, 'koran') * 1.3 });"
   "board(W, 'dn', 'SELURUH DUNIA 🌍', [PX + 0.2, 3.55, PZ - 0.5], pop(sc, lt, 'dunia'), { ...YEL, w: 2.4, font: 'bold 54px Arial' });"
   "W.focus(PX, PZ, 14); const A = { x: PX - 0.6, z: PZ, y: 0, h: 2.6, size: 3.4, az: 6, el: 10, mm: 50 }, B = { x: PX, z: PZ, y: 0, h: 3.6, size: 5.4, az: 0, el: 10, mm: 45 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('Menang'), null, 5.0);",
 'sekarang': "W.preset('jkt', lt, tg, { skip: [3] }); W.lampu({ r: 1, n: 12 - Math.floor(lt * 1.2) });"
   "kamu(W, lt, { expr: lt > sc.wt('padahal') ? 'cry' : 'smile', say: lt > sc.wt('Kamu') && lt < sc.wt('padahal') ? 'oke' : undefined });"
   "W.actor('nenek', LK.NENEK, KB.x + 1.6, KB.z - 2.6, { expr: 'smile', anim: 'thumbsUp', say: lt > sc.wt('nenek') && lt < sc.wt('Robot') + 0.3 ? 'oke~' : undefined }, { h: 1.5, dir: [-0.4, 1] });"
   "W.prop('hpG', (L) => L.WK.hpJam('OK', 'Robot: oke!'), { pos: [KB.x + 2.4, 0.02, KB.z - 3.2], rot: [0, -0.35, 0], scale: pop(sc, lt, 'Robot', 0.1, 0.35) * 1.0 });"
   "board(W, 'no', 'NGGAK OKE', [KB.x + 0.4, 2.7, KB.z - 0.8], pop(sc, lt, 'oke', 0.05, 0.25, 3), { ...RED, w: 1.7, ry: -0.35 });"
   "W.focus(JX - 8, 3, 16); const A = { x: KB.x + 0.9, z: KB.z - 1.2, y: 0, h: 2.8, size: 4.6, az: -28, el: 10, mm: 45 }, B = { x: KB.x + 0.2, z: KB.z - 0.5, y: 0, h: 2.6, size: 3.4, az: -28, el: 10, mm: 50 };"
   "holdMove(W, cam, lt, sc, A, B, sc.wt('padahal'), null, 3.1);",
 'akhir': "W.preset('jkt', lt, tg, { skip: [3] }); W.lampu({ g: 1, n: 30 - Math.floor(lt * 1.2) });"
   "kamu(W, lt, { expr: lt > sc.wt('Paham') ? 'smug' : 'calm', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('Paham'), a: 'thumbsUp' }] });"
   "board(W, 'ch', 'ok', [KB.x + 1.3, 3.0, KB.z - 1.7], pop(sc, lt, 'ok'), { ...WHT, w: 0.9, h: 0.5, ry: -0.35, font: 'bold 80px Arial' });"
   "board(W, 'yr', '1839 → 2026', [KB.x + 1.3, 3.6, KB.z - 1.7], pop(sc, lt, 'lelucon') * out(sc, lt, 'Paham'), { ...NAVY, w: 2.1, ry: -0.35 });"
   "board(W, 'o', 'O', [KB.x + 1.0, 2.6, KB.z - 1.6], pop(sc, lt, 'Oke', 0.1, 0.3), { ...OKB, w: 0.8, h: 0.8, ry: -0.35 }); board(W, 'k', 'K', [KB.x + 1.9, 2.6, KB.z - 1.9], pop(sc, lt, 'Oke', -0.05, 0.3), { ...OKB, w: 0.8, h: 0.8, ry: -0.35 });"
   "W.focus(JX - 8, 3, 16); const A = { x: KB.x + 0.7, z: KB.z - 0.8, y: 0, h: 2.8, size: 4.2, az: -30, el: 10, mm: 45 };"
   "W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.dur, ...A, size: 3.4 })], lt);",
}
SFX = """[{ scene: 'hook', at: 0, type: 'tin', gain: 0.3 }, { scene: 'hook', word: 'kata', type: 'pop', gain: 0.5 }, { scene: 'hook', word: 'paling', type: 'pop', gain: 0.5 }, { scene: 'hook', word: 'salah', type: 'scratch', gain: 0.5 }, { scene: 'hook', word: 'sengaja', type: 'boing', gain: 0.6 },
    { scene: 'dua', word: 'ojol', type: 'click', gain: 0.5 }, { scene: 'dua', word: 'dosen', type: 'click', gain: 0.5 }, { scene: 'dua', word: 'mantan', type: 'boing', gain: 0.6 },
    { scene: 'boston', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'boston', at: 0.3, type: 'gallop', dur: 2.5, gain: 0.25 }, { scene: 'boston', word: 'aneh', type: 'pop', gain: 0.5 },
    { scene: 'tren', word: 'salah', type: 'scratch', gain: 0.45 }, { scene: 'tren', word: 'bego', type: 'boing', gain: 0.55 }, { scene: 'tren', word: 'topi', type: 'pop', gain: 0.5 },
    { scene: 'contoh', word: 'Know', type: 'pop', gain: 0.45 }, { scene: 'contoh', word: 'wright', type: 'pop', gain: 0.45 }, { scene: 'contoh', word: 'ngetop', type: 'chime', gain: 0.55 },
    { scene: 'terbit', word: 'koran', type: 'clacks', gain: 0.4 }, { scene: 'terbit', word: 'All', type: 'chime', gain: 0.5 },
    { scene: 'tamat', word: 'dilupain', type: 'whoosh', gain: 0.4 }, { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'vanburen', at: 0.05, type: 'whistle', gain: 0.3 }, { scene: 'vanburen', word: 'Kinderhook', type: 'pop', gain: 0.5 }, { scene: 'vanburen', word: 'Disingkat', type: 'boing', gain: 0.55 },
    { scene: 'klub', at: 0, type: 'chatter', dur: 2.5, gain: 0.5 }, { scene: 'klub', word: 'Teriak', type: 'pops', gain: 0.4 },
    { scene: 'kalah', word: 'Kalah', type: 'powerdown', gain: 0.45 }, { scene: 'kalah', word: 'Menang', type: 'slideUp', gain: 0.55 }, { scene: 'kalah', word: 'telegraf', type: 'clacks', gain: 0.4 }, { scene: 'kalah', word: 'dunia', type: 'chime', gain: 0.5 },
    { scene: 'sekarang', word: 'nenek', type: 'pop', gain: 0.5 }, { scene: 'sekarang', word: 'Robot', type: 'zip', gain: 0.45 }, { scene: 'sekarang', word: 'nggak', type: 'scratch', gain: 0.5 },
    { scene: 'akhir', word: 'ok', type: 'click', gain: 0.5 }, { scene: 'akhir', word: 'Oke', type: 'chime', gain: 0.6 }]"""
MOOD = "{ hook: 'light', dua: 'light', boston: 'light', tren: 'light', contoh: 'light', terbit: 'light', tamat: 'light', vanburen: 'calm', klub: 'action', kalah: 'tense', sekarang: 'light', akhir: 'light' }"
