// brightside2.js — Mr. Brightside v2: scenes follow the lyrics. Song time T = video time (song starts at 0:00).
import { W, H, S, CAP, clamp, lerp, prog, ease, rr, ell, poly, linGrad, radGrad, glow, rgba, shade, text, captions, camera, blurred, pulse, beatIndex, rng, qaBox } from '../engine/core.js';
import { person, walkAlong, CAST } from '../engine/character.js';
import { PAL, partyRoom, crowd, barExterior, neon, street, bokeh, skyline, silhouette } from './sets.js';

const chunk = (id, i) => S.timeline.lines.find(l => l.id === id).chunks[i];
const lineAt = id => S.timeline.lines.find(l => l.id === id);
const punch = (T, t0, amt = 0.06) => 1 + amt * (1 - ease.out(prog(T, t0, t0 + 0.32)));
const ROOM_CROWD = [{ c: 'P1', x: 110, z: 0.3, ph: 0 }, { c: 'P2', x: 280, z: 0.3, ph: 1 }, { c: 'P3', x: 450, z: 0.3, ph: 0, f: 0.4 }, { c: 'P4', x: 640, z: 0.3, ph: 1, f: -0.4 }, { c: 'P5', x: 990, z: 0.3, ph: 0 }];

// ---------------------------------------------------------------- small sets
export function rain(g, T, n = 120, a = 0.25) {
  const r = rng(7); g.strokeStyle = `rgba(200,210,255,${a})`; g.lineWidth = 2; g.beginPath();
  for (let i = 0; i < n; i++) { const x = r() * (W + 200) - 100, sp = 1500 + r() * 600, y = ((r() * H + T * sp) % (H + 200)) - 100; g.moveTo(x, y); g.lineTo(x - 10, y + 46); } g.stroke();
}
export function barInterior(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#2a1420', '#4a2230', '#1c0e16']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#3a1c26'; g.fillRect(-400, 500, W + 800, 40);
  for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(255,200,140,.10)'; g.fillRect(-400, 620 + i * 110, W + 800, 10); }
  const r = rng(3); for (let i = 0; i < 26; i++) { const x = -60 + i * 46, y = 560 + (i % 3) * 110; g.fillStyle = ['#7a3b2e', '#3d6b52', '#8a6a2e', '#5a2a48'][i % 4]; rr(g, x, y, 22, 60, 6); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + 4, y + 8, 4, 40); }
  [[180, 260], [540, 230], [900, 260]].forEach(([x, y]) => { g.strokeStyle = '#1a0a10'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, -100); g.lineTo(x, y); g.stroke(); g.fillStyle = '#ffcf8a'; ell(g, x, y + 20, 34, 24); g.fill(); glow(g, x, y + 30, 240, '#ffb46b', 0.6); });
  g.fillStyle = '#2a1018'; g.fillRect(-400, 1150, W + 800, 90); g.fillStyle = '#5a2a2a'; g.fillRect(-400, 1130, W + 800, 28);
  g.fillStyle = linGrad(g, 0, 1240, 0, H, ['#22101a', '#120810']); g.fillRect(-400, 1240, W + 800, H);
}
function desk(g, T, k) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#120e22', '#1d1634', '#0f0b1c']); g.fillRect(-400, -400, W + 800, H + 800);
  // window with rain
  g.fillStyle = '#0a0816'; rr(g, 120, 260, 520, 560, 10); g.fill();
  g.save(); rr(g, 140, 280, 480, 520, 6); g.clip(); g.fillStyle = linGrad(g, 0, 280, 0, 800, ['#1c1840', '#33285e']); g.fillRect(140, 280, 480, 520); skyline(g, 140, 520, 480, 280, 9, { col: '#141030', lit: 0.3 }); rain(g, T, 50, 0.3); g.restore();
  g.strokeStyle = '#0a0816'; g.lineWidth = 12; g.beginPath(); g.moveTo(380, 280); g.lineTo(380, 800); g.stroke();
  // lamp glow
  glow(g, 780, 900, 520, '#ffb86b', 0.55);
  g.fillStyle = '#2a2236'; poly(g, [[700, 780], [860, 780], [820, 700], [740, 700]]); g.fill(); g.fillStyle = '#1a1424'; g.fillRect(776, 780, 8, 260);
  // desk
  g.fillStyle = '#4a3328'; g.fillRect(-100, 1040, W + 200, 60); g.fillStyle = '#2e1f18'; g.fillRect(-100, 1100, W + 200, 900);
  // notebook
  g.save(); g.translate(560, 1010); g.rotate(-0.06);
  g.fillStyle = 'rgba(0,0,0,.35)'; rr(g, -250, -100, 520, 150, 10); g.fill();
  g.fillStyle = '#f3ecdd'; rr(g, -260, -110, 520, 150, 10); g.fill(); g.strokeStyle = '#c9bfa8'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -110); g.lineTo(0, 40); g.stroke();
  g.strokeStyle = '#9db4d6'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-240, -78 + i * 24); g.lineTo(240, -78 + i * 24); g.stroke(); }
  // scribbles appear as he writes
  g.strokeStyle = '#2a2440'; g.lineWidth = 3; const n = Math.floor(k * 12);
  for (let i = 0; i < n; i++) { const row = i % 4, side = i < 6 ? -1 : 1, x0 = side < 0 ? -230 : 20; g.beginPath(); for (let j = 0; j <= 10; j++) { const x = x0 + j * 19, y = -84 + row * 24 + Math.sin(j * 2.3 + i) * 4; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore();
}
export function taxi(g, x, y, s, T, moving) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.4)'; ell(g, 0, 6, 330, 24); g.fill();
  g.fillStyle = '#f2c230'; rr(g, -320, -170, 640, 140, 40); g.fill();
  g.fillStyle = '#e0ac1c'; poly(g, [[-190, -170], [150, -170], [100, -280], [-140, -280]]); g.fill();
  g.fillStyle = '#2a3550'; poly(g, [[-170, -176], [-30, -176], [-30, -266], [-128, -266]]); g.fill(); poly(g, [[-10, -176], [130, -176], [88, -266], [-10, -266]]); g.fill();
  g.fillStyle = '#141018'; rr(g, -60, -310, 120, 32, 8); g.fill(); g.fillStyle = '#ffe9a0'; text(g, 'TAXI', 0, -293, { size: 24, color: '#ffe9a0' });
  g.fillStyle = '#141018'; g.fillRect(-320, -90, 640, 18);
  const sp = moving ? T * 14 : 0;
  [-200, 200].forEach(wx => { g.fillStyle = '#141018'; ell(g, wx, -26, 58, 58); g.fill(); g.fillStyle = '#9a96a8'; ell(g, wx, -26, 26, 26); g.fill(); g.strokeStyle = '#141018'; g.lineWidth = 6; g.beginPath(); g.moveTo(wx + Math.cos(sp) * 22, -26 + Math.sin(sp) * 22); g.lineTo(wx - Math.cos(sp) * 22, -26 - Math.sin(sp) * 22); g.stroke(); });
  g.fillStyle = '#fff4c8'; rr(g, -328, -140, 26, 34, 8); g.fill(); glow(g, -340, -122, 120, '#fff0b0', 0.6);
  g.fillStyle = '#ff3b4f'; rr(g, 302, -140, 22, 34, 8); g.fill();
  g.restore();
}
export function bedroom(g, T, sick) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0e0c22', '#1a1636', '#0c0a1c']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#0a0818'; rr(g, 620, 300, 360, 420, 10); g.fill(); g.save(); rr(g, 636, 316, 328, 388, 6); g.clip(); g.fillStyle = '#1a1840'; g.fillRect(636, 316, 328, 388); g.fillStyle = '#fff6dd'; ell(g, 860, 400, 40, 40); g.fill(); skyline(g, 636, 520, 328, 184, 5, { col: '#120f2a', lit: 0.25 }); g.restore();
  // moonlight patch
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(140,150,255,.08)'; poly(g, [[636, 704], [964, 704], [760, 1500], [300, 1500]]); g.fill(); g.restore();
  // clock on nightstand
  g.fillStyle = '#2a2240'; rr(g, 820, 1200, 220, 300, 12); g.fill(); g.fillStyle = '#100c1c'; rr(g, 850, 1120, 160, 80, 12); g.fill();
  text(g, '3:07', 930, 1162, { size: 48, color: '#ff4f6d', shadow: 'rgba(255,60,90,.8)' });
  if (sick > 0) { g.fillStyle = `rgba(90,200,90,${0.16 * sick})`; g.fillRect(-400, -400, W + 800, H + 800); }
}
export function bedFront(g) {
  // headboard behind is drawn before the person; this is the blanket in front of his legs
  g.fillStyle = '#3c3570'; rr(g, -60, 1380, 900, 700, 60); g.fill(); g.fillStyle = '#4a4386'; rr(g, -60, 1380, 900, 70, 35); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 6; g.beginPath(); g.moveTo(120, 1500); g.quadraticCurveTo(380, 1560, 700, 1490); g.stroke();
}
export function thought(g, x, y, r, k) {
  if (k <= 0) return; g.save(); g.globalAlpha *= k;
  g.fillStyle = 'rgba(240,236,255,.95)';
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; ell(g, x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.55, r * 0.42, r * 0.38); g.fill(); }
  ell(g, x, y, r * 0.95, r * 0.7); g.fill();
  g.restore();
}
export function apartmentWindow(g, T, lightK) {
  g.fillStyle = '#1c1838'; g.fillRect(-300, -300, 700, 700);
  for (let r = 0; r < 12; r++) for (let i = -4; i < 6; i++) { g.fillStyle = (i + r) % 3 ? '#231e44' : '#28224c'; g.fillRect(i * 80 + (r % 2) * 40, -260 + r * 40, 76, 36); }
  g.fillStyle = '#0c0a18'; rr(g, -150, -170, 300, 300, 8); g.fill();
  g.fillStyle = mix2('#ffcf8a', '#14122a', 1 - lightK); g.fillRect(-136, -156, 272, 272);
  // two silhouettes behind the curtain, close together
  g.fillStyle = rgba('#3a1626', lightK * 0.9 + 0.05);
  ell(g, -34, -40, 30, 34); g.fill(); rr(g, -76, -8, 84, 140, 30); g.fill(); ell(g, 30, -34, 28, 32); g.fill(); rr(g, -6, -4, 80, 136, 30); g.fill();
  g.fillStyle = 'rgba(255,240,220,.15)'; g.fillRect(-136, -156, 40, 272); g.fillRect(96, -156, 40, 272);
  g.strokeStyle = '#0c0a18'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, -156); g.lineTo(0, 116); g.stroke();
}
export function mix2(a, b, k) { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; }
export function rooftop(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1400, ['#0a0920', '#1c1746', '#3a2a66']); g.fillRect(-400, -400, W + 800, 1900);
  const r = rng(12); for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`; g.fillRect(r() * W, r() * 700, 2, 2); }
  g.fillStyle = '#fff6dd'; ell(g, 260, 300, 54, 54); g.fill(); glow(g, 260, 300, 240, '#cfc6ff', 0.6);
  skyline(g, -200, 760, 1500, 640, 44, { col: '#16122e', lit: 0.3 }); skyline(g, -200, 980, 1500, 460, 45, { col: '#0f0c22', lit: 0.2 });
  g.fillStyle = '#1e1a2e'; g.fillRect(-400, 1420, W + 800, 600); g.fillStyle = '#2c2640'; g.fillRect(-400, 1400, W + 800, 30);
  g.strokeStyle = '#2c2640'; g.lineWidth = 8; for (let i = -1; i < 14; i++) { g.beginPath(); g.moveTo(i * 90, 1400); g.lineTo(i * 90, 1300); g.stroke(); } g.beginPath(); g.moveTo(-400, 1300); g.lineTo(W + 400, 1300); g.stroke();
}
export function sea(g, T, splash) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1100, ['#120a24', '#3a1648', '#7a2a52']); g.fillRect(-400, -400, W + 800, 1500);
  glow(g, 540, 1080, 600, '#ff6f8a', 0.4);
  for (let l = 0; l < 5; l++) { const y = 1100 + l * 170; g.fillStyle = ['#2a1e5a', '#221a4c', '#1a143e', '#141032', '#0e0b26'][l]; g.beginPath(); g.moveTo(-400, y); for (let x = -400; x <= W + 400; x += 40) g.lineTo(x, y + Math.sin(x * 0.012 + T * (1.6 - l * 0.2) + l) * (22 - l * 2)); g.lineTo(W + 400, H + 400); g.lineTo(-400, H + 400); g.fill(); }
  if (splash > 0 && splash < 1) { g.fillStyle = `rgba(220,230,255,${1 - splash})`; for (let i = 0; i < 14; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 13), d = splash * 220; ell(g, 540 + Math.cos(a) * d, 1110 + Math.sin(a) * d * 1.2 + splash * splash * 260, 12, 12); g.fill(); } }
}
export function underwater(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1d5a6a', '#123e58', '#0a1e36']); g.fillRect(-400, -400, W + 800, H + 800);
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) { const x = 100 + i * 190 + Math.sin(T * 0.5 + i) * 40; g.fillStyle = linGrad(g, 0, 0, 0, 1400, ['rgba(180,255,240,.12)', 'rgba(180,255,240,0)']); poly(g, [[x - 30, -50], [x + 30, -50], [x + 140, 1400], [x - 80, 1400]]); g.fill(); }
  g.restore();
  const r = rng(21); for (let i = 0; i < 40; i++) { const x = r() * W + Math.sin(T * 2 + i) * 10, sp = 80 + r() * 120, y = H - ((r() * H + T * sp) % (H + 100)); g.strokeStyle = 'rgba(220,255,255,.45)'; g.lineWidth = 2.5; ell(g, x, y, 4 + r() * 10, 4 + r() * 10); g.stroke(); }
}
export function sunrise(g, T, k) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1400, [mix2('#1c1746', '#ff9a6a', k), mix2('#3a2a66', '#ffcf7a', k), mix2('#3a2a66', '#ffe9b0', k)]); g.fillRect(-400, -400, W + 800, 1900);
  const sy = lerp(1300, 900, k); glow(g, 540, sy, 700, '#fff0b0', 0.4 + 0.5 * k); g.fillStyle = '#fff4d0'; ell(g, 540, sy, 110, 110); g.fill();
  skyline(g, -200, 820, 1500, 600, 61, { col: mix2('#16122e', '#6a3a5a', k * 0.6), lit: 0.2 * (1 - k) });
  g.fillStyle = mix2('#1e1a2e', '#5a3448', k * 0.6); g.fillRect(-400, 1400, W + 800, 600);
}
export function msgBubble(g, s, x, y, k) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k);
  g.font = '800 34px "Montserrat"'; const w = g.measureText(s).width + 64;
  g.fillStyle = 'rgba(0,0,0,.3)'; rr(g, -w / 2 + 6, -38 + 8, w, 76, 36); g.fill();
  g.fillStyle = '#e3dfeb'; rr(g, -w / 2, -38, w, 76, 36); g.fill(); text(g, s, 0, 1, { size: 34, color: '#1a1424', weight: 800 });
  g.restore();
}
function polaroidKiss(g, T, x, y, r, k, rip) {
  g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k);
  const half = (side) => {
    g.save(); if (rip > 0) { g.translate(side * rip * 120, rip * rip * 300); g.rotate(side * rip * 0.4); }
    g.beginPath(); if (side < 0) { g.moveTo(-300, -340); g.lineTo(4, -340); for (let i = 0; i <= 12; i++) g.lineTo(4 + (i % 2 ? 14 : -10), -340 + i * 63); g.lineTo(-300, 420); } else { g.moveTo(300, -340); g.lineTo(4, -340); for (let i = 0; i <= 12; i++) g.lineTo(4 + (i % 2 ? 14 : -10), -340 + i * 63); g.lineTo(300, 420); }
    g.closePath(); g.clip();
    g.fillStyle = '#f4eee6'; rr(g, -300, -340, 600, 760, 14); g.fill();
    g.save(); rr(g, -264, -304, 528, 560, 6); g.clip();
    g.fillStyle = linGrad(g, 0, -304, 0, 256, ['#ffcf8a', '#ff9e7a']); g.fillRect(-270, -310, 540, 570);
    for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,.18)'; ell(g, -220 + i * 90, -240 + (i % 2) * 40, 26, 26); g.fill(); }
    person(g, { c: 'YOU', x: -80, y: 520, s: 1.05, t: T, expr: 'happy', facing: 0.7, lookX: 1, blush: 1, noQA: true, noShadow: true, lean: 0.06 });
    person(g, { c: 'HER', x: 90, y: 520, s: 1.0, t: T, expr: 'happy', facing: -0.7, lookX: -1, blush: 1, noQA: true, noShadow: true, lean: -0.12 });
    g.restore();
    g.fillStyle = 'rgba(120,70,40,.12)'; g.fillRect(-300, -340, 600, 760);
    text(g, 'the night we met', 0, 340, { size: 34, color: '#5a4a6a', weight: 800 });
    g.restore();
  };
  half(-1); half(1);
  g.restore();
}

// ---------------------------------------------------------------- shots  [t0, t1, capY, fn]
const SHOTS = [
  // 0 — HOOK: outside the bar, through the window
  [0.0, 3.85, 1330, (g, T) => {
    const z = lerp(1.0, 1.18, ease.inOut(prog(T, 0, 3.85))) * (1 + 0.2 * (1 - ease.out(prog(T, 0, 0.5))));
    camera(g, { z, x: 560, y: 860 }, () => {
      const lean = ease.inOut(prog(T, chunk('H1', 1).t0 + 0.4, chunk('H1', 1).t0 + 1.2));
      barExterior(g, T, { lean, sign: 'CROWN & ANCHOR', signSize: 70 });
      person(g, { c: 'WRITER', x: 300, y: 2260, s: 2.2, t: T, back: true, z: 1.2, id: 'writer' });
    });
  }],
  // 1 — inside: he sees them
  [3.85, 6.10, 1500, (g, T) => {
    const shock = T > chunk('H2', 2).t0;
    camera(g, { z: punch(T, 3.85) * lerp(1.0, 1.05, prog(T, 3.85, 6.1)), x: 540, y: 960 }, () => {
      blurred(g, 9, o => { barInterior(o, T); person(o, { c: { ...CAST.HER }, x: 700, y: 1500, s: 0.8, t: T, expr: 'laugh', facing: 0.6, lean: 0.08, noQA: true }); person(o, { c: 'P3', x: 860, y: 1500, s: 0.82, t: T, expr: 'happy', facing: -0.6, lean: -0.08, noQA: true }); });
      person(g, { c: 'WRITER', x: 330, y: 2150, s: 2.1, t: T, expr: shock ? 'shock' : 'smile', lookX: 1, facing: 0.5, z: 1.2, id: 'writer' });
    });
  }],
  // 2 — drums hit: close on his face, it hurts
  [6.10, 8.60, 1560, (g, T) => {
    camera(g, { z: punch(T, 6.1, 0.14) * lerp(1.0, 1.08, prog(T, 6.1, 8.6)), x: 540, y: 900 }, () => {
      blurred(g, 14, o => { barInterior(o, T); person(o, { c: 'HER', x: 760, y: 1420, s: 0.7, t: T, expr: 'laugh', facing: 0.6, lean: 0.1, noQA: true }); person(o, { c: 'P3', x: 900, y: 1420, s: 0.72, t: T, expr: 'happy', facing: -0.6, lean: -0.1, noQA: true }); });
      g.fillStyle = 'rgba(30,0,20,.25)'; g.fillRect(-200, -200, W + 400, H + 400);
      person(g, { c: 'WRITER', x: 470, y: 2200, s: 2.6, t: T, expr: 'hurt', lookX: 1, facing: 0.3, z: 1.2, id: 'writer' });
    });
  }],
  // 3 — he goes home and writes it
  [8.60, 12.50, 1560, (g, T) => {
    const k = prog(T, 8.8, 11.6); const tt = chunk('H3', 1).t0;
    camera(g, { z: punch(T, 8.6) * lerp(1.0, 1.06, prog(T, 8.6, 12.5)), x: 540, y: 960 }, () => {
      desk(g, T, k);
      person(g, { c: 'WRITER', x: 300, y: 1700, s: 1.7, t: T, expr: 'tense', lookY: 1, facing: 0.4, pose: { L: [0.12, 0.05], R: [0.5, 1.7] }, z: 1, id: 'writer' });
      // re-draw the desk edge over his legs (he sits behind the desk)
      g.fillStyle = '#4a3328'; g.fillRect(-100, 1040, W + 200, 60); g.fillStyle = '#2e1f18'; g.fillRect(-100, 1100, W + 200, 900);
    });
    const tk = ease.back(prog(T, tt, tt + 0.35)); if (tk > 0) { g.save(); g.translate(540, 520); g.scale(tk, tk); neon(g, 'MR. BRIGHTSIDE', 0, 0, 104, PAL.pink, Math.sin(T * 41) > 0.97 ? 0.6 : 1); g.restore(); }
  }],
  // 4 — now imagine it's you (points at the viewer)
  [12.50, 14.00, 1540, (g, T) => {
    const pt = ease.out(prog(T, 12.55, 12.85));
    camera(g, { z: punch(T, 12.5, 0.1), x: 540, y: 960 }, () => {
      blurred(g, 12, o => partyRoom(o, T, { beams: 0.7 }));
      person(g, { c: 'YOU', x: 540, y: 2100, s: 2.3, t: T, expr: 'smile', pose: 'idle', pose2: { L: [0.12, 0.05], R: [1.25, 1.0] }, poseK: pt, z: 1.2, id: 'you' });
    });
    bokeh(g, T, 2, 10, { a: 0.1, r0: 30, r1: 80 });
  }],
  // 5 — "you told everyone you're over her"
  [14.00, 17.20, 1560, (g, T) => {
    camera(g, { z: punch(T, 14.0) * lerp(1.0, 1.06, prog(T, 14, 17.2)), x: 540, y: 1150 }, () => {
      partyRoom(g, T, { beams: 0.7 });
      crowd(g, T, { list: ROOM_CROWD.slice(0, 4), y: 1330, s: 0.5 });
      const laugh = Math.sin(T * 12) * 3;
      person(g, { c: 'P1', x: 260, y: 1740, s: 0.86, t: T, expr: 'laugh', facing: 0.5, lookX: 1, pose: 'cup', cup: true, bob: laugh, z: 0.9, id: 'friend1' });
      person(g, { c: 'YOU', x: 540, y: 1740, s: 0.86, t: T, expr: T > chunk('A1', 2).t0 ? 'forced' : 'happy', pose: 'cup', cup: true, bob: -laugh, z: 0.9, id: 'you' });
      person(g, { c: 'P4', x: 820, y: 1740, s: 0.86, t: T, expr: 'happy', facing: -0.5, lookX: -1, z: 0.9, id: 'friend2' });
    });
  }],
  // 6 — "coming out of my cage": dancing like you're fine
  [17.20, 19.70, 1600, (g, T) => {
    const p = pulse(T, 5);
    camera(g, { z: punch(T, 17.2, 0.1) * 1.02, x: 540, y: 1100 }, () => {
      partyRoom(g, T, { beams: 1 });
      crowd(g, T, { list: ROOM_CROWD, y: 1330, s: 0.5, cheer: true });
      person(g, { c: 'YOU', x: 540, y: 1760, s: 1.0, t: T, expr: 'happy', pose: beatIndex(T) % 2 ? 'cheer' : 'wave', bob: -p * 22, z: 0.9, id: 'you' });
    });
  }],
  // 7 — then you see her across the room
  [19.70, 22.90, 1600, (g, T) => {
    const push = ease.inOut(prog(T, 20.2, 22.6));
    camera(g, { z: punch(T, 19.7) * lerp(1.0, 1.25, push), x: lerp(560, 700, push), y: lerp(1150, 1200, push) }, () => {
      partyRoom(g, T, { beams: 0.6 });
      crowd(g, T, { list: ROOM_CROWD.slice(0, 3), y: 1330, s: 0.5 });
      person(g, { c: 'HER', x: 800, y: 1520, s: 0.66, z: 0.6, t: T, expr: 'smile', facing: -0.3, id: 'her' });
      person(g, { c: 'YOU', x: 230, y: 1780, s: 0.86, t: T, expr: T > 20.3 ? 'shock' : 'happy', lookX: 1, facing: 0.6, pose: 'cup', cup: true, z: 0.9, id: 'you' });
    });
  }],
  // 8 — flashback: it started with a kiss (polaroid), then it rips
  [22.90, 28.00, 1640, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#2a1630', '#3a1f3a', '#1a0e20']); g.fillRect(0, 0, W, H);
    bokeh(g, T, 9, 14, { a: 0.08, cols: ['#ffcf8a', '#ff9e7a'] });
    const k = ease.back(prog(T, 22.95, 23.3)); const shake = T > 25.0 && T < 27.2 ? Math.sin(T * 70) * 6 * prog(T, 25, 27.2) : 0;
    const rip = ease.in(prog(T, 27.2, 27.95));
    g.save(); g.translate(shake, 0); polaroidKiss(g, T, 540, 860, -0.04, k * 1.22, rip); g.restore();
    if (T > 23.6 && rip < 0.2) { g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(4); for (let i = 0; i < 7; i++) { const st = 23.6 + r() * 1.2, kk = prog(T, st, st + 1.4); if (kk <= 0 || kk >= 1) continue; g.globalAlpha = Math.sin(kk * Math.PI) * 0.8; heart(g, 430 + r() * 220, 560 - kk * 300, 20 + r() * 10, '#ff6f9f'); } g.restore(); }
  }],
  // 9 — she's calling a cab (with him)
  [28.00, 33.30, 1660, (g, T) => {
    const tx = lerp(1500, 830, ease.out(prog(T, 28.6, 30.0))); const moving = T < 30.0;
    const hail = ease.out(prog(T, 28.1, 28.4)) * (1 - ease.inOut(prog(T, 29.8, 30.2)));
    camera(g, { z: punch(T, 28.0) * lerp(1.0, 1.05, prog(T, 28, 33.3)), x: 560, y: 1120 }, () => {
      street(g, T, 0); rain(g, T, 60, 0.18);
      person(g, { c: 'HER', x: 360, y: 1500, s: 0.8, z: 0.6, t: T, expr: T > 30.3 ? 'happy' : 'smile', facing: T > 30.3 ? 0.6 : 0.3, lookX: T > 30.3 ? 1 : 0.5, pose: 'idle', pose2: 'hailL', poseK: hail, id: 'her' });
      person(g, { c: 'HIM', x: 540, y: 1500, s: 0.8, z: 0.6, t: T, expr: 'happy', facing: -0.5, lookX: -1, pose: 'pockets', id: 'him' });
      taxi(g, tx, 1660, 0.8, T, moving); qaBox('taxi', tx, 0.8, 270, 1430, 1660, { alpha: 1 });
      blurred(g, 6, o => person(o, { c: 'YOU', x: 60, y: 2600, s: 2.2, t: T, back: true, noQA: true }));
      qaBox('you', 60, 1.4, 202, 1240, 2600, { alpha: 1 });
    });
  }],
  // 10 — he's having a smoke, she's taking a drag (cold breath under a streetlight)
  [33.30, 37.20, 1600, (g, T) => {
    camera(g, { z: punch(T, 33.3) * lerp(1.04, 1.12, prog(T, 33.3, 37.2)), x: 540, y: 1050 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#120e22', '#1e1834', '#0e0a1a']); g.fillRect(-300, -300, W + 600, H + 600);
      for (let r = 0; r < 40; r++) for (let i = -3; i < 14; i++) { g.fillStyle = (i * 5 + r * 3) % 7 === 0 ? '#2c2036' : '#271c31'; g.fillRect(i * 96 + (r % 2) * 48 + 2, r * 34 + 2, 92, 30); }
      g.fillStyle = '#0d0a18'; g.fillRect(150, 160, 18, 1300); rr(g, 150, 150, 140, 18, 9); g.fill(); g.fillStyle = '#ffe7a8'; rr(g, 240, 166, 54, 14, 7); g.fill();
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = linGrad(g, 0, 180, 0, 1500, ['rgba(255,220,140,.4)', 'rgba(255,220,140,0)']); poly(g, [[240, 180], [294, 180], [760, 1500], [-160, 1500]]); g.fill(); g.restore();
      g.fillStyle = '#17121f'; g.fillRect(-300, 1460, W + 600, 700);
      person(g, { c: 'HIM', x: 400, y: 1560, s: 1.0, z: 0.7, t: T, expr: 'smile', facing: 0.6, lookX: 1, pose: 'pockets', lean: -0.03, id: 'him' });
      person(g, { c: 'HER', x: 640, y: 1560, s: 0.96, z: 0.7, t: T, expr: T > 35.4 ? 'laugh' : 'smile', facing: -0.6, lookX: -1, lean: 0.03, id: 'her' });
      // breath puffs: his on the beat at 33.9, hers at 35.5
      [[400 + 30, 1560 - 500, 33.9, 1], [640 - 30, 1560 - 480, 35.5, -1], [400 + 30, 1560 - 500, 36.3, 1]].forEach(([x, y, t0, d]) => { const k = prog(T, t0, t0 + 1.4); if (k <= 0 || k >= 1) return; g.fillStyle = `rgba(230,230,255,${0.5 * (1 - k)})`; for (let i = 0; i < 4; i++) { ell(g, x + d * (30 + k * 90 + i * 14), y - k * 90 - i * 10, 22 + k * 40, 16 + k * 30); g.fill(); } });
    });
  }],
  // 11 — going to bed, stomach is sick: you lie awake
  [37.20, 41.70, 1660, (g, T) => {
    const sick = ease.inOut(prog(T, 37.6, 41.0));
    camera(g, { z: punch(T, 37.2) * lerp(1.0, 1.1, prog(T, 37.2, 41.7)), x: 480, y: 1100 }, () => {
      bedroom(g, T, sick);
      g.fillStyle = '#2a2450'; rr(g, -60, 960, 900, 300, 30); g.fill(); g.fillStyle = '#dcd6f0'; rr(g, 40, 1120, 300, 120, 50); g.fill();
      person(g, { c: 'YOU', x: 400, y: 1820, s: 1.4, t: T, expr: sick > 0.4 ? 'hurt' : 'sad', pose: 'phone', phone: true, lookY: 0.8, z: 1, id: 'you' });
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 400, 1820 - 360 * 1.4, 260, '#9fd8ff', 0.5); g.restore();
      bedFront(g);
    });
  }],
  // 12 — it's all in your head
  [41.70, 45.40, 1660, (g, T) => {
    const hk = ease.out(prog(T, 41.75, 42.1));
    camera(g, { z: punch(T, 41.7) * lerp(1.0, 1.06, prog(T, 41.7, 45.4)), x: 540, y: 960 }, () => {
      bedroom(g, T, 0.6);
      person(g, { c: 'YOU', x: 540, y: 2350, s: 2.6, t: T, expr: 'hurt', pose: 'idle', pose2: 'head', poseK: hk, z: 1.2, id: 'you' });
    });
    [[300, 520, 42.3, 0.8], [760, 420, 43.0, 1.0]].forEach(([x, y, t0, sc]) => { const k = ease.back(prog(T, t0, t0 + 0.3)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k * sc, k * sc); thought(g, 0, 0, 170, 1); person(g, { c: silhouette('#3a2440'), x: -40, y: 110, s: 0.3, t: T, lean: 0.1, noQA: true, noShadow: true }); person(g, { c: { ...silhouette('#3a2440'), hair: 'long' }, x: 40, y: 110, s: 0.29, t: T, lean: -0.12, noQA: true, noShadow: true }); g.restore(); });
    [[600, 690, 42.1, 14], [520, 640, 42.2, 20], [440, 600, 42.25, 26]].forEach(([x, y, t0, r]) => { if (T > t0) { g.fillStyle = 'rgba(240,236,255,.95)'; ell(g, x, y, r, r * 0.8); g.fill(); } });
  }],
  // 13 — (the dress line) shown as a window going dark
  [45.40, 48.30, 1660, (g, T) => {
    const off = 1 - (T > 47.0 ? 1 : 0) * ease.out(prog(T, 47.0, 47.12));
    g.fillStyle = '#100c20'; g.fillRect(0, 0, W, H);
    const k = ease.back(prog(T, 45.4, 45.75));
    g.save(); g.translate(540, 820); g.scale(1.6 * k, 1.6 * k); thought(g, 0, 0, 330, 1);
    g.save(); ell(g, 0, 0, 300, 220); g.clip(); apartmentWindow(g, T, off); g.restore(); g.restore();
    g.fillStyle = 'rgba(240,236,255,.9)'; ell(g, 560, 1340, 30, 24); g.fill(); ell(g, 600, 1430, 18, 14); g.fill();
  }],
  // 14 — let me go: alone on the roof (V5 over the instrumental)
  [48.30, 56.30, 1680, (g, T) => {
    const pull = ease.inOut(prog(T, 48.3, 56.2));
    camera(g, { z: punch(T, 48.3) * lerp(1.25, 1.0, pull), x: 540, y: lerp(1150, 960, pull) }, () => {
      rooftop(g, T);
      person(g, { c: 'YOU', x: 540, y: 1560, s: 0.95, t: T, back: T < 51.4, expr: 'sad', lookY: 0.5, pose: 'pockets', z: 1, id: 'you' });
    });
    if (T > 55.9) { g.fillStyle = `rgba(255,40,70,${0.5 * prog(T, 55.9, 56.3)})`; g.fillRect(0, 0, W, H); }
  }],
  // 15 — CHORUS: you can't look, it's killing you
  [56.30, 58.10, 1660, (g, T) => {
    const p = pulse(T, 5);
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#3a0614', '#6a0c24', '#2a0410']); g.fillRect(0, 0, W, H); glow(g, 540, 800, 700, '#ff2f55', 0.4 + 0.4 * p);
    camera(g, { z: punch(T, 56.3, 0.14) * (1 + 0.03 * p), x: 540, y: 960 }, () => {
      person(g, { c: 'YOU', x: 540, y: 2250, s: 2.5, t: T, expr: 'hurt', pose: 'cover', z: 1.2, id: 'you' });
    });
  }],
  // 16 — jealousy taking control (green smoke)
  [58.10, 63.00, 1660, (g, T) => {
    const k = ease.inOut(prog(T, 58.1, 62.5));
    g.fillStyle = linGrad(g, 0, 0, 0, H, [mix2('#1a0f2a', '#062a12', k), mix2('#2a1640', '#0c4a20', k), '#06100a']); g.fillRect(0, 0, W, H);
    camera(g, { z: punch(T, 58.1) * lerp(1.0, 1.12, k), x: 540, y: 960 }, () => {
      person(g, { c: 'YOU', x: 540, y: 2250, s: 2.5, t: T, expr: k > 0.4 ? 'tense' : 'hurt', z: 1.2, id: 'you' });
      if (k > 0.35) [-1, 1].forEach(sd => { glow(g, 540 + sd * 22 * 2.5, 2250 - 538 * 2.5, 40, '#5cff7a', (k - 0.35) * 1.4); });
    });
    g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(31);
    for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2 + T * (0.4 + r() * 0.5) * (i % 2 ? 1 : -1), rad = lerp(700, 300, k) + r() * 120; g.fillStyle = `rgba(80,255,120,${0.07 * k + 0.02})`; ell(g, 540 + Math.cos(a) * rad, 900 + Math.sin(a) * rad * 0.8, 120, 90); g.fill(); }
    g.restore();
  }],
  // 17 — turning saints into the sea: the halo falls into the waves
  [63.00, 66.20, 1680, (g, T) => {
    const fall = ease.in(prog(T, 64.2, 65.0)); const splash = prog(T, 65.0, 65.9);
    camera(g, { z: punch(T, 63.0) * lerp(1.0, 1.05, prog(T, 63, 66.2)), x: 540, y: 960 }, () => {
      sea(g, T, splash);
      const hy = lerp(470, 1110, fall);
      if (splash <= 0) { g.strokeStyle = '#ffe9a0'; g.lineWidth = 14; g.shadowColor = '#ffe9a0'; g.shadowBlur = 30; ell(g, 540, hy, 120, 30); g.stroke(); g.shadowBlur = 0; }
      person(g, { c: 'YOU', x: 540, y: 1110, s: 1.0, t: T, expr: fall > 0 ? 'shock' : 'sad', lookY: fall > 0 ? 1 : 0, noShadow: true, z: 0.9, id: 'you', bob: Math.sin(T * 1.6) * 10 });
      // waves in front of his legs
      g.fillStyle = '#2a1e5a'; g.beginPath(); g.moveTo(-400, 1040); for (let x = -400; x <= W + 400; x += 40) g.lineTo(x, 1040 + Math.sin(x * 0.012 + T * 1.6) * 22); g.lineTo(W + 400, 1300); g.lineTo(-400, 1300); g.fill();
    });
  }],
  // 18 — swimming through sick lullabies
  [66.20, 69.50, 1700, (g, T) => {
    camera(g, { z: punch(T, 66.2) * 1.02, x: 540, y: 960 }, () => {
      underwater(g, T);
      person(g, { c: 'YOU', x: 540, y: 1500 + Math.sin(T * 1.3) * 30, s: 1.25, t: T, expr: 'sad', lean: Math.sin(T * 0.9) * 0.12, pose: 'cheer', noShadow: true, z: 1, id: 'you' });
    });
    const r = rng(17); g.fillStyle = 'rgba(200,255,220,.8)';
    for (let i = 0; i < 9; i++) { const st = 66.2 + i * 0.36, k = prog(T, st, st + 2.6); if (k <= 0 || k >= 1) continue; const x = 160 + r() * 760 + Math.sin(k * 6 + i) * 30, y = 1300 - k * 900; g.globalAlpha = Math.sin(k * Math.PI); note(g, x, y, 26); g.globalAlpha = 1; }
  }],
  // 19 — choking on alibis
  [69.50, 72.30, 1720, (g, T) => {
    camera(g, { z: punch(T, 69.5) * lerp(1.0, 1.08, prog(T, 69.5, 72.3)), x: 540, y: 960 }, () => {
      underwater(g, T); g.fillStyle = 'rgba(0,10,30,.3)'; g.fillRect(-200, -200, W + 400, H + 400);
      person(g, { c: 'YOU', x: 540, y: 2250, s: 2.4, t: T, expr: 'shock', noShadow: true, z: 1.2, id: 'you' });
    });
    [['my phone died', 300, 560, 69.6], ["i was at jess's", 770, 760, 70.4], ["he's just a friend", 420, 380, 71.2]].forEach(([s, x, y, t0]) => msgBubble(g, s, x + Math.sin(T * 1.5 + x) * 14, y - (T - t0) * 30, ease.back(prog(T, t0, t0 + 0.3))));
  }],
  // 20 — the price you pay: walking home in the rain
  [72.30, 75.00, 1680, (g, T) => {
    const scroll = (T - 72.3) * 200;
    camera(g, { z: punch(T, 72.3), x: 540, y: 960 }, () => {
      street(g, T, scroll + 3000); rain(g, T, 150, 0.3);
      person(g, { c: 'YOU', x: 540, y: 1520, s: 1.35, t: T, walk: (T - S.beat0) / (2 * S.period) + 0.25, expr: 'sad', lookY: 0.7, facing: 0.5, pose: 'pockets', keepArms: true, z: 0.9, id: 'you' });
    });
  }],
  // 21 — destiny is calling: the sun comes up
  [75.00, 76.90, 1680, (g, T) => {
    const k = ease.inOut(prog(T, 75.0, 76.9));
    camera(g, { z: punch(T, 75.0) * 1.02, x: 540, y: 960 }, () => {
      sunrise(g, T, k);
      person(g, { c: 'YOU', x: 540, y: 1560, s: 1.2, t: T, expr: k > 0.5 ? 'neutral' : 'sad', lookY: -1, z: 0.9, id: 'you' });
    });
  }],
  // 22 — open up my eager eyes (extreme close-up)
  [76.90, 80.40, 1700, (g, T) => {
    const open = T < 77.9 ? 'hurt' : (T < 78.6 ? 'shock' : 'smile');
    camera(g, { z: punch(T, 76.9) * lerp(1.0, 1.06, prog(T, 76.9, 80.4)), x: 540, y: 960 }, () => {
      sunrise(g, T, 1);
      person(g, { c: 'YOU', x: 540, y: 4200, s: 6.0, t: T, expr: open, z: 1.4, id: 'you' });
      if (T > 77.9) { g.save(); g.globalCompositeOperation = 'lighter'; [-1, 1].forEach(sd => glow(g, 540 + sd * 22 * 6 - 14, 4200 - 540 * 6 - 14, 40, '#fff', 0.8)); g.restore(); }
    });
  }],
  // 23 — Mr. Brightside: smiling into the sunrise (pretending)
  [80.40, 87.90, 1640, (g, T) => {
    const scroll = (T - 80.4) * 170; const tk = ease.back(prog(T, 80.5, 80.9));
    camera(g, { z: punch(T, 80.4, 0.1) * lerp(1.0, 1.08, prog(T, 80.4, 87.9)), x: 540, y: 960 }, () => {
      sunrise(g, T, 1);
      g.save(); g.translate(-(scroll % 560), 0); for (let i = -1; i < 4; i++) { const x = i * 560 + 200; g.fillStyle = '#4a2a3e'; g.fillRect(x - 8, 760, 16, 640); } g.restore();
      person(g, { c: 'YOU', x: 540, y: 1560, s: 1.35, t: T, walk: (T - S.beat0) / (2 * S.period) + 0.25, expr: T > lineAt('V7').at + 1.6 ? 'forced' : 'happy', facing: 0.4, z: 0.9, id: 'you' });
    });
    if (tk > 0) { g.save(); g.translate(540, 470); g.scale(tk, tk); g.fillStyle = 'rgba(14,8,30,.78)'; rr(g, -440, -160, 880, 300, 48); g.fill(); neon(g, 'MR.', 0, -70, 90, PAL.pink, 1, { ls: 6 }); neon(g, 'BRIGHTSIDE', 0, 50, 128, PAL.pink, Math.sin(T * 37) > 0.97 ? 0.6 : 1, { ls: 2 }); g.restore(); }
  }],
  // 24 — end card
  [87.90, 90.80, 1640, (g, T) => {
    camera(g, { z: punch(T, 87.9) * lerp(1.0, 1.05, prog(T, 87.9, 90.8)), x: 540, y: 960 }, () => {
      blurred(g, 16, o => partyRoom(o, T, { beams: 0.6 })); bokeh(g, T, 8, 18, { a: 0.12, r0: 30, r1: 90 });
      person(g, { c: 'YOU', x: 540, y: 2150, s: 2.2, t: T, expr: 'smile', z: 1.2, id: 'you' });
    });
    const k = ease.back(prog(T, 88.0, 88.4));
    if (k > 0) { g.save(); g.translate(540, 360); g.scale(k, k); g.fillStyle = 'rgba(12,8,26,.72)'; rr(g, -420, -120, 840, 240, 40); g.fill(); text(g, 'WHICH SONG SHOULD', 0, -38, { size: 56 }); text(g, 'I DO NEXT?', 0, 32, { size: 64, color: PAL.yellow }); g.restore(); const b = Math.abs(Math.sin(T * 5)) * 18; text(g, '↓', 900, 1720 + b, { size: 110, color: PAL.yellow, shadow: 'rgba(0,0,0,.6)' }); text(g, 'COMMENT', 900, 1620, { size: 34, weight: 800 }); }
    const f = prog(T, 90.2, 90.8); if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
  }],
];

export function heart(g, x, y, s, col) { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + s * 0.9); g.bezierCurveTo(x - s * 1.6, y - s * 0.2, x - s * 0.6, y - s * 1.3, x, y - s * 0.4); g.bezierCurveTo(x + s * 0.6, y - s * 1.3, x + s * 1.6, y - s * 0.2, x, y + s * 0.9); g.fill(); }
export function note(g, x, y, s) { ell(g, x, y, s * 0.6, s * 0.45); g.fill(); g.fillRect(x + s * 0.45, y - s * 1.8, s * 0.16, s * 1.8); g.fillRect(x + s * 0.45, y - s * 1.8, s * 0.7, s * 0.2); }

let GRAIN = null;
export function finish(g, T) {
  if (!GRAIN) { GRAIN = document.createElement('canvas'); GRAIN.width = 256; GRAIN.height = 256; const o = GRAIN.getContext('2d'); const d = o.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 14; } o.putImageData(d, 0, 0); }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = radGrad(g, W / 2, H * 0.45, H * 0.35, H * 0.85, ['rgba(0,0,0,0)', 'rgba(0,0,0,.36)']); g.fillRect(0, 0, W, H);
  const pat = g.createPattern(GRAIN, 'repeat'); const o = Math.floor(T * 30) * 37 % 256; g.translate(-o, -(o * 3) % 256); g.fillStyle = pat; g.globalCompositeOperation = 'overlay'; g.fillRect(0, 0, W + 256, H + 256);
  g.restore();
}

export function draw(g, T) {
  const sh = SHOTS.find(s => T >= s[0] && T < s[1]) || SHOTS[SHOTS.length - 1];
  S.shot = SHOTS.indexOf(sh);
  sh[3](g, T);
  finish(g, T);
  const keep = CAP.y; CAP.y = sh[2]; captions(g, T); CAP.y = keep;
  S.qa.forEach(q => (q.shot = S.shot));
}
export const SHOT_TIMES = SHOTS.map(s => [s[0], s[1]]);
