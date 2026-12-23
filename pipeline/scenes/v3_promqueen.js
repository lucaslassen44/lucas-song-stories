// v3_promqueen.js — "Prom Queen" v3: one continuous story about your best friend Maya (quiet lately → deleting photos → prom night → the steps → the note that stays).
import { runShots, punch, walkPh, walkTo, tears, speech, crown, sparkles, cameraFlash, hallway, promHall, roundTable, mirrorFrame, bedroom2, stage, crowdHeads, phoneTyping, dust, endCard, MAYA, BLONDE,
  person, CAST, PAL, neon, bokeh, skyline, stringLights, camera, blurred, text, rr, ell, poly, linGrad, glow, rgba, clamp, lerp, prog, ease, pulse, beatIndex, rng, qaBox, W, H, S } from './kit.js';
import { heart } from './brightside2.js';

S.beat0 = 0.28; S.period = 60 / 143.6;
const MAYA_D = { ...MAYA, top: 'tee', topCol: '#9b6bd6', dress: '#9b6bd6', pants: MAYA.skin, shoes: '#c9b0ff' };
const BLONDE_D = { ...BLONDE, dress: '#ff8ab8', pants: BLONDE.skin };
const NOTES = [['smaller', -0.12, '#fff27a'], ['fix it', 0.1, '#ffb3d1'], ['not\nenough', -0.06, '#b8f0c8'], ['try\nharder', 0.14, '#fff27a'], ['no\ndessert', -0.1, '#b3dcff'], ['be\nprettier', 0.06, '#ffb3d1']];
const NOTE_POS = [[300, 520], [780, 500], [260, 900], [820, 880], [330, 1280], [760, 1300]];

function note(g, s, x, y, r, k, col, big) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(k * (big || 1), k * (big || 1));
  g.fillStyle = 'rgba(0,0,0,.22)'; rr(g, -96, -76, 200, 160, 4); g.fill(); g.fillStyle = col; rr(g, -100, -80, 200, 160, 4); g.fill();
  s.split('\n').forEach((ln, i, a) => text(g, ln, 0, (i - (a.length - 1) / 2) * 38, { size: 32, color: '#3a3040', weight: 800 })); g.restore();
}
function pinkRoom(g, T, day = 1) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, day ? ['#f6dbe6', '#ecc8d8', '#dcb4c8'] : ['#2a1c34', '#24182e', '#1a1224']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = day ? 'rgba(255,255,255,.25)' : 'rgba(255,255,255,.04)'; for (let i = -4; i < 14; i++) g.fillRect(i * 90, -400, 30, 1700);
  g.fillStyle = day ? '#c49ab0' : '#1a1222'; g.fillRect(-400, 1300, W + 800, 900);
}
// big mirror with Maya's reflection; noteK[i] = 0..1 how "on" each note is; fly[i] = 0..1 note torn off
function bigMirror(g, T, o) {
  const x = 540, y = 920, w = 700, h = 1100;
  mirrorFrame(g, x, y, w, h, () => { person(g, { c: MAYA, x, y: y + 1060, s: 2.3, t: T, expr: o.expr || 'sad', noQA: true, noShadow: true }); if (o.tears) tears(g, x, y + 1060, 2.3, T, o.tears); });
  NOTES.forEach(([s, r, col], i) => {
    const [nx, ny] = NOTE_POS[i], f = o.fly ? o.fly[i] || 0 : 0, k = o.noteK ? o.noteK[i] : 1;
    if (f >= 1) return; note(g, s, nx + f * (nx < 540 ? -700 : 700), ny - f * 300 + f * f * 900, r + f * 4 * (nx < 540 ? -1 : 1), k, col);
  });
  if (o.keep > 0) note(g, "you're\nenough ♥", 540, 1300, -0.04, ease.back(clamp(o.keep)), '#ff9ac4', o.keepBig || 1);
}
// front steps of the school at night
function steps(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0c0b26', '#1c1844', '#2a1f4e']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#fff6dd'; ell(g, 860, 260, 46, 46); g.fill(); glow(g, 860, 260, 180, '#fff0c0', 0.25);
  g.fillStyle = '#3a3054'; g.fillRect(-400, 300, W + 800, 900); for (let i = -2; i < 8; i++) { g.fillStyle = '#463a66'; g.fillRect(i * 220 + 40, 300, 70, 900); }
  g.fillStyle = '#2a2240'; rr(g, 380, 560, 320, 560, 10); g.fill(); g.fillStyle = '#ffcf7a'; rr(g, 400, 580, 130, 540, 6); g.fill(); rr(g, 550, 580, 130, 540, 6); g.fill();
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 540, 800, 340, '#ffb86b', 0.35); g.restore();
  text(g, 'PROM NIGHT ♥', 540, 500, { size: 46, color: '#ff8ac0', shadow: 'rgba(255,90,160,.8)' });
  for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#5a5070' : '#64597c'; g.fillRect(-400, 1180 + i * 90, W + 800, 90); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-400, 1180 + i * 90 + 80, W + 800, 10); }
  g.fillStyle = '#1e1832'; g.fillRect(-400, 1540, W + 800, 900);
}
const stepFront = (g, y) => { g.fillStyle = '#5a5070'; g.fillRect(-400, y, W + 800, 2000); g.fillStyle = '#6c6188'; g.fillRect(-400, y, W + 800, 22); };
const polaroid = (g, T, x, y, r, k, cap, draw) => { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k); g.fillStyle = 'rgba(0,0,0,.4)'; rr(g, -330, -390, 680, 800, 10); g.fill(); g.fillStyle = '#fbf8f0'; rr(g, -340, -400, 680, 800, 10); g.fill(); g.save(); rr(g, -300, -360, 600, 600, 6); g.clip(); draw(); g.restore(); text(g, cap, 0, 320, { size: 40, color: '#3a3040', weight: 800 }); g.restore(); };

const SHOTS = [
  // A — hook: the mirror covered in sticky notes
  [0.0, 5.32, 1700, (g, T) => {
    camera(g, { z: lerp(1.0, 1.12, ease.inOut(prog(T, 0, 5.3))), x: 540, y: lerp(980, 880, prog(T, 0, 5.3)) }, () => {
      pinkRoom(g, T, 0);
      bigMirror(g, T, { noteK: NOTES.map((_, i) => ease.back(prog(T, 0.3 + i * 0.55, 0.6 + i * 0.55))) });
    });
  }, 'cut'],
  // B — "imagine she's your best friend": polaroid + title
  [5.32, 7.74, 1700, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#3a1e34', '#2a1426']); g.fillRect(-200, -200, W + 400, H + 400); dust(g, T, 30);
    polaroid(g, T, 540, 820, -0.05 + Math.sin(T) * 0.01, ease.back(prog(T, 5.35, 5.8)), 'me + maya 4ever', () => { g.fillStyle = '#ffd0e0'; g.fillRect(-300, -360, 600, 600); person(g, { c: 'YOU', x: -110, y: 520, s: 1.0, t: T, expr: 'laugh', pose: 'laugh', noQA: true }); person(g, { c: MAYA, x: 130, y: 520, s: 0.96, t: T, expr: 'laugh', pose: 'cheer', noQA: true }); });
    neon(g, 'PROM QUEEN', 540, 1420, 110, '#ff6fb5', prog(T, 5.9, 6.2), { ls: 6 }); neon(g, 'BEACH BUNNY', 540, 1540, 50, PAL.yellow, prog(T, 6.2, 6.5), { ls: 8 });
  }, 'cut'],
  // C — hallway: Maya cracking you up... then going quiet
  [7.74, 12.6, 1700, (g, T) => {
    const quiet = T > 10.4;
    camera(g, { z: punch(T, 7.74) * lerp(1.0, quiet ? 1.12 : 1.05, ease.inOut(prog(T, 7.8, 12.5))), x: lerp(540, 680, ease.inOut(prog(T, 10.4, 12.0))), y: 1150 }, () => {
      hallway(g, T, { locker: '#c86a9a', locker2: '#d27aa6' });
      person(g, { c: 'YOU', x: 360, y: 1720, s: 1.02, t: T, expr: quiet ? 'neutral' : 'laugh', pose: quiet ? 'pockets' : 'laugh', facing: 0.6, lookX: 1, z: 0.9, id: 'you' });
      person(g, { c: MAYA, x: 720, y: 1720, s: 0.98, t: T, expr: quiet ? 'sad' : 'happy', pose: quiet ? 'phone' : ['cheer', 'wave'][beatIndex(T) % 2], phone: quiet, lookY: quiet ? 0.7 : 0, facing: quiet ? 0 : -0.5, lookX: quiet ? 0 : -1, talk: !quiet, z: 0.9, id: 'maya' });
    });
    speech(g, 'and then he FELL 😭', 700, 640, ease.back(prog(T, 8.0, 8.3)) * (1 - prog(T, 10.0, 10.2)), 720, 900);
    if (T > 8.6 && T < 10.3) text(g, 'HAHAHA', 300, 780 + Math.sin(T * 20) * 4, { size: 50, color: PAL.yellow, shadow: 'rgba(0,0,0,.5)' });
    if (T > 11.0) speech(g, 'you good?', 360, 700, ease.back(prog(T, 11.0, 11.3)), 380, 900);
  }],
  // D — the girl everyone talks about walks by; heads turn; Maya shrinks
  [12.6, 18.26, 1700, (g, T) => {
    const [bx, bw] = walkTo(T, 12.7, 17.6, 1300, -200);
    camera(g, { z: punch(T, 12.6) * 1.02, x: 540, y: 1150 }, () => {
      hallway(g, T, { locker: '#c86a9a', locker2: '#d27aa6' });
      [['P1', 120, 0], ['P2', 330, 1], ['P4', 960, 1]].forEach(([id, x, i]) => person(g, { c: id, x, y: 1420, s: 0.72, t: T, expr: 'smile', facing: bx < x ? -0.6 : 0.6, lookX: bx < x ? -1 : 1, pose: Math.abs(bx - x) < 240 ? 'wave' : 'idle', z: 0.3, id: 'bg' + i + id }));
      person(g, { c: BLONDE, x: bx, y: 1560, s: 0.86, t: T, walk: bw ? walkPh(T) : null, facing: -0.7, expr: 'smile', pose: 'phone', phone: true, keepArms: false, z: 0.55, id: 'blonde' });
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, bx, 1560 - 300, 240, '#ffd6ea', 0.35); g.restore();
      person(g, { c: 'YOU', x: 170, y: 1860, s: 1.1, t: T, expr: 'neutral', facing: 0.7, lookX: 1, z: 1, id: 'you' });
      person(g, { c: MAYA, x: 890, y: 1860, s: 1.06, t: T, expr: T > 14.6 ? 'hurt' : 'sad', lookX: bx < 890 ? -1 : 0, lookY: T > 15.6 ? 0.7 : 0, pose: T > 15.6 ? 'clench' : 'idle', facing: -0.4, z: 1, id: 'maya' });
    });
    [13.6, 14.4, 15.4, 16.3].forEach((t0, i) => { const k = prog(T, t0, t0 + 1.2); if (k > 0 && k < 1) { g.save(); g.globalAlpha = Math.sin(k * Math.PI); heart(g, [200, 380, 900, 600][i], 900 - k * 200, 28, '#ff6f9f'); g.restore(); } });
    ['so pretty', 'perfect', 'goals'].forEach((s, i) => speech(g, s, [200, 420, 880][i], 640 + (i % 2) * 70, ease.back(prog(T, 13.8 + i * 0.8, 14.1 + i * 0.8)) * (1 - prog(T, 16.8, 17.0)) * 0.8));
  }],
  // E1 — Maya's gallery: deleting every photo she's in
  [18.26, 21.6, 1760, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a1028', '#2a1838']); g.fillRect(-200, -200, W + 400, H + 400);
    camera(g, { z: punch(T, 18.26) * lerp(1.0, 1.06, prog(T, 18.3, 21.6)), x: 540, y: 960 }, () => {
      g.fillStyle = '#0c0a12'; rr(g, 180, 200, 720, 1400, 80); g.fill(); g.fillStyle = '#f4f2f8'; rr(g, 204, 224, 672, 1352, 60); g.fill();
      g.save(); rr(g, 204, 224, 672, 1352, 60); g.clip();
      text(g, 'Photos', 260, 320, { size: 52, color: '#1a1424', align: 'left' });
      for (let i = 0; i < 12; i++) { const c = i % 3, r = Math.floor(i / 3), x = 230 + c * 212, y = 400 + r * 250; const del = prog(T, 18.8 + i * 0.22, 19.0 + i * 0.22); if (del >= 1) continue;
        g.save(); g.translate(x + 100, y + 115); g.scale(1 - del, 1 - del); g.fillStyle = ['#ffd0e0', '#d0e8ff', '#e8ffd0', '#fff0c0'][i % 4]; g.fillRect(-100, -115, 200, 230); g.beginPath(); g.rect(-100, -115, 200, 230); g.clip(); person(g, { c: MAYA, x: 0, y: 330, s: 0.5, t: T, expr: 'smile', still: true, noQA: true, noShadow: true }); if (i % 3 === 1) person(g, { c: 'YOU', x: 60, y: 340, s: 0.5, t: T, expr: 'laugh', still: true, noQA: true, noShadow: true }); g.restore(); }
      if (T > 19.1) { const k = ease.back(prog(T, 19.1, 19.3)); g.save(); g.translate(540, 1420); g.scale(k, k); g.fillStyle = 'rgba(20,16,30,.92)'; rr(g, -260, -70, 520, 140, 30); g.fill(); text(g, '🗑  Delete photo?', 0, 2, { size: 40, color: '#ff5a6e' }); g.restore(); }
      g.restore();
    });
  }],
  // E2 — you text her; she says she's fine
  [21.6, 24.68, 1760, (g, T) => {
    phoneTyping(g, T, { t0: 21.6, name: 'maya 💜', avatarCol: '#9b6bd6', msgs: [['u coming to lunch?', true, 21.9], ['not hungry', false, 22.6], ["i'm fine :)", false, 23.2]], typingAt: [22.1, 22.6], readAt: 22.3 });
  }],
  // F — prom: they crown the blonde girl
  [24.68, 29.02, 1700, (g, T) => {
    const cr = ease.out(prog(T, 26.4, 27.4));
    camera(g, { z: punch(T, 24.68) * lerp(1.0, 1.14, ease.inOut(prog(T, 24.7, 28.9))), x: 540, y: lerp(1100, 980, prog(T, 24.7, 28.9)) }, () => {
      stage(g, T);
      person(g, { c: BLONDE_D, x: 540, y: 1220, s: 0.95, t: T, expr: T > 27.0 ? 'laugh' : 'happy', pose: T > 27.2 ? 'cheer' : 'idle', z: 0.5, id: 'blonde' });
      crown(g, 540, lerp(600, 1220 - 560 * 0.95, cr), 0.95, 1);
      if (T > 27.2) sparkles(g, T, 30, 2);
      crowdHeads(g, T, 1620, 9, '#1a0f2a', 1); crowdHeads(g, T, 1880, 7, '#0e0818', 1.3);
      [25.0, 25.7, 27.3, 27.8, 28.4].forEach((t0, i) => cameraFlash(g, 160 + (i * 311) % 800, 1350, prog(T, t0, t0 + 0.3)));
    });
    neon(g, 'PROM QUEEN 👑', 540, 300, 80, PAL.yellow, prog(T, 25.4, 25.7));
  }],
  // G — you look over: Maya's chair is empty
  [29.02, 32.68, 1720, (g, T) => {
    const look = T > 29.6, up = ease.inOut(prog(T, 31.2, 31.8));
    camera(g, { z: punch(T, 29.02) * lerp(1.0, 1.1, ease.inOut(prog(T, 29.1, 32.6))), x: lerp(540, 680, ease.inOut(prog(T, 29.6, 30.6))), y: 1200 }, () => {
      promHall(g, T);
      person(g, { c: 'YOU', x: 330, y: lerp(1900, 1820, up), s: 1.1, t: T, expr: look ? 'shock' : 'smile', facing: look ? 0.6 : 0, lookX: look ? 1 : 0, z: 0.9, id: 'you' });
      g.fillStyle = '#4a3a6a'; rr(g, 730, 1300, 170, 260, 20); g.fill(); g.fillStyle = '#5a4884'; rr(g, 720, 1500, 190, 50, 14); g.fill();
      roundTable(g, 560, 1560, 1.15, 'TABLE 4');
      g.fillStyle = '#9b6bd6'; ell(g, 760, 1545, 34, 14); g.fill();
    });
    if (T > 30.4) text(g, '?', 820, 1080 + Math.sin(T * 6) * 8, { size: 120, color: PAL.yellow, shadow: 'rgba(0,0,0,.6)' });
  }],
  // H1 — outside: you find her on the steps
  [32.68, 36.6, 1760, (g, T) => {
    const [yx, yw] = walkTo(T, 32.8, 34.6, -160, 280);
    camera(g, { z: punch(T, 32.68) * lerp(1.06, 1.0, prog(T, 32.7, 36.6)), x: 540, y: 1150 }, () => {
      steps(g, T);
      person(g, { c: MAYA_D, x: 700, y: 1500, s: 0.95, t: T, expr: 'hurt', pose: 'head', lookY: 0.6, z: 0.6, id: 'maya' }); tears(g, 700, 1500, 0.95, T, 1);
      stepFront(g, 1360);
      person(g, { c: 'YOU', x: yx, y: 1880, s: 1.1, t: T, walk: yw ? walkPh(T) : null, expr: 'sad', facing: 0.6, lookX: 1, z: 1, id: 'you' });
    });
  }, 'dip'],
  // H2 — sitting together on the steps
  [36.6, 46.84, 1760, (g, T) => {
    const lean = ease.inOut(prog(T, 43.0, 44.2));
    camera(g, { z: punch(T, 36.6) * lerp(1.06, 1.14, ease.inOut(prog(T, 36.7, 46.8))), x: 540, y: 1050 }, () => {
      steps(g, T);
      person(g, { c: 'YOU', x: 420, y: 1560, s: 1.0, t: T, expr: T > 40 ? 'smile' : 'sad', facing: 0.5, lookX: 1, talk: T > 40.0 && T < 45.8, pose: lean > 0.5 ? 'tapR' : 'idle', z: 0.7, id: 'you' });
      person(g, { c: MAYA_D, x: lerp(680, 650, lean), y: 1560, s: 0.96, t: T, expr: T < 39.2 ? 'hurt' : (T > 44.6 ? 'smile' : 'sad'), pose: T < 39.2 ? 'cover' : 'idle', facing: -0.3, lookX: T > 42 ? -1 : 0, lookY: T > 42 ? 0 : 0.5, tilt: -lean * 0.18, talk: T > 36.7 && T < 39.1, z: 0.7, id: 'maya' });
      tears(g, lerp(680, 650, lean), 1560, 0.96, T, 1 - prog(T, 44.0, 45.5));
      stepFront(g, 1450);
    });
    speech(g, "why can't i just be her?", 680, 560, ease.back(prog(T, 36.7, 37.0)) * (1 - prog(T, 39.6, 39.8)), 680, 760);
    speech(g, 'you were NEVER the problem.', 420, 560, ease.back(prog(T, 43.3, 43.6)), 420, 760);
    if (T > 45.0) { g.save(); const k = prog(T, 45.0, 46.6); g.globalAlpha = Math.sin(k * Math.PI); heart(g, 540, 820 - k * 160, 30, '#ff6f9f'); g.restore(); }
  }],
  // I — the next morning: she tears down every note but one
  [46.84, 52.42, 1700, (g, T) => {
    const fly = NOTES.map((_, i) => prog(T, 47.4 + i * 0.45, 48.2 + i * 0.45));
    camera(g, { z: punch(T, 46.84) * (T > 50.6 ? lerp(1.0, 1.35, ease.inOut(prog(T, 50.6, 51.4))) : 1.0), x: 540, y: T > 50.6 ? lerp(960, 1300, ease.inOut(prog(T, 50.6, 51.4))) : 960 }, () => {
      pinkRoom(g, T, 1);
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 900, 200, 600, '#fff0c0', 0.4); g.restore();
      bigMirror(g, T, { expr: T > 49.6 ? 'smile' : 'neutral', fly, keep: prog(T, 47.0, 47.3) });
      person(g, { c: MAYA, x: 930, y: 2450, s: 1.9, t: T, back: true, pose: 'wave', z: 1.3, id: 'maya' });
    });
  }, 'fade'],
  // J — check on your friends: a new photo together
  [52.42, 56.32, 1700, (g, T) => {
    const snap = 54.2;
    camera(g, { z: punch(T, 52.42) * lerp(1.0, 1.06, prog(T, 52.4, 56.3)), x: 540, y: 1100 }, () => {
      hallway(g, T, { locker: '#c86a9a', locker2: '#d27aa6' });
      person(g, { c: 'YOU', x: 400, y: 1720, s: 1.02, t: T, expr: 'laugh', pose: T > 53.2 && T < snap + 0.3 ? 'cheer' : 'laugh', z: 0.9, id: 'you' });
      person(g, { c: MAYA, x: 660, y: 1720, s: 0.98, t: T, expr: 'laugh', pose: T < snap + 0.3 ? { L: [0.12, 0.05], R: [2.6, 0.3] } : 'cheer', keepArms: true, z: 0.9, id: 'maya' });
    });
    cameraFlash(g, 540, 900, prog(T, snap, snap + 0.35));
    polaroid(g, T, 760, 620, 0.08, ease.back(prog(T, snap + 0.3, snap + 0.7)) * 0.5, 'us ♥', () => { g.fillStyle = '#ffd0e0'; g.fillRect(-300, -360, 600, 600); person(g, { c: 'YOU', x: -110, y: 520, s: 1.0, t: T, expr: 'laugh', still: true, noQA: true }); person(g, { c: MAYA, x: 130, y: 520, s: 0.96, t: T, expr: 'laugh', still: true, noQA: true }); });
  }],
  // K — end card
  [56.32, 60.42, 1640, (g, T) => endCard(g, T, 56.32, 60.42, (o, t) => hallway(o, t, { locker: '#c86a9a', locker2: '#d27aa6' }))],
];

export function draw(g, T) { runShots(g, T, SHOTS); }
