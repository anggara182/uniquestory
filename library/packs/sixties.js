/* library entries for packs/sixties.js (1966 London · Pickles & the stolen World Cup) */
(function (root) {
  'use strict';
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  const BG = "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\n";
  add('costar', 'sixties', 'Pickles (anjing)', "D.sixties.dog(ctx, { x: 520, y: 1700, s: 1.3, t, wag: true, expr: ['neutral', 'happy', 'sniff', 'proud', 'shock', 'smug', 'angry', 'lick', 'wink'][Math.floor(t) % 9], sniff: Math.floor(t) % 9 === 2 ? 1 : 0 });", [140, 1060, 800, 760], 'expr berganti tiap detik · wag, sniff, medal, walk, run');
  add('costar', 'sixties', 'Pickles berjalan + medali', "D.sixties.dog(ctx, { x: 520, y: 1700, s: 1.3, t, walk: true, wag: true, medal: true, expr: 'proud' });", [140, 1060, 800, 760]);
  add('costar', 'sixties', 'Pickles mengendus', "D.sixties.dog(ctx, { x: 470, y: 1700, s: 1.3, t, sniff: 0.75 + Math.sin(t * 10) * 0.25, expr: 'sniff', wag: true });", [140, 1060, 800, 760]);
  add('bg', 'sixties', 'jalan London 1966', 'D.sixties.street(ctx, { t, ground: 1250, car: 760 });');
  add('bg', 'sixties', 'aula pameran + etalase', 'D.sixties.hall(ctx, { t, floor: 1320, case: [540, 1660, 0.9, { trophy: true, glow: 0.7 }] });');
  add('bg', 'sixties', 'kantor polisi', 'D.sixties.office(ctx, { t, floor: 1320, desk: [600, 1600] });');
  add('bg', 'sixties', 'stadion + konfeti', 'D.sixties.stadium(ctx, { t, horizon: 1050, cheer: true, confetti: 1 });');
  add('bg', 'sixties', 'ruang pesta', 'D.sixties.banquet(ctx, { t, lick: Math.floor(t) % 5 });');
  add('prop', 'sixties', 'trofi emas (generik)', BG + 'D.sixties.trophy(ctx, 540, 1180, 1.2, { t, glow: 1 });');
  add('prop', 'sixties', 'bungkusan koran → trofi', BG + 'D.sixties.parcel(ctx, 540, 1150, 1.3, { t, open: Math.min(1, (t % 3) / 2) });');
  add('prop', 'sixties', 'surat tebusan', BG + 'D.sixties.note(ctx, 540, 960, 0.9, {});');
  add('prop', 'sixties', 'boks telepon · mobil mini', BG + "D.sixties.phonebox(ctx, 300, 1250, 1.0);\nD.sixties.car(ctx, 700, 1250, 0.75, { color: '#3f7fc4' });", [80, 600, 920, 760]);
  add('prop', 'sixties', 'makanan anjing · klaper film', BG + 'D.sixties.crate(ctx, 330, 1150, 1.1, {});\nD.sixties.clapper(ctx, 760, 1000, 0.9, { open: Math.abs(Math.sin(t * 4)) });');
  for (const h of ['bobby', 'trilby', 'flatcap']) add('hat', 'sixties', `hat: '${h}'`, `D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: '${h}', expr: 'smile' });`, null, "butuh pack 'sixties'");
  add('cast', 'sixties', 'David Corbett (pickles)', "D.char(ctx, { robe: '#5a4a3a', trim: '#2a2a2a', hat: 'flatcap', tie: '#7a2a2a', x: 540, y: 1700, s: 1, t, expr: 'smile' });", null, 'resep karakter — salin objeknya');
  add('cast', 'sixties', 'Polisi bobby (pickles)', "D.char(ctx, { robe: '#1f2a44', trim: '#c9cdd6', hat: 'bobby', x: 540, y: 1700, s: 1, t, expr: 'smile' });", null, 'resep karakter — salin objeknya');
  add('cast', 'sixties', 'Detektif (pickles)', "D.char(ctx, { robe: '#7a7058', trim: '#3a3428', hat: 'trilby', mustache: true, tie: '#2a3a5a', x: 540, y: 1700, s: 1, t, expr: 'smile' });", null, 'resep karakter — salin objeknya');
})(typeof window !== 'undefined' ? window : globalThis);
