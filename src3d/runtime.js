// src3d/runtime.js — plugs a 3D set into the 2D story engine.
// A story opts in with S.world3d = { set: 'pesisir', res: 0.667 } and gives each 3D scene a
// world(W, lt, tg, sc) function; its draw() calls root.W3D.draw(ctx, sc, lt). The engine still
// owns timing, VO, captions, transitions and audio; this module renders the 3D frame (at `res` ×
// story size) and blits it into the 2D canvas underneath the captions.
import * as THREE from 'three';
import { makeRenderer, makePost } from './kit.js';
import * as KIT from './kit.js';
import * as P from './props.js';
import * as Q from './props2.js';
import * as HD from './hidup.js';
import * as L5 from './lima.js';
import * as R from './rame.js';
import * as GAG from './gags.js';
import * as T from './telolet.js';
import * as O from './odol.js';
import * as KR from './keriput.js';
import * as N from './naskah.js';
import * as SP from './simpang.js';

export async function init(S) {
  const cfg = S.world3d, res = cfg.res || 0.667, W = Math.round(S.width * res), H = Math.round(S.height * res);
  const renderer = makeRenderer(W, H, { shadows: cfg.shadows !== false });
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, W / H, 0.25, 400); // near ≥ 0.25 keeps depth precision (no z-fighting on ground layers)
  const mod = await import(`./sets/${cfg.set}.js`);
  const set = mod.build(scene, { W, H, ...(cfg.opts || {}) });
  // Anti z-fighting (user rule 2026-12-03, "lantai ngeglitch"): every big flat ground plane of the set is pushed back in
  // depth (polygonOffset +) so floors, roads, mats and room slabs laid on or at the same height as the ground always win.
  scene.traverse((m) => { const gp = m.isMesh && m.geometry && m.geometry.type === 'PlaneGeometry' && m.geometry.parameters;
    if (gp && gp.width * gp.height >= 10000 && Math.abs(m.rotation.x + Math.PI / 2) < 1e-3 && !Array.isArray(m.material)) {
      m.material = m.material.clone(); Object.assign(m.material, { polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 8 }); } });
  const post = makePost(renderer, scene, cam, W, H, { ao: 0, bloom: cfg.bloom ?? 0.26 });
  // ---- story-side extras available in every set: W.prop() (spawn any prop by key), W.motes() (dust in front of the
  // camera; disabled unless S.world3d.motes === true), W.grade() (override the set's colour grade). Props not requested in a frame are hidden.
  const hashN = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const lib = { THREE, KIT, P, Q, H: HD, L5, R, GAG, T, O, KR, N, S: SP }, props = new Map(), touched = new Set(), fx2 = KIT.particles(scene, 2000);
  let motesReq = null, gradeReq = null, lightReq = null, fxReq = []; const sunL = scene.children.find((o) => o.isDirectionalLight), hemiL = scene.children.find((o) => o.isHemisphereLight), base = {};
  const api = Object.create(set.api);
  api.prop = (key, make, { pos = [0, 0, 0], rot = [0, 0, 0], scale = 1, visible = true } = {}) => {
    let o = props.get(key); if (!o) { o = make(lib); scene.add(o); props.set(key, o); }
    touched.add(key); o.visible = visible; o.position.set(...pos); o.rotation.set(...rot); typeof scale === 'number' ? o.scale.setScalar(scale) : o.scale.set(...scale); return o;
  };
  // Floating dust motes are OFF by default (user rule 2026-12-03: they distract). W.motes() is a no-op unless the story
  // explicitly opts back in with S.world3d.motes = true.
  api.motes = (n = 220, o = {}) => { if (cfg.motes === true) motesReq = { n, ...o }; };
  api.grade = (g) => { gradeReq = g; };
  api.light = (o) => { lightReq = o; };   // { sun: k, sunCol, hemi: k } — warm, high-contrast key for the 'rame' look
  api.fx = (cb) => { fxReq.push(cb); };   // cb(fx, tg): custom particles (fire, confetti, steam) from a story
  api.lib = lib;
  // o.prop = key of a W.prop (call W.prop first) → x/z/y/h come from that prop's bounding box, so the frame is aimed at the
  // object itself and not at its pivot (many props are modelled off-centre).
  const sb = new THREE.Box3(), sc3 = new THREE.Vector3();
  api.shot = (o) => { const p = o.prop && props.get(o.prop); if (p) { sb.setFromObject(p); sb.getCenter(sc3); o = { x: sc3.x, z: sc3.z, y: sb.min.y, h: sb.max.y - sb.min.y, ...o }; } return KIT.shot(o); };          // subject-based camera key: W.cam(cam, [W.shot({ t: 0, x, z, size: 'fs', az: 20 }), …], lt)
  const tmpV = new THREE.Vector3(), camR = new THREE.Vector3(), camU = new THREE.Vector3(), camF = new THREE.Vector3();
  function extras(tg) {
    for (const [k, o] of props) { if (!touched.has(k)) o.visible = false; else if (o.userData.tick) o.userData.tick(tg); }
    fx2.begin();
    if (motesReq) { const { n, col = '#fff3c8', near = 0.8, far = 9, spread = 1 } = motesReq; cam.updateMatrixWorld(); cam.matrixWorld.extractBasis(camR, camU, camF); camF.negate();
      const th = Math.tan(cam.fov * Math.PI / 360);
      for (let i = 0; i < n; i++) { const z = near + hashN(i * 1.7) * (far - near), y0 = (hashN(i * 2.9) * 2 - 1) * th * z * spread, x0 = (hashN(i * 4.3) * 2 - 1) * th * z * cam.aspect * spread;
        const drift = (tg * (0.05 + hashN(i) * 0.1) + hashN(i * 9.1)) % 1, yy = y0 + (drift - 0.5) * th * z * 0.6, xx = x0 + Math.sin(tg * 0.6 + i) * 0.05 * z;
        tmpV.copy(cam.position).addScaledVector(camF, z).addScaledVector(camR, xx).addScaledVector(camU, yy); const tw = 0.45 + 0.55 * Math.max(0, Math.sin(tg * (1.5 + hashN(i * 3) * 2) + i));
        fx2.put(tmpV.x, tmpV.y, tmpV.z, 0.015 * z + 0.01, tw * (0.55 + hashN(i * 5) * 0.45), col); } }
    for (const cb of fxReq) cb(fx2, tg, hashN);
    fx2.end();
  }
  // Lens clearance (reference study 2026-12-03): a story prop (or a direct child of one, e.g. a chair of the room
  // interior, up to 3 levels down) within 0.9 m of the lens, or within 1.6 m and between the camera and what it looks
  // at, or within 2.2 m and covering > 18 % of the frame, is hidden for that frame — unless it reaches back to the subject (a table
  // under the hands stays),
  // so tables/chairs/bottles never swallow half the frame or get sliced by the near plane. The prop being looked at
  // (its box contains the look point) is never hidden itself; only its children are tested.
  const bx = new THREE.Box3(), ray = new THREE.Ray(), hit = new THREE.Vector3(), lookV = new THREE.Vector3();
  const cv = new THREE.Vector3();
  function cover(b) {                     // fraction of the frame a near box covers (corners projected, clipped to the screen)
    let x0 = 1, x1 = -1, y0 = 1, y1 = -1;
    for (let i = 0; i < 8; i++) { cv.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(cam); if (cv.z > 1) return 1;
      x0 = Math.min(x0, cv.x); x1 = Math.max(x1, cv.x); y0 = Math.min(y0, cv.y); y1 = Math.max(y1, cv.y); }
    return Math.max(0, Math.min(1, x1) - Math.max(-1, x0)) * Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 4;
  }
  function lensClear() {
    const lk = cam.userData.look; if (!lk) return; lookV.copy(lk); const dist = cam.position.distanceTo(lookV);
    ray.origin.copy(cam.position); ray.direction.copy(lookV).sub(cam.position).normalize();
    const test = (o, depth) => {
      if (!o.visible) return; bx.setFromObject(o); if (bx.isEmpty()) return; bx.expandByScalar(0.08);
      if (bx.containsPoint(lookV)) { if (depth < 3) for (const c of o.children) test(c, depth + 1); return; }
      const near = bx.distanceToPoint(cam.position);
      if (near > 2.2) return;
      let far = 0; for (let i = 0; i < 8; i++) far = Math.max(far, cv.set(i & 1 ? bx.max.x : bx.min.x, i & 2 ? bx.max.y : bx.min.y, i & 4 ? bx.max.z : bx.min.z).distanceTo(cam.position));
      if (far > dist - 0.5 && !bx.containsPoint(cam.position)) { if (depth < 3) for (const c of o.children) test(c, depth + 1); return; }   // reaches back to the subject (table under the hands, cloth): keep it, test its parts (chairs)
      if (near < 0.9 || bx.containsPoint(cam.position) || (ray.intersectBox(bx, hit) && cam.position.distanceTo(hit) < dist - 0.6 && near < 1.6) || cover(bx) > 0.18) o.visible = false;
    };
    for (const [k, o] of props) if (touched.has(k)) test(o, 0);
  }
  const W3D = {
    set, mod, scene, cam, lib,
    /** render scene `sc` at local time lt into the 2D context (story units; ctx already scaled) */
    draw(ctx, sc, lt) {
      const tg = (sc.start || 0) + lt;
      set.begin(); touched.clear(); motesReq = null; gradeReq = null; lightReq = null; fxReq = [];
      sc.world(api, lt, tg, sc, cam);
      set.end(tg, cam);
      extras(tg);
      if (cfg.lensClear !== false) lensClear();
      if (sunL && !('k' in base)) { base.k = sunL.intensity; base.c = sunL.color.clone(); base.h = hemiL ? hemiL.intensity : 0; }
      if (lightReq && sunL) { base.dirty = true; sunL.intensity = lightReq.sun ?? sunL.intensity; if (lightReq.sunCol) sunL.color.set(lightReq.sunCol); if (hemiL && lightReq.hemi != null) hemiL.intensity = lightReq.hemi; }
      else if (base.dirty && sunL) { base.dirty = false; sunL.intensity = base.k; sunL.color.copy(base.c); if (hemiL) hemiL.intensity = base.h; }
      for (const [k, v] of Object.entries({ ...(set.state.grade || {}), ...(gradeReq || {}) })) if (post.grade[k]) post.grade[k].value = v;
      post.render(tg);
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(renderer.domElement, 0, 0, S.width, S.height); ctx.restore();
    },
  };
  window.W3D = W3D;
  return W3D;
}
