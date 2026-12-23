// v3_jane.js — "Jane!" v3: one continuous story (hometown porch → bus stop → her fame on your TV → tired phone calls → the scandal → she comes home to you).
import { runShots, punch, walkPh, walkTo, tears, speech, apartment, doorPanel, DOOR, stage, crowdHeads, cameraFlash, mirrorFrame, dust, endCard, JANE,
  rain, person, CAST, PAL, neon, bokeh, skyline, camera, blurred, text, rr, ell, poly, linGrad, glow, rgba, clamp, lerp, prog, ease, pulse, beatIndex, rng, qaBox, W, H, S } from './kit.js';
import { silhouette } from './sets.js';
import { heart, sunrise } from './brightside2.js';

S.beat0 = 0.39; S.period = 60 / 143.6;
const JANE2 = { ...JANE, top: 'hoodie', topCol: '#6a6a8a' };

function smallTown(g, T, dusk = 0) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1300, dusk ? ['#3a2a6a', '#c86a6a', '#ffb88a'] : ['#ffb88a', '#ffd9a8', '#ffe9c4']); g.fillRect(-400, -400, W + 800, 1800);
  glow(g, 760, 700, 400, '#fff0c0', 0.6); g.fillStyle = '#fff4d8'; ell(g, 760, 700 + dusk * 200, 90, 90); g.fill();
  g.fillStyle = '#c98a6a'; poly(g, [[-400, 1000], [200, 820], [700, 960], [1480, 840], [1480, 1400], [-400, 1400]]); g.fill();
  // two houses: yours (left) and Jane's (right)
  [[-40, 760, '#6a8ad6'], [640, 760, '#e46a5a']].forEach(([x, y, c]) => { g.fillStyle = c; g.fillRect(x, y, 420, 420); g.fillStyle = '#7a3a3a'; poly(g, [[x - 40, y], [x + 460, y], [x + 210, y - 200]]); g.fill(); g.fillStyle = '#ffe9a0'; g.fillRect(x + 50, y + 80, 90, 90); g.fillRect(x + 280, y + 80, 90, 90); g.fillStyle = '#4a2a2a'; g.fillRect(x + 160, y + 220, 100, 200); });
  g.fillStyle = '#8fb86a'; g.fillRect(-400, 1180, W + 800, 900); g.fillStyle = '#7aa85a'; for (let i = 0; i < 40; i++) g.fillRect((i * 97) % 1300 - 100, 1200 + (i * 53) % 600, 40, 8);
  g.fillStyle = '#d8c8a8'; g.fillRect(-400, 1560, W + 800, 120);
}
function bus(g, x, y, s, T, moving, faces) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.35)'; ell(g, 0, 6, 520, 26); g.fill();
  g.fillStyle = '#3a7ac8'; rr(g, -500, -420, 1000, 400, 40); g.fill(); g.fillStyle = '#2a5a98'; g.fillRect(-500, -110, 1000, 30);
  for (let i = 0; i < 5; i++) { g.fillStyle = '#bfe0ff'; rr(g, -440 + i * 170, -370, 140, 130, 14); g.fill(); }
  (faces || []).forEach(([i, c, wave]) => { g.save(); g.beginPath(); rr(g, -440 + i * 170, -370, 140, 130, 14); g.clip(); person(g, { c, x: -370 + i * 170, y: -370 + 130 + 360 * 0.5, s: 0.5, t: T, expr: 'smile', pose: wave ? 'wave' : 'idle', still: true, noQA: true, noShadow: true }); g.restore(); });
  g.fillStyle = '#1a1a2a'; rr(g, 380, -380, 90, 300, 10); g.fill();
  text(g, 'CITY', 0, -205, { size: 50, color: '#fff' });
  const sp = moving ? T * 14 : 0; [-320, 320].forEach(wx => { g.fillStyle = '#141018'; ell(g, wx, -20, 64, 64); g.fill(); g.fillStyle = '#9a96a8'; ell(g, wx, -20, 28, 28); g.fill(); g.strokeStyle = '#141018'; g.lineWidth = 6; g.beginPath(); g.moveTo(wx, -20); g.lineTo(wx + Math.cos(sp) * 26, -20 + Math.sin(sp) * 26); g.stroke(); });
  g.restore();
}
function paper(g, T, x, y, r, k, head, sc = 0.6) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(r + (1 - Math.min(k, 1)) * 5); g.scale(k * sc, k * sc);
  g.fillStyle = 'rgba(0,0,0,.35)'; rr(g, -300, -380, 620, 780, 8); g.fill(); g.fillStyle = '#efe9dc'; rr(g, -310, -390, 620, 780, 8); g.fill();
  text(g, 'THE DAILY WORLD', 0, -340, { size: 34, color: '#1e1a24' }); g.fillStyle = '#1e1a24'; g.fillRect(-280, -312, 560, 4);
  text(g, head, 0, -250, { size: head.length > 14 ? 52 : 66, color: '#1e1a24' });
  g.fillStyle = '#cfc6b4'; rr(g, -270, -190, 300, 330, 6); g.fill(); g.save(); rr(g, -270, -190, 300, 330, 6); g.clip(); person(g, { c: JANE, x: -120, y: 320, s: 0.75, t: T, expr: 'hurt', still: true, noQA: true, noShadow: true }); g.restore();
  g.fillStyle = '#9a9284'; for (let i = 0; i < 9; i++) g.fillRect(50, -180 + i * 34, 220, 10); for (let i = 0; i < 6; i++) g.fillRect(-270, 170 + i * 34, 540, 10);
  g.restore();
}
function magazine(g, T, x, y, r, k, title, col) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k);
  g.fillStyle = 'rgba(0,0,0,.35)'; rr(g, -144, -186, 300, 390, 8); g.fill(); g.fillStyle = col; rr(g, -150, -195, 300, 390, 8); g.fill();
  g.save(); rr(g, -150, -195, 300, 390, 8); g.clip(); person(g, { c: JANE, x: 0, y: 470, s: 0.85, t: T, expr: 'smile', still: true, noQA: true, noShadow: true }); g.restore();
  text(g, title, 0, -150, { size: 50, color: '#fff', shadow: 'rgba(0,0,0,.5)' }); g.restore();
}
function tv(g, T, x, y, w, h, content) {
  g.fillStyle = '#141018'; rr(g, x - w / 2 - 20, y - h / 2 - 20, w + 40, h + 40, 16); g.fill();
  g.save(); rr(g, x - w / 2, y - h / 2, w, h, 8); g.clip(); content(); g.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < h; i += 6) g.fillRect(x - w / 2, y - h / 2 + i, w, 2); g.restore();
  g.fillStyle = '#141018'; g.fillRect(x - 20, y + h / 2 + 20, 40, 80); g.fillRect(x - 140, y + h / 2 + 96, 280, 16);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, w, '#9fc8ff', 0.25); g.restore();
}
const stageMini = (g, T, x, y, s, expr = 'sing') => { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-540, -960); stage(g, T); person(g, { c: JANE, x: 540, y: 1220, s: 0.9, t: T, expr, pose: beatIndex(T) % 4 < 2 ? 'cheer' : 'wave', noQA: true }); crowdHeads(g, T, 1560, 9, '#1a0f2a'); g.restore(); };

const SHOTS = [
  // A — hook: Jane on stage, flashes; her smile drops
  [0.0, 5.80, 1640, (g, T) => {
    camera(g, { z: lerp(1.0, 1.2, ease.inOut(prog(T, 0, 5.8))), x: 540, y: lerp(1150, 900, prog(T, 0, 5.8)) }, () => {
      stage(g, T);
      person(g, { c: JANE, x: 540, y: 1220, s: 0.95, t: T, expr: T < 3.2 ? 'happy' : (T < 4.0 ? 'forced' : 'hurt'), pose: T < 3.2 ? 'wave' : 'idle', z: 0.5, id: 'jane' });
      crowdHeads(g, T, 1600, 9, '#1a0f2a'); crowdHeads(g, T, 1860, 7, '#0e0818', 1.3);
      [0.4, 1.1, 1.7, 2.3, 2.8, 3.4, 4.1, 4.6, 5.2].forEach((t0, i) => cameraFlash(g, 120 + (i * 379) % 840, 1300 + (i * 97) % 300, prog(T, t0, t0 + 0.35)));
    });
  }, 'cut'],
  // B — "imagine she's your best friend": an old polaroid of you two
  [5.80, 8.30, 1640, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#3a2a1e', '#2a1e14']); g.fillRect(-200, -200, W + 400, H + 400); dust(g, T, 30);
    const k = ease.back(prog(T, 5.85, 6.3)); g.save(); g.translate(540, 900); g.rotate(-0.05 + Math.sin(T) * 0.01); g.scale(k, k);
    g.fillStyle = 'rgba(0,0,0,.4)'; rr(g, -330, -390, 680, 800, 10); g.fill(); g.fillStyle = '#fbf8f0'; rr(g, -340, -400, 680, 800, 10); g.fill();
    g.save(); rr(g, -300, -360, 600, 600, 6); g.clip(); smallTown(g, T); g.translate(0, 0); person(g, { c: 'YOU', x: -110, y: 520, s: 1.0, t: T, expr: 'laugh', pose: 'laugh', noQA: true }); person(g, { c: JANE, x: 130, y: 520, s: 0.96, t: T, expr: 'laugh', pose: 'cheer', noQA: true }); g.fillStyle = 'rgba(255,180,120,.18)'; g.fillRect(-300, -360, 600, 600); g.restore();
    text(g, 'me + jane, summer ☀️', 0, 320, { size: 40, color: '#3a3040', weight: 800 }); g.restore();
  }, 'cut'],
  // C — the porch: Jane sings into a hairbrush, you clap
  [8.30, 12.56, 1680, (g, T) => {
    const clap = beatIndex(T) % 2;
    camera(g, { z: punch(T, 8.3) * lerp(1.0, 1.06, prog(T, 8.3, 12.5)), x: 540, y: 1150 }, () => {
      smallTown(g, T);
      person(g, { c: JANE, x: 700, y: 1640, s: 1.0, t: T, expr: 'sing', pose: { L: [0.12, 0.05], R: [0.3, 2.6] }, facing: -0.3, bob: -pulse(T, 6) * 10, z: 0.8, id: 'jane' });
      g.fillStyle = '#c98a4a'; rr(g, 726, 990, 16, 70, 6); g.fill(); g.fillStyle = '#5a3a2a'; ell(g, 734, 980, 22, 26); g.fill();
      person(g, { c: 'YOU', x: 330, y: 1640, s: 1.0, t: T, expr: 'happy', facing: 0.6, lookX: 1, pose: clap ? { L: [0.5, 1.6], R: [0.5, 1.6] } : { L: [0.7, 1.3], R: [0.7, 1.3] }, z: 0.8, id: 'you' });
    });
    speech(g, "i'm gonna be FAMOUS", 680, 640, ease.back(prog(T, 9.0, 9.3)), 700, 900);
  }],
  // D — the bus stop: she gets on (behind the bus), it pulls away, she waves from the window; you stay
  [12.56, 17.26, 1700, (g, T) => {
    const arrive = ease.out(prog(T, 12.6, 13.6)), leave = ease.in(prog(T, 15.0, 16.8));
    const bx = lerp(1700, 760, arrive) - leave * 1700, moving = (arrive > 0 && arrive < 1) || leave > 0;
    const [jx, jw] = walkTo(T, 13.8, 14.3, 640, 760), sinkJ = ease.inOut(prog(T, 14.3, 14.75)), onBus = T > 14.75;
    camera(g, { z: punch(T, 12.56) * 1.0, x: 540, y: 1150 }, () => {
      smallTown(g, T, 1);
      if (!onBus) { g.save(); g.beginPath(); g.rect(-400, -400, W + 800, 1600 + 400 - 20); g.clip(); person(g, { c: JANE, x: jx, y: 1520 + sinkJ * 480, s: 0.85, t: T, back: T > 13.8, walk: jw ? walkPh(T) : null, expr: 'smile', facing: -0.4, z: 0.5, id: 'jane', noQA: sinkJ > 0 }); g.fillStyle = '#8a3a4a'; rr(g, jx + 56, 1390 + sinkJ * 480, 84, 130, 12); g.fill(); g.restore(); }
      bus(g, bx, 1640, 0.85, T, moving, onBus ? [[2, JANE, T > 14.9]] : []); qaBox('bus', bx, 0.6, 430, 1280, 1640, { alpha: 1 });
      person(g, { c: 'YOU', x: 260, y: 1760, s: 1.1, t: T, expr: T > 15.5 ? 'sad' : 'smile', facing: 0.5, lookX: 1, pose: T > 14.8 && T < 16.8 ? 'wave' : 'pockets', z: 1, id: 'you' });
    });
  }],
  // E — two years later: she's on your TV, then everywhere
  [17.26, 25.42, 1700, (g, T) => {
    const push = ease.inOut(prog(T, 17.3, 19.6));
    camera(g, { z: punch(T, 17.26) * lerp(1.0, 1.12, push), x: 540, y: lerp(1150, 900, push) }, () => {
      apartment(g, T, {}); doorPanel(g, 0);
      tv(g, T, 560, 830, 460, 280, () => stageMini(g, T, 560, 830, 0.27));
      person(g, { c: 'YOU', x: 230, y: 1700, s: 1.0, t: T, back: true, z: 0.9, id: 'you' });
    });
    [['STAR', '#3a6ac4', 220, 520, -0.12, 19.9], ['ICON', '#c43a5a', 860, 560, 0.1, 20.9], ['JANE!', '#d8a020', 210, 1180, 0.08, 21.9], ['#1', '#7a3ac4', 870, 1200, -0.08, 22.7]].forEach(([t, c, x, y, r, t0]) => magazine(g, T, x, y, r, ease.back(prog(T, t0, t0 + 0.3)) * 0.85, t, c));
    if (T > 22.2) { text(g, '12,000,000 FANS', 540, 1500, { size: 70 * (1 + 0.08 * pulse(T, 6)), color: PAL.yellow, shadow: 'rgba(0,0,0,.7)' }); }
  }],
  // F — the calls: split screen, Jane backstage (top) / you at home (bottom)
  [25.42, 33.72, 1760, (g, T) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    g.save(); g.beginPath(); g.rect(0, 0, W, 950); g.clip(); g.translate(0, -420 + Math.sin(T * 0.7) * 6);
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#2a1c2e', '#3a2840', '#1a1220']); g.fillRect(-200, -200, W + 400, H + 400);
    mirrorFrame(g, 420, 860, 520, 600, () => person(g, { c: JANE, x: 420, y: 1860, s: 1.8, t: T, expr: 'hurt', noQA: true }));
    for (let i = 0; i < 6; i++) { g.fillStyle = '#fff6dc'; ell(g, 160 + i * 52, 540, 10, 10); g.fill(); }
    person(g, { c: JANE, x: 420, y: 2050, s: 1.7, t: T, back: true, pose: 'phone', noQA: true });
    person(g, { c: silhouette('#120a18'), x: 870, y: 1500, s: 1.05, t: T, pose: T > 29.1 ? 'idle' : 'pockets', pose2: { L: [0.12, 0.05], R: [1.3, 0.4] }, poseK: T > 29.1 ? (Math.sin(T * 6) > 0 ? 1 : 0.6) : 0, z: 0.8, id: 'mgr' });
    g.restore();
    g.save(); g.beginPath(); g.rect(0, 970, W, 950); g.clip(); g.translate(0, 380);
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0e0c22', '#1a1636', '#0c0a1c']); g.fillRect(-200, -200, W + 400, H + 400);
    g.fillStyle = '#0a0818'; rr(g, 620, 300, 360, 420, 10); g.fill(); g.fillStyle = '#1a1840'; rr(g, 636, 316, 328, 388, 6); g.fill(); g.fillStyle = '#fff6dd'; ell(g, 860, 400, 40, 40); g.fill();
    g.fillStyle = '#1a1430'; g.fillRect(-200, 1280, W + 400, 900);
    person(g, { c: 'YOU', x: 380, y: 1500, s: 1.1, t: T, expr: 'sad', pose: 'phone', phone: true, lookY: 0.4, z: 0.9, id: 'you' });
    g.restore();
    g.fillStyle = PAL.yellow; g.fillRect(0, 950, W, 20);
    speech(g, 'SMILE.', 820, 220, ease.back(prog(T, 29.4, 29.7)), 870, 400);
    speech(g, "i'm so tired...", 380, 860, ease.back(prog(T, 26.0, 26.3)) * (1 - prog(T, 29.0, 29.2)), 420, 700);
    [['wear this', 31.0, 760, 400], ['say this', 31.6, 600, 120], ['smile!!', 32.2, 820, 560]].forEach(([s, t0, x, y]) => speech(g, s, x, y, ease.back(prog(T, t0, t0 + 0.25)) * 0.8));
  }, 'fade'],
  // G1 — the front pages
  [33.72, 37.72, 1720, (g, T) => {
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a0a10', '#2a0e18', '#10060a']); g.fillRect(-200, -200, W + 400, H + 400);
    camera(g, { z: punch(T, 33.72, 0.1) * lerp(1.0, 1.1, prog(T, 33.7, 37.7)), x: 540, y: 960 }, () => {
      [['JANE EXPOSED!', 300, 520, -0.12, 34.0], ['SCANDAL', 790, 640, 0.1, 34.6], ['CAUGHT!', 330, 1240, 0.08, 35.2], ['IS JANE DONE?', 760, 1320, -0.06, 35.8], ['JANE EXPOSED!', 540, 900, 0.02, 36.4]].forEach(([h, x, y, r, t0]) => paper(g, T, x, y, r, ease.back(prog(T, t0, t0 + 0.3)), h, 0.62));
    });
    [34.0, 34.6, 35.2, 35.8, 36.4].forEach(t0 => cameraFlash(g, 540, 800, prog(T, t0, t0 + 0.3)));
  }],
  // G2 — the crowd turns: hearts become boos, she stands alone
  [37.72, 42.78, 1720, (g, T) => {
    const flip = prog(T, 39.2, 40.6);
    camera(g, { z: punch(T, 37.72) * lerp(1.0, 1.12, ease.inOut(prog(T, 37.7, 42.7))), x: 540, y: 1100 }, () => {
      stage(g, T, { spot: 1 }); g.fillStyle = `rgba(80,0,20,${0.35 * flip})`; g.fillRect(-400, -400, W + 800, H + 800);
      person(g, { c: JANE, x: 540, y: 1220, s: 0.95, t: T, expr: 'hurt', lookY: 0.6, pose: flip > 0.5 ? 'cover' : 'idle', z: 0.5, id: 'jane' });
      tears(g, 540, 1220, 0.95, T, flip);
      const r = rng(8); for (let i = 0; i < 7; i++) { const x = 80 + i * 155, y = 1500 + (i % 2) * 60 + Math.sin(T * 4 + i) * 10, f = clamp(flip * 7 - i); g.save(); g.translate(x, y); g.scale(1, Math.abs(Math.cos(f * Math.PI)) || 0.05); g.fillStyle = '#5a4a3a'; g.fillRect(-6, 0, 12, 200); g.fillStyle = f < 0.5 ? '#ffe0ec' : '#3a1a1a'; rr(g, -90, -110, 180, 120, 8); g.fill(); text(g, f < 0.5 ? 'WE ♥ JANE' : 'BOO', 0, -50, { size: f < 0.5 ? 28 : 44, color: f < 0.5 ? '#ff4f8a' : '#ff5a5a' }); g.restore(); }
      crowdHeads(g, T, 1860, 7, '#0e0818', 0.4, false);
    });
  }],
  // H — a week later, a knock at your door: it's Jane
  [42.78, 52.58, 1700, (g, T) => {
    const knock = T > 43.2 && T < 44.6;
    const [yx, yw] = walkTo(T, 44.5, 45.6, 280, 560);
    const open = ease.out(prog(T, 45.6, 46.0));
    const pIn = prog(T, 46.6, 47.5), pWalk = prog(T, 47.5, 48.6);
    let jx = 880, jy = lerp(1082, 1300, ease.inOut(pIn)), js = lerp(0.7, 0.86, pIn);
    if (pWalk > 0) { jx = lerp(880, 760, ease.inOut(pWalk)); jy = lerp(1300, 1660, ease.inOut(pWalk)); js = lerp(0.86, 1.0, pWalk); }
    const close = ease.in(prog(T, 48.0, 48.4));
    camera(g, { z: punch(T, 42.78) * lerp(1.0, 1.1, ease.inOut(prog(T, 47.5, 52.5))), x: 600, y: lerp(1150, 1080, prog(T, 47.5, 52.5)) }, () => {
      apartment(g, T, {});
      const drawJ = () => { person(g, { c: JANE2, x: jx, y: jy, s: js, t: T, walk: (pIn > 0.02 && pIn < 0.98) || (pWalk > 0.02 && pWalk < 0.98) ? walkPh(T) : null, expr: T > 49.8 ? 'smile' : 'hurt', facing: -0.5, lookX: -1, z: lerp(0.2, 0.9, pWalk), id: 'jane' }); g.fillStyle = '#8a3a4a'; rr(g, jx + 70 * js, jy - 200 * js, 90 * js, 140 * js, 12); g.fill(); };
      if (pIn >= 0.98) doorPanel(g, open * (1 - close));
      if (T > 45.7) { if (pWalk === 0) { g.save(); g.beginPath(); g.rect(DOOR.x, DOOR.y, DOOR.w, 2000); g.clip(); drawJ(); g.restore(); } else drawJ(); }
      person(g, { c: 'YOU', x: yx, y: 1680, s: 1.02, t: T, walk: yw ? walkPh(T) : null, expr: T > 46.0 ? (T > 49.8 ? 'smile' : 'shock') : 'neutral', facing: 0.6, lookX: 1, pose: T > 49.6 ? 'tapR' : 'idle', z: 0.9, id: 'you' });
      if (pIn < 0.98) doorPanel(g, open * (1 - close));
      g.save(); g.beginPath(); g.rect(DOOR.x, DOOR.y, DOOR.w, DOOR.h); g.clip(); if (open > 0 && close < 1) rain(g, T, 30, 0.3 * open); g.restore();
    });
    if (knock && (T - 43.2) % 0.46 < 0.2) text(g, 'knock', 860, 520, { size: 52, color: '#fff', shadow: 'rgba(0,0,0,.7)' });
    if (T > 50.2) { g.save(); g.globalCompositeOperation = 'lighter'; const k = prog(T, 50.2, 51.6); g.globalAlpha = Math.sin(k * Math.PI); heart(g, 660, 760 - k * 140, 34, '#ff6f9f'); g.restore(); }
  }, 'dip'],
  // I — end card
  [52.58, 57.24, 1640, (g, T) => endCard(g, T, 52.58, 57.24, (o, t) => apartment(o, t, {}))],
];

export function draw(g, T) { runShots(g, T, SHOTS); }
