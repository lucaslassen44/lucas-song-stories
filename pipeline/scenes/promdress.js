// promdress.js — "Prom Dress" (mxmtoon). Clip: fade-in 0–5.8, beat from 5.85; lyric lines ≈ 18 lacking / 23 so great / 27 miss out /
// 32 like to be alone / 36 kinda sad / 40 by myself / 44 ask for help / 48 crying in my prom dress / 52 prom queen if crying was a contest.
import { W, H, S, CAP, clamp, lerp, prog, ease, rr, ell, poly, linGrad, radGrad, glow, rgba, text, captions, camera, blurred, pulse, beatIndex, rng, qaBox } from '../engine/core.js';
import { person, CAST } from '../engine/character.js';
import { PAL, neon, bokeh, skyline, stringLights } from './sets.js';
import { rain, bedroom, msgBubble, heart, finish } from './brightside2.js';

S.beat0 = 5.85; S.period = 60 / 117.5;
const punch = (T, t0, amt = 0.06) => 1 + amt * (1 - ease.out(prog(T, t0, t0 + 0.32)));
const walkPh = T => (T - S.beat0) / (2 * S.period) + 0.25;

// ---------------------------------------------------------------- props
function tears(g, x, y, s, T, k) {
  if (k <= 0) return;
  [-1, 1].forEach(sd => {
    const ex = x + sd * 22 * s, ey = y - 530 * s, len = 70 * s * k;
    g.fillStyle = 'rgba(150,210,255,.55)'; rr(g, ex - 3 * s, ey, 6 * s, len, 3 * s); g.fill();
    const dk = ((T * 0.9 + (sd > 0 ? 0.4 : 0)) % 1), dy = ey + len * dk; g.fillStyle = 'rgba(170,225,255,.95)';
    g.beginPath(); g.moveTo(ex, dy - 9 * s); g.quadraticCurveTo(ex + 7 * s, dy + 4 * s, ex, dy + 7 * s); g.quadraticCurveTo(ex - 7 * s, dy + 4 * s, ex, dy - 9 * s); g.fill();
  });
}
function bowtie(g, x, y, s) { g.fillStyle = '#1a1424'; poly(g, [[x, y], [x - 34 * s, y - 18 * s], [x - 34 * s, y + 18 * s]]); g.fill(); poly(g, [[x, y], [x + 34 * s, y - 18 * s], [x + 34 * s, y + 18 * s]]); g.fill(); ell(g, x, y, 9 * s, 9 * s); g.fill(); }
function discoBall(g, T, x, y, r) {
  g.strokeStyle = '#888'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, -50); g.lineTo(x, y - r); g.stroke();
  g.save(); ell(g, x, y, r, r); g.clip(); g.fillStyle = '#b8b8d0'; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  const o = (T * 40) % 28; for (let i = -6; i < 7; i++) for (let j = -6; j < 7; j++) { const px = x + i * 28 + o, py = y + j * 28; g.fillStyle = (i * 3 + j * 5 + Math.floor(T * 6)) % 4 === 0 ? '#ffffff' : ((i + j) % 2 ? '#9a9ab8' : '#d0d0e8'); g.fillRect(px - r * 0, py, 25, 25); }
  g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, r * 2.2, '#c8b8ff', 0.35); g.restore();
}
function sparkles(g, T, n, seed, a = 1) {
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H * 0.75, ph = r() * 6, k = Math.max(0, Math.sin(T * 3 + ph)); g.fillStyle = `rgba(255,230,255,${k * 0.8 * a})`; const s = 4 + r() * 10; g.fillRect(x - s, y - 1.5, s * 2, 3); g.fillRect(x - 1.5, y - s, 3, s * 2); }
  g.restore();
}
function promHall(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a0e30', '#2c1650', '#1a0c2c']); g.fillRect(-400, -400, W + 800, H + 800);
  // balloon arch + banner
  const cols = ['#ff7ab8', '#ffd25c', '#8fd0ff', '#c99bff']; for (let i = 0; i < 26; i++) { const a = Math.PI * (i / 25), x = 540 - Math.cos(a) * 520, y = 820 - Math.sin(a) * 520; g.fillStyle = cols[i % 4]; ell(g, x, y, 46, 52); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; ell(g, x - 14, y - 16, 10, 14); g.fill(); }
  g.fillStyle = '#ff5ea8'; rr(g, 250, 330, 580, 110, 16); g.fill(); text(g, 'PROM NIGHT', 540, 386, { size: 72, color: '#fff' });
  stringLights(g, T, -60, 1140, 160, 80, 22, 3, 0.9);
  if (o.ball !== false) discoBall(g, T, 540, 560, 90);
  g.fillStyle = '#24123a'; g.fillRect(-400, 1240, W + 800, 900);
  g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(7); for (let i = 0; i < 18; i++) { const x = (r() * 1400 + T * 80 * (i % 2 ? 1 : -1)) % 1400 - 160, y = 1260 + r() * 600; g.fillStyle = rgba(cols[i % 4], 0.14); ell(g, x, y, 60, 18); g.fill(); } g.restore();
}
function hallway(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#e8e2d4', '#d8d0bc']); g.fillRect(-400, -400, W + 800, H + 800);
  for (let i = -2; i < 12; i++) { const x = i * 110; g.fillStyle = i % 2 ? '#4a7ac0' : '#5588cc'; g.fillRect(x, 640, 104, 640); g.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 4; k++) g.fillRect(x + 20, 690 + k * 14, 60, 6); g.fillStyle = '#c8c8d8'; g.fillRect(x + 80, 940, 10, 40); }
  g.fillStyle = '#ff5ea8'; rr(g, 160, 380, 760, 170, 18); g.fill(); text(g, 'PROM — SAT 8PM', 540, 446, { size: 60, color: '#fff' }); text(g, 'senior class of 2026', 540, 510, { size: 30, color: '#ffe2f0', weight: 800 });
  g.fillStyle = '#b8ac94'; g.fillRect(-400, 1280, W + 800, 900); g.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 8; i++) g.fillRect(i * 160 - 40, 1290, 4, 900);
}
function yearbook(g, T, t0) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#3a2a1e', '#2a1e14']); g.fillRect(0, 0, W, H);
  const k = ease.out(prog(T, t0, t0 + 0.5)); g.save(); g.translate(540, 960); g.scale(k, k); g.rotate(-0.03);
  g.fillStyle = '#1e3a6a'; rr(g, -500, -640, 1000, 1280, 20); g.fill(); g.fillStyle = '#f6f0e2'; rr(g, -480, -620, 960, 1240, 12); g.fill();
  g.fillStyle = '#d8cfbc'; g.fillRect(-4, -620, 8, 1240);
  text(g, 'SENIORS 2026', -240, -560, { size: 44, color: '#1e3a6a' }); text(g, 'BEST MEMORIES', 240, -560, { size: 44, color: '#1e3a6a' });
  const ids = ['P1', 'HER', 'P3', 'P2', 'P1', 'HER']; let n = 0;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { const px = -360 + c * 240, py = -440 + r * 330; const kk = ease.back(prog(T, t0 + 0.4 + n * 0.25, t0 + 0.7 + n * 0.25)); if (kk > 0) { g.save(); g.translate(px + 60, py + 130); g.scale(kk, kk); g.fillStyle = '#fff'; rr(g, -100, -130, 200, 260, 6); g.fill(); g.save(); rr(g, -86, -116, 172, 200, 4); g.clip(); g.fillStyle = ['#ffd3a8', '#c8e4ff', '#ffc8dc'][n % 3]; g.fillRect(-86, -116, 172, 200); person(g, { c: ids[n], x: 0, y: 300, s: 0.6, t: T, expr: 'happy', noQA: true, noShadow: true }); g.restore(); g.restore(); } n++; }
  // right page: group photos of friends — and you are cut off at the edge
  const kk = ease.back(prog(T, t0 + 2.2, t0 + 2.5)); if (kk > 0) { g.save(); g.translate(240, -120); g.scale(kk, kk); g.rotate(0.03); g.fillStyle = '#fff'; rr(g, -210, -230, 420, 440, 6); g.fill(); g.save(); rr(g, -194, -214, 388, 360, 4); g.clip(); g.fillStyle = '#9fd8a8'; g.fillRect(-194, -214, 388, 360);
    ['P1', 'HER', 'P3'].forEach((id, i) => person(g, { c: id, x: -110 + i * 110, y: 300, s: 0.6, t: T, expr: 'laugh', noQA: true, noShadow: true }));
    person(g, { c: 'YOU', x: 215, y: 300, s: 0.6, t: T, expr: 'neutral', noQA: true, noShadow: true }); g.restore();
    text(g, 'squad 4 life <3', 0, 180, { size: 30, color: '#3a3040', weight: 800 }); g.restore(); }
  const k3 = ease.out(prog(T, t0 + 4.0, t0 + 4.4)); if (k3 > 0) { g.save(); g.globalAlpha = k3; g.strokeStyle = '#e8434b'; g.lineWidth = 8; ell(g, 240 + 196, -120 + 10, 80, 150); g.stroke(); text(g, 'you?', 420, 160, { size: 44, color: '#e8434b' }); g.restore(); }
  g.restore();
}
function phoneStories(g, T, t0) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#120e1e', '#1e1830']); g.fillRect(0, 0, W, H);
  const k = ease.out(prog(T, t0, t0 + 0.4)); g.save(); g.translate(540, 1000 + (1 - k) * 300);
  g.fillStyle = '#0c0a12'; rr(g, -330, -680, 660, 1360, 70); g.fill(); g.fillStyle = '#f4f2f8'; rr(g, -306, -656, 612, 1312, 54); g.fill();
  text(g, 'Stories', -170, -590, { size: 40, color: '#1a1424' });
  const pics = [['P1', 'P3', 'pregame!!'], ['HER', 'P2', 'prom ✨'], ['P3', 'P1', 'after party']];
  pics.forEach(([a, b, cap], i) => { const kk = ease.back(prog(T, t0 + 0.5 + i * 0.9, t0 + 0.8 + i * 0.9)); if (kk <= 0) return; g.save(); g.translate(0, -360 + i * 380); g.scale(kk, kk); g.fillStyle = ['#ffb8d8', '#b8d8ff', '#ffd8a8'][i]; rr(g, -270, -170, 540, 340, 22); g.fill(); g.save(); rr(g, -270, -170, 540, 340, 22); g.clip(); person(g, { c: a, x: -90, y: 420, s: 0.85, t: T, expr: 'laugh', noQA: true, noShadow: true }); person(g, { c: b, x: 100, y: 420, s: 0.85, t: T, expr: 'happy', noQA: true, noShadow: true }); g.restore(); g.fillStyle = 'rgba(0,0,0,.45)'; rr(g, -250, 100, 240, 54, 27); g.fill(); text(g, cap, -130, 128, { size: 28, color: '#fff', weight: 800 }); g.restore(); });
  g.restore();
}
function crown(g, x, y, s, k) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * k, s * k);
  glow(g, 0, -20, 120, '#ffd25c', 0.5); g.fillStyle = '#ffd25c'; poly(g, [[-80, 30], [-90, -60], [-45, -10], [0, -80], [45, -10], [90, -60], [80, 30]]); g.fill();
  g.fillStyle = '#e0a020'; g.fillRect(-80, 14, 160, 18); ['#ff4f8a', '#5ac8ff', '#ff4f8a'].forEach((c, i) => { g.fillStyle = c; ell(g, -45 + i * 45, 0, 10, 10); g.fill(); });
  g.restore();
}

// ---------------------------------------------------------------- shots
let g_;
const SHOTS = [
  // 0 — hook: the prom poster in the school hallway, YOU walks past alone
  [0.0, 4.10, 1660, (g, T) => {
    camera(g, { z: lerp(1.0, 1.06, prog(T, 0, 4.1)), x: 540, y: 1000 }, () => {
      hallway(g, T);
      person(g, { c: 'P1', x: 110, y: 1680, s: 0.95, t: T, expr: 'laugh', facing: 0.6, lookX: 1, pose: 'laugh', z: 0.7, id: 'p1' });
      person(g, { c: 'HER', x: 330, y: 1680, s: 0.92, t: T, expr: 'happy', facing: -0.6, lookX: -1, z: 0.7, id: 'her' });
      const k = prog(T, 0.0, 3.8);
      person(g, { c: 'YOU', x: lerp(1180, 720, ease.out(k)), y: 1700, s: 1.0, t: T, walk: k < 0.98 ? walkPh(T) : null, expr: 'sad', facing: -0.5, lookX: -0.4, lookY: 0.3, z: 0.75, id: 'you' });
    });
  }],
  // 1 — "Prom." disco ball + neon
  [4.10, 5.25, 1600, (g, T) => {
    camera(g, { z: punch(T, 4.1, 0.12), x: 540, y: 960 }, () => {
      g.fillStyle = '#140a22'; g.fillRect(-200, -200, W + 400, H + 400); discoBall(g, T, 540, 560, 130); sparkles(g, T, 40, 3);
      const t = T - 4.1, fl = t < 0.3 ? ([1, 0, 1, 0.3, 1, 0, 1][Math.floor(t / 0.045)] ?? 1) : 1;
      neon(g, 'PROM DRESS', 540, 1040, 130, '#ff6fb5', fl, { ls: 6 }); neon(g, 'MXMTOON', 540, 1200, 56, PAL.yellow, prog(T, 4.4, 4.7), { ls: 8 });
    });
  }],
  // 2 — "imagine it's you": bedroom mirror, YOU tries a bowtie on with the hoodie
  [5.25, 10.40, 1640, (g, T) => {
    camera(g, { z: punch(T, 5.25) * lerp(1.0, 1.08, prog(T, 5.25, 10.4)), x: 540, y: 1000 }, () => {
      bedroom(g, T, 0);
      g.fillStyle = '#d8d0e8'; rr(g, 120, 360, 400, 1000, 20); g.fill(); g.fillStyle = linGrad(g, 0, 380, 0, 1340, ['#5a6a8a', '#2e3550']); rr(g, 140, 380, 360, 960, 16); g.fill();
      g.save(); rr(g, 140, 380, 360, 960, 16); g.clip(); person(g, { c: 'YOU', x: 320, y: 1560, s: 1.15, t: T, expr: T > 7.0 ? 'sad' : 'neutral', facing: 0.2, noQA: true, noShadow: true }); bowtie(g, 320 + 4, 1560 - 470 * 1.15, 1.15); g.fillStyle = 'rgba(160,190,230,.2)'; g.fillRect(140, 380, 360, 960); g.restore();
      // calendar with crossed days
      g.fillStyle = '#f4f0e8'; rr(g, 620, 820, 220, 240, 10); g.fill(); g.fillStyle = '#e8434b'; g.fillRect(620, 820, 220, 50); text(g, 'MAY', 730, 846, { size: 30, color: '#fff' });
      for (let i = 0; i < 20; i++) { const cx = 640 + (i % 5) * 40 + 10, cy = 890 + Math.floor(i / 5) * 40 + 10; g.strokeStyle = '#a02030'; g.lineWidth = 3; if (i < Math.min(20, Math.floor((T - 5.3) * 5))) { g.beginPath(); g.moveTo(cx - 10, cy - 10); g.lineTo(cx + 10, cy + 10); g.moveTo(cx + 10, cy - 10); g.lineTo(cx - 10, cy + 10); g.stroke(); } }
      person(g, { c: 'YOU', x: 440, y: 2350, s: 1.9, t: T, back: true, pose: 'idle', pose2: { L: [2.3, 2.9], R: [2.3, 2.9] }, poseK: T < 8.5 ? 1 : 1 - prog(T, 8.5, 9.0), z: 1.3, id: 'you' });
    });
  }],
  // 3 — "nearing the end of my fourth year": yearbook, you are cut off the friend photo
  [10.40, 18.00, 1700, (g, T) => { yearbook(g, T, 10.4); }],
  // 4 — "I feel like I've been lacking, crying too many tears": desk at night
  [18.00, 23.00, 1680, (g, T) => {
    camera(g, { z: punch(T, 18.0) * lerp(1.0, 1.1, prog(T, 18, 23)), x: 540, y: 1150 }, () => {
      bedroom(g, T, 0);
      g.fillStyle = '#5a3e2e'; rr(g, 120, 1330, 840, 40, 8); g.fill(); g.fillStyle = '#4a3226'; g.fillRect(150, 1370, 30, 500); g.fillRect(900, 1370, 30, 500);
      glow(g, 800, 1200, 260, '#ffd890', 0.5); g.fillStyle = '#3a3a48'; poly(g, [[740, 1140], [860, 1140], [830, 1200], [770, 1200]]); g.fill(); g.fillRect(795, 1200, 10, 130);
      person(g, { c: 'YOU', x: 470, y: 1820, s: 1.15, t: T, expr: 'hurt', lookY: 0.6, pose: 'head', z: 0.8, id: 'you' });
      tears(g, 470, 1820, 1.15, T, ease.out(prog(T, 19.0, 20.0)));
      g.fillStyle = '#5a3e2e'; rr(g, 120, 1330, 840, 40, 8); g.fill();
      [[300, 1310], [640, 1300], [380, 1290]].forEach(([x, y], i) => { if (T > 18.4 + i * 1.2) { g.fillStyle = '#f0ece0'; ell(g, x, y, 34, 26); g.fill(); g.strokeStyle = '#c8c2b0'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 20, y - 6); g.lineTo(x + 14, y + 10); g.moveTo(x - 10, y + 12); g.lineTo(x + 18, y - 12); g.stroke(); } });
    });
  }],
  // 5 — "Everyone seemed to say it was so great": friends hyped
  [23.00, 27.00, 1700, (g, T) => {
    const b = beatIndex(T), p = pulse(T, 6);
    camera(g, { z: punch(T, 23.0) * lerp(1.0, 1.05, prog(T, 23, 27)), x: 540, y: 1050 }, () => {
      hallway(g, T);
      person(g, { c: 'P1', x: 190, y: 1700, s: 0.95, t: T, expr: 'laugh', pose: b % 2 ? 'cheer' : 'wave', bob: -p * 14, z: 0.7, id: 'p1' });
      person(g, { c: 'HER', x: 420, y: 1700, s: 0.92, t: T, expr: 'laugh', pose: b % 2 ? 'wave' : 'cheer', bob: -p * 12, z: 0.7, id: 'her' });
      person(g, { c: 'P3', x: 650, y: 1700, s: 0.95, t: T, expr: 'happy', pose: 'cheer', bob: -p * 10, z: 0.7, id: 'p3' });
      person(g, { c: 'YOU', x: 900, y: 1720, s: 1.0, t: T, expr: 'forced', facing: -0.5, lookX: -1, pose: 'pockets', z: 0.75, id: 'you' });
    });
    msgBubble(g, 'BEST YEAR EVER!!', 300, 560, ease.back(prog(T, 23.2, 23.5)));
    msgBubble(g, 'senior year 🎉', 620, 700, ease.back(prog(T, 24.0, 24.3)));
    msgBubble(g, 'prom is gonna be insane', 460, 840, ease.back(prog(T, 24.9, 25.2)));
  }],
  // 6 — "But did I miss out? Was it a huge mistake?": stories you weren't in
  [27.00, 32.40, 1740, (g, T) => { phoneStories(g, T, 27.0); }],
  // 7 — "I can't help the fact I like to be alone": bench under a streetlight, headphones (N5)
  [32.40, 36.00, 1660, (g, T) => {
    camera(g, { z: punch(T, 32.4) * lerp(1.1, 1.0, ease.inOut(prog(T, 32.4, 36))), x: 540, y: 1050 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0c0c24', '#1a1a3c', '#10102a']); g.fillRect(-200, -200, W + 400, H + 400); skyline(g, -200, 900, W + 400, 400, 21, { col: '#14143a', lit: 0.25 });
      g.fillStyle = '#1a1a30'; g.fillRect(-200, 1300, W + 400, 900);
      g.fillStyle = '#2a2a3a'; g.fillRect(790, 520, 16, 900); g.fillStyle = '#3a3a4a'; rr(g, 740, 500, 110, 40, 10); g.fill();
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = linGrad(g, 0, 540, 0, 1500, ['rgba(255,220,150,.35)', 'rgba(255,220,150,0)']); poly(g, [[760, 540], [840, 540], [1000, 1500], [400, 1500]]); g.fill(); g.restore();
      g.fillStyle = '#5a3e2e'; rr(g, 330, 1360, 420, 30, 8); g.fill(); g.fillRect(360, 1390, 20, 140); g.fillRect(700, 1390, 20, 140);
      person(g, { c: 'YOU', x: 540, y: 1720, s: 1.05, t: T, expr: 'smile', lookY: 0.3, pose: 'pockets', z: 0.9, id: 'you' });
      g.fillStyle = '#5a3e2e'; rr(g, 330, 1360, 420, 30, 8); g.fill();
      g.fillStyle = '#222'; g.strokeStyle = '#222'; g.lineWidth = 10; g.beginPath(); g.arc(540, 1720 - 560 * 1.05, 92, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); rr(g, 540 - 100, 1720 - 560 * 1.05 - 20, 26, 52, 10); g.fill(); rr(g, 540 + 74, 1720 - 560 * 1.05 - 20, 26, 52, 10); g.fill();
      g.fillStyle = '#c8b8ff'; const r = rng(2); for (let i = 0; i < 4; i++) { const k = ((T * 0.5 + i / 4) % 1); g.globalAlpha = Math.sin(k * Math.PI); g.font = '900 54px "Montserrat"'; g.fillText('♪', 640 + i * 30 + k * 120, 1000 - k * 300); } g.globalAlpha = 1;
    });
  }],
  // 8 — "It might sound kinda sad": rain on the window
  [36.00, 40.20, 1660, (g, T) => {
    camera(g, { z: punch(T, 36.0) * lerp(1.0, 1.08, prog(T, 36, 40.2)), x: 540, y: 960 }, () => {
      g.fillStyle = '#121028'; g.fillRect(-200, -200, W + 400, H + 400);
      g.fillStyle = '#1a1630'; rr(g, 100, 240, 880, 1200, 20); g.fill(); g.save(); rr(g, 130, 270, 820, 1140, 12); g.clip(); g.fillStyle = linGrad(g, 0, 270, 0, 1410, ['#1a2040', '#2a3460']); g.fillRect(130, 270, 820, 1140); skyline(g, 130, 900, 820, 510, 9, { col: '#101632', lit: 0.3 }); rain(g, T, 160, 0.35);
      person(g, { c: 'YOU', x: 540, y: 2150, s: 2.0, t: T, expr: 'sad', lookX: 0.5, lookY: -0.2, noQA: true, noShadow: true }); g.fillStyle = 'rgba(120,150,210,.28)'; g.fillRect(130, 270, 820, 1140);
      const r = rng(13); g.fillStyle = 'rgba(200,220,255,.35)'; for (let i = 0; i < 26; i++) { const x = 140 + r() * 800, y = (300 + r() * 1100 + T * (40 + r() * 80)) % 1140 + 270; ell(g, x, y, 5, 8); g.fill(); }
      g.restore(); g.strokeStyle = '#1a1630'; g.lineWidth = 24; g.beginPath(); g.moveTo(540, 270); g.lineTo(540, 1410); g.moveTo(130, 840); g.lineTo(950, 840); g.stroke();
      qaBox('you', 540, 0.5, 200, 1000, 2150, { alpha: 1 });
    });
  }],
  // 9 — "I tend to handle things usually by myself": carrying a tower of books alone (N6)
  [40.20, 44.00, 1660, (g, T) => {
    const k = prog(T, 40.2, 43.8);
    camera(g, { z: punch(T, 40.2) * lerp(1.0, 1.05, k), x: 540, y: 1050 }, () => {
      hallway(g, T);
      const x = lerp(-120, 640, ease.inOut(k)), y = 1720, wob = Math.sin(T * 7) * 0.04;
      person(g, { c: 'YOU', x, y, s: 1.0, t: T, walk: k < 0.98 ? walkPh(T) : null, expr: 'tense', pose: { L: [0.5, 1.9], R: [0.5, 1.9] }, facing: 0.5, z: 0.8, id: 'you' });
      g.save(); g.translate(x + 10, y - 400); g.rotate(wob); ['#e8434b', '#4a7ac0', '#f4c232', '#5ab87a', '#c99bff', '#ff8a3a', '#4a7ac0'].forEach((c, i) => { g.fillStyle = c; rr(g, -110 + (i % 2) * 14, -i * 54 - 54, 220, 50, 6); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-90 + (i % 2) * 14, -i * 54 - 34, 120, 6); }); g.restore();
    });
  }],
  // 10 — "And I can't ever seem to try and ask for help": friend texts, you lie
  [44.00, 48.00, 1720, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#160f26', '#241a3c']); g.fillRect(0, 0, W, H);
    g.save(); g.translate(540, 960); g.fillStyle = '#0c0a12'; rr(g, -330, -680, 660, 1360, 70); g.fill(); g.fillStyle = '#f4f2f8'; rr(g, -306, -656, 612, 1312, 54); g.fill();
    g.fillStyle = '#e3dfeb'; g.fillRect(-306, -656, 612, 150); text(g, 'Maya', 0, -560, { size: 40, color: '#1a1424' }); g.restore();
    const bub = (s, x, y, mine, k) => { if (k <= 0) return; g.font = '800 34px "Montserrat"'; const w = g.measureText(s).width + 60, bx = mine ? x - w : x; g.save(); g.translate(bx + w / 2, y); g.scale(k, k); g.fillStyle = mine ? '#7b5cff' : '#e3dfeb'; rr(g, -w / 2, -40, w, 80, 36); g.fill(); text(g, s, 0, 1, { size: 34, color: mine ? '#fff' : '#1a1424', weight: 800 }); g.restore(); };
    bub('are you going to prom??', 270, 560, false, ease.back(prog(T, 44.1, 44.4)));
    bub('need help finding a date? 👀', 270, 680, false, ease.back(prog(T, 44.8, 45.1)));
    // typing indicator, then the lie
    if (T > 45.6 && T < 46.8) { [0, 1, 2].forEach(i => { g.fillStyle = `rgba(123,92,255,${0.4 + 0.6 * Math.max(0, Math.sin(T * 8 - i))})`; ell(g, 740 + i * 34, 820, 11, 11); g.fill(); }); }
    bub("nah i'm good lol", 810, 820, true, ease.back(prog(T, 46.8, 47.1)));
    if (T > 47.4) text(g, 'Delivered', 760, 890, { size: 24, color: '#8a84a0', weight: 800 });
  }],
  // 11 — "I'm sitting here, crying in my prom dress": alone at a table at prom
  [48.00, 52.00, 1700, (g, T) => {
    const p = pulse(T, 5), b = beatIndex(T);
    camera(g, { z: punch(T, 48.0, 0.08) * lerp(1.0, 1.12, ease.inOut(prog(T, 48, 52))), x: 540, y: 1180 }, () => {
      blurred(g, 6, o => { promHall(o, T); [['P1', 180], ['HER', 300], ['P3', 760], ['P2', 880]].forEach(([id, x], i) => person(o, { c: id, x, y: 1420, s: 0.7, t: T, expr: 'laugh', pose: (b + i) % 2 ? 'cheer' : 'wave', bob: -p * 12, noQA: true })); });
      g.fillStyle = '#f4eef8'; ell(g, 540, 1560, 330, 60); g.fill(); g.fillStyle = '#e0d8ea'; g.fillRect(230, 1560, 620, 260); g.fillStyle = '#c8bcd8'; ell(g, 540, 1820, 310, 40); g.fill();
      person(g, { c: 'YOU', x: 540, y: 1980, s: 1.25, t: T, expr: 'hurt', lookY: 0.5, pose: 'idle', z: 0.9, id: 'you' });
      bowtie(g, 544, 1980 - 470 * 1.25, 1.25);
      tears(g, 540, 1980, 1.25, T, ease.out(prog(T, 48.6, 49.6)));
      g.fillStyle = '#f4eef8'; ell(g, 540, 1560, 330, 60); g.fill(); g.fillStyle = '#e0d8ea'; g.fillRect(230, 1560, 620, 360);
      g.fillStyle = '#ff6fb5'; ell(g, 360, 1540, 34, 22); g.fill(); g.fillStyle = '#8fd0ff'; rr(g, 690, 1470, 40, 80, 8); g.fill();
      text(g, 'TABLE 12', 540, 1640, { size: 30, color: '#9a8cb0', weight: 800 });
    });
  }],
  // 12 — "I'd be the Prom Queen if crying was a contest": crown drops on you, spotlight, tears
  [52.00, 54.00, 1700, (g, T) => {
    camera(g, { z: punch(T, 52.0, 0.1) * lerp(1.0, 1.08, prog(T, 52, 54)), x: 540, y: 1000 }, () => {
      g.fillStyle = '#100820'; g.fillRect(-200, -200, W + 400, H + 400); sparkles(g, T, 50, 9, 0.7);
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = linGrad(g, 0, -100, 0, 1900, ['rgba(255,220,255,.45)', 'rgba(255,220,255,.05)']); poly(g, [[470, -100], [610, -100], [900, 1900], [180, 1900]]); g.fill(); g.restore();
      person(g, { c: 'YOU', x: 540, y: 2200, s: 2.2, t: T, expr: 'hurt', z: 1.2, id: 'you' });
      tears(g, 540, 2200, 2.2, T, 1);
      const ck = ease.out(prog(T, 52.1, 52.6)); crown(g, 540, lerp(-200, 2200 - 628 * 2.2, ck), 1.2, 1);
      const sk = ease.back(prog(T, 52.7, 53.0)); if (sk > 0) { g.save(); g.translate(540, 1520); g.rotate(-0.35); g.scale(sk, sk); g.fillStyle = '#ff5ea8'; rr(g, -330, -44, 660, 88, 10); g.fill(); text(g, 'CRYING CHAMPION', 0, 2, { size: 50, color: '#fff' }); g.restore(); }
    });
  }],
  // 13 — end card
  [54.00, 56.00, 1640, (g, T) => {
    camera(g, { z: punch(T, 54.0) * lerp(1.0, 1.04, prog(T, 54, 56)), x: 540, y: 960 }, () => {
      blurred(g, 16, o => promHall(o, T)); bokeh(g, T, 8, 18, { a: 0.12, r0: 30, r1: 90 });
      person(g, { c: 'YOU', x: 540, y: 2150, s: 2.2, t: T, expr: 'smile', z: 1.2, id: 'you' });
    });
    const k = ease.back(prog(T, 54.05, 54.4));
    if (k > 0) { g.save(); g.translate(540, 360); g.scale(k, k); g.fillStyle = 'rgba(12,8,26,.72)'; rr(g, -420, -120, 840, 240, 40); g.fill(); text(g, 'WHICH SONG SHOULD', 0, -38, { size: 56 }); text(g, 'I DO NEXT?', 0, 32, { size: 64, color: PAL.yellow }); g.restore(); const bb = Math.abs(Math.sin(T * 5)) * 18; text(g, '↓', 900, 1720 + bb, { size: 110, color: PAL.yellow, shadow: 'rgba(0,0,0,.6)' }); text(g, 'COMMENT', 900, 1620, { size: 34, weight: 800 }); }
    const f = prog(T, 55.5, 56.0); if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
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
