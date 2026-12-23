// h_moon.js — What if the Moon disappeared?
import { runShots, punch, pill, space, earth, moonBody, sparkles, dust, endCard2, hostBubble, arrowTo,
  person, PAL, camera, skyline, text, rr, ell, poly, linGrad, glow, clamp, lerp, prog, ease, pulse, rng, W, H, S } from './kit2.js';

S.beat0 = 0; S.period = 60 / 70;
function nightHill(g, T, dark = 0, moonA = 1, moonY = 520) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0a0c2a', '#1a1c4a', '#2a2a5a']); g.fillRect(-400, -400, W + 800, H + 800);
  const r = rng(2); for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`; ell(g, r() * W, r() * 1200, 1.5 + r() * 2, 1.5 + r() * 2); g.fill(); }
  moonBody(g, 760, moonY, 110, moonA);
  if (moonA > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = moonA; glow(g, 540, 1300, 900, '#8a9aff', 0.12); g.restore(); }
  skyline(g, -400, 1180, W + 800, 360, 17, { col: '#14143a', lit: 0.3 });
  g.fillStyle = '#1e2a3e'; poly(g, [[-400, 1500], [300, 1380], [800, 1420], [1480, 1360], [1480, 2200], [-400, 2200]]); g.fill();
  if (dark > 0) { g.fillStyle = `rgba(0,0,8,${0.75 * dark})`; g.fillRect(-400, -400, W + 800, H + 800); }
}
function owl(g, x, y, s, T, i) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#6a5040'; ell(g, 0, 0, 70, 90); g.fill(); g.fillStyle = '#8a7060'; ell(g, 0, 20, 46, 60); g.fill(); const look = Math.sin(T * 2.4 + i * 2) * 10; [-30, 30].forEach(dx => { g.fillStyle = '#ffe680'; ell(g, dx, -30, 26, 26); g.fill(); g.fillStyle = '#111'; ell(g, dx + look, -30, 11, 11); g.fill(); }); g.fillStyle = '#e8a030'; poly(g, [[-8, -12], [8, -12], [0, 6]]); g.fill(); g.restore(); }

const SHOTS = [
  // A — the Moon vanishes
  [0.0, 4.14, 1700, (g, T) => {
    const gone = ease.in(prog(T, 2.0, 2.5));
    camera(g, { z: lerp(1.0, 1.1, prog(T, 0, 4.1)), x: 540, y: 1050 }, () => {
      nightHill(g, T, gone * 0.4, 1 - gone);
      person(g, { c: 'YOU', x: 380, y: 1700, s: 1.0, t: T, back: T < 2.2, expr: 'shock', pose: T > 2.4 ? 'head' : 'pockets', z: 0.9, id: 'you' });
    });
    if (T > 2.0 && T < 3.2) { const k = prog(T, 2.0, 3.2); g.save(); g.translate(760, 520); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; g.fillStyle = `rgba(255,246,216,${1 - k})`; ell(g, Math.cos(a) * k * 260, Math.sin(a) * k * 260, 12, 12); g.fill(); } g.restore(); }
    pill(g, T, 0.4, 'WHAT IF...', 540, 300, 64, '#fff');
  }, 'cut'],
  // B — the nights get really dark
  [4.14, 9.18, 1700, (g, T) => {
    camera(g, { z: punch(T, 4.14) * 1.04, x: 540, y: 1050 }, () => {
      nightHill(g, T, 1, 0);
      person(g, { c: 'YOU', x: 540, y: 1700, s: 1.05, t: T, expr: 'tense', pose: 'phone', phone: true, z: 0.9, id: 'you' });
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,250,210,.22)'; poly(g, [[580, 1330], [1200, 900], [1200, 1300]]); g.fill(); g.restore();
    });
    pill(g, T, 5.0, 'NO MOONLIGHT. EVER.', 540, 420, 56, '#fff');
  }],
  // C — tides shrink to a third
  [9.18, 15.82, 1760, (g, T) => {
    const gone = ease.inOut(prog(T, 12.4, 13.6)), bulge = lerp(1, 0.33, gone);
    camera(g, { z: punch(T, 9.18) * 1.0, x: 540, y: 960 }, () => {
      space(g, T);
      g.fillStyle = 'rgba(80,170,255,.55)'; g.beginPath(); g.ellipse(420, 960, 250 + 90 * bulge, 250, 0, 0, Math.PI * 2); g.fill();
      earth(g, 420, 960, 250, T * 0.05);
      moonBody(g, 940, 960, 70, 1 - gone);
      if (gone < 1) arrowTo(g, 860, 960, 700, 960, 1, 'rgba(255,255,255,.6)');
    });
    pill(g, T, 9.6, 'TIDES', 540, 360, 70);
    if (T > 13.6) pill(g, T, 13.6, 'ONLY ⅓ AS BIG', 540, 1460, 64, '#8fd0ff');
  }],
  // D — moonlight animals get lost
  [15.82, 21.98, 1700, (g, T) => {
    camera(g, { z: punch(T, 15.82) * lerp(1.0, 1.08, prog(T, 15.8, 21.9)), x: 540, y: 1000 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#05060f', '#0a0c1a', '#10121e']); g.fillRect(-400, -400, W + 800, H + 800);
      g.fillStyle = '#141a14'; [[100, 0.9], [420, 1.1], [760, 0.95], [1000, 1.2]].forEach(([x, s]) => { g.fillRect(x - 30, 600, 60, 1400); ell(g, x, 600, 260 * s, 320 * s); g.fill(); });
      g.fillStyle = '#2a2014'; g.fillRect(-400, 1080, W + 800, 30);
      [[200, 1000], [540, 990], [860, 1000]].forEach(([x, y], i) => { owl(g, x, y, 1.0, T, i); text(g, '?', x + 80, y - 120 + Math.sin(T * 3 + i) * 10, { size: 90, color: PAL.yellow }); });
    });
    pill(g, T, 16.4, 'LOST 😵', 540, 1460, 70, '#fff');
  }],
  // E — the scariest part takes longer
  [21.98, 24.94, 1700, (g, T) => {
    camera(g, { z: punch(T, 21.98) * lerp(1.0, 1.25, ease.inOut(prog(T, 22, 24.9))), x: 540, y: 960 }, () => { space(g, T); earth(g, 540, 960, 330, T * 0.05); });
    g.fillStyle = `rgba(120,0,20,${0.25 * prog(T, 22.6, 24.4)})`; g.fillRect(0, 0, W, H);
  }, 'fade'],
  // F — Earth's tilt starts to wobble
  [24.94, 31.26, 1760, (g, T) => {
    const w = ease.in(prog(T, 26.5, 31.2)), tilt = 0.41 + Math.sin(T * 2.2) * (0.05 + w * 0.6);
    camera(g, { z: punch(T, 24.94) * 1.0, x: 540, y: 960 }, () => {
      space(g, T);
      g.save(); g.translate(540, 960); g.rotate(tilt); g.strokeStyle = PAL.yellow; g.lineWidth = 10; g.setLineDash([30, 20]); g.beginPath(); g.moveTo(0, -470); g.lineTo(0, 470); g.stroke(); g.setLineDash([]); g.restore();
      earth(g, 540, 960, 320, T * 0.4);
      moonBody(g, 940, 520, 50, 1 - prog(T, 25.2, 25.8));
    });
    pill(g, T, 25.4, 'TILT', 540, 330, 64);
    if (T > 27.4) pill(g, T, 27.4, 'WOBBLE', 540, 1530, 80, '#ff6a5a');
  }],
  // G — seasons swing between ice ages and heat
  [31.26, 37.42, 1760, (g, T) => {
    const sw = T < 34.4 ? 1 : (T < 36.6 ? -1 : Math.sin((T - 36.6) * 9));
    camera(g, { z: punch(T, 31.26) * 1.0, x: 540, y: 960 }, () => {
      space(g, T);
      earth(g, 540, 940, 320, T * 0.05, { land: sw > 0 ? '#eef6ff' : '#c8642a', ocean: sw > 0 ? '#7ab8e8' : '#2a5a9a', clouds: false });
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 540, 940, 520, sw > 0 ? '#8fd0ff' : '#ff6a2a', 0.25 * Math.abs(sw)); g.restore();
    });
    pill(g, T, 31.4, sw > 0 ? '🥶 ICE AGE' : '🥵 SCORCHING', 540, 1440, 70, sw > 0 ? '#bfe6ff' : '#ffb07a');
    pill(g, T, 32.0, 'MILLIONS OF YEARS', 540, 330, 50, '#fff');
  }],
  // H — say thanks to the Moon
  [37.42, 40.7, 1700, (g, T) => {
    camera(g, { z: punch(T, 37.42) * 1.04, x: 540, y: 1050 }, () => {
      nightHill(g, T, 0, 1);
      person(g, { c: 'YOU', x: 380, y: 1700, s: 1.0, t: T, expr: 'happy', pose: 'wave', facing: 0.5, lookX: 1, lookY: -0.5, z: 0.9, id: 'you' });
    });
    hostBubble(g, T, 'thanks moon 🌙', 420, 760, 37.8, 40.5, 400, 950);
  }],
  // I — end card
  [40.7, 46.12, 1640, (g, T) => endCard2(g, T, 40.7, 46.12, (o, t) => nightHill(o, t, 0, 1), 'WHAT SHOULD I DO NEXT?', 'COMMENT A WHAT IF 👇')],
];
export function draw(g, T) { runShots(g, T, SHOTS); }
