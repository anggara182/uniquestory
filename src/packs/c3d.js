/* src/packs/c3d.js — helpers shared by 3D stories (S.packs: ["bean", "c3d"]): camera keys + the house overlay style.
 * House overlay style = "Glass" (chosen 2026-11-30): frosted dark glass (the frame behind is blurred + darkened), a 2 px
 * hairline border, soft drop shadow, white Inter type, small spaced-caps kicker with an accent dot, accent colours below.
 *   C3D.panel(ctx, x, y, w, h, { r, a })                       glass rectangle (container for any diagram)
 *   C3D.label(ctx, lt, title, sub, { kicker, y, accent })      title / name card (fades + rises in over 0.4 s)
 *   C3D.tag(ctx, cx, cy, text, accent, a)                      glass pill with an accent dot (accent = colour or key)
 *   C3D.card(ctx, lt, rows, { title, y0, note })               data card: rows of [label, value, fraction 0..1, colour]
 *   C3D.kicker(ctx, x, y, text, accent)                        small spaced caps with a dot (for custom panels)
 *   C3D.A = accents { gold, red, blue, green, pink, white }
 * The blur is done in an offscreen canvas (no clip paths on the main context — those blanked whole frames). */
(function (root) {
  const { clamp, seg, ease } = root.ENG;
  const A = { gold: '#ffd166', red: '#ff6b6b', blue: '#5ec8ff', green: '#7ae582', pink: '#ff8fc8', white: '#ffffff' };
  const col = (c) => A[c] || c || A.gold;
  let off = null, offC = null;
  const font = (ctx, w, s) => { ctx.font = `${w} ${s}px Inter, "Helvetica Neue", Arial, sans-serif`; };
  const fit = (ctx, t, w, wt, sz, min = 26) => { font(ctx, wt, sz); while (sz > min && ctx.measureText(t).width > w) { sz -= 2; font(ctx, wt, sz); } return sz; };
  /** frosted glass: blur the pixels already on the canvas under (x,y,w,h), darken, mask to a rounded rect, draw back */
  function panel(ctx, x, y, w, h, { r = 34, a = 1, shadow = true } = {}) {
    if (a <= 0 || w <= 0 || h <= 0) return;
    const m = ctx.getTransform(), sx = Math.hypot(m.a, m.b) || 1, sy = Math.hypot(m.c, m.d) || 1, pad = 36;
    const dx = x * m.a + m.e, dy = y * m.d + m.f, dw = Math.max(1, Math.round(w * sx)), dh = Math.max(1, Math.round(h * sy)), dp = Math.round(pad * sx);
    if (!off) { off = document.createElement('canvas'); offC = off.getContext('2d'); }
    if (off.width !== dw + 2 * dp || off.height !== dh + 2 * dp) { off.width = dw + 2 * dp; off.height = dh + 2 * dp; }
    offC.setTransform(1, 0, 0, 1, 0, 0); offC.globalCompositeOperation = 'source-over'; offC.clearRect(0, 0, off.width, off.height);
    offC.filter = `blur(${Math.max(2, Math.round(18 * sx))}px) brightness(0.55) saturate(1.2)`;
    offC.drawImage(ctx.canvas, Math.round(dx) - dp, Math.round(dy) - dp, off.width, off.height, 0, 0, off.width, off.height); offC.filter = 'none';
    offC.fillStyle = 'rgba(14,18,28,0.38)'; offC.fillRect(0, 0, off.width, off.height);
    offC.globalCompositeOperation = 'destination-in'; offC.beginPath(); offC.roundRect(dp, dp, dw, dh, r * sx); offC.fillStyle = '#000'; offC.fill(); offC.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.globalAlpha *= a;
    if (shadow) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14; ctx.beginPath(); ctx.roundRect(x + 4, y + 4, w - 8, h - 8, r); ctx.fillStyle = 'rgba(10,12,18,0.5)'; ctx.fill(); ctx.restore(); }
    ctx.drawImage(off, dp, dp, dw, dh, x, y, w, h);
    ctx.beginPath(); ctx.roundRect(x + 1, y + 1, w - 2, h - 2, r); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.stroke();
    ctx.restore();
  }
  const P = 40;   // inner padding of every glass element
  /** kicker: accent dot whose left edge sits on x, then spaced caps; baseline at y */
  function kicker(ctx, x, y, t, accent = 'gold', al = 'left') {
    font(ctx, 700, 26); ctx.letterSpacing = '4px'; const w = ctx.measureText(t).width - 4, full = 16 + 14 + w, x0 = al === 'center' ? x - full / 2 : x;
    ctx.fillStyle = col(accent); ctx.beginPath(); ctx.arc(x0 + 8, y - 9, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.72)'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(t, x0 + 30, y); ctx.letterSpacing = '0px';
    return full;
  }
  /** title card: hugs its text, centred; equal padding all round; kicker / title / subtitle share one left edge */
  function label(ctx, lt, title, sub, { kicker: k, y = 250, accent = 'gold', maxW = 900 } = {}) {
    const a = ease.outCubic(clamp(lt / 0.4)); if (a <= 0) return;
    const ts = fit(ctx, title, maxW - 2 * P, 800, 60, 34), tw = ctx.measureText(title).width; let sw = 0, ss = 38; if (sub) { ss = fit(ctx, sub, maxW - 2 * P, 500, 38, 24); sw = ctx.measureText(sub).width; }
    let kw = 0; if (k) { font(ctx, 700, 26); ctx.letterSpacing = '4px'; kw = 30 + ctx.measureText(k).width - 4; ctx.letterSpacing = '0px'; }
    const w = Math.min(maxW, Math.max(420, Math.max(tw, sw, kw) + 2 * P)), x = 540 - w / 2;
    const capT = ts * 0.73, capS = ss * 0.73, kH = k ? 19 : 0, gapK = k ? 24 : 0, gapS = sub ? 24 : 0;
    const h = P + kH + gapK + capT + (sub ? gapS + capS + ss * 0.22 : ts * 0.06) + P;
    ctx.save(); ctx.translate(0, (1 - a) * 24); panel(ctx, x, y, w, h, { a }); ctx.globalAlpha *= a;
    let yy = y + P; if (k) { kicker(ctx, x + P, yy + kH, k, accent); yy += kH + gapK; }
    font(ctx, 800, ts); ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(title, x + P, yy + capT); yy += capT;
    if (sub) { font(ctx, 500, ss); ctx.fillStyle = 'rgba(255,255,255,0.78)'; ctx.fillText(sub, x + P, yy + gapS + capS); }
    ctx.restore();
  }
  /** pill: equal left/right padding, dot + text centred vertically */
  function tag(ctx, cx, cy, t, accent = 'gold', a = 1) {
    if (a <= 0) return; ctx.save(); const sz = fit(ctx, t, 700, 700, 36, 24), tw = ctx.measureText(t).width, pad = 30, h = 74, w = pad + 16 + 14 + tw + pad, x = cx - w / 2, y = cy - h / 2;
    ctx.translate(0, (1 - a) * 14); panel(ctx, x, y, w, h, { r: h / 2, a });
    ctx.globalAlpha *= a; ctx.fillStyle = col(accent); ctx.beginPath(); ctx.arc(x + pad + 8, cy, 8, 0, Math.PI * 2); ctx.fill();
    font(ctx, 700, sz); ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(t, x + pad + 30, cy + sz * 0.36); ctx.restore();
  }
  /** data card: rows of [label, value, fraction (0..1 bar), colour]; optional note line at the bottom */
  function card(ctx, lt, rows, { title = '', y0 = 380, note = '', noteCol = 'gold' } = {}) {
    const a = ease.outCubic(seg(lt, 0.05, 0.45)); if (a <= 0) return; const x0 = 120, w = 840, h = (title ? 96 : 40) + rows.length * 112 + (note ? 76 : 20);
    ctx.save(); ctx.translate(0, (1 - a) * 24); panel(ctx, x0, y0, w, h, { a }); ctx.globalAlpha *= a;
    let y = y0 + 40; if (title) { font(ctx, 700, 26); ctx.letterSpacing = '4px'; ctx.fillStyle = 'rgba(255,255,255,0.68)'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(title.toUpperCase(), x0 + 50, y + 19); ctx.letterSpacing = '0px'; y += 56; }
    rows.forEach(([l, v, f, c], i) => { const yy = y + 50 + i * 112, g = ease.outCubic(seg(lt, 0.3 + i * 0.35, 1.0 + i * 0.35));
      fit(ctx, l, 560, 600, 36, 24); ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(l, x0 + 50, yy); font(ctx, 800, 40); ctx.textAlign = 'right'; ctx.fillText(v, x0 + w - 50, yy);
      if (f != null) { ctx.beginPath(); ctx.roundRect(x0 + 50, yy + 22, w - 100, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fill(); const fw = (w - 100) * clamp(f) * g; if (fw > 1) { ctx.beginPath(); ctx.roundRect(x0 + 50, yy + 22, fw, 14, 7); ctx.fillStyle = col(c || 'blue'); ctx.fill(); } } });
    if (note) { font(ctx, 800, 40); ctx.textAlign = 'left'; ctx.fillStyle = col(noteCol); ctx.fillText(note, x0 + 50, y0 + h - 34); }
    ctx.restore();
  }
  root.C3D = { k: (t, pos, look, fov = 40) => ({ t, pos, look, fov }), A, panel, label, tag, card, kicker, fit };
})(typeof window !== 'undefined' ? window : globalThis);
