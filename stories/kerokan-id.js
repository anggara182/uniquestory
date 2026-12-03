/* =========================================================================
 * stories/kerokan-id.js — "Kerokan Bukan Ngeluarin Angin" (3D, ~90 s) · set desa (bugis) + opts.kerok
 * Facts: the red marks of kerokan/gua sha are petechiae/ecchymosis — blood from tiny capillaries pushed out under the
 * skin by repeated scraping, not "wind" leaving the body. "Masuk angin" is a folk concept, not a medical diagnosis
 * (symptoms usually fatigue, lack of sleep, mild viral infection, bloating). Nielsen et al. 2007 (Explore, pilot study,
 * 11 healthy subjects, Essen/Germany): surface microcirculation rose ~4× for the first 7.5 min after gua sha.
 * Kwong et al. 2009 (J Vis Exp, Harvard/MGH): gua sha up-regulated heme oxygenase-1 (an anti-inflammatory, protective
 * enzyme) in several organs of mice. China: gua sha; Vietnam: cạo gió ("scraping wind"). Coin-rubbing marks have been
 * mistaken for child abuse in the US (case reports in paediatric literature); the 2001 Chinese film "Gua Sha"
 * (The Treatment) is about exactly that. Cautions: broken skin, bleeding disorders, blood thinners.
 * Sources: PubMed 17905355 (Nielsen 2007), JoVE 1385 (Kwong 2009), PMC reviews on gua sha.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'kerokan-id', lang: 'id', title: 'Kerokan Bukan Ngeluarin Angin',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['kerokan-id'],
    world3d: { set: 'desa', res: 0.667, bloom: 0.36, opts: { style: 'bugis', kerok: true } },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#kerokan', '#masukangin', '#faktaunik', '#kesehatan', '#budayaindonesia'],
      caption: 'Kata ibu, merahnya itu "anginnya keluar"… padahal yang keluar itu darah kamu 😳\n\nTapi kenapa abis dikerok badan jadi enteng? Sains punya jawabannya.\n\nTim kerokan atau tim koyo? Tulis di komen 👇\n\n#kerokan #masukangin #faktaunik #kesehatan #budayaindonesia #kisahnyata #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.curious }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const P = { x: -8.4, z: -8.2 };
  const at = (dx, y, dz) => [P.x + dx, y, P.z + dz];
  const BACK = at(0, 1.12, -0.2);
  const night = (W, lt, tg, o = {}) => { W.time('night'); W.preset('kampung', lt, tg); W.preset('kerok', lt, tg, o); W.focus(P.x, P.z, 30); };
  const day = (W, lt, tg, o = {}) => { W.time('day'); W.preset('kampung', lt, tg); W.preset('kerok', lt, tg, o); W.focus(P.x + 4, P.z - 6, 35); };
  const card = (rows, title) => (ctx, lt) => root.C3D.card(ctx, lt, rows, { title, y0: 330 });
  const label = (ctx, lt, t1, t2) => { const a = clamp(lt / 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(60,18,24,.86)'; ctx.beginPath(); ctx.roundRect(130, 300, 820, t2 ? 210 : 130, 30); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#f4efe2'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.font = '800 58px Inter, sans-serif'; ctx.lineWidth = 9; ctx.strokeStyle = '#1a1420'; ctx.strokeText(t1, 540, 385); ctx.fillStyle = '#ffd23f'; ctx.fillText(t1, 540, 385); if (t2) { ctx.font = '800 46px Inter, sans-serif'; ctx.strokeText(t2, 540, 465); ctx.fillStyle = '#fff'; ctx.fillText(t2, 540, 465); } ctx.restore(); };
  // zoom lens into the skin: capillaries, then red dots leaking out as the coin passes
  const lens = (ctx, lt, burst) => { const a = clamp(lt / 0.35); if (a <= 0) return; const cx = 540, cy = 640, R = 300; ctx.save(); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.arc(cx, cy, R + 14, 0, Math.PI * 2); ctx.fillStyle = '#f4efe2'; ctx.fill(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    const g = ctx.createRadialGradient(cx, cy - 60, 40, cx, cy, R); g.addColorStop(0, '#ffd9c8'); g.addColorStop(1, '#f0a898'); ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(cx - R, cy - R, R * 2, 70);   // epidermis
    const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
    ctx.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const y0 = cy - 160 + i * 55; ctx.strokeStyle = i % 2 ? '#c8283a' : '#b02030'; ctx.lineWidth = 10 - (i % 3) * 2; ctx.beginPath(); ctx.moveTo(cx - R, y0);
      for (let x = -R; x <= R; x += 30) ctx.lineTo(cx + x, y0 + Math.sin(x * 0.03 + i) * 16); ctx.stroke();
      for (let b = 0; b < 4; b++) { const bx = cx - 220 + b * 140 + h1(i * 9 + b) * 40, by = y0 + Math.sin((bx - cx) * 0.03 + i) * 16; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + 20, by + 22, bx + 10 + h1(b + i) * 30, by + 44); ctx.stroke(); } }
    const n = Math.floor(burst * 140); for (let i = 0; i < n; i++) { const x = cx + (h1(i) - 0.5) * 2 * R * 0.9, y = cy - 200 + h1(i * 3.1) * 380, r = 5 + h1(i * 7.3) * 12; ctx.fillStyle = `rgba(${170 + h1(i) * 50 | 0},20,34,${0.55 + h1(i * 2) * 0.4})`; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
    // the coin edge sweeping across
    const cxn = cx - R + ((lt * 0.9) % 1) * 2 * R; ctx.fillStyle = 'rgba(216,184,96,.95)'; ctx.fillRect(cxn - 18, cy - R, 36, 80); ctx.strokeStyle = '#7a5a20'; ctx.lineWidth = 4; ctx.strokeRect(cxn - 18, cy - R, 36, 80);
    ctx.restore(); ctx.save(); ctx.globalAlpha = a; ctx.lineWidth = 10; ctx.strokeStyle = '#2b2233'; ctx.beginPath(); ctx.arc(cx, cy, R + 8, 0, Math.PI * 2); ctx.stroke();
    ctx.textAlign = 'center'; ctx.font = '800 50px Inter, sans-serif'; ctx.lineWidth = 9; ctx.strokeStyle = '#1a1420'; const t = burst > 0.15 ? 'PEMBULUH KAPILER PECAH' : 'PEMBULUH DARAH KECIL'; ctx.strokeText(t, cx, cy - R - 40); ctx.fillStyle = '#ffd23f'; ctx.fillText(t, cx, cy - R - 40); ctx.restore(); };

  sc3({ id: 'hook', text: 'Punggung kamu merah-merah kayak abis dicakar *macan*… terus kamu bilang, "enak".',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 1, family: false }); W.cam(cam, [k(0, at(3.1, 1.6, 0.5), at(0, 1.3, 0.15), 44), k(sc.dur, at(2.7, 1.5, 0.35), at(0, 1.28, 0.1), 42)], lt); } });
  sc3({ id: 'angin', text: 'Kata ibu kamu, itu *anginnya* yang keluar. Makin merah, makin parah masuk anginnya.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 1, momSay: 'Tuh, anginnya keluar!', momExpr: 'smug' }); W.cam(cam, [k(0, at(2.0, 1.45, -2.2), at(-0.1, 1.15, 0.4), 44), k(sc.dur, at(1.7, 1.4, -1.9), at(-0.1, 1.2, 0.5), 42)], lt); } });
  sc3({ id: 'salah', text: 'Nah. Kalau kamu tanya dokter, jawabannya: itu *bukan angin*.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 1 }); W.cam(cam, [k(0, at(7.5, 2.6, 3.5), at(0, 1.1, -0.5), 46), k(sc.dur, at(5.5, 2.0, 2.4), at(0, 1.1, -0.3), 44)], lt); } });
  sc3({ id: 'darah', text: 'Itu darah. Pembuluh darah super kecil di bawah kulit kamu *pecah*, karena digosok koin berkali-kali.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 0.7 + 0.3 * clamp(lt / sc.dur), family: false }); W.cam(cam, [k(0, at(2.9, 1.5, 0.2), at(0, 1.25, 0.05), 44), k(sc.dur, at(2.6, 1.45, 0.1), at(0, 1.25, 0.0), 42)], lt); },
    overlay(ctx, lt, p, sc) { lens(ctx, lt, clamp((lt - sc.wt('pecah') + 0.2) / 1.6)); } });
  sc3({ id: 'masuk', text: 'Terus "masuk angin"? Di buku kedokteran, penyakit itu… *nggak ada*.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 1 }); W.focus(0, 0, 50); W.cam(cam, [k(0, [10, 7, 12], at(0, 1, 0), 46), k(sc.dur, [8, 5.5, 8], at(0, 1, 0), 46)], lt); },
    overlay(ctx, lt, p, sc) { root.C3D.card(ctx, lt - sc.wt('kedokteran') + 0.2, [['Masuk angin', sc.wt('nggak') - 0.1 < lt ? '❌ NGGAK ADA' : '…'], ['Istilahnya', 'cuma ada di sini 🇮🇩']], { title: 'BUKU KEDOKTERAN', y0: 330 }); } });
  sc3({ id: 'gejala', text: 'Meriang, pegel, kembung? Biasanya kecapekan, kurang tidur, atau *flu* ringan.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 0.3, sweat: 0.7, patExpr: 'calm', scrape: false, family: false }); W.cam(cam, [k(0, at(-1.5, 1.4, 1.6), at(0, 1.3, -0.1), 46), k(sc.dur, at(-1.4, 1.35, 1.4), at(0, 1.3, -0.1), 44)], lt); } });
  sc3({ id: 'enteng', text: 'Tapi tunggu. Kenapa abis dikerok, badan kamu langsung *enteng*?',
    world(W, lt, tg, sc, cam) { const s = clamp((lt - sc.wt('enteng') + 0.3) / 0.6); night(W, lt, tg, { k: 1, scrape: false, patExpr: s > 0.5 ? 'laugh' : 'calm', patArmL: 0.5 + s * 2.4, patArmR: 0.5 + s * 2.4 }); W.cam(cam, [k(0, at(2.6, 1.5, 0.8), at(0, 1.3, -0.2), 44), k(sc.dur, at(2.2, 1.45, 0.6), at(0, 1.3, -0.2), 42)], lt); } });
  sc3({ id: 'studi', text: 'Tahun 2007, peneliti di Jerman ngetes kerokan ke *sebelas* orang.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 1 }); W.focus(0, 0, 60); W.cam(cam, [k(0, [16, 14, 20], at(0, 0, 0), 46), k(sc.dur, [12, 10, 15], at(0, 0.5, 0), 46)], lt); },
    overlay: card([['Tahun', '2007'], ['Tempat', 'Jerman'], ['Peserta', '11 orang sehat']], 'STUDI KEROKAN') });
  sc3({ id: 'empat', text: 'Hasilnya? Aliran darah di kulit yang dikerok naik *empat kali lipat*.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 1, family: false }); W.cam(cam, [k(0, at(3.0, 1.55, -0.9), at(0, 1.3, 0.0), 44), k(sc.dur, at(2.7, 1.5, -0.7), at(0, 1.3, 0.0), 42)], lt); },
    overlay(ctx, lt, p, sc) { const u = clamp((lt - sc.wt('empat')) / 0.8); root.C3D.card(ctx, lt, [['Sebelum dikerok', '1×', 0.25, '#5fb8e8'], ['Sesudah dikerok', u > 0 ? '4×' : '?', 0.25 + 0.75 * u, '#ff5a6a']], { title: 'ALIRAN DARAH KULIT', y0: 330 }); } });
  sc3({ id: 'tikus', text: 'Studi lain di Amerika, pakai tikus: kerokan bikin tubuh ngeluarin *zat anti-radang*.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 1, scrape: false, patExpr: 'smile' }); W.cam(cam, [k(0, at(3.2, 1.8, -2.6), at(0, 1.1, 0), 44), k(sc.dur, at(2.6, 1.6, -2.2), at(0, 1.1, 0), 42)], lt); },
    overlay: card([['Objek', 'tikus 🐭'], ['Hasil', 'zat anti-radang naik', 0.85, '#7ad87a']], 'STUDI 2009') });
  sc3({ id: 'jadi', text: 'Jadi enteng itu bukan karena angin keluar. Kemungkinan darah ngalir lebih kenceng, dan tubuh lagi *ngelawan* radang.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 1, scrape: false, patExpr: 'smile', patArmR: 1.4, momExpr: 'smile' }); const a = -0.5 + lt * 0.06; W.cam(cam, [k(0, [P.x + Math.cos(a) * 3.4, 1.6, P.z + Math.sin(a) * 3.4], at(0, 1.1, 0), 44), k(sc.dur, [P.x + Math.cos(a) * 3.0, 1.5, P.z + Math.sin(a) * 3.0], at(0, 1.1, 0), 44)], 0); } });
  sc3({ id: 'tiongkok', text: 'Dan bukan cuma kita yang begini. Di Tiongkok, namanya *gua sha*.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 0.8, gpSay: 'Di mana-mana sama!', gpExpr: 'laugh' }); W.cam(cam, [k(0, at(2.4, 1.4, -2.8), at(0.1, 1.2, -1.05), 42), k(sc.dur, at(2.0, 1.35, -2.4), at(0.1, 1.2, -1.05), 40)], lt); },
    overlay(ctx, lt, p, sc) { label(ctx, lt - sc.wt('Tiongkok') + 0.2, 'TIONGKOK', '"gua sha" = gosok sampai merah'); } });
  sc3({ id: 'vietnam', text: 'Di Vietnam namanya cao gio. Artinya? *Ngerok angin*. Persis kayak kita.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 1, kidExpr: 'laugh' }); W.cam(cam, [k(0, at(3.4, 1.9, 1.4), at(0.2, 1.05, 0.5), 46), k(sc.dur, at(3.0, 1.8, 1.2), at(0.2, 1.05, 0.5), 44)], lt); },
    overlay(ctx, lt, p, sc) { label(ctx, lt - sc.wt('Vietnam') + 0.2, 'VIETNAM', sc.wt('Artinya') < lt ? '"cạo gió" = ngerok angin' : '"cạo gió"'); } });
  sc3({ id: 'amerika', text: 'Nah, ini gilanya. Di Amerika, bekas kerokan pernah bikin orang tua *dituduh* nyiksa anak.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg, { k: 0, family: false, scrape: false, school: true, walk: clamp(lt / sc.dur) * 0.6, tExpr: 'calm' }); W.cam(cam, [k(0, [4.5, 1.6, -13.5], [1.4, 1.0, -18.5], 44), k(sc.dur, [3.8, 1.5, -14.5], [1.4, 1.0, -18.8], 42)], lt); } });
  sc3({ id: 'guru', text: 'Guru lihat punggung anak merah-merah, langsung lapor. Padahal anaknya cuma… *dikerok* neneknya.',
    world(W, lt, tg, sc, cam) { const s = lt > sc.wt('lihat'); day(W, lt, tg, { k: 0, family: false, scrape: false, school: true, walk: 0.6, tExpr: s ? 'shock' : 'calm', tSay: s ? 'Astaga!' : undefined }); W.cam(cam, [k(0, [2.8, 1.7, -13.2], [1.3, 1.1, -18.6], 44), k(sc.dur, [2.9, 1.6, -14.0], [1.25, 1.15, -19.4], 40)], lt); } });
  sc3({ id: 'film', text: 'Kisah kayak gini sampai dibikin film tahun 2001. Judulnya? *Gua Sha*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg, { k: 0, family: false, scrape: false, school: true, walk: 0.6, tExpr: 'shock' }); W.focus(0, -18, 40); W.cam(cam, [k(0, [8, 6, -6], [1.3, 1.0, -19], 46), k(sc.dur, [6, 4.5, -9], [1.3, 1.0, -19], 44)], lt); },
    overlay(ctx, lt, p, sc) { label(ctx, lt - sc.wt('film') + 0.2, 'FILM "GUA SHA" (2001)', 'kerokan dikira kekerasan anak'); } });
  sc3({ id: 'awas', text: 'Tapi jangan asal kerok. Kulit luka, gampang memar, atau minum obat pengencer darah? *Skip*.',
    world(W, lt, tg, sc, cam) { const s = lt > sc.wt('Skip'); night(W, lt, tg, { k: 0.5, scrape: !s, patExpr: s ? 'shock' : 'calm', patArmR: s ? 2.6 : 0.5, momExpr: s ? 'shock' : 'calm' }); W.cam(cam, [k(0, at(2.2, 1.4, 1.6), at(-0.05, 1.15, 0.2), 44), k(sc.dur, at(1.9, 1.35, 1.3), at(-0.05, 1.15, 0.2), 40)], lt); } });
  sc3({ id: 'punch', text: 'Jadi kalau besok ibu kamu bilang "tuh, anginnya keluar"… yang keluar itu *darah kamu*.',
    world(W, lt, tg, sc, cam) { const s = lt > sc.wt('yang'); night(W, lt, tg, { k: 1, momSay: s ? undefined : 'Tuh, anginnya keluar!', momExpr: s ? 'smug' : 'smile', patExpr: s ? 'shock' : 'calm' }); W.cam(cam, [k(0, at(1.9, 1.4, -2.0), at(-0.1, 1.15, 0.45), 42), k(sc.dur, at(1.6, 1.35, -1.7), at(-0.1, 1.15, 0.3), 38)], lt); } });
  sc3({ id: 'komen', text: 'Tapi kok enak, ya? Tim kerokan atau tim koyo? Tulis di *komen*.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { k: 1, patExpr: 'laugh', gpExpr: 'laugh', kidExpr: 'laugh' }); W.focus(0, 0, 50); W.cam(cam, [k(0, at(2.6, 1.6, 1.2), at(0, 1.1, 0), 44), k(sc.dur, at(12, 8, 10), at(-2, 1, -2), 46)], lt); } });

  S.sfx = [{ scene: 'hook', at: 0, type: 'cicada', dur: 6, gain: 0.35 }, { scene: 'hook', word: 'macan', type: 'thump', gain: 0.5 }, { scene: 'salah', word: 'bukan', type: 'thump', gain: 0.6 }, { scene: 'darah', word: 'pecah', type: 'pops', gain: 0.5 },
    { scene: 'masuk', word: 'nggak', type: 'pop' }, { scene: 'enteng', word: 'enteng', type: 'boing', gain: 0.4 }, { scene: 'studi', word: 'sebelas', type: 'pop' }, { scene: 'empat', word: 'empat', type: 'chime', gain: 0.6 },
    { scene: 'tikus', word: 'zat', type: 'pop' }, { scene: 'vietnam', word: 'Ngerok', type: 'boing', gain: 0.4 }, { scene: 'amerika', word: 'dituduh', type: 'thump', gain: 0.6 }, { scene: 'guru', word: 'lapor', type: 'pop' },
    { scene: 'awas', word: 'Skip', type: 'thump', gain: 0.5 }, { scene: 'punch', word: 'darah', type: 'thump', gain: 0.7 }, { scene: 'komen', at: 0, type: 'cicada', dur: 5, gain: 0.3 }];
  S.music.mood = { hook: 'light', angin: 'light', salah: 'tense', darah: 'tense', masuk: 'tense', gejala: 'calm', enteng: 'light', studi: 'calm', empat: 'light', tikus: 'calm', jadi: 'calm', tiongkok: 'light', vietnam: 'light', amerika: 'tense', guru: 'tense', film: 'calm', awas: 'tense', punch: 'light', komen: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
