// kit2.js — props/sets for the history + what-if explainer videos (builds on kit.js)
export * from './kit.js';
import { person, CAST, PAL, text, rr, ell, poly, linGrad, radGrad, glow, rgba, shade, clamp, lerp, prog, ease, pulse, rng, W, H, S, neon, bokeh, skyline, camera, blurred } from './kit.js';

// ---------- backgrounds
export function space(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, o.cols || ['#05040f', '#0c0a24', '#120c2e']); g.fillRect(-400, -400, W + 800, H + 800);
  const r = rng(o.seed || 3); for (let i = 0; i < (o.n || 180); i++) { const x = r() * (W + 600) - 300, y = r() * (H + 600) - 300, s = r() * 2.6 + 0.6, tw = 0.6 + 0.4 * Math.sin(T * (1 + r() * 3) + i); g.fillStyle = `rgba(255,255,255,${tw * (0.35 + r() * 0.6)})`; ell(g, x, y, s, s); g.fill(); }
  if (o.nebula !== false) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 200, 400, 500, o.neb1 || '#5a2a9a', 0.18); glow(g, 900, 1500, 600, o.neb2 || '#1a4a9a', 0.16); g.restore(); }
}
export function paperBg(g, T, col = '#efe4cc') { g.fillStyle = col; g.fillRect(-400, -400, W + 800, H + 800); const r = rng(11); g.fillStyle = 'rgba(120,90,50,.06)'; for (let i = 0; i < 260; i++) { ell(g, r() * W, r() * H, 2 + r() * 8, 2 + r() * 8); g.fill(); } g.save(); g.globalCompositeOperation = 'multiply'; const v = radGrad(g, W / 2, H / 2, 300, 1300, ['rgba(255,255,255,0)', 'rgba(110,80,40,.45)']); g.fillStyle = v; g.fillRect(-400, -400, W + 800, H + 800); g.restore(); }

// ---------- earth / moon
const LAND = [[[-0.62, -0.5], [-0.3, -0.62], [-0.12, -0.38], [-0.28, -0.1], [-0.46, 0.05], [-0.6, -0.2]], [[-0.36, 0.12], [-0.16, 0.18], [-0.2, 0.55], [-0.34, 0.72], [-0.42, 0.4]], [[0.05, -0.55], [0.4, -0.66], [0.72, -0.4], [0.62, -0.12], [0.3, -0.12], [0.12, -0.28]], [[0.06, -0.05], [0.3, 0.0], [0.34, 0.36], [0.18, 0.58], [0.06, 0.3]], [[0.55, 0.3], [0.78, 0.32], [0.76, 0.52], [0.56, 0.5]]];
export function earth(g, x, y, r, rot = 0, o = {}) {
  g.save(); g.translate(x, y);
  if (o.atmo !== false) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, r * 1.35, '#5ab4ff', 0.35); g.restore(); }
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip();
  g.fillStyle = o.ocean || '#2a7ad6'; g.fillRect(-r, -r, r * 2, r * 2);
  const off = ((rot % 2) + 2) % 2;
  for (const dx of [-2, 0, 2]) LAND.forEach(p => { g.fillStyle = o.land || '#4cb860'; poly(g, p.map(([px, py]) => { const u = px + off - 1 + dx; return [Math.sin(u * Math.PI / 2) * r * Math.sqrt(1 - py * py), py * r]; })); g.fill(); });
  g.fillStyle = 'rgba(255,255,255,.85)'; ell(g, 0, -r * 0.97, r * 0.55, r * 0.12); g.fill(); ell(g, 0, r * 0.97, r * 0.6, r * 0.14); g.fill();
  if (o.clouds !== false) { g.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 7; i++) { const u = ((i * 0.37 + off * 1.3) % 2) - 1; ell(g, Math.sin(u * Math.PI / 2) * r * 0.8, (i / 7 - 0.45) * r * 1.4, r * 0.22, r * 0.05); g.fill(); } }
  const sh = linGrad(g, -r, 0, r, 0, ['rgba(0,0,30,0)', 'rgba(0,0,30,0)', `rgba(0,0,30,${o.shade ?? 0.55})`]); g.fillStyle = sh; g.fillRect(-r, -r, r * 2, r * 2);
  g.restore();
}
export function moonBody(g, x, y, r, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, r * 1.6, '#fff6d8', 0.3); g.restore();
  g.fillStyle = '#e8e4d8'; ell(g, 0, 0, r, r); g.fill();
  g.fillStyle = '#cfc9b8'; [[-0.3, -0.25, 0.22], [0.25, 0.1, 0.16], [-0.1, 0.35, 0.12], [0.4, -0.35, 0.1], [-0.45, 0.15, 0.08]].forEach(([cx, cy, cr]) => { ell(g, cx * r, cy * r, cr * r, cr * r); g.fill(); });
  g.restore();
}
// ---------- host + generic infographics
export function bigStat(g, T, t0, value, label, x = 540, y = 800, col = PAL.yellow) {
  const k = ease.back(prog(T, t0, t0 + 0.35)); if (k <= 0) return;
  g.save(); g.translate(x, y); g.scale(k, k); g.font = '900 150px Montserrat'; const bw = Math.max(g.measureText(value).width, label ? label.length * 34 : 0) + 120; g.fillStyle = 'rgba(14,10,24,.72)'; rr(g, -bw / 2, -110, bw, label ? 270 : 210, 40); g.fill(); text(g, value, 0, 0, { size: 150, color: col, shadow: 'rgba(0,0,0,.55)' }); if (label) text(g, label, 0, 110, { size: 52, color: '#fff', shadow: 'rgba(0,0,0,.55)' }); g.restore();
}
export function dateCard(g, T, t0, year, place, col = '#ffd25c') {
  const k = ease.back(prog(T, t0, t0 + 0.35)); if (k <= 0) return;
  g.save(); g.translate(540, 330); g.scale(k, k); g.fillStyle = 'rgba(14,10,24,.78)'; rr(g, -330, -100, 660, 200, 30); g.fill();
  text(g, year, 0, -24, { size: 92, color: col }); text(g, place, 0, 56, { size: 40, color: '#fff', weight: 800 }); g.restore();
}
export function hostBubble(g, T, s, x, y, t0, t1, tailX, tailY) {
  const k = ease.back(prog(T, t0, t0 + 0.25)) * (1 - prog(T, t1, t1 + 0.15)); if (k <= 0) return;
  g.save(); g.translate(x, y); g.scale(k, k); g.font = '900 42px Montserrat'; const w = Math.max(200, g.measureText(s).width + 70);
  g.fillStyle = '#fff'; rr(g, -w / 2, -60, w, 120, 50); g.fill(); poly(g, [[-30, 50], [30, 50], [(tailX ?? x) - x, (tailY ?? y + 160) - y]]); g.fill();
  text(g, s, 0, 2, { size: 42, color: '#1a1424' }); g.restore();
}
export function arrowTo(g, x0, y0, x1, y1, k = 1, col = PAL.yellow) {
  if (k <= 0) return; const x = lerp(x0, x1, k), y = lerp(y0, y1, k); g.strokeStyle = col; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke();
  const a = Math.atan2(y1 - y0, x1 - x0); g.fillStyle = col; poly(g, [[x + Math.cos(a) * 30, y + Math.sin(a) * 30], [x + Math.cos(a + 2.4) * 40, y + Math.sin(a + 2.4) * 40], [x + Math.cos(a - 2.4) * 40, y + Math.sin(a - 2.4) * 40]]); g.fill();
}
export function headline(g, T, x, y, r, k, paper, head, draw, sc = 0.6) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(r + (1 - Math.min(k, 1)) * 4); g.scale(k * sc, k * sc);
  g.fillStyle = 'rgba(0,0,0,.35)'; rr(g, -300, -380, 620, 780, 8); g.fill(); g.fillStyle = '#efe9dc'; rr(g, -310, -390, 620, 780, 8); g.fill();
  text(g, paper, 0, -340, { size: 34, color: '#1e1a24' }); g.fillStyle = '#1e1a24'; g.fillRect(-280, -312, 560, 4);
  text(g, head, 0, -250, { size: head.length > 14 ? 50 : 64, color: '#1e1a24' });
  g.fillStyle = '#cfc6b4'; rr(g, -270, -190, 300, 330, 6); g.fill(); if (draw) { g.save(); rr(g, -270, -190, 300, 330, 6); g.clip(); g.translate(-120, -25); draw(); g.restore(); }
  g.fillStyle = '#9a9284'; for (let i = 0; i < 9; i++) g.fillRect(50, -180 + i * 34, 220, 10); for (let i = 0; i < 6; i++) g.fillRect(-270, 170 + i * 34, 540, 10);
  g.restore();
}
// helmet / hats drawn on top of a person (x,y = person feet, s = scale)
export function helmet(g, x, y, s, col = '#6a6a3a') { g.fillStyle = col; g.beginPath(); g.ellipse(x, y - 572 * s, 74 * s, 60 * s, 0, Math.PI, 0); g.fill(); g.fillRect(x - 86 * s, y - 576 * s, 172 * s, 14 * s); }
export function bicorne(g, x, y, s) { g.fillStyle = '#141018'; g.beginPath(); g.moveTo(x - 120 * s, y - 575 * s); g.quadraticCurveTo(x, y - 730 * s, x + 120 * s, y - 575 * s); g.quadraticCurveTo(x, y - 610 * s, x - 120 * s, y - 575 * s); g.fill(); g.fillStyle = '#c8102e'; ell(g, x + 30 * s, y - 625 * s, 13 * s, 13 * s); g.fill(); g.fillStyle = '#2a50a8'; ell(g, x + 30 * s, y - 625 * s, 7 * s, 7 * s); g.fill(); }
export function spaceHelmet(g, x, y, s) { g.save(); g.globalAlpha = 0.9; g.strokeStyle = '#e8eef8'; g.lineWidth = 14 * s; ell(g, x, y - 545 * s, 108 * s, 108 * s); g.stroke(); g.fillStyle = 'rgba(160,210,255,.18)'; ell(g, x, y - 545 * s, 108 * s, 108 * s); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; ell(g, x - 45 * s, y - 595 * s, 30 * s, 16 * s); g.fill(); g.restore(); }

// ---------- animals
export function emu(g, x, y, s, T, o = {}) {
  const run = o.run || 0, ph = T * (o.speed || 10) + (o.ph || 0), f = o.flip ? -1 : 1;
  g.save(); g.translate(x, y); g.scale(s * f, s);
  g.fillStyle = 'rgba(0,0,0,.25)'; ell(g, 0, 4, 90, 14); g.fill();
  const leg = (sgn) => { const a = run ? Math.sin(ph + (sgn > 0 ? 0 : Math.PI)) * 0.7 : 0; g.save(); g.translate(sgn * 14, -150); g.rotate(a); g.strokeStyle = '#4a3a2a'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(6, 80); g.lineTo(-4, 150); g.lineTo(24, 152); g.stroke(); g.restore(); };
  leg(-1); const bob = run ? Math.abs(Math.sin(ph)) * 10 : Math.sin(T * 2 + (o.ph || 0)) * 3;
  g.translate(0, -bob);
  g.fillStyle = '#5a4634'; ell(g, -10, -200, 100, 70); g.fill(); g.fillStyle = '#6e5640'; for (let i = 0; i < 6; i++) { ell(g, -80 + i * 28, -170 + (i % 2) * 8, 22, 34); g.fill(); }
  g.strokeStyle = '#6a5a6e'; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(60, -230); g.quadraticCurveTo(100 + (o.peck ? 40 : 0), -300, 80 + (run ? 30 : 0), -380 + (o.peck ? 200 : 0)); g.stroke();
  const hx = 80 + (run ? 30 : 0), hy = -390 + (o.peck ? 200 : 0); g.fillStyle = '#3a3040'; ell(g, hx, hy, 30, 24); g.fill(); g.fillStyle = '#d8b070'; poly(g, [[hx + 22, hy - 6], [hx + 58, hy + 2], [hx + 22, hy + 10]]); g.fill();
  g.fillStyle = '#fff'; ell(g, hx + 8, hy - 6, 9, 9); g.fill(); g.fillStyle = '#c84a1a'; ell(g, hx + 10, hy - 6, 6, 6); g.fill(); g.fillStyle = '#111'; ell(g, hx + 11, hy - 6, 3, 3); g.fill();
  if (o.angry) { g.strokeStyle = '#111'; g.lineWidth = 4; g.beginPath(); g.moveTo(hx - 4, hy - 20); g.lineTo(hx + 20, hy - 12); g.stroke(); }
  g.translate(0, bob); leg(1);
  g.restore();
}
export function rabbit(g, x, y, s, T, o = {}) {
  const hop = o.hop ? Math.abs(Math.sin(T * (o.speed || 9) + (o.ph || 0))) * 50 : 0, f = o.flip ? -1 : 1;
  g.save(); g.translate(x, y); g.scale(s * f, s); g.fillStyle = 'rgba(0,0,0,.22)'; ell(g, 0, 4, 60, 10); g.fill(); g.translate(0, -hop);
  const c = o.col || '#d8cbb8'; g.fillStyle = c; ell(g, -10, -50, 62, 46); g.fill(); ell(g, 44, -92, 34, 32); g.fill();
  g.save(); g.translate(34, -118); g.rotate(-0.25 + Math.sin(T * 3 + (o.ph || 0)) * 0.08); rr(g, -10, -80, 20, 80, 10); g.fill(); g.fillStyle = '#f0b8c0'; rr(g, -5, -70, 10, 60, 5); g.fill(); g.restore();
  g.save(); g.fillStyle = c; g.translate(54, -118); g.rotate(0.15); rr(g, -10, -76, 20, 76, 10); g.fill(); g.restore();
  g.fillStyle = '#fff'; ell(g, -68, -52, 18, 18); g.fill(); g.fillStyle = '#1a1418'; ell(g, 56, -98, 7, 8); g.fill(); g.fillStyle = '#f08aa0'; ell(g, 76, -86, 6, 5); g.fill();
  g.restore();
}
// ---------- places
export function outback(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1200, ['#ffb36b', '#ffd59a', '#ffe8c0']); g.fillRect(-400, -400, W + 800, 1700);
  glow(g, 760, 520, 360, '#fff2c0', 0.6); g.fillStyle = '#fff3d0'; ell(g, 760, 520, 80, 80); g.fill();
  g.fillStyle = '#c87a4a'; poly(g, [[-400, 1080], [100, 960], [500, 1040], [900, 950], [1480, 1060], [1480, 1300], [-400, 1300]]); g.fill();
  g.fillStyle = o.wheat === false ? '#d89a5a' : '#e8c060'; g.fillRect(-400, 1150, W + 800, 1000);
  if (o.wheat !== false) { g.strokeStyle = '#c8a040'; g.lineWidth = 6; const r = rng(4); for (let i = 0; i < 90; i++) { const x = r() * (W + 400) - 200, y = 1180 + r() * 800, h = 40 + r() * 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(T * 2 + i) * 6, y - h); g.stroke(); } }
  g.fillStyle = '#7a5a3a'; for (let i = -1; i < 9; i++) { g.fillRect(i * 160, 1110, 12, 90); } g.fillRect(-400, 1130, W + 800, 6);
}
export function truck(g, x, y, s, T, o = {}) {
  g.save(); g.translate(x, y); g.scale(s * (o.flip ? -1 : 1), s); const b = Math.sin(T * 30) * (o.moving ? 4 : 0);
  g.fillStyle = 'rgba(0,0,0,.3)'; ell(g, 0, 6, 330, 22); g.fill(); g.translate(0, b);
  g.fillStyle = '#5a6a3a'; rr(g, -300, -200, 380, 140, 12); g.fill(); g.fillStyle = '#4a5a2e'; rr(g, 80, -260, 200, 200, 20); g.fill(); g.fillStyle = '#bfe0ff'; rr(g, 150, -240, 110, 80, 10); g.fill();
  g.fillStyle = '#2a2a2a'; g.fillRect(-250, -260, 16, 70); g.fillRect(-250, -264, 140, 14);
  g.translate(0, -b); [-200, 180].forEach(wx => { g.fillStyle = '#18141a'; ell(g, wx, -40, 50, 50); g.fill(); g.fillStyle = '#8a8690'; ell(g, wx, -40, 20, 20); g.fill(); });
  if (o.moving) { g.fillStyle = 'rgba(200,160,110,.5)'; for (let i = 0; i < 6; i++) { const k = ((T * 2 + i / 6) % 1); ell(g, -340 - k * 300, -30 - k * 60, 30 + k * 60, 20 + k * 40); g.fill(); } }
  g.restore();
}
export function oldTown(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1200, o.night ? ['#1a1838', '#2a2450', '#3a2e58'] : ['#9fd0f0', '#cfe6f4', '#f0eadc']); g.fillRect(-400, -400, W + 800, 1700);
  g.fillStyle = o.night ? '#4a3a40' : '#8a6a5a'; poly(g, [[440, 300], [540, 60], [640, 300]]); g.fill(); g.fillRect(470, 300, 140, 700);
  const cols = ['#f2e2c4', '#ead2b0', '#f6e8d0', '#e4c8a4']; for (let i = -2; i < 8; i++) { const x = i * 190 - 60, h = 520 + (i % 3) * 80, c = cols[(i + 4) % 4];
    g.fillStyle = c; g.fillRect(x, 1200 - h, 190, h); g.fillStyle = '#7a4a2e'; poly(g, [[x - 10, 1200 - h], [x + 200, 1200 - h], [x + 95, 1200 - h - 170]]); g.fill();
    g.strokeStyle = '#5a3a22'; g.lineWidth = 10; g.strokeRect(x + 6, 1200 - h + 6, 178, h - 6); g.beginPath(); g.moveTo(x, 1200 - h * 0.55); g.lineTo(x + 190, 1200 - h * 0.55); g.moveTo(x, 1200 - h * 0.55); g.lineTo(x + 95, 1200 - h + 10); g.lineTo(x + 190, 1200 - h * 0.55); g.stroke();
    g.fillStyle = o.night ? '#ffd27a' : '#6a8aa8'; g.fillRect(x + 30, 1200 - h * 0.45, 50, 70); g.fillRect(x + 110, 1200 - h * 0.45, 50, 70); }
  g.fillStyle = o.night ? '#3a3240' : '#a89880'; g.fillRect(-400, 1200, W + 800, 1000); g.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 40; i++) { rr(g, (i * 137) % 1300 - 100, 1230 + ((i * 71) % 700), 90, 40, 12); g.fill(); }
}
export function harbor(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1200, o.dark ? ['#4a4a5a', '#6a6a7a', '#8a8a96'] : ['#b8c8d8', '#d8e0e8', '#ece8e0']); g.fillRect(-400, -400, W + 800, 1700);
  skyline(g, -400, 900, W + 800, 360, 9, { col: '#6a6a78', lit: 0 });
  g.fillStyle = '#5a5a66'; for (let i = 0; i < 3; i++) { g.fillRect(-300 + i * 520, 760, 20, 440); g.fillRect(-300 + i * 520, 760, 260, 16); }
  g.fillStyle = '#7a7480'; g.fillRect(-400, 1200, W + 800, 1000); g.fillStyle = '#6a6470'; for (let i = 0; i < 12; i++) g.fillRect(-400, 1240 + i * 70, W + 800, 4);
}
export function tank(g, x, y, s, k = 0, col = '#5a3a22') { // k = 0 intact .. 1 burst
  g.save(); g.translate(x, y); g.scale(s, s);
  if (k < 0.05) { g.fillStyle = col; rr(g, -260, -620, 520, 620, 20); g.fill(); g.fillStyle = shade(col, -0.15); ell(g, 0, -620, 260, 50); g.fill(); g.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 7; i++) g.fillRect(-260, -560 + i * 80, 520, 6); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(-200, -600, 60, 590); }
  else { g.fillStyle = '#5a3a22'; poly(g, [[-260, 0], [-300 - k * 80, -300], [-200 - k * 60, -520], [-120, -200], [-60, 0]]); g.fill(); poly(g, [[260, 0], [320 + k * 90, -260], [210 + k * 70, -560], [120, -220], [60, 0]]); g.fill(); }
  g.restore();
}
export function molassesWave(g, T, x, h, col = '#3a1e0e') { // front at screen x, height h
  if (h <= 0) return; g.fillStyle = col; g.beginPath(); g.moveTo(-500, 2200); g.lineTo(-500, 1400 - h * 0.6);
  for (let i = 0; i <= 40; i++) { const px = -500 + (x + 500) * i / 40, py = 1400 - h * (0.6 + 0.4 * Math.pow(i / 40, 2)) + Math.sin(T * 4 + i * 0.7) * 14; g.lineTo(px, py); }
  g.quadraticCurveTo(x + 120, 1400 - h * 1.05, x + 60, 1400 - h * 0.6); g.quadraticCurveTo(x + 40, 1500, x, 2200); g.closePath(); g.fill();
  g.fillStyle = col; ell(g, x + 40, 1400 - h * 0.9, h * 0.22, h * 0.16); g.fill(); g.fillStyle = 'rgba(255,190,120,.35)'; ell(g, x + 30, 1400 - h * 0.98, h * 0.14, h * 0.05); g.fill();
  g.fillStyle = 'rgba(255,200,140,.18)'; for (let i = 0; i < 10; i++) { const px = x - 60 - i * 110, py = 1400 - h * (0.62 + 0.38 * Math.pow(Math.max(0, (px + 500) / (x + 500)), 2)) + 30; ell(g, px, py, 50, 10); g.fill(); }
}
export function blackHole(g, T, x, y, r) {
  g.save(); g.translate(x, y);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, r * 3.2, '#ff9a3a', 0.35); g.restore();
  const disk = (front) => { for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + T * 0.8, rr2 = r * (1.6 + (i % 5) * 0.18); const yy = Math.sin(a) * rr2 * 0.28; if ((yy > 0) !== front) continue; g.fillStyle = `rgba(255,${150 + (i % 4) * 25},70,.8)`; ell(g, Math.cos(a) * rr2, yy, r * 0.35, r * 0.07); g.fill(); } };
  disk(false);
  g.fillStyle = '#ffcf8a'; ell(g, 0, 0, r * 1.08, r * 1.08); g.fill(); g.fillStyle = '#000'; ell(g, 0, 0, r, r); g.fill();
  g.strokeStyle = 'rgba(255,190,110,.7)'; g.lineWidth = r * 0.06; g.beginPath(); g.ellipse(0, -r * 0.1, r * 1.25, r * 1.2, 0, Math.PI, 0); g.stroke();
  disk(true); g.restore();
}
export function clockFace(g, x, y, r, hours) { g.fillStyle = '#f4f0e8'; ell(g, x, y, r, r); g.fill(); g.strokeStyle = '#2a2430'; g.lineWidth = r * 0.08; ell(g, x, y, r, r); g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillStyle = '#2a2430'; ell(g, x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8, r * 0.04, r * 0.04); g.fill(); } const h = hours % 12, m = (hours % 1) * 60; g.lineCap = 'round'; g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(h / 12 * Math.PI * 2) * r * 0.5, y - Math.cos(h / 12 * Math.PI * 2) * r * 0.5); g.stroke(); g.lineWidth = r * 0.05; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(m / 60 * Math.PI * 2) * r * 0.72, y - Math.cos(m / 60 * Math.PI * 2) * r * 0.72); g.stroke(); }
export const SOLDIER = { skin: '#f0c8a8', hair: 'short', hairCol: '#4a3a2a', eye: '#3a2a1a', top: 'jacket', topCol: '#6b6b3e', pants: '#5a5a34', shoes: '#3a2a1a' };
export const NAPOLEON = { skin: '#f3d6be', hair: 'short', hairCol: '#3a2a1e', eye: '#3a3a5a', top: 'jacket', topCol: '#1e2e6a', pants: '#f0ece0', shoes: '#141018' };
export const DANCER = { skin: '#f0d0b4', hair: 'long', hairCol: '#6a3a1e', eye: '#3a2a1a', top: 'tee', topCol: '#a83a3a', dress: '#a83a3a', pants: '#f0d0b4', shoes: '#3a2a1a', female: true };
export const ENGINEER = { skin: '#e8c49a', hair: 'short', hairCol: '#141014', eye: '#2a1a10', top: 'tee', topCol: '#e8e8e0', pants: '#3a3a44', shoes: '#141018' };

export function pill(g, T, t0, s, x, y, size = 70, col = PAL.yellow) { const k = ease.back(prog(T, t0, t0 + 0.3)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.font = `900 ${size}px Montserrat`; const w = g.measureText(s).width + 90; g.fillStyle = 'rgba(14,10,24,.75)'; rr(g, -w / 2, -size * 0.85, w, size * 1.7, size * 0.85); g.fill(); text(g, s, 0, 2, { size, color: col }); g.restore(); }
export function endCard2(g, T, t0, t1, bg, l1, l2) {
  camera(g, { z: (1 + 0.06 * (1 - ease.out(prog(T, t0, t0 + 0.32)))) * lerp(1.0, 1.04, prog(T, t0, t1)), x: 540, y: 960 }, () => {
    blurred(g, 14, o => bg(o, T)); bokeh(g, T, 8, 18, { a: 0.12, r0: 30, r1: 90 });
    person(g, { c: 'YOU', x: 540, y: 2150, s: 2.2, t: T, expr: 'smile', pose: T > t0 + 0.6 ? 'wave' : 'idle', z: 1.2, id: 'you' });
  });
  const k = ease.back(prog(T, t0 + 0.05, t0 + 0.4));
  if (k > 0) { g.save(); g.translate(540, 360); g.scale(k, k); g.font = '900 62px Montserrat'; const s2 = Math.min(62, 62 * 820 / g.measureText(l2).width); g.font = '900 56px Montserrat'; const s1 = Math.min(56, 56 * 820 / g.measureText(l1).width); g.fillStyle = 'rgba(12,8,26,.75)'; rr(g, -470, -120, 940, 240, 40); g.fill(); text(g, l1, 0, -38, { size: s1 }); text(g, l2, 0, 34, { size: s2, color: PAL.yellow }); g.restore(); }
  const f = prog(T, t1 - 0.5, t1); if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
}
