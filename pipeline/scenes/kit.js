// kit.js — v3 shared toolkit: shot runner (whip/fade transitions + handheld camera), props and sets used by every song.
import { W, H, S, CAP, clamp, lerp, prog, ease, rr, ell, poly, linGrad, radGrad, glow, rgba, shade, text, captions, camera, blurred, pulse, beatIndex, rng, qaBox } from '../engine/core.js';
import { person, CAST } from '../engine/character.js';
import { PAL, neon, bokeh, skyline, stringLights } from './sets.js';
import { rain, finish, msgBubble, heart, thought } from './brightside2.js';
export { rain, msgBubble, heart, thought };

export const punch = (T, t0, amt = 0.06) => 1 + amt * (1 - ease.out(prog(T, t0, t0 + 0.32)));
export const walkPh = T => (T - S.beat0) / (2 * S.period) + 0.25;
// position along a walk that starts/ends with easing; returns [x, walking?]
export function walkTo(T, t0, t1, x0, x1) { const k = prog(T, t0, t1); return [lerp(x0, x1, ease.inOut(k)), k > 0.02 && k < 0.98]; }

// ---------------------------------------------------------------- shot runner
// SHOTS: [t0, t1, capY, fn, trans]  trans: 'whip' (default) | 'fade' | 'cut' | 'dip' | 'up'
const TR = 0.3;
function handheld(g, T, fn) {
  g.save(); g.translate(W / 2, H / 2); g.rotate(0.0045 * Math.sin(T * 0.63)); g.scale(1.025, 1.025);
  g.translate(-W / 2 + 7 * Math.sin(T * 0.81) + 3 * Math.sin(T * 2.3), -H / 2 + 5 * Math.sin(T * 1.07)); fn(); g.restore();
}
export function runShots(g, T, SHOTS) {
  let i = SHOTS.findIndex(s => T >= s[0] && T < s[1]); if (i < 0) i = SHOTS.length - 1;
  const sh = SHOTS[i]; S.shot = i; const tr = sh[4] || 'whip';
  const dt = T - sh[0];
  if (i > 0 && dt < TR && tr !== 'cut') {
    const k = ease.inOut(dt / TR), prev = SHOTS[i - 1], tp = Math.min(T, prev[1] - 0.001), n = S.qa.length;
    if (tr === 'whip' || tr === 'up') {
      const ax = tr === 'whip' ? W : 0, ay = tr === 'up' ? -H : 0, dir = i % 2 ? 1 : -1;
      handheld(g, tp, () => { g.save(); g.translate(-ax * k * dir * 1.05, -ay * k * 1.05); prev[3](g, tp); g.restore(); }); S.qa.length = n;
      handheld(g, T, () => { g.save(); g.translate(ax * (1 - k) * dir * 1.05, ay * (1 - k) * 1.05); sh[3](g, T); g.restore(); });
      const a = Math.sin(k * Math.PI); g.save(); g.globalAlpha = a * 0.55; g.fillStyle = '#fff';
      const r = rng(i * 7); for (let j = 0; j < 26; j++) { if (tr === 'whip') g.fillRect(-200 + r() * (W + 400), r() * H, 200 + r() * 500, 2 + r() * 5); else g.fillRect(r() * W, -200 + r() * (H + 400), 2 + r() * 5, 200 + r() * 600); }
      g.restore();
    } else if (tr === 'fade') {
      handheld(g, tp, () => prev[3](g, tp)); S.qa.length = n; g.save(); g.globalAlpha = k; handheld(g, T, () => sh[3](g, T)); g.restore();
    } else if (tr === 'dip') {
      if (k < 0.5) { handheld(g, tp, () => prev[3](g, tp)); S.qa.length = n; g.fillStyle = `rgba(0,0,0,${k * 2})`; g.fillRect(0, 0, W, H); }
      else { handheld(g, T, () => sh[3](g, T)); g.fillStyle = `rgba(0,0,0,${2 - k * 2})`; g.fillRect(0, 0, W, H); }
    }
  } else handheld(g, T, () => sh[3](g, T));
  finish(g, T);
  const keep = CAP.y; CAP.y = sh[2]; captions(g, T); CAP.y = keep;
  S.qa.forEach(q => (q.shot = S.shot));
}

// ---------------------------------------------------------------- characters
export const MAYA = { skin: '#b9825a', hair: 'long', hairCol: '#1e1418', eye: '#3a2418', top: 'sweater', topCol: '#9b6bd6', pants: '#5a7ab0', shoes: '#f2ede6', female: true };
export const BLONDE = { skin: '#f6d7bf', hair: 'long', hairCol: '#f0d27a', eye: '#3f7ac0', top: 'tee', topCol: '#ff8ab8', pants: '#2b2b45', shoes: '#fff', female: true };
export const JANE = { skin: '#f3d2b4', hair: 'bob', hairCol: '#e8c46a', eye: '#3f6a8a', top: 'sweater', topCol: '#d8323f', pants: '#2b2b45', shoes: '#f2ede6', female: true };

// ---------------------------------------------------------------- props
export function tears(g, x, y, s, T, k) {
  if (k <= 0) return;
  [-1, 1].forEach(sd => {
    const ex = x + sd * 22 * s, ey = y - 530 * s, len = 70 * s * k;
    g.fillStyle = 'rgba(150,210,255,.55)'; rr(g, ex - 3 * s, ey, 6 * s, len, 3 * s); g.fill();
    const dk = ((T * 0.9 + (sd > 0 ? 0.4 : 0)) % 1), dy = ey + len * dk; g.fillStyle = 'rgba(170,225,255,.95)';
    g.beginPath(); g.moveTo(ex, dy - 9 * s); g.quadraticCurveTo(ex + 7 * s, dy + 4 * s, ex, dy + 7 * s); g.quadraticCurveTo(ex - 7 * s, dy + 4 * s, ex, dy - 9 * s); g.fill();
  });
}
export function bubble(g, s, x, y, mine, k = 1) {
  if (k <= 0) return; g.font = '800 34px "Montserrat"'; const w = g.measureText(s).width + 60; const bx = mine ? x - w : x;
  g.save(); g.translate(bx + w / 2, y); g.scale(k, k);
  g.fillStyle = mine ? '#7b5cff' : '#e3dfeb'; rr(g, -w / 2, -40, w, 80, 36); g.fill();
  text(g, s, 0, 1, { size: 34, color: mine ? '#fff' : '#1a1424', weight: 800 }); g.restore();
}
export function speech(g, s, x, y, k, tailX, tailY) {
  if (k <= 0) return; g.save(); g.font = '900 38px "Montserrat"'; const w = g.measureText(s).width + 70;
  g.translate(x, y); g.scale(k, k); g.fillStyle = 'rgba(0,0,0,.25)'; rr(g, -w / 2 + 6, -44 + 8, w, 88, 40); g.fill();
  g.fillStyle = '#fff'; rr(g, -w / 2, -44, w, 88, 40); g.fill();
  if (tailX != null) { poly(g, [[-20, 30], [20, 30], [(tailX - x) / k * 0.5, (tailY - y) / k * 0.5]]); g.fill(); }
  text(g, s, 0, 2, { size: 38, color: '#1a1424', weight: 900 }); g.restore();
}
export function burst(g, x, y, r, k, col = '#ff3b4f', s = '#@!%') {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(Math.sin(k * 9) * 0.1); g.fillStyle = col; g.beginPath();
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr_ = i % 2 ? r : r * 0.72; i ? g.lineTo(Math.cos(a) * rr_ * 1.3, Math.sin(a) * rr_) : g.moveTo(Math.cos(a) * rr_ * 1.3, Math.sin(a) * rr_); }
  g.closePath(); g.fill(); text(g, s, 0, 4, { size: r * 0.5, color: '#fff' }); g.restore();
}
export function smileMask(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.2)'; ell(g, 6, 8, 74, 84); g.fill(); g.fillStyle = '#ffd84a'; ell(g, 0, 0, 74, 84); g.fill();
  g.fillStyle = '#2a1a14'; ell(g, -24, -18, 9, 13); g.fill(); ell(g, 24, -18, 9, 13); g.fill();
  g.strokeStyle = '#2a1a14'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(0, 4, 40, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); g.restore();
}
export function bowtie(g, x, y, s) { g.fillStyle = '#1a1424'; poly(g, [[x, y], [x - 34 * s, y - 18 * s], [x - 34 * s, y + 18 * s]]); g.fill(); poly(g, [[x, y], [x + 34 * s, y - 18 * s], [x + 34 * s, y + 18 * s]]); g.fill(); ell(g, x, y, 9 * s, 9 * s); g.fill(); }
export function crown(g, x, y, s, k = 1) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * k, s * k);
  glow(g, 0, -20, 120, '#ffd25c', 0.5); g.fillStyle = '#ffd25c'; poly(g, [[-80, 30], [-90, -60], [-45, -10], [0, -80], [45, -10], [90, -60], [80, 30]]); g.fill();
  g.fillStyle = '#e0a020'; g.fillRect(-80, 14, 160, 18); ['#ff4f8a', '#5ac8ff', '#ff4f8a'].forEach((c, i) => { g.fillStyle = c; ell(g, -45 + i * 45, 0, 10, 10); g.fill(); }); g.restore();
}
export function flowers(g, x, y, s, droop = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(droop * 0.8);
  g.strokeStyle = '#3a8a4a'; g.lineWidth = 6; [-14, 0, 14].forEach(d => { g.beginPath(); g.moveTo(0, 60); g.lineTo(d, -40); g.stroke(); });
  [[-16, -48, '#ff5e8a'], [0, -62, '#ffd25c'], [16, -48, '#ff5e8a'], [-6, -34, '#c99bff'], [10, -32, '#ff8a5a']].forEach(([fx, fy, c]) => { g.fillStyle = c; ell(g, fx, fy, 16, 16); g.fill(); g.fillStyle = '#fff3b0'; ell(g, fx, fy, 5, 5); g.fill(); });
  g.fillStyle = '#e8e0f0'; poly(g, [[-30, 0], [30, 0], [12, 70], [-12, 70]]); g.fill(); g.restore();
}
export function sparkles(g, T, n, seed, a = 1) {
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H * 0.75, ph = r() * 6, k = Math.max(0, Math.sin(T * 3 + ph)); g.fillStyle = `rgba(255,230,255,${k * 0.8 * a})`; const s = 4 + r() * 10; g.fillRect(x - s, y - 1.5, s * 2, 3); g.fillRect(x - 1.5, y - s, 3, s * 2); }
  g.restore();
}
export function dust(g, T, n = 30, col = '255,240,210', a = 0.35) {
  const r = rng(99); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x = (r() * W + T * (8 + r() * 14)) % W, y = (r() * H - T * (10 + r() * 20) % H + H) % H, s = 2 + r() * 4; g.fillStyle = `rgba(${col},${a * (0.4 + 0.6 * Math.abs(Math.sin(T + i)))})`; ell(g, x, y, s, s); g.fill(); }
  g.restore();
}
export function cameraFlash(g, x, y, k) { if (k <= 0 || k >= 1) return; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, 260 * (1 - k * 0.5), '#ffffff', 1 - k); g.fillStyle = `rgba(255,255,255,${1 - k})`; for (let i = 0; i < 4; i++) { g.save(); g.translate(x, y); g.rotate(i * Math.PI / 4); g.fillRect(-120 * (1 - k), -4, 240 * (1 - k), 8); g.restore(); } g.restore(); }
export function discoBall(g, T, x, y, r) {
  g.strokeStyle = '#888'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, -400); g.lineTo(x, y - r); g.stroke();
  g.save(); ell(g, x, y, r, r); g.clip(); g.fillStyle = '#b8b8d0'; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  const o = (T * 40) % 28; for (let i = -6; i < 7; i++) for (let j = -6; j < 7; j++) { g.fillStyle = (i * 3 + j * 5 + Math.floor(T * 6)) % 4 === 0 ? '#ffffff' : ((i + j) % 2 ? '#9a9ab8' : '#d0d0e8'); g.fillRect(x + i * 28 + o, y + j * 28, 25, 25); }
  g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, r * 2.2, '#c8b8ff', 0.35);
  for (let i = 0; i < 8; i++) { const a = T * 0.8 + i * 0.785; g.fillStyle = 'rgba(220,200,255,.05)'; poly(g, [[x, y], [x + Math.cos(a) * 1800, y + Math.sin(a) * 1800 + 900], [x + Math.cos(a + 0.06) * 1800, y + Math.sin(a + 0.06) * 1800 + 900]]); g.fill(); }
  g.restore();
}

// ---------------------------------------------------------------- phone close-up (held in YOU's hand, right thumb types)
const KEYROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
function keyPos(ch) { for (let r = 0; r < 3; r++) { const i = KEYROWS[r].indexOf(ch); if (i >= 0) { const kw = 62; return [540 - (KEYROWS[r].length * kw) / 2 + i * kw + 31, 1349 + r * 92]; } } return [540, 1530]; }
// o: {t0, name, avatarCol, msgs: [[text, mine, showAt]], typed: {text, from, to}, sendAt, readAt, readLabel, dim, photo: fn(g) drawn as an image message, photoAt}
export function phoneTyping(g, T, o) {
  const lift = ease.out(prog(T, o.t0, o.t0 + 0.45));
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#120c22', '#20163a', '#0e0a1a']); g.fillRect(-200, -200, W + 400, H + 400);
  bokeh(g, T, 12, 12, { a: 0.07, r0: 40, r1: 100 });
  g.save(); g.translate(0, lerp(500, 0, lift) + Math.sin(T * 1.6) * 6); g.rotate(Math.sin(T * 1.1) * 0.006);
  const sk = CAST.YOU.skin, skD = '#d9a882';
  g.fillStyle = CAST.YOU.topCol; rr(g, 40, 1760, 360, 420, 80); g.fill();
  g.fillStyle = sk; rr(g, 110, 1500, 300, 330, 120); g.fill();
  g.fillStyle = 'rgba(0,0,0,.5)'; rr(g, 170, 230, 760, 1420, 90); g.fill();
  g.fillStyle = '#0d0b14'; rr(g, 160, 210, 760, 1420, 90); g.fill();
  const scr = [186, 236, 708, 1368];
  g.save(); rr(g, scr[0], scr[1], scr[2], scr[3], 70); g.clip();
  g.fillStyle = '#f4f2f8'; g.fillRect(scr[0], scr[1], scr[2], scr[3]);
  g.fillStyle = '#ffffff'; g.fillRect(scr[0], scr[1], scr[2], 190);
  g.fillStyle = o.avatarCol || '#d9553f'; ell(g, 540, 330, 44, 44); g.fill(); text(g, (o.name || '?')[0], 540, 332, { size: 44 });
  text(g, o.name || '', 540, 400, { size: 32, color: '#1a1424', weight: 800 });
  let y = 520; (o.msgs || []).forEach(([s, mine, at]) => { if (T < at) return; if (s === '[photo]' && o.photo) { const k = ease.back(prog(T, at, at + 0.3)); g.save(); g.translate(360, y + 150); g.scale(k, k); g.fillStyle = '#fff'; rr(g, -150, -160, 300, 320, 20); g.fill(); g.save(); rr(g, -140, -150, 280, 300, 14); g.clip(); o.photo(g); g.restore(); g.restore(); y += 340; return; } bubble(g, s, mine ? 850 : 230, y, mine, ease.back(prog(T, at, at + 0.25))); y += 100; });
  if (o.readAt && T > o.readAt) text(g, o.readLabel || 'Read', 850, y - 36, { size: 24, color: '#8a84a0', weight: 800, align: 'right' });
  if (o.typingAt && T > o.typingAt[0] && T < o.typingAt[1]) { [0, 1, 2].forEach(i => { g.fillStyle = `rgba(120,110,140,${0.35 + 0.6 * Math.max(0, Math.sin(T * 8 - i))})`; ell(g, 250 + i * 34, y, 11, 11); g.fill(); }); }
  const tp = o.typed; let typed = '';
  if (tp) { const n = Math.floor(tp.text.length * prog(T, tp.from, tp.to)); typed = T > (o.sendAt || 1e9) ? '' : tp.text.slice(0, n); }
  g.fillStyle = '#ffffff'; rr(g, 214, 1180, 560, 76, 38); g.fill(); g.strokeStyle = '#d6d0e2'; g.lineWidth = 3; rr(g, 214, 1180, 560, 76, 38); g.stroke();
  text(g, typed || 'Message', 246, 1219, { size: 34, align: 'left', color: typed ? '#1a1424' : '#a9a3b6', weight: 800 });
  g.fillStyle = typed ? '#7b5cff' : '#cfc8dd'; ell(g, 832, 1218, 38, 38); g.fill(); text(g, '↑', 832, 1220, { size: 40 });
  g.fillStyle = '#d7d3e0'; g.fillRect(scr[0], 1290, scr[2], 320);
  let hotCh = null, tipX = 760, tipY = 1640;
  if (tp && T > tp.from - 0.2 && T < (o.sendAt || tp.to) + 0.3) {
    const N = tp.text.length; const f = clamp((T - tp.from) / (tp.to - tp.from)) * N; const j = Math.min(N - 1, Math.floor(f)); const ph = f - Math.floor(f);
    const ch = tp.text[j] === ' ' ? null : tp.text[j].toLowerCase(); const [kx, ky] = ch ? keyPos(ch) : [540, 1530];
    const press = Math.sin(clamp(ph) * Math.PI); tipX = kx; tipY = ky + 10 - press * 6; if (press > 0.5 && T < tp.to) hotCh = ch;
    if (o.sendAt && T > o.sendAt - 0.35) { const sk2 = ease.inOut(prog(T, o.sendAt - 0.35, o.sendAt)); tipX = lerp(tipX, 832, sk2); tipY = lerp(tipY, 1222, sk2); }
  }
  KEYROWS.forEach((row, ri) => [...row].forEach((ch, i) => {
    const kw = 62, x = 540 - (row.length * kw) / 2 + i * kw + 4, yk = 1310 + ri * 92, hot = ch === hotCh;
    g.fillStyle = hot ? '#7b5cff' : '#ffffff'; rr(g, x, yk - (hot ? 8 : 0), kw - 8, 78, 10); g.fill(); text(g, ch, x + (kw - 8) / 2, yk + 39 - (hot ? 8 : 0), { size: 32, color: hot ? '#fff' : '#1a1424', weight: 800 });
  }));
  if (o.dim > 0) { g.fillStyle = `rgba(0,0,0,${0.9 * o.dim})`; g.fillRect(scr[0], scr[1], scr[2], scr[3]); }
  g.restore();
  g.save(); g.translate(176, 1420); g.rotate(0.12); g.fillStyle = sk; rr(g, -40, -170, 74, 250, 37); g.fill(); g.fillStyle = '#f3dccb'; rr(g, -26, -160, 46, 44, 16); g.fill(); g.restore();
  [0, 1, 2].forEach(i => { g.fillStyle = sk; rr(g, 896, 1180 + i * 92, 64, 74, 32); g.fill(); g.fillStyle = skD; rr(g, 904, 1192 + i * 92, 9, 46, 4); g.fill(); });
  const bx = 1010, by = 1980; const ang = Math.atan2(tipY - by, tipX - bx); const len = Math.hypot(tipX - bx, tipY - by);
  g.fillStyle = CAST.YOU.topCol; rr(g, 760, 1860, 400, 300, 80); g.fill();
  g.fillStyle = sk; ell(g, 960, 1860, 150, 120); g.fill();
  g.save(); g.translate(bx, by); g.rotate(ang);
  g.fillStyle = 'rgba(0,0,0,.18)'; rr(g, 0, -40, len + 40, 86, 43); g.fill();
  g.fillStyle = sk; rr(g, 0, -46, len + 34, 88, 44); g.fill();
  g.strokeStyle = skD; g.lineWidth = 4; g.beginPath(); g.moveTo(len * 0.55, -30); g.quadraticCurveTo(len * 0.6, 0, len * 0.55, 30); g.stroke();
  g.fillStyle = '#f6e2d4'; rr(g, len - 30, -30, 54, 60, 22); g.fill();
  g.restore(); g.restore();
}

// ---------------------------------------------------------------- sets
// apartment with a real door on the right: door 0..1 = how open (panel swings toward camera, opening shows a lit hallway)
export const DOOR = { x: 760, y: 560, w: 240, h: 520 };
export function apartment(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#2a2142', '#352a52', '#221b38']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = 'rgba(255,255,255,.03)'; for (let i = -4; i < 14; i++) g.fillRect(i * 100, -400, 40, 1480);
  g.fillStyle = '#1a1430'; rr(g, 80, 380, 400, 470, 10); g.fill(); g.save(); rr(g, 96, 396, 368, 438, 6); g.clip(); g.fillStyle = linGrad(g, 0, 396, 0, 834, ['#141238', '#2c2464']); g.fillRect(96, 396, 368, 438); skyline(g, 96, 600, 368, 234, 71, { col: '#120f2c', lit: 0.3 }); rain(g, T, 40, 0.3); g.restore();
  g.strokeStyle = '#1a1430'; g.lineWidth = 10; g.beginPath(); g.moveTo(280, 396); g.lineTo(280, 834); g.stroke();
  g.fillStyle = '#120e22'; rr(g, DOOR.x - 14, DOOR.y - 14, DOOR.w + 28, DOOR.h + 14, 6); g.fill();
  g.fillStyle = linGrad(g, 0, DOOR.y, 0, DOOR.y + DOOR.h, ['#d8c8a0', '#a8946c']); g.fillRect(DOOR.x, DOOR.y, DOOR.w, DOOR.h);
  glow(g, DOOR.x + DOOR.w / 2, DOOR.y + 120, 160, '#fff0c0', 0.5);
  // frame poster + lamp
  g.fillStyle = '#4a3a6a'; rr(g, 540, 440, 150, 200, 6); g.fill(); g.fillStyle = '#ff6fa8'; rr(g, 556, 456, 118, 168, 4); g.fill(); text(g, '♥', 615, 540, { size: 70, color: '#fff' });
  glow(g, 620, 700, 380, '#ffb86b', 0.35);
  g.fillStyle = linGrad(g, 0, 1080, 0, H, ['#2c2340', '#1a1428']); g.fillRect(-400, 1080, W + 800, H);
  g.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 8; i++) g.fillRect(-400, 1100 + i * i * 13, W + 800, 2);
  // couch at left
  if (o.couch !== false) { g.fillStyle = '#4a3a70'; rr(g, -60, 1000, 380, 180, 30); g.fill(); g.fillStyle = '#5a4884'; rr(g, -60, 920, 380, 110, 30); g.fill(); }
}
// door panel drawn on top (after characters) — open 0..1
export function doorPanel(g, open) {
  const { x, y, w, h } = DOOR; const pw = w * (1 - open * 0.88);
  g.fillStyle = '#5a4470'; g.fillRect(x, y, pw, h); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + pw - 8, y, 8, h);
  if (pw > 40) { g.fillStyle = PAL.yellow; ell(g, x + pw - 26, y + h * 0.55, 8, 8); g.fill(); }
  g.fillStyle = '#120e22'; g.fillRect(x - 14, y - 14, 14, h + 14); g.fillRect(x + w, y - 14, 14, h + 14);
}
export function apartmentRed(g, k) { if (k > 0) { g.fillStyle = `rgba(255,30,60,${0.22 * k})`; g.fillRect(-400, -400, W + 800, H + 800); } }

export function streetNight(g, T, o = {}) {
  const sc = o.scroll || 0;
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0c0b26', '#1c1844', '#2a1f4e']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#fff6dd'; ell(g, 860, 300, 50, 50); g.fill(); glow(g, 860, 300, 200, '#fff0c0', 0.25);
  g.save(); g.translate(-(sc * 0.2) % 600, 0); skyline(g, -400, 700, W + 1600, 500, 31, { col: '#16133a', lit: 0.25 }); g.restore();
  g.save(); g.translate(-(sc * 0.6) % 900, 0);
  for (let i = -1; i < 4; i++) { const x = i * 900; g.fillStyle = '#231d44'; g.fillRect(x, 880, 420, 420); g.fillStyle = '#2b2452'; g.fillRect(x + 460, 960, 380, 340); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { g.fillStyle = (r + c + i) % 3 ? '#ffd890' : '#3a3266'; g.fillRect(x + 40 + c * 120, 930 + r * 110, 70, 70); } }
  g.restore();
  g.fillStyle = '#2a2540'; g.fillRect(-400, 1300, W + 800, 120); g.fillStyle = '#1a1730'; g.fillRect(-400, 1420, W + 800, 900);
  g.save(); g.translate(-(sc) % 300, 0); g.fillStyle = '#cfc8a0'; for (let i = -1; i < 6; i++) g.fillRect(i * 300, 1640, 140, 12); g.restore();
  g.save(); g.translate(-(sc) % 700, 0); for (let i = -1; i < 3; i++) { const x = i * 700 + 300; g.fillStyle = '#2a2a3a'; g.fillRect(x, 640, 14, 680); g.fillStyle = '#3a3a4a'; rr(g, x - 40, 620, 94, 30, 10); g.fill(); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,220,150,.14)'; poly(g, [[x - 30, 650], [x + 44, 650], [x + 200, 1420], [x - 186, 1420]]); g.fill(); g.restore(); } g.restore();
  if (o.rain) rain(g, T, 140, 0.28);
}
export function hallway(g, T, o = {}) {
  const c1 = o.locker || '#4a7ac0', c2 = o.locker2 || '#5588cc';
  g.fillStyle = linGrad(g, 0, 0, 0, H, [o.wall || '#e8e2d4', o.wall2 || '#d8d0bc']); g.fillRect(-400, -400, W + 800, H + 800);
  for (let i = -4; i < 14; i++) { const x = i * 110; g.fillStyle = i % 2 ? c1 : c2; g.fillRect(x, 640, 104, 640); g.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 4; k++) g.fillRect(x + 20, 690 + k * 14, 60, 6); g.fillStyle = '#c8c8d8'; g.fillRect(x + 80, 940, 10, 40); }
  if (o.poster) { g.fillStyle = '#ff5ea8'; rr(g, 160, 380, 760, 170, 18); g.fill(); text(g, o.poster, 540, 446, { size: 60, color: '#fff' }); if (o.posterSub) text(g, o.posterSub, 540, 510, { size: 30, color: '#ffe2f0', weight: 800 }); }
  g.fillStyle = o.floor || '#b8ac94'; g.fillRect(-400, 1280, W + 800, 900); g.fillStyle = 'rgba(255,255,255,.25)'; for (let i = -2; i < 10; i++) g.fillRect(i * 160 - 40, 1290, 4, 900);
}
export function promHall(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a0e30', '#2c1650', '#1a0c2c']); g.fillRect(-400, -400, W + 800, H + 800);
  const cols = ['#ff7ab8', '#ffd25c', '#8fd0ff', '#c99bff']; for (let i = 0; i < 26; i++) { const a = Math.PI * (i / 25), x = 540 - Math.cos(a) * 520, y = 820 - Math.sin(a) * 520; g.fillStyle = cols[i % 4]; ell(g, x, y + Math.sin(T * 2 + i) * 4, 46, 52); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; ell(g, x - 14, y - 16, 10, 14); g.fill(); }
  g.fillStyle = '#ff5ea8'; rr(g, 250, 330, 580, 110, 16); g.fill(); text(g, o.banner || 'PROM NIGHT', 540, 386, { size: 72, color: '#fff' });
  stringLights(g, T, -60, 1140, 160, 80, 22, 3, 0.9);
  if (o.ball !== false) discoBall(g, T, 540, 600, 90);
  g.fillStyle = '#24123a'; g.fillRect(-400, 1240, W + 800, 900);
  g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(7); for (let i = 0; i < 18; i++) { const x = (r() * 1400 + T * 80 * (i % 2 ? 1 : -1)) % 1400 - 160, y = 1260 + r() * 600; g.fillStyle = rgba(cols[i % 4], 0.14); ell(g, x, y, 60, 18); g.fill(); } g.restore();
}
export function roundTable(g, x, y, s = 1, label) {
  g.fillStyle = '#f4eef8'; ell(g, x, y, 260 * s, 50 * s); g.fill(); g.fillStyle = '#e0d8ea'; g.fillRect(x - 244 * s, y, 488 * s, 300 * s); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x + 80 * s, y, 164 * s, 300 * s);
  if (label) text(g, label, x, y + 90 * s, { size: 30 * s, color: '#9a8cb0', weight: 800 });
}
export function bedroom2(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, o.day ? ['#f6d8c8', '#eac4b6', '#dcb2a8'] : ['#0e0c22', '#1a1636', '#0c0a1c']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = o.day ? '#c89a88' : '#0a0818'; rr(g, 620, 300, 360, 420, 10); g.fill(); g.save(); rr(g, 636, 316, 328, 388, 6); g.clip(); g.fillStyle = o.day ? '#9fd0f0' : '#1a1840'; g.fillRect(636, 316, 328, 388); if (!o.day) { g.fillStyle = '#fff6dd'; ell(g, 860, 400, 40, 40); g.fill(); } skyline(g, 636, 520, 328, 184, 5, { col: o.day ? '#7a9ac0' : '#120f2a', lit: o.day ? 0 : 0.25 }); if (o.rain) rain(g, T, 30, 0.3); g.restore();
  if (!o.day) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(140,150,255,.08)'; poly(g, [[636, 704], [964, 704], [760, 1500], [300, 1500]]); g.fill(); g.restore(); }
  g.fillStyle = o.day ? '#b88a7a' : '#1a1430'; g.fillRect(-400, 1280, W + 800, 900);
  if (o.clock) { g.fillStyle = '#2a2240'; rr(g, 820, 1200, 220, 300, 12); g.fill(); g.fillStyle = '#100c1c'; rr(g, 850, 1120, 160, 80, 12); g.fill(); text(g, o.clock, 930, 1162, { size: 48, color: '#ff4f6d', shadow: 'rgba(255,60,90,.8)' }); }
}
export function bed(g, front) {
  if (!front) { g.fillStyle = '#3a2a5a'; rr(g, -80, 1020, 900, 260, 30); g.fill(); g.fillStyle = '#e8e0f4'; rr(g, 60, 1160, 300, 110, 50); g.fill(); return; }
  g.fillStyle = '#3c3570'; rr(g, -80, 1380, 920, 700, 60); g.fill(); g.fillStyle = '#4a4386'; rr(g, -80, 1380, 920, 70, 35); g.fill();
}
export function mirrorFrame(g, x, y, w, h, drawReflection) {
  g.fillStyle = '#d8d0e8'; rr(g, x - w / 2 - 20, y - h / 2 - 20, w + 40, h + 40, 24); g.fill();
  g.save(); rr(g, x - w / 2, y - h / 2, w, h, 16); g.clip(); g.fillStyle = linGrad(g, 0, y - h / 2, 0, y + h / 2, ['#5a6a8a', '#2e3550']); g.fillRect(x - w / 2, y - h / 2, w, h); drawReflection(); g.fillStyle = 'rgba(160,190,230,.2)'; g.fillRect(x - w / 2, y - h / 2, w, h);
  g.fillStyle = 'rgba(255,255,255,.16)'; poly(g, [[x - w / 2 + 40, y - h / 2], [x - w / 2 + 140, y - h / 2], [x - w / 2 + 10, y + h / 2], [x - w / 2, y + h / 2], [x - w / 2, y]]); g.fill(); g.restore();
}
export function stage(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0b0716', '#1d1036', '#2c1248']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#5a1a3a'; for (let i = -4; i < 14; i++) { g.fillRect(i * 100, -100, 56, 1400); } g.fillStyle = 'rgba(0,0,0,.35)'; for (let i = -4; i < 14; i++) g.fillRect(i * 100 + 40, -100, 16, 1400);
  g.fillStyle = '#3a2440'; g.fillRect(-400, 1180, W + 800, 60); g.fillStyle = '#24162c'; g.fillRect(-400, 1240, W + 800, 900);
  if (o.spot !== 0) { g.save(); g.globalCompositeOperation = 'lighter'; const sw = Math.sin(T * 0.9) * 60; g.fillStyle = linGrad(g, 0, -100, 0, 1250, ['rgba(255,240,200,.5)', 'rgba(255,240,200,.08)']); poly(g, [[480, -100], [600, -100], [760 + sw, 1240], [320 + sw, 1240]]); g.fill();
    ['#ff4f9a', '#5ac8ff'].forEach((c, i) => { const a = Math.sin(T * 1.3 + i * 2) * 0.35; g.fillStyle = rgba(c, 0.12); g.save(); g.translate(i ? 1080 : 0, -100); g.rotate((i ? 0.5 : -0.5) + a); poly(g, [[-30, 0], [30, 0], [260, 1700], [-260, 1700]]); g.fill(); g.restore(); });
    g.restore(); g.fillStyle = 'rgba(255,240,200,.2)'; ell(g, 540, 1240, 230, 40); g.fill(); }
}
export function crowdHeads(g, T, y0, n, col, jump = 1, phones = true) {
  const p = pulse(T, 5), bi = beatIndex(T); const r = rng(5);
  for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * (W + 120) - 60 + (r() - 0.5) * 30; const j = ((i + bi) % 2 === 0) ? p * 20 * jump : 0; g.fillStyle = col; ell(g, x, y0 - 70 - j, 34, 38); g.fill(); rr(g, x - 58, y0 - 34 - j, 116, 160, 44); g.fill(); if (phones && (i * 3) % 4 === 0) { g.fillStyle = '#9fd8ff'; rr(g, x + 30, y0 - 150 - j, 30, 50, 6); g.fill(); g.fillStyle = col; } }
}
export function endCard(g, T, t0, t1, bg) {
  camera(g, { z: punch(T, t0) * lerp(1.0, 1.04, prog(T, t0, t1)), x: 540, y: 960 }, () => {
    blurred(g, 16, o => bg(o, T)); bokeh(g, T, 8, 18, { a: 0.12, r0: 30, r1: 90 });
    person(g, { c: 'YOU', x: 540, y: 2150, s: 2.2, t: T, expr: 'smile', z: 1.2, id: 'you' });
  });
  const k = ease.back(prog(T, t0 + 0.05, t0 + 0.4));
  if (k > 0) { g.save(); g.translate(540, 360); g.scale(k, k); g.fillStyle = 'rgba(12,8,26,.72)'; rr(g, -420, -120, 840, 240, 40); g.fill(); text(g, 'WHICH SONG SHOULD', 0, -38, { size: 56 }); text(g, 'I DO NEXT?', 0, 32, { size: 64, color: PAL.yellow }); g.restore(); const bb = Math.abs(Math.sin(T * 5)) * 18; text(g, '↓', 900, 1720 + bb, { size: 110, color: PAL.yellow, shadow: 'rgba(0,0,0,.6)' }); text(g, 'COMMENT', 900, 1620, { size: 34, weight: 800 }); }
  const f = prog(T, t1 - 0.5, t1); if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
}
export function titleCard(g, T, t0, title, sub, col = '#ff4f9a') {
  camera(g, { z: punch(T, t0, 0.12) * lerp(1.0, 1.05, prog(T, t0, t0 + 3)), x: 540, y: 960 }, () => {
    g.fillStyle = '#140c1c'; g.fillRect(-300, -300, W + 600, H + 600);
    for (let row = 0; row < 64; row++) for (let i = -4; i < 16; i++) { const x = i * 96 + (row % 2) * 48, y = row * 34 - 60; g.fillStyle = (i * 7 + row * 3) % 5 === 0 ? '#25172a' : '#1f1424'; g.fillRect(x + 2, y + 2, 92, 30); }
    glow(g, 540, 860, 620, col, 0.5);
    const t = T - t0, fl = t < 0.3 ? ([1, 0, 1, 0.3, 1, 0, 1][Math.floor(t / 0.045)] ?? 1) : (Math.sin(T * 43) > 0.97 ? 0.6 : 1);
    neon(g, title, 540, 840, title.length > 9 ? 112 : 150, col, fl, { ls: 6 });
    neon(g, sub, 540, 1020, 54, PAL.yellow, prog(T, t0 + 0.4, t0 + 0.7), { ls: 6 });
  });
}
export { person, CAST, PAL, neon, bokeh, skyline, stringLights, camera, blurred, text, rr, ell, poly, linGrad, radGrad, glow, rgba, shade, clamp, lerp, prog, ease, pulse, beatIndex, rng, qaBox, W, H, S };
