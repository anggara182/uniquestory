/* =========================================================================
 * stories/tempe-id.js — "Tempe Asli Kita, Kedelainya Amerika" (3D, ~90 s) · set desa (sunda) + opts.tempe
 * Facts: Indonesia imports ~90 % of the soybeans it uses (BPS 2024: 2.68 Mt imported, ~2.38 Mt from the USA; domestic
 * production covers <10 % of tahu/tempe industry needs). Tempe is first written down in Serat Centhini (Javanese, c. 1814).
 * Tempe = boiled soybeans fermented with Rhizopus mould (ragi tempe), wrapped and left ~2 days; the white mycelium binds
 * the beans into a block. Soy is a subtropical crop: Indonesian yields ~1.5 t/ha vs >3 t/ha in the US/Brazil; farmers
 * earn more from rice/maize and local soy loses on price. Jan 1–3 2021: tahu-tempe makers (Gakoptindo/Puskopti, Jakarta
 * and beyond) stopped production over the soy price spike; tahu/tempe vanished from markets and gorengan carts. Makers
 * prefer US soy for bigger, uniform beans. Sukarno: "Kita bukan bangsa tempe" (not a weak nation).
 * Sources: BPS via Kontan/Databoks (2024–25), CNBC Indonesia (2026), Antara, detik/Kompas TV (Jan 2021), IPB (M. Astawan).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'tempe-id', lang: 'id', title: 'Tempe Asli Kita, Kedelainya Amerika',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['tempe-id'],
    world3d: { set: 'desa', res: 0.667, bloom: 0.32, opts: { style: 'sunda', tempe: true } },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#tempe', '#kedelai', '#faktaunik', '#kulinerindonesia', '#ekonomi'],
      caption: 'Tempe makanan asli kita… tapi 90% kedelainya impor, kebanyakan dari Amerika 😳\n\nTahun 2021 tempe sempet ilang dari pasar gara-gara ini.\n\nFollow untuk fakta unik lainnya 👀\n\n#tempe #kedelai #faktaunik #kulinerindonesia #ekonomi #kisahnyata #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.bright }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const P = { x: 7, z: -19.5 };
  const at = (dx, y, dz) => [P.x + dx, y, P.z + dz];
  const GR = at(-4.8, 1.45, 9.0);   // gorengan cart
  const now = (W, lt, tg, o = {}) => { W.time('day'); W.preset('kampung', lt, tg); W.preset('tempe', lt, tg, o); W.focus(P.x - 2, P.z + 2, 26); };
  const old = (W, lt, tg, o = {}) => { W.time('sepia'); W.preset('kampung', lt, tg); W.preset('tempe', lt, tg, o); W.focus(P.x - 2, P.z, 26); };
  const card = (rows, title) => (ctx, lt) => root.C3D.card(ctx, lt, rows, { title, y0: 330 });
  const label = (ctx, lt, t1, t2) => { const a = clamp(lt / 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(24,52,30,.86)'; ctx.beginPath(); ctx.roundRect(130, 300, 820, t2 ? 210 : 130, 30); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#f4efe2'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.font = '800 58px Inter, sans-serif'; ctx.lineWidth = 9; ctx.strokeStyle = '#1a1420'; ctx.strokeText(t1, 540, 385); ctx.fillStyle = '#ffd23f'; ctx.fillText(t1, 540, 385); if (t2) { ctx.font = '800 46px Inter, sans-serif'; ctx.strokeText(t2, 540, 465); ctx.fillStyle = '#fff'; ctx.fillText(t2, 540, 465); } ctx.restore(); };
  // map: a ship sailing from the USA to Indonesia along a dotted arc
  const peta = (ctx, lt, u) => { const a = clamp(lt / 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(14,40,70,.9)'; ctx.beginPath(); ctx.roundRect(70, 300, 940, 620, 36); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#f4efe2'; ctx.stroke();
    const land = '#5a9a5a', blob = (pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = land; ctx.fill(); };
    blob([[120, 420], [330, 390], [380, 470], [330, 560], [250, 600], [190, 560], [130, 500]]);              // North America
    blob([[300, 640], [370, 650], [390, 760], [340, 870], [310, 820], [290, 720]]);                            // South America
    blob([[700, 380], [960, 380], [980, 520], [880, 560], [760, 540], [690, 470]]);                            // Asia
    for (const [x, y, w] of [[760, 640, 70], [850, 650, 50], [905, 660, 40], [800, 600, 40], [930, 615, 30]]) { ctx.beginPath(); ctx.ellipse(x, y, w, 14, 0.1, 0, Math.PI * 2); ctx.fillStyle = '#e8b83a'; ctx.fill(); }   // Indonesia
    blob([[880, 760], [980, 750], [990, 860], [900, 870]]);                                                     // Australia
    const A = [280, 500], B = [820, 640], C = [560, 360], bez = (t) => [(1 - t) ** 2 * A[0] + 2 * (1 - t) * t * C[0] + t * t * B[0], (1 - t) ** 2 * A[1] + 2 * (1 - t) * t * C[1] + t * t * B[1]];
    ctx.setLineDash([16, 14]); ctx.lineWidth = 6; ctx.strokeStyle = '#ffd23f'; ctx.beginPath(); for (let t = 0; t <= u; t += 0.02) { const [x, y] = bez(t); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
    const [sx, sy] = bez(u); ctx.font = '64px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🚢', sx, sy + 20);
    ctx.font = '800 44px Inter, sans-serif'; ctx.lineWidth = 8; ctx.strokeStyle = '#1a1420'; ctx.fillStyle = '#fff'; ctx.strokeText('AMERIKA', 250, 470); ctx.fillText('AMERIKA', 250, 470); ctx.strokeText('INDONESIA', 820, 715); ctx.fillStyle = '#ffd23f'; ctx.fillText('INDONESIA', 820, 715);
    ctx.font = '800 40px Inter, sans-serif'; ctx.fillStyle = '#fff'; ctx.strokeText('belasan ribu km', 560, 860); ctx.fillText('belasan ribu km', 560, 860); ctx.restore(); };

  sc3({ id: 'hook', text: 'Kalau Amerika ngambek, tempe goreng di piring kamu bisa *ilang* besok pagi.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { buyerExpr: 'laugh' }); W.cam(cam, [k(0, [GR[0] - 2.7, 2.05, GR[2] + 1.9], [GR[0] + 0.1, 1.45, GR[2] + 0.3], 40), k(sc.dur, [GR[0] - 2.3, 1.95, GR[2] + 1.6], [GR[0] + 0.1, 1.5, GR[2] + 0.3], 36)], lt); } });
  sc3({ id: 'serius', text: 'Serius. Tempe itu makanan asli kita. Tapi kedelainya? *Bukan*.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.cam(cam, [k(0, [0.6, 2.4, P.z + 5.5], at(0.5, 1.1, -0.5), 46), k(sc.dur, [1.0, 2.2, P.z + 4.6], at(0.5, 1.1, -0.8), 44)], lt); } });
  sc3({ id: 'impor', text: 'Sekitar *sembilan puluh persen* kedelai yang kita pakai itu impor.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.cam(cam, [k(0, at(-0.6, 1.4, 6.2), at(-2.3, 0.5, 3.7), 44), k(sc.dur, at(-0.8, 1.3, 5.8), at(-2.3, 0.5, 3.7), 40)], lt); },
    overlay(ctx, lt, p, sc) { const u = clamp((lt - sc.wt('sembilan') + 0.2) / 0.9); root.C3D.card(ctx, lt, [['Impor', '± 90%', 0.9 * u, '#ff5a6a'], ['Hasil petani kita', '± 10%', 0.1 * u, '#7ad87a']], { title: 'KEDELAI DI INDONESIA', y0: 330 }); } });
  sc3({ id: 'amerika', text: 'Dan paling banyak dari mana? *Amerika Serikat*.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.focus(0, 0, 60); W.cam(cam, [k(0, [-30, 26, 40], [4, 0, -10], 46), k(sc.dur, [-26, 22, 34], [4, 0, -10], 46)], lt); },
    overlay(ctx, lt, p, sc) { peta(ctx, lt, clamp((lt - sc.wt('Amerika') + 0.2) / 1.6)); } });
  sc3({ id: 'kapal', text: 'Ditanam di ladang sana, dikapalin belasan ribu kilometer, baru nyampe ke pabrik tempe di *kampung* kamu.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.cam(cam, [k(0, [0.8, 2.0, P.z - 9.5], at(-3.0, 1.2, -5.0), 44), k(sc.dur, [1.0, 1.9, P.z - 8.6], at(-2.8, 1.2, -4.6), 42)], lt); } });
  sc3({ id: 'lucu', text: 'Lucu, kan? Makanan yang sering dibilang murahan… bahan bakunya *impor*.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { ownerSay: 'Kedelainya dari Amerika!', ownerPoint: true }); W.cam(cam, [k(0, [1.2, 1.75, P.z + 0.4], at(-2.6, 1.5, -0.5), 44), k(sc.dur, [1.5, 1.7, P.z + 0.1], at(-2.6, 1.5, -0.5), 42)], lt); } });
  sc3({ id: 'asli', text: 'Padahal tempe beneran asli Jawa. Udah ditulis di naskah *Serat Centhini*, sekitar tahun 1814.',
    world(W, lt, tg, sc, cam) { old(W, lt, tg); W.cam(cam, [k(0, at(-6.0, 2.6, 5.5), at(-0.3, 0.9, 0.4), 46), k(sc.dur, at(-5.2, 2.3, 4.6), at(-0.3, 0.9, 0.4), 44)], lt); },
    overlay(ctx, lt, p, sc) { label(ctx, lt - sc.wt('Serat') + 0.2, 'SERAT CENTHINI', 'naskah Jawa · ± 1814'); } });
  sc3({ id: 'jamur', text: 'Rahasianya? *Jamur*. Kedelai direbus, dikasih ragi, dibungkus, terus didiemin dua hari.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.focus(P.x, P.z - 2, 15); W.cam(cam, [k(0, at(-1.6, 1.85, -6.2), at(1.2, 1.3, -2.4), 44), k(sc.dur, at(-1.3, 1.8, -5.6), at(1.4, 1.4, -2.2), 42)], lt); } });
  sc3({ id: 'putih', text: 'Benang jamur putih itu yang ngiket kedelainya jadi satu *balok*.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.cam(cam, [k(0, at(0.4, 1.5, 0.6), at(2.6, 1.05, 1.6), 44), k(sc.dur, at(0.8, 1.35, 0.8), at(2.6, 0.95, 1.4), 38)], lt); } });
  sc3({ id: 'makan', text: 'Jadi tiap kamu makan tempe… kamu lagi makan *jamur*. Enak, kan?',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { gsSay: 'Mendoan, Neng?', buyerExpr: 'shock' }); W.cam(cam, [k(0, [GR[0] - 1.5, 1.85, GR[2] + 2.7], [GR[0] + 0.2, 1.35, GR[2] + 0.1], 44), k(sc.dur, [GR[0] - 1.3, 1.8, GR[2] + 2.4], [GR[0] + 0.2, 1.35, GR[2] + 0.1], 40)], lt); } });
  sc3({ id: 'kenapa', text: 'Terus kenapa kita nggak tanam kedelai sendiri aja? Nah, ini masalahnya.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.focus(0, -10, 50); W.cam(cam, [k(0, [-34, 18, -48], [2, 0, -14], 46), k(sc.dur, [-30, 15, -44], [2, 0, -14], 46)], lt); } });
  sc3({ id: 'iklim', text: 'Kedelai itu aslinya tanaman daerah *subtropis*. Di sini panennya cuma separuh panen Amerika.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.focus(0, -10, 50); W.cam(cam, [k(0, at(-7.5, 4.0, 7.0), at(0, 1.0, -0.5), 46), k(sc.dur, at(-6.5, 3.4, 6.0), at(0, 1.0, -0.5), 44)], lt); },
    overlay: card([['Indonesia', '± 1,5 ton/hektar', 0.44, '#e8b83a'], ['Amerika', '± 3,4 ton/hektar', 1, '#5fb8e8']], 'HASIL PANEN KEDELAI') });
  sc3({ id: 'petani', text: 'Petani lebih untung nanem padi atau jagung. Kedelai lokal juga kalah *murah* sama yang impor.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.focus(0, -10, 50); W.cam(cam, [k(0, [-22, 14, 16], [2, 0, -8], 46), k(sc.dur, [-19, 12, 13], [2, 0, -8], 44)], lt); } });
  sc3({ id: 'mogok', text: 'Akibatnya? Awal 2021 harga kedelai dunia naik. Perajin tahu tempe *mogok* produksi tiga hari.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { taExpr: 'angry', taSay: 'MOGOK!' }); W.cam(cam, [k(0, at(-1.8, 1.75, -5.6), at(0.4, 1.6, -2.6), 42), k(sc.dur, at(-1.6, 1.7, -5.2), at(0.4, 1.6, -2.6), 40)], lt); },
    overlay(ctx, lt, p, sc) { label(ctx, lt - sc.wt('mogok') + 0.2, '1–3 JANUARI 2021', 'perajin tahu tempe mogok'); } });
  sc3({ id: 'hilang', text: 'Tahu tempe sempet *ilang* dari pasar. Gorengan di warung? Kosong melompong.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { gsSay: 'Tempenya abis…', noBuyers: false, buyerExpr: 'shock' }); W.cam(cam, [k(0, [GR[0] - 2.6, 1.8, GR[2] + 2.0], [GR[0] + 0.1, 1.45, GR[2] + 0.2], 44), k(sc.dur, [GR[0] - 2.3, 1.7, GR[2] + 1.6], [GR[0] + 0.1, 1.45, GR[2] + 0.2], 40)], lt); } });
  sc3({ id: 'gede', text: 'Dan perajinnya sendiri ngaku: kedelai Amerika lebih gede, lebih rata, tempenya lebih *mekar*.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { ownerSay: 'Lebih gede, lebih mekar!', ownerPoint: true }); W.cam(cam, [k(0, [1.0, 1.75, P.z - 1.8], at(-2.6, 1.5, -0.4), 44), k(sc.dur, [1.3, 1.7, P.z - 1.5], at(-2.6, 1.5, -0.4), 42)], lt); } });
  sc3({ id: 'resep', text: 'Jadi tempe itu resepnya kita. Bahannya? *Amerika*.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.cam(cam, [k(0, at(-0.9, 1.15, 5.8), at(-2.3, 0.5, 3.7), 40), k(sc.dur, at(-0.6, 1.05, 5.4), at(-2.3, 0.5, 3.7), 36)], lt); } });
  sc3({ id: 'karno', text: 'Bung Karno dulu pernah bilang: kita ini bukan bangsa *tempe*.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg); W.focus(0, -10, 50); W.cam(cam, [k(0, at(-10, 6, 10), at(0, 1, -1), 46), k(sc.dur, at(-14, 9, 14), at(0, 1, -2), 46)], lt); } });
  sc3({ id: 'punch', text: 'Ironisnya, buat bikin tempe aja kita masih nunggu kiriman. Masih mau ngatain temen kamu *mental tempe*?',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { gsSay: undefined, buyerExpr: 'smug' }); W.cam(cam, [k(0, [GR[0] - 2.3, 1.75, GR[2] + 1.6], [GR[0] + 0.1, 1.5, GR[2] + 0.3], 38), k(sc.dur, [GR[0] - 10, 9, GR[2] + 10], [GR[0] + 4, 1.2, GR[2] - 6], 46)], lt); } });

  S.sfx = [{ scene: 'hook', word: 'ilang', type: 'boing', gain: 0.4 }, { scene: 'serius', word: 'Bukan', type: 'thump', gain: 0.6 }, { scene: 'impor', word: 'sembilan', type: 'chime', gain: 0.5 }, { scene: 'amerika', word: 'Amerika', type: 'swell', dur: 2, gain: 0.5 },
    { scene: 'kapal', at: 0.3, type: 'waves', dur: 3, gain: 0.3 }, { scene: 'lucu', word: 'impor', type: 'pop' }, { scene: 'jamur', word: 'Jamur', type: 'pop' }, { scene: 'putih', word: 'balok', type: 'thump', gain: 0.4 },
    { scene: 'makan', word: 'jamur', type: 'boing', gain: 0.4 }, { scene: 'iklim', word: 'subtropis', type: 'pop' }, { scene: 'mogok', word: 'mogok', type: 'thump', gain: 0.7 }, { scene: 'hilang', word: 'ilang', type: 'slideDown', gain: 0.5 },
    { scene: 'gede', word: 'mekar', type: 'pop' }, { scene: 'resep', word: 'Amerika', type: 'thump', gain: 0.5 }, { scene: 'punch', word: 'mental', type: 'thump', gain: 0.7 }];
  S.music.mood = { hook: 'light', serius: 'light', impor: 'tense', amerika: 'tense', kapal: 'calm', lucu: 'light', asli: 'calm', jamur: 'light', putih: 'calm', makan: 'light', kenapa: 'tense', iklim: 'calm', petani: 'calm', mogok: 'tense', hilang: 'tense', gede: 'light', resep: 'light', karno: 'calm', punch: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
