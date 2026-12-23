// core.js — canvas helpers, easing, beat grid, camera, captions, QA logging.
export const W = 1080, H = 1920;
export const S = { beat0: 0.232, period: 0.40635, timeline: null, qa: [] };

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const prog = (t, a, b) => clamp((t - a) / (b - a));
export const ease = {
  in: k => k * k * k, out: k => 1 - Math.pow(1 - k, 3), inOut: k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
  back: k => { const c = 1.70158; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },
  sine: k => -(Math.cos(Math.PI * k) - 1) / 2,
};
export function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// beat helpers (song time T)
export const beatIndex = T => Math.floor((T - S.beat0) / S.period);
export const beatPhase = T => { const p = (T - S.beat0) / S.period; return p - Math.floor(p); };
export const pulse = (T, decay = 6) => Math.exp(-beatPhase(T) * S.period * decay * 2); // 1 on the beat, decays
export const snap = T => S.beat0 + Math.round((T - S.beat0) / S.period) * S.period;

// colour
export function hex(c) { c = c.replace('#', ''); if (c.length === 3) c = [...c].map(x => x + x).join(''); return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]; }
export function rgba(c, a) { const [r, g, b] = hex(c); return `rgba(${r},${g},${b},${a})`; }
export function shade(c, k) { const [r, g, b] = hex(c); const f = x => Math.round(clamp(k < 0 ? x * (1 + k) : x + (255 - x) * k, 0, 255)); return `rgb(${f(r)},${f(g)},${f(b)})`; }
export function mix(c1, c2, k) { const a = hex(c1), b = hex(c2); return `rgb(${a.map((x, i) => Math.round(lerp(x, b[i], k))).join(',')})`; }

// shapes
export function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
export function ell(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2); }
export function capsule(g, x1, y1, x2, y2, w, col) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
export function poly(g, pts) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); }
export function linGrad(g, x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(Array.isArray(c) ? c[0] : i / (stops.length - 1), Array.isArray(c) ? c[1] : c)); return gr; }
export function radGrad(g, x, y, r0, r1, stops) { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach((c, i) => gr.addColorStop(Array.isArray(c) ? c[0] : i / (stops.length - 1), Array.isArray(c) ? c[1] : c)); return gr; }
export function glow(g, x, y, r, col, a = 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radGrad(g, x, y, 0, r, [rgba(col, 0.55 * a), rgba(col, 0.18 * a), rgba(col, 0)]); g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }

export const FONT = '"Montserrat", "Inter Display", sans-serif';
export function text(g, s, x, y, o = {}) {
  g.save(); g.font = `${o.weight || 900} ${o.size || 60}px ${o.font || FONT}`; g.textAlign = o.align || 'center'; g.textBaseline = o.base || 'middle';
  if (o.ls) g.letterSpacing = o.ls + 'px';
  if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = o.blur ?? 18; g.shadowOffsetY = o.sy ?? 4; }
  if (o.stroke) { g.lineWidth = o.stroke; g.strokeStyle = o.strokeColor || '#000'; g.lineJoin = 'round'; g.strokeText(s, x, y); }
  g.fillStyle = o.color || '#fff'; g.fillText(s, x, y); g.restore();
}
export function measure(g, s, size, weight = 900) { g.save(); g.font = `${weight} ${size}px ${FONT}`; const w = g.measureText(s).width; g.restore(); return w; }

// camera: zoom about a focus point, optional shake
export function camera(g, cam, fn) {
  g.save(); const z = cam.z ?? 1; const fx = cam.x ?? W / 2, fy = cam.y ?? H / 2;
  g.translate(W / 2, H / 2); if (cam.rot) g.rotate(cam.rot); g.scale(z, z); g.translate(-fx + (cam.sx || 0), -fy + (cam.sy || 0));
  fn(); g.restore();
}

// soft depth blur layer (draw fn into offscreen then blur)
let OFF = null;
export function blurred(g, px, fn) {
  if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; }
  const o = OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.setTransform(g.getTransform()); fn(o);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = `blur(${px}px)`; g.drawImage(OFF, 0, 0); g.filter = 'none'; g.restore();
}

// ---------------- captions (songifierr style: one chunk at a time, keyword yellow) ----------------
export const CAP = { y: 1330, size: 66, color: '#FFFFFF', hi: '#FFC93C' };
export function captions(g, T) {
  const tl = S.timeline; if (!tl) return;
  let cur = null;
  for (const L of tl.lines) for (const c of L.chunks) if (T >= c.t0 - 0.03 && T < c.t1 + (c === L.chunks[L.chunks.length - 1] ? 0.35 : 0)) cur = c;
  if (!cur) return;
  const k = ease.back(prog(T, cur.t0 - 0.03, cur.t0 + 0.14)); const a = prog(T, cur.t0 - 0.03, cur.t0 + 0.06);
  const raw = cur.text.toUpperCase(); const parts = raw.split(/(\*[^*]+\*)/).filter(Boolean);
  let size = CAP.size; const full = raw.replace(/\*/g, '');
  while (measure(g, full, size) > 940) size -= 2;
  const ws = parts.map(p => measure(g, p.replace(/\*/g, ''), size)); const tw = ws.reduce((s, w) => s + w, 0);
  g.save(); g.globalAlpha = a; g.translate(W / 2, CAP.y); g.scale(0.86 + 0.14 * k, 0.86 + 0.14 * k);
  let x = -tw / 2;
  parts.forEach((p, i) => {
    const hi = p.startsWith('*'); const s = p.replace(/\*/g, '');
    text(g, s, x, 0, { size, align: 'left', color: hi ? CAP.hi : CAP.color, shadow: 'rgba(0,0,0,.75)', blur: 14, sy: 3, stroke: 6, strokeColor: 'rgba(10,6,24,.55)' });
    x += ws[i];
  });
  g.restore();
}

// ---------------- QA: every character reports its body box each frame ----------------
export function qaBox(id, x, z, halfW, yTop, yBot, extra = {}) { S.qa.push({ id, x, z, l: x - halfW, r: x + halfW, t: yTop, b: yBot, order: S.qa.length, ...extra }); }
