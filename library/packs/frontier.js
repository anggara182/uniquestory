(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  add('cast', 'frontier', 'Lincoln muda (lincoln)', "D.char(ctx, { ...D.frontier.LINCOLN_YOUNG, x: 540, y: 1700, s: 1, t, squash: 1.1, expr: 'smile' });", [290, 1060, 500, 680], 'tinggi kurus: squash 1.1');
  add('cast', 'frontier', 'Presiden Lincoln (lincoln)', "const o = { ...D.frontier.LINCOLN_PRES, x: 540, y: 1700, s: 1, t, squash: 1.06, expr: 'calm' };\nD.char(ctx, o); D.frontier.chinBeard(ctx, o);", [290, 1000, 500, 740], 'janggut dagu: panggil F.chinBeard dengan opsi yang sama');
  add('cast', 'frontier', 'Jack Armstrong (lincoln)', "D.char(ctx, { robe: '#7a4a2a', trim: '#3a2a1a', hat: 'coonskin', mustache: true, wide: true, x: 540, y: 1700, s: 1, t, expr: 'sneer', armL: 1.5, armR: 1.5 });");
  add('rig', 'frontier', 'kuda-kuda gulat', "const o = { ...D.frontier.LINCOLN_PRES, x: 540, y: 1700, s: 1, t, squash: 0.86, armL: 1.75, armR: 1.75, lean: 0.06, expr: 'determined', headScale: 1.15 };\nD.char(ctx, o); D.frontier.chinBeard(ctx, o);", [240, 940, 600, 820], 'pose: squash 0.86 + lengan 1.75');
  for (const h of ['stovepipe_lincoln', 'coonskin', 'frontier']) add('hat', 'frontier', `hat: '${h}'`, `D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: '${h}', expr: 'smile' });`, [310, 1000, 460, 540], "butuh pack 'frontier'");
  add('bg', 'frontier', 'desa kabin kayu 1830-an', 'D.frontier.village(ctx, { t, ground: 1250 });');
  add('bg', 'frontier', 'toko di New Salem', 'D.frontier.village(ctx, { t, ground: 1250, store: true, storeX: 540, fenceDy: 520 });');
  add('bg', 'frontier', 'Gedung Putih 1860-an', 'D.frontier.whitehouse(ctx, { t, ground: 1250 });');
  add('bg', 'frontier', 'panggung debat', 'D.frontier.stage(ctx, { t, ground: 1300 });\nD.frontier.podium(ctx, 320, 1010, 0.85); D.frontier.podium(ctx, 780, 1010, 0.8);');
  add('prop', 'frontier', 'papan skor menang/kalah', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.frontier.tally(ctx, 540, 1000, 1.2, { win: Math.floor((t % 3) * 100), lose: (t % 3) > 2 ? 1 : 0, loseHi: (t % 3) > 2 });");
  add('prop', 'frontier', 'tunggul + kayu dibelah', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.frontier.chop(ctx, 540, 1150, 1.3, { split: (t % 2) / 2, axe: false, t });");
  add('prop', 'frontier', 'plakat Hall of Fame', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.frontier.plaque(ctx, 540, 960, 1, {});");
})(typeof window !== 'undefined' ? window : globalThis);
