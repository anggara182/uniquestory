(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  add('costar', 'farm', 'babi gemuk', "D.farm.pig(ctx, { x: 470, y: 1650, s: 1.0, t, expr: ['neutral', 'smug', 'shock', 'happy'][Math.floor(t) % 4] });", [140, 960, 800, 820], 'expr berganti tiap detik; lift: 1 = kaki menggantung');
  add('rig', 'farm', 'cegukan (hic + hik!)', "const h = D.farm.hic(t, 40);\nD.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#6a7a4a', trim: '#5a3d22', hat: 'farmcap', mustache: true, expr: 'worried', jump: h.jump, squash: h.squash, tilt: h.tilt, eyeScale: h.eyeScale });\nconst [fx, fy] = ENG.focus({ x: 540, y: 1700, s: 1 }, 'face');\nD.farm.hik(ctx, fx + 170, fy - 150, t, 40);", null, 'D.farm.hic(t, n) → offset pose; n = cegukan per menit');
  add('cast', 'farm', 'Charles Osborne (hiccup)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#6a7a4a', trim: '#5a3d22', hat: 'farmcap', mustache: true, expr: 'smile' });", null, 'petani 1920-an');
  add('cast', 'farm', 'Charles tua (hiccup)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#7a5a3a', trim: '#3a2a1a', hat: 'strawfarm', mustache: true, glasses: true, wide: true, expr: 'laugh' });", null, 'versi 1980-an');
  add('hat', 'farm', "hat: 'farmcap'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'farmcap', expr: 'smile' });", null, "butuh pack 'farm'");
  add('hat', 'farm', "hat: 'strawfarm'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'strawfarm', expr: 'smile' });", null, "butuh pack 'farm'");
  add('bg', 'farm', 'peternakan Iowa 1920-an', "D.farm.land(ctx, { t, ground: 1250 });\nD.farm.sty(ctx, 540, 1510, 900);", [0, 0, 1080, 1920]);
  add('bg', 'farm', 'ruang dokter 1920-an', "D.farm.office(ctx, { floor: 1300 });", [0, 0, 1080, 1920]);
  add('bg', 'farm', 'studio TV 1980-an', "D.farm.studio(ctx, { t, floor: 1300 });", [0, 0, 1080, 1920]);
  add('prop', 'farm', 'penghitung angka', "ctx.fillStyle = '#1f2a3a'; ctx.fillRect(0, 0, 1080, 1920);\nD.farm.counter(ctx, 540, 960, 0.95, { value: 430e6 * ((t % 4) / 4), label: '± CEGUKAN' });");
  add('prop', 'farm', 'karung surat + obat rumahan', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.farm.mailbag(ctx, 540, 1250, 0.9, { t, n: 10 });");
  add('prop', 'farm', 'potret keluarga · sertifikat · kalender', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.farm.portrait(ctx, 540, 830, 0.55, { t });\nD.farm.cert(ctx, 380, 1180, 0.45, { rot: -0.05 });\nD.farm.calendar(ctx, 780, 1180, 0.6, { year: 1922 + Math.floor(t * 8) % 69 });");
})(typeof window !== 'undefined' ? window : globalThis);
