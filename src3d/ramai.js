// src3d/ramai.js — environment density system (user rule 2026-12-04: "environment density masih kurang … props
// variatif sebarin di seluruh set … reduce popping muncul hilang random").
//
// A set (at build time) or a story (W.ramai) declares AREAS — pavements, market rows, platforms, yards — and a KIT
// (location type from src3d/bank.js). The system then fills every area, deterministically from its seed:
//   • dress props from the kit's prop bank (instanced per prototype: hundreds of props for a few draw calls), small
//     clutter at the front edge, wall pieces at the back, the walkway band kept clear;
//   • activity slots from the activity bank (chatting groups, vendor + buyer at a stall, bench sitters, sweepers,
//     porters, kids playing, buskers …) with their own props, every person animated from the 92-clip bank;
//   • walkers (solo and pairs) on the walkway band, with mixed gaits.
// Everything is built at 'padat' and shown by DENSITY (S.world3d.ramai or W.ramai('rame') per scene).
//
// Never in the way, never popping (camera corridor, kit.js block()):
//   • a prop, a slot or a walker that would get between the lens and the subject (or too close to the lens) at ANY
//     moment of the current scene's camera path is left out for that whole scene, so nothing appears/disappears
//     mid-shot; whatever still drifts close FADES smoothly (alpha from the corridor, the walkway ends and the distance
//     to story actors) instead of popping;
//   • which people get a card is decided per scene too (seen at any camera sample, nearest first, up to a budget);
//   • props overlapping a story actor or a story W.prop are hidden (story blocking wins), people fade out near them.
// All of it is a pure function of (scene camera keys, story time): every export worker renders the same frame.
import * as THREE from 'three';
import { rng, bake, charBillboard, block, blockAny, blockNow, CORR } from './kit.js';
import { PROPS, ACTS, KITS, LOOKS, DENSITY } from './bank.js';

const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const strSeed = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 99991; return h; };
const wpick = (w, u) => { const ks = Object.keys(w), tot = ks.reduce((a, k) => a + w[k], 0); let x = u * tot; for (const k of ks) { x -= w[k]; if (x <= 0) return k; } return ks[ks.length - 1]; };
const FRONT = { '+z': [0, 1], '-z': [0, -1], '+x': [1, 0], '-x': [-1, 0] };
const ARMS = ['armL', 'armR', 'elbowL', 'elbowR', 'reachL', 'reachR', 'frontL', 'frontR', 'behindL', 'behindR', 'point', 'hold', 'holdL', 'headY', 'headX', 'look', 'lookY', 'talk', 'tilt'];

/** register an area on a scene (call from a set's build()); the runtime builds and runs it.
 *  o: { x0, x1, z0, z1, front: '+z'|'-z'|'+x'|'-x' (side facing the road/viewer), kit: KITS key, seed,
 *       walk: [v0, v1] walkway band across the depth (0 = front edge, 1 = back edge; default [0.3, 0.65]),
 *       avoid: [[x0, z0, x1, z1], …] keep-clear rects, props: ×, people: ×, walkers: ×, (multipliers),
 *       looks, kids (look arrays, default from the kit), y (ground height, default 0.03) } */
export function area(scene, o) { (scene.userData.ramai ||= []).push(o); return o; }

export function runtime(scene) {
  const areas = [], protos = new Map(), inst = [], people = [], cards = new Map();
  const zero = new THREE.Matrix4().makeScale(0, 0, 0), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3(), yAx = new THREE.Vector3(0, 1, 0);

  // ---- prototypes: one baked group per (prop key, variant); instanced when it is plain meshes
  function proto(key, seed) {
    const v = seed % 3, id = key + '#' + v; if (protos.has(id)) return protos.get(id);
    const g = PROPS[key].make(v + 1); g.updateMatrixWorld(true); bake(g); g.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(g), parts = []; let plain = true;
    g.traverse((m) => { if (m === g) return; if (m.isInstancedMesh || m.isPoints || (m.isMesh && Array.isArray(m.material))) plain = false; else if (m.isMesh) parts.push({ geo: m.geometry, mat: m.material, mw: m.matrixWorld.clone(), cast: m.castShadow, recv: m.receiveShadow }); });
    const P = { id, key, g, box, parts, plain, list: [] }; protos.set(id, P); return P;
  }
  // ---- build one area
  function build(o, story = false) {
    const kit = KITS[o.kit] || KITS.jalanKota, seed = o.seed ?? strSeed(o.kit + o.x0 + ',' + o.z0), r = rng(seed);
    const [fx, fz] = FRONT[o.front || '+z'], alongX = fx === 0;   // long axis: x when the front faces ±z
    const len = alongX ? o.x1 - o.x0 : o.z1 - o.z0, dep = alongX ? o.z1 - o.z0 : o.x1 - o.x0, A = len * dep, y = o.y ?? 0.03;
    // local (u along, v depth 0 = front … 1 = back) → world
    const W = (u, v) => { const d = fx > 0 || fz > 0 ? 1 - v : v; return alongX ? [o.x0 + u, o.z0 + d * dep] : [o.x0 + d * dep, o.z0 + u]; };
    const backYaw = Math.atan2(fx, fz);   // yaw that faces the front (+z local of a prop = toward the road)
    const wb = o.walk || [0.3, 0.65], placed = [], avoid = o.avoid || [];
    const free = (x, z, rr) => { for (const [ax0, az0, ax1, az1] of avoid) if (x > ax0 - rr && x < ax1 + rr && z > az0 - rr && z < az1 + rr) return false;
      for (const p of placed) if ((p.x - x) ** 2 + (p.z - z) ** 2 < (p.r + rr + 0.08) ** 2) return false; return true; };
    const looks = o.looks || LOOKS[kit.looks] || LOOKS.new, kids = o.kids || LOOKS[kit.kids] || LOOKS.newKids;
    const era = o.era || kit.era, okEra = (e) => e === 'any' || era === 'any' || e === era;
    const ar = { o, kit, rank: [], items: [], ppl: [], story, key: o.key };
    const putProp = (key, x, z, ry, rank, group) => { const P = proto(key, Math.floor(r() * 3)); const it = { P, x, z, y, ry, rank, group, area: ar }; P.list.push(it); ar.items.push(it);
      const b = P.box, c = Math.cos(ry), s = Math.sin(ry); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
      for (const [lx, lz] of [[b.min.x, b.min.z], [b.max.x, b.min.z], [b.min.x, b.max.z], [b.max.x, b.max.z]]) { const wx = x + lx * c + lz * s, wz = z - lx * s + lz * c; x0 = Math.min(x0, wx); x1 = Math.max(x1, wx); z0 = Math.min(z0, wz); z1 = Math.max(z1, wz); }
      it.bb = [x0, z0, x1, z1]; it.h = b.max.y; it.r = Math.max(x1 - x0, z1 - z0) / 2; return it; };
    // 1. activity slots (first, they need the most room)
    const pk = Object.fromEntries(Object.entries(kit.acts).filter(([k]) => ACTS[k] && okEra(ACTS[k].era)));
    const nAct = Math.round(kit.people * A / 100 * (1 - kit.walk) / 1.8 * (o.people ?? 1));
    for (let i = 0; i < nAct; i++) { const key = wpick(pk, r()), def = ACTS[key], rr = def.r + (def.long ? def.long / 2 : 0);
      for (let tr = 0; tr < 24; tr++) { const u = rr + r() * Math.max(0.01, len - 2 * rr), v = r() < 0.5 ? r() * Math.max(0, wb[0] - 0.05) : wb[1] + 0.05 + r() * Math.max(0, 0.95 - wb[1]);
        const [x, z] = W(u, v); if (!free(x, z, rr)) continue; placed.push({ x, z, r: rr });
        const sd = Math.floor(r() * 9999), A2 = def.make(sd, era), yaw = backYaw + (r() - 0.5) * 0.5, c = Math.cos(yaw), s = Math.sin(yaw), L = (dx, dz) => [x + dx * c + dz * s, z - dx * s + dz * c], rank = r(), grp = { rank, id: `${o.kit}${seed}_${i}` };
        for (const p of A2.props || []) { const [px, pz] = L(p.dx, p.dz); if (PROPS[p.key] && okEra(PROPS[p.key].era)) putProp(p.key, px, pz, yaw + (p.ry || 0), rank, grp); }
        A2.members.forEach((m, j) => { const [mx, mz] = L(m.dx, m.dz), ms = sd * 7 + j, kid = !!m.kid, look = (kid ? kids : looks)[Math.floor(h1(ms) * (kid ? kids : looks).length)];
          const h = kid ? 1.1 + h1(ms * 3) * 0.12 : 1.58 + h1(ms * 3) * 0.14, fy = yaw + (m.face || 0);
          const sitY = m.sit ? 0.5 - 0.14 * h : 0;
          ar.ppl.push({ id: `${grp.id}m${j}`, grp, look, h, y: y + sitY, x: mx, z: mz, dir: [Math.sin(fy), Math.cos(fy)], anim: m.anim, expr: m.expr, sit: !!m.sit, move: m.move, ax: [s, c], ms }); });
        ar.rank.push(grp); break; } }
    // 2. dress props: wall pieces at the back, the rest at the front edge and between slots
    const pp = Object.fromEntries(Object.entries(kit.props).filter(([k]) => PROPS[k] && okEra(PROPS[k].era)));
    const nProp = Math.round(kit.propsPer100 * A / 100 * (o.props ?? 1));
    for (let i = 0; i < nProp; i++) { const key = wpick(pp, r()), wall = !!PROPS[key].wall, P = proto(key, 0), rr = Math.max(0.25, Math.max(P.box.max.x - P.box.min.x, P.box.max.z - P.box.min.z) / 2);
      for (let tr = 0; tr < 40; tr++) { const u = rr + r() * Math.max(0.01, len - 2 * rr), v = wall ? 0.97 - rr / dep - r() * 0.08 : (r() < 0.6 ? rr / dep + r() * Math.max(0, wb[0] - rr / dep) : wb[1] + r() * Math.max(0, 1 - wb[1] - rr / dep));
        const [x, z] = W(u, Math.max(0, Math.min(1, v))); if (!free(x, z, rr)) continue; placed.push({ x, z, r: rr });
        const rank = r(); putProp(key, x, z, wall ? backYaw : backYaw + (r() - 0.5) * 1.4, rank, { rank, id: `${o.kit}${seed}_p${i}` }); break; } }
    // 3. walkers on the walkway band (loop along the long axis, fade in/out at the ends)
    const nWalk = Math.round(kit.people * A / 100 * kit.walk * (o.walkers ?? 1));
    const GAITS = ['walk', 'walk', 'walk', 'strut', 'hurry', 'waddle', 'march', 'walk'];
    for (let i = 0; i < nWalk; i++) { const ws = seed * 13 + i, pair = h1(ws * 5) < 0.3, dirS = h1(ws * 7) < 0.5 ? 1 : -1, v = wb[0] + 0.1 * (wb[1] - wb[0]) + h1(ws * 11) * 0.8 * (wb[1] - wb[0]);
      const speed = 0.9 + h1(ws * 3) * 0.5, rank = h1(ws * 17), grp = { rank, id: `${o.kit}${seed}_w${i}` }, gait = GAITS[Math.floor(h1(ws * 19) * GAITS.length)];
      for (let j = 0; j < (pair ? 2 : 1); j++) { const kid = !pair && h1(ws * 23) < 0.12, L = kid ? kids : looks, look = L[Math.floor(h1(ws * 29 + j) * L.length)], h = kid ? 1.12 : 1.58 + h1(ws * 31 + j) * 0.14;
        ar.ppl.push({ id: `${grp.id}w${j}`, grp, look, h, y, walker: { u0: h1(ws * 37) * (len + 8), speed: kid ? speed * 1.3 : speed, dirS, v: Math.min(wb[1], v + j * 0.55 / dep), len, W, alongX, gait: kid ? 'skip' : gait }, ms: ws * 3 + j }); }
      ar.rank.push(grp); }
    areas.push(ar); return ar;
  }
  // ---- instancing (after every area of a batch is built)
  function instance() {
    for (const P of protos.values()) { const n = P.list.length; if (P.built === n || !n) continue;
      if (P.ims) for (const { im } of P.ims) { scene.remove(im); im.dispose(); } if (P.objs) for (const c of P.objs) scene.remove(c);   // a story area added items: rebuild this prototype's batch
      if (!inst.includes(P)) inst.push(P); P.built = n;
      if (P.plain) { P.ims = P.parts.map((pt) => { const im = new THREE.InstancedMesh(pt.geo, pt.mat, n); im.castShadow = pt.cast; im.receiveShadow = pt.recv; scene.add(im); return { im, mw: pt.mw }; }); }
      else P.objs = P.list.map(() => { const c = P.g.clone(); scene.add(c); return c; });
      P.list.forEach((it, i) => { it.i = i; it.mat = new THREE.Matrix4().compose(v3.set(it.x, it.y, it.z), q.setFromAxisAngle(yAx, it.ry), s3.set(1, 1, 1)); }); }
  }
  for (const o of scene.userData.ramai || []) build(o); instance();

  // ---- position of a person at story time tg → [x, z, dirX, dirZ, alpha]
  function posAt(p, tg) {
    if (p.walker) { const w = p.walker, L = w.len + 8, s = ((tg * w.speed + w.u0) % L + L) % L, u = (w.dirS > 0 ? s : L - s) - 4;
      const [x, z] = w.W(u, w.v), a = Math.min(1, Math.max(0, Math.min(u + 2, w.len + 2 - u) / 2.5)); return [x, z, w.alongX ? w.dirS : 0, w.alongX ? 0 : w.dirS, a]; }
    if (p.move && p.move.kind === 'pace') { const m = p.move, ph = ((tg * m.speed / m.len + h1(p.ms)) % 2 + 2) % 2, k = ph < 1 ? ph : 2 - ph, d = (k - 0.5) * m.len, sg = ph < 1 ? 1 : -1;
      return [p.x + p.ax[1] * d, p.z - p.ax[0] * d, p.ax[1] * sg, -p.ax[0] * sg, 1]; }
    if (p.move && p.move.kind === 'circle') { const m = p.move, a = tg * m.speed / m.r + (m.phase || 0) * Math.PI * 2; return [p.x + Math.cos(a) * m.r, p.z + Math.sin(a) * m.r, -Math.sin(a), Math.cos(a), 1]; }
    return [p.x, p.z, p.dir[0], p.dir[1], 1];
  }
  const camR = new THREE.Vector3();
  return {
    areas, build: (o, story) => { const a = build(o, story); instance(); return a; },
    /** per frame. ctx: { cam, corr (scene samples or null), tg, density (0…1), touched (Set of story area keys),
     *  actors: [[x, z]] story actor spots, boxes: [Box3] story prop boxes, budget } */
    update({ cam, corr, tg, density, touched, actors = [], boxes = [], budget = 70, maxD = 48 }) {
      const on = (ar) => !ar.story || touched.has(ar.key), corrS = corr && corr.length ? corr : null;
      const nearStory = (x, z, r) => { let a = 1; for (const [ax, az] of actors) { const d = Math.hypot(ax - x, az - z) - r; if (d < 1.2) a = Math.min(a, Math.max(0, (d - 0.4) / 0.8)); } return a; };
      const inBox = (b, x0, z0, x1, z1, m = 0.2) => b.max.x > x0 - m && b.min.x < x1 + m && b.max.z > z0 - m && b.min.z < z1 + m && b.min.y < 1.6;
      // groups blocked anywhere in the scene (a whole activity goes, never half of a chat)
      const groupOut = new Map(); let nCorr = 0, nStory = 0;
      const vis = (g) => g.rank < density;
      // props
      for (const P of inst) {
        P.list.forEach((it, i) => { let show = on(it.area) && vis(it.group);
          if (show && corrS) { const b = blockAny(corrS, [it.x, it.z], it.r * 0.8); if (b > 0.3) { show = false; groupOut.set(it.group, true); nCorr++; } }
          if (show) { for (const [ax, az] of actors) if (ax > it.bb[0] - 0.35 && ax < it.bb[2] + 0.35 && az > it.bb[1] - 0.35 && az < it.bb[3] + 0.35) { show = false; nStory++; break; } }
          if (show) for (const b of boxes) if (inBox(b, ...it.bb)) { show = false; nStory++; break; }
          it.shown = show;
          if (P.ims) for (const { im, mw } of P.ims) im.setMatrixAt(i, show ? m4.multiplyMatrices(it.mat, mw) : zero);
          else P.objs[i].visible = show, P.objs[i].position.set(it.x, it.y, it.z), P.objs[i].rotation.set(0, it.ry, 0); });
        if (P.ims) for (const { im } of P.ims) { im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); }
      }
      // people: candidates for this scene (stable: decided from the scene's camera samples)
      const cand = [];
      for (const ar of areas) { if (!on(ar)) continue; for (const p of ar.ppl) { if (!vis(p.grp)) continue;
        let dmin = 1e9;
        if (corrS) { let worst = 0; for (const s of corrS) { const [x, z] = posAt(p, s.tg), dx = x - s.px, dz = z - s.pz, D = dx * s.fx + dz * s.fz, X = dx * s.rx + dz * s.rz;
            if (D > -1 && D < maxD && Math.abs(X) < D * s.tanH * 1.15 + 2.5) dmin = Math.min(dmin, Math.hypot(dx, dz)); worst = Math.max(worst, block(s, x, z, 0.35, CORR.LENS_PEOPLE)); }
          if (worst > 0.05) { groupOut.set(p.grp, true); continue; } }
        else { const [x, z] = posAt(p, tg); dmin = Math.hypot(x - cam.position.x, z - cam.position.z); if (dmin > maxD) continue; }
        if (dmin < 1e9) cand.push([p, dmin]); } }
      const used = new Set(); cand.sort((a, b) => a[1] - b[1]);
      cam.updateMatrixWorld(); camR.set(1, 0, 0).applyQuaternion(cam.quaternion);
      for (const [p] of cand.slice(0, budget)) { if (groupOut.get(p.grp)) continue;
        const [x, z, dx, dz, aEnd] = posAt(p, tg), alpha = Math.min(aEnd, 1 - blockNow(cam, x, z, 0.35, CORR.LENS_PEOPLE), nearStory(x, z, 0.3));
        if (alpha <= 0.01) continue;
        let bb = cards.get(p.id); if (!bb) { bb = charBillboard(scene, { height: p.h, res: 320, light: 0.5, step: 12 }); bb.mesh.userData.ramai = true; cards.set(p.id, bb); }
        used.add(p.id); const cx = cam.position.x - x, cz = cam.position.z - z, cl = Math.hypot(cx, cz) || 1, toward = (dx * cx + dz * cz) / cl, side = dx * camR.x + dz * camR.z;
        const fo = toward < -0.25 ? { back: true, flip: side < 0, look: 0 } : { look: Math.max(-1, Math.min(1, side * 1.4)) };
        let o;
        if (p.walker) o = { walk: true, anim: p.walker.gait, expr: ['smile', 'calm', 'talk', 'smile'][p.ms % 4] };
        else if (p.sit) { const sp = window.ANIM ? window.ANIM.pose('sit', tg, { seed: p.ms }) : {}, cp = window.ANIM && p.anim ? window.ANIM.pose(typeof p.anim === 'string' ? p.anim : p.anim.pool[0], tg, { seed: p.ms }) : {};
          o = { ...sp, ...Object.fromEntries(ARMS.filter((k) => cp[k] !== undefined).map((k) => [k, cp[k]])), sit: false, autoAnim: false, expr: p.expr }; }
        else o = { anim: p.anim, expr: p.expr, walk: p.move && p.move.kind !== 'pace' ? true : undefined };
        bb.place(x, p.y, z); bb.show(true); bb.face(cam); bb.fade(alpha); bb.update(tg, { ...p.look, ...o, ...fo, t: tg, seed: p.ms });
      }
      for (const [id, bb] of cards) if (!used.has(id)) bb.show(false);
      return { props: inst.reduce((a, P) => a + P.list.filter((it) => it.shown).length, 0), people: used.size, corridorOut: nCorr, storyOut: nStory, groupsOut: groupOut.size };
    },
  };
}
export { DENSITY };
