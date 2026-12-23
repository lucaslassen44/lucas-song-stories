// promqueen.js — "Prom Queen" (Beach Bunny). Clip starts on "Shut up, count your calories" at 0:00.
// Lines: 4 mom jeans / 8 wish I was like you / 10 blondie / 14 try harder / 18 expectations / 20 quick-curl barbie / 24 prom queen /
// 28 more pretty / 30 will he like me / 34 dissect / 38 defect / 40 breathe / 44 plastic wrap / 48 try harder / 52 standards /
// 54 barbie / 58 prom queen / 60 if I'm pretty / 68 beauty makes boys happy / 74–86 (dark verse) / 86 teach me how to be okay /
// 90 downplay emotions / 94 beauty is vain / 98 certain way / 106 I wanna be okay.
import { W, H, S, CAP, clamp, lerp, prog, ease, rr, ell, poly, linGrad, radGrad, glow, rgba, text, captions, camera, blurred, pulse, beatIndex, rng, qaBox } from '../engine/core.js';
import { person, CAST } from '../engine/character.js';
import { PAL, neon, bokeh, skyline, stringLights } from './sets.js';
import { rain, bedroom, msgBubble, heart, sunrise, rooftop, thought, finish } from './brightside2.js';

S.beat0 = 0.28; S.period = 60 / 143.6;
const MAYA = { skin: '#b9825a', hair: 'long', hairCol: '#1e1418', eye: '#3a2418', top: 'sweater', topCol: '#9b6bd6', pants: '#5a7ab0', shoes: '#f2ede6', female: true };
const BLONDE = { skin: '#f6d7bf', hair: 'long', hairCol: '#f0d27a', eye: '#3f7ac0', top: 'tee', topCol: '#ff8ab8', pants: '#2b2b45', shoes: '#fff', female: true };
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
function room(g, T, dark = 0) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#f2d6e2', '#e8c4d6', '#d8b0c6']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = 'rgba(255,255,255,.25)'; for (let i = -2; i < 14; i++) g.fillRect(i * 90, -400, 30, 1700);
  g.fillStyle = '#b88aa4'; g.fillRect(-400, 1280, W + 800, 900); g.fillStyle = '#c99ab4'; g.fillRect(-400, 1280, W + 800, 20);
  if (dark > 0) { g.fillStyle = `rgba(14,10,40,${0.78 * dark})`; g.fillRect(-400, -400, W + 800, H + 800); }
}
// big standing mirror with a reflection of MAYA; notes[] = sticky notes, marks = 0..1 red marker circles
function mirror(g, T, o) {
  const x = 540, y = 960, w = 640, h = 1080;
  g.fillStyle = '#f4ead8'; rr(g, x - w / 2 - 26, y - h / 2 - 26, w + 52, h + 52, 40); g.fill();
  g.save(); rr(g, x - w / 2, y - h / 2, w, h, 26); g.clip();
  g.fillStyle = linGrad(g, 0, y - h / 2, 0, y + h / 2, ['#c8d4ea', '#9aa8c8']); g.fillRect(x - w / 2, y - h / 2, w, h);
  person(g, { c: MAYA, x, y: y + 1060, s: 2.3, t: T, expr: o.expr || 'sad', noQA: true, noShadow: true });
  if (o.tears) tears(g, x, y + 1060, 2.3, T, o.tears);
  const head = y + 1060 - 530 * 2.3;
  const marks = o.marks || 0; g.strokeStyle = '#e8243c'; g.lineWidth = 9; g.lineCap = 'round';
  [[x - 52, head - 8, 44, 34], [x + 52, head - 8, 44, 34], [x, head + 110, 70, 34], [x + 0, head - 120, 140, 56], [x - 210, head + 520, 90, 120], [x + 210, head + 520, 90, 120]].forEach(([cx, cy, rx, ry], i) => {
    const k = clamp(marks * 6 - i); if (k <= 0) return; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0.1, 0, Math.PI * 2 * k); g.stroke();
    if (k >= 1) { g.beginPath(); g.moveTo(cx + rx * 0.8, cy - ry * 0.8); g.lineTo(cx + rx + 30, cy - ry - 30); g.stroke(); text(g, ['?', 'X', 'FIX', 'NO', '?', '-'][i], cx + rx + 50, cy - ry - 46, { size: 40, color: '#e8243c' }); }
  });
  g.fillStyle = 'rgba(255,255,255,.18)'; poly(g, [[x - w / 2 + 60, y - h / 2], [x - w / 2 + 200, y - h / 2], [x - w / 2 + 20, y + h / 2], [x - w / 2, y + h / 2], [x - w / 2, y]]); g.fill();
  g.restore();
  (o.notes || []).forEach(([s, nx, ny, r, k, col]) => { if (k <= 0) return; g.save(); g.translate(nx, ny); g.rotate(r); g.scale(k, k); g.fillStyle = 'rgba(0,0,0,.2)'; rr(g, -96, -76, 200, 160, 4); g.fill(); g.fillStyle = col || '#fff27a'; rr(g, -100, -80, 200, 160, 4); g.fill(); s.split('\n').forEach((ln, i, a) => text(g, ln, 0, (i - (a.length - 1) / 2) * 38, { size: 30, color: '#3a3040', weight: 800 })); g.restore(); });
  if (o.write > 0) { g.save(); g.beginPath(); g.rect(x - 300, y + 230, 600 * o.write, 240); g.clip(); text(g, "YOU'RE", x, y + 290, { size: 86, color: '#ff4f8a', shadow: 'rgba(255,79,138,.5)' }); text(g, 'ENOUGH', x, y + 400, { size: 110, color: '#ff4f8a', shadow: 'rgba(255,79,138,.5)' }); g.restore(); }
}
function hallway(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#f0e6f0', '#e0d4e4']); g.fillRect(-400, -400, W + 800, H + 800);
  for (let i = -2; i < 12; i++) { const x = i * 110; g.fillStyle = i % 2 ? '#e07aa8' : '#e888b4'; g.fillRect(x, 640, 104, 640); g.fillStyle = 'rgba(0,0,0,.15)'; for (let k = 0; k < 4; k++) g.fillRect(x + 20, 690 + k * 14, 60, 6); g.fillStyle = '#d8d0e0'; g.fillRect(x + 80, 940, 10, 40); }
  g.fillStyle = '#c4b0c8'; g.fillRect(-400, 1280, W + 800, 900); g.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 8; i++) g.fillRect(i * 160 - 40, 1290, 4, 900);
}
function dollBox(g, T, x, y, k, c, label) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#ff4f9a'; rr(g, -260, -560, 520, 1120, 30); g.fill(); g.fillStyle = '#ff8ac0'; rr(g, -230, -440, 460, 900, 20); g.fill();
  g.save(); rr(g, -230, -440, 460, 900, 20); g.clip(); g.fillStyle = '#ffd6e8'; g.fillRect(-230, -440, 460, 900); person(g, { c, x: 0, y: 440, s: 1.45, t: T, expr: 'smile', pose: 'hips', noQA: true, noShadow: true }); g.fillStyle = 'rgba(255,255,255,.25)'; poly(g, [[-230, -440], [-120, -440], [-230, 100]]); g.fill(); g.restore();
  text(g, label, 0, -500, { size: 60, color: '#fff' }); text(g, '★ PERFECT ★', 0, 500, { size: 40, color: '#fff' });
  g.restore();
}
function crown(g, x, y, s, k) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * k, s * k);
  glow(g, 0, -20, 120, '#ffd25c', 0.5); g.fillStyle = '#ffd25c'; poly(g, [[-80, 30], [-90, -60], [-45, -10], [0, -80], [45, -10], [90, -60], [80, 30]]); g.fill();
  g.fillStyle = '#e0a020'; g.fillRect(-80, 14, 160, 18); ['#ff4f8a', '#5ac8ff', '#ff4f8a'].forEach((c, i) => { g.fillStyle = c; ell(g, -45 + i * 45, 0, 10, 10); g.fill(); });
  g.restore();
}
function stage(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a0e30', '#2c1650', '#1a0c2c']); g.fillRect(-400, -400, W + 800, H + 800);
  const cols = ['#ff7ab8', '#ffd25c', '#8fd0ff', '#c99bff']; for (let i = 0; i < 26; i++) { const a = Math.PI * (i / 25), x = 540 - Math.cos(a) * 500, y = 900 - Math.sin(a) * 480; g.fillStyle = cols[i % 4]; ell(g, x, y, 44, 50); g.fill(); }
  g.fillStyle = '#ff5ea8'; rr(g, 250, 330, 580, 110, 16); g.fill(); text(g, 'PROM 2026', 540, 386, { size: 72, color: '#fff' });
  stringLights(g, T, -60, 1140, 160, 80, 22, 3, 0.9);
  g.fillStyle = '#4a2a5a'; g.fillRect(-400, 1060, W + 800, 40); g.fillStyle = '#3a2048'; g.fillRect(-400, 1100, W + 800, 160);
  g.fillStyle = '#24123a'; g.fillRect(-400, 1260, W + 800, 900);
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = linGrad(g, 0, -100, 0, 1080, ['rgba(255,240,200,.45)', 'rgba(255,240,200,.06)']); poly(g, [[480, -100], [600, -100], [720, 1080], [360, 1080]]); g.fill(); g.restore();
}
function phone(g, x, y, s, draw) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#0c0a12'; rr(g, -330, -680, 660, 1360, 70); g.fill(); g.fillStyle = '#f4f2f8'; rr(g, -306, -656, 612, 1312, 54); g.fill(); g.save(); rr(g, -306, -656, 612, 1312, 54); g.clip(); draw(); g.restore(); g.restore(); }

// ---------------------------------------------------------------- shots
const SHOTS = [
  // 0 — hook: MAYA at the mirror, sticky notes cover it
  [0.0, 4.90, 1720, (g, T) => {
    camera(g, { z: lerp(1.0, 1.06, prog(T, 0, 4.9)), x: 540, y: 960 }, () => {
      room(g, T, 0.3);
      mirror(g, T, { expr: 'sad', notes: [['count your\ncalories', 330, 560, -0.12, ease.back(prog(T, 0.2, 0.5))], ['ugly', 760, 640, 0.1, ease.back(prog(T, 1.3, 1.6)), '#ffb3d0'], ['try\nharder', 380, 1260, 0.08, ease.back(prog(T, 2.4, 2.7)), '#b8f0ff'], ['not enough', 720, 1180, -0.06, ease.back(prog(T, 3.4, 3.7))]] });
    });
  }],
  // 1 — "imagine it's your best friend": selfie with YOU, both laughing
  [4.90, 8.00, 1680, (g, T) => {
    const p = pulse(T, 6);
    camera(g, { z: punch(T, 4.9) * lerp(1.0, 1.05, prog(T, 4.9, 8)), x: 540, y: 1050 }, () => {
      hallway(g, T);
      person(g, { c: 'YOU', x: 380, y: 1720, s: 1.05, t: T, expr: 'laugh', pose: 'phone', phone: true, facing: 0.3, bob: -p * 6, z: 0.8, id: 'you' });
      person(g, { c: MAYA, x: 650, y: 1720, s: 1.0, t: T, expr: 'laugh', pose: 'wave', facing: -0.3, bob: -p * 8, z: 0.8, id: 'maya' });
    });
    const fk = prog(T, 6.8, 7.15); if (fk > 0 && fk < 1) { g.fillStyle = `rgba(255,255,255,${1 - fk})`; g.fillRect(0, 0, W, H); }
  }],
  // 2 — "wish I was like you, blue-eyed blondie, perfect body": the blonde walks past, hearts follow her
  [8.00, 14.00, 1700, (g, T) => {
    const k = prog(T, 8.1, 13.6);
    camera(g, { z: punch(T, 8.0) * lerp(1.0, 1.05, prog(T, 8, 14)), x: 540, y: 1050 }, () => {
      hallway(g, T);
      person(g, { c: 'P3', x: 160, y: 1500, s: 0.8, t: T, expr: 'happy', facing: 0.6, lookX: 1, z: 0.5, id: 'p3' });
      person(g, { c: BLONDE, x: lerp(-100, 1180, k), y: 1660, s: 0.95, t: T, walk: walkPh(T), expr: 'smile', facing: 0.5, z: 0.65, id: 'blonde' });
      person(g, { c: MAYA, x: 820, y: 1780, s: 1.05, t: T, expr: 'sad', facing: -0.4, lookX: lerp(-1, 1, k), z: 0.9, id: 'maya' });
    });
    g.save(); const r = rng(5); for (let i = 0; i < 10; i++) { const st = 8.4 + i * 0.5, kk = prog(T, st, st + 1.2); if (kk <= 0 || kk >= 1) continue; g.globalAlpha = Math.sin(kk * Math.PI); heart(g, lerp(-100, 1180, prog(st, 8.1, 13.6)) + (r() - 0.5) * 120, 900 - kk * 260, 26, '#ff5e9a'); } g.restore();
    if (T > 11.2) text(g, 'mom jeans 😐', 820, 1840, { size: 34, color: '#5a4a6a', weight: 800 });
  }],
  // 3 — "maybe I should try harder": outfit changes on every beat in front of the mirror
  [14.00, 20.00, 1720, (g, T) => {
    const b = beatIndex(T), tops = ['#9b6bd6', '#ff8ab8', '#5ac8ff', '#f4c232', '#5ab87a', '#e8434b'];
    camera(g, { z: punch(T, 14.0) * lerp(1.0, 1.08, prog(T, 14, 20)), x: 540, y: 1100 }, () => {
      room(g, T, 0);
      person(g, { c: { ...MAYA, topCol: tops[Math.floor(b / 2) % tops.length] }, x: 540, y: 1760, s: 1.15, t: T, expr: T > 18 ? 'sad' : 'tense', pose: Math.floor(b / 2) % 2 ? 'hips' : 'idle', z: 0.9, id: 'maya' });
      const r = rng(Math.floor(b / 2)); for (let i = 0; i < 3; i++) { const kk = ((T - S.beat0) / (2 * S.period)) % 1; g.save(); g.translate(540 + (i - 1) * 260 + kk * (i - 1) * 140, 640 - Math.sin(kk * Math.PI) * 260 + kk * 300); g.rotate(kk * 3 * (i - 1)); g.fillStyle = tops[(i + Math.floor(b / 2)) % tops.length]; rr(g, -70, -60, 140, 120, 30); g.fill(); g.restore(); }
    });
    msgBubble(g, 'lower your expectations', 540, 520, ease.back(prog(T, 18.0, 18.3)));
  }],
  // 4 — "I'm no quick-curl barbie": the doll box
  [20.00, 24.00, 1720, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#ffd0e6', '#ff9cc8']); g.fillRect(0, 0, W, H); bokeh(g, T, 4, 16, { a: 0.2, cols: ['#ffffff', '#ffd25c'] });
    dollBox(g, T, 540, 980, ease.back(prog(T, 20.05, 20.45)) * lerp(0.95, 1.0, prog(T, 20, 24)), BLONDE, 'QUICK-CURL');
  }],
  // 5 — "I was never cut out for prom queen": neon title
  [24.00, 28.00, 1600, (g, T) => {
    camera(g, { z: punch(T, 24.0, 0.12) * lerp(1.0, 1.05, prog(T, 24, 28)), x: 540, y: 960 }, () => {
      g.fillStyle = '#160a20'; g.fillRect(-200, -200, W + 400, H + 400);
      for (let row = 0; row < 60; row++) for (let i = -2; i < 14; i++) { const x = i * 96 + (row % 2) * 48, y = row * 34; g.fillStyle = (i * 7 + row * 3) % 5 === 0 ? '#26162c' : '#1f1226'; g.fillRect(x + 2, y + 2, 92, 30); }
      glow(g, 540, 820, 620, '#ff4f9a', 0.5);
      const t = T - 24, fl = t < 0.3 ? ([1, 0, 1, 0.3, 1, 0, 1][Math.floor(t / 0.045)] ?? 1) : (Math.sin(T * 43) > 0.97 ? 0.6 : 1);
      crown(g, 540, 600, 1.6, ease.back(prog(T, 24.1, 24.5)));
      neon(g, 'PROM QUEEN', 540, 840, 112, '#ff4f9a', fl, { ls: 6 });
      neon(g, 'BEACH BUNNY', 540, 1020, 60, PAL.yellow, prog(T, 25.0, 25.3), { ls: 8 });
    });
  }],
  // 6 — "if I get more pretty, do you think he will like me?": cafeteria crush, thought bubble
  [28.00, 34.00, 1720, (g, T) => {
    camera(g, { z: punch(T, 28.0) * lerp(1.0, 1.05, prog(T, 28, 34)), x: 540, y: 1050 }, () => {
      hallway(g, T);
      person(g, { c: 'HIM', x: 820, y: 1620, s: 0.9, t: T, expr: T > 31 ? 'laugh' : 'smile', facing: -0.5, lookX: -1, z: 0.6, id: 'him' });
      if (T > 30.8) person(g, { c: BLONDE, x: lerp(1200, 1010, ease.out(prog(T, 30.8, 31.8))), y: 1620, s: 0.88, t: T, walk: T < 31.8 ? walkPh(T) : null, expr: 'laugh', facing: -0.5, lookX: -1, z: 0.6, id: 'blonde' });
      person(g, { c: MAYA, x: 300, y: 1780, s: 1.05, t: T, expr: T > 31.5 ? 'hurt' : 'smile', facing: 0.5, lookX: 1, z: 0.9, id: 'maya' });
    });
    const tk = ease.back(prog(T, 28.4, 28.8)) * (1 - prog(T, 31.6, 31.9));
    if (tk > 0) { thought(g, 380, 560, 220, tk); [[300, 820, 22], [330, 900, 14]].forEach(([x, y, r]) => { g.fillStyle = `rgba(240,236,255,${0.95 * tk})`; ell(g, x, y, r, r); g.fill(); }); g.save(); g.beginPath(); g.ellipse(380, 560, 200, 150, 0, 0, Math.PI * 2); g.clip(); person(g, { c: { ...MAYA, topCol: '#ff8ab8' }, x: 300, y: 1000, s: 0.75, t: T, expr: 'happy', noQA: true, noShadow: true }); person(g, { c: 'HIM', x: 470, y: 1000, s: 0.75, t: T, expr: 'happy', facing: -0.4, noQA: true, noShadow: true }); heart(g, 385, 450, 30, '#ff4f8a'); g.restore(); }
  }],
  // 7 — "dissect my insecurities / defect, surgical project / hard to breathe": red marker on the mirror, walls close in
  [34.00, 44.00, 1760, (g, T) => {
    const close = ease.inOut(prog(T, 40, 44));
    camera(g, { z: punch(T, 34.0) * lerp(1.0, 1.22, ease.inOut(prog(T, 34, 44))), x: 540, y: 960 }, () => {
      room(g, T, 0.5 + close * 0.4);
      mirror(g, T, { expr: T > 38 ? 'hurt' : 'sad', marks: prog(T, 34.3, 39.5) });
    });
    if (close > 0) { const r = 1400 - close * 650; g.save(); g.fillStyle = 'rgba(6,4,14,.92)'; g.beginPath(); g.rect(0, 0, W, H); g.ellipse(540, 900, r * 0.72, r, 0, 0, Math.PI * 2, true); g.fill('evenodd'); g.restore(); }
  }],
  // 8 — "plastic wrap in my cheeks / maybe I should try harder": magazines bury her
  [44.00, 52.00, 1740, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#2a1230', '#3a1a44', '#1a0c22']); g.fillRect(0, 0, W, H);
    camera(g, { z: lerp(1.0, 1.1, prog(T, 44, 52)), x: 540, y: 960 }, () => {
      person(g, { c: MAYA, x: 540, y: 1600, s: 0.9, t: T, expr: 'hurt', pose: 'cover', z: 0.5, id: 'maya' });
      const words = ['PERFECT', 'FLAWLESS', 'SNATCHED', 'GLOW UP', 'SKINNY', 'NO FILTER', 'BEACH BODY', 'FLAWLESS'], cols = ['#ff4f8a', '#4a7ac0', '#d8a020', '#5ab87a', '#c99bff', '#e8434b', '#ff8a3a', '#3ab8c8'];
      words.forEach((w, i) => { const st = 44.2 + i * 0.9, k = ease.back(prog(T, st, st + 0.3)); if (k <= 0) return; const ang = i * 2.4, rad = 430 - i * 10; g.save(); g.translate(540 + Math.cos(ang) * rad, 1000 + Math.sin(ang) * rad * 0.9); g.rotate((i % 2 ? 1 : -1) * 0.15); g.scale(k, k); g.fillStyle = 'rgba(0,0,0,.3)'; rr(g, -144, -186, 300, 390, 8); g.fill(); g.fillStyle = cols[i]; rr(g, -150, -195, 300, 390, 8); g.fill(); g.save(); rr(g, -150, -195, 300, 390, 8); g.clip(); person(g, { c: BLONDE, x: 0, y: 470, s: 0.85, t: T, expr: 'smile', noQA: true, noShadow: true }); g.restore(); text(g, w, 0, -150, { size: w.length > 8 ? 38 : 48, color: '#fff', shadow: 'rgba(0,0,0,.5)' }); g.restore(); });
    });
  }],
  // 9 — "lower your beauty standards / never cut out for prom queen": prom night, the blonde is crowned
  [52.00, 60.00, 1720, (g, T) => {
    const p = pulse(T, 5);
    camera(g, { z: punch(T, 52.0) * lerp(1.0, 1.08, prog(T, 52, 60)), x: 540, y: 1150 }, () => {
      stage(g, T);
      person(g, { c: BLONDE, x: 540, y: 1080, s: 0.75, t: T, expr: 'happy', pose: T > 56 ? 'wave' : 'idle', z: 0.4, id: 'blonde' });
      crown(g, 540, lerp(-200, 1080 - 640 * 0.75, ease.out(prog(T, 55.4, 56.0))), 0.6, 1);
      const r = rng(4); for (let i = 0; i < 4; i++) { const x = 100 + i * 290; g.fillStyle = '#1a0f2a'; ell(g, x, 1420 - p * 10 * (i % 2), 36, 40); g.fill(); rr(g, x - 60, 1456 - p * 10 * (i % 2), 120, 200, 44); g.fill(); }
      person(g, { c: 'YOU', x: 380, y: 1900, s: 1.1, t: T, back: true, z: 1, id: 'you' });
      person(g, { c: MAYA, x: 680, y: 1900, s: 1.05, t: T, back: true, z: 1, id: 'maya' });
    });
  }],
  // 10 — "if I'm pretty, will you like me?": she posts, 3 likes, deletes (N3)
  [60.00, 68.00, 1760, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#160f26', '#241a3c']); g.fillRect(0, 0, W, H);
    const del = ease.inOut(prog(T, 65.6, 66.3));
    phone(g, 540, 960, 1, () => {
      text(g, 'new post', -170, -590, { size: 36, color: '#1a1424' });
      g.save(); g.translate(0, -120); g.globalAlpha = 1 - del; g.scale(1 - del * 0.3, 1 - del * 0.3);
      g.fillStyle = '#ffd6e8'; rr(g, -270, -330, 540, 620, 24); g.fill(); g.save(); rr(g, -270, -330, 540, 620, 24); g.clip(); person(g, { c: MAYA, x: 0, y: 780, s: 1.5, t: T, expr: 'smile', noQA: true, noShadow: true }); g.restore();
      heart(g, -230, 350, 24, '#ff4f8a'); text(g, `${Math.min(3, Math.max(0, Math.floor((T - 61) * 1.2)))} likes`, -110, 352, { size: 34, color: '#1a1424' });
      g.restore();
      if (T > 64.2 && T < 65.6) { const k = ease.back(prog(T, 64.2, 64.5)); g.save(); g.scale(k, k); g.fillStyle = '#fff'; rr(g, -250, 100, 500, 220, 26); g.fill(); g.strokeStyle = '#ddd'; g.lineWidth = 2; rr(g, -250, 100, 500, 220, 26); g.stroke(); text(g, 'Delete post?', 0, 160, { size: 40, color: '#1a1424' }); text(g, 'Delete', 0, 260, { size: 38, color: '#e8243c' }); g.restore(); }
      if (T > 66.3) text(g, 'post deleted', 0, -100, { size: 36, color: '#8a84a0', weight: 800 });
    });
  }],
  // 11 — "they say beauty makes boys happy": a feed of filtered faces scrolls past
  [68.00, 74.00, 1760, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#120e1e', '#1e1830']); g.fillRect(0, 0, W, H);
    phone(g, 540, 960, 1, () => {
      const off = (T - 68) * 420;
      for (let i = 0; i < 12; i++) { const y = -560 + i * 440 - off; if (y < -1100 || y > 900) continue; g.fillStyle = ['#ffd6e8', '#d6e8ff', '#fff0c8'][i % 3]; rr(g, -280, y, 560, 400, 24); g.fill(); g.save(); rr(g, -280, y, 560, 400, 24); g.clip(); person(g, { c: { ...BLONDE, hairCol: ['#f0d27a', '#3a2418', '#c9733a'][i % 3], topCol: ['#ff8ab8', '#5ac8ff', '#c99bff'][i % 3] }, x: 0, y: y + 890, s: 1.4, t: T, expr: 'smile', noQA: true, noShadow: true }); g.restore(); g.fillStyle = 'rgba(0,0,0,.45)'; rr(g, -260, y + 330, 230, 54, 27); g.fill(); heart(g, -225, y + 357, 14, '#ff4f8a'); text(g, `${(i * 37 + 12) % 90 + 10}.${i % 10}k`, -120, y + 358, { size: 28, color: '#fff', weight: 800 }); }
    });
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 540, 960, 700, '#9fd8ff', 0.15); g.restore();
  }],
  // 12 — the dark verse (74–86): alone in a dark room, the voice in her head circles her
  [74.00, 86.00, 1760, (g, T) => {
    camera(g, { z: lerp(1.0, 1.15, ease.inOut(prog(T, 74, 86))), x: 540, y: 1100 }, () => {
      room(g, T, 1);
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 540, 1300, 360, '#7a8aff', 0.22); g.restore();
      person(g, { c: MAYA, x: 540, y: 1760, s: 1.1, t: T, expr: 'hurt', pose: 'head', z: 0.9, id: 'maya' });
      tears(g, 540, 1760, 1.1, T, ease.out(prog(T, 78, 79.5)));
      const words = ['not enough', 'fix it', 'try harder', 'ugly', 'eat less', 'nobody likes you', 'smaller', 'not pretty'];
      words.forEach((w, i) => { const a = T * 0.5 + i / words.length * Math.PI * 2, k = clamp((T - 74.3 - i * 0.6) / 0.6); if (k <= 0) return; g.save(); g.globalAlpha = k * (0.55 + 0.35 * Math.sin(T * 2 + i)); text(g, w, 540 + Math.cos(a) * 290, 1150 + Math.sin(a) * 520, { size: 40, color: '#ff6f8f', weight: 900 }); g.restore(); });
    });
  }],
  // 13 — "teach me how to be okay / I don't wanna downplay my emotions": YOU shows up
  [86.00, 94.00, 1720, (g, T) => {
    const k = prog(T, 86.1, 88.6), light = ease.inOut(prog(T, 86.0, 87.0));
    camera(g, { z: punch(T, 86.0) * lerp(1.05, 1.0, ease.inOut(prog(T, 86, 94))), x: 540, y: 1100 }, () => {
      room(g, T, 1 - light * 0.55);
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,220,160,${0.22 * light})`; poly(g, [[-200, 0], [120, 0], [700, 2000], [-200, 2000]]); g.fill(); g.restore();
      person(g, { c: MAYA, x: 640, y: 1760, s: 1.1, t: T, expr: T > 89.5 ? 'hurt' : 'sad', pose: T < 88.6 ? 'head' : 'idle', facing: -0.4, lookX: -1, z: 0.9, id: 'maya' });
      tears(g, 640, 1760, 1.1, T, T > 89.5 ? 1 : 0.5);
      person(g, { c: 'YOU', x: lerp(-150, 330, ease.out(k)), y: 1760, s: 1.12, t: T, walk: k < 0.98 ? walkPh(T) : null, expr: 'sad', facing: 0.4, lookX: 1, pose: T > 89.0 ? 'tapR' : 'idle', z: 0.9, id: 'you' });
    });
    if (T > 90.0) msgBubble(g, "i'm here. talk to me.", 400, 620, ease.back(prog(T, 90.0, 90.3)));
  }],
  // 14 — "they say beauty is vain / only happy if you look a certain way": she tears the notes off, writes YOU'RE ENOUGH (N4)
  [94.00, 104.00, 1720, (g, T) => {
    camera(g, { z: punch(T, 94.0) * lerp(1.0, 1.06, prog(T, 94, 104)), x: 540, y: 960 }, () => {
      room(g, T, 0.25 - prog(T, 94, 104) * 0.25);
      const off = (t0) => 1 - ease.in(prog(T, t0, t0 + 0.35));
      mirror(g, T, { expr: T > 99 ? 'smile' : 'sad', notes: [['count your\ncalories', 330, 560 + (1 - off(95.0)) * 900, -0.12, off(95.0) > 0 ? 1 : 0], ['ugly', 760, 640 + (1 - off(95.8)) * 900, 0.1, off(95.8) > 0 ? 1 : 0, '#ffb3d0'], ['try\nharder', 380, 1260 + (1 - off(96.6)) * 900, 0.08, off(96.6) > 0 ? 1 : 0, '#b8f0ff'], ['not enough', 720, 1180 + (1 - off(97.4)) * 900, -0.06, off(97.4) > 0 ? 1 : 0]], write: ease.inOut(prog(T, 98.2, 99.8)) });
    });
  }],
  // 15 — "I wanna be okay": rooftop sunrise, both of them, arms up
  [104.00, 108.30, 1700, (g, T) => {
    const sk = ease.inOut(prog(T, 104, 108));
    camera(g, { z: punch(T, 104.0) * lerp(1.1, 1.0, sk), x: 540, y: 1050 }, () => {
      sunrise(g, T, 0.4 + sk * 0.6);
      person(g, { c: 'YOU', x: 380, y: 1620, s: 1.0, t: T, expr: 'happy', pose: T > 105.5 ? 'cheer' : 'idle', facing: 0.3, z: 0.9, id: 'you' });
      person(g, { c: MAYA, x: 690, y: 1620, s: 0.98, t: T, expr: T > 105 ? 'laugh' : 'smile', pose: T > 105.2 ? 'cheer' : 'idle', facing: -0.3, z: 0.9, id: 'maya' });
    });
  }],
  // 16 — end card
  [108.30, 111.00, 1640, (g, T) => {
    camera(g, { z: punch(T, 108.3) * lerp(1.0, 1.04, prog(T, 108.3, 111)), x: 540, y: 960 }, () => {
      blurred(g, 16, o => sunrise(o, T, 1)); bokeh(g, T, 8, 18, { a: 0.12, r0: 30, r1: 90 });
      person(g, { c: 'YOU', x: 540, y: 2150, s: 2.2, t: T, expr: 'smile', z: 1.2, id: 'you' });
    });
    const k = ease.back(prog(T, 108.35, 108.7));
    if (k > 0) { g.save(); g.translate(540, 360); g.scale(k, k); g.fillStyle = 'rgba(12,8,26,.72)'; rr(g, -420, -120, 840, 240, 40); g.fill(); text(g, 'WHICH SONG SHOULD', 0, -38, { size: 56 }); text(g, 'I DO NEXT?', 0, 32, { size: 64, color: PAL.yellow }); g.restore(); const bb = Math.abs(Math.sin(T * 5)) * 18; text(g, '↓', 900, 1720 + bb, { size: 110, color: PAL.yellow, shadow: 'rgba(0,0,0,.6)' }); text(g, 'COMMENT', 900, 1620, { size: 34, weight: 800 }); }
    const f = prog(T, 110.4, 111.0); if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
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
