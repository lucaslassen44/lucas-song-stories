// h_blackhole.js — What if you fell into a black hole?
import { runShots, punch, pill, space, blackHole, spaceHelmet, hostBubble, endCard2, clockFace,
  person, CAST, PAL, camera, text, rr, ell, poly, linGrad, glow, clamp, lerp, prog, ease, pulse, rng, W, H, S } from './kit2.js';

S.beat0 = 0; S.period = 60 / 76;
const ASTRO = { ...CAST.YOU, top: 'jacket', topCol: '#e8eef8', pants: '#d4dae6', shoes: '#9aa2b2' };
function astro(g, T, x, y, s, o = {}) { // floating astronaut; o.sx/o.sy stretch, o.rot, o.red, o.alpha
  g.save(); g.globalAlpha = o.alpha ?? 1; g.translate(x, y); g.rotate(o.rot ?? Math.sin(T * 0.8) * 0.15); g.scale(o.sx || 1, o.sy || 1); g.translate(0, 330 * s);
  if (o.red > 0) g.filter = `sepia(${o.red}) saturate(${1 + 7 * o.red}) hue-rotate(${-55 * o.red}deg) brightness(${1 - 0.15 * o.red})`;
  person(g, { c: ASTRO, x: 0, y: 0, s, t: T, expr: o.expr || 'shock', pose: o.pose || 'cheer', noShadow: true, noQA: true }); spaceHelmet(g, 0, 0, s);
  g.filter = 'none';
  g.restore();
}
const SHOTS = [
  // A — hook
  [0.0, 2.7, 1700, (g, T) => {
    camera(g, { z: lerp(1.0, 1.15, prog(T, 0, 2.7)), x: 540, y: 960 }, () => { space(g, T); blackHole(g, T, 540, 1200, 180); astro(g, T, lerp(300, 420, prog(T, 0, 2.7)), 600, 0.7); });
    pill(g, T, 0.3, 'WHAT IF...', 540, 300, 64, '#fff');
  }, 'cut'],
  // B — depends on the size
  [2.7, 4.86, 1700, (g, T) => {
    camera(g, { z: punch(T, 2.7) * 1.0, x: 540, y: 960 }, () => { space(g, T); blackHole(g, T, 280, 1000, 60); blackHole(g, T, 760, 1000, 200); });
    pill(g, T, 2.9, 'SMALL', 280, 700, 50, '#fff'); pill(g, T, 3.3, 'GIANT', 760, 620, 60, PAL.yellow);
  }],
  // C — small one: spaghettification
  [4.86, 10.7, 1700, (g, T) => {
    const k = ease.in(prog(T, 5.6, 9.8));
    camera(g, { z: punch(T, 4.86) * 1.0, x: 540, y: 960 }, () => { space(g, T); blackHole(g, T, 540, 1460, 110); astro(g, T, 540, lerp(520, 760, k), 0.62, { sx: lerp(1, 0.35, k), sy: lerp(1, 2.6, k), rot: 0, expr: 'shock', pose: 'idle' }); });
    if (T > 7.4) pill(g, T, 7.4, 'SPAGHETTIFICATION 🍝', 540, 300, 54, PAL.yellow);
  }],
  // D — giant one: cross the edge, feel fine
  [10.7, 15.82, 1700, (g, T) => {
    const k = ease.inOut(prog(T, 11.0, 15.4));
    camera(g, { z: punch(T, 10.7) * 1.0, x: 540, y: 960 }, () => {
      space(g, T); g.save(); g.translate(540, 2300); blackHole(g, T, 0, 0, 1050); g.restore();
      g.strokeStyle = 'rgba(255,210,140,.9)'; g.lineWidth = 6; g.setLineDash([24, 16]); g.beginPath(); g.arc(540, 2300, 1150, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); g.setLineDash([]);
      astro(g, T, 540, lerp(700, 1150, k), 0.7, { expr: 'happy', pose: 'wave' });
    });
    pill(g, T, 11.2, 'THE EDGE', 540, 330, 56, '#ffd8a0');
    hostBubble(g, T, 'feel fine 👍', 760, 560, 13.2, 15.6, 640, 700);
  }],
  // E — now here's the weird part
  [15.82, 18.22, 1700, (g, T) => {
    camera(g, { z: punch(T, 15.82) * lerp(1.0, 1.3, ease.inOut(prog(T, 15.8, 18.2))), x: 540, y: 960 }, () => { space(g, T, { neb1: '#9a2a4a' }); blackHole(g, T, 540, 960, 260); });
    pill(g, T, 16.2, 'THE WEIRD PART 👀', 540, 1500, 60, '#fff');
  }, 'fade'],
  // F — your friend far away sees you never fall in
  [18.22, 22.62, 1700, (g, T) => {
    camera(g, { z: punch(T, 18.22) * 1.0, x: 540, y: 960 }, () => {
      space(g, T); blackHole(g, T, 760, 1240, 260); astro(g, T, 560, 900, 0.42, { expr: 'tense' });
      g.fillStyle = '#c8ccd8'; rr(g, 40, 300, 360, 220, 60); g.fill(); g.fillStyle = '#9fd0ff'; ell(g, 220, 400, 80, 70); g.fill();
      g.save(); g.beginPath(); ell(g, 220, 400, 78, 68); g.clip(); person(g, { c: 'P1', x: 220, y: 640, s: 0.5, t: T, expr: 'shock', still: true, noQA: true, noShadow: true }); g.restore();
      g.strokeStyle = 'rgba(255,255,255,.5)'; g.setLineDash([12, 12]); g.lineWidth = 4; g.beginPath(); g.moveTo(300, 440); g.lineTo(540, 860); g.stroke(); g.setLineDash([]);
    });
    pill(g, T, 18.6, 'YOUR FRIEND', 220, 590, 40, '#fff');
    hostBubble(g, T, 'he never falls in?!', 690, 250, 19.6, 22.4, 380, 340);
  }],
  // G — you slow down, turn red, freeze and fade
  [22.62, 29.66, 1700, (g, T) => {
    const slow = prog(T, 22.8, 28.0);
    camera(g, { z: punch(T, 22.62) * 1.0, x: 540, y: 960 }, () => {
      space(g, T); g.save(); g.translate(540, 2200); blackHole(g, T, 0, 0, 950); g.restore();
      astro(g, T * (1 - slow * 0.95), 540, lerp(820, 960, Math.sqrt(slow)), 0.72, { red: prog(T, 24.4, 26.5), alpha: 1 - prog(T, 27.0, 29.2), expr: 'tense', pose: 'idle' });
    });
    clockFace(g, 900, 360, 90, 3 + (T - 22.62) * (1 - slow) * 2);
    pill(g, T, 23.0, 'SLOWER...', 260, 360, 46, '#fff');
    if (T > 25.0) pill(g, T, 25.0, 'FROZEN 🥶', 540, 1480, 64, '#ff8a7a');
  }],
  // H — for you: keep falling, no way back
  [29.66, 34.54, 1700, (g, T) => {
    camera(g, { z: punch(T, 29.66) * 1.0, x: 540, y: 960 }, () => {
      g.fillStyle = '#000'; g.fillRect(-400, -400, W + 800, H + 800);
      const r = rng(9); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 70; i++) { const a = r() * Math.PI * 2, d = ((r() + (T - 29.66) * 0.5) % 1); g.strokeStyle = `rgba(255,190,120,${d})`; g.lineWidth = 3; g.beginPath(); g.moveTo(540 + Math.cos(a) * d * 900, 960 + Math.sin(a) * d * 900); g.lineTo(540 + Math.cos(a) * (d * 900 + 80), 960 + Math.sin(a) * (d * 900 + 80)); g.stroke(); } g.restore();
      astro(g, T, 540, 760, 0.8, { expr: 'tense', pose: 'idle', rot: T * 0.6 });
    });
    pill(g, T, 31.8, 'NO WAY BACK', 540, 1500, 72, '#ff6a5a');
  }],
  // I — end card
  [34.54, 38.68, 1640, (g, T) => endCard2(g, T, 34.54, 38.68, (o, t) => { space(o, t); blackHole(o, t, 540, 700, 200); }, 'FOLLOW FOR MORE', 'WHAT IFS 🕳️')],
];
export function draw(g, T) { runShots(g, T, SHOTS); }
