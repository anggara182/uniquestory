// src3d/odol.js — set pieces for "Odol" (brands that became the name of the thing). Spawn with W.prop(key, (L) => L.O.tube(), …).
// Every factory returns a THREE.Group with its origin on the ground (or at its base); animated ones expose .userData.tick(t).
//   tube({ label, col, col2, paste })   toothpaste tube lying along x (cap at +x) with a striped paste curl at the nozzle
//   botolOdol({ s })                     1890s milk-glass mouthwash bottle with the famous sideways neck ("Seithalsflasche")
//   botol({ label, cap })                PET water bottle, ribbed, label band; origin at its base
//   galon({ label })                     19 L water gallon on a little stand
//   pil(text)                            giant capsule pill lying on the ground
//   palu()                               judge's gavel + sound block (tick: hammer swing via .userData.hit(0..1))
//   eskalator({ label })                 escalator: steps ramp, glass balustrades, black handrails, a sign
//   pabrik(text)                         small 1970s factory shed with a chimney and a painted name board
//   poster(title, sub)                   horror-movie poster board on two posts
import * as THREE from 'three';
import { MAT, box, cyl } from './kit.js';
import * as L5 from './lima.js';

const G = () => new THREE.Group();
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const sh = (m) => { m.castShadow = m.receiveShadow = true; return m; };

export function tube({ label = 'ODOL', col = '#f4f4f0', col2 = '#2a6ae8', paste = true } = {}) {
  const g = G(), L = 2.4;
  const tx = ctex(1024, 256, (c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = col2; c.fillRect(0, H * 0.12, W, H * 0.1); c.fillRect(0, H * 0.78, W, H * 0.1); c.fillStyle = '#e8323a'; c.beginPath(); c.ellipse(W * 0.2, H / 2, 70, 46, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = col2; c.font = '900 120px Arial Black, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, W * 0.58, H / 2 + 4); });
  // body: a cylinder flattened toward the crimp end (vertex squash along local x)
  const geo = new THREE.CylinderGeometry(0.42, 0.42, L, 32, 12, true); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), u = Math.min(1, Math.max(0, (y + L / 2) / L)); const flat = Math.pow(1 - u, 2.2); p.setZ(i, p.getZ(i) * (1 - flat * 0.92)); p.setX(i, p.getX(i) * (1 + flat * 0.35)); }
  geo.computeVertexNormals();
  const body = sh(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tx, roughness: 0.35, side: THREE.DoubleSide }))); body.rotation.z = -Math.PI / 2; body.rotation.x = Math.PI / 2; body.position.y = 0.42; g.add(body);
  const crimp = box(0.14, 0.04, 1.1, MAT.color(col2, 0.5), -L / 2 - 0.05, 0.40, 0, g); crimp.rotation.x = Math.PI / 2;
  const shoulder = sh(new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.3, 32), MAT.color(col, 0.35))); shoulder.rotation.z = -Math.PI / 2; shoulder.position.set(L / 2 + 0.15, 0.42, 0); g.add(shoulder);
  const cap = cyl(0.17, 0.17, 0.3, MAT.color('#e8323a', 0.4), 0, 0, 0, null, 20); cap.rotation.z = -Math.PI / 2; cap.position.set(L / 2 + 0.4, 0.42, 0); g.add(cap);
  if (paste) { // striped curl of paste coming out of the cap end
    const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40; pts.push(new THREE.Vector3(L / 2 + 0.55 + a * 0.9, 0.42 + Math.sin(a * Math.PI) * 0.5 - a * 0.35, Math.sin(a * 5) * 0.12)); }
    const cv = new THREE.CatmullRomCurve3(pts), tg = new THREE.TubeGeometry(cv, 60, 0.14, 12, false);
    const ptx = ctex(256, 64, (c, W, H) => { for (let x = 0; x < W; x += 32) { c.fillStyle = '#f8f8f6'; c.fillRect(x, 0, 16, H); c.fillStyle = '#5ab8f2'; c.fillRect(x + 16, 0, 8, H); c.fillStyle = '#e8323a'; c.fillRect(x + 24, 0, 8, H); } });
    ptx.wrapS = ptx.wrapT = THREE.RepeatWrapping; ptx.repeat.set(1, 4);
    g.add(sh(new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ map: ptx, roughness: 0.3 }))));
  }
  return g;
}

export function botolOdol({ s = 1 } = {}) {
  const g = G(), glass = new THREE.MeshPhysicalMaterial({ color: '#f4f6f4', roughness: 0.15, transmission: 0, clearcoat: 0.8 });
  const body = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 1.5, 32), glass)); body.position.y = 0.75; g.add(body);
  const top = sh(new THREE.Mesh(new THREE.SphereGeometry(0.36, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), glass)); top.position.y = 1.5; top.scale.y = 0.35; g.add(top);
  // the sideways neck: leaves the shoulder at an angle, then points out horizontally
  const nk = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.5, 16), glass)); nk.rotation.z = -1.25; nk.position.set(0.42, 1.58, 0); g.add(nk);
  const cap = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.14, 16), MAT.color('#c8a040', 0.35, 0.6))); cap.rotation.z = -Math.PI / 2; cap.position.set(0.7, 1.66, 0); g.add(cap);
  const tx = ctex(512, 384, (c, W, H) => { c.fillStyle = '#f2e8cc'; c.fillRect(0, 0, W, H); c.strokeStyle = '#1a4a8a'; c.lineWidth = 10; c.strokeRect(14, 14, W - 28, H - 28); c.lineWidth = 3; c.strokeRect(30, 30, W - 60, H - 60);
    c.fillStyle = '#1a4a8a'; c.textAlign = 'center'; c.font = 'bold 150px Georgia, serif'; c.fillText('ODOL', W / 2, 210); c.font = 'italic 40px Georgia, serif'; c.fillText('Mundwasser', W / 2, 275); c.font = '28px Georgia, serif'; c.fillText('DRESDEN · 1892', W / 2, 330); });
  const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.385, 0.385, 0.6, 32, 1, true, -1.1, 2.2), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.7 })); lb.position.y = 0.8; lb.rotation.y = 0; g.add(lb);
  g.scale.setScalar(s); return g;
}

export function botol({ label = 'AIR MINERAL', cap = '#2a6ae8', band = '#e8f4ff', ink = '#1a5ac8' } = {}) {
  const g = G(), pet = new THREE.MeshPhysicalMaterial({ color: '#cfe8f6', roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1 });
  const prof = []; const R = 0.3; const pts = [[0, 0], [R * 0.92, 0], [R, 0.06], [R, 0.25], [R * 0.93, 0.3], [R, 0.35], [R, 0.95], [R * 0.93, 1.0], [R, 1.05], [R, 1.25], [R * 0.6, 1.5], [0.11, 1.62], [0.11, 1.7], [0, 1.7]];
  for (const [x, y] of pts) prof.push(new THREE.Vector2(x, y));
  const b = sh(new THREE.Mesh(new THREE.LatheGeometry(prof, 32), pet)); g.add(b);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.9, R * 0.9, 1.2, 24), new THREE.MeshStandardMaterial({ color: '#8ac8f0', transparent: true, opacity: 0.35, roughness: 0.1 })); water.position.y = 0.64; g.add(water);
  const c = cyl(0.13, 0.13, 0.16, MAT.color(cap, 0.4), 0, 1.68, 0, g, 20);
  const tx = ctex(768, 256, (cx, W, H) => { cx.fillStyle = band; cx.fillRect(0, 0, W, H); cx.fillStyle = ink; cx.fillRect(0, 0, W, 26); cx.fillRect(0, H - 26, W, 26); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.font = '900 104px Arial Black, Arial'; cx.fillText(label, W / 2, H / 2 + 4); });
  const lb = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.004, R + 0.004, 0.55, 32, 1, true), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5 })); lb.position.y = 0.66; g.add(lb);
  return g;
}

export function galon({ label = 'AIR MINERAL', ink = '#1a5ac8' } = {}) {
  const g = G(); const st = MAT.color('#3a3a42', 0.5, 0.4); for (const [x, z] of [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]) cyl(0.025, 0.025, 0.5, st, x, 0, z, g, 6); box(0.62, 0.04, 0.62, st, 0, 0.5, 0, g);
  const pc = new THREE.MeshPhysicalMaterial({ color: '#7ab8e8', roughness: 0.05, transparent: true, opacity: 0.6, clearcoat: 1 });
  const pts = [[0, 0], [0.3, 0], [0.33, 0.05], [0.33, 0.55], [0.3, 0.6], [0.33, 0.65], [0.33, 0.85], [0.18, 1.0], [0.07, 1.05], [0.07, 1.1], [0, 1.1]].map(([x, y]) => new THREE.Vector2(x, y));
  const b = sh(new THREE.Mesh(new THREE.LatheGeometry(pts, 28), pc)); b.position.y = 0.54; g.add(b);
  cyl(0.08, 0.08, 0.06, MAT.color('#2a6ae8', 0.4), 0, 1.62, 0, g, 16);
  const tx = ctex(768, 200, (c, W, H) => { c.fillStyle = '#f4f8ff'; c.fillRect(0, 0, W, H); c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 92px Arial Black, Arial'; c.fillText(label, W / 2, H / 2 + 4); });
  const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.334, 0.334, 0.24, 28, 1, true), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5 })); lb.position.y = 0.54 + 0.32; g.add(lb);
  return g;
}

export function pil(text = 'ASPIRIN') {
  const g = G(); const half = (col, s) => { const m = sh(new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 0.9, 8, 24, 1), MAT.color(col, 0.3))); m.rotation.z = Math.PI / 2; m.position.set(0, 0.45, 0); return m; };
  const a = half('#f4f4f0'); g.add(a);
  const tx = ctex(512, 256, (c, W, H) => { c.fillStyle = '#e8323a'; c.fillRect(0, 0, W / 2, H); c.fillStyle = '#f4f4f0'; c.fillRect(W / 2, 0, W / 2, H); });
  a.material = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.3 });
  const t2 = ctex(512, 128, (c, W, H) => { c.fillStyle = '#1a1a22'; c.font = '900 84px Arial Black, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, W / 2, H / 2 + 4); });
  const lb = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), new THREE.MeshStandardMaterial({ map: t2, transparent: true, roughness: 0.4 })); lb.position.set(0.25, 0.45, 0.46); g.add(lb);
  return g;
}

export function palu() {
  const g = G(), wd = MAT.wood('#6a3a1e', 1, 1, 3);
  const blk = cyl(0.45, 0.5, 0.18, wd, 0, 0, 0, g, 28);
  const arm = G(); arm.position.set(-0.9, 0.5, 0); g.add(arm);
  const handle = cyl(0.06, 0.07, 1.4, wd, 0, 0, 0, null, 12); handle.rotation.z = -Math.PI / 2; handle.position.set(0.7, 0, 0); arm.add(handle);
  const head = cyl(0.22, 0.22, 0.75, wd, 0, 0, 0, null, 20); head.rotation.x = Math.PI / 2; head.position.set(1.35, -0.05, 0); arm.add(head);
  for (const z of [-0.3, 0.3]) { const r = cyl(0.235, 0.235, 0.06, MAT.color('#c8a040', 0.3, 0.7), 0, 0, 0, null, 20); r.rotation.x = Math.PI / 2; r.position.set(1.35, -0.05, z); arm.add(r); }
  g.userData.hit = (k) => { arm.rotation.z = (1 - k) * 0.9; };   // k = 1 → head down on the block
  g.userData.hit(1);
  return g;
}

export function eskalator({ label = 'ESKALATOR' } = {}) {
  const g = G(), metal = MAT.color('#b8bcc4', 0.35, 0.7), dark = MAT.color('#2a2a30', 0.5, 0.3), L = 6, H = 3.2, n = 22;
  for (let i = 0; i < n; i++) { const u = i / n; box(1.1, 0.06, L / n + 0.02, metal, 0, u * H, -u * L, g); box(1.1, H / n, 0.03, dark, 0, u * H, -u * L - L / n / 2, g); }
  const glass = new THREE.MeshPhysicalMaterial({ color: '#cfe8f0', roughness: 0.05, transparent: true, opacity: 0.35 });
  const ang = Math.atan2(H, L), len = Math.hypot(H, L);
  for (const x of [-0.62, 0.62]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.9, len), glass); p.position.set(x, H / 2 + 0.5, -L / 2); p.rotation.x = ang; g.add(p); const r = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, len), MAT.color('#1a1a1e', 0.4)); r.position.set(x, H / 2 + 0.98, -L / 2); r.rotation.x = ang; g.add(sh(r)); const sk = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.5, len), metal); sk.position.set(x, H / 2 - 0.1, -L / 2); sk.rotation.x = ang; g.add(sh(sk)); }
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.5), new THREE.MeshStandardMaterial({ map: L5.board(label, { w: 512, h: 116, bg: '#1a1a22', fg: '#ffd23f', font: 'bold 64px Arial' }) })); sg.position.set(0, H + 1.5, -L); g.add(sg);
  return g;
}

export function pabrik(text = 'PABRIK AIR · BEKASI') {
  const g = G(); const wall = MAT.plaster('#e8e2d0', 2, 1), roof = MAT.color('#8a9298', 0.6, 0.4);
  box(8, 3.6, 5, wall, 0, 0, 0, g); const r = sh(new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 8.2, 20, 1, false, 0, Math.PI), roof)); r.rotation.z = Math.PI / 2; r.scale.set(1, 1, 0.35); r.position.y = 3.6; g.add(r);
  cyl(0.35, 0.45, 7, MAT.brick(1, 3), 3, 0, -1.4, g, 14);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(6, 0.8), new THREE.MeshStandardMaterial({ map: L5.board(text, { w: 1024, h: 136, bg: '#2a6ae8', fg: '#ffffff', font: 'bold 72px Arial' }) })); sg.position.set(0, 3.0, 2.52); g.add(sg);
  const dr = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), MAT.color('#5a6a78', 0.5, 0.4)); dr.position.set(-1.6, 1.2, 2.51); g.add(dr);
  for (const x of [1.4, 3.0]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.8), MAT.color('#3a4a5a', 0.2, 0.3)); w.position.set(x, 1.8, 2.51); g.add(w); }
  return g;
}

export function poster(title = 'MEREK YANG HILANG', sub = 'SEGERA DI BIOSKOP') {
  const g = G(), bam = MAT.color('#3a3a42', 0.5, 0.4); for (const x of [-1.1, 1.1]) cyl(0.05, 0.05, 2.0, bam, x, 0, 0, g, 8);
  const tx = ctex(512, 720, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0a0608'); gr.addColorStop(1, '#3a0a0e'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,255,255,.08)'; c.beginPath(); c.arc(W / 2, 260, 150, 0, Math.PI * 2); c.fill(); c.fillStyle = '#d8202a'; c.textAlign = 'center'; c.font = '900 70px Impact, Arial Black, Arial'; const ws = title.split(' '); ws.forEach((w, i) => c.fillText(w, W / 2, 470 + i * 72 - (ws.length - 1) * 36));
    c.fillStyle = '#c8c0b8'; c.font = 'bold 28px Arial'; c.fillText(sub, W / 2, H - 50); });
  const p = sh(new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.1), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6, side: THREE.DoubleSide }))); p.position.y = 2.0 + 1.55; g.add(p);
  return g;
}
