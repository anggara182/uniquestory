/* =========================================================================
 * stories/krakatau-id.js — "Suara Paling Keras di Bumi" (3D, ~95 s) · set selat (opts.krakatau → Selat Sunda)
 * Facts: Krakatau (Sunda Strait) erupted catastrophically on 27 Aug 1883 (climax ~10:02 local). The explosion was heard
 * ~4,800 km away on Rodrigues near Mauritius (the police chief reported what sounded like distant heavy guns, ~4 h
 * later) and 3,110 km away in Perth. The British ship Norham Castle, ~40 mi (64 km) away: "the eardrums of over half my
 * crew have been shattered". A gasometer/barometer spike at Batavia (~160 km) converts to ~172 dB. The pressure wave
 * was recorded by barographs worldwide seven times over five days. Tsunamis (up to ~30+ m) killed most of the
 * 36,000+ victims. Ash caused vivid red sunsets around the world for months. Anak Krakatau emerged from the caldera
 * in 1927 and is still active. Loud motorbike exhaust ≈ 100 dB (order of magnitude).
 * Sources: Wikipedia (1883 eruption of Krakatoa), Nautilus ("The sound so loud that it circled the Earth four times"),
 * Discover Wildlife, The Weather Network.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, ease } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'krakatau-id', lang: 'id', title: 'Suara Paling Keras di Bumi',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['krakatau-id'],
    world3d: { set: 'selat', res: 0.667, bloom: 0.4, opts: { krakatau: true } },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#krakatau', '#selatsunda', '#sejarah', '#faktaunik', '#gunungmeletus'],
      caption: 'Knalpot brong tetangga? Lemah. Tahun 1883 ada suara yang kedengeran sampai 4.800 km 🌋🔊\n\nDan sumbernya dari selat yang kamu sebrangin pas mudik.\n\nFollow untuk kisah unik lainnya 👀\n\n#krakatau #selatsunda #sejarah #faktaunik #gunungmeletus #kisahnyata #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.mystery }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const V = [0, 30, -330];                      // the volcano (look target)
  const today = (W, lt, tg) => { W.time('day'); W.preset('ketapang', lt, tg); };
  const past = (W, lt, tg, o) => { W.time('sepia'); W.preset('pantai', lt, tg, o); };
  const boat = [-40, 20], bdir = [Math.cos(1), -Math.sin(1)];
  const crew = (W, o) => { [-1.3, 0, 1.3].forEach((d, i) => W.actor('awak' + i, [{ robe: '#d8c8a0', outfit: 'tee', hat: 'caping', bottom: '#4a3a2a' }, { robe: '#8a5a3a', outfit: 'tee', hair: 'spike', hairColor: '#1e1a18', sarung: true, bottom: '#3a3a42' }, { robe: '#e8e2d2', outfit: 'tee', hat: 'peci', bottom: '#5a4a3a' }][i], boat[0] + bdir[0] * d, boat[1] + bdir[1] * d, o, { h: 1.55, y: -0.05, res: 480 })); };
  const label = (ctx, lt, t1, t2) => { const a = clamp(lt / 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(16,40,60,.86)'; ctx.beginPath(); ctx.roundRect(150, 300, 780, t2 ? 210 : 130, 30); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#f4efe2'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.font = '800 58px Inter, sans-serif'; ctx.lineWidth = 9; ctx.strokeStyle = '#1a1420'; ctx.strokeText(t1, 540, 385); ctx.fillStyle = '#ffd23f'; ctx.fillText(t1, 540, 385); if (t2) { ctx.font = '800 46px Inter, sans-serif'; ctx.strokeText(t2, 540, 465); ctx.fillStyle = '#fff'; ctx.fillText(t2, 540, 465); } ctx.restore(); };
  const globe = (ctx, lt, n) => { // the pressure wave lapping the Earth; counter up to n
    const a = clamp(lt / 0.4); if (a <= 0) return; const cx = 540, cy = 760, R = 300; ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(16,40,60,.8)'; ctx.beginPath(); ctx.roundRect(110, 360, 860, 820, 40); ctx.fill();
    const g = ctx.createRadialGradient(cx - 90, cy - 110, 40, cx, cy, R); g.addColorStop(0, '#5fb8e8'); g.addColorStop(1, '#1f4a8a'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = '#5a9a4a'; for (const [x, y, rx, ry, r] of [[-120, -90, 90, 60, 0.4], [60, -40, 70, 110, -0.2], [150, 120, 80, 50, 0.6], [-60, 150, 110, 45, 0.1], [-190, 60, 50, 80, 0.3]]) { ctx.beginPath(); ctx.ellipse(cx + x, cy + y, rx, ry, r, 0, 7); ctx.fill(); }
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 2; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(cx, cy, R, Math.abs(i) * 60 + 1, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(i) * 60 + 1, R, 0, 0, 7); ctx.stroke(); }
    const ox = cx + 40, oy = cy + 30, u = lt * 1.6, lap = Math.min(n, Math.floor(u) + 1), f = u % 1, rr = (lap % 2 ? f : 1 - f) * R * 2.1;
    ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 10; ctx.globalAlpha = a * (0.9 - 0.4 * Math.abs(f - 0.5)); ctx.beginPath(); ctx.arc(ox, oy, Math.max(4, rr), 0, 7); ctx.stroke(); ctx.globalAlpha = a; ctx.restore();
    ctx.fillStyle = '#ff6a3a'; ctx.beginPath(); ctx.arc(ox, oy, 12, 0, 7); ctx.fill();
    ctx.textAlign = 'center'; ctx.font = '800 64px Inter, sans-serif'; ctx.lineWidth = 9; ctx.strokeStyle = '#1a1420'; const t = `${Math.min(n, lap)}×`; ctx.strokeText(t, 540, 1130); ctx.fillStyle = '#ffd23f'; ctx.fillText(t, 540, 1130); ctx.font = '800 44px Inter, sans-serif'; ctx.strokeText('KELILING BUMI', 540, 450); ctx.fillStyle = '#fff'; ctx.fillText('KELILING BUMI', 540, 450); ctx.restore(); };

  sc3({ id: 'hook', text: 'Kamu kira knalpot brong tetangga kamu paling *berisik*? Lemah.',
    world(W, lt, tg, sc, cam) { today(W, lt, tg); W.focus(-84, -8, 40); W.cam(cam, [k(0, [-93, 3.0, -21], [-84, 2.2, -8], 46), k(sc.dur, [-94, 3.2, -19], [-85, 2.4, -8], 42)], lt); } });
  sc3({ id: 'suara', text: 'Tahun 1883, ada suara yang kedengeran sampai *4.800 kilometer*.', say: 'Tahun seribu delapan ratus delapan puluh tiga, ada suara yang kedengeran sampai empat ribu delapan ratus kilometer.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.erupt({ k: 0.9, ash: 0.2 }); W.focus(0, -200, 120); W.cam(cam, [k(0, [30, 30, -60], V, 46), k(sc.dur, [22, 26, -90], V, 46)], lt); } });
  sc3({ id: 'sabang', text: 'Itu hampir sejauh dari *Sabang sampai Merauke*.',
    world(W, lt, tg, sc, cam) { today(W, lt, tg); W.focus(-120, 0, 120); W.cam(cam, [k(0, [-40, 70, 120], [-160, 0, -60], 46), k(sc.dur, [-30, 60, 100], [-170, 0, -80], 46)], lt); },
    overlay(ctx, lt) { label(ctx, lt, 'SABANG ↔ MERAUKE', '± 5.000 km'); } });
  sc3({ id: 'selat', text: 'Dan sumbernya? Selat yang kamu sebrangin pas mudik naik feri. *Selat Sunda*.',
    world(W, lt, tg, sc, cam) { today(W, lt, tg); const f = W.ferry(0, tg).position; W.focus(f.x, f.z, 50); W.cam(cam, [k(0, [f.x + 6, 6.5, f.z + 16], [f.x - 4, 6, f.z - 60], 46), k(sc.dur, [f.x + 4, 6.0, f.z + 14], [f.x - 2, 8, f.z - 80], 44)], 0); } });
  sc3({ id: 'gunung', text: 'Di tengahnya ada gunung: *Krakatau*.',
    world(W, lt, tg, sc, cam) { today(W, lt, tg); W.focus(0, -300, 100); W.cam(cam, [k(0, [30, 14, -170], V, 46), k(sc.dur, [20, 16, -195], V, 44)], lt); } });
  sc3({ id: 'meledak', text: '27 Agustus 1883, pagi-pagi, gunung ini *meledak*.', say: 'Dua puluh tujuh Agustus seribu delapan ratus delapan puluh tiga, pagi-pagi, gunung ini meledak.',
    world(W, lt, tg, sc, cam) { const e = clamp((lt - sc.wt('meledak') + 0.2) / 0.8); W.erupt({ k: e, boom: e > 0 ? clamp((lt - sc.wt('meledak')) / 3) : 0, ash: e * 0.25, shake: e * (1 - clamp((lt - sc.wt('meledak')) / 2.5)) }); past(W, lt, tg, { look: true, shake: e > 0 }); W.focus(-70, -10, 50); W.cam(cam, [k(0, [-62, 2.8, 22], [-30, 18, -330], 46), k(sc.dur, [-61, 3.0, 20], [-30, 22, -330], 46)], lt); } });
  sc3({ id: 'rodrigues', text: 'Di Pulau Rodrigues, deket Mauritius, kepala polisinya denger suara kayak *meriam*.',
    world(W, lt, tg, sc, cam) { past(W, lt, tg, { look: lt > sc.wt('meriam') - 0.2 }); W.focus(-68, 0, 30); W.cam(cam, [k(0, [-61, 2.4, 16], [-68, 2.0, -4], 44), k(sc.dur, [-61.5, 2.3, 14], [-68, 2.0, -4], 40)], lt); },
    overlay(ctx, lt) { label(ctx, lt, 'PULAU RODRIGUES', '± 4.800 km dari Krakatau'); } });
  sc3({ id: 'empatjam', text: 'Suaranya nyampe ke sana kira-kira *empat jam* kemudian.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.erupt({ k: 1, ash: 0.3 }); W.focus(0, -250, 120); W.cam(cam, [k(0, [-50, 8, 60], V, 44), k(sc.dur, [-46, 9, 40], V, 44)], lt); },
    overlay(ctx, lt) { root.C3D.card(ctx, lt, [['Jarak', '4.800 km'], ['Kecepatan suara', '± 1.200 km/jam'], ['Waktu tempuh', '± 4 JAM']], { title: 'SELAMA ITU SUARANYA JALAN', y0: 330 }); } });
  sc3({ id: 'kapal', text: 'Kapal yang lewat sekitar 60 kilometer dari sana? Gendang telinga lebih dari setengah awaknya *pecah*.', say: 'Kapal yang lewat sekitar enam puluh kilometer dari sana? Gendang telinga lebih dari setengah awaknya pecah.',
    world(W, lt, tg, sc, cam) { const p = lt > sc.wt('pecah') - 0.3; W.time('sepia'); W.erupt({ k: 1, ash: 0.25, shake: p ? 0.5 : 0 }); crew(W, { expr: p ? 'scream' : 'worried', armL: p ? 2.1 : 0.4, armR: p ? 2.1 : 0.4, lookY: 0.3, sweat: p ? 1 : 0 }); W.focus(boat[0], boat[1], 20); W.cam(cam, [k(0, [boat[0] + 6.5, 2.2, boat[1] + 4], [boat[0], 1.0, boat[1]], 46), k(sc.dur, [boat[0] + 5.5, 2.0, boat[1] + 3.2], [boat[0], 1.1, boat[1]], 42)], lt); } });
  sc3({ id: 'bukan', text: 'Bukan kena ledakannya. Cuma kena *suaranya*.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.erupt({ k: 1, ash: 0.3 }); crew(W, { expr: 'cry', armL: 2.1, armR: 2.1, sweat: 1 }); W.focus(boat[0], boat[1], 20); W.cam(cam, [k(0, [boat[0] - 3, 1.6, boat[1] + 3.2], [boat[0], 1.2, boat[1]], 46), k(sc.dur, [boat[0] - 2.6, 1.6, boat[1] + 2.8], [boat[0], 1.2, boat[1]], 44)], lt); } });
  sc3({ id: 'batavia', text: 'Di Batavia, alias Jakarta, 160 kilometer jauhnya, tekanan udaranya *melonjak*. Hitungannya, sekitar 172 desibel.', say: 'Di Batavia, alias Jakarta, seratus enam puluh kilometer jauhnya, tekanan udaranya melonjak. Hitungannya, sekitar seratus tujuh puluh dua desibel.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.erupt({ k: 1, ash: 0.35 }); W.focus(0, -250, 120); W.cam(cam, [k(0, [60, 50, 40], V, 46), k(sc.dur, [50, 44, 10], V, 46)], lt); },
    overlay(ctx, lt, sc) { label(ctx, lt, 'BATAVIA (160 km)', '± 172 desibel'); } });
  sc3({ id: 'knalpot', text: 'Knalpot brong? Sekitar 100 desibel. Jauh banget. *Nggak level*.', say: 'Knalpot brong? Sekitar seratus desibel. Jauh banget. Nggak level.',
    world(W, lt, tg, sc, cam) { today(W, lt, tg); W.focus(-90, -20, 25); W.cam(cam, [k(0, [-83, 3.4, -33], [-90, 1.8, -24], 46), k(sc.dur, [-83.5, 3.3, -32], [-90, 1.8, -24], 42)], lt); },
    overlay(ctx, lt) { root.C3D.card(ctx, lt, [['Knalpot brong', '± 100 dB', 0.58, '#5fb8e8'], ['Krakatau (160 km)', '± 172 dB', 1, '#ff6a3a']], { title: 'ADU BERISIK', y0: 330 }); } });
  sc3({ id: 'gila', text: 'Tapi tunggu. Ini yang paling *gila*.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.erupt({ k: 1, ash: 0.3 }); W.focus(0, -300, 120); W.cam(cam, [k(0, [0, 6, -150], [0, 70, -330], 50), k(sc.dur, [0, 5, -140], [0, 80, -330], 52)], lt); } });
  sc3({ id: 'keliling', text: 'Gelombang tekanannya *muter keliling bumi*. Bolak-balik.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.erupt({ k: 1, boom: clamp(lt / sc.dur * 0.8), ash: 0.1 }); W.focus(0, -250, 150); W.cam(cam, [k(0, [60, 150, -110], [0, 0, -300], 52), k(sc.dur, [70, 200, -40], [0, 0, -280], 54)], lt); } });
  sc3({ id: 'tujuh', text: 'Alat ukur di seluruh dunia nyatet gelombang itu lewat sampai *tujuh kali*. Selama lima hari.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.erupt({ k: 1, ash: 0.4 }); W.focus(0, -250, 150); W.cam(cam, [k(0, [-40, 20, 40], V, 46), k(sc.dur, [-36, 22, 20], V, 46)], lt); },
    overlay(ctx, lt) { globe(ctx, lt, 7); } });
  sc3({ id: 'tsunami', text: 'Dan di sekitar selat, yang dateng bukan cuma suara. Tsunami setinggi puluhan meter *nyapu* pantai.',
    world(W, lt, tg, sc, cam) { const w = clamp((lt - 0.3) / (sc.wt('nyapu') + 0.4)), s2 = clamp((lt - sc.wt('nyapu')) / 1.5); W.erupt({ k: 1, ash: 0.3 }); W.wave(w * 0.92); W.surge(s2 * 4.5); past(W, lt, tg, { run: sc.wt('tsunami') }); W.focus(-50, 0, 60); W.cam(cam, [k(0, [-56, 6, 42], [0, 4, -90], 46), k(sc.dur, [-60, 8, 50], [0, 5, -70], 46)], lt); } });
  sc3({ id: 'korban', text: 'Lebih dari 36 ribu orang *meninggal*.', say: 'Lebih dari tiga puluh enam ribu orang meninggal.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.erupt({ k: 0.6, ash: 0.7 }); W.surge(2.5); W.focus(-80, 0, 80); W.cam(cam, [k(0, [-30, 30, 80], [-90, 0, -20], 46), k(sc.dur, [-36, 34, 90], [-90, 0, -20], 46)], lt); } });
  sc3({ id: 'langit', text: 'Abunya naik ke langit. Matahari terbenam di seluruh dunia jadi *merah* berbulan-bulan.',
    world(W, lt, tg, sc, cam) { W.time('sore'); W.preset('ketapang', lt, tg); W.focus(0, 0, 100); W.cam(cam, [k(0, [-70, 6, 40], [10, 20, -200], 46), k(sc.dur, [-66, 8, 30], [10, 26, -200], 46)], lt); } });
  sc3({ id: 'anak', text: 'Dan sekarang? Dari bekas kalderanya lahir gunung baru: *Anak Krakatau*. Masih aktif.',
    world(W, lt, tg, sc, cam) { today(W, lt, tg); W.erupt({ k: 0.15 }); W.focus(0, -300, 100); W.cam(cam, [k(0, [-24, 10, -210], V, 46), k(sc.dur, [-14, 12, -228], V, 44)], lt); } });
  sc3({ id: 'punch', text: 'Jadi kalau nanti kamu nyebrang Merak–Bakauheni, coba liat ke arah sana. Itu *anaknya*. Masih mau bilang knalpot tetangga berisik?',
    world(W, lt, tg, sc, cam) { today(W, lt, tg); const f = W.ferry(1, tg).position; W.preset('dek', lt, tg, 1); W.focus(f.x, f.z, 40); W.cam(cam, [k(0, [f.x + 3, 6.2, f.z + 9], [f.x, 6.4, f.z], 44), k(sc.dur, [f.x + 10, 16, f.z + 34], [f.x - 4, 10, f.z - 120], 46)], lt); } });

  S.sfx = [{ scene: 'hook', word: 'berisik', type: 'boing', gain: 0.4 }, { scene: 'suara', at: 0, type: 'rumble', dur: 3, gain: 0.6 }, { scene: 'meledak', word: 'meledak', type: 'rumble', dur: 3.5, gain: 0.9 }, { scene: 'rodrigues', word: 'meriam', type: 'thump', gain: 0.7 }, { scene: 'kapal', word: 'pecah', type: 'thump', gain: 0.6 }, { scene: 'knalpot', word: 'nggak', type: 'pop' }, { scene: 'keliling', at: 0, type: 'swell', dur: 3, gain: 0.5 }, { scene: 'tujuh', word: 'tujuh', type: 'chime', gain: 0.5 }, { scene: 'tsunami', word: 'nyapu', type: 'waves', dur: 5, gain: 0.8 }];
  S.music.mood = { hook: 'light', suara: 'tense', sabang: 'light', selat: 'light', gunung: 'tense', meledak: 'tense', rodrigues: 'tense', empatjam: 'calm', kapal: 'tense', bukan: 'tense', batavia: 'tense', knalpot: 'light', gila: 'tense', keliling: 'tense', tujuh: 'calm', tsunami: 'tense', korban: 'calm', langit: 'calm', anak: 'light', punch: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
