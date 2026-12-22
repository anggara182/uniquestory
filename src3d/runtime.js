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
import * as RAMAI from './ramai.js';
import * as WK from './waktu.js';
import * as MG from './minggu.js';
import * as M2 from './minggu2.js';
import * as M3 from './minggu3.js';
import * as M4 from './minggu4.js';

export async function init(S) {
  const cfg = S.world3d, res = cfg.res || 0.667, W = Math.round(S.width * res), H = Math.round(S.height * res);
  const renderer = makeRenderer(W, H, { shadows: cfg.shadows !== false });
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, W / H, 0.25, 400); // near ≥ 0.25 keeps depth precision (no z-fighting on ground layers)
  // Safe frame: subject band above the captions (see kit safeFrame). S.world3d.safe = false turns it off.
  if (cfg.safe !== false && !/[?&]nosafe/.test(location.search)) { const cy = (S.caption && S.caption.y) || 0.76, bot = Math.min(0.74, cy - 0.035);
    KIT.safeFrame(cam, { top: 0.03, bottom: bot, ...(cfg.safe || {}) }); }
  // Animation bank (src/anim.js): every character without its own o.anim gets a seeded idle/walk variant. S.world3d.autoAnim = false turns it off.
  if (window.ANIM && cfg.autoAnim !== false) window.ANIM.autoOn = true;
  const mod = await import(`./sets/${cfg.set}.js`);
  const set = mod.build(scene, { W, H, ...(cfg.opts || {}) });
  // Anti z-fighting (user rule 2026-12-03, "lantai ngeglitch"): every big flat ground plane of the set is pushed back in
  // depth (polygonOffset +) so floors, roads, mats and room slabs laid on or at the same height as the ground always win.
  scene.traverse((m) => { const gp = m.isMesh && m.geometry && m.geometry.type === 'PlaneGeometry' && m.geometry.parameters;
    if (gp && gp.width * gp.height >= 10000 && Math.abs(m.rotation.x + Math.PI / 2) < 1e-3 && !Array.isArray(m.material)) {
      m.material = m.material.clone(); Object.assign(m.material, { polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 8 }); } });
  // Density system (src3d/ramai.js + bank.js): areas the set registered with RAMAI.area() are filled with props,
  // activities and walkers; stories add areas / change the density with W.ramai().
  const ram = RAMAI.runtime(scene), DENS = RAMAI.DENSITY;
  const post = makePost(renderer, scene, cam, W, H, { ao: 0, bloom: cfg.bloom ?? 0.26 });
  // ---- story-side extras available in every set: W.prop() (spawn any prop by key), W.motes() (dust in front of the
  // camera; disabled unless S.world3d.motes === true), W.grade() (override the set's colour grade). Props not requested in a frame are hidden.
  const hashN = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const lib = { THREE, KIT, P, Q, H: HD, L5, R, GAG, T, O, KR, N, S: SP, RAMAI, WK, MG, M2, M3, M4 }, props = new Map(), touched = new Set(), fx2 = KIT.particles(scene, 2000);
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
  // ---- camera corridor (kit.js corridor/block): every W.cam call samples the scene's whole camera path, so extras,
  // dress props and traffic can stay out of the lens–subject corridor for the WHOLE shot (no popping) and fade if close.
  let curSc = null, curBase = 0, corr = null, densReq = null; const storyAreas = new Set();
  const safeK = () => { const sf = cam.userData.safe; return sf ? 1 / (sf.bottom - sf.top) : 1; };
  if (set.api.cam) api.cam = (c, keys, lt) => { set.api.cam.call(api, c, keys, lt); if (curSc && Array.isArray(keys) && keys.length) corr = KIT.corridor(keys, curSc.dur || 0, curBase, c.aspect, safeK()); };
  // W.ramai('padat'|'rame'|'normal'|'sepi'|'kosong'|0…1|false) = density for this frame (default S.world3d.ramai ?? 'rame');
  // W.ramai(key, { x0, x1, z0, z1, front, kit, … }) = an extra story area (built once, shown in frames that call it).
  api.ramai = (a, b) => { if (a === false) densReq = 0; else if (typeof a === 'number') densReq = a; else if (typeof a === 'string' && !b && a in DENS) densReq = DENS[a];
    else if (typeof a === 'string' && b) { if (!ram.areas.some((x) => x.key === a)) ram.build({ ...b, key: a }, true); storyAreas.add(a); } };
  // ---- collision hitboxes (user rule 2026-12-04, "minimalisir clipping"): story actors are queued here and placed after
  // the scene's world() ran, once every W.prop of the frame exists. See resolveHits() below.
  const pend = [];
  if (set.api.actor) api.actor = (id, look, x, z, o = {}, opt = {}) => { pend.push({ id, look, x, z, o, opt }); };
  // o.prop = key of a W.prop (call W.prop first) → x/z/y/h come from that prop's bounding box, so the frame is aimed at the
  // object itself and not at its pivot (many props are modelled off-centre).
  const sb = new THREE.Box3(), sc3 = new THREE.Vector3();
  // o.who = actor id or [ids] (call W.actor first) → composition v3 (kit compose: eye line, headroom, thirds, lead room);
  // with o.who, o.prop joins the frame as a second subject; o.toward = prop key or [x, z] the actor looks at (gaze room).
  const pbox = (k) => { const p = props.get(k); if (!p) return null; sb.setFromObject(p); if (sb.isEmpty()) return null; sb.getCenter(sc3); return { prop: true, x: sc3.x, z: sc3.z, y: sb.min.y, h: sb.max.y - sb.min.y, w: Math.max(sb.max.x - sb.min.x, sb.max.z - sb.min.z) / 2 }; };
  const subjOf = (o) => { const ids = Array.isArray(o.who) ? o.who : [o.who]; const out = [];
    for (const id of ids) { const a = pend.find((q) => q.id === id); if (a) out.push({ x: a.x, z: a.z, y: o.y ?? a.opt.y ?? 0.02, h: a.opt.h || 1.6, dir: a.opt.dir, walk: !!(a.o && a.o.walk) }); }
    if (o.prop) { const b = pbox(o.prop); if (b) out.push(b); } return out; };
  const shot0 = (o) => { const p = o.prop && props.get(o.prop); if (p) { sb.setFromObject(p); sb.getCenter(sc3); o = { x: sc3.x, z: sc3.z, y: sb.min.y, h: sb.max.y - sb.min.y, ...o }; } return KIT.shot(o); };
  api.shot = (o) => { if (!o.who) return shot0(o); const subj = subjOf(o); if (!subj.length) { console.warn('[shot] no actor ' + o.who + ' (call W.actor before W.cam)'); return shot0(o); }
    let toward = o.toward; if (typeof toward === 'string') { const b = pbox(toward); toward = b ? [b.x, b.z] : null; }
    if (KIT.COMPOSE.off) { const m = subj[0]; return KIT.shot({ ...o, x: m.x, z: m.z, y: m.y, h: Math.max(...subj.map((q) => q.y + q.h)) - m.y, size: typeof o.size === 'number' ? o.size : ({ ws: 3.2, fs: 1.7, ms: 1.15, mcu: 0.7, cu: 0.42 }[o.size || 'ms']) * (m.h) * (subj.length > 1 ? 1.3 : 1), third: 0, el: 8 }); }
    return KIT.shot({ ...o, subj, toward, k: safeK() }); };          // subject-based camera key: W.cam(cam, [W.shot({ t: 0, x, z, size: 'fs', az: 20 }), …], lt)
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
  // Sign fit (user report 2026-12-10: "banyak yang kepotong ga rapi"): a floating story sign (L.R.papan without posts)
  // that is partly in the picture (centre not far outside) is pulled fully inside it: shrunk if wider/taller than the frame, then shifted along
  // the camera's right/up axes so no edge is cut (6 % margin). Signs whose centre is off-screen are left alone (they are
  // entering/leaving with a camera move). Position/scale are set again by W.prop every frame, so this stays deterministic.
  const sfC = new THREE.Vector3(), sfR = new THREE.Vector3(), sfU = new THREE.Vector3(), sfP = new THREE.Vector3(), sfB = new THREE.Box3();
  function signFit() {
    const M = 0.88; cam.updateMatrixWorld(); sfR.setFromMatrixColumn(cam.matrixWorld, 0).normalize(); sfU.setFromMatrixColumn(cam.matrixWorld, 1).normalize();
    const ndcBox = (o) => { sfB.setFromObject(o); let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (let i = 0; i < 8; i++) { sfP.set(i & 1 ? sfB.max.x : sfB.min.x, i & 2 ? sfB.max.y : sfB.min.y, i & 4 ? sfB.max.z : sfB.min.z).project(cam); if (sfP.z > 1 || sfP.z < -1) return null; x0 = Math.min(x0, sfP.x); x1 = Math.max(x1, sfP.x); y0 = Math.min(y0, sfP.y); y1 = Math.max(y1, sfP.y); }
      return { x0, x1, y0, y1 }; };
    const heads = []; for (const a of lastActs) { const h = a.opt.h || 1.6, y = a.opt.y ?? 0.02, r = 0.2 * h; let x0 = 9, x1 = -9, y0 = 9, y1 = -9, ok = true;
      for (const [ox, oy] of [[-r, 0.6 * h], [r, 0.6 * h], [-r, 1.04 * h], [r, 1.04 * h]]) { sfP.set(a.x, y + oy, a.z).addScaledVector(sfR, ox).project(cam); if (sfP.z > 1) { ok = false; break; } x0 = Math.min(x0, sfP.x); x1 = Math.max(x1, sfP.x); y0 = Math.min(y0, sfP.y); y1 = Math.max(y1, sfP.y); }
      if (ok && x1 > -1 && x0 < 1 && y1 > -1 && y0 < 1) heads.push({ x0, x1, y0, y1 }); }
    for (const [k, o] of props) {
      if (!touched.has(k) || !o.visible || !o.userData.sign || o.scale.x < 0.05) continue;
      // a sign out in the set can be swallowed by set geometry (awnings, roofs, trees): slide it along the camera
      // ray to 1.6 m from the lens and scale it by the same ratio, so it looks identical on screen but nothing covers it
      if (cam.userData.look) { sfB.setFromObject(o); sfB.getCenter(sfC); const dS = sfC.distanceTo(cam.position), dL = 1.6;   // 1.6 m: in front of every awning/roof/tree, behind the lens clearance
        if (dS > dL + 0.2) { const r = dL / dS, pv = sfP.copy(o.position).sub(cam.position).multiplyScalar(r); o.position.copy(cam.position).add(pv); o.scale.multiplyScalar(r); o.updateMatrixWorld(true); } }
      let b = ndcBox(o); if (!b) continue; const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2; if (Math.abs(cx) > 1.45 || Math.abs(cy) > 1.45 || b.x1 < -1 || b.x0 > 1 || b.y1 < -1 || b.y0 > 1) continue;   // any part on screen (centre not far out) → pull it all in
      const f = Math.min(1, (2 * M) / (b.x1 - b.x0), (2 * M) / (b.y1 - b.y0)); if (f < 1) { o.scale.multiplyScalar(f); o.updateMatrixWorld(true); b = ndcBox(o); if (!b) continue; }
      // NDC per metre along camera right / up at the sign's depth
      sfB.setFromObject(o); sfB.getCenter(sfC); const c0 = sfP.copy(sfC).project(cam).clone();
      const px = sfP.copy(sfC).add(sfR).project(cam).x - c0.x, py = sfP.copy(sfC).add(sfU).project(cam).y - c0.y;
      let dx = 0, dy = 0; if (b.x0 < -M) dx = -M - b.x0; else if (b.x1 > M) dx = M - b.x1; if (b.y1 > M) dy = M - b.y1; else if (b.y0 < -M) dy = -M - b.y0;
      if (dx && px > 1e-4) o.position.addScaledVector(sfR, dx / px); if (dy && py > 1e-4) o.position.addScaledVector(sfU, dy / py);
      // never over a face: a sign that now covers a story character's head goes above it (shrunk to the room left
      // under the top margin), or, without room, sideways off the head
      if (px < 1e-4 || py < 1e-4) continue;
      o.updateMatrixWorld(true); b = ndcBox(o); if (!b) continue;
      for (const h of heads) {
        if (b.x1 < h.x0 || b.x0 > h.x1 || b.y1 < h.y0 || b.y0 > h.y1) continue;
        const room = M - (h.y1 + 0.03), need = b.y1 - b.y0;
        if (room > need * 0.55) { const f2 = Math.min(1, room / need); if (f2 < 1) { o.scale.multiplyScalar(f2); o.updateMatrixWorld(true); b = ndcBox(o); if (!b) break; }
          o.position.addScaledVector(sfU, (h.y1 + 0.03 - b.y0) / py); }
        else { const roomL = h.x0 - 0.03 + M, roomR = M - (h.x1 + 0.03), left = roomL >= roomR, room2 = Math.max(roomL, roomR), w = b.x1 - b.x0;
          const f3 = Math.max(0.25, Math.min(1, room2 / w)); if (f3 < 1) { o.scale.multiplyScalar(f3); o.updateMatrixWorld(true); b = ndcBox(o); if (!b) break; }
          o.position.addScaledVector(sfR, (left ? h.x0 - 0.03 - b.x1 : h.x1 + 0.03 - b.x0) / px); }
        o.updateMatrixWorld(true); b = ndcBox(o); if (!b) break;
      }
    }
  }
  const lensHidden = [];   // parts hidden for one frame only: restored before the next frame (keeps every worker deterministic)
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
      if (near < 0.9 || bx.containsPoint(cam.position) || (ray.intersectBox(bx, hit) && cam.position.distanceTo(hit) < dist - 0.6 && near < 1.6) || cover(bx) > 0.18) { o.visible = false; lensHidden.push(o); }
    };
    for (const [k, o] of props) if (touched.has(k)) test(o, 0);
  }
  // Hitboxes. Character cards are flat, so "clipping" = a card slicing through a table/crate/cart/wall, or two cards in
  // the same spot. Per story actor, each frame (deterministic: pure geometry of this frame):
  //  1. body: 8 horizontal rays at knee and chest height against nearby solid meshes (story props + static set meshes),
  //     radius ≈ 0.13·h + 0.04 m; the actor is pushed out of whatever it touches;
  //  2. inside a small prop (feet inside a crate/table box): pushed out to the nearest side — or, for a sitting pose
  //     (sit / sitTalk / … or o.sit), seated ON it: y = box top − seat height, card moved to the box's camera side;
  //  3. card plane: if a small prop crosses the card plane within the body width, the actor steps in front of or behind
  //     it along the view axis (whichever side it was already on);
  //  4. actors closer than their two radii are pushed apart.
  // Moves are capped at 0.6 m (larger overlaps are left as authored). opt.collide = false / o.collide = false skips an
  // actor; riders (o.noLegs) and actors on raised floors keep their y. S.world3d.collide = false turns it all off.
  // QA: ?guides=1 logs every correction (W3D.hits).
  const RC = new THREE.Raycaster(); RC.camera = cam; const rv = new THREE.Vector3(), rd = new THREE.Vector3(), hb = new THREE.Box3(), fw = new THREE.Vector3(), rt = new THREE.Vector3();
  let staticMeshes = null;
  const solid = (m) => (m.isMesh || m.isInstancedMesh) && !m.userData.billboard && !m.isPoints && !m.isSprite && m.visible !== false
    && !(m.material && (Array.isArray(m.material) ? false : (m.material.transparent && !m.material.depthWrite)));
  const visibleUp = (m) => { for (let p = m; p; p = p.parent) if (p.visible === false) return false; return true; };
  function statics() {
    if (staticMeshes) return staticMeshes; scene.updateMatrixWorld(true); staticMeshes = [];
    const story = new Set([...props.values()]);
    scene.traverse((m) => { if (!solid(m)) return; for (let p = m; p; p = p.parent) if (story.has(p)) return;
      if (!m.geometry || m.isInstancedMesh) return; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();   // instanced town filler is far from actors
      const g = m.geometry.boundingBox; if (g.max.y - g.min.y < 0.25 && m.scale.y <= 1.5) return; staticMeshes.push({ m, g, b: new THREE.Box3() }); });
    return staticMeshes;
  }
  // world boxes from the CURRENT transforms (never cached across frames: every export worker starts at another time,
  // so a cache would make the result depend on the worker)
  const worldBoxes = (list) => { for (const s of list) s.b.copy(s.g).applyMatrix4(s.m.matrixWorld); return list; };
  const SITS = /^sit/;
  function resolveHits(tg) {
    const hits = [], acts = pend.map((p) => ({ ...p, x0: p.x, z0: p.z }));
    if (cfg.collide === false || NOCOL || !acts.length) return { acts, hits };
    cam.updateMatrixWorld(); cam.getWorldDirection(fw); fw.y = 0; fw.normalize(); rt.set(-fw.z, 0, fw.x);
    scene.updateMatrixWorld(); const st = worldBoxes(statics()), propList = [];
    for (const [k, o] of props) if (touched.has(k) && o.visible) { hb.setFromObject(o); if (!hb.isEmpty()) propList.push({ k, o, b: hb.clone() }); }
    for (const a of acts) {
      const { o, opt } = a; if (o.collide === false || opt.collide === false || o.noLegs || opt.y > 0.3) continue;
      const h = opt.h || 1.64, y0 = opt.y ?? 0.03, r = 0.13 * h + 0.04, seated = o.sit === true || (typeof o.anim === 'string' && SITS.test(o.anim));
      // 2. feet inside a small story prop
      for (const p of propList) { const b = p.b, sx = b.max.x - b.min.x, sz = b.max.z - b.min.z, top = b.max.y;
        if (sx > 3.5 || sz > 3.5 || top - y0 < 0.2 || b.min.y > y0 + 0.6) continue;
        if (a.x < b.min.x - 0.02 || a.x > b.max.x + 0.02 || a.z < b.min.z - 0.02 || a.z > b.max.z + 0.02) continue;
        const cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2, half = Math.abs(fw.x) * sx / 2 + Math.abs(fw.z) * sz / 2;
        if (seated && top - y0 < 1.0) { const seat = h * 0.14; a.y = top - seat; const d = -half - 0.02; a.x = cx + fw.x * d; a.z = cz + fw.z * d; hits.push(`${a.id}: seated on ${p.k}`); continue; }
        const opts = [[b.min.x - r, a.z], [b.max.x + r, a.z], [a.x, b.min.z - r], [a.x, b.max.z + r]].map(([x, z]) => [x, z, Math.hypot(x - a.x, z - a.z)]).sort((u, v) => u[2] - v[2]);
        if (opts[0][2] <= 0.6) { a.x = opts[0][0]; a.z = opts[0][1]; hits.push(`${a.id}: out of ${p.k}`); }
      }
      if (a.y !== undefined) continue;   // seated: done
      // 1. body rays
      const near = (b) => b.distanceToPoint(rv.set(a.x, y0 + 0.6, a.z)) < r + 0.5;
      const cands = [...propList.filter((p) => near(p.b)).map((p) => p.o), ...st.filter((s) => near(s.b) && visibleUp(s.m)).map((s) => s.m)];
      if (cands.length) for (let it = 0; it < 2; it++) {
        let px = 0, pz = 0, n = 0;
        for (const hy of [0.32, 0.95]) for (let k = 0; k < 8; k++) { const an = k * Math.PI / 4; rd.set(Math.cos(an), 0, Math.sin(an)); RC.set(rv.set(a.x, y0 + hy * h / 1.64, a.z), rd); RC.far = r;
          const hit = RC.intersectObjects(cands, true).find((q) => solid(q.object)); if (hit) { px -= rd.x * (r - hit.distance); pz -= rd.z * (r - hit.distance); n++; } }
        if (!n) break; const L = Math.hypot(px, pz); if (L < 0.005) break; const kk = Math.min(1, 0.3 / L); a.x += px * kk; a.z += pz * kk; if (it === 0) hits.push(`${a.id}: pushed ${Math.min(L, 0.3).toFixed(2)} m`);
      }
      // 3. card plane through a small prop
      const w = 0.17 * h, depth = (x, z) => x * fw.x + z * fw.z, lat = (x, z) => x * rt.x + z * rt.z;
      for (const p of propList) { const b = p.b; if (b.max.x - b.min.x > 3 || b.max.z - b.min.z > 3 || b.min.y > y0 + h * 0.8 || b.max.y < y0 + 0.15) continue;
        let d0 = 1e9, d1 = -1e9, l0 = 1e9, l1 = -1e9; for (const [x, z] of [[b.min.x, b.min.z], [b.max.x, b.min.z], [b.min.x, b.max.z], [b.max.x, b.max.z]]) { const d = depth(x, z), l = lat(x, z); d0 = Math.min(d0, d); d1 = Math.max(d1, d); l0 = Math.min(l0, l); l1 = Math.max(l1, l); }
        const da = depth(a.x, a.z), la = lat(a.x, a.z); if (da <= d0 || da >= d1 || la + w < l0 || la - w > l1) continue;
        const toFront = d0 - 0.05 - da, toBack = d1 + 0.05 - da, mv = da - d0 < d1 - da ? toFront : toBack;
        if (Math.abs(mv) <= 0.6) { a.x += fw.x * mv; a.z += fw.z * mv; hits.push(`${a.id}: card off ${p.k} (${mv.toFixed(2)} m)`); }
      }
    }
    // 4. actor vs actor
    for (let i = 0; i < acts.length; i++) for (let j = i + 1; j < acts.length; j++) { const A = acts[i], B = acts[j];
      if ([A, B].some((q) => q.o.collide === false || q.opt.collide === false || q.o.noLegs)) continue;
      if (Math.abs((A.y ?? A.opt.y ?? 0) - (B.y ?? B.opt.y ?? 0)) > 0.5) continue;
      const ra = 0.13 * (A.opt.h || 1.64) + 0.04, rb = 0.13 * (B.opt.h || 1.64) + 0.04; let dx = B.x - A.x, dz = B.z - A.z, d = Math.hypot(dx, dz);
      if (d >= ra + rb - 0.02) continue; if (d < 1e-3) { dx = rt.x; dz = rt.z; d = 1; } const m = Math.min(0.3, (ra + rb - d) / 2);
      A.x -= dx / d * m; A.z -= dz / d * m; B.x += dx / d * m; B.z += dz / d * m; hits.push(`${A.id}↔${B.id}: apart ${(2 * m).toFixed(2)} m`); }
    return { acts, hits };
  }
  function flushActors(tg, base) {
    if (!pend.length) return; const { acts, hits } = resolveHits(tg); pend.length = 0; W3D.hits = hits; lastActs = acts;
    if (hits.length && GUIDES) console.log(`[hitbox t=${tg.toFixed(2)}] ` + hits.join(' · '));
    for (const a of acts) set.api.actor.call(api, a.id, a.look, a.x, a.z, a.o.anim !== undefined && a.o.animBase === undefined ? { ...a.o, animBase: base } : a.o, a.y !== undefined ? { ...a.opt, y: a.y } : a.opt);
  }
  let lastActs = [];
  const GUIDES = typeof location !== 'undefined' && /[?&]guides=/.test(location.search), NOCOL = typeof location !== 'undefined' && /[?&]nocollide/.test(location.search), NORAMAI = typeof location !== 'undefined' && /[?&]noramai/.test(location.search);
  const W3D = {
    set, mod, scene, cam, lib,
    /** render scene `sc` at local time lt into the 2D context (story units; ctx already scaled) */
    draw(ctx, sc, lt) {
      const tg = (sc.start || 0) + lt;
      set.begin(); touched.clear(); motesReq = null; gradeReq = null; lightReq = null; fxReq = [];
      for (const o of lensHidden) o.visible = true; lensHidden.length = 0;
      pend.length = 0; lastActs = []; curSc = sc; curBase = tg - lt; corr = null; densReq = null; storyAreas.clear();
      // format v3 hook card: the safe band starts under the card while it is up, then tilts back (ENG.hookFrame)
      if (cam.userData.safe) { const sf = cam.userData.safe; sf._top0 ??= sf.top; const hf = window.ENG.hookFrame(S, tg);
        const top = hf.k > 0 ? sf._top0 + (Math.max(sf._top0, hf.top) - sf._top0) * hf.k : sf._top0; if (top !== sf.top) { sf.top = top; cam.updateProjectionMatrix(); } }
      sc.world(api, lt, tg, sc, cam);
      cam.userData.corridor = corr; cam.userData.corrNow = corr ? KIT.corrNow(cam, cam.aspect, safeK()) : null;
      flushActors(tg, tg - lt);
      set.end(tg, cam);
      { const boxes = []; for (const [k, o] of props) if (touched.has(k) && o.visible) { const b = new THREE.Box3().setFromObject(o); if (!b.isEmpty() && b.max.x - b.min.x < 12 && b.max.z - b.min.z < 12) boxes.push(b); }
        const dn = NORAMAI ? 0 : densReq ?? (cfg.ramai === false ? 0 : typeof cfg.ramai === 'number' ? cfg.ramai : DENS[cfg.ramai || 'rame']);
        W3D.ramai = ram.update({ cam, corr, tg, density: dn, touched: storyAreas, actors: lastActs.map((a) => [a.x, a.z]), boxes });
        if (GUIDES) console.log(`[ramai t=${tg.toFixed(2)}] props ${W3D.ramai.props} · people ${W3D.ramai.people} · out: corridor ${W3D.ramai.corridorOut} story ${W3D.ramai.storyOut} groups ${W3D.ramai.groupsOut} · density ${dn}`); }
      // set extras (presets): fade smoothly by the corridor instead of popping (kit lensBlock only skips fully blocking ones)
      for (const m of scene.children) { if (!m.userData.billboard || !m.userData.fade || m.userData.ramai || !(m.userData.bbRes < 600)) continue;
        const a = m.visible && cam.userData.corrNow ? 1 - KIT.blockNow(cam, m.position.x, m.position.z, 0.3, KIT.CORR.LENS_PEOPLE) : 1; if (a < 0.999 || (m.userData.alpha ?? 1) < 0.999) m.userData.fade(a); }
      extras(tg);
      if (cfg.lensClear !== false) lensClear();
      if (cfg.signFit !== false) signFit();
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
