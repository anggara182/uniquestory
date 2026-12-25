// ink/runtime.js — plugs an ink world into the story engine (same contract as src3d/runtime.js: window.W3D.draw).
// Story: S.world3d = { engine: 'ink', world: '<name>' } → ink/worlds/<name>.js exports make(scene) → { places, scenes }.
import { THREE, INK, ink, makeFrame, makeFrame as _m, paint, rnd, clamp, lerp, smooth, seg, build, box, many, M } from './kit.js';
import { makeCast } from './cast.js';

export async function init(S) {
  const res = S.world3d.res || 1, W = Math.round(S.width * res), H = Math.round(S.height * res);
  const F = makeFrame(W, H), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, W / H, 0.3, 900);
  // the point a camera key looks at lands at 41 % of the frame height: captions and platform buttons own the bottom
  const VIEW = 0.09; cam.setViewOffset(W, H, 0, H * VIEW, W, H);
  const sun = new THREE.DirectionalLight('#fff', 2.6), hemi = new THREE.HemisphereLight('#fff', '#fff', 1.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04; sun.shadow.radius = 3; scene.add(sun, sun.target, hemi);
  // skies: painted gradient + flat cartoon clouds
  const skyT = (k, st, cloud, stars) => paint('sky' + k, 2048, 1024, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h * 0.52); st.forEach((c, i) => gr.addColorStop(i / (st.length - 1), c)); g.fillStyle = gr; g.fillRect(0, 0, w, h); if (stars) for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,230,${0.4 + 0.6 * rnd(i)})`; g.fillRect(rnd(i * 3) * w, rnd(i * 7) * h * 0.46, 3, 3); }
    if (cloud) for (let i = 0; i < 30; i++) { const x = (i + rnd(i * 3) * 0.7) * w / 30, y = h * (0.37 + 0.105 * rnd(i * 5)), s = 0.35 + 0.5 * rnd(i * 9); for (const [c, o] of [[cloud[1], 6], [cloud[0], 0]]) { g.fillStyle = c; g.beginPath(); for (const [dx, dy, r] of [[-46, 0, 20], [-20, -14, 28], [14, -20, 32], [44, -4, 22]]) g.arc(x + dx * s, y + (dy + o) * s, r * s, 0, 7); g.rect(x - 62 * s, y - 2 * s + o * s, 124 * s, 20 * s); g.fill(); } } });
  const SKY = { siang: skyT('s', ['#1f7fe0', '#4aa8f0', '#a8e0fa'], ['#ffffff', '#cfe6f4']), senja: skyT('j', ['#5a4a9a', '#e0708a', '#ffb870'], ['#ffd8c0', '#e08a90']), malam: skyT('m', ['#0f1a48', '#24388a', '#4a68b8'], null, true), badai: skyT('b', ['#2c3548', '#4a566c', '#7f8c9c'], ['#5d697c', '#454f62']), laut: skyT('l', ['#7fe6ee', '#2fa8c4', '#1f8fae'], null) };
  const skyM = ink('#fff', { basic: true, map: SKY.siang, side: THREE.BackSide, fog: false, id: 60 }), sky = new THREE.Mesh(new THREE.SphereGeometry(420, 40, 24), skyM); scene.add(sky);
  const cast = makeCast(scene), mod = await import(`./worlds/${S.world3d.world}.js`), world = mod.make(scene, {}), P = world.places;
  // shared effects: water splash, dust puff, confetti (opaque inked blobs, no transparency)
  const blob = build([[new THREE.IcosahedronGeometry(1, 1), ink('#f4fdfa')]], { cast: false }), drops = many(blob, 90), dust = many(build([[new THREE.IcosahedronGeometry(1, 1), ink('#f3dfb8', { line: 0 })]], { cast: false }), 240); scene.add(drops, dust);
  const CC = ['#ffd23f', '#f0506a', '#4fb0e0', '#7ac85a', '#fff6e0'], confs = CC.map((c) => { const m = many(build([[box(0.1, 0.14, 0.02), ink(c, { basic: true })]], { cast: false }), 30); scene.add(m); return m; });
  const texts = new Map(), v3 = new THREE.Vector3(); let nd = 0, nu = 0, nc = 0, cur = null, lk = [0, 0, 0], tgt = null;
  const api = {
    show(...k) { for (const q of k) { if (!P[q]) throw new Error('no place ' + q); P[q].visible = true; } },
    hide3(k) { P[k].visible = false; },
    at(k, pos, rot = [0, 0, 0], s = 1) { const o = P[k]; o.position.set(...pos); o.rotation.set(...rot); Array.isArray(s) ? o.scale.set(...s.map((q) => Math.max(1e-3, q))) : o.scale.setScalar(Math.max(1e-3, s)); },
    put(id, painter, L, pose, pos, o = {}) { cast.put(id, painter, L, pose, pos, { t: cur.tg, tint: cur.charTint, ...o }); cur.cards.set(id, true); },
    hide(id) { cur.hidden.add(id); },
    /** text card facing the camera; size = height of the line in metres × n lines */
    text(id, str, pos, size, { fill = '#fff' } = {}) { const key = str + fill; let c = texts.get(id); if (!c || c.key !== key) { const fs = 200, g0 = document.createElement('canvas').getContext('2d'); g0.font = `900 ${fs}px Inter`; const w = Math.ceil(g0.measureText(str).width + 90), h = 270, tex = paint('tx' + key, w, h, (g) => { g.font = `900 ${fs}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 58; g.strokeStyle = INK; g.strokeText(str, w / 2, h / 2 + 8); g.fillStyle = fill; g.fillText(str, w / 2, h / 2 + 8); });
        if (c) scene.remove(c.m); const m = new THREE.Mesh(new THREE.PlaneGeometry(w / h, 1), ink('#fff', { basic: true, map: tex, alphaTest: 0.5, line: 0, fog: false })); scene.add(m); c = { m, key }; texts.set(id, c); }
      c.m.visible = size > 0.002; c.m.position.set(...pos); c.m.scale.setScalar(Math.max(1e-3, size * 0.5)); c.m.userData.fit = size > 1.2; c.m.material.depthTest = !c.m.userData.fit; c.m.renderOrder = c.m.userData.fit ? 9 : 0; cur.texts.push(c.m); },
    cam(t, keys, fov = 38, mode = 'ease') { let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1]; let k = clamp((t - a[0]) / Math.max(1e-3, b[0] - a[0]));
      if (mode === 'ease' && keys.length > 2) { // monotone Hermite through all keys: no stop at the middle ones
        const n = keys.length, T = (j) => keys[j][0], get = (j, q, c) => keys[j][q][c], h = b[0] - a[0], out = [[], []];
        for (const q of [1, 2]) for (let c = 0; c < 3; c++) { const sl = (j) => (get(j + 1, q, c) - get(j, q, c)) / (T(j + 1) - T(j)), tan = (j) => { if (j === 0) return sl(0) * 0.6; if (j === n - 1) return sl(n - 2) * 0.35; const s0 = sl(j - 1), s1 = sl(j); return s0 * s1 <= 0 ? 0 : 2 * s0 * s1 / (s0 + s1); }; const m0 = tan(i) * h, m1 = tan(i + 1) * h, k2 = k * k, k3 = k2 * k; out[q - 1][c] = (2 * k3 - 3 * k2 + 1) * get(i, q, c) + (k3 - 2 * k2 + k) * m0 + (-2 * k3 + 3 * k2) * get(i + 1, q, c) + (k3 - k2) * m1; }
        cam.position.set(...out[0]); lk = out[1]; } else { if (mode === 'ease') k = smooth(k); cam.position.set(...a[1].map((x, j) => lerp(x, b[1][j], k))); lk = a[2].map((x, j) => lerp(x, b[2][j], k)); }
      { const K = cur.dolly; cam.position.set(...['x', 'y', 'z'].map((q, j) => lk[j] + (cam.position[q] - lk[j]) * K)); if (cam.position.y < 0.6) cam.position.y = 0.6; } cam.fov = fov; cam.lookAt(...lk); cam.updateProjectionMatrix(); },
    fog(a, b) { cur.fogA = a; cur.fogB = b; },
    dolly(k) { cur.dolly = k; },   // call before cam(): pulls every key back from its look point
    dof(range) { cur.dof = range; }, span(m) { cur.span = m; },
    light(o) { cur.light = o; cur.charTint = o.charTint || o.tint0 || '#ffffff'; },
    splash(x, z, t0, t, s = 1) { const q = (t - t0) / 0.75; if (q <= 0 || q >= 1) return; for (let i = 0; i < 14 && nd < 90; i++) { const a = i / 14 * 6.283 + rnd(i), v = 0.6 + 0.9 * rnd(i * 3), r = q * v * s, y = (q * (1.6 + 2.2 * rnd(i * 5)) - q * q * 3.6 * (0.8 + 0.4 * rnd(i))) * s; drops.put(nd++, M(x + Math.cos(a) * r, Math.max(-0.2, y), z + Math.sin(a) * r, i, 0.06 * s * (1 - q * 0.6) * (0.6 + rnd(i * 7)))); } },
puff(x, y, z, t0, t, s = 1) { const q = (t - t0) / 0.6; if (q <= 0 || q >= 1) return; for (let i = 0; i < 40 && nu < 240; i++) { const a = rnd(i * 1.7) * 6.283, r = (0.25 + 0.95 * Math.sqrt(q)) * s * (0.35 + 0.75 * rnd(i * 3)); dust.put(nu++, M(x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 0.5 + q * 0.35, z + (rnd(i * 9) - 0.5) * 0.8, i, 0.105 * s ** 0.6 * (1 - q) * (0.25 + 0.95 * rnd(i * 5)))); } },
    confetti(x, y, z, t0, t) { const q = t - t0; if (q <= 0) return; for (let i = 0; i < 140; i++) { const b = i % 5, k = Math.floor(i / 5); const fy = y - (q * 1.6 + rnd(i) * 4.4) % 4.6 + 0.8; confs[b].put(k, M(x + (rnd(i * 3) - .5) * 7, fy, z + (rnd(i * 7) - .5) * 4, i + q * 5, 1.1, 1.1, q * 7 + i, i)); } nc = 28; },
  };
  const W3D = { cam, scene, world,
    draw(ctx, sc, lt) {
      const fn = world.scenes[sc.id]; if (!fn) throw new Error('ink world has no scene ' + sc.id);
      for (const k in P) P[k].visible = false; for (const { m } of texts.values()) m.visible = false; nd = nu = nc = 0;
      cur = { tg: (sc.start || 0) + lt, cards: new Map(), hidden: new Set(), texts: [], dof: 0, dolly: 1.4, fogA: 90, fogB: 420, span: 13, light: {}, charTint: '#ffffff' }; cast.begin(); fn(api, lt, sc, cur.tg);
      const L = cur.light, sp = cur.span; hemi.color.set(L.skyC); hemi.groundColor.set(L.gndC); hemi.intensity = L.hemi; sun.color.set(L.sunC); sun.intensity = L.sunI; tgt = v3.set(lk[0], 0, lk[2]).clone();
      const sd = L.sky === 'laut' ? new THREE.Vector3(6, 26, 12) : new THREE.Vector3(...L.sun); sun.target.position.copy(tgt); sun.position.copy(tgt).addScaledVector(sd.normalize(), 90); const c = sun.shadow.camera; if (c.right !== sp) { c.left = -sp; c.right = sp; c.top = sp; c.bottom = -sp; c.near = 10; c.far = 220; c.updateProjectionMatrix(); }
      skyM.map = SKY[L.sky]; sky.position.copy(cam.position); scene.fog = L.fog ? new THREE.Fog(...L.fog) : new THREE.Fog(L.sky === 'senja' ? '#f0a890' : L.sky === 'malam' ? '#3a559c' : L.sky === 'badai' ? '#75828f' : '#a8dcf4', cur.fogA, cur.fogB);
      if (sea()) { const m = P.sea.children[0].material.map; m.offset.set(Math.sin(cur.tg * 0.5) * 0.012 + cur.tg * 0.006, cur.tg * 0.012); }
      drops.commit(nd); dust.commit(nu); confs.forEach((m) => m.commit(nc));
      cast.end(cam); for (const id of cur.hidden) { const o = cast.mesh?.(id); if (o) o.visible = false; }
      cam.updateMatrixWorld(); for (const m of cur.texts) { m.quaternion.copy(cam.quaternion); if (!m.userData.fit) continue;   // big titles always stay inside the frame
        const q = m.position.clone().applyMatrix4(cam.matrixWorldInverse), hh = -q.z * Math.tan(cam.fov * Math.PI / 360), hw = hh * W / H, tw = m.geometry.parameters.width / 2, k = Math.min(m.scale.x, hw * 0.88 / tw), mx = hw * 0.94 - tw * k; m.scale.setScalar(k);
        q.x = clamp(q.x, -mx, mx); q.y = Math.min(q.y, hh * (0.9 - 2 * VIEW) - k * 0.5); m.position.copy(q.applyMatrix4(cam.matrixWorld)); }
      const U = F.U; U.focus.value = cam.position.distanceTo(v3.set(...lk)); U.maxC.value = cur.dof ? 1 : 0; U.range.value = (cur.dof || 5) * 2.2; U.tint.value.set(L.tint || '#ffffff');
      F.render(scene, cam);
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(F.r.domElement, 0, 0, S.width, S.height); ctx.restore();
    } };
  const sea = () => P.sea && P.sea.visible;
  window.W3D = W3D; return W3D;
}
