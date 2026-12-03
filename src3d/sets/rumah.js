// src3d/sets/rumah.js — ruang tamu of a modest Indonesian house, late-morning sun through the window.
// Room: x −3..3, z −2.5..2.5 (camera side open), floor y = 0, ceiling 3.
import * as THREE from 'three';
import { MAT, box, sky, tint, charBillboard } from '../kit.js';
import * as P from '../props.js';

export function build(scene) {
  sky(scene, { top: '#6fb0e8', mid: '#bfe0f4', bot: '#f6ead2', clouds: true });
  scene.environmentIntensity = 0.12;
  const W = 6.4, D = 5, H = 3;
  const win = { wall: 'back', x: -0.25, y: 0.95, w: 1.4, h: 1.4 }, win2 = { wall: 'left', x: -0.6, y: 0.95, w: 1.2, h: 1.3 }, door = { wall: 'right', x: -1.2, y: 0, w: 0.9, h: 2.15 };
  const room = P.ruang({ w: W, d: D, h: H, wall: '#e2ead6', low: '#9ab89a', floor: '#cfc4ae', holes: [win, win2, door] }); scene.add(room);

  // window inserts (frames + curtains) — curtains face into the room
  const j1 = P.jendela(win.w, win.h, { curtain: '#d8a03a', open: 0.55 }); j1.position.set(win.x, win.y, -D / 2 - 0.08); scene.add(j1);
  const j2 = P.jendela(win2.w, win2.h, { curtain: '#d8a03a', open: 0.4 }); j2.rotation.y = Math.PI / 2; j2.position.set(-W / 2 - 0.08, win2.y, win2.x); scene.add(j2);
  // doorway to the kitchen: frame + door curtain (gorden pintu)
  const df = new THREE.Group(); const fm = MAT.wood('#6a4428', 1, 1, 3);
  box(0.08, door.h, 0.18, fm, -door.w / 2 - 0.04, 0, 0, df); box(0.08, door.h, 0.18, fm, door.w / 2 + 0.04, 0, 0, df); box(door.w + 0.16, 0.08, 0.18, fm, 0, door.h, 0, df);
  const gc = MAT.fabric('#3a6a8a', 'batik', '#e8d8a8'); gc.side = THREE.DoubleSide;
  for (const s of [-1, 1]) { const geo = new THREE.PlaneGeometry(door.w / 2 + 0.05, door.h * 0.75, 16, 4), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 30) * 0.03); geo.computeVertexNormals(); const c = new THREE.Mesh(geo, gc); c.position.set(s * door.w / 4, door.h - door.h * 0.375 - 0.05, -0.12); c.rotation.z = s * 0.04; c.castShadow = true; df.add(c); }
  df.rotation.y = -Math.PI / 2; df.position.set(W / 2 + 0.08, 0, door.x); scene.add(df);
  // dim kitchen beyond the door
  const kit = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), MAT.plaster('#c8b89a')); kit.rotation.y = -Math.PI / 2; kit.position.set(W / 2 + 1.6, 1.5, door.x); scene.add(kit);

  // outside: garden seen through the windows
  const yard = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), MAT.ground(8, 8)); yard.rotation.x = -Math.PI / 2; yard.position.y = -0.02; scene.add(yard);
  const t1 = P.pohon(1.1, 7); t1.position.set(2.5, 0, -8); scene.add(t1);
  const b1 = P.pisang(3.2, 8); b1.position.set(-0.5, 0, -5.5); scene.add(b1);
  const pg = P.pagar(8); pg.position.set(0, 0, -6.5); scene.add(pg);
  const k1 = P.kelapa(8, 9, 0.6); k1.position.set(-7, 0, -3); scene.add(k1);

  // furniture
  const tikar = P.tikar(2.6, 1.7); tikar.position.set(-0.3, 0, 0.3); scene.add(tikar);
  const kt = P.kursiTamu({ cushion: '#a8323a', cushion2: '#e8c86a' }); kt.position.set(-0.3, 0, 0.4); scene.add(kt);
  const bt = P.bufetTV({ on: true }); bt.rotation.y = -Math.PI / 2; bt.position.set(W / 2 - 0.25, 0, 1.25); scene.add(bt);
  const fan = P.kipas(); fan.position.set(-W / 2 + 0.55, 0, -D / 2 + 0.55); fan.rotation.y = Math.PI / 4; scene.add(fan);
  const pt = P.pot(3, 1.6, '#4f8a34'); pt.position.set(W / 2 - 0.45, 0, -D / 2 + 0.45); scene.add(pt);
  const gl = P.kecil.galon(); gl.position.set(-W / 2 + 0.35, 0, 1.9); scene.add(gl);
  // wall decor on the back wall
  const foto = P.dinding.foto(0.62, 0.44, 'family'); foto.position.set(1.55, 2.45, -D / 2 + 0.02); scene.add(foto);
  const foto2 = P.dinding.foto(0.42, 0.3, 'view'); foto2.position.set(-2.0, 2.3, -D / 2 + 0.02); scene.add(foto2);
  const jam = P.dinding.jam(); jam.position.set(-1.25, 2.6, -D / 2 + 0.02); scene.add(jam);
  const kal = P.dinding.kalender(); kal.position.set(2.55, 2.2, -D / 2 + 0.02); scene.add(kal);
  // hanging lamp
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.6, 4), MAT.color('#222')); cord.position.set(-0.3, H - 0.3, 0.3); scene.add(cord);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.16, 18, 1, true), new THREE.MeshStandardMaterial({ color: '#f2efe6', side: THREE.DoubleSide, roughness: 0.6 })); shade.position.set(-0.3, H - 0.62, 0.3); scene.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), MAT.glow('#fff1d0', 1.5)); bulb.position.set(-0.3, H - 0.7, 0.3); scene.add(bulb);

  // light: sun through the back + left windows, sky fill, warm bounce
  scene.add(new THREE.HemisphereLight('#dfeaff', '#b89a72', 0.32));
  // sun direction chosen so the beam through the back window lands on the floor in the middle of the room
  const sunDir = new THREE.Vector3(0.28, -0.7, 1).normalize(), wc = new THREE.Vector3(win.x, win.y + win.h / 2, -D / 2);
  const landing = wc.clone().addScaledVector(sunDir, wc.y / -sunDir.y);
  const sun = new THREE.DirectionalLight('#ffdcaa', 8.0); sun.position.copy(landing).addScaledVector(sunDir, -14); sun.target.position.copy(landing);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 30 }); scene.add(sun, sun.target);
  const bounce = new THREE.PointLight('#ffcf98', 3.5, 7, 1.6); bounce.position.set(0.4, 0.6, 0.4); scene.add(bounce);          // floor bounce (fake GI)
  const fill = new THREE.PointLight('#cfe0ff', 2.2, 9, 1.4); fill.position.set(-1.5, 2.4, 3.5); scene.add(fill);               // window-side sky fill from camera side
  // sunbeams through the windows + dust
  const aim = (b, from, to) => { b.position.copy(from); b.lookAt(to); scene.add(b); };
  const dir = sunDir;
  const dust = P.debu(220, [5, 2.6, 4]); dust.position.set(0, 0, 0); scene.add(dust);

  // characters
  const bapak = charBillboard(scene, { height: 1.62, pos: [-0.55, 0, 1.45], light: 0.62 });
  const ibu = charBillboard(scene, { height: 1.55, pos: [0.65, 0, 1.6], light: 0.62 });

  const cams = {
    wide: [{ t: 0, pos: [0.3, 1.65, 6.4], look: [0, 1.25, -1], fov: 44 }, { t: 6, pos: [0.0, 1.6, 5.6], look: [0, 1.25, -1], fov: 44 }],
    duo: [{ t: 0, pos: [0.15, 1.4, 5.2], look: [0.05, 1.15, 1.4], fov: 34 }, { t: 6, pos: [0.05, 1.35, 4.7], look: [0.05, 1.15, 1.4], fov: 34 }],
    tv: [{ t: 0, pos: [-1.4, 1.35, 4.2], look: [2.9, 1.05, 1.0], fov: 40 }, { t: 6, pos: [-1.1, 1.3, 3.8], look: [2.9, 1.05, 1.0], fov: 38 }],
    jendela: [{ t: 0, pos: [-2.2, 1.2, 3.8], look: [1.6, 1.3, -2.5], fov: 46 }, { t: 6, pos: [-1.9, 1.25, 3.3], look: [1.6, 1.3, -2.5], fov: 44 }],
  };
  return {
    cams, sun, post: { ao: 0, bloom: 0.4, grade: { warm: 0.05, vig: 0.38 } },
    update(t, cam) {
      fan.userData.spin(t); dust.userData.tick(t);
      bapak.update(t, { robe: '#e8e2d2', outfit: 'shirt', hair: 'side', mustache: true, glasses: true, bottom: '#4a4a52', expr: 'smile', talk: Math.floor(t) % 4 < 2, armL: 0.5 });
      ibu.update(t, { robe: '#5a8a6a', outfit: 'dress', hat: 'kerudung', expr: Math.floor(t * 0.5) % 2 ? 'smug' : 'smile', armR: 0.55 });
      bapak.face(cam); ibu.face(cam);
    },
  };
}
