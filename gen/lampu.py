FACTS = """ * Facts: the world's first traffic signal was put up on 9 Dec 1868 (first used 10 Dec) in the middle of the road at the
 * junction of Bridge Street and Great George Street, outside the Houses of Parliament, Westminster. Designed by railway
 * engineer/manager John Peake Knight, it adapted the railway semaphore: about 20 ft (≈ 6 m) tall, semaphore arms by day,
 * red and green gas lamps by night, worked by hand by a police constable. London street traffic killed on average three
 * to four people a week (Smithsonian). In January 1869 a leaking gas pipe under the pavement filled the hollow pillar
 * with gas, it exploded and the constable working it was badly burned in the face (some accounts say killed; we only
 * claim "burned"). The signal was removed; London went without traffic signals until the 1920s (police-operated signals
 * again by 1925, the first automatic one 1926) — "more than 40 years". Railway signalling: early railways used white for
 * "clear"; white was easily confused with other lights (houses, street lamps), so green became "clear" (British railways
 * made green the clear aspect in the 1890s). First electric traffic signal: Cleveland, Ohio, 5 Aug 1914 (Euclid Ave &
 * E 105th St, red/green). The amber light came with William Potts' three-colour signal in Detroit, 1920. Zebra crossings
 * were introduced in Britain in 1951.
 * Sources: Smithsonian Magazine ("When the street light first came to London, disaster ensued"); Wikipedia (J. P. Knight;
 * Traffic light); ITV News 2018; MoneyWeek; Jalopnik/Mental Floss (why green means go); Wikipedia (Zebra crossing)."""
OPTS = "{}"
POST = """{ tags: ['#lampumerah', '#faktaunik', '#sejarah', '#london', '#lalulintas'],
      caption: 'Lampu merah yang bikin kamu telat tiap pagi… versi pertamanya meledak 💥🚦\\n\\nLondon, 1868: tiang 6 meter, lengan kayu buat siang, lampu gas merah-hijau buat malem, dioperasiin polisi. Januari 1869, pipa gasnya bocor… DUAR.\\n\\nKamu tim nunggu lampu merah, atau tim "mumpung sepi"? Jawab di komen 👇\\n\\n#lampumerah #faktaunik #sejarah #london #lalulintas #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = r"""
  // ---- Lampu Merah on set 'simpang' (London 1868 junction, railway, Jakarta crossroads) ----
  const LK = { KAMU: { robe: '#e8823a', outfit: 'tee', hat: 'helm', bottom: '#3a5a8a' },
    KNIGHT: { robe: '#2a2a34', outfit: 'suit', hat: 'tophat', bottom: '#2a2a34', mustache: true, mustacheColor: '#6a4a2a', tie: true },
    BOBBY: { robe: '#1e2638', outfit: 'uniform', hat: 'bobby', bottom: '#1e2638', mustache: true, mustacheColor: '#4a3a2a' },
    NURSE: { robe: '#3a4a6a', outfit: 'dress', hat: 'bonnet' }, MASINIS: { robe: '#3a3a4a', outfit: 'shirt', hat: 'engineer', bottom: '#2a2a30', stubble: true },
    PEMADAM: { robe: '#2a2a3a', outfit: 'uniform', hat: 'guard', bottom: '#2a2a3a', mustache: true, mustacheColor: '#4a3a2a' },
    SANDWICH: [{ robe: '#5a4a3a', outfit: 'shirt', hat: 'bowler', bottom: '#3a3028' }, { robe: '#8a7a5a', outfit: 'shirt', hat: 'worker', bottom: '#4a3a2a', stubble: true }, { robe: '#4a3a2a', outfit: 'suit', hat: 'tophat', bottom: '#2a2a30' }],
    IBU: { robe: '#6a2a4a', outfit: 'dress', hat: 'bonnet' }, KULI: [{ robe: '#8a7a5a', outfit: 'shirt', hat: 'worker', bottom: '#4a3a2a' }, { robe: '#e8e0cc', outfit: 'shirt', hat: 'worker', bottom: '#3a3a42', stubble: true }] };
  const hsh = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const JX = 300, KB = { x: JX - 9.2 - hsh(9) * 0.4, z: 0.9 + 3 * 1.25 }, LH = { x: JX - 7.4, y: 4.6, z: 3.8 }, RZ = 300;   // Jakarta: your bike (front row, kerb side), the light head; railway z
  const ease = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
  const at = (sc, lt, w, d = 0.1, f = 0.35) => ease((lt - sc.wt(w) + d) / f);
  const pop = (sc, lt, w, d = 0.05, f = 0.25) => { const a = clamp((lt - sc.wt(w) + d) / f); return a <= 0 ? 0.001 : a < 1 ? 1 + Math.sin(a * Math.PI) * 0.25 : 1; };
  const popT = (lt, t0, f = 0.25) => { const a = clamp((lt - t0) / f); return a <= 0 ? 0.001 : a < 1 ? 1 + Math.sin(a * Math.PI) * 0.25 : 1; };
  const out = (sc, lt, w, f = 0.2) => 1 - clamp((lt - sc.wt(w)) / f) * 0.999;
  const chapter = (ctx, lt, kick, title, dur = 1.4) => { const a = ease(lt / 0.25) * (1 - ease((lt - dur) / 0.25)); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 30); root.C3D.panel(ctx, 160, 760, 760, 220, { a }); ctx.globalAlpha = a; root.C3D.kicker(ctx, 540, 830, kick, 'gold', 'center'); ctx.font = '800 72px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(title, 540, 925); ctx.restore(); };
  const flash = (ctx, lt, t0, col = '255,244,214') => { const e = lt - t0; if (e < 0 || e > 0.6) return; ctx.save(); ctx.fillStyle = `rgba(${col},${0.85 * (1 - e / 0.6)})`; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); };
  const board = (W, key, text, pos, s, o = {}) => W.prop(key, (L) => L.R.papan(text, { w: o.w || 1.7, h: o.h || 0.46, posts: false, bg: o.bg || '#f2ecd8', fg: o.fg || '#2a2622', font: o.font || 'bold 56px Georgia, serif' }), { pos, rot: [0, o.ry || 0, 0], scale: s });
  // explosion: fireball + sparks + smoke column from (x,y,z), e = seconds since the blast
  const boom = (W, x, y, z, e, k = 1) => { if (e < 0) return; W.fx((fx) => { for (let q = 0; q < 220; q++) { const a = hsh(q) * 6.283, b = hsh(q * 3) * 3.14, sp = (2 + hsh(q * 7) * 6) * k, life = 0.5 + hsh(q * 11) * 0.9, u = e / life; if (u > 1) continue; const dd = sp * (1 - Math.exp(-e * 5)) * 0.26;
      fx.put(x + Math.cos(a) * Math.sin(b) * dd, y + Math.cos(b) * dd * 0.8 + e * 0.6, z + Math.sin(a) * Math.sin(b) * dd, (0.3 + u * 1.3) * k, (1 - u) * 0.9, u < 0.18 ? '#ffe070' : u < 0.45 ? '#ff7a10' : u < 0.7 ? '#e0380a' : '#6a2a14'); }
    for (let q = 0; q < 60; q++) { const u = e / 1.4; if (u > 1) break; const a = hsh(q * 5) * 6.283, sp = (5 + hsh(q) * 7) * k; fx.put(x + Math.cos(a) * sp * e, y + sp * e * 0.6 - 4.9 * e * e, z + Math.sin(a) * sp * e, 0.12, 1 - u, '#ffe080'); }
    for (let q = 0; q < 90; q++) { const ag = (e * 0.5 + q / 90) % 1, born = e - ag * 2; if (born < 0.15) continue; fx.put(x + (hsh(q) - 0.5) * 1.5 * (1 + ag * 2), y + ag * 5 * k, z + (hsh(q * 3) - 0.5) * 1.5 * (1 + ag * 2), (0.8 + ag * 2.2) * k, 0.55 * (1 - ag) * Math.min(1, (e - 0.15) * 3), '#2e2a28'); } }); };
  const kamu = (W, o = {}) => W.actor('kamu', LK.KAMU, KB.x - 0.15, KB.z, { noLegs: true, expr: 'calm', armL: 0.9, armR: 0.9, ...o }, { h: 1.5, y: 0.6, res: 640, dir: [0.4, 1] });
  const bobby = (W, o = {}, x = 1.05, z = 0.95) => W.actor('bobby', LK.BOBBY, x, z, { expr: 'calm', ...o }, { h: 1.72, dir: [0.3, 1] });
"""
WORLD = {
 # 0–6 s: you, late, at a Jakarta red light (90 s countdown) → crane up to the light → it explodes
 'hook': "W.preset('jkt', lt, tg, { skip: [3] }); kamu(W, { expr: lt < sc.wt('meledak') ? 'angry' : 'shock', say: lt < sc.wt('versi') ? 'TELAT!!' : undefined, talk: lt < sc.wt('versi') }); W.lampu(lt < sc.wt('meledak') ? { r: 1, n: 90 - Math.floor(lt * 1.6) } : {}); "
         "boom(W, LH.x, LH.y + 0.7, LH.z, lt - sc.wt('meledak'), 1.2); W.focus(JX - 8, 3, 16); "
         "const A = { x: KB.x, z: KB.z, y: 0, h: 2.0, size: 3.4, az: -24, el: 11, mm: 45 }, B = { x: LH.x, z: LH.z, y: 3.6, h: 1.8, size: 4.0, az: -28, el: 6, mm: 45 }; "
         "W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('versi') - 0.2, ...A }), W.shot({ t: sc.wt('meledak') - 0.1, ...B }), W.shot({ t: sc.dur, ...B, size: 4.2 })], lt);",
 # 6–15 s: a horse stares at you ("Sumpah.") → London 1868, carriages racing with no rules
 'kuda': "W.speed(1.9); W.preset('jalan', lt, tg, { n: 14 }); W.signal({ arm: 0 }); W.sigShow(false); W.lanes(false, true); W.traffic(lt > sc.wt('London') + 0.4); W.lanes(true, true); W.prop('kuda', (L) => L.H.kuda('#8a5a34'), { pos: [-3.5, 0.03, 6.3], rot: [0, -0.9, 0] }).userData.tick(tg, false); "
         "board(W, 'sumpah', 'SUMPAH.', [-3.3, 3.0, 6.6], pop(sc, lt, 'Sumpah') * out(sc, lt, 'London'), { w: 1.2, h: 0.4, ry: Math.PI - 0.5, bg: '#f2d24a', fg: '#1a1a20', font: 'bold 64px Arial' }); board(W, 'ldn', 'LONDON · 1868', [0, 5.6, -5.2], pop(sc, lt, 'London'), { w: 3.2, h: 0.7, bg: '#1a2a4a', fg: '#f2d24a', font: 'bold 64px Georgia, serif' }); W.focus(0, 2, 22); "
         "const A = { x: -3.2, z: 6.3, y: 0, h: 2.4, size: 5.6, az: 150, el: 9, mm: 50 }, B = { x: 0, z: -7, y: 0, h: 3, size: 9, az: 8, el: 9, mm: 45 }; "
         "W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('London') - 0.3, ...A, size: 4.6 }), W.shot({ t: sc.wt('London') + 1.8, ...B }), W.shot({ t: sc.dur, ...B, size: 8.4 })], lt);",
 # 15–24 s: people dodging carriages; sandwich-board men: LAMPU? RAMBU? ZEBRA CROSS? → a pram with a zebra blanket: "1951"
 'korban': "W.speed(1.6); W.preset('jalan', lt, tg, { n: 12 }); W.preset('nyebrang', lt, tg, { cx: 6, n: 4 }); W.sigShow(false); W.lanes(false, true); "
         "const SW = [[-6.8, 7.8, 'LAMPU?|NGGAK ADA', 'Lampu'], [-4.7, 7.0, 'RAMBU?|NGGAK ADA', 'Rambu'], [-2.6, 6.1, 'ZEBRA|CROSS?', 'Zebra']]; SW.forEach(([x, z, t, w], i) => W.actor('sw' + i, LK.SANDWICH[i], x, z, { expr: i === 2 ? 'shock' : 'calm', hold: 'sign', signText: t, signUp: lt > sc.wt(w) ? 40 * clamp((lt - sc.wt(w)) / 0.3) : 0, armR: 0.62, armL: 0.62 }, { h: 1.68, dir: [0.6, -0.8], res: 512 })); "
         "W.actor('ibu', LK.IBU, -1.1, 5.6, { expr: 'smile', walk: false, armR: 1.0, armL: 1.0 }, { h: 1.62, dir: [1, -0.4], res: 512 }); W.prop('pram', (L) => L.S.keretaBayi(), { pos: [0.45, 0.03, 5.2], rot: [0, 0.2, 0], scale: 1.1 }); board(W, 'b1951', 'SEGERA: 1951', [0.45, 2.1, 5.2], pop(sc, lt, 'lahir'), { w: 1.5, bg: '#f2d24a', fg: '#1a1a20', font: 'bold 60px Arial' }); "
         "W.focus(-2, 5, 16); const A = { x: 3, z: 0, y: 0, h: 3, size: 7, az: -55, el: 11, mm: 45 }, B = { x: -3.7, z: 6.6, y: 0, h: 1.7, size: 5.8, az: 150, el: 10, mm: 50 }, C = { x: -0.6, z: 5.4, y: 0, h: 1.7, size: 4.2, az: 150, el: 10, mm: 50 }; "
         "W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('Lampu') - 1.6, ...A, size: 6.6 }), W.shot({ t: sc.wt('Lampu') - 0.05, ...B }), W.shot({ t: sc.wt('Zebra') - 0.3, ...B }), W.shot({ t: sc.wt('lahir') - 0.2, ...C }), W.shot({ t: sc.dur, ...C, size: 4.0 })], lt);",
 # 24–32 s: railway; J.P. Knight beside a semaphore, train steaming past → "pindahin ke jalan raya": the semaphore gets yanked up
 'knight': "W.preset('rel', lt, tg, { clear: [-1, 6] }); W.loco(-40 + lt * 6, true, tg); W.sigKA({ arm: 1, col: '#ff3020', k: 0.3 }); "
          "W.actor('knight', LK.KNIGHT, 2.2, RZ + 4.5, { expr: lt > sc.wt('Idenya') ? 'smug' : 'smile', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('Idenya') - 0.1, a: 'pointUp' }, { t: sc.wt('raya'), a: 'present' }], say: lt > sc.wt('Idenya') && lt < sc.wt('raya') ? 'Ide brilian!' : undefined, sayLeft: 'topR' }, { h: 1.72, y: 0.92, dir: [1, -0.3] }); "
          "const yk = Math.max(0, lt - sc.wt('raya') + 0.1); W.prop('semK', (L) => L.S.sinyalKA(), { pos: [-0.4, 0.92 + yk * yk * 14, RZ + 3.6], rot: [0, 0.6, 0] }).userData.set({ arm: 1, col: '#ff3020', k: 0.6 }); "
          "board(W, 'jpk', 'J. P. KNIGHT', [2.2, 3.55, RZ + 4.5], pop(sc, lt, 'John') * out(sc, lt, 'Idenya'), { w: 1.5, ry: 1.0 }); board(W, 'kai', 'INSINYUR KERETA API', [2.2, 3.12, RZ + 4.5], pop(sc, lt, 'api') * out(sc, lt, 'Idenya'), { ry: 1.0, w: 1.8, h: 0.3, bg: '#1a2a4a', fg: '#f4f0e6', font: 'bold 44px Georgia, serif' }); board(W, 'jr', '→ JALAN RAYA', [0.2, 3.9, RZ + 3.8], pop(sc, lt, 'raya'), { ry: 1.0, w: 2.0, bg: '#e8323a', fg: '#ffffff', font: 'bold 60px Arial' }); "
          "W.focus(2, RZ + 2, 18); const A = { x: 2.2, z: RZ + 4.5, y: 0.92, h: 1.72, size: 3.4, az: 118, el: 9, mm: 50, third: -0.3 }, B = { x: 0.9, z: RZ + 4.0, y: 0.92, h: 2.4, size: 5.2, az: 112, el: 8, mm: 45 }; "
          "W.cam(cam, [W.shot({ t: 0, ...A, size: 3.8 }), W.shot({ t: sc.wt('Idenya') - 0.2, ...A }), W.shot({ t: sc.wt('pindahin') + 0.2, ...B }), W.shot({ t: sc.dur, ...B, size: 5.6, lift: 0.8 })], lt);",
 # 32–40 s: the signal itself: crane from the plinth to the arms (6 m), arms up/down, night falls, red → green gas lamps
 'tiang': "const ni = lt > sc.wt('Malem'); W.time(ni ? 'night' : 'day'); W.speed(0.8); W.preset('jalan', lt, tg, { n: 12 }); W.lanes(false, true); "
          "const arm = lt < sc.wt('naik') ? 0 : lt < sc.wt('turun') ? clamp((lt - sc.wt('naik')) / 0.5) : 1 - clamp((lt - sc.wt('turun')) / 0.5); W.signal({ arm: ni ? 0 : arm, red: ni && lt < sc.wt('Hijau') ? 1 : 0, green: ni && lt >= sc.wt('Hijau') ? 1 : 0 }); "
          "board(W, 'enam', '± 6 METER', [-1.3, 3.4, 0.6], pop(sc, lt, 'enam') * out(sc, lt, 'Siang'), { w: 1.6, bg: '#f2d24a', fg: '#1a1a20', font: 'bold 60px Arial' }); W.prop('meter', (L) => L.R.papan('', { w: 0.08, h: 6.2, posts: false, bg: '#f2d24a', fg: '#f2d24a' }), { pos: [-0.5, 3.15, 0.5], scale: pop(sc, lt, 'enam') * out(sc, lt, 'Siang') }); bobby(W, { expr: 'determined', armR: 1.4 }, 1.3, -0.7); W.focus(0, 0, 14); "
          "const A = { x: 0, z: 0, y: 0, h: 2.2, size: 4.4, az: 22, el: 10, mm: 45 }, B = { x: 0, z: 0, y: 0, h: 6.9, size: 4.2, az: 22, el: 6, mm: 45 }, C = { x: 0, z: 0, y: 0, h: 6.9, size: 8.2, az: 16, el: 9, mm: 45 }; "
          "W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('Tiangnya') + 0.6, ...A }), W.shot({ t: sc.wt('Siang') - 0.1, ...B }), W.shot({ t: sc.wt('Malem') - 0.3, ...B }), W.shot({ t: sc.wt('Merah') - 0.1, ...C }), W.shot({ t: sc.dur, ...C, size: 7.8 })], lt);",
 # 40–45 s: the constable at the lever, "PAK OGAH v.1868"
 'polisi': "W.speed(0.7); W.preset('jalan', lt, tg, { n: 12 }); W.lanes(false, true); const up = lt > sc.wt('Manual'); W.signal({ arm: up ? clamp((lt - sc.wt('Manual')) / 0.5) : 0 }); "
           "bobby(W, { expr: lt > sc.wt('negara') ? 'smug' : 'determined', anim: [{ t: 0, a: 'stopHand' }, { t: sc.wt('Manual'), a: 'handsHips' }, { t: sc.wt('negara'), a: 'proud' }], say: lt > sc.wt('Polisi') && lt < sc.wt('Kayak') ? 'STOP!' : lt > sc.wt('negara') ? 'Gratis, Bos.' : undefined, talk: lt > sc.wt('Polisi') && lt < sc.wt('Manual') }); "
           "board(W, 'ogah', 'PAK OGAH 1868', [1.05, 2.45, 0.95], pop(sc, lt, 'pak'), { w: 1.5, h: 0.4, bg: '#e8c84a', fg: '#1a1a20', font: 'bold 56px Arial', ry: 0.5 }); W.focus(0, 1, 12); "
           "const A = { x: 1.05, z: 0.95, y: 0, h: 1.72, size: 2.6, az: 30, el: 10, mm: 50, third: 0.3 }; W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('Kayak') - 0.4, ...A }), W.shot({ t: sc.wt('pak') + 0.6, ...A, size: 3.4, lift: 0.4 }), W.shot({ t: sc.dur, ...A, size: 3.5, lift: 0.45 })], lt);",
 # 45–50 s: carriages queue nicely; a giant TAMAT board drops… and falls over: "Eh. Belum."
 'tamat': "W.halt(true); W.preset('jalan', lt, tg, { n: 12 }); W.signal({ arm: 1 }); bobby(W, { expr: 'smug', armR: 1.5 }); const tb = Math.max(0, lt - sc.wt('Belum')); "
          "W.prop('tamat', (L) => L.R.papan('TAMAT', { w: 3.0, h: 0.9, posts: false, bg: '#1a1a20', fg: '#f2d24a', font: 'bold 120px Georgia, serif' }), { pos: [-6.5, 4.6 - (1 - ease((lt - sc.wt('Tamat')) / 0.35)) * 6 - tb * tb * 9, 1.6], rot: [0, 1.25, tb * 2.5], scale: lt < sc.wt('Tamat') - 0.05 ? 0.001 : 1 }); W.focus(-6, 1, 20); "
          "const A = { x: -7, z: 2.7, y: 0, h: 3, size: 6.2, az: 72, el: 10, mm: 45 }; W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('Sukses') - 0.2, ...A }), W.shot({ t: sc.wt('Tamat') + 0.2, ...A, x: -4.5, z: 2.2, size: 7.2, lift: 0.6 }), W.shot({ t: sc.dur, ...A, x: -4.5, z: 2.2, size: 7.4, lift: 0.6 })], lt);",
 # 50–58 s: night, Jan 1869: gas seeps from the street into the pillar… DUAR
 'duar': "W.time('night'); W.speed(0.6); W.preset('jalan', lt, tg, { n: 10 }); W.lanes(false, true); const tb = sc.wt('DUAR'), e = lt - tb; W.signal({ arm: 0, red: 1, burn: clamp(e * 2) }); "
         "bobby(W, { expr: lt < sc.wt('bocor') ? 'calm' : lt < tb ? 'worried' : 'shock', anim: [{ t: 0, a: 'handsBack' }, { t: sc.wt('bocor') - 0.2, a: 'lookAround' }, { t: tb, a: 'startle' }], say: lt > sc.wt('bocor') - 0.2 && lt < sc.wt('Gasnya') + 0.4 ? 'Bau apa ini?' : undefined }, 0.9, 1.6); "
         "W.prop('kal', (L) => L.S.kalender('1869'), { pos: [-1.7, 1.0, 3.2], rot: [0, -0.1, 0], scale: pop(sc, lt, 'Januari') }); W.prop('kalT', (L) => L.S.tong(2, 2), { pos: [-1.9, 0.03, 3.4] }); "
         "W.fx((fx) => { if (lt < sc.wt('Pipa') || e > 0) return; for (let q = 0; q < 140; q++) { const ag = (lt * 0.5 + q / 140) % 1, up = lt > sc.wt('Gasnya'); fx.put(1.6 - ag * 1.4 + (hsh(q) - 0.5) * 0.5, 0.1 + ag * (up ? 5.6 : 1.0), 2.0 - ag * 2.0 + (hsh(q * 3) - 0.5) * 0.5, 0.25 + ag * 0.5, 0.35 * Math.sin(ag * Math.PI), '#b8e070'); } }); "
         "boom(W, 0, 3.6, 0, e, 1.6); for (let i = 0; i < 4; i++) { const ei = Math.max(0, e); W.prop('topi' + i, (L) => L.S.topi(), { pos: [-1.5 + i, 1.8 + ei * (6 + i) - ei * ei * 4.9, 3 - i * 1.2], rot: [ei * 7 + i, ei * 3, 0], scale: e > 0 && e < 2.2 ? 1 : 0.001 }); } W.focus(0, 1, 14); "
         "const sh = e > 0 && e < 0.5 ? Math.sin(e * 70) * 0.06 * (1 - e * 2) : 0; const A = { x: -1.7, z: 3.2, y: 0, h: 2.8, size: 3.8, az: -8, el: 10, mm: 40, third: -0.5 }, B = { x: 0, z: 0, y: 0, h: 6.6, size: 7.6, az: 14, el: 9, mm: 45 }; "
         "W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('Gasnya') - 0.2, ...A }), W.shot({ t: tb - 0.2, ...B }), W.shot({ t: sc.dur, ...B, size: 8.4, lift: sh })], lt);",
 # 58–65 s: next morning: burned constable tended by a nurse, the charred stump → white flag: "TUTUP 40+ TAHUN"
 'copot': "W.traffic(false); W.preset('jalan', lt, tg, { n: 12 }); W.signal({ gone: true }); W.fx((fx) => { for (let q = 0; q < 40; q++) { const ag = (lt * 0.3 + q / 40) % 1; fx.put((hsh(q) - 0.5) * 0.6, 0.6 + ag * 4, (hsh(q * 3) - 0.5) * 0.6, 0.5 + ag * 1.6, 0.4 * (1 - ag), '#5a5450'); } }); "
          "W.actor('bobbyS', { ...LK.BOBBY, hat: undefined, hair: 'side', hairColor: '#1a1418' }, -1.6, 3.3, { expr: 'worried', armR: 0.4, sit: true }, { h: 1.5, dir: [0.5, 1] }); W.actor('nurse', LK.NURSE, -0.8, 3.0, { expr: 'worried', armR: 1.6 }, { h: 1.62, dir: [-1, 0.3] }); W.prop('krS', (L) => L.Q.krat(2, 3), { pos: [-1.6, 0.03, 3.2] }); "
          "const KU = LK.KULI; [0, 1].forEach((i) => W.actor('kuli' + i, KU[i], 1.4 + i * 1.6, -0.8 - i * 0.6, { walk: lt > sc.wt('dicopot'), expr: 'calm', armR: 2.4, armL: 2.4 }, { h: 1.64, dir: [1, -0.2] })); W.prop('pipaC', (L) => { const g = new L.THREE.Group(); L.KIT.cyl(0.2, 0.2, 3.6, L.KIT.MAT.color('#1a1816', 0.8), 0, 0, 0, g, 8); g.children[0].rotation.z = Math.PI / 2; return g; }, { pos: [2.2 + Math.max(0, lt - sc.wt('dicopot')) * 1.1, 1.75, -1.1], scale: lt > sc.wt('Lampunya') ? 1 : 0.001 }); "
          "W.prop('flag', (L) => L.S.benderaPutih(), { pos: [0.1, 1.5, 0.1], scale: pop(sc, lt, 'nyerah') }).userData.tick(tg); board(W, 'tutup', 'TUTUP · 40+ TAHUN', [0.4, 4.2, 0.1], pop(sc, lt, 'empat'), { w: 2.6, h: 0.5, bg: '#c8242a', fg: '#ffffff', font: 'bold 58px Arial' }); W.focus(0, 1, 14); "
          "const A = { x: -1.2, z: 3.1, y: 0, h: 1.6, size: 2.8, az: 30, el: 10, mm: 50, third: -0.2 }, B = { x: 0.2, z: 0.1, y: 0, h: 4.2, size: 5.4, az: 18, el: 10, mm: 45 }; "
          "W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('Lampunya') - 0.2, ...A }), W.shot({ t: sc.wt('London') + 0.4, ...B }), W.shot({ t: sc.dur, ...B, size: 5.0 })], lt);",
 # 65–76 s: railway at night: white "clear" lamp among house lights, the driver lost → green
 'hijau': "W.time('night'); W.preset('rel', lt, tg); const go = lt > sc.wt('hijau', 1) + 0.2; W.loco(-6 + (go ? (lt - sc.wt('hijau', 1) - 0.2) ** 2 * 0.8 : 0), go, tg); W.sigKA({ arm: 0, col: lt >= sc.wt('hijau', 1) ? '#30ff60' : '#ffffff', k: lt > sc.wt('putih') - 0.2 ? 1 : 0.5 }); "
          "const lx = -6 + (go ? (lt - sc.wt('hijau', 1) - 0.2) ** 2 * 0.8 : 0); W.actor('masinis', LK.MASINIS, lx - 1.4, RZ + 1.2, { noLegs: true, expr: lt < sc.wt('bingung') ? 'calm' : lt < sc.wt('hijau', 1) ? 'worried' : 'laugh', say: lt > sc.wt('bingung') && lt < sc.wt('hijau', 1) ? 'Yang mana??' : go ? 'Gas!' : undefined }, { h: 1.5, y: 1.25, dir: [0.6, 1] }); "
          "board(W, 'putih', 'PUTIH = AMAN', [10.4, 6.9, RZ - 2.2], pop(sc, lt, 'putih') * out(sc, lt, 'Masalahnya'), { w: 2.4, bg: '#f4f4f0', fg: '#1a1a20', font: 'bold 56px Arial' }); board(W, 'hj', 'HIJAU = AMAN', [10.4, 6.9, RZ - 2.2], popT(lt, sc.wt('hijau', 1)), { w: 2.4, bg: '#1a8a3a', fg: '#ffffff', font: 'bold 56px Arial' }); W.focus(2, RZ, 18); "
          "const A = { x: lx - 1.4, z: RZ + 1.2, y: 1.25, h: 1.5, size: 3.4, az: 38, el: 8, mm: 50, third: -0.3 }, B = { x: 10, z: RZ - 2.2, y: 0, h: 6.4, size: 7.5, az: -62, el: 8, mm: 40 }; "
          "W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.wt('putih') - 0.3, ...A }), W.shot({ t: sc.wt('lampu') + 0.4, ...B }), W.shot({ t: sc.wt('bingung') - 0.4, ...B }), W.shot({ t: sc.wt('hijau', 1) - 0.3, ...A, x: -7.4 }), W.shot({ t: sc.dur, ...A, x: -7.4, size: 3.4 })], lt);",
 # 76–87 s: "Cleveland 1914": cars instead of carriages, the first electric signal turns on; a fireman is disappointed; the yellow arrives late
 'cleveland': "W.era('1914'); W.sigShow(false); W.preset('jalan', lt, tg, { n: 12 }); W.lanes(true, false); const on = lt > sc.wt('nyala'); "
              "W.prop('sel', (L) => L.S.sinyalListrik(), { pos: [-10, 0.03, -5.4], rot: [0, Math.PI / 2, 0] }).userData.set({ red: on && lt < sc.wt('Tanpa') ? 1 : 0, green: on && lt >= sc.wt('Tanpa') ? 1 : 0 }); "
              "const pw = clamp((lt - sc.wt('ledakan') + 0.5) / 0.9); if (pw > 0) W.actor('pemadam', LK.PEMADAM, -7.4, -4.0 - (1 - ease(pw)) * 2.4, { expr: lt > sc.wt('ledakan') ? 'frown' : 'calm', hold: 'ember', armR: 1.0, anim: lt > sc.wt('ledakan') ? 'slump' : pw < 1 ? 'hurry' : undefined, say: lt > sc.wt('ledakan') && lt < sc.wt('Kuningnya') + 0.3 ? 'Yah…' : undefined }, { h: 1.7, dir: [1, 0.2] }); "
              "const ky = Math.max(0, sc.wt('Nyusul') + 0.6 - lt); W.prop('kuning', (L) => L.S.bohlam(), { pos: [-14.0 - ky * ky * 3, 0.03, -5.4], rot: [0, 0.3, 0], scale: pop(sc, lt, 'Kuningnya') }); board(W, 'k1920', 'KUNING · 1920', [-14.0 - ky * ky * 3, 3.7, -5.4], pop(sc, lt, 'Nyusul'), { w: 2.0, bg: '#f2d24a', fg: '#1a1a20', font: 'bold 60px Arial', ry: Math.PI / 2 }); "
              "W.prop('cle', (L) => L.R.papan('CLEVELAND, AS · 1914', { w: 6, h: 0.9, posts: false, bg: '#f4f0e6', fg: '#1a2a4a', font: 'bold 64px Georgia, serif' }), { pos: [-21, 4.9, -1.5], rot: [0, Math.PI / 2, 0], scale: pop(sc, lt, 'Cleveland') }); W.focus(-10, -4, 18); "
              "const A = { x: -10, z: -5.0, y: 0, h: 4.6, size: 5.6, az: 78, el: 10, mm: 45 }, B = { x: -7.4, z: -4.0, y: 0, h: 1.7, size: 3.6, az: 70, el: 10, mm: 50, third: 0.45 }, C = { x: -12.0, z: -5.0, y: 0, h: 3.2, size: 5.6, az: 80, el: 9, mm: 45 }; "
              "W.cam(cam, [W.shot({ t: 0, ...A, size: 6.8, lift: 1.0 }), W.shot({ t: sc.wt('lampu') - 0.2, ...A, size: 6.4, lift: 0.8 }), W.shot({ t: sc.wt('nyala') + 0.3, ...A }), W.shot({ t: sc.wt('Tanpa') + 0.1, ...A }), W.shot({ t: sc.wt('ledakan') + 0.2, ...B }), W.shot({ t: sc.wt('Kuningnya') - 0.2, ...B }), W.shot({ t: sc.wt('Nyusul') + 0.6, ...C }), W.shot({ t: sc.dur, ...C, size: 5.0 })], lt);",
 # 87–96 s: back at your red light, grumbling (countdown) → "Dia meledak." → loops to the hook
 'akhir': "W.preset('jkt', lt, tg, { skip: [3] }); const tb = sc.wt('meledak'); kamu(W, { expr: lt < sc.wt('inget') ? 'frown' : lt < tb ? 'worried' : 'shock', say: lt < sc.wt('inget') - 0.2 ? 'Lama banget…' : undefined, talk: lt < sc.wt('inget') - 0.3 }); W.lampu(lt < tb ? { r: 1, n: 60 - Math.floor(lt) } : {}); boom(W, LH.x, LH.y + 0.7, LH.z, lt - tb, 1.2); W.focus(JX - 8, 3, 16); "
          "const A = { x: KB.x, z: KB.z, y: 0, h: 2.0, size: 3.4, az: -24, el: 11, mm: 45 }, B = { x: LH.x, z: LH.z, y: 3.6, h: 1.8, size: 3.4, az: -28, el: 6, mm: 45 }; "
          "W.cam(cam, [W.shot({ t: 0, ...A, size: 3.0 }), W.shot({ t: sc.wt('inget') - 0.2, ...A }), W.shot({ t: sc.wt('pertama') - 0.1, ...B }), W.shot({ t: sc.dur, ...B, size: 4.2 })], lt);",
}
OVER = {
 'hook': "flash(ctx, lt, sc.wt('meledak'));",
 'knight': "chapter(ctx, lt, 'BAB 1', 'ORANG KERETA API');",
 'tamat': "chapter(ctx, lt - sc.wt('Tamat') + 0.05, 'INTERMISI', 'TAMAT?', 0.9);",
 'duar': "chapter(ctx, lt, 'PLOT TWIST', 'JANUARI 1869'); flash(ctx, lt, sc.wt('DUAR'));",
 'hijau': "chapter(ctx, lt, 'BAB 2', 'KENAPA HIJAU?');",
 'akhir': "flash(ctx, lt, sc.wt('meledak'));",
}
SFX = """[{ scene: 'hook', at: 0, type: 'tin', gain: 0.45 }, { scene: 'hook', word: 'telat', type: 'tick', gain: 0.5 }, { scene: 'hook', word: 'meledak', type: 'boom', gain: 0.9 },
    { scene: 'kuda', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'kuda', word: 'Sumpah', type: 'pop', gain: 0.55 }, { scene: 'kuda', word: 'London', type: 'gallop', dur: 4, gain: 0.55 }, { scene: 'kuda', word: 'ngebut', type: 'whistle', gain: 0.35 },
    { scene: 'korban', at: 0, type: 'chatter', dur: 2.5, gain: 0.45 }, { scene: 'korban', word: 'Lampu', type: 'pop', gain: 0.5 }, { scene: 'korban', word: 'Rambu', type: 'pop', gain: 0.5 }, { scene: 'korban', word: 'lahir', type: 'boing', gain: 0.6 },
    { scene: 'knight', at: 0.05, type: 'whistle', gain: 0.45 }, { scene: 'knight', word: 'John', type: 'chime', gain: 0.4 }, { scene: 'knight', word: 'raya', type: 'zip', gain: 0.6 },
    { scene: 'tiang', word: 'enam', type: 'pop', gain: 0.5 }, { scene: 'tiang', word: 'naik', type: 'creak', gain: 0.5 }, { scene: 'tiang', word: 'turun', type: 'creak', gain: 0.5 }, { scene: 'tiang', word: 'Malem', type: 'click', gain: 0.6 }, { scene: 'tiang', word: 'Hijau', type: 'chime', gain: 0.5 },
    { scene: 'polisi', word: 'Polisi', type: 'whistle', gain: 0.55 }, { scene: 'polisi', word: 'pak', type: 'pop', gain: 0.5 }, { scene: 'polisi', word: 'negara', type: 'boing', gain: 0.5 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.6 }, { scene: 'tamat', word: 'Belum', type: 'scratch', gain: 0.6 },
    { scene: 'duar', at: 0, type: 'swell', dur: 2.5, gain: 0.3 }, { scene: 'duar', word: 'bocor', type: 'hum', dur: 2.5, gain: 0.35 }, { scene: 'duar', word: 'DUAR', type: 'boom', gain: 1.0 },
    { scene: 'copot', word: 'dicopot', type: 'clang', gain: 0.5 }, { scene: 'copot', word: 'nyerah', type: 'powerdown', gain: 0.5 }, { scene: 'copot', word: 'empat', type: 'thump', gain: 0.6 },
    { scene: 'hijau', at: 0.05, type: 'whistle', gain: 0.4 }, { scene: 'hijau', word: 'putih', type: 'pop', gain: 0.5 }, { scene: 'hijau', word: 'bingung', type: 'boing', gain: 0.55 }, { scene: 'hijau', word: 'hijau', n: 1, type: 'chime', gain: 0.5 },
    { scene: 'cleveland', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'cleveland', word: 'nyala', type: 'hum', dur: 1.2, gain: 0.4 }, { scene: 'cleveland', word: 'ledakan', type: 'powerdown', gain: 0.45 }, { scene: 'cleveland', word: 'Kuningnya', type: 'boing', gain: 0.55 },
    { scene: 'akhir', at: 0, type: 'tin', gain: 0.35 }, { scene: 'akhir', word: 'inget', type: 'tick', gain: 0.5 }, { scene: 'akhir', word: 'meledak', type: 'boom', gain: 0.9 }]"""
MOOD = "{ hook: 'tense', kuda: 'action', korban: 'action', knight: 'light', tiang: 'light', polisi: 'light', tamat: 'light', duar: 'tense', copot: 'calm', hijau: 'light', cleveland: 'light', akhir: 'tense' }"
