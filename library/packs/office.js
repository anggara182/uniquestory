/* library entries for src/packs/office.js (sticky-note story, postit-id) */
(function (root) {
  const add = root.LIB.add;
  const cyc = "['neutral', 'happy', 'laugh', 'smug', 'shock', 'sad', 'cry', 'determined', 'sleepy'][Math.floor(t) % 9]";
  add('costar', 'office', 'kertas tempel (ekspresi)', `D.office.buddy(ctx, { x: 540, y: 1700, s: 1.25, t, expr: ${cyc}, armR: 2.4 });`, [190, 960, 700, 820], 'expr berganti tiap detik');
  add('costar', 'office', 'kertas tempel mengelupas', "D.office.buddy(ctx, { x: 540, y: 1700, s: 1.25, t, expr: 'laugh', peel: (Math.sin(t * 2) + 1) / 2, armL: 2.6, armR: 2.6, jump: Math.abs(Math.sin(t * 2)) * 40 });", [190, 960, 700, 820], 'o.peel 0..1 sudut terkelupas');
  add('prop', 'office', 'sticky note · pad', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.office.pad(ctx, 380, 1000, 1.2, {});\nD.office.note(ctx, 700, 900, 1.2, { rot: 0.12, text: 'JANGAN\\nLUPA!', peel: (Math.sin(t * 2) + 1) / 4 });");
  add('prop', 'office', 'strip lem (dilepas)', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.office.strip(ctx, 540, 1050, 1.3, { peel: (Math.sin(t * 2) + 1) / 2 });");
  add('prop', 'office', 'pot lem · gelas kimia · bohlam', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.office.glue(ctx, 330, 1150, 1.3, { t, label: 'LEM', glow: (Math.sin(t * 2) + 1) / 2 });\nD.office.beaker(ctx, 600, 1150, 1.4, { t, color: '#7ac8e8', lvl: 0.6, bubble: true });\nD.office.bulb(ctx, 820, 900, 1.1, { t, on: (t % 2) > 1 ? 1 : 0 });");
  add('prop', 'office', 'buku nyanyian · pembatas', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.office.hymnal(ctx, 540, 900, 1.1, {});\nD.office.bookmark(ctx, 540, 1100 + ((t * 300) % 300), 1, Math.sin(t * 3) * 0.6);");
  add('prop', 'office', 'kotak sampel gratis', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.office.box(ctx, 540, 1150, 1.4, {});");
  add('bg', 'office', 'lab 1960-an', 'D.office.lab(ctx, { t });', [0, 0, 1080, 1920]);
  add('bg', 'office', 'ruang seminar', "D.office.seminar(ctx, { t, slide: [['JUDUL SLIDE', 80], ['baris dua', 60, '#2f6aa8']] });\nD.office.chairs(ctx, 1960, {});", [0, 0, 1080, 1920]);
  add('bg', 'office', 'gereja · paduan suara', 'D.office.church(ctx, { t });', [0, 0, 1080, 1920]);
  add('bg', 'office', 'toko alat tulis', 'D.office.shop(ctx, { t, notes: true });', [0, 0, 1080, 1920]);
  add('bg', 'office', 'jalan kota 1970-an', "D.office.town(ctx, { t, banner: 'BANNER KOTA' });", [0, 0, 1080, 1920]);
  add('bg', 'office', 'kantor 1980 (papan penuh catatan)', 'D.office.office(ctx, { t });', [0, 0, 1080, 1920]);
  add('cast', 'office', 'Spencer Silver (postit)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#f2f2ea', trim: '#c8ccd2', glasses: true, tie: '#3f6a8a', expr: 'smile' });", null, 'resep karakter — salin objeknya');
  add('cast', 'office', 'Art Fry, jubah paduan suara (postit)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#7a2a3a', trim: '#f4f0e6', glasses: true, expr: 'talk', talk: true });", null, 'resep karakter — salin objeknya');
})(typeof window !== 'undefined' ? window : globalThis);
