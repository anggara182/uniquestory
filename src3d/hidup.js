// src3d/hidup.js — "make the world alive" layer, shared by the sets:
//   ground(scene, {x0,x1,z0,z1, groundY, ok, n, seed})   instanced grass clumps, flowers, pebbles, little bushes
//   kuda() / delman() / kambing(col) / sapi(col) / bebek() / kucing(col) / bola()   animals + props with .userData.tick(t)
//   traffic(scene, routes, groundY)  → { tick(t, acts) }  motorbikes (+ riders), cars, horse carts along polylines;
//        riders are pushed into `acts` as seated billboards (noLegs).
import * as THREE from 'three';
import { rng, MAT, texSet, tint, blockAny } from './kit.js';
import * as P from './props.js';
import * as Q from './props2.js';

const G = () => new THREE.Group();
const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; };
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------------------------------------------------------------- ground cover (breaks up repeating textures)
const grassCard = () => texSet('grassCard', 128, (c, hg, w, h, r) => { c.clearRect(0, 0, w, h); for (let i = 0; i < 46; i++) { const x = w * 0.15 + r() * w * 0.7, lean = (r() - 0.5) * 30; c.strokeStyle = ['#5f8a2c', '#7aa83a', '#4f7a24', '#8ab84a'][i % 4]; c.lineWidth = 2 + r() * 2; c.beginPath(); c.moveTo(x, h); c.quadraticCurveTo(x + lean * 0.4, h * 0.5, x + lean, h * (0.1 + r() * 0.3)); c.stroke(); } });
export function ground(scene, { x0, x1, z0, z1, groundY, ok = () => true, n = 2500, seed = 1 }) {
  const r = rng(seed), gm = new THREE.MeshStandardMaterial({ map: grassCard().map, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1 });
  const cross = (() => { const a = new THREE.PlaneGeometry(1, 0.7); a.translate(0, 0.35, 0); const b = a.clone(); b.rotateY(Math.PI / 2); const pos = [...a.attributes.position.array, ...b.attributes.position.array], uv = [...a.attributes.uv.array, ...b.attributes.uv.array], idx = [...a.index.array, ...b.index.array.map((i) => i + 4)]; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; })();
  const tufts = new THREE.InstancedMesh(cross, gm, n), flowers = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 5, 4), MAT.color('#ffffff', 0.8), n), stones = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.18, 0), MAT.color('#8a8478', 0.95), Math.floor(n / 3)), shrubs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.45, 0), MAT.color('#4f7a2e', 0.95), Math.floor(n / 5));
  const d = new THREE.Object3D(), c = new THREE.Color(); let a = 0, f = 0, s = 0, b = 0;
  for (let i = 0; i < n * 3 && a < n; i++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0); if (!ok(x, z)) continue; const y = groundY(x, z);
    d.position.set(x, y, z); d.rotation.set(0, r() * 3, 0); const sc = 0.6 + r() * 0.9; d.scale.set(sc, sc * (0.7 + r() * 0.6), sc); d.updateMatrix(); tufts.setMatrixAt(a++, d.matrix);
    if (r() < 0.45 && f < n) { for (let k = 0; k < 3 && f < n; k++) { d.position.set(x + (r() - 0.5) * 0.6, y + 0.35 + r() * 0.15, z + (r() - 0.5) * 0.6); d.scale.setScalar(0.7 + r() * 0.6); d.updateMatrix(); flowers.setMatrixAt(f, d.matrix); flowers.setColorAt(f++, c.set(['#f2e84a', '#f4f0f0', '#e86a9a', '#f29a3a', '#a86ae8'][Math.floor(r() * 5)])); } }
    if (r() < 0.12 && s < stones.count) { d.position.set(x + 0.4, y + 0.05, z); d.scale.set(0.6 + r(), 0.4 + r() * 0.4, 0.6 + r()); d.rotation.set(r() * 3, r() * 3, 0); d.updateMatrix(); stones.setMatrixAt(s++, d.matrix); }
    if (r() < 0.08 && b < shrubs.count) { d.position.set(x - 0.5, y + 0.25, z); d.scale.set(1 + r(), 0.7 + r() * 0.4, 1 + r()); d.rotation.set(0, r() * 3, 0); d.updateMatrix(); shrubs.setMatrixAt(b, d.matrix); shrubs.setColorAt(b++, c.set(['#4f7a2e', '#5f8a34', '#3f6a24'][Math.floor(r() * 3)])); } }
  tufts.count = a; flowers.count = f; stones.count = s; shrubs.count = b;
  for (const m of [tufts, flowers, stones, shrubs]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.receiveShadow = true; scene.add(m); }
  shrubs.castShadow = true; return { tufts, flowers, stones, shrubs };
}

// ---------------------------------------------------------------- animals (low-poly, toon-ish), facing +x
const legs = (g, xs, zs, h, r, mat) => { const out = []; for (const x of xs) for (const z of zs) { const piv = G(); piv.position.set(x, h, z); const l = mesh(new THREE.CylinderGeometry(r, r * 0.8, h, 6), mat); l.position.y = -h / 2; piv.add(l); g.add(piv); out.push(piv); } return out; };
export function kuda(col = '#8a5a34') {
  const g = G(), m = MAT.color(col, 0.6), dk = MAT.color(tint(col, -0.45), 0.7);
  const body = mesh(new THREE.CapsuleGeometry(0.42, 1.1, 6, 10), m); body.rotation.z = Math.PI / 2; body.position.y = 1.35; g.add(body);
  const neck = mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.9, 8), m); neck.position.set(0.85, 1.85, 0); neck.rotation.z = -0.7; g.add(neck);
  const head = mesh(new THREE.CapsuleGeometry(0.17, 0.42, 4, 8), m); head.rotation.z = Math.PI / 2 + 0.6; head.position.set(1.25, 2.1, 0); g.add(head);
  const mane = mesh(new THREE.BoxGeometry(0.7, 0.18, 0.06), dk); mane.position.set(0.8, 2.05, 0); mane.rotation.z = -0.7; g.add(mane);
  const tail = mesh(new THREE.ConeGeometry(0.1, 0.8, 6), dk); tail.position.set(-0.95, 1.2, 0); tail.rotation.z = -0.4; g.add(tail);
  const ls = legs(g, [0.55, -0.55], [-0.2, 0.2], 1.0, 0.07, m);
  g.userData.tick = (t, moving = true) => { ls.forEach((p, i) => { p.rotation.z = moving ? Math.sin(t * 8 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * 0.45 : 0; }); head.position.y = 2.1 + (moving ? Math.sin(t * 8) * 0.04 : 0); };
  return g;
}
export function delman(col = '#2f6ab8') { // horse + two-wheel cart (andong/delman); .tick(t)
  const g = G(), k = kuda(['#8a5a34', '#f2ebe0', '#3a2a22'][Math.floor(h1(col.length) * 3)]); k.position.x = 1.6; g.add(k);
  const cart = G(); g.add(cart); const cm = MAT.color(col, 0.5); const box = mesh(new THREE.BoxGeometry(1.8, 0.9, 1.4), cm); box.position.set(-0.9, 1.15, 0); cart.add(box);
  const roof = mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.9, 12, 1, true, 0, Math.PI), MAT.color('#2a2a30', 0.6)); roof.rotation.z = Math.PI / 2; roof.material.side = THREE.DoubleSide; roof.position.set(-0.9, 1.75, 0); cart.add(roof);
  const wh = []; for (const z of [-0.8, 0.8]) { const w = mesh(new THREE.TorusGeometry(0.55, 0.05, 6, 16), MAT.color('#5a3a22', 0.6)); w.position.set(-0.9, 0.55, z); cart.add(w); wh.push(w); for (let s = 0; s < 4; s++) { const sp = mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.1, 4), MAT.color('#5a3a22')); sp.rotation.z = s * Math.PI / 4; w.add(sp); } }
  for (const z of [-0.45, 0.45]) { const sh = mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 5), MAT.color('#5a3a22')); sh.rotation.z = Math.PI / 2 - 0.15; sh.position.set(0.6, 1.25, z); cart.add(sh); }
  g.userData.tick = (t, moving = true) => { k.userData.tick(t, moving); wh.forEach((w) => { w.rotation.z = -t * (moving ? 3 : 0); }); g.position.y = moving ? Math.abs(Math.sin(t * 8)) * 0.03 : 0; };
  return g;
}
export function kambing(col = '#f2ebe0') { const g = G(), m = MAT.color(col, 0.9); const b = mesh(new THREE.CapsuleGeometry(0.22, 0.5, 4, 8), m); b.rotation.z = Math.PI / 2; b.position.y = 0.62; g.add(b); const hd = mesh(new THREE.CapsuleGeometry(0.11, 0.18, 4, 6), m); hd.position.set(0.48, 0.82, 0); hd.rotation.z = 0.9; g.add(hd); for (const z of [-0.06, 0.06]) { const hn = mesh(new THREE.ConeGeometry(0.03, 0.18, 4), MAT.color('#5a4a3a')); hn.position.set(0.44, 1.0, z); hn.rotation.z = -0.5; g.add(hn); } const ls = legs(g, [0.28, -0.28], [-0.1, 0.1], 0.45, 0.04, m);
  g.userData.tick = (t) => { const graze = Math.max(0, Math.sin(t * 0.7 + col.length)); hd.position.y = 0.82 - graze * 0.35; hd.position.x = 0.48 + graze * 0.08; ls.forEach((p, i) => { p.rotation.z = Math.sin(t * 2 + i) * 0.06; }); }; return g; }
export function sapi(col = '#e8dcc8') { const g = kambing(col); g.scale.set(1.9, 1.7, 1.9); const spots = mesh(new THREE.SphereGeometry(0.12, 6, 4), MAT.color('#3a2a22')); spots.position.set(0, 0.7, 0.2); spots.scale.set(1.4, 1, 0.3); g.add(spots); return g; }
export function bebek(n = 6) { // a line of ducks waddling; .tick(t) moves them along local +x in a loop
  const g = G(), ds = []; for (let i = 0; i < n; i++) { const d = G(), m = MAT.color(i === 0 ? '#f2ebe0' : '#e8dcc0', 0.8); const b = mesh(new THREE.SphereGeometry(0.16, 8, 6), m); b.scale.set(1.3, 0.9, 0.9); b.position.y = 0.18; d.add(b); const hd = mesh(new THREE.SphereGeometry(0.09, 8, 6), m); hd.position.set(0.17, 0.36, 0); d.add(hd); const bk = mesh(new THREE.ConeGeometry(0.035, 0.1, 5), MAT.color('#e8a03a')); bk.rotation.z = -Math.PI / 2; bk.position.set(0.28, 0.35, 0); d.add(bk); g.add(d); ds.push(d); }
  g.userData.tick = (t) => { ds.forEach((d, i) => { const x = ((t * 0.5 - i * 0.45) % 8 + 8) % 8 - 4; d.position.set(x, Math.abs(Math.sin(t * 9 + i)) * 0.03, Math.sin(x * 0.8) * 0.3); d.rotation.set(0, Math.cos(x * 0.8) * -0.25, Math.sin(t * 9 + i) * 0.12); }); }; return g; }
export function kucing(col = '#e8a03a') { const g = G(), m = MAT.color(col, 0.8); const b = mesh(new THREE.CapsuleGeometry(0.1, 0.28, 4, 6), m); b.rotation.z = Math.PI / 2; b.position.y = 0.2; g.add(b); const hd = mesh(new THREE.SphereGeometry(0.1, 8, 6), m); hd.position.set(0.24, 0.3, 0); g.add(hd); for (const z of [-0.05, 0.05]) { const e = mesh(new THREE.ConeGeometry(0.03, 0.07, 4), m); e.position.set(0.25, 0.41, z); g.add(e); } const tl = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 4), m); tl.position.set(-0.26, 0.32, 0); tl.rotation.z = 0.6; g.add(tl); legs(g, [0.12, -0.12], [-0.05, 0.05], 0.12, 0.02, m); g.userData.tick = (t) => { tl.rotation.z = 0.6 + Math.sin(t * 3) * 0.4; }; return g; }
export function bola() { const b = mesh(new THREE.SphereGeometry(0.12, 12, 8), MAT.color('#f4f4f0', 0.4)); const p = mesh(new THREE.SphereGeometry(0.122, 6, 4), new THREE.MeshStandardMaterial({ color: '#1e1e22', wireframe: true })); b.add(p); return b; }

// ---------------------------------------------------------------- traffic along polylines
/** routes: [{ pts: [[x,z],…], kind: 'motor'|'mobil'|'delman', n, speed, col? }]; returns { tick(t, acts) } */
export function traffic(scene, routes, groundY, riderLooks) {
  const items = [];
  routes.forEach((rt, ri) => { const segs = []; let L = 0; for (let i = 0; i < rt.pts.length - 1; i++) { const [ax, az] = rt.pts[i], [bx, bz] = rt.pts[i + 1], l = Math.hypot(bx - ax, bz - az); segs.push({ ax, az, bx, bz, l, L0: L }); L += l; }
    for (let k = 0; k < (rt.n || 3); k++) { const col = rt.col || ['#c8323a', '#2a5ab8', '#2a2a30', '#e8e8ea', '#2fa86a', '#e8c03a'][(ri * 3 + k) % 6]; const obj = rt.kind === 'mobil' ? Q.mobil(col) : rt.kind === 'delman' ? delman(col) : rt.kind === 'sepeda' ? sepeda(col) : P.motor(col); obj.rotation.z = 0; scene.add(obj); items.push({ obj, segs, L, off: k / (rt.n || 3), dir: k % 2 ? 1 : -1, speed: rt.speed || (rt.kind === 'mobil' ? 6 : rt.kind === 'delman' ? 2.2 : rt.kind === 'sepeda' ? 2.8 : 7), kind: rt.kind, id: `tr${ri}_${k}`, look: riderLooks[(ri * 5 + k) % riderLooks.length], lane: (k % 2 ? 1 : -1) * (rt.kind === 'mobil' ? 1.3 : 0.9) }); } });
  return {
    setVisible(v) { for (const it of items) { it.on = v; it.obj.visible = v; } },
    // cam (optional): with a scene corridor (kit.corridor), a vehicle that would pass between the lens and the subject at
    // any moment of the shot is kept off for the whole shot — no surprise crossing in front of the camera, no popping.
    tick(t, acts, cam) {
      const corr = cam && cam.userData.corridor;
      for (const it of items) {
        if (it.on === false) continue;
        const at = (tt) => { let s = ((tt * it.speed / it.L + it.off) % 1) * it.L; if (it.dir < 0) s = it.L - s;
          const sg = it.segs.find((q) => s >= q.L0 && s <= q.L0 + q.l) || it.segs[it.segs.length - 1], u = (s - sg.L0) / sg.l, dx = (sg.bx - sg.ax) / sg.l * it.dir, dz = (sg.bz - sg.az) / sg.l * it.dir;
          return [sg.ax + (sg.bx - sg.ax) * u - dz * it.lane, sg.az + (sg.bz - sg.az) * u + dx * it.lane, dx, dz]; };
        if (corr && blockAny(corr, at, it.kind === 'mobil' ? 1.6 : 0.9) > 0.25) { it.obj.visible = false; continue; }
        it.obj.visible = true;
        const [x, z, dx, dz] = at(t), y = groundY(x, z);
        it.obj.position.set(x, y, z); it.obj.rotation.y = it.kind === 'motor' ? Math.atan2(dx, dz) : Math.atan2(-dz, dx); if (it.obj.userData.tick) it.obj.userData.tick(t, true);
        if (it.kind !== 'mobil') acts.push({ id: it.id, look: it.look, x: x - (it.kind === 'delman' ? dx * 0.9 : dx * 0.25), z: z - (it.kind === 'delman' ? dz * 0.9 : dz * 0.25), y: y + (it.kind === 'delman' ? 1.05 : it.kind === 'sepeda' ? 0.45 : 0.55), h: 1.5, o: { noLegs: true, expr: 'smile', armL: 0.9, armR: 0.9 }, dir: [dx, dz] });
      }
    },
  };
}

// ---------------------------------------------------------------- per-house set dressing (baked by the caller)
export function sepeda(col = '#2a5ab8') { const g = G(), m = MAT.color(col, 0.4, 0.4), dk = MAT.color('#1e1e22'); for (const x of [-0.5, 0.5]) { const w = mesh(new THREE.TorusGeometry(0.32, 0.025, 6, 18), dk); w.position.set(x, 0.33, 0); g.add(w); } const f = mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 5), m); f.rotation.z = Math.PI / 2; f.position.set(0, 0.6, 0); g.add(f); const s = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 5), m); s.position.set(-0.15, 0.6, 0); g.add(s); const bar = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 5), dk); bar.rotation.x = Math.PI / 2; bar.position.set(0.45, 0.85, 0); g.add(bar); const seat = mesh(new THREE.BoxGeometry(0.2, 0.05, 0.1), dk); seat.position.set(-0.2, 0.86, 0); g.add(seat); g.rotation.z = 0.08; return g; }
export function gentong() { const g = G(); const j = mesh(new THREE.SphereGeometry(0.38, 12, 8), MAT.color('#a85a3a', 0.7)); j.scale.y = 1.15; j.position.y = 0.4; g.add(j); const lid = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 12), MAT.wood('#6a4428')); lid.position.y = 0.85; g.add(lid); return g; }
export function kayuBakar() { const g = G(); for (let i = 0; i < 14; i++) { const l = mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.0, 6), MAT.color(['#7a5232', '#8a6a42', '#6a4428'][i % 3], 0.9)); l.rotation.x = Math.PI / 2; l.position.set((i % 5) * 0.13 - 0.26, 0.07 + Math.floor(i / 5) * 0.12, 0); g.add(l); } return g; }
export function kandang() { const g = G(), wm = MAT.color('#b8985a', 0.8); const b = mesh(new THREE.BoxGeometry(1.2, 0.08, 0.8), wm); b.position.y = 0.45; g.add(b); for (let i = 0; i < 7; i++) { const s = mesh(new THREE.BoxGeometry(0.04, 0.5, 0.04), wm); s.position.set(-0.55 + i * 0.18, 0.7, 0.38); g.add(s); } const r = mesh(new THREE.ConeGeometry(0.9, 0.4, 4), MAT.color('#5a4a32')); r.rotation.y = Math.PI / 4; r.position.y = 1.15; r.scale.z = 0.7; g.add(r); for (const x of [-0.5, 0.5]) for (const z of [-0.3, 0.3]) { const p = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.45, 4), wm); p.position.set(x, 0.22, z); g.add(p); } return g; }
export function pagarBambu(len = 4) { const g = G(), m = MAT.color('#c9a462', 0.7); for (let x = -len / 2; x <= len / 2; x += 0.22) { const p = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 4), m); p.position.set(x, 0.45, 0); g.add(p); } for (const y of [0.3, 0.7]) { const r = mesh(new THREE.CylinderGeometry(0.025, 0.025, len, 4), m); r.rotation.z = Math.PI / 2; r.position.y = y; g.add(r); } return g; }
/** scatter 4–7 lived-in props around a house footprint (x,z centre, ry, w/d); returns props added to the scene */
export function dressHouse(scene, h, groundY, seed, { motor = true } = {}) {
  const r = rng(seed), out = [], ry = h.rotation.y, c = Math.cos(ry), s = Math.sin(ry), hw = (h.userData.w || 6) / 2, hd = (h.userData.d || 6) / 2;
  const put = (o, lx, lz, rr = 0) => { const x = h.position.x + c * lx + s * lz, z = h.position.z - s * lx + c * lz; o.position.set(x, groundY(x, z), z); o.rotation.y = ry + rr; scene.add(o); out.push(o); };
  const kinds = [() => gentong(), () => kayuBakar(), () => kandang(), () => pagarBambu(3 + r() * 2), () => P.pot(Math.floor(r() * 9), 1 + r() * 0.5), () => sepeda(['#2a5ab8', '#c8323a', '#2a2a30'][Math.floor(r() * 3)]), () => P.kecil.ember(['#3a8ae8', '#e84a6a', '#2fa86a'][Math.floor(r() * 3)]), () => P.kecil.sapu(), () => Q.bangku(1.6)];
  const n = 4 + Math.floor(r() * 4);
  for (let i = 0; i < n; i++) { const k = kinds[Math.floor(r() * kinds.length)](), side = r() < 0.5 ? -1 : 1, lx = side * (hw + 0.8 + r() * 1.8), lz = (r() - 0.3) * hd * 2.2; put(k, lx, lz, r() * 0.6); }
  if (motor && r() < 0.6) { const m = P.motor(['#c8323a', '#2a5ab8', '#2a2a30', '#e8e8ea'][Math.floor(r() * 4)]); m.rotation.z = 0.06; put(m, hw * 0.6, hd + 2.4, 0.3); }
  return out;
}

// ---------------------------------------------------------------- topic extras: luwak, coffee bushes, padewakang, trepang camp
export function luwak() { const g = G(), m = MAT.color('#4a4038', 0.9), dk = MAT.color('#1e1a18'); const b = mesh(new THREE.CapsuleGeometry(0.16, 0.5, 4, 8), m); b.rotation.z = Math.PI / 2; b.position.y = 0.3; g.add(b); const hd = mesh(new THREE.ConeGeometry(0.13, 0.32, 8), m); hd.rotation.z = -Math.PI / 2; hd.position.set(0.48, 0.34, 0); g.add(hd); const mask = mesh(new THREE.SphereGeometry(0.09, 8, 6), dk); mask.position.set(0.44, 0.36, 0); mask.scale.set(1, 0.6, 1.2); g.add(mask); for (const z of [-0.06, 0.06]) { const e = mesh(new THREE.SphereGeometry(0.018, 6, 4), MAT.color('#f2e8a0', 0.3)); e.position.set(0.52, 0.4, z); g.add(e); } const tl = mesh(new THREE.CylinderGeometry(0.05, 0.03, 0.7, 6), m); tl.rotation.z = 1.2; tl.position.set(-0.55, 0.38, 0); g.add(tl); const ls = legs(g, [0.2, -0.2], [-0.08, 0.08], 0.22, 0.03, dk);
  g.userData.tick = (t) => { const k = Math.sin(t * 1.3); g.position.x += 0; ls.forEach((p, i) => { p.rotation.z = Math.sin(t * 7 + i * 1.7) * 0.4; }); tl.rotation.z = 1.2 + Math.sin(t * 2) * 0.2; hd.rotation.y = k * 0.3; }; return g; }
/** instanced coffee bushes (dark glossy leaves + red/green cherries) over an area */
export function kopi(scene, { x0, x1, z0, z1, groundY, ok = () => true, n = 600, seed = 7 }) { const r = rng(seed), leaves = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.42, 1), MAT.color('#4a8a34', 0.6), n * 2), ber = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 5, 4), MAT.color('#ffffff', 0.4), n * 10), d = new THREE.Object3D(), c = new THREE.Color(); let a = 0, b = 0;
  for (let i = 0; i < n * 3 && a < n * 2; i++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0); if (!ok(x, z)) continue; const y = groundY(x, z); for (let k = 0; k < 2; k++) { d.position.set(x + (r() - 0.5) * 0.3, y + 0.45 + k * 0.4, z + (r() - 0.5) * 0.3); d.scale.set(1, 0.9, 1).multiplyScalar(0.8 + r() * 0.4); d.rotation.set(0, r() * 3, 0); d.updateMatrix(); leaves.setMatrixAt(a++, d.matrix); } for (let k = 0; k < 5 && b < n * 10; k++) { const an = r() * 6.3; d.position.set(x + Math.cos(an) * 0.42, y + 0.35 + r() * 0.7, z + Math.sin(an) * 0.42); d.scale.setScalar(1); d.updateMatrix(); ber.setMatrixAt(b, d.matrix); ber.setColorAt(b++, c.set(r() < 0.6 ? '#c8202a' : '#6a9a2a')); } }
  leaves.count = a; ber.count = b; for (const m of [leaves, ber]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.castShadow = true; m.receiveShadow = true; scene.add(m); } return { leaves, ber }; }
/** padewakang: big Makassan sailing perahu (scaled hull, tripod mast, rectangular tanja sails) along x */
export function padewakang(seed = 1) { const g = G(), hull = P.perahu(5.2, ['#6a4428', '#8a5a34', '#5a3a22'], seed); hull.scale.set(3.2, 2.4, 2.6); g.add(hull); const deck = mesh(new THREE.BoxGeometry(12, 0.3, 2.4), MAT.wood('#8a5a34', 3, 1, 8)); deck.position.y = 1.55; g.add(deck); const hut = mesh(new THREE.BoxGeometry(3.2, 1.2, 2.0), MAT.color('#c8a26a', 0.9)); hut.position.set(-3.4, 2.3, 0); g.add(hut); const hr = mesh(new THREE.CylinderGeometry(1.2, 1.2, 3.4, 10, 1, true, 0, Math.PI), MAT.color('#8a6a3a', 0.9)); hr.rotation.z = Math.PI / 2; hr.material.side = THREE.DoubleSide; hr.position.set(-3.4, 2.7, 0); g.add(hr);
  for (const z of [-0.7, 0.7]) { const m = mesh(new THREE.CylinderGeometry(0.08, 0.1, 11, 6), MAT.color('#6a4428')); m.position.set(1.4, 7, z * 0.6); m.rotation.x = z * 0.08; g.add(m); }
  const sm = new THREE.MeshStandardMaterial({ color: '#e8dcc0', side: THREE.DoubleSide, roughness: 0.9 }); for (const [x, h, w] of [[1.4, 7, 5.5], [-2.8, 4.5, 3.2]]) { const sg = new THREE.PlaneGeometry(w, h, 6, 4), p = sg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / w + 0.5) * Math.PI) * 0.6); sg.computeVertexNormals(); const s2 = mesh(sg, sm); s2.position.set(x, 3 + h / 2, 0); s2.rotation.y = Math.PI / 2 - 0.2; s2.rotation.z = 0.12; g.add(s2); }
  return g; }
/** trepang processing camp on a beach: cauldrons over fires, smoking racks, sacks — returns { group, smoke: [[x,y,z],…] } */
export function kampTeripang(groundY, cx, cz, seed = 3) { const g = G(), smoke = [], r = rng(seed);
  for (let i = 0; i < 4; i++) { const x = cx + i * 4.5, z = cz + (i % 2) * 2.5, y = groundY(x, z); const pot = mesh(new THREE.CylinderGeometry(0.7, 0.55, 0.7, 14), MAT.color('#2a2a2e', 0.4, 0.6)); pot.position.set(x, y + 0.75, z); g.add(pot); for (let k = 0; k < 5; k++) { const st = mesh(new THREE.DodecahedronGeometry(0.22, 0), MAT.color('#6a665e')); st.position.set(x + Math.cos(k * 1.26) * 0.8, y + 0.2, z + Math.sin(k * 1.26) * 0.8); g.add(st); } smoke.push([x, y + 1.2, z]);
    const rack = G(); for (let k = 0; k < 3; k++) { const b = mesh(new THREE.BoxGeometry(2.4, 0.05, 1.0), MAT.wood('#8a6a3a', 1, 1, 6)); b.position.y = 0.6 + k * 0.45; rack.add(b); for (let q = 0; q < 8; q++) { const tp = mesh(new THREE.CapsuleGeometry(0.07, 0.25, 3, 6), MAT.color('#3a2a22', 0.8)); tp.rotation.z = Math.PI / 2; tp.position.set(-1 + q * 0.28, 0.66 + k * 0.45, (r() - 0.5) * 0.5); rack.add(tp); } } for (const sx of [-1.2, 1.2]) for (const sz of [-0.5, 0.5]) { const p = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.8, 4), MAT.color('#6a4428')); p.position.set(sx, 0.9, sz); rack.add(p); } rack.position.set(x, y, z - 3.5); g.add(rack); }
  return { group: g, smoke }; }

// ---------------------------------------------------------------- sea turtles (penyu story)
const shellTex = () => texSet('penyuShell', 256, (c, hg, w, h, r) => { c.fillStyle = '#5a5a2e'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(232,214,150,.75)'; c.lineWidth = 5;
  for (let i = 0; i < 5; i++) for (let k = 0; k < 4; k++) { const x = 30 + i * 50 + (k % 2) * 25, y = 30 + k * 60; c.fillStyle = ['#6a5a2a', '#7a6232', '#5a4a24'][(i + k) % 3]; c.beginPath(); for (let a = 0; a < 6; a++) c.lineTo(x + Math.cos(a * 1.047) * 26, y + Math.sin(a * 1.047) * 26); c.closePath(); c.fill(); c.stroke(); } });
/** adult sea turtle (~1 m), facing +x; .userData.tick(t, mode) — 'crawl' (flipper sweeps on sand), 'swim', 'dig' (rear flippers) */
export function penyu(s = 1) {
  const g = G(), skin = MAT.color('#8a8a5a', 0.7), shell = new THREE.MeshStandardMaterial({ map: shellTex().map, roughness: 0.45 });
  const b = mesh(new THREE.SphereGeometry(0.5, 16, 10), shell); b.scale.set(1.25, 0.38, 0.95); b.position.y = 0.2; g.add(b);
  const pl = mesh(new THREE.SphereGeometry(0.48, 14, 8), MAT.color('#d8c890', 0.8)); pl.scale.set(1.2, 0.18, 0.9); pl.position.y = 0.12; g.add(pl);
  const hd = mesh(new THREE.SphereGeometry(0.15, 10, 8), skin); hd.scale.set(1.4, 0.9, 1); hd.position.set(0.72, 0.22, 0); g.add(hd);
  for (const z of [-0.06, 0.06]) { const e = mesh(new THREE.SphereGeometry(0.025, 6, 4), MAT.color('#1a1418', 0.3)); e.position.set(0.86, 0.27, z * 1.4); g.add(e); }
  const fl = []; for (const [x, z, l, w] of [[0.3, 0.5, 0.62, 0.2], [0.3, -0.5, 0.62, 0.2], [-0.45, 0.36, 0.32, 0.16], [-0.45, -0.36, 0.32, 0.16]]) { const piv = G(); piv.position.set(x, 0.12, z); const f = mesh(new THREE.BoxGeometry(w, 0.05, l), skin); f.position.z = Math.sign(z) * l / 2; piv.add(f); g.add(piv); fl.push(piv); }
  g.scale.setScalar(s);
  g.userData.tick = (t, mode = 'crawl') => { const k = mode === 'swim' ? 1.2 : mode === 'dig' ? 3 : 1.6; fl.forEach((p, i) => { const sd = i % 2 ? -1 : 1, front = i < 2; p.rotation.y = front ? sd * Math.sin(t * k) * (mode === 'dig' ? 0.1 : 0.55) : sd * Math.sin(t * k * (mode === 'dig' ? 1 : 1) + 1) * (mode === 'dig' ? 0.7 : 0.3); p.rotation.x = mode === 'swim' ? sd * Math.sin(t * k) * 0.5 : 0; }); hd.rotation.z = Math.sin(t * 0.7) * 0.1; };
  return g;
}
/** n hatchlings as two instanced meshes; .userData.set(i, x, y, z, ry, vis) then .userData.done() */
export function tukik(n = 80) {
  const g = G(), body = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 8, 5), MAT.color('#6a5e48', 0.5), n), fl = new THREE.InstancedMesh(new THREE.BoxGeometry(0.045, 0.012, 0.22), MAT.color('#4a4234', 0.6), n), head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.034, 6, 4), MAT.color('#7a6e54', 0.5), n), d = new THREE.Object3D();
  for (const m of [body, fl, head]) { m.castShadow = true; m.frustumCulled = false; g.add(m); }
  g.userData.set = (i, x, y, z, ry, vis, t = 0) => { const sc = vis ? 1 : 0; d.position.set(x, y + 0.025, z); d.rotation.set(0, ry, 0); d.scale.set(1.3 * sc, 0.45 * sc, 1 * sc); d.updateMatrix(); body.setMatrixAt(i, d.matrix);
    d.scale.setScalar(sc); d.rotation.set(0, ry + Math.sin(t * 14 + i) * 0.35, 0); d.position.set(x + Math.cos(ry) * 0.02, y + 0.02, z - Math.sin(ry) * 0.02); d.updateMatrix(); fl.setMatrixAt(i, d.matrix);
    d.rotation.set(0, ry, 0); d.position.set(x + Math.cos(ry) * 0.1, y + 0.04, z - Math.sin(ry) * 0.1); d.updateMatrix(); head.setMatrixAt(i, d.matrix); };
  g.userData.done = () => { for (const m of [body, fl, head]) m.instanceMatrix.needsUpdate = true; };
  return g;
}
