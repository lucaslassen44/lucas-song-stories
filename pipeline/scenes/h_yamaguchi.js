// h_yamaguchi.js — The man who survived both atomic bombs (told respectfully, no graphic imagery)
import { runShots, punch, pill, paperBg, dateCard, hostBubble, endCard2, ENGINEER,
  person, PAL, camera, text, rr, ell, poly, linGrad, glow, clamp, lerp, prog, ease, pulse, rng, W, H, S, walkTo, walkPh } from './kit2.js';

S.beat0 = 0; S.period = 60 / 70;
const OLD = { ...ENGINEER, hairCol: '#c8c8c8' };
const BOSS = { ...ENGINEER, topCol: '#3a3a4a', hairCol: '#2a2a2a' };
const glasses = (g, x, y, s) => { g.strokeStyle = '#1a1418'; g.lineWidth = 5 * s; [-24, 24].forEach(dx => { ell(g, x + dx * s, y - 530 * s, 17 * s, 14 * s); g.stroke(); }); g.beginPath(); g.moveTo(x - 7 * s, y - 530 * s); g.lineTo(x + 7 * s, y - 530 * s); g.stroke(); };
const bandage = (g, x, y, s) => { g.fillStyle = '#f4f0e8'; g.save(); g.translate(x, y - 590 * s); g.rotate(-0.08); rr(g, -62 * s, -14 * s, 124 * s, 28 * s, 10 * s); g.fill(); g.restore(); };
const yama = (g, T, x, y, s, o = {}) => { person(g, { c: o.old ? OLD : ENGINEER, x, y, s, t: T, z: 0.9, id: o.noQA ? undefined : 'yama', ...o }); glasses(g, x, y, s); if (o.hurt) bandage(g, x, y, s); };
function japanMap(g, T, o = {}) {
  paperBg(g, T, '#e8dcc0');
  g.fillStyle = '#b8a888'; poly(g, [[700, 380], [780, 520], [760, 700], [690, 860], [600, 980], [480, 1060], [400, 1120], [330, 1180], [300, 1120], [380, 1040], [500, 960], [610, 840], [680, 680], [690, 520]]); g.fill();
  poly(g, [[230, 1210], [330, 1220], [320, 1330], [250, 1360], [200, 1290]]); g.fill(); poly(g, [[720, 220], [840, 260], [820, 360], [730, 340]]); g.fill();
  const dot = (x, y, label, k, col) => { if (k <= 0) return; g.fillStyle = col; ell(g, x, y, 22 * k, 22 * k); g.fill(); text(g, label, x + (label === 'NAGASAKI' ? 30 : 30), y + (label === 'NAGASAKI' ? 60 : -46), { size: 40, color: '#3a2a1a', align: 'left' }); };
  dot(395, 1110, 'HIROSHIMA', o.h ?? 1, '#c83a2a'); dot(235, 1280, 'NAGASAKI', o.n ?? 1, '#c83a2a');
  if (o.route > 0) { g.strokeStyle = '#3a2a1a'; g.lineWidth = 8; g.setLineDash([20, 14]); g.beginPath(); g.moveTo(395, 1110); g.lineTo(lerp(395, 235, o.route), lerp(1110, 1280, o.route)); g.stroke(); g.setLineDash([]); }
}
function street(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1200, ['#c8d8e0', '#e0e4dc', '#ece4d4']); g.fillRect(-400, -400, W + 800, 1700);
  for (let i = -1; i < 7; i++) { const x = i * 200; g.fillStyle = ['#d8c8a8', '#c8b898', '#e0d0b0'][i % 3 < 0 ? 0 : i % 3]; g.fillRect(x, 820, 190, 400); g.fillStyle = '#4a4a52'; poly(g, [[x - 20, 840], [x + 210, 840], [x + 170, 760], [x + 20, 760]]); g.fill(); g.fillStyle = '#6a5a4a'; g.fillRect(x + 30, 960, 50, 80); g.fillRect(x + 110, 960, 50, 80); }
  g.fillStyle = '#b8ac98'; g.fillRect(-400, 1220, W + 800, 1000);
}
const sepia = (g, a = 0.18) => { g.fillStyle = `rgba(150,110,60,${a})`; g.fillRect(-400, -400, W + 800, H + 800); };
const flash = (g, T, t0) => { const k = prog(T, t0, t0 + 1.4); if (k > 0 && k < 1) { g.fillStyle = `rgba(255,252,240,${k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85})`; g.fillRect(0, 0, W, H); } };

const SHOTS = [
  // A — hook: an old portrait
  [0.0, 3.98, 1700, (g, T) => {
    camera(g, { z: lerp(1.0, 1.08, prog(T, 0, 4)), x: 540, y: 960 }, () => {
      paperBg(g, T, '#d8ccb0');
      g.fillStyle = '#5a4a3a'; rr(g, 230, 420, 620, 800, 12); g.fill(); g.fillStyle = '#e8dcc4'; rr(g, 260, 450, 560, 740, 8); g.fill();
      g.save(); rr(g, 260, 450, 560, 740, 8); g.clip(); g.fillStyle = '#b8a888'; g.fillRect(260, 450, 560, 740); yama(g, T, 540, 1700, 1.6, { expr: 'neutral', still: true, noQA: true, noShadow: true }); sepia(g, 0.3); g.restore();
    });
    pill(g, T, 0.4, 'SURVIVED BOTH', 540, 260, 64, '#fff'); pill(g, T, 1.2, 'ATOMIC BOMBS', 540, 1380, 64, '#ffb070');
  }, 'cut'],
  // B — August 1945, work trip to Hiroshima
  [3.98, 12.06, 1720, (g, T) => {
    camera(g, { z: punch(T, 3.98) * 1.0, x: 540, y: 960 }, () => japanMap(g, T, { h: ease.back(prog(T, 8.6, 9.0)), n: 0 }));
    if (T < 6.5) pill(g, T, 4.3, 'TSUTOMU YAMAGUCHI', 540, 250, 56, '#fff');
    dateCard(g, T, 6.6, 'AUG 1945', 'WORK TRIP');
  }],
  // C — last morning in Hiroshima: the first bomb, ~2 miles away
  [12.06, 17.9, 1720, (g, T) => {
    const [x, w] = walkTo(T, 12.2, 13.8, 300, 520);
    camera(g, { z: punch(T, 12.06) * 1.0, x: 540, y: 1150 }, () => {
      street(g, T); yama(g, T, x, 1700, 1.0, { walk: w ? walkPh(T) : null, expr: T > 14.0 ? 'shock' : 'neutral', pose: T > 14.6 ? 'cover' : 'idle', facing: T > 14 ? -0.3 : 0.5 });
      if (T > 14.0) { g.fillStyle = `rgba(255,170,90,${0.3 * prog(T, 14.0, 15.0)})`; g.fillRect(-400, -400, W + 800, H + 800); }
      sepia(g);
    });
    flash(g, T, 13.9);
    if (T > 15.0) pill(g, T, 15.0, '~2 MILES AWAY', 540, 420, 62, '#fff');
  }],
  // D — hurt, he takes a train home to Nagasaki
  [17.9, 22.94, 1720, (g, T) => {
    camera(g, { z: punch(T, 17.9) * 1.0, x: 540, y: 960 }, () => japanMap(g, T, { route: ease.inOut(prog(T, 18.4, 21.8)) }));
    const k = prog(T, 18.4, 21.8); g.fillStyle = '#3a3a44'; rr(g, lerp(395, 235, k) - 60, lerp(1110, 1280, k) - 40, 120, 60, 14); g.fill(); g.fillStyle = '#ffe9a0'; g.fillRect(lerp(395, 235, k) - 40, lerp(1110, 1280, k) - 28, 30, 20); g.fillRect(lerp(395, 235, k) + 6, lerp(1110, 1280, k) - 28, 30, 20);
    pill(g, T, 18.2, 'TRAIN HOME 🚂', 540, 300, 60, '#fff');
  }],
  // E — telling his boss what happened
  [22.94, 26.54, 1720, (g, T) => {
    camera(g, { z: punch(T, 22.94) * lerp(1.0, 1.08, prog(T, 22.9, 26.5)), x: 540, y: 1100 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#d8ccb0', '#c8b898']); g.fillRect(-400, -400, W + 800, H + 800);
      g.fillStyle = '#a89878'; g.fillRect(-400, 1300, W + 800, 900); g.fillStyle = '#e8e0cc'; rr(g, 640, 500, 300, 380, 10); g.fill(); g.strokeStyle = '#7a6a54'; g.lineWidth = 10; g.strokeRect(640, 500, 300, 380);
      yama(g, T, 330, 1720, 1.0, { expr: 'tense', talk: true, pose: 'clench', facing: 0.5, lookX: 1, hurt: true });
      person(g, { c: BOSS, x: 780, y: 1720, s: 1.0, t: T, expr: 'shock', facing: -0.5, lookX: -1, z: 0.9, id: 'boss' });
      g.fillStyle = '#6a4a2a'; rr(g, 560, 1380, 460, 60, 6); g.fill(); g.fillRect(600, 1440, 30, 280); g.fillRect(950, 1440, 30, 280);
      sepia(g);
    });
    pill(g, T, 23.1, '3 DAYS LATER · NAGASAKI', 540, 300, 50, '#fff');
    hostBubble(g, T, '...and there was a flash', 360, 720, 23.6, 26.4, 330, 940);
  }],
  // F — a second bomb hits Nagasaki
  [26.54, 29.26, 1720, (g, T) => {
    camera(g, { z: punch(T, 26.54) * 1.0, x: 540, y: 1100 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#d8ccb0', '#c8b898']); g.fillRect(-400, -400, W + 800, H + 800); g.fillStyle = '#a89878'; g.fillRect(-400, 1300, W + 800, 900);
      yama(g, T, 330, 1720, 1.0, { expr: 'shock', pose: 'cover', hurt: true }); person(g, { c: BOSS, x: 780, y: 1720, s: 1.0, t: T, expr: 'shock', pose: 'cover', z: 0.9, id: 'boss' });
      g.fillStyle = `rgba(255,170,90,${0.35 * prog(T, 27.0, 28.0)})`; g.fillRect(-400, -400, W + 800, H + 800); sepia(g);
    });
    flash(g, T, 26.7);
  }, 'cut'],
  // G — about two miles again, and again he survived
  [29.26, 33.74, 1720, (g, T) => {
    camera(g, { z: punch(T, 29.26) * 1.0, x: 540, y: 960 }, () => japanMap(g, T, { route: 1 }));
    pill(g, T, 29.5, '~2 MILES. AGAIN.', 540, 300, 60, '#fff');
    if (T > 31.6) pill(g, T, 31.6, 'SURVIVED. AGAIN.', 540, 1520, 66, PAL.yellow);
  }],
  // H — lived to 93, spoke out against nuclear weapons
  [33.74, 38.86, 1720, (g, T) => {
    camera(g, { z: punch(T, 33.74) * lerp(1.0, 1.06, prog(T, 33.7, 38.8)), x: 540, y: 1100 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#2a3a5a', '#3a4a6a', '#1a2438']); g.fillRect(-400, -400, W + 800, H + 800);
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 540, 900, 500, '#fff0c0', 0.25); g.restore();
      yama(g, T, 540, 1700, 1.05, { old: true, expr: 'smile', talk: true, pose: 'hips' });
      g.fillStyle = '#6a4a2a'; rr(g, 390, 1340, 300, 380, 12); g.fill(); g.fillStyle = '#e8d8b0'; ell(g, 540, 1470, 60, 60); g.fill(); text(g, '☮', 540, 1474, { size: 80, color: '#3a5a8a' });
    });
    pill(g, T, 34.0, 'LIVED TO 93', 540, 300, 64, PAL.yellow);
    if (T > 35.8) pill(g, T, 35.8, 'NO MORE NUCLEAR WEAPONS', 540, 480, 46, '#fff');
  }, 'fade'],
  // I — end card
  [38.86, 43.8, 1640, (g, T) => endCard2(g, T, 38.86, 43.8, (o, t) => japanMap(o, t, { route: 1 }), 'FOLLOW FOR MORE', 'INCREDIBLE TRUE STORIES')],
];
export function draw(g, T) { runShots(g, T, SHOTS); }
