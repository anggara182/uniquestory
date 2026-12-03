FACTS = """ * Facts: water-immersion finger wrinkling. Wrinkles appear on the glabrous skin of fingers and toes after a soak; it is
 * NOT simple water uptake/swelling but an active sympathetic-nerve response: the digital blood vessels constrict, the
 * fingertip pulp loses volume and the skin folds. 1930s: Lewis & Pickering observed that digits with damaged nerves do
 * not wrinkle. 1970s: the immersion "wrinkle test" (O'Riain, BMJ 1973) became a simple bedside test of nerve function.
 * 2011: Mark Changizi et al. (Brain, Behavior and Evolution) proposed the wrinkles are "rain treads" — drainage channels
 * like tyre treads. 2013: Kareklas, Nettle & Smulders (Newcastle University, Biology Letters): after 30 min soaking,
 * people moved wet marbles 12% faster with wrinkled fingers; no difference for dry objects. 2014: Haseleu et al.
 * (PLoS One, Germany) found no dexterity or touch benefit — still debated. Pak Darto is a fictional running gag.
 * Sources: Newcastle Univ. press (2013); Nature News 2013; PopSci; PubMed 24416318 (Haseleu 2014); Wikipedia "Wrinkle test";
 * Wilder-Smith, Clin Auton Res 2004 (vasoconstriction mechanism)."""
OPTS = "{ kali: true }"
POST = """{ tags: ['#jarikeriput', '#tubuhmanusia', '#sains', '#faktaunik', '#faktasains'],
      caption: 'Jari keriput abis kelamaan nyuci? Itu bukan air yang nyerep 😳🖐️\\n\\nYang nyuruh keriput itu saraf kamu. Dan ada ilmuwan yang bilang polanya kayak kembang ban.\\n\\nKamu tim ban hujan, atau tim kelamaan nyuci? Jawab di komen 👇\\n\\n#jarikeriput #tubuhmanusia #sains #faktaunik #faktasains #animasi #edukasi #reels' }"""
HELPERS = r"""
  // ---- rame look + 3D gags (set: gang, opts.kali) ----
  const LK = { IBU: { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, DARTO: { robe: '#2a4a8a', outfit: 'jumpsuit', hair: 'slick', hairColor: '#1a1418', mustache: true, stubble: true, bottom: '#2a4a8a' },
    DOK: { robe: '#f4f4f0', outfit: 'robe', hair: 'side', hairColor: '#3a3a3a', glasses: true, mustache: true }, DOKW: { robe: '#f4f4f0', outfit: 'robe', hat: 'kerudung', hatColor: '#2a8a8a' },
    PAS: { robe: '#5a7a4a', outfit: 'shirt', hair: 'slick', hairColor: '#1a1418', bottom: '#2a2a30' }, SCI: { robe: '#f4f4f0', outfit: 'robe', hair: 'side', hairColor: '#e8c84a', glasses: true }, SCIW: { robe: '#f4f4f0', outfit: 'robe', hair: 'bun', hairColor: '#6a3a22', glasses: true },
    KID: { robe: '#f2d24a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' }, PURBA: [{ robe: '#8a5a34', outfit: 'robe', hair: 'mop', hairColor: '#2a1a12', beard: true }, { robe: '#a8743a', outfit: 'robe', hair: 'mop', hairColor: '#3a2a1a' }, { robe: '#6a4a2a', outfit: 'robe', hair: 'bun', hairColor: '#2a1a12' }] };
  const LKK = [{ robe: '#e8823a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' }, { robe: '#e84a6a', outfit: 'dress', hair: 'bob', hairColor: '#2a2022' }, { robe: '#3a8ae8', outfit: 'tee', hair: 'mop', bottom: '#2f2f38' }];
  const LKQ = [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42' }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#c8823a', outfit: 'tee', hair: 'mop', bottom: '#3a4a5a' }];
  const WASH = { x: -0.95, z: 1.3 }, B1 = { x: -11.5, z: 9.8 }, B2 = { x: -7.6, z: 9.9 }, LX = 70, KL = { x: -70, z: -20 }, PZ = 22;
  const ease = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
  const at = (sc, lt, w, d = 0.1, f = 0.35) => ease((lt - sc.wt(w) + d) / f);
  const rame = (W, x, z, seed = 1, o = {}) => { W.prop('clut' + seed, (L) => L.R.clutter({ r: 3.0, n: 900, seed, kinds: ['leaf', 'pebble', 'straw'] }), { pos: [x, 0.03, z] });
    if (o.krj !== false) W.prop('krj' + seed, (L) => L.R.keranjang(), { pos: o.krj || [x - 1.25, 0.02, z + 1.0] });
    for (let i = 0; i < 3; i++) W.prop('ay' + seed + i, (L) => L.P.ayam(['#f2ebe0', '#a85a2a', '#2a2a30'][i], i + seed), { pos: [x + (i - 1) * 1.0 + 0.4, 0.02, z + 1.8 + (i % 2) * 0.4], rot: [0, i * 2 + seed, 0], scale: 1.2 });
    if (o.kites !== false) for (let i = 0; i < 3; i++) W.prop('kt' + i, (L) => L.R.kite(['#e83a3a', '#2a8ae8', '#f2d24a'][i], ['#f2d24a', '#f4f4f0', '#e83a3a'][i], i + 1), { pos: [x - 6 + i * 6, 8, z + 18 + i * 4] });
    W.motes(260); W.light({ sun: 4.2, sunCol: '#ffcf8a', hemi: 0.5 }); W.grade({ sat: 1.3, warm: 0.1, vig: 0.3, grain: 0.015, lift: 0 }); };
  // giant hand: k 0..1 wrinkles, tr 0..1 tyre treads
  const hand = (W, key, x, y, z, s, ry, k, tr, tg) => { const h = W.prop(key, (L) => L.KR.tangan(), { pos: [x, y, z], rot: [0, ry, 0], scale: s }); h.userData.mode(k, tr); h.userData.wave(tg * 2.2); return h; };
  const tub = (W, key = 'tub') => W.prop(key, (L) => L.KR.bakCuci(3), { pos: [WASH.x, 0.02, WASH.z], scale: 1.3 });
  const ibu = (W, o = {}) => W.actor('ibu', LK.IBU, WASH.x - 1.15, WASH.z + 0.5, { expr: 'shock', armR: 1.0, armL: 0.6, ...o }, { h: 1.56, dir: [0.6, -1] });
  const darto = (W, x, z, o = {}, dir = [0, -1]) => W.actor('darto', LK.DARTO, x, z, { expr: 'smile', ...o }, { h: 1.68, dir });
  const bengkel = (W, key, p, t, s2) => W.prop(key, (L) => L.KR.bengkel(t, s2), { pos: [p.x, 0.02, p.z], rot: [0, 0, 0] });
  const splash = (W, x, y, z, on, n = 120, r = 0.6) => { if (on <= 0) return; W.fx((fx, t, hh) => { for (let i = 0; i < n; i++) { const q = (t * 1.3 + hh(i)) % 1, a = hh(i * 3) * 6.283, rr = r * (0.3 + q); fx.put(x + Math.cos(a) * rr, y + Math.sin(q * 3.1) * 0.7 * (0.5 + hh(i * 5)), z + Math.sin(a) * rr, 0.05 + hh(i * 7) * 0.05, on * (1 - q) * 0.9, i % 3 ? '#e8f6ff' : '#9fd4f0'); } }); };
  const rain = (W, cx, cz) => W.fx((fx, t, hh) => { for (let i = 0; i < 700; i++) { const q = (t * 2.4 + hh(i)) % 1; fx.put(cx + (hh(i * 3) - 0.5) * 9, 6 - q * 6, cz + (hh(i * 7) - 0.5) * 9, 0.03, 0.55, '#cfe4f4'); } });
  const zap = (W, x, y, z, s, on) => { if (on <= 0) return; W.fx((fx, t, hh) => { for (let f = 0; f < 4; f++) for (let i = 0; i < 26; i++) { const q = (i / 26 + t * 1.8) % 1, fx0 = [-0.2, -0.07, 0.07, 0.2][f]; const yy = q < 0.5 ? q * 2 * 0.8 : 0.8 + (q - 0.5) * 2 * 0.45, xx = q < 0.5 ? fx0 * q * 2 : fx0 + Math.sin(i * 3 + t * 20) * 0.01; fx.put(x + xx * s, y + yy * s, z + 0.16 * s, 0.05 * s, on * (0.6 + 0.4 * Math.sin(t * 30 + i)), '#fff27a'); } }); };
  const hcam = (W, cam, lt, sc, keys) => W.cam(cam, keys.map(([t, p, l, f]) => k(t === 'end' ? sc.dur : t, p, l, f)), lt);
  const lab = (W, o = {}) => { W.light({ sun: 1.2, hemi: 0.7 }); W.motes(120, { col: '#f4f8ff' }); W.grade(o.sepia ? { sat: 0.35, warm: 0.38, vig: 0.5, grain: 0.06, lift: 0.04 } : { sat: 1.2, warm: 0.04, vig: 0.32, grain: 0.015, lift: 0.02 }); W.focus(LX, 0, 10); };
  // ---- overlays (house Glass style) ----
  const tag = (ctx, x, y, t, c = 'gold', a = 1) => root.C3D.tag(ctx, x, y, t, c, a);
  const label = (ctx, lt, t1, t2, kk) => root.C3D.label(ctx, lt, t1, t2, { kicker: kk });
  const chapter = (ctx, lt, kick, title, dur = 1.3) => { const a = ease(lt / 0.25) * (1 - ease((lt - dur) / 0.25)); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 30); root.C3D.panel(ctx, 190, 760, 700, 220, { a }); ctx.globalAlpha = a; root.C3D.kicker(ctx, 540, 830, kick, 'gold', 'center'); ctx.font = '800 76px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(title, 540, 925); ctx.restore(); };
  const stampT = (ctx, x, y, t, a, sc = 1, col = '#ff6b6b') => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(-0.16); const kk = (1.5 - a * 0.5) * sc; ctx.scale(kk, kk); ctx.font = '900 110px Inter, sans-serif'; const w = ctx.measureText(t).width + 60; ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 140, 18); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, 0, 8); ctx.restore(); };
  const cardBox = (ctx, kick, title, a) => { if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 20); root.C3D.panel(ctx, 220, 250, 640, 190, { a }); ctx.globalAlpha = a; root.C3D.kicker(ctx, 540, 312, kick, 'gold', 'center'); ctx.font = '800 64px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(title, 540, 400); ctx.restore(); };
  const credits = (ctx, lt, sc) => { const a = at(sc, lt, 'Misteri', 0.1, 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a * 0.82; ctx.fillStyle = '#050608'; ctx.fillRect(0, 0, 1080, 1920); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.fillStyle = '#f4efe2';
    ctx.font = 'italic 400 54px Georgia, serif'; ctx.fillText('Misteri selesai.', 540, 520);
    [['Sutradara', 'SARAF', 'Sutradara'], ['Pemeran utama', 'PEMBULUH DARAH', 'Pemeran'], ['Figuran', 'AIR', 'Figuran']].forEach(([r, n, w], i) => { const b = at(sc, lt, w, 0.1, 0.4); if (b <= 0) return; ctx.globalAlpha = a * b; const y = 720 + i * 190 - (1 - b) * 20; ctx.font = '400 40px Georgia, serif'; ctx.fillStyle = '#c8c0b0'; ctx.fillText(r, 540, y); ctx.font = '700 72px Georgia, serif'; ctx.fillStyle = i === 2 ? '#ffd166' : '#f4efe2'; ctx.fillText(n, 540, y + 82); });
    ctx.restore(); };
"""
WORLD = {
 'hook': "W.preset('warga', lt, tg, { skip: ['wk0', 'wk1'] }); W.buckets(false); rame(W, WASH.x, WASH.z - 2.4, 1, { krj: [WASH.x + 1.6, 0.02, WASH.z - 0.6] }); tub(W); "
         "const up = ease((lt + 0.35) / 0.8); hand(W, 'hand', WASH.x, -2.6 * (1 - up), WASH.z, 2.1, 0.15, 1, lt > sc.wt('ban') - 0.15 ? ease((lt - sc.wt('ban') + 0.15) / 0.3) : 0, tg); splash(W, WASH.x, 0.5, WASH.z, 1 - ease((lt - 1.4) / 0.6), 160, 0.8); "
         "ibu(W, { expr: lt > sc.wt('otak') ? 'shock' : 'worried', armR: 2.4, armL: 2.2 }); W.focus(WASH.x, WASH.z, 12); "
         "hcam(W, cam, lt, sc, [[0, [0.9, 0.85, -2.1], [WASH.x, 1.55, WASH.z], 58], [sc.wt('otak'), [0.6, 0.95, -1.5], [WASH.x, 1.75, WASH.z], 56], ['end', [0.4, 1.0, -1.0], [WASH.x, 1.9, WASH.z], 54]]);",
 'darto': "bengkel(W, 'bk1', B1, 'TAMBAL BAN', 'PAK DARTO 24 JAM'); darto(W, B1.x + 0.5, B1.z + 1.4, { expr: lt > sc.wt('Belum') ? 'smug' : 'laugh', armR: lt < sc.wt('Belum') ? 2.6 : 0.4, say: lt > sc.wt('masuk') - 0.3 ? 'Siap, Bos!' : undefined, talk: lt > sc.wt('masuk') - 0.3 }, [0.3, 1]); "
          "for (let i = 0; i < 3; i++) W.prop('bnl' + i, (L) => L.KR.ban(1), { pos: [B1.x + 2.0 + i * 0.25, 0.02, B1.z + 1.6 + i * 0.2], rot: [0, 0.4 + i * 0.3, 0] }); W.prop('motB', (L) => L.P.motor('#c8323a'), { pos: [B1.x - 1.8, 0.02, B1.z + 1.6], rot: [0, 0.6, 0] }); "
          "W.motes(240); W.light({ sun: 4.2, sunCol: '#ffcf8a', hemi: 0.5 }); W.grade({ sat: 1.3, warm: 0.1, vig: 0.3, grain: 0.015, lift: 0 }); W.focus(B1.x, B1.z, 14); "
          "hcam(W, cam, lt, sc, [[0, [B1.x + 1.9, 1.05, B1.z + 4.6], [B1.x + 0.2, 1.45, B1.z + 0.6], 56], ['end', [B1.x + 1.5, 1.0, B1.z + 4.1], [B1.x + 0.3, 1.5, B1.z + 0.8], 52]]);",
 'mitos': "W.preset('warga', lt, tg, { skip: ['wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'] }); W.buckets(false); rame(W, 0.2, -4.6, 2); const sw = at(sc, lt, 'melar', 0.1, 0.8) * (1 - at(sc, lt, 'salah', 0.05, 0.25)); "
          "const b = W.prop('krp', (L) => L.KR.kerupuk(), { pos: [0.2, 0.02, -3.0], rot: [0, 0.3, 0], scale: 1.35 }); b.userData.swell(sw); W.actor('kd1', LK.KID, -1.55, -2.1, { expr: lt > sc.wt('salah') ? 'shock' : 'laugh', armR: 2.4 }, { h: 1.1, dir: [0.6, -1] }); "
          "ibu(W, { expr: lt > sc.wt('salah') ? 'frown' : 'smile', armR: 0.4 }); W.focus(0, -3, 12); "
          "hcam(W, cam, lt, sc, [[0, [1.0, 1.9, -6.4], [0.1, 0.95, -3.0], 54], ['end', [0.8, 1.95, -5.8], [0.1, 1.05, -3.0], 50]]);",
 'bab1': "lab(W, { sepia: true }); W.prop('mj', (L) => L.L5.meja(1.6, 0.8), { pos: [LX + 0.2, 0, 0.6] }); "
         "for (const [i, x, kk] of [[0, LX - 0.25, 1], [1, LX + 0.65, 0]]) { W.prop('bs' + i, (L) => L.KR.baskom(), { pos: [x, 0.72, 0.6], scale: 1.1 }); hand(W, 'hn' + i, x, 0.62, 0.62, 0.55, 0, lt > sc.wt('Direndem') ? kk : 0, 0, tg + i); } "
         "W.actor('dok', LK.DOK, LX - 0.85, 0.05, { expr: lt > sc.wt('mulus') ? 'shock' : 'calm', hold: 'paper', armR: 1.2 }, { h: 1.66, dir: [1, 0.4] }); W.actor('pas', LK.PAS, LX + 1.3, 0.1, { expr: lt > sc.wt('mulus') ? 'smug' : 'worried', armR: 0.4 }, { h: 1.62, dir: [-1, 0.4] }); "
         "hcam(W, cam, lt, sc, [[0, [LX + 0.3, 1.45, 3.7], [LX + 0.25, 1.15, 0.5], 62], ['end', [LX + 0.25, 1.4, 3.3], [LX + 0.25, 1.15, 0.5], 58]]);",
 'saraf': "lab(W); W.prop('mj', (L) => L.L5.meja(1.6, 0.8), { pos: [LX + 0.2, 0, 0.6] }); W.prop('bs0', (L) => L.KR.baskom(), { pos: [LX + 0.2, 0.72, 0.6], scale: 1.1 }); "
          "const hh = hand(W, 'hn0', LX + 0.2, 0.62, 0.62, 1.0, 0, at(sc, lt, 'saraf', 0.1, 0.8), 0, tg); zap(W, LX + 0.2, 0.62, 0.62, 1.0, at(sc, lt, 'saraf', 0.15, 0.25)); "
          "W.actor('dok', LK.DOK, LX - 0.95, 0.3, { expr: lt > sc.wt('saraf') ? 'laugh' : 'determined', armR: 2.6, point: 1 }, { h: 1.66, dir: [1, 0.4] }); "
          "hcam(W, cam, lt, sc, [[0, [LX + 0.6, 1.4, 3.7], [LX - 0.2, 1.35, 0.5], 60], ['end', [LX + 0.45, 1.4, 3.2], [LX - 0.15, 1.4, 0.5], 56]]);",
 'kempes': "W.preset('warga', lt, tg, { skip: ['wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'] }); W.buckets(false); rame(W, 0.3, -9.4, 3); const q = clamp((lt - sc.wt('nyempit') + 0.3) / (sc.wt('ngelipet') - sc.wt('nyempit') + 0.3)); "
           "const j = W.prop('jari', (L) => L.KR.jariPotong(), { pos: [0.5, 0.02, -8.0], rot: [0, 0.4, 0], scale: 1.25 }); j.userData.squeeze(q); "
           "const kd = at(sc, lt, 'dikempesin', 0.05, 0.5); const ks = W.prop('kasur', (L) => L.KR.kasur(), { pos: [-0.6, 0.02, -10.2], rot: [0, 0.2, 0], scale: 1.4 }); ks.userData.deflate(kd); "
           "W.actor('kd1', LK.KID, -0.6, -10.2, { expr: kd > 0.2 ? 'shock' : 'laugh', armR: 2.5, armL: 2.4 }, { h: 1.1, y: 0.32 * (1 - kd) + Math.max(0, Math.sin(tg * 7)) * 0.25 * (1 - kd), dir: [0.3, -1] }); W.focus(0, -9, 12); "
           "if (lt < sc.wt('Kayak') - 0.1) hcam(W, cam, lt, sc, [[0, [1.6, 1.35, -11.6], [0.5, 1.25, -8.0], 50], [sc.wt('Kayak') - 0.1, [1.2, 1.35, -11.0], [0.5, 1.35, -8.0], 46]]); "
           "else hcam(W, cam, lt, sc, [[0, [-0.3, 1.05, -13.6], [-0.6, 0.95, -10.2], 54], ['end', [-0.3, 1.0, -13.1], [-0.6, 0.9, -10.2], 52]]);",
 'dokter': "W.preset('puskesmas', lt, tg, { happy: true, n: 8 }); W.prop('mjP', (L) => L.L5.meja(1.0, 0.6), { pos: [0.1, 0, PZ - 0.2] }); const bs = W.prop('bsP', (L) => L.KR.baskom(), { pos: [0.1, 0.72, PZ - 0.2], scale: 1.0 }); "
           "W.actor('dokw', LK.DOKW, 0.95, PZ + 0.1, { expr: lt > sc.wt('anget') ? 'smug' : 'smile', hold: 'paper', armR: 1.2, say: lt > sc.wt('anget') - 0.1 ? 'Celup, Pak.' : undefined, talk: lt > sc.wt('anget') - 0.1 }, { h: 1.6, dir: [-0.6, -1] }); "
           "W.actor('pas', LK.PAS, -0.75, PZ + 0.1, { expr: 'worried', armR: 0.9 }, { h: 1.62, dir: [0.6, -1] }); W.motes(200); W.light({ sun: 4.0, sunCol: '#ffcf8a', hemi: 0.55 }); W.grade({ sat: 1.25, warm: 0.08, vig: 0.3, grain: 0.015, lift: 0 }); W.focus(0, PZ, 12); "
           "hcam(W, cam, lt, sc, [[0, [0.6, 1.4, PZ - 3.7], [0.1, 1.25, PZ], 58], ['end', [0.5, 1.35, PZ - 3.2], [0.1, 1.2, PZ], 54]]);",
 'kredit': "W.preset('warga', lt, tg); W.buckets(false); tub(W); hand(W, 'hand', WASH.x, 0, WASH.z, 2.1, 0.15, 1, 0, tg); ibu(W, { expr: 'smile', armR: 0.4 }); darto(W, WASH.x + 1.6, WASH.z - 0.2, { expr: 'smile' }, [-0.3, -1]); "
           "W.light({ sun: 2.6, sunCol: '#ff9a5a', hemi: 0.4 }); W.grade({ sat: 1.1, warm: 0.25, vig: 0.5, grain: 0.03, lift: 0 }); W.motes(120); W.focus(WASH.x, WASH.z, 14); "
           "hcam(W, cam, lt, sc, [[0, [1.4, 1.6, -4.2], [WASH.x, 1.3, WASH.z], 52], ['end', [1.2, 1.9, -5.4], [WASH.x, 1.3, WASH.z], 52]]);",
 'bentar': "W.preset('warga', lt, tg); W.buckets(false); rame(W, WASH.x, WASH.z - 2.4, 1, { krj: [WASH.x + 1.6, 0.02, WASH.z - 0.6] }); tub(W); hand(W, 'hand', WASH.x, 0, WASH.z, 2.1, 0.15, 1, 0, tg); "
           "ibu(W, { expr: lt > sc.wt('Kenapa') - 0.1 ? 'worried' : 'shock', armR: 2.6 }); W.focus(WASH.x, WASH.z, 12); "
           "hcam(W, cam, lt, sc, [[0, [0.7, 1.1, -1.9], [WASH.x - 0.6, 1.45, WASH.z], 56], ['end', [0.5, 1.1, -1.5], [WASH.x - 0.6, 1.5, WASH.z], 54]]);",
 'ban': "W.preset('warga', lt, tg); W.buckets(false); rame(W, WASH.x, WASH.z - 2.4, 1, { krj: [WASH.x + 1.6, 0.02, WASH.z - 0.6] }); tub(W); const tr = at(sc, lt, 'kembang', 0.1, 0.5); "
        "hand(W, 'hand', WASH.x, 0, WASH.z, 2.1, 0.15, 1, tr, tg); splash(W, WASH.x, 2.0, WASH.z, at(sc, lt, 'Buang', 0.1, 0.3) * (1 - at(sc, lt, 'Bukan', 0.0, 0.4)), 220, 1.1); "
        "W.prop('cmp', (L) => L.KR.ban(1.2), { pos: [WASH.x + 1.9, 0.02, WASH.z - 0.4], rot: [0, -0.5, 0] }); "
        "darto(W, WASH.x + 1.35, WASH.z - 0.5, { expr: lt > sc.wt('itu') - 0.1 ? 'shock' : 'smug', armR: 2.3, say: lt > sc.wt('polanya') - 0.1 && lt < sc.wt('Gunanya') ? 'Ban hujan, Bos?' : lt > sc.wt('itu') - 0.1 ? 'Oh.' : undefined, talk: lt > sc.wt('polanya') - 0.1 }, [-0.6, -1]); W.focus(WASH.x, WASH.z, 12); "
        "hcam(W, cam, lt, sc, [[0, [1.3, 1.05, -2.0], [WASH.x + 0.3, 1.65, WASH.z], 58], [sc.wt('Gunanya'), [0.9, 1.05, -1.5], [WASH.x + 0.2, 1.9, WASH.z], 56], ['end', [0.7, 1.0, -1.2], [WASH.x + 0.2, 2.0, WASH.z], 54]]);",
 'kelereng': "lab(W); W.prop('skor', (L) => L.KR.papanSkor('KERIPUT', 'MULUS', '+12% CEPET', 'BIASA'), { pos: [LX, 0.95, -3.3] }); W.prop('mj', (L) => L.L5.meja(1.6, 0.8), { pos: [LX + 0.2, 0, 0.6] }); W.prop('klr', (L) => L.KR.kelereng(40, 2), { pos: [LX + 0.2, 0.74, 0.6] }); "
             "const r = at(sc, lt, 'mindahin', 0.1, 1.4); W.prop('mar', (L) => L.KR.marmer('#2a8ae8'), { pos: [LX - 1.6 + r * 3.2, 0.02, 1.6], rot: [0, 0, -r * 6.4], scale: 0.9 }); "
             "W.actor('sci', LK.SCI, LX - 0.95, -0.3, { expr: lt > sc.wt('cepet') - 0.1 ? 'laugh' : 'calm', hold: 'paper', armR: 1.2 }, { h: 1.66, dir: [1, 0.6] }); W.actor('sciw', LK.SCIW, LX + 1.3, -0.2, { expr: lt > sc.wt('cepet') - 0.1 ? 'shock' : 'smile', armR: 2.4 }, { h: 1.58, dir: [-1, 0.6] }); "
             "W.actor('pas', LK.PAS, LX + 0.2, -0.05, { expr: 'determined', armR: 1.6, armL: 1.6 }, { h: 1.62, dir: [0, 1] }); "
             "hcam(W, cam, lt, sc, [[0, [LX + 0.2, 1.5, 4.0], [LX + 0.1, 1.5, -0.6], 58], ['end', [LX + 0.2, 1.55, 3.3], [LX + 0.1, 1.7, -1.0], 54]]);",
 'kering': "if (lt < sc.wt('Ini') - 0.15) { lab(W); W.prop('skor2', (L) => L.KR.papanSkor('KERIPUT', 'MULUS', 'SAMA', 'SAMA'), { pos: [LX, 0.95, -3.3] }); W.prop('mj', (L) => L.L5.meja(1.6, 0.8), { pos: [LX + 0.2, 0, 0.6] }); W.prop('klr', (L) => L.KR.kelereng(40, 2), { pos: [LX + 0.2, 0.74, 0.6] }); "
           "W.actor('sci', LK.SCI, LX - 0.95, -0.3, { expr: 'frown', hold: 'paper', armR: 1.2 }, { h: 1.66, dir: [1, 0.6] }); W.actor('sciw', LK.SCIW, LX + 1.3, -0.2, { expr: 'worried', armR: 0.4 }, { h: 1.58, dir: [-1, 0.6] }); "
           "hcam(W, cam, lt, sc, [[0, [LX + 1.0, 1.45, 3.4], [LX + 0.1, 1.55, -0.8], 56], [sc.wt('Ini'), [LX + 0.7, 1.45, 3.0], [LX + 0.1, 1.6, -0.8], 54]]); } "
           "else { W.time('day'); W.preset('warga', lt, tg); W.buckets(false); tub(W); hand(W, 'hand', WASH.x, 0, WASH.z, 2.1, 0.15, 1, 1, tg); rain(W, WASH.x, WASH.z - 1); splash(W, WASH.x, 2.1, WASH.z, 0.8, 160, 1.0); "
           "for (let i = 0; i < 3; i++) W.actor('rk' + i, LKK[i], -0.2 + i * 0.6, -1.2 + (i % 2) * 0.5, { expr: 'laugh', armR: 2.6, armL: 2.5 }, { h: 1.05, y: 0.02 + Math.max(0, Math.sin(tg * 8 + i * 2)) * 0.25, dir: [0, -1] }); "
           "W.light({ sun: 1.4, sunCol: '#cfe0ff', hemi: 0.75 }); W.grade({ sat: 1.0, warm: -0.06, vig: 0.35, grain: 0.02, lift: 0.03 }); W.motes(80, { col: '#e0f0ff' }); W.focus(WASH.x, WASH.z, 12); "
           "hcam(W, cam, lt, sc, [[sc.wt('Ini') - 0.15, [0.9, 0.9, -2.6], [WASH.x, 1.7, WASH.z], 58], ['end', [0.7, 0.95, -2.1], [WASH.x, 1.85, WASH.z], 56]]); }",
 'leluhur': "W.prop('kali', (L) => L.KR.kali(30), { pos: [KL.x, 0, KL.z] }); "
            "for (let i = 0; i < 3; i++) W.actor('pb' + i, LK.PURBA[i], KL.x - 1.6 + i * 1.3, KL.z - 1.4 + (i % 2) * 0.9, { expr: lt > sc.wt('kepeleset') ? 'laugh' : ['determined', 'smile', 'calm'][i], armR: 1.6 + i * 0.3, armL: 0.8 }, { h: 1.6, y: -0.1, dir: [0.2 * (i - 1), -1] }); "
            "for (let i = 0; i < 3; i++) W.prop('ikn' + i, (L) => L.P.ikan(i + 2), { pos: [KL.x - 1 + i * 1.1, 0.4 + Math.abs(Math.sin(tg * 2.2 + i * 2)) * 0.9, KL.z + 0.6 - i * 0.7], rot: [0, i * 2 + tg, Math.sin(tg * 4 + i)], scale: 1.6 }); "
            "const wx = KL.x + 2.6 - clamp(lt / sc.dur) * 3.2; hand(W, 'hand', wx, Math.abs(Math.sin(tg * 5)) * 0.18 - 0.1, KL.z + 0.4, 1.6, -0.3, 1, 1, tg * 2); splash(W, wx, 0.1, KL.z + 0.4, 1, 160, 0.7); "
            ""
            "W.motes(220); W.light({ sun: 4.2, sunCol: '#ffcf8a', hemi: 0.5 }); W.grade({ sat: 1.3, warm: 0.1, vig: 0.32, grain: 0.015, lift: 0 }); W.focus(KL.x, KL.z, 14); "
            "hcam(W, cam, lt, sc, [[0, [KL.x + 1.4, 1.35, KL.z + 6.6], [KL.x - 0.2, 0.95, KL.z], 58], ['end', [KL.x + 0.9, 1.3, KL.z + 6.0], [KL.x - 0.4, 1.0, KL.z], 56]]);",
 'twist': "lab(W); W.prop('skor3', (L) => L.KR.papanSkor('KERIPUT', 'MULUS', 'SAMA AJA', 'SAMA AJA', 'JERMAN · 2014'), { pos: [LX, 0.95, -3.3] }); W.prop('mj', (L) => L.L5.meja(1.6, 0.8), { pos: [LX + 0.2, 0, 0.6] }); W.prop('klr', (L) => L.KR.kelereng(40, 2), { pos: [LX + 0.2, 0.74, 0.6] }); "
          "W.actor('sci2', LK.SCI, LX + 0.2, 0.0, { expr: lt > sc.wt('bedanya') - 0.1 ? 'smug' : 'calm', hold: 'paper', armR: 1.2, say: lt > sc.wt('bedanya') - 0.1 ? 'Sama aja.' : undefined, talk: lt > sc.wt('bedanya') - 0.1 }, { h: 1.66, dir: [0, 1] }); "
          "hcam(W, cam, lt, sc, [[0, [LX - 0.6, 1.4, 3.6], [LX + 0.1, 1.55, -0.6], 56], ['end', [LX - 0.4, 1.45, 3.0], [LX + 0.1, 1.6, -0.6], 52]]);",
 'ribut': "if (lt < sc.wt('Pak') - 0.1) { lab(W); W.prop('skor4', (L) => L.KR.papanSkor('KERIPUT', 'MULUS', '+12%?', 'SAMA?', 'MASIH DEBAT'), { pos: [LX, 0.95, -3.3] }); "
          "W.actor('sci', LK.SCI, LX - 0.45, 0.3, { expr: 'angry', armR: 2.6, say: 'ADA!', talk: true }, { h: 1.66, dir: [1, 0.3] }); W.actor('sci2', LK.SCI, LX + 0.75, 0.3, { expr: 'angry', armR: 2.6, say: 'NGGAK!', talk: true, hairColor: '#3a2a1a' }, { h: 1.66, dir: [-1, 0.3] }); "
          "hcam(W, cam, lt, sc, [[0, [LX + 0.15, 1.4, 3.4], [LX + 0.15, 1.45, 0.3], 58], [sc.wt('Pak'), [LX + 0.15, 1.4, 3.0], [LX + 0.15, 1.45, 0.3], 56]]); } "
          "else { bengkel(W, 'bk1', B1, 'TAMBAL BAN', 'PAK DARTO 24 JAM'); bengkel(W, 'bk2', B2, 'TAMBAL BAN JARI', 'CABANG 2'); darto(W, B2.x + 0.3, B2.z + 1.4, { expr: 'smug', armR: 2.6, say: lt > sc.wt('cabang') - 0.1 ? 'Buka cabang!' : undefined, talk: lt > sc.wt('cabang') - 0.1 }, [0, 1]); "
          "for (let i = 0; i < 5; i++) W.actor('q' + i, LKQ[i], B2.x - 2.2 - i * 0.7, B2.z + 1.7, { expr: 'smile', armR: 2.0, armL: 0.4 }, { h: 1.6, step: 12, res: 320, dir: [1, 0] }); "
          "W.motes(220); W.light({ sun: 4.2, sunCol: '#ffcf8a', hemi: 0.5 }); W.grade({ sat: 1.3, warm: 0.1, vig: 0.3, grain: 0.015, lift: 0 }); W.focus(B2.x, B2.z, 14); "
          "hcam(W, cam, lt, sc, [[sc.wt('Pak') - 0.1, [B2.x + 1.2, 1.1, B2.z + 4.9], [B2.x - 0.6, 1.5, B2.z + 0.5], 60], ['end', [B2.x + 1.0, 1.1, B2.z + 4.5], [B2.x - 0.5, 1.5, B2.z + 0.6], 58]]); }",
 'punch': "W.preset('warga', lt, tg, { skip: ['wk0', 'wk1'] }); W.buckets(false); rame(W, WASH.x, WASH.z - 2.4, 1, { krj: [WASH.x + 1.6, 0.02, WASH.z - 0.6] }); tub(W); hand(W, 'hand', WASH.x, 0, WASH.z, 2.1, 0.15, 1, 1, tg); "
          "ibu(W, { expr: lt > sc.wt('ban') - 0.1 ? 'laugh' : 'smile', armR: 2.4, armL: 2.2 }); darto(W, WASH.x + 1.5, WASH.z - 0.4, { expr: 'smug', armR: 2.6 }, [-0.6, -1]); W.focus(WASH.x, WASH.z, 12); "
          "hcam(W, cam, lt, sc, [[0, [0.9, 0.85, -2.1], [WASH.x, 1.55, WASH.z], 58], ['end', [0.5, 0.95, -1.3], [WASH.x, 1.8, WASH.z], 54]]);",
 'komen': "W.preset('warga', lt, tg, { skip: ['wk0', 'wk1'] }); W.buckets(false); rame(W, WASH.x, WASH.z - 2.4, 1, { krj: [WASH.x + 1.6, 0.02, WASH.z - 0.6] }); tub(W); hand(W, 'hand', WASH.x, 0, WASH.z, 2.1, 0.15, 1, lt < sc.wt('atau') ? 1 : 0, tg); "
          "ibu(W, { expr: 'smug', armR: 0.4 }); darto(W, WASH.x + 1.5, WASH.z - 0.4, { expr: 'smile', armR: 2.6 }, [-0.6, -1]); W.focus(WASH.x, WASH.z, 12); "
          "hcam(W, cam, lt, sc, [[0, [0.6, 1.0, -1.5], [WASH.x, 1.6, WASH.z], 56], ['end', [0.8, 0.9, -2.0], [WASH.x, 1.5, WASH.z], 58]]);",
}
OVER = {
 'hook': "tag(ctx, 540, 300, 'Bukan air yang nyerep', 'red', at(sc, lt, 'bukan') * (1 - at(sc, lt, 'otak', 0.1, 0.2))); tag(ctx, 540, 300, 'Otak kamu lagi pasang ban', 'gold', at(sc, lt, 'otak')); stampT(ctx, 540, 560, 'BAN?!', at(sc, lt, 'ban', 0.05, 0.25), 0.9, '#ffd166');",
 'darto': "cardBox(ctx, 'TOKOH BELUM PENTING', 'Pak Darto', at(sc, lt, 'Darto', 0.1, 0.3) * (1 - at(sc, lt, 'masuk', 0.1, 0.25))); tag(ctx, 540, 500, 'Simpen dulu. Nanti kepake.', 'pink', at(sc, lt, 'hubungannya') * (1 - at(sc, lt, 'masuk', 0.1, 0.25)));",
 'mitos': "tag(ctx, 540, 300, 'Kata orang: kulit nyerep air', 'blue', at(sc, lt, 'Kata') * (1 - at(sc, lt, 'salah', 0.1, 0.2))); stampT(ctx, 540, 520, 'SALAH', at(sc, lt, 'salah', 0.05, 0.25));",
 'bab1': "chapter(ctx, lt, 'BAB 1', 'Saraf yang rusak', 1.2); const a = at(sc, lt, 'Tahun', 0.15, 0.35) * (1 - at(sc, lt, 'Direndem', 0.1, 0.25)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt, 'Pasien saraf rusak', 'Jarinya nggak keriput', '1930-AN'); ctx.restore(); } "
         "tag(ctx, 330, 330, 'Saraf normal: keriput', 'green', at(sc, lt, 'Direndem')); tag(ctx, 750, 420, 'Saraf rusak: mulus', 'red', at(sc, lt, 'mulus'));",
 'saraf': "tag(ctx, 540, 300, 'Bukan air', 'blue', at(sc, lt, 'bukan') * (1 - at(sc, lt, 'saraf', 0.1, 0.2))); stampT(ctx, 540, 520, 'SARAF', at(sc, lt, 'saraf', 0.05, 0.25), 1, '#ffd166');",
 'kempes': "if (lt < sc.wt('Kayak') - 0.1) root.C3D.card(ctx, lt - sc.wt('Saraf') + 0.1, [['1. Saraf', 'kirim sinyal', 1, 'gold'], ['2. Pembuluh darah', 'nyempit', 1, 'red'], ['3. Ujung jari', 'kempes', 1, 'blue'], ['4. Kulit', 'ngelipet', 1, 'green']].slice(0, 1 + (lt > sc.wt('pembuluh') - 0.1) + (lt > sc.wt('Isinya') - 0.1) + (lt > sc.wt('kulitnya') - 0.1)), { title: 'Cara jari keriput', y0: 230 });",
 'dokter': "const a = at(sc, lt, 'Tahun', 0.15, 0.35); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt, 'Tes keriput', lt > sc.wt('Alatnya') - 0.1 ? 'Alatnya: baskom air anget' : 'Dipake dokter buat ngecek saraf', '1970-AN'); ctx.restore(); }",
 'kredit': "credits(ctx, lt, sc);",
 'bentar': "stampT(ctx, 540, 420, 'KENAPA?', at(sc, lt, 'Kenapa', 0.05, 0.25), 0.8, '#ffd166');",
 'ban': "chapter(ctx, lt, 'BAB 2', 'Gunanya apa?', 1.0); const a = at(sc, lt, 'ilmuwan', 0.15, 0.35) * (1 - at(sc, lt, 'Gunanya', 0.1, 0.25)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt, 'Mark Changizi', 'Pola keriput = kembang ban', '2011'); ctx.restore(); } "
        "tag(ctx, 540, 300, 'Saluran buat buang air', 'blue', at(sc, lt, 'Buang') * (1 - at(sc, lt, 'Bukan', 0.1, 0.2))); tag(ctx, 540, 300, 'Bukan yang itu.', 'pink', at(sc, lt, 'itu', 0.05, 0.2));",
 'kelereng': "const a = at(sc, lt, 'Dua', 0.15, 0.35) * (1 - at(sc, lt, 'Yang', 0.1, 0.25)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt, 'Tes mindahin kelereng basah', 'Peneliti Newcastle University', 'INGGRIS · 2013'); ctx.restore(); } "
             "root.C3D.card(ctx, lt - sc.wt('Yang') + 0.1, [['Jari keriput', '12% lebih cepet', 1, 'green'], ['Jari mulus', 'biasa aja', 0.88, 'red']], { title: 'Kelereng basah', y0: 250 });",
 'kering': "if (lt < sc.wt('Ini') - 0.15) root.C3D.card(ctx, lt + 0.3, [['Jari keriput', 'sama', 0.9, 'blue'], ['Jari mulus', 'sama', 0.9, 'blue']], { title: 'Kelereng kering', y0: 250, note: lt > sc.wt('upgrade') - 0.1 ? 'Bukan upgrade permanen.' : '' }); stampT(ctx, 540, 520, 'MODE HUJAN', at(sc, lt, 'hujan', 0.05, 0.25), 0.8, '#5ec8ff');",
 'leluhur': "tag(ctx, 540, 300, 'Teori: biar nggak licin di sungai', 'gold', at(sc, lt, 'Teorinya', 0.15, 0.35)); tag(ctx, 540, 400, 'Tanpa bengkel', 'pink', at(sc, lt, 'bengkel'));",
 'twist': "chapter(ctx, lt, 'PLOT TWIST', 'Diulang', 1.1); const a = at(sc, lt, 'tim', 0.15, 0.35); if (a > 0) { ctx.save(); ctx.globalAlpha = a; label(ctx, lt, 'Tim lain ngulang tesnya', lt > sc.wt('Hasilnya') - 0.1 ? 'Hasil: nggak ada bedanya' : 'Tes kelereng basah lagi', 'JERMAN · 2014'); ctx.restore(); }",
 'ribut': "tag(ctx, 540, 300, 'Ilmuwan masih debat', 'red', at(sc, lt, 'Ilmuwan', 0.1, 0.3) * (1 - at(sc, lt, 'Pak', 0.1, 0.2)));",
 'punch': "tag(ctx, 540, 300, 'Bukan air yang nyerep', 'red', at(sc, lt, 'bukan') * (1 - at(sc, lt, 'Itu', 0.1, 0.2))); stampT(ctx, 540, 520, 'BAN.', at(sc, lt, 'ban', 0.05, 0.25), 1, '#ffd166');",
 'komen': "tag(ctx, 300, 330, 'Tim ban hujan', 'gold', at(sc, lt, 'hujan')); tag(ctx, 780, 430, 'Tim kelamaan nyuci', 'pink', at(sc, lt, 'nyuci'));",
}
SFX = """[{ scene: 'hook', at: 0, type: 'pour', dur: 1.2, gain: 0.5 }, { scene: 'hook', at: 0.05, type: 'swell', dur: 2.5, gain: 0.3 }, { scene: 'hook', word: 'bukan', type: 'thump', gain: 0.5 }, { scene: 'hook', word: 'ban', type: 'boing', gain: 0.7 },
    { scene: 'darto', at: 0.05, type: 'whoosh', gain: 0.5 }, { scene: 'darto', word: 'Darto', type: 'pop', gain: 0.5 }, { scene: 'darto', word: 'masuk', type: 'zip', gain: 0.6 },
    { scene: 'mitos', word: 'melar', type: 'slideUp', gain: 0.5 }, { scene: 'mitos', word: 'kuah', type: 'pour', dur: 0.8, gain: 0.4 }, { scene: 'mitos', word: 'salah', type: 'scratch', gain: 0.7 },
    { scene: 'bab1', at: 0.05, type: 'gong', gain: 0.3 }, { scene: 'bab1', word: 'Direndem', type: 'pour', dur: 0.8, gain: 0.4 }, { scene: 'bab1', word: 'mulus', type: 'chime', gain: 0.6 },
    { scene: 'saraf', word: 'saraf', type: 'weld', dur: 0.6, gain: 0.45 }, { scene: 'saraf', word: 'saraf', type: 'thump', gain: 0.6 },
    { scene: 'kempes', word: 'nyempit', type: 'slideDown', gain: 0.5 }, { scene: 'kempes', word: 'ngelipet', type: 'pop', gain: 0.5 }, { scene: 'kempes', word: 'dikempesin', type: 'powerdown', gain: 0.6 },
    { scene: 'dokter', at: 0.05, type: 'whoosh', gain: 0.4 }, { scene: 'dokter', word: 'Baskom', type: 'clang', gain: 0.5 },
    { scene: 'kredit', word: 'Misteri', type: 'swell', dur: 2, gain: 0.35 }, { scene: 'kredit', word: 'air', type: 'pop', gain: 0.5 },
    { scene: 'bentar', at: 0.02, type: 'scratch', gain: 0.8 }, { scene: 'bentar', word: 'keriput', type: 'boing', gain: 0.5 },
    { scene: 'ban', at: 0.05, type: 'gong', gain: 0.3 }, { scene: 'ban', word: 'kembang', type: 'zip', gain: 0.5 }, { scene: 'ban', word: 'Buang', type: 'pour', dur: 1.0, gain: 0.5 }, { scene: 'ban', word: 'itu', type: 'thump', gain: 0.7 },
    { scene: 'kelereng', word: 'kelereng', type: 'clacks', gain: 0.5 }, { scene: 'kelereng', word: 'cepet', type: 'chime', gain: 0.6 },
    { scene: 'kering', word: 'ngaruh', type: 'thump', gain: 0.5 }, { scene: 'kering', word: 'Ini', type: 'whoosh', gain: 0.4 }, { scene: 'kering', word: 'hujan', type: 'waves', dur: 1.6, gain: 0.4 },
    { scene: 'leluhur', at: 0.05, type: 'waves', dur: 3, gain: 0.35 }, { scene: 'leluhur', word: 'kepeleset', type: 'boing', gain: 0.5 }, { scene: 'leluhur', word: 'bengkel', type: 'tin', gain: 0.5 },
    { scene: 'twist', at: 0.02, type: 'boom', gain: 0.4 }, { scene: 'twist', word: 'bedanya', type: 'slideDown', gain: 0.6 },
    { scene: 'ribut', word: 'ribut', type: 'chatter', dur: 1.2, gain: 0.5 }, { scene: 'ribut', word: 'Pak', type: 'whoosh', gain: 0.4 }, { scene: 'ribut', word: 'cabang', type: 'chime', gain: 0.6 },
    { scene: 'punch', word: 'ban', type: 'boing', gain: 0.8 }, { scene: 'komen', word: 'hujan', type: 'pop', gain: 0.5 }, { scene: 'komen', word: 'nyuci', type: 'pop', gain: 0.5 }]"""
MOOD = "{ hook: 'light', darto: 'light', mitos: 'light', bab1: 'calm', saraf: 'tense', kempes: 'light', dokter: 'light', kredit: 'calm', bentar: 'silent', ban: 'light', kelereng: 'light', kering: 'light', leluhur: 'action', twist: 'tense', ribut: 'light', punch: 'light', komen: 'light' }"
