/* library entries for packs/storm.js (Roy Sullivan, lightning-id) */
(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  const BG = "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\n";
  add('costar', 'storm', 'awan badai', "D.storm.cloud(ctx, { x: 540, y: 1000, s: 1.3, t, expr: ['neutral', 'smug', 'sneaky', 'laugh', 'angry', 'surprised', 'sleepy'][Math.floor(t) % 7], charge: (t % 2) > 1.5 ? 1 : 0, rain: 0.6 });", [140, 560, 800, 800], 'expr berganti tiap detik; charge = cahaya kuning sebelum menyambar');
  add('costar', 'storm', 'sambaran petir + kilat', "D.storm.park(ctx, { t, ground: 1250, storm: 1, rain: 0.5 });\nD.storm.cloud(ctx, { x: 540, y: 620, s: 0.9, t, expr: 'laugh' });\nconst k = t % 1.5;\nif (k < 0.35) D.storm.bolt(ctx, 540, 700, 540, 1450, { t, alpha: 1 - k / 0.35 });\nif (k < 0.1) D.storm.flash(ctx, 0.8);", [0, 300, 1080, 1400], 'bolt re-jitter 24×/detik; flash di overlay');
  add('rig', 'storm', 'rambut gosong + x-ray', "const o = { robe: '#7f8458', trim: '#3e3a26', hat: 'ranger_burnt', patch: 'NPS', x: 540, y: 1700, s: 1, t, expr: 'dizzy' };\nif ((t % 2) < 0.12) D.storm.xray(ctx, o); else { D.char(ctx, o); D.storm.frizz(ctx, o, { t }); }", null, 'S.frizz memakai opsi D.char yang sama; S.xray untuk 1 frame');
  add('cast', 'storm', 'Roy Sullivan (lightning)', "D.char(ctx, { robe: '#7f8458', trim: '#3e3a26', hat: 'ranger', patch: 'NPS', x: 540, y: 1700, s: 1, t, expr: 'smile' });", null, 'resep karakter — salin objeknya');
  add('hat', 'storm', "hat: 'ranger'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'ranger', expr: 'smile' });", null, "butuh pack 'storm'");
  add('hat', 'storm', "hat: 'ranger_burnt'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'ranger_burnt', expr: 'dizzy' });", null, "butuh pack 'storm'");
  add('bg', 'storm', 'taman nasional Blue Ridge', "D.storm.park(ctx, { t, ground: 1250, station: true, stationX: 600 });");
  add('bg', 'storm', 'taman saat badai', "D.storm.park(ctx, { t, ground: 1250, storm: 1, rain: 0.7 });");
  add('bg', 'storm', 'halaman rumah', "D.storm.yard(ctx, { t, ground: 1250 });");
  add('bg', 'storm', 'danau + perahu', "D.storm.lake(ctx, { t, ground: 1050, boat: [540, 1560, 1] });");
  add('prop', 'storm', 'menara pengawas api', BG + "D.storm.tower(ctx, 540, 1460, 0.85, {});", [140, 500, 800, 1000]);
  add('prop', 'storm', 'pickup 1960-an', BG + "D.storm.truck(ctx, { x: 540, y: 1150, s: 1, t, bounce: 0.4 });", [60, 640, 960, 640]);
  add('prop', 'storm', 'papan hitung 1–7', BG + "D.storm.tally(ctx, 540, 960, 1.1, 1 + Math.floor(t) % 7, { since: t % 1 });");
  add('prop', 'storm', 'ember · sertifikat · topi gosong', BG + "D.storm.bucket(ctx, 300, 1250, 1, { t });\nD.storm.cert(ctx, 600, 820, 0.6, {});\nD.storm.hatProp(ctx, 800, 1150, 0.7, { t });");
})(typeof window !== 'undefined' ? window : globalThis);
