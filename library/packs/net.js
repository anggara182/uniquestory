(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  const cyc = "['neutral', 'happy', 'sad', 'smug', 'shock', 'laugh', 'sleepy', 'worried'][Math.floor(t) % 8]";
  add('costar', 'net', 'teko kopi', `D.net.pot(ctx, { x: 540, y: 1720, s: 1.2, t, level: 0.75, expr: ${cyc} });`, null, 'expr berganti tiap detik; level 0..1');
  add('costar', 'net', 'teko kosong (sedih)', "D.net.pot(ctx, { x: 540, y: 1720, s: 1.2, t, level: 0, steam: 0, expr: 'sad' });");
  add('cast', 'net', 'Quentin (coffee)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#4a6a8a', trim: '#2a3a4a', glasses: true, beard: true, expr: 'smile' });", null, 'peneliti 90-an');
  add('cast', 'net', 'Paul (coffee)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#8a5a3a', trim: '#3a2a1a', mustache: true, expr: 'smile' });");
  add('hat', 'net', "hat: 'beanie'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'beanie', expr: 'smile' });", null, "butuh pack 'net'");
  add('hat', 'net', "hat: 'cap90'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'cap90', expr: 'smile' });", null, "butuh pack 'net'");
  add('bg', 'net', 'lab komputer 90-an', "D.net.lab(ctx, { t, floor: 1300 });\nD.net.pc(ctx, 540, 1260, 1, { t });");
  add('bg', 'net', 'koridor + tangga', "D.net.corridor(ctx, { t, sign: 'TROJAN ROOM →' });");
  add('bg', 'net', 'pojok kopi', "const k = D.net.kitchen(ctx, { floor: 1500, sign: 'TROJAN ROOM' });\nconst [px, py] = D.net.machine(ctx, 540, k.top, 1.2, {});\nD.net.pot(ctx, { x: px, y: py, s: 0.9, t, level: 0.8, expr: 'smug', feet: false });");
  add('bg', 'net', 'peta dunia + koneksi', "D.net.world(ctx, { t, p: (t % 4) / 4 });");
  add('prop', 'net', 'CRT + feed webcam buram', "ctx.fillStyle = '#2c3330'; ctx.fillRect(0, 0, 1080, 1920);\nD.net.crt(ctx, 540, 1250, 1.9, { t, draw: (c, w, h, tt) => D.net.feed(c, 0, 0, w, h, { t: tt, level: (Math.sin(t) + 1) / 2 }) });");
  add('prop', 'net', 'kamera 90-an · palu · label harga', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.net.cam(ctx, 330, 1100, 1.2, { t, ang: 0.2 });\nD.net.gavel(ctx, 700, 1150, 0.9, { hit: Math.abs(Math.sin(t * 3)) });\nD.net.tag(ctx, 640, 820, 0.8, '£3.350', { t });");
})(typeof window !== 'undefined' ? window : globalThis);
