// jane.js — "Jane!" (The Long Faces). Song time T = video time; vocals start right at 0:00 of the clip.
import { W, H, S, CAP, clamp, lerp, prog, ease, rr, ell, poly, linGrad, radGrad, glow, rgba, text, captions, camera, blurred, pulse, beatIndex, rng, qaBox } from '../engine/core.js';
import { person, CAST } from '../engine/character.js';
import { PAL, neon, bokeh, skyline, concert, silhouette } from './sets.js';
import { rain, thought, msgBubble, heart, finish, mix2 } from './brightside2.js';

S.beat0 = 0.39; S.period = 60 / 143.6;
const JANE = { skin: '#f3d2b4', hair: 'bob', hairCol: '#e8c46a', eye: '#3f6a8a', top: 'sweater', topCol: '#d8323f', pants: '#2b2b45', shoes: '#f2ede6', female: true };
const punch = (T, t0, amt = 0.06) => 1 + amt * (1 - ease.out(prog(T, t0, t0 + 0.32)));

// ---------------------------------------------------------------- props
function paper(g, T, x, y, r, k, head, sub, sc = 1) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(r + (1 - Math.min(k, 1)) * 6); g.scale(k * sc, k * sc);
  g.fillStyle = 'rgba(0,0,0,.35)'; rr(g, -300, -380, 620, 780, 8); g.fill();
  g.fillStyle = '#efe9dc'; rr(g, -310, -390, 620, 780, 8); g.fill();
  text(g, 'THE DAILY WORLD', 0, -340, { size: 34, color: '#1e1a24' }); g.fillStyle = '#1e1a24'; g.fillRect(-280, -312, 560, 4);
  text(g, head, 0, -250, { size: head.length > 14 ? 52 : 66, color: '#1e1a24' });
  g.fillStyle = '#cfc6b4'; rr(g, -270, -190, 300, 330, 6); g.fill();
  g.save(); rr(g, -270, -190, 300, 330, 6); g.clip(); person(g, { c: JANE, x: -120, y: 320, s: 0.75, t: T, expr: 'happy', noQA: true, noShadow: true }); g.fillStyle = 'rgba(80,60,40,.25)'; g.fillRect(-270, -190, 300, 330); g.restore();
  g.fillStyle = '#9a9284'; for (let i = 0; i < 9; i++) g.fillRect(50, -180 + i * 34, 220, 10); for (let i = 0; i < 6; i++) g.fillRect(-270, 170 + i * 34, 540, 10);
  if (sub) text(g, sub, 160, -150, { size: 22, color: '#5a5260', weight: 800 });
  g.restore();
}
function smallTown(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1300, ['#ffb88a', '#ffd9a8', '#ffe9c4']); g.fillRect(-400, -400, W + 800, 1800);
  glow(g, 760, 700, 400, '#fff0c0', 0.6); g.fillStyle = '#fff4d8'; ell(g, 760, 700, 90, 90); g.fill();
  g.fillStyle = '#c98a6a'; poly(g, [[-400, 1000], [200, 820], [700, 960], [1480, 840], [1480, 1400], [-400, 1400]]); g.fill();
  [[60, 900, '#e46a5a'], [330, 940, '#6a8ad6'], [880, 920, '#e0a43a']].forEach(([x, y, c]) => { g.fillStyle = c; g.fillRect(x, y, 180, 160); g.fillStyle = '#7a3a3a'; poly(g, [[x - 20, y], [x + 200, y], [x + 90, y - 90]]); g.fill(); g.fillStyle = '#ffe9a0'; g.fillRect(x + 30, y + 40, 40, 40); g.fillRect(x + 110, y + 40, 40, 40); });
  g.fillStyle = '#8fb86a'; g.fillRect(-400, 1300, W + 800, 700); g.fillStyle = '#7aa85a'; for (let i = 0; i < 40; i++) g.fillRect((i * 97) % 1200 - 60, 1320 + (i * 53) % 500, 40, 8);
}
function cameraFlash(g, x, y, k) { if (k <= 0 || k >= 1) return; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, 260 * (1 - k * 0.5), '#ffffff', 1 - k); g.fillStyle = `rgba(255,255,255,${1 - k})`; for (let i = 0; i < 4; i++) { g.save(); g.translate(x, y); g.rotate(i * Math.PI / 4); g.fillRect(-120 * (1 - k), -4, 240 * (1 - k), 8); g.restore(); } g.restore(); }
function paparazzo(g, x, y, s, flip) {
  g.save(); g.translate(x, y); g.scale(flip ? -s : s, s);
  g.fillStyle = rgba('#ff6fa8', 0.5); ell(g, -4, -304, 63, 69); g.fill(); rr(g, -94, -244, 186, 264, 52); g.fill();
  g.fillStyle = '#2a2040'; ell(g, 0, -300, 60, 66); g.fill(); rr(g, -90, -240, 180, 260, 50); g.fill();
  g.fillStyle = '#222'; rr(g, 30, -330, 110, 74, 12); g.fill(); g.fillStyle = '#556'; ell(g, 110, -293, 26, 26); g.fill(); g.fillStyle = '#9ab'; ell(g, 110, -293, 12, 12); g.fill();
  g.restore();
}
function stage(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0b0716', '#1d1036', '#2c1248']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#5a1a3a'; for (let i = -1; i < 12; i++) { g.fillRect(i * 100, -100, 56, 1400); } g.fillStyle = 'rgba(0,0,0,.35)'; for (let i = -1; i < 12; i++) g.fillRect(i * 100 + 40, -100, 16, 1400);
  g.fillStyle = '#3a2440'; g.fillRect(-400, 1180, W + 800, 60); g.fillStyle = '#24162c'; g.fillRect(-400, 1240, W + 800, 900);
  if (o.spot !== 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = linGrad(g, 0, -100, 0, 1250, ['rgba(255,240,200,.5)', 'rgba(255,240,200,.08)']); poly(g, [[480, -100], [600, -100], [760, 1240], [320, 1240]]); g.fill(); g.restore(); g.fillStyle = 'rgba(255,240,200,.2)'; ell(g, 540, 1240, 230, 40); g.fill(); }
}
function crowdHeads(g, T, y0, n, col, jump = 1) {
  const p = pulse(T, 5), bi = beatIndex(T); const r = rng(5);
  for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * (W + 120) - 60 + (r() - 0.5) * 30; const j = ((i + bi) % 2 === 0) ? p * 20 * jump : 0; g.fillStyle = col; ell(g, x, y0 - 70 - j, 34, 38); g.fill(); rr(g, x - 58, y0 - 34 - j, 116, 160, 44); g.fill(); if ((i * 3) % 4 === 0) { g.fillStyle = '#9fd8ff'; rr(g, x + 30, y0 - 150 - j, 30, 50, 6); g.fill(); g.fillStyle = col; } }
}
function mirrorRoom(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#2a1c2e', '#3a2840', '#1a1220']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#2a1e30'; rr(g, 160, 240, 760, 900, 20); g.fill(); g.fillStyle = linGrad(g, 0, 270, 0, 1110, ['#6a6a8a', '#3a3a58']); rr(g, 200, 280, 680, 820, 12); g.fill();
  for (let i = 0; i < 7; i++) { [[180 + i * 120, 250], [180 + i * 120, 1130]].forEach(([x, y]) => { glow(g, x, y, 50, '#fff0c0', 0.6); g.fillStyle = '#fff6dc'; ell(g, x, y, 16, 16); g.fill(); }); }
  for (let j = 0; j < 6; j++) { [[170, 340 + j * 140], [910, 340 + j * 140]].forEach(([x, y]) => { glow(g, x, y, 50, '#fff0c0', 0.6); g.fillStyle = '#fff6dc'; ell(g, x, y, 16, 16); g.fill(); }); }
  g.fillStyle = '#4a3040'; g.fillRect(-400, 1160, W + 800, 70); g.fillStyle = '#2a1c26'; g.fillRect(-400, 1230, W + 800, 900);
}
function magazine(g, T, x, y, r, k, title, col) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k);
  g.fillStyle = 'rgba(0,0,0,.35)'; rr(g, -194, -254, 400, 520, 8); g.fill();
  g.fillStyle = col; rr(g, -200, -260, 400, 520, 8); g.fill();
  g.save(); rr(g, -200, -260, 400, 520, 8); g.clip(); person(g, { c: JANE, x: 0, y: 560, s: 1.0, t: T, expr: 'smile', noQA: true, noShadow: true }); g.restore();
  text(g, title, 0, -210, { size: 64, color: '#fff', shadow: 'rgba(0,0,0,.5)' });
  g.restore();
}

// ---------------------------------------------------------------- shots
const SHOTS = [
  // 0 — hook: "who is Jane?" newspaper spins in
  [0.0, 6.40, 1560, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#3a0a24', '#6a1440', '#2a0618']); g.fillRect(0, 0, W, H);
    bokeh(g, T, 3, 16, { a: 0.08, cols: ['#ff6fa8', '#ffcf5c'] });
    camera(g, { z: lerp(1.0, 1.1, prog(T, 0, 6.4)), x: 540, y: 960 }, () => {
      paper(g, T, 540, 820, -0.05, ease.out(prog(T, 0.1, 0.7)), 'WHO IS JANE?', '');
    });
  }],
  // 1 — grew up together: small town, she sings into a hairbrush, you clap
  [6.40, 12.40, 1640, (g, T) => {
    const clap = beatIndex(T) % 2 ? 1 : 0;
    camera(g, { z: punch(T, 6.4) * lerp(1.0, 1.05, prog(T, 6.4, 12.4)), x: 540, y: 1150 }, () => {
      smallTown(g, T);
      person(g, { c: JANE, x: 700, y: 1640, s: 1.0, z: 0.8, t: T, expr: 'sing', pose: { L: [0.12, 0.05], R: [0.3, 2.6] }, facing: -0.3, bob: -pulse(T, 6) * 8, id: 'jane' });
      g.fillStyle = '#c98a4a'; rr(g, 700 + 26, 1640 - 650, 16, 70, 6); g.fill(); g.fillStyle = '#5a3a2a'; ell(g, 700 + 34, 1640 - 660, 22, 26); g.fill();
      person(g, { c: 'YOU', x: 330, y: 1640, s: 1.0, z: 0.8, t: T, expr: 'happy', facing: 0.6, lookX: 1, pose: clap ? { L: [0.5, 1.6], R: [0.5, 1.6] } : { L: [0.7, 1.3], R: [0.7, 1.3] }, id: 'you' });
    });
  }],
  // 2 — "reading the paper, reading the world": headlines everywhere
  [12.40, 22.00, 1660, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a1030', '#2a1848', '#120a22']); g.fillRect(0, 0, W, H);
    // globe
    const gk = ease.out(prog(T, 12.5, 13.1)); g.save(); g.translate(540, 1000); g.scale(gk, gk);
    g.fillStyle = '#2a6aa8'; ell(g, 0, 0, 330, 330); g.fill(); g.save(); ell(g, 0, 0, 330, 330); g.clip(); g.fillStyle = '#5ab87a'; const o = (T * 120) % 1400;
    [[-500, -100, 260, 180], [-100, 80, 200, 260], [300, -160, 300, 160], [700, 60, 220, 200], [900, -140, 260, 180]].forEach(([x, y, w, h]) => { ell(g, x - o + 700, y, w * 0.5, h * 0.5); g.fill(); ell(g, x - o - 700, y, w * 0.5, h * 0.5); g.fill(); });
    g.restore(); g.fillStyle = 'rgba(255,255,255,.12)'; ell(g, -110, -120, 120, 90); g.fill(); g.restore();
    paper(g, T, 280, 520, -0.12, ease.back(prog(T, 15.2, 15.5)), 'JANE SELLS OUT', '', 0.62);
    paper(g, T, 800, 640, 0.1, ease.back(prog(T, 17.0, 17.3)), 'STAR OF THE YEAR', '', 0.62);
    paper(g, T, 520, 1380, -0.04, ease.back(prog(T, 19.0, 19.3)), 'JANE MANIA', '', 0.62);
  }],
  // 3 — the big stage: everyone loves her (or says they do)
  [22.00, 36.20, 1700, (g, T) => {
    const push = ease.inOut(prog(T, 22, 36));
    camera(g, { z: punch(T, 22.0) * lerp(1.0, 1.15, push), x: 540, y: lerp(1050, 1000, push) }, () => {
      stage(g, T);
      person(g, { c: JANE, x: 540, y: 1220, s: 0.9, t: T, expr: 'sing', pose: beatIndex(T) % 4 < 2 ? 'cheer' : 'wave', bob: -pulse(T, 5) * 10, z: 0.5, id: 'jane' });
      crowdHeads(g, T, 1560, 9, '#1a0f2a');
      crowdHeads(g, T, 1820, 7, '#0e0818', 1.3);
      [[23.1, 200, 1300], [24.4, 880, 1340], [27.3, 340, 1360], [29.9, 760, 1300], [32.2, 150, 1380], [33.9, 950, 1320]].forEach(([t0, x, y]) => cameraFlash(g, x, y, prog(T, t0, t0 + 0.35)));
    });
    // you, at the side of the stage, watching (inset)
    if (T > 30.5) { const k = ease.back(prog(T, 30.5, 30.85)); g.save(); g.translate(830, 420); g.scale(k, k); g.fillStyle = '#f4eee6'; rr(g, -180, -200, 360, 400, 18); g.fill(); g.save(); rr(g, -160, -180, 320, 320, 10); g.clip(); g.fillStyle = '#2a1840'; g.fillRect(-160, -180, 320, 320); person(g, { c: 'YOU', x: 0, y: 420, s: 0.95, t: T, expr: 'sad', lookX: -1, facing: -0.4, noQA: true, noShadow: true }); g.restore(); text(g, 'you', 0, 170, { size: 30, color: '#5a4a6a', weight: 800 }); g.restore(); }
  }],
  // 4 — "leaving her breathless": backstage, exhausted at the mirror, managers pulling her along
  [36.20, 50.00, 1700, (g, T) => {
    const pullK = ease.inOut(prog(T, 43.0, 44.0));
    camera(g, { z: punch(T, 36.2) * lerp(1.0, 1.08, prog(T, 36.2, 50)), x: 540, y: 1000 }, () => {
      mirrorRoom(g, T);
      g.save(); rr(g, 200, 280, 680, 820, 12); g.clip(); person(g, { c: JANE, x: 540, y: 1960, s: 2.0, t: T, expr: 'hurt', noQA: true }); g.fillStyle = 'rgba(160,170,220,.25)'; g.fillRect(200, 280, 680, 820); g.restore();
      person(g, { c: JANE, x: 540, y: 2500, s: 2.2, t: T, back: true, z: 1.3, id: 'jane' });
      // a manager's silhouette at the door on the right, beckoning, then tapping his watch
      person(g, { c: silhouette('#120a18'), x: 960, y: 1600, s: 1.2, t: T, pose: 'idle', pose2: { L: [1.25, 0.9], R: [0.12, 0.05] }, poseK: pullK, z: 0.9, id: 'manager' });
    });
    if (T > 39.8) msgBubble(g, "5 minutes, Jane. Smile.", 640, 420, ease.back(prog(T, 39.8, 40.1)));
  }],
  // 5 — the build: paparazzi flashes on every beat, she covers her face
  [50.00, 56.50, 1700, (g, T) => {
    const bi = beatIndex(T);
    camera(g, { z: punch(T, 50.0) * lerp(1.0, 1.12, prog(T, 50, 56.4)), x: 540, y: 1000 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0e0a18', '#1a1228', '#0a0812']); g.fillRect(-300, -300, W + 600, H + 600);
      g.fillStyle = '#2a1c30'; g.fillRect(-300, 1280, W + 600, 900);
      paparazzo(g, 110, 1760, 1.3, false); paparazzo(g, 980, 1760, 1.3, true);
      paparazzo(g, 260, 1560, 1.0, false); paparazzo(g, 830, 1560, 1.0, true);
      person(g, { c: JANE, x: 540, y: 1420, s: 1.05, t: T, expr: 'hurt', pose: T > 52.5 ? 'cover' : 'idle', z: 0.5, id: 'jane' });
      const r = rng(bi + 77); for (let i = 0; i < 3; i++) cameraFlash(g, 120 + r() * 840, 1100 + r() * 400, ((T - S.beat0) / S.period) % 1 * 2.2);
    });
  }],
  // 6 — chorus "And Jane, you're early": the neon title
  [56.50, 59.50, 1560, (g, T) => {
    camera(g, { z: punch(T, 56.5, 0.12) * lerp(1.0, 1.05, prog(T, 56.5, 59.5)), x: 540, y: 960 }, () => {
      g.fillStyle = '#140c1c'; g.fillRect(-200, -200, W + 400, H + 400);
      for (let row = 0; row < 60; row++) for (let i = -2; i < 14; i++) { const x = i * 96 + (row % 2) * 48, y = row * 34; g.fillStyle = (i * 7 + row * 3) % 5 === 0 ? '#25172a' : '#1f1424'; g.fillRect(x + 2, y + 2, 92, 30); }
      glow(g, 540, 820, 620, '#ff3b6d', 0.5);
      const t = T - 56.5; const fl = t < 0.3 ? ([1, 0, 1, 0.3, 1, 0, 1][Math.floor(t / 0.045)] ?? 1) : (Math.sin(T * 43) > 0.97 ? 0.6 : 1);
      neon(g, 'JANE!', 540, 780, 220, '#ff3b6d', fl, { ls: 8 });
      neon(g, 'THE LONG FACES', 540, 980, 60, PAL.yellow, prog(T, 57.4, 57.7), { ls: 6 });
    });
  }],
  // 7 — "the fools who adore you": hands and phones reaching for her
  [59.50, 63.50, 1700, (g, T) => {
    camera(g, { z: punch(T, 59.5) * lerp(1.0, 1.08, prog(T, 59.5, 63.5)), x: 540, y: 960 }, () => {
      stage(g, T);
      person(g, { c: JANE, x: 540, y: 1260, s: 1.0, t: T, expr: 'forced', z: 0.5, id: 'jane' });
      const r = rng(9); for (let i = 0; i < 12; i++) { const x = 60 + i * 88 + (r() - 0.5) * 30, reach = 0.5 + 0.5 * Math.sin(T * 6 + i); g.strokeStyle = ['#f3d2b4', '#c48a5f', '#8a5a3c', '#e9c3a0'][i % 4]; g.lineCap = 'round'; g.lineWidth = 34; g.beginPath(); g.moveTo(x, 2000); g.lineTo(x + (540 - x) * 0.25, 1500 - reach * 160); g.stroke(); if (i % 3 === 0) { g.fillStyle = '#111'; rr(g, x + (540 - x) * 0.25 - 26, 1500 - reach * 160 - 90, 52, 90, 8); g.fill(); g.fillStyle = '#9fd8ff'; rr(g, x + (540 - x) * 0.25 - 20, 1500 - reach * 160 - 84, 40, 78, 6); g.fill(); } }
    });
    g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(4); for (let i = 0; i < 9; i++) { const st = 59.6 + r() * 3, kk = prog(T, st, st + 1.4); if (kk <= 0 || kk >= 1) continue; g.globalAlpha = Math.sin(kk * Math.PI) * 0.8; heart(g, 200 + r() * 680, 1300 - kk * 500, 22 + r() * 10, '#ff6f9f'); } g.restore();
  }],
  // 8 — every magazine cover
  [63.50, 66.00, 1700, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#24122e', '#3a1a44', '#1a0c22']); g.fillRect(0, 0, W, H);
    [[300, 560, -0.1, 63.55, 'VOGUE-ISH', '#c43a5a'], [780, 640, 0.08, 63.95, 'STAR', '#3a6ac4'], [520, 1280, -0.03, 64.35, 'JANE!', '#d8a020']].forEach(([x, y, r, t0, tt, c]) => magazine(g, T, x, y, r, ease.back(prog(T, t0, t0 + 0.3)), tt === 'VOGUE-ISH' ? 'ICON' : tt, c));
  }],
  // 9 — "only to find you out": the tabloid scandal
  [66.00, 69.40, 1700, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a0a10', '#2a0e18', '#10060a']); g.fillRect(0, 0, W, H);
    camera(g, { z: punch(T, 66.0, 0.1) * lerp(1.0, 1.06, prog(T, 66, 69.4)), x: 540, y: 960 }, () => {
      paper(g, T, 540, 860, 0.03, ease.back(prog(T, 66.05, 66.4)), 'JANE EXPOSED!', 'EXCLUSIVE');
      g.save(); g.translate(540, 860); g.rotate(0.03); g.fillStyle = '#e8434b'; g.globalAlpha = ease.out(prog(T, 66.9, 67.1)); rr(g, -270, -120, 300, 60, 6); g.fill(); text(g, 'CAUGHT ON CAMERA', -120, -90, { size: 26, color: '#fff' }); g.restore();
    });
    cameraFlash(g, 540, 700, prog(T, 66.0, 66.4));
  }],
  // 10 — the break: an empty stage, one rose (N8, N9)
  [69.40, 75.30, 1700, (g, T) => {
    camera(g, { z: punch(T, 69.4) * lerp(1.0, 1.12, ease.inOut(prog(T, 69.4, 75.3))), x: 540, y: 1150 }, () => {
      stage(g, T);
      g.save(); g.translate(560, 1236); g.rotate(-0.2); g.fillStyle = '#3a7a3a'; rr(g, -90, -5, 180, 10, 5); g.fill(); g.fillStyle = '#d8323f'; ell(g, 96, -2, 26, 22); g.fill(); g.fillStyle = '#a81e2c'; ell(g, 100, -2, 14, 12); g.fill(); g.restore();
      if (T > 72.4) { const k = ease.out(prog(T, 72.4, 73.4)); person(g, { c: 'YOU', x: lerp(1250, 860, k), y: 1700, s: 1.2, t: T, walk: k < 1 ? (T - S.beat0) / (2 * S.period) : null, expr: 'sad', facing: -0.5, lookX: -1, lookY: 0.5, z: 1, id: 'you' }); }
    });
  }],
  // 11 — end card
  [75.30, 78.00, 1640, (g, T) => {
    camera(g, { z: punch(T, 75.3) * lerp(1.0, 1.05, prog(T, 75.3, 78)), x: 540, y: 960 }, () => {
      blurred(g, 16, o => stage(o, T)); bokeh(g, T, 8, 18, { a: 0.12, r0: 30, r1: 90 });
      person(g, { c: 'YOU', x: 540, y: 2150, s: 2.2, t: T, expr: 'smile', z: 1.2, id: 'you' });
    });
    const k = ease.back(prog(T, 75.4, 75.8));
    if (k > 0) { g.save(); g.translate(540, 360); g.scale(k, k); g.fillStyle = 'rgba(12,8,26,.72)'; rr(g, -420, -120, 840, 240, 40); g.fill(); text(g, 'WHICH SONG SHOULD', 0, -38, { size: 56 }); text(g, 'I DO NEXT?', 0, 32, { size: 64, color: PAL.yellow }); g.restore(); const b = Math.abs(Math.sin(T * 5)) * 18; text(g, '↓', 900, 1720 + b, { size: 110, color: PAL.yellow, shadow: 'rgba(0,0,0,.6)' }); text(g, 'COMMENT', 900, 1620, { size: 34, weight: 800 }); }
    const f = prog(T, 77.4, 78.0); if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
  }],
];

export function draw(g, T) {
  const sh = SHOTS.find(s => T >= s[0] && T < s[1]) || SHOTS[SHOTS.length - 1];
  S.shot = SHOTS.indexOf(sh);
  sh[3](g, T);
  finish(g, T);
  const keep = CAP.y; CAP.y = sh[2]; captions(g, T); CAP.y = keep;
  S.qa.forEach(q => (q.shot = S.shot));
}
