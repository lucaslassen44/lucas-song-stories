// h_molasses.js — The Great Molasses Flood (Boston, 1919)
import { runShots, punch, pill, harbor, tank, molassesWave, dateCard, bigStat, hostBubble, endCard2, SOLDIER,
  person, PAL, camera, text, rr, ell, poly, linGrad, glow, clamp, lerp, prog, ease, pulse, rng, W, H, S } from './kit2.js';

S.beat0 = 0; S.period = 60 / 92;
const WORKER = { skin: '#f0c8a8', hair: 'short', hairCol: '#5a3a2a', eye: '#3a2a1a', top: 'jacket', topCol: '#4a5a7a', pants: '#3a3a4a', shoes: '#2a1a10' };
const LADY = { skin: '#f3d6be', hair: 'bun', hairCol: '#6a3a1e', eye: '#3a2a1a', top: 'tee', topCol: '#7a4a5a', dress: '#7a4a5a', pants: '#f3d6be', shoes: '#2a1a10', female: true };
const drip = (g, T, x, y, i) => { const d = (T * 0.8 + i * 0.37) % 1; g.fillStyle = '#3a1e0e'; rr(g, x - 6, y, 12, 30 + d * 60, 6); g.fill(); ell(g, x, y + 30 + d * 60, 10, 12); g.fill(); };

const SHOTS = [
  // A — hook: a wave of molasses
  [0.0, 4.94, 1700, (g, T) => {
    const wx = lerp(80, 640, ease.out(prog(T, 0.2, 4.6)));
    camera(g, { z: lerp(1.05, 1.15, prog(T, 0, 4.9)), x: 540, y: 1100 }, () => {
      harbor(g, T);
      person(g, { c: LADY, x: 940, y: 1700, s: 1.0, t: T, expr: 'shock', pose: 'head', facing: -0.6, lookX: -1, z: 0.9, id: 'lady' });
      molassesWave(g, T, wx, 700);
    });
    dateCard(g, T, 0.5, '1919', 'BOSTON');
    pill(g, T, 2.2, 'MOLASSES?!', 540, 580, 70, '#ffb070');
  }, 'cut'],
  // B — a giant tank, over two million gallons
  [4.94, 11.1, 1700, (g, T) => {
    camera(g, { z: punch(T, 4.94) * lerp(1.1, 1.0, ease.out(prog(T, 4.9, 7))), x: 540, y: 1050 }, () => {
      harbor(g, T); tank(g, 540, 1400, 1.25, 0, '#8a8a94');
      person(g, { c: WORKER, x: 200, y: 1700, s: 0.72, t: T, expr: 'neutral', facing: 0.6, lookX: 1, lookY: -0.6, z: 0.9, id: 'w1' });
      person(g, { c: LADY, x: 900, y: 1700, s: 0.7, t: T, expr: 'neutral', facing: -0.6, lookX: -1, lookY: -0.6, z: 0.9, id: 'lady' });
    });
    bigStat(g, T, 6.0, '2.3 MILLION', 'GALLONS OF SYRUP', 540, 420);
  }],
  // C — it leaks; they paint it brown
  [11.1, 16.78, 1700, (g, T) => {
    const paint = prog(T, 13.6, 16.4);
    camera(g, { z: punch(T, 11.1) * 1.0, x: 540, y: 1050 }, () => {
      harbor(g, T); tank(g, 540, 1400, 1.25, 0, '#8a8a94');
      if (paint < 0.6) [[380, 900], [520, 1060], [700, 980], [610, 1200]].forEach(([x, y], i) => drip(g, T, x, y, i));
      g.fillStyle = '#3a2214'; rr(g, 230, lerp(1380, 640, paint), 620, 1380 - lerp(1380, 640, paint), 10); g.fill();
      g.strokeStyle = '#8a6a4a'; g.lineWidth = 10; g.beginPath(); g.moveTo(860, 1700); g.lineTo(960, 900); g.moveTo(940, 1700); g.lineTo(1040, 900); g.stroke(); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(870 + i * 15, 1620 - i * 130); g.lineTo(950 + i * 15, 1620 - i * 130); g.stroke(); }
      person(g, { c: WORKER, x: 920, y: 1700, s: 0.95, t: T, expr: 'forced', pose: paint > 0 ? 'wave' : 'idle', facing: -0.6, lookX: -1, z: 0.9, id: 'w1' });
    });
    if (T < 13.6) pill(g, T, 11.4, 'LEAKING 💧', 540, 420, 64, '#fff');
    else pill(g, T, 13.7, 'PAINT IT BROWN 🤫', 540, 420, 60, '#ffb070');
  }],
  // D — January 15th: warm day, then rivets popping
  [16.78, 24.46, 1700, (g, T) => {
    const shake = T > 20.6 ? Math.sin(T * 60) * 6 * prog(T, 20.6, 24) : 0;
    camera(g, { z: punch(T, 16.78) * lerp(1.0, 1.12, prog(T, 20.6, 24.4)), x: 540 + shake, y: 1050 }, () => {
      harbor(g, T); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 880, 300, 300, '#fff0a0', 0.35); g.restore();
      tank(g, 540, 1400, 1.25, 0);
      [[300, 760], [780, 840], [340, 1080], [760, 1180], [420, 920], [700, 700]].forEach(([x, y], i) => { const t0 = 20.8 + i * 0.4; const k = prog(T, t0, t0 + 0.25); if (k > 0 && k < 1) { g.fillStyle = `rgba(255,230,140,${1 - k})`; for (let j = 0; j < 6; j++) { const a = j / 6 * Math.PI * 2; ell(g, x + Math.cos(a) * k * 60, y + Math.sin(a) * k * 60, 7, 7); g.fill(); } text(g, 'POP', x, y - 50, { size: 44, color: '#fff', shadow: 'rgba(0,0,0,.7)' }); } });
    });
    dateCard(g, T, 17.0, 'JAN 15', 'UNUSUALLY WARM ☀️');
  }],
  // E — the tank bursts: a 25-foot wave
  [24.46, 32.46, 1700, (g, T) => {
    const burst = ease.out(prog(T, 24.5, 25.3)), wx = lerp(300, 1500, ease.inOut(prog(T, 25.0, 31.5)));
    camera(g, { z: punch(T, 24.46, 0.12) * 1.0, x: 540, y: 1050 }, () => {
      harbor(g, T, { dark: true }); tank(g, 260, 1400, 1.0, burst);
      g.fillStyle = '#6a4a2a'; rr(g, 820, 1520, 220, 120, 10); g.fill(); [870, 990].forEach(x => { g.fillStyle = '#2a1a10'; ell(g, x, 1650, 34, 34); g.fill(); });
      molassesWave(g, T, wx, lerp(200, 760, burst));
    });
    if (T > 25.6) pill(g, T, 25.6, '25 FT WAVE 🌊', 540, 420, 66, '#ffb070');
    if (T > 28.4) pill(g, T, 28.4, '~35 MPH', 540, 600, 56, '#fff');
  }, 'cut'],
  // F — aftermath: rescuers waded through it for days
  [32.46, 37.58, 1700, (g, T) => {
    camera(g, { z: punch(T, 32.46) * 1.0, x: 540, y: 1100 }, () => {
      harbor(g, T, { dark: true });
      [[260, 1720, 0], [560, 1740, 1], [840, 1720, 2]].forEach(([x, y, i]) => person(g, { c: i === 1 ? SOLDIER : WORKER, x: x + Math.sin(T * 0.8 + i) * 10, y, s: 0.95, t: T, expr: 'sad', pose: i === 2 ? 'head' : 'idle', z: 0.9, id: 'r' + i }));
      g.fillStyle = '#3a1e0e'; g.fillRect(-400, 1560, W + 800, 900); g.fillStyle = 'rgba(255,200,140,.12)'; for (let i = 0; i < 8; i++) { ell(g, (i * 173 + T * 20) % 1300 - 100, 1580 + (i % 3) * 60, 70, 10); g.fill(); }
    });
    pill(g, T, 32.7, '21 LIVES LOST', 540, 420, 62, '#fff');
  }, 'dip'],
  // G — decades later you could still smell it
  [37.58, 43.02, 1700, (g, T) => {
    camera(g, { z: punch(T, 37.58) * lerp(1.0, 1.08, prog(T, 37.6, 43)), x: 540, y: 1100 }, () => {
      harbor(g, T); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 880, 300, 320, '#fff0a0', 0.4); g.restore();
      person(g, { c: 'YOU', x: 540, y: 1720, s: 1.05, t: T, expr: T > 40 ? 'shock' : 'neutral', pose: 'pockets', lookY: -0.2, z: 0.9, id: 'you' });
      g.strokeStyle = 'rgba(140,90,50,.6)'; g.lineWidth = 8; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); for (let j = 0; j <= 20; j++) { const y = 1600 - j * 30, x = 700 + i * 30 + Math.sin(j * 0.6 + T * 3 + i) * 20 + j * 8; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    });
    pill(g, T, 38.0, 'DECADES LATER...', 540, 380, 56, '#fff');
    hostBubble(g, T, '*sniff* ...syrup?', 560, 760, 40.0, 42.9, 560, 980);
  }],
  // H — end card
  [43.02, 47.88, 1640, (g, T) => endCard2(g, T, 43.02, 47.88, (o, t) => harbor(o, t), 'FOLLOW FOR MORE', "HISTORY THEY DIDN'T TEACH YOU")],
];
export function draw(g, T) { runShots(g, T, SHOTS); }
