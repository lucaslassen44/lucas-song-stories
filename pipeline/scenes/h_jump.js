// h_jump.js — What if everyone on Earth jumped at once?
import { runShots, punch, pill, space, earth, bigStat, hostBubble, endCard2, arrowTo, CAST,
  person, PAL, camera, text, rr, ell, poly, linGrad, glow, clamp, lerp, prog, ease, pulse, rng, W, H, S } from './kit2.js';

S.beat0 = 0; S.period = 60 / 104;
const crowdCols = ['#e85a4a', '#4a8ae8', '#4ab86a', '#e8b84a', '#a85ae8', '#e87ab8', '#4ac8c8', '#f08a3a'];
function field(g, T, sky = ['#7ac0f0', '#a8d8f4', '#e0f0f4']) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1100, sky); g.fillRect(-400, -400, W + 800, 1600);
  g.fillStyle = '#7ab860'; g.fillRect(-400, 1050, W + 800, 1400);
}
function crowd(g, T, rows, y0, k, jump = 0) { // tiny heads+shoulders, k = density 0..1
  const r = rng(9);
  for (let row = 0; row < rows; row++) { const y = y0 + row * 34, sc = 0.6 + row * 0.04, n = Math.floor(lerp(4, 34, k)); for (let i = 0; i < n; i++) { const x = (i + (row % 2) * 0.5) * (1200 / n) - 60 + r() * 10; const j = jump * Math.max(0, Math.sin(clamp((jump > 0 ? 1 : 0)) * Math.PI)) ; const hop = jump > 0 ? Math.abs(Math.sin((T * 4 + r() * 0.3) * Math.PI / 2)) * 40 * jump : 0; g.fillStyle = crowdCols[(i + row * 3) % 8]; rr(g, x - 16 * sc, y - hop - 10 * sc, 32 * sc, 40 * sc, 12 * sc); g.fill(); g.fillStyle = ['#f3d2b4', '#c89070', '#8a5a3a', '#e8b890'][(i + row) % 4]; ell(g, x, y - hop - 22 * sc, 12 * sc, 12 * sc); g.fill(); } }
}
function usMap(g, T, k) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#bfe0f4', '#d8ecf8']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#8ac870'; poly(g, [[120, 700], [420, 660], [700, 680], [900, 720], [960, 820], [920, 1000], [780, 1080], [600, 1140], [520, 1220], [440, 1120], [260, 1080], [140, 960]]); g.fill();
  g.fillStyle = '#e85a4a'; const s = lerp(30, 10, k); rr(g, 900 - s / 2, 760 - s / 2, s, s, 3); g.fill(); g.strokeStyle = '#e85a4a'; g.lineWidth = lerp(6, 2, k); ell(g, 900, 760, s * (1.5 + pulse(T, 2)), s * (1.5 + pulse(T, 2))); g.stroke();
}

const SHOTS = [
  // A — hook: 8 billion people jump
  [0.0, 4.86, 1700, (g, T) => {
    const j = T > 2.4 ? 1 : 0;
    camera(g, { z: lerp(1.0, 1.1, prog(T, 0, 4.8)), x: 540, y: 1000 }, () => { field(g, T); crowd(g, T, 22, 1080, 1, j); });
    bigStat(g, T, 0.4, '8 BILLION', 'JUMP AT ONCE', 540, 420);
  }, 'cut'],
  // B — packed shoulder to shoulder
  [4.86, 9.9, 1700, (g, T) => {
    const k = ease.out(prog(T, 5.0, 8.5));
    camera(g, { z: punch(T, 4.86) * lerp(1.15, 1.0, k), x: 540, y: 1000 }, () => { field(g, T); crowd(g, T, 26, 1060, k); person(g, { c: 'YOU', x: 540, y: 1900, s: 0.9, t: T, expr: 'tense', pose: 'clench', z: 1.2, id: 'you' }); });
    pill(g, T, 5.3, 'SHOULDER TO SHOULDER', 540, 420, 54, '#fff');
  }],
  // C — fits in Rhode Island
  [9.9, 13.42, 1720, (g, T) => {
    const k = ease.inOut(prog(T, 10.2, 12.4));
    camera(g, { z: punch(T, 9.9) * lerp(1.0, 2.6, k), x: lerp(540, 900, k), y: lerp(960, 770, k) }, () => usMap(g, T, k));
    pill(g, T, 10.4, 'SIZE OF RHODE ISLAND 📍', 540, 330, 52, '#fff');
  }],
  // D — three, two, one, JUMP
  [13.42, 17.9, 1700, (g, T) => {
    const n = T < 14.5 ? '3' : T < 15.4 ? '2' : T < 16.2 ? '1' : 'JUMP!', j = T > 16.2 ? 1 : 0;
    camera(g, { z: punch(T, 13.42) * 1.0, x: 540, y: 1000 }, () => { field(g, T); crowd(g, T, 22, 1080, 1, j); });
    const pk = T < 16.2 ? 1 + 0.3 * (1 - ((T - 13.6) % 0.9) / 0.9) : 1 + 0.2 * pulse(T, 4);
    g.save(); g.translate(540, 600); g.scale(pk, pk); text(g, n, 0, 0, { size: n.length > 1 ? 180 : 260, color: n.length > 1 ? PAL.yellow : '#fff', shadow: 'rgba(0,0,0,.6)' }); g.restore();
  }, 'cut'],
  // E — Earth moves less than the width of an atom
  [17.9, 22.94, 1760, (g, T) => {
    camera(g, { z: punch(T, 17.9) * lerp(1.0, 1.06, prog(T, 17.9, 23)), x: 540, y: 960 }, () => { space(g, T); earth(g, 540, 960, 380, T * 0.05); });
    arrowTo(g, 540, 1420, 540, 1390, prog(T, 18.4, 18.8), '#ff8a7a');
    bigStat(g, T, 18.6, '< 1 ATOM', 'HOW FAR EARTH MOVES', 540, 340);
    
  }],
  // F — Earth is just way too heavy
  [22.94, 27.18, 1700, (g, T) => {
    camera(g, { z: punch(T, 22.94) * 1.0, x: 540, y: 1000 }, () => {
      field(g, T);
      g.save(); g.translate(540, 1400); g.rotate(0.24); g.fillStyle = '#8a6a4a'; g.fillRect(-460, -14, 920, 28); g.restore();
      g.fillStyle = '#6a4a2a'; poly(g, [[540, 1400], [500, 1500], [580, 1500]]); g.fill();
      g.save(); g.translate(540, 1400); g.rotate(0.24); earth(g, 240, -232, 200, T * 0.1, { atmo: false }); for (let i = 0; i < 7; i++) { const x = -440 + i * 34, hop = Math.abs(Math.sin(T * 5 + i)) * 26; g.fillStyle = crowdCols[i]; rr(g, x - 11, -44 - hop, 22, 30, 8); g.fill(); g.fillStyle = '#f3d2b4'; ell(g, x, -54 - hop, 9, 9); g.fill(); } g.restore();
    });
    pill(g, T, 23.2, 'EARTH = WAY TOO HEAVY 🌍', 540, 420, 52, '#fff');
  }],
  // G — the real problem: getting 8 billion people home
  [27.18, 34.46, 1700, (g, T) => {
    camera(g, { z: punch(T, 27.18) * 1.0, x: 540, y: 1000 }, () => {
      field(g, T, ['#f0a070', '#f4c090', '#f8e0c0']);
      g.fillStyle = '#5a5a62'; g.fillRect(-400, 1300, W + 800, 160); g.fillStyle = '#fff'; for (let i = 0; i < 12; i++) g.fillRect(((i * 140 - T * 40) % 1600) - 200, 1374, 70, 10);
      for (let i = 0; i < 9; i++) { g.fillStyle = crowdCols[i % 8]; rr(g, -60 + i * 140, 1310, 120, 60, 14); g.fill(); g.fillStyle = '#bfe0ff'; rr(g, -40 + i * 140, 1318, 40, 24, 6); g.fill(); }
      crowd(g, T, 10, 1520, 1);
      person(g, { c: 'YOU', x: 540, y: 1900, s: 0.9, t: T, expr: 'sad', pose: 'pockets', z: 1.2, id: 'you' });
    });
    pill(g, T, 27.5, 'THE REAL PROBLEM...', 540, 360, 56, '#fff');
    if (T > 30.0) pill(g, T, 30.0, 'GETTING EVERYONE HOME 🚗', 540, 540, 50, PAL.yellow);
    hostBubble(g, T, 'traffic for YEARS', 760, 1280, 32.0, 34.3, 600, 1500);
  }],
  // H — end card
  [34.46, 38.92, 1640, (g, T) => endCard2(g, T, 34.46, 38.92, (o, t) => field(o, t), 'FOLLOW FOR MORE', 'WHAT IFS 🦘')],
];
export function draw(g, T) { runShots(g, T, SHOTS); }
