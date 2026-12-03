(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  add('costar', 'radar', 'cokelat (ekspresi)', "D.radar.choco(ctx, { x: 540, y: 1700, s: 1.6, t, expr: ['neutral', 'happy', 'smug', 'shock', 'scared', 'worried', 'cry', 'laugh', 'dizzy'][Math.floor(t) % 9] });", null, 'expr berganti tiap detik');
  add('costar', 'radar', 'cokelat meleleh', "D.radar.choco(ctx, { x: 540, y: 1700, s: 1.6, t, expr: 'scared', melt: (t % 3) / 3, armL: 2.6, armR: 2.6, shake: 0.6 });", null, 'o.melt 0..1');
  add('costar', 'radar', 'popcorn meletus', "for (let i = 0; i < 5; i++) D.radar.popcorn(ctx, 300 + i * 120, 1250 - Math.sin(((t * 0.8 + i * 0.2) % 1) * Math.PI) * 300, 2, { pop: ((t * 0.8 + i * 0.2) % 1) * 1.6, face: i % 2 === 0, expr: 'laugh', t });", [140, 560, 800, 800], 'o.pop 0..1, o.face');
  add('costar', 'radar', 'telur meledak', "const q = (t % 3) / 3; D.radar.egg(ctx, 540, 1250, 1.6, q < 0.6 ? { t, wobble: q / 0.6, face: true, expr: 'scared' } : { t, burst: (q - 0.6) / 0.4 });", [140, 560, 800, 800], 'o.wobble, o.burst 0..1');
  add('rig', 'radar', 'telur di wajah', "const co = { x: 540, y: 1700, s: 1, t, robe: '#d4dbe4', trim: '#8a93a3', mustache: true, expr: 'shock', eyeScale: 1.5 };\nD.char(ctx, co); D.radar.eggFace(ctx, co, 1);", null, 'R.eggFace(ctx, charOpts, alpha)');
  add('cast', 'radar', 'Percy Spencer (microwave)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#e8ecf0', trim: '#9aa4b0', glasses: true, tie: '#a8323e', expr: 'smile' });");
  add('cast', 'radar', 'Bos 1940-an (microwave)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#2f3640', trim: '#1c1a20', hat: 'trilby40', tie: '#c9a227', wide: true, mustache: true, expr: 'smirk' });");
  add('hat', 'radar', "hat: 'trilby40'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'trilby40', expr: 'smile' });");
  add('hat', 'radar', "hat: 'garrison'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'garrison', expr: 'smile' });");
  add('bg', 'radar', 'lab radar 1940-an', "D.radar.lab(ctx, { t, floor: 1300 });\nD.radar.magnetron(ctx, 700, 1186, 0.7, { t, on: 1 });");
  add('bg', 'radar', 'dapur modern', "D.radar.kitchen(ctx, { counter: 1300 });\nD.radar.microwave(ctx, 420, 1282, 1.15, { t, on: 1 });");
  add('prop', 'radar', 'magnetron + gelombang', "ctx.fillStyle = '#12243c'; ctx.fillRect(0, 0, 1080, 1920);\nD.radar.magnetron(ctx, 540, 960, 1.2, { t, on: 1, r: 420 });");
  add('prop', 'radar', 'Radarange 1947', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.radar.radarange(ctx, 540, 1260, 1.4, { t, on: (t % 2) > 1 ? 1 : 0 });");
  add('prop', 'radar', 'microwave modern', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.radar.microwave(ctx, 540, 1100, 1.8, { t, on: 1, ding: (t % 2) > 1.5 ? 1 : 0 });");
  add('prop', 'radar', 'paten · cek bonus', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.radar.patent(ctx, 400, 900, 0.7, {});\nD.radar.cheque(ctx, 680, 1150, 0.6, {});");
  add('prop', 'radar', 'antena radar', "ctx.fillStyle = '#cfe4ee'; ctx.fillRect(0, 0, 1080, 1920);\nD.radar.dish(ctx, 540, 1250, 1.3, { t });");
})(typeof window !== 'undefined' ? window : globalThis);
