FACTS = """ * Facts: Masjid Wal Adhuna, Muara Baru (North Jakarta), built 1996 for port workers; from the 2000s it was gradually
 * flooded by the sea (rob); after the coastal sea wall (tanggul) was built the mosque was left outside it, in the water,
 * abandoned (residents: since ~2012). Main cause: land subsidence — DSDA DKI 2023 GPS monitoring: Muara Baru up to ~10 cm/yr
 * (Jakarta average ~4 cm/yr; older studies 20–25 cm/yr in parts of the north), driven mostly by groundwater extraction
 * (deep wells for homes, hotels, factories, malls) plus building load; global mean sea-level rise ≈ 3.7–4 mm/yr → land
 * sinks ~25× faster. Parts of North Jakarta lie below sea level; subsidence was one reason cited for moving the capital
 * (IKN). Proposed giant sea wall (NCICD / Giant Sea Wall): costs estimated in the hundreds of trillions of rupiah.
 * Sources: Kumparan (Masjid Wal Adhuna), DSDA DKI Jakarta 2023/2026, CNBC Indonesia 2024, CNN Indonesia 2022, IPCC AR6."""
OPTS = "{}"
POST = """{ tags: ['#jakartatenggelam', '#muarabaru', '#penurunantanah', '#faktaunik', '#jakarta'],
      caption: 'Masjid ini nggak pernah pindah… tapi sekarang ada di tengah laut Jakarta 😳🕌\\n\\nBukan cuma air laut naik. Tanahnya yang turun, sampai 10 cm setahun.\\n\\nDi rumah kamu pake PAM atau sumur bor? Jujur di komen 👇\\n\\n#jakartatenggelam #muarabaru #penurunantanah #faktaunik #jakarta #kisahnyata #animasi #edukasi #reels' }"""
HELPERS = r"""
  // ---- house overlay style: Glass (src/packs/c3d.js) ----
  const KEEP = ['DBD', 'IKN', 'TIME100', 'UGM', 'ORI', 'NICA', 'RRI', 'CM', 'mm', 'Rp', 'Wolbachia'];
  const sentence = (t) => (t === t.toUpperCase() && /[A-Z]{3}/.test(t)) ? t.toLowerCase().replace(/^\S/, (m) => m.toUpperCase()).split(' ').map((w) => { const k = KEEP.find((q) => q.toLowerCase() === w.replace(/[^a-z0-9]/gi, '').toLowerCase()); return k ? w.replace(new RegExp(k, 'i'), k) : w; }).join(' ') : t;
  const ACC = (c) => ({ '#ffd23f': 'gold', '#ff6a6a': 'red', '#ff6b6b': 'red', '#ff3a4a': 'red', '#ff4a4a': 'red', '#6ab8f2': 'blue', '#4ab8f2': 'blue', '#7ad87a': 'green', '#ff9a5a': 'gold', '#e83a8a': 'pink' }[c] || c || 'gold');
  const tag = (ctx, x, y, t, c = '#ffd23f', a = 1) => root.C3D.tag(ctx, x, y, sentence(t), ACC(c), a);
  const panel = (ctx, a, x, y, w, h) => root.C3D.panel(ctx, x, y, w, h, { a });
  const label = (ctx, lt, t1, t2, k) => root.C3D.label(ctx, lt, t1, t2, { kicker: k });
  const ease = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
  const MQ = { x: -24, z: -68 }, TG = { x: -30, z: -55.8, h: 4.2 }, WL = -1.2;
  const now = (W, lt, tg, ps = [], o = {}) => { W.era('now'); if (o.rob != null) W.rob(o.rob); W.preset('muara', lt, tg); for (const [n, op] of ps) W.preset(n, lt, tg, op || {}); };
  const fitFont = (ctx, t, w, sz) => { ctx.font = `800 ${sz}px Inter, sans-serif`; while (sz > 30 && ctx.measureText(t).width > w) { sz -= 2; ctx.font = `800 ${sz}px Inter, sans-serif`; } return sz; };
  const txt = (ctx, t, x, y, sz, col = '#fff', al = 'center') => { ctx.font = `800 ${sz}px Inter, sans-serif`; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.lineWidth = 8; ctx.strokeStyle = '#14141a'; ctx.strokeText(t, x, y); ctx.fillStyle = col; ctx.fillText(t, x, y); };
  // cross-section: sea on the left at a fixed level, land block on the right sinking by `d` px; houses on top; optional pipes + aquifer
  const section = (ctx, a, d, o = {}) => { if (a <= 0) return; ctx.save(); panel(ctx, a, 110, 240, 860, 520); ctx.globalAlpha = a; ctx.save(); ctx.beginPath(); ctx.roundRect(126, 256, 828, 488, 26); ctx.clip();
    const sea = 470; ctx.fillStyle = '#8ac8f0'; ctx.fillRect(126, 256, 828, 488); ctx.fillStyle = '#2a7ab8'; ctx.fillRect(126, sea, 330, 300);
    const top = 430 + d; ctx.fillStyle = '#8a6a44'; ctx.fillRect(456, top, 500, 400); ctx.fillStyle = '#6a8a3a'; ctx.fillRect(456, top, 500, 14);
    if (o.aquifer) { ctx.fillStyle = `rgba(90,170,230,${0.55 * (1 - (o.drain || 0))})`; ctx.fillRect(456, top + 150, 500, 90); txt(ctx, 'AIR TANAH', 706, top + 195, 32, '#e8f6ff'); }
    for (let i = 0; i < 4; i++) { const x = 500 + i * 110; ctx.fillStyle = ['#f2e4c8', '#d8e8d8', '#f0d0c0', '#e0e0f0'][i]; ctx.fillRect(x, top - 60, 80, 60); ctx.fillStyle = '#c8603a'; ctx.beginPath(); ctx.moveTo(x - 8, top - 60); ctx.lineTo(x + 40, top - 92); ctx.lineTo(x + 88, top - 60); ctx.fill();
      if (o.pipes) { ctx.strokeStyle = '#e8e8e8'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x + 40, top); ctx.lineTo(x + 40, top + 190); ctx.stroke(); const fl = ((o.t || 0) * 1.5 + i * 0.3) % 1; ctx.fillStyle = '#4ab8f2'; ctx.beginPath(); ctx.arc(x + 40, top + 190 - fl * 190, 9, 0, Math.PI * 2); ctx.fill(); } }
    if (o.tower) { const tx = 880; ctx.fillStyle = '#a8c0d8'; ctx.fillRect(tx - 40, top - 230, 70, 230); ctx.fillStyle = '#5a7a9a'; for (let r = 0; r < 9; r++) for (let c = 0; c < 3; c++) ctx.fillRect(tx - 32 + c * 22, top - 220 + r * 24, 14, 14); }
    if (o.ruler) { ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 6; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(456, 430); ctx.lineTo(956, 430); ctx.stroke(); ctx.setLineDash([]); }
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(126, sea); ctx.lineTo(456, sea); ctx.stroke(); ctx.restore(); ctx.restore(); };
"""
W = {}; O = {}
W['hook'] = "now(W, lt, tg); W.focus(MQ.x, MQ.z, 30); W.cam(cam, [k(0, [MQ.x + 12, 0.5, MQ.z + 9.5], [MQ.x, 1.4, MQ.z], 46), k(sc.dur, [MQ.x + 10, 0.4, MQ.z + 8.2], [MQ.x, 1.6, MQ.z], 44)], lt);"
W['mana'] = "now(W, lt, tg); W.focus(-20, -55, 60); W.cam(cam, [k(0, [-12, 12, -96], [-20, 3, -46], 50), k(sc.dur, [-8, 16, -100], [-18, 4, -40], 50)], lt);"
O['mana'] = "label(ctx, lt - 0.6, 'Muara Baru', 'Jakarta Utara', 'LOKASI');"
W['dulu'] = "W.era('now'); W.past(true); W.preset('jamaah', lt, tg); W.focus(MQ.x, MQ.z, 30); W.cam(cam, [k(0, [MQ.x + 11, 2.4, MQ.z + 12], [MQ.x, 3.0, MQ.z], 46), k(sc.dur, [MQ.x + 9, 2.2, MQ.z + 10], [MQ.x, 3.0, MQ.z], 44)], lt);"
O['dulu'] = "label(ctx, lt - 0.2, '1996', 'Masjid buat pekerja pelabuhan', 'DULU');"
W['rob'] = "const r = -0.2 + clamp((lt - 0.5) / (sc.dur - 1)) * 0.75; now(W, lt, tg, [], { rob: r }); W.focus(-28, -45, 25); W.cam(cam, [k(0, [-11.5, 1.6, -45.0], [-24, 0.9, -45.4], 50), k(sc.dur, [-12.5, 1.5, -45.2], [-24, 0.9, -45.4], 46)], lt);"
O['rob'] = "tag(ctx, 540, 300, 'BANJIR ROB', '#6ab8f2', ease((lt - sc.wt('rob') + 0.1) / 0.35));"
W['tanggul'] = "now(W, lt, tg, [['diTanggul', { expr: lt > sc.wt('luar') - 0.2 ? 'shock' : 'calm' }]]); W.focus(-24, -60, 25); W.cam(cam, [k(0, [-24.6, 6.6, -50.8], [-24, 1.2, -68], 50), k(sc.dur, [-24.4, 6.3, -51.8], [-24, 1.2, -68], 46)], lt);"
O['tanggul'] = "tag(ctx, 540, 300, 'TANGGUL', '#ffd23f', ease((lt - sc.wt('tanggul') + 0.1) / 0.35));"
W['tebak'] = "now(W, lt, tg); W.focus(MQ.x, MQ.z, 40); W.cam(cam, [k(0, [MQ.x - 16, 3.2, MQ.z - 8], [MQ.x, 1.6, MQ.z + 4], 46), k(sc.dur, [MQ.x - 13, 2.6, MQ.z - 10], [MQ.x, 1.6, MQ.z + 4], 44)], lt);"
O['tebak'] = "tag(ctx, 540, 300, 'AIR LAUT NAIK?', '#6ab8f2', ease((lt - sc.wt('laut') + 0.1) / 0.35)); tag(ctx, 540, 400, 'BUKAN ITU DOANG', '#ff6a6a', ease((lt - sc.wt('Bukan') + 0.1) / 0.35));"
W['turun'] = "now(W, lt, tg); W.focus(-20, -40, 40); W.cam(cam, [k(0, [-8, 18, -22], [-26, 0, -48], 50), k(sc.dur, [-9, 15, -26], [-26, 0, -48], 50)], lt);"
O['turun'] = "const d = ease((lt - sc.wt('turun') + 0.2) / 2.2) * 70; section(ctx, ease(lt / 0.35), d, { ruler: true }); tag(ctx, 706, 820, '± 10 CM / TAHUN', '#ffd23f', ease((lt - sc.wt('sepuluh') + 0.1) / 0.35));"
W['banding'] = "now(W, lt, tg, [['diTanggul']]); W.focus(-24, -58, 30); W.cam(cam, [k(0, [-14, 3.0, -62], [-30, 3.4, -55.8], 48), k(sc.dur, [-15, 2.8, -63], [-30, 3.4, -55.8], 46)], lt);"
O['banding'] = "const a = ease(lt / 0.35); panel(ctx, a, 110, 240, 860, 560); ctx.save(); ctx.globalAlpha = a; const g1 = ease((lt - 0.3) / 0.8), g2 = ease((lt - sc.wt('Tanahnya') + 0.1) / 1.0); txt(ctx, 'LAUT NAIK', 330, 310, 40, '#8ad0ff'); txt(ctx, 'TANAH TURUN', 750, 310, 40, '#ffb07a'); ctx.fillStyle = '#4ab8f2'; ctx.fillRect(290, 700 - 16 * g1, 80, 16 * g1); ctx.fillStyle = '#e8823a'; ctx.fillRect(710, 700 - 330 * g2, 80, 330 * g2); txt(ctx, '± 4 mm', 330, 740, 40, '#8ad0ff'); if (g2 > 0.05) txt(ctx, '± 100 mm', 750, 740, 40, '#ffb07a'); ctx.restore(); tag(ctx, 540, 870, '25× LEBIH CEPET', '#ff6a6a', ease((lt - sc.wt('cepet') + 0.1) / 0.35));"
W['kenapa'] = "now(W, lt, tg, [['mandi', { expr: 'calm' }]]); W.focus(-18, -44, 15); W.cam(cam, [k(0, [-14.6, 1.6, -41.6], [-18.0, 1.15, -43.5], 50), k(sc.dur, [-14.9, 1.55, -41.9], [-18.0, 1.15, -43.5], 46)], lt);"
O['kenapa'] = "tag(ctx, 540, 300, 'SUMUR BOR', '#6ab8f2', ease((lt - sc.wt('nyedot') + 0.1) / 0.35));"
W['sumur'] = "now(W, lt, tg); W.focus(-10, -30, 60); W.cam(cam, [k(0, [-14, 2.0, -40], [6, 20, 10], 56), k(sc.dur, [-14, 2.0, -38], [6, 24, 10], 56)], lt);"
O['sumur'] = "section(ctx, ease(lt / 0.35), 0, { pipes: true, aquifer: true, tower: true, t: lt, drain: clamp((lt - 1) / 4) }); ['Rumah', 'hotel', 'pabrik', 'mal'].forEach((w, i) => tag(ctx, 250 + i * 195, 830, w.toUpperCase(), '#ffd23f', ease((lt - sc.wt(w) + 0.1) / 0.3)));"
W['spons'] = "now(W, lt, tg); W.focus(-20, -40, 40); W.cam(cam, [k(0, [-6, 9, -30], [-26, 0, -46], 50), k(sc.dur, [-7, 8, -32], [-26, 0, -46], 48)], lt);"
O['spons'] = "const a = ease(lt / 0.35); panel(ctx, a, 190, 260, 700, 480); ctx.save(); ctx.globalAlpha = a; const sq = ease((lt - sc.wt('disedot') + 0.1) / 0.8), h = 260 - sq * 130, y0 = 640; ctx.fillStyle = '#f2d24a'; ctx.beginPath(); ctx.roundRect(330, y0 - h, 420, h, 30); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#14141a'; ctx.stroke(); ctx.fillStyle = 'rgba(180,140,40,.7)'; for (let i = 0; i < 26; i++) { const px = 360 + (i * 67) % 360, py = y0 - h + 20 + ((i * 41) % Math.max(20, h - 40)); ctx.beginPath(); ctx.ellipse(px, py, 14, 10 * (1 - sq * 0.6), 0, 0, Math.PI * 2); ctx.fill(); } for (let i = 0; i < 6 * sq; i++) { ctx.fillStyle = '#4ab8f2'; ctx.beginPath(); ctx.arc(360 + i * 66, y0 + 20 + ((lt * 200 + i * 40) % 80), 10, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); tag(ctx, 540, 810, 'AIR DISEDOT → TANAH KEMPES', '#ffd23f', ease((lt - sc.wt('kempes') + 0.1) / 0.35));"
W['berat'] = "now(W, lt, tg); W.focus(0, 20, 60); W.cam(cam, [k(0, [0, 13, -34], [22, 40, 40], 58), k(sc.dur, [0, 12, -31], [22, 44, 40], 58)], lt);"
O['berat'] = "section(ctx, ease(lt / 0.35), ease((lt - sc.wt('Ambles') + 0.2) / 0.6) * 60, { tower: true }); const a = ease((lt - 0.3) / 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#ff5a6a'; for (let i = 0; i < 3; i++) { const x = 600 + i * 120, y = 280 + Math.sin(lt * 6 + i) * 6; ctx.fillRect(x - 10, y, 20, 40); ctx.beginPath(); ctx.moveTo(x - 26, y + 40); ctx.lineTo(x + 26, y + 40); ctx.lineTo(x, y + 72); ctx.fill(); } ctx.restore(); } tag(ctx, 540, 830, 'AMBLES', '#ff6a6a', ease((lt - sc.wt('Ambles') + 0.1) / 0.3));"
W['lantai'] = "now(W, lt, tg, [['lantai', { ownExpr: lt > sc.wt('mampu') ? 'cry' : 'worried' }]]); W.focus(-22, -46, 15); W.cam(cam, [k(0, [-19.0, 1.5, -42.6], [-22.0, 0.6, -47.2], 50), k(sc.dur, [-19.3, 1.45, -43.0], [-22.0, 0.6, -47.2], 46)], lt);"
O['lantai'] = "tag(ctx, 540, 300, 'LANTAI DITINGGIIN', '#ffd23f', ease((lt - 0.3) / 0.35)); tag(ctx, 540, 400, 'PINTU < JALAN', '#ff6a6a', ease((lt - sc.wt('jalan') + 0.1) / 0.35));"
W['kamu'] = "now(W, lt, tg, [['mandi', { expr: lt > sc.wt('nyumbang') - 0.3 ? 'shock' : 'smile' }]]); W.focus(-18, -44, 15); W.cam(cam, [k(0, [-16.0, 1.6, -42.3], [-18.2, 1.25, -43.4], 40), k(sc.dur, [-16.3, 1.55, -42.5], [-18.2, 1.25, -43.4], 36)], lt);"
O['kamu'] = "tag(ctx, 540, 300, 'KAMU JUGA IKUT NYUMBANG', '#ff6a6a', ease((lt - sc.wt('nyumbang') + 0.1) / 0.35));"
W['bawah'] = "now(W, lt, tg, [], { rob: 0.35 }); W.focus(-20, -45, 50); W.cam(cam, [k(0, [-40, 9, -70], [-24, 0, -42], 50), k(sc.dur, [-36, 8, -72], [-22, 0, -42], 50)], lt);"
O['bawah'] = "tag(ctx, 540, 300, 'DI BAWAH PERMUKAAN LAUT', '#6ab8f2', ease((lt - sc.wt('bawah') + 0.1) / 0.35)); tag(ctx, 540, 400, 'IBU KOTA → IKN', '#ffd23f', ease((lt - sc.wt('dipindah') + 0.1) / 0.35));"
W['tanggul2'] = "now(W, lt, tg); W.focus(-30, -56, 40); W.cam(cam, [k(0, [-52, 1.0, -64], [-24, 3.0, -55.8], 50), k(sc.dur, [-50, 1.4, -66], [-22, 3.0, -55.8], 48)], lt);"
O['tanggul2'] = "tag(ctx, 540, 300, 'TANGGUL LAUT RAKSASA', '#ffd23f', ease((lt - sc.wt('Tanggul') + 0.1) / 0.35)); tag(ctx, 540, 400, 'RATUSAN TRILIUN', '#ff6a6a', ease((lt - sc.wt('ratusan') + 0.1) / 0.35));"
W['punch'] = "now(W, lt, tg); W.focus(-24, -55, 40); W.cam(cam, [k(0, [MQ.x + 6, 0.6, MQ.z - 6], [MQ.x, 1.8, MQ.z], 46), k(sc.dur, [MQ.x + 2, 9, MQ.z - 20], [-24, 0, -42], 50)], lt);"
O['punch'] = "tag(ctx, 540, 300, 'ANTREAN KEBERAPA?', '#ff6a6a', ease((lt - sc.wt('keberapa') + 0.1) / 0.35));"
W['komen'] = "now(W, lt, tg, [], { rob: 0.4 }); W.focus(-28, -45, 25); W.cam(cam, [k(0, [-13, 2.4, -45.2], [-26, 0.8, -44.0], 50), k(sc.dur, [-12, 3.4, -45.2], [-26, 0.8, -44.0], 50)], lt);"
WORLD = W; OVER = O
SFX = """[{ scene: 'hook', at: 0, type: 'waves', dur: 5, gain: 0.45 }, { scene: 'hook', word: 'laut', type: 'thump', gain: 0.7 }, { scene: 'mana', word: 'Jakarta', type: 'whoosh', gain: 0.4 }, { scene: 'dulu', word: 'darat', type: 'chime', gain: 0.4 }, { scene: 'rob', word: 'rob', type: 'pour', gain: 0.5 }, { scene: 'tanggul', word: 'luar', type: 'thump', gain: 0.6 },
    { scene: 'tebak', word: 'Bukan', type: 'scratch', gain: 0.5 }, { scene: 'turun', word: 'turun', type: 'slideDown', gain: 0.6 }, { scene: 'banding', word: 'cepet', type: 'thump', gain: 0.7 }, { scene: 'kenapa', word: 'kaki', type: 'pop', gain: 0.5 }, { scene: 'sumur', word: 'Rumah', type: 'pop', gain: 0.4 }, { scene: 'sumur', word: 'hotel', type: 'pop', gain: 0.4 }, { scene: 'sumur', word: 'pabrik', type: 'pop', gain: 0.4 }, { scene: 'sumur', word: 'mal', type: 'pop', gain: 0.4 },
    { scene: 'spons', word: 'kempes', type: 'slideDown', gain: 0.5 }, { scene: 'berat', word: 'Ambles', type: 'rumble', dur: 1.5, gain: 0.6 }, { scene: 'lantai', word: 'jalan', type: 'thump', gain: 0.5 }, { scene: 'kamu', word: 'nyumbang', type: 'boing', gain: 0.6 }, { scene: 'bawah', word: 'dipindah', type: 'whoosh', gain: 0.4 }, { scene: 'tanggul2', word: 'ratusan', type: 'thump', gain: 0.6 }, { scene: 'punch', word: 'keberapa', type: 'thump', gain: 0.7 }]"""
MOOD = "{ hook: 'tense', mana: 'tense', dulu: 'calm', rob: 'tense', tanggul: 'tense', tebak: 'tense', turun: 'tense', banding: 'tense', kenapa: 'calm', sumur: 'calm', spons: 'light', berat: 'tense', lantai: 'tense', kamu: 'light', bawah: 'tense', tanggul2: 'tense', punch: 'tense', komen: 'light' }"
