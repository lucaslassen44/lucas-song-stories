// h_spin.js — What if the Earth stopped spinning?
import { runShots, punch, pill, space, earth, hostBubble, endCard2, bigStat, arrowTo,
  person, PAL, camera, text, rr, ell, poly, linGrad, glow, clamp, lerp, prog, ease, pulse, rng, W, H, S } from './kit2.js';

S.beat0 = 0; S.period = 60 / 92;
function planetTop(g, T, rot, o = {}) { // giant globe surface at bottom of frame
  g.fillStyle = linGrad(g, 0, 0, 0, H, o.night ? ['#05061a', '#0c0e2a', '#141634'] : ['#6ab4f0', '#9fd0f4', '#d8ecf8']); g.fillRect(-400, -400, W + 800, H + 800);
  if (o.night) { const r = rng(4); for (let i = 0; i < 90; i++) { g.fillStyle = 'rgba(255,255,255,.7)'; ell(g, r() * W, r() * 1200, 2, 2); g.fill(); } }
  g.save(); g.beginPath(); g.arc(540, 3300, 1700, 0, Math.PI * 2); g.clip();
  g.fillStyle = '#2a7ad6'; g.fillRect(-400, 1400, W + 800, 2400);
  g.fillStyle = '#4cb860'; for (let i = -3; i < 6; i++) { const x = ((i * 520 - rot) % 2600 + 2600) % 2600 - 900; poly(g, [[x, 1700], [x + 120, 1590], [x + 360, 1600], [x + 420, 1720], [x + 300, 1900], [x + 60, 1880]]); g.fill(); }
  g.restore(); if (o.night) { g.fillStyle = 'rgba(0,0,20,.45)'; g.fillRect(-400, 1400, W + 800, 1200); }
}
function house(g, x, y, s, bend) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(bend * 0.15); g.fillStyle = '#e8d8c0'; g.fillRect(-80, -140, 160, 140); g.fillStyle = '#b84a3a'; poly(g, [[-100, -140], [100, -140], [0, -230]]); g.fill(); g.fillStyle = '#6a8aa8'; g.fillRect(-50, -110, 40, 40); g.restore(); }
function tree(g, x, y, s, bend) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#6a4a2a'; g.fillRect(-12, -140, 24, 140); g.translate(0, -140); g.rotate(bend * 0.6); g.fillStyle = '#3a9a4a'; ell(g, 0, -60, 80, 90); g.fill(); g.restore(); }

const SHOTS = [
  // A — the Earth screeches to a stop
  [0.0, 3.74, 1700, (g, T) => {
    const stop = T > 2.1, rot = stop ? 2.1 * 0.6 : T * 0.6;
    camera(g, { z: (stop ? 1.0 + 0.08 * (1 - prog(T, 2.1, 2.5)) : 1.0), x: 540 + (stop && T < 2.6 ? Math.sin(T * 70) * 10 : 0), y: 960 }, () => { space(g, T); earth(g, 540, 960, 360, rot); if (!stop) { g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 10; g.beginPath(); g.arc(540, 960, 430, Math.PI * 0.1, Math.PI * 0.6); g.stroke(); } });
    pill(g, T, 0.3, 'WHAT IF...', 540, 330, 64, '#fff');
    if (stop) pill(g, T, 2.1, 'SCREEECH 🛑', 540, 1520, 70, '#ff6a5a');
  }, 'cut'],
  // B — you're moving 1,000 mph right now
  [3.74, 10.3, 1700, (g, T) => {
    camera(g, { z: punch(T, 3.74) * 1.0, x: 540, y: 1000 }, () => {
      planetTop(g, T, (T - 3.74) * 260);
      person(g, { c: 'YOU', x: 540, y: 1610, s: 0.95, t: T, expr: 'smile', pose: 'pockets', z: 0.9, id: 'you' });
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 5; for (let i = 0; i < 6; i++) { const y = 1660 + i * 50, x = ((i * 300 - (T - 3.74) * 900) % 1400 + 1400) % 1400 - 200; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 160, y); g.stroke(); }
    });
    bigStat(g, T, 4.6, '1,000 MPH', 'AT THE EQUATOR', 540, 430);
    hostBubble(g, T, "can't feel a thing", 760, 980, 7.6, 10.1, 600, 1140);
  }],
  // C — Earth stops, you don't
  [10.3, 17.5, 1700, (g, T) => {
    const fly = ease.in(prog(T, 11.6, 16.0)), stopped = T > 11.2;
    camera(g, { z: punch(T, 10.3) * 1.0, x: 540, y: 1000 }, () => {
      planetTop(g, T, stopped ? 380 : (T - 10.3) * 260 + 0);
      house(g, 220 + fly * 1400, 1640, 0.9, fly); tree(g, 860 + fly * 1500, 1630, 1.0, fly);
      g.save(); g.translate(540 + fly * 900, 1610 - fly * 500); g.rotate(fly * 2.2); person(g, { c: 'YOU', x: 0, y: 0, s: 0.95, t: T, expr: fly > 0.05 ? 'shock' : 'neutral', pose: fly > 0.05 ? 'cheer' : 'pockets', noQA: true, noShadow: fly > 0.05 }); g.restore();
      if (fly > 0) { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 6; for (let i = 0; i < 14; i++) { const y = 700 + i * 70, x = ((i * 233 + (T - 11.6) * 2400) % 1600) - 300; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 260, y); g.stroke(); } }
    });
    pill(g, T, 12.6, 'EVERYTHING KEEPS GOING', 540, 400, 54, '#fff');
  }],
  // D — winds faster than any tornado
  [17.5, 21.26, 1700, (g, T) => {
    const b = 0.6 + 0.4 * Math.sin(T * 9);
    camera(g, { z: punch(T, 17.5) * 1.0, x: 540 + Math.sin(T * 40) * 5, y: 1000 }, () => {
      planetTop(g, T, 380);
      [[160, 1660], [420, 1610], [700, 1610], [940, 1650]].forEach(([x, y], i) => (i % 2 ? tree : house)(g, x, y, 0.9, b));
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 7; for (let i = 0; i < 22; i++) { const y = 300 + i * 60, x = ((i * 311 + T * 3000) % 1800) - 400; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 150, y - 30, x + 320, y); g.stroke(); }
    });
    pill(g, T, 17.8, 'WINDS > ANY TORNADO 🌪️', 540, 420, 54, '#fff');
  }],
  // E — oceans drain to the poles, land rises in the middle
  [21.26, 27.9, 1760, (g, T) => {
    const k = ease.inOut(prog(T, 22.0, 26.5));
    camera(g, { z: punch(T, 21.26) * 1.0, x: 540, y: 960 }, () => {
      space(g, T);
      g.save(); g.translate(540, 940); g.beginPath(); g.arc(0, 0, 380, 0, Math.PI * 2); g.clip();
      g.fillStyle = '#4cb860'; g.fillRect(-380, -380, 760, 760); g.fillStyle = '#2a7ad6';
      const band = lerp(0, 190, k); g.fillRect(-380, -380, 760, 380 - band); g.fillRect(-380, band, 760, 380 - band);
      if (k < 1) { g.globalAlpha = 1 - k; earth(g, 0, 0, 380, 0.3, { atmo: false, shade: 0 }); g.globalAlpha = 1; }
      g.fillStyle = 'rgba(255,255,255,.85)'; ell(g, 0, -370, 200, 40); g.fill(); ell(g, 0, 370, 220, 44); g.fill();
      g.fillStyle = 'rgba(0,0,30,.35)'; g.fillRect(150, -380, 300, 760); g.restore();
    });
    if (T > 23.2) { arrowTo(g, 540, 920, 540, 640, prog(T, 23.2, 23.8), '#bfe6ff'); arrowTo(g, 540, 960, 540, 1240, prog(T, 23.2, 23.8), '#bfe6ff'); }
    pill(g, T, 22.0, 'OCEANS → POLES', 540, 330, 58, '#8fd0ff');
    if (T > 25.0) pill(g, T, 25.0, 'GIANT LAND BAND', 540, 1500, 56, '#9fe6a0');
  }],
  // F — one day lasts a whole year
  [27.9, 35.42, 1760, (g, T) => {
    camera(g, { z: punch(T, 27.9) * 1.0, x: 540, y: 960 }, () => {
      g.save(); g.beginPath(); g.rect(-200, -200, W + 400, 1150); g.clip(); g.translate(0, -700); planetTop(g, T, 380); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 880, 300, 300, '#fff0a0', 0.5); g.restore(); person(g, { c: 'YOU', x: 540, y: 1610, s: 0.95, t: T, expr: 'hurt', pose: 'head', z: 0.9, id: 'you' }); g.restore();
      g.save(); g.beginPath(); g.rect(-200, 970, W + 400, 1300); g.clip(); g.translate(0, -100); planetTop(g, T, 380, { night: true }); person(g, { c: 'YOU', x: 540, y: 1610, s: 0.95, t: T, expr: 'sad', pose: 'pockets', noQA: true }); g.restore();
      g.fillStyle = PAL.yellow; g.fillRect(-200, 950, W + 400, 20);
    });
    pill(g, T, 28.4, '1 DAY = 1 YEAR', 540, 160, 60, '#fff');
    pill(g, T, 30.6, '6 MONTHS ☀️', 230, 880, 44, PAL.yellow);
    pill(g, T, 32.6, '6 MONTHS 🌙', 230, 1100, 44, '#bfd0ff');
  }],
  // G — good news: basically impossible
  [35.42, 38.3, 1700, (g, T) => {
    camera(g, { z: punch(T, 35.42) * 1.04, x: 540, y: 1000 }, () => { planetTop(g, T, (T - 35.42) * 260 + 380); person(g, { c: 'YOU', x: 540, y: 1610, s: 0.95, t: T, expr: 'laugh', pose: 'cheer', z: 0.9, id: 'you' }); });
    pill(g, T, 35.6, 'BASICALLY IMPOSSIBLE 😮‍💨', 540, 420, 52, '#9fe6a0');
  }],
  // H — end card
  [38.3, 42.52, 1640, (g, T) => endCard2(g, T, 38.3, 42.52, (o, t) => planetTop(o, t, t * 200), 'FOLLOW FOR MORE', 'WHAT IFS 🌍')],
];
export function draw(g, T) { runShots(g, T, SHOTS); }
