// h_rabbits.js — Napoleon vs the rabbits (1807)
import { runShots, punch, pill, rabbit, bicorne, dateCard, bigStat, hostBubble, endCard2, NAPOLEON, paperBg, sparkles,
  person, PAL, camera, text, rr, ell, poly, linGrad, glow, clamp, lerp, prog, ease, pulse, rng, W, H, S, walkTo, walkPh } from './kit2.js';

S.beat0 = 0; S.period = 60 / 104;
const BERTHIER = { ...NAPOLEON, hairCol: '#8a6a4a', topCol: '#2a3a7a', skin: '#f0cdb0' };
const OFFICER = { ...NAPOLEON, hairCol: '#2a1a10', topCol: '#3a4a8a', skin: '#e8c4a4' };
function meadow(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1200, ['#8ac8f0', '#bfe0f4', '#e8f4f0']); g.fillRect(-400, -400, W + 800, 1700);
  g.fillStyle = '#fff'; [[200, 300], [760, 220]].forEach(([x, y]) => { ell(g, x + Math.sin(T * 0.2) * 20, y, 110, 40); g.fill(); ell(g, x + 60, y - 30, 70, 40); g.fill(); });
  g.fillStyle = '#7ab85a'; poly(g, [[-400, 1100], [200, 960], [700, 1040], [1480, 940], [1480, 1300], [-400, 1300]]); g.fill();
  g.fillStyle = '#3a7a3a'; [[60, 980], [180, 1000], [940, 960], [1040, 990]].forEach(([x, y]) => { ell(g, x, y, 70, 90); g.fill(); });
  g.fillStyle = '#8acb64'; g.fillRect(-400, 1200, W + 800, 1000); g.fillStyle = '#7aba54'; for (let i = 0; i < 60; i++) { rr(g, (i * 97) % 1300 - 100, 1230 + (i * 53) % 700, 6, 26, 3); g.fill(); }
}
function cage(g, x, y, s, open) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#8a6a3a'; g.fillRect(-90, -120, 180, 12); g.fillRect(-90, -10, 180, 12); g.strokeStyle = '#6a4a2a'; g.lineWidth = 8; for (let i = 0; i < 7; i++) { if (open > 0.5 && i > 4) continue; g.beginPath(); g.moveTo(-84 + i * 28, -112); g.lineTo(-84 + i * 28, -4); g.stroke(); } g.restore(); }
function carriage(g, x, y, s, T, moving) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(0,0,0,.25)'; ell(g, 0, 6, 280, 20); g.fill(); g.fillStyle = '#2a3a6a'; rr(g, -220, -320, 440, 240, 30); g.fill(); g.fillStyle = '#d8b04a'; g.fillRect(-220, -200, 440, 10); g.fillStyle = '#bfe0ff'; rr(g, -160, -290, 120, 90, 10); g.fill(); rr(g, 40, -290, 120, 90, 10); g.fill(); [-150, 150].forEach(wx => { g.save(); g.translate(wx, -50); g.rotate(moving ? T * 8 : 0); g.strokeStyle = '#3a2a1a'; g.lineWidth = 10; ell(g, 0, 0, 54, 54); g.stroke(); for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(-54, 0); g.lineTo(54, 0); g.stroke(); } g.restore(); }); g.restore(); }
const nap = (g, T, x, y, s, o = {}) => { person(g, { c: NAPOLEON, x, y, s, t: T, z: 0.9, id: o.noQA ? undefined : 'nap', noQA: o.noQA, ...o }); bicorne(g, x, y - (o.bob || 0) * 0, s); };

const SHOTS = [
  // A — hook: conqueror of Europe... defeated by rabbits
  [0.0, 5.82, 1700, (g, T) => {
    const pile = ease.out(prog(T, 3.4, 4.6));
    camera(g, { z: lerp(1.0, 1.12, prog(T, 0, 5.8)), x: 540, y: 1150 }, () => {
      meadow(g, T);
      nap(g, T, 540, 1700, 1.05, { expr: pile > 0.2 ? 'shock' : 'smile', pose: pile > 0.2 ? 'cover' : 'hips' });
      [[300, 1720], [420, 1740], [660, 1730], [780, 1710], [480, 1460], [600, 1300], [540, 1120]].forEach(([x, y], i) => { const k = clamp(pile * 7 - i); if (k > 0) rabbit(g, lerp(i % 2 ? 1300 : -200, x, k), y, 0.75, T, { flip: i % 2 === 1, ph: i }); });
    });
    pill(g, T, 0.4, 'NAPOLEON 👑', 540, 330, 64, '#fff');
    if (T > 3.6) pill(g, T, 3.6, 'DEFEATED BY... RABBITS', 540, 520, 54, '#ff8a7a');
  }, 'cut'],
  // B — 1807: a celebration rabbit hunt
  [5.82, 11.66, 1700, (g, T) => {
    camera(g, { z: punch(T, 5.82) * 1.0, x: 540, y: 1150 }, () => {
      meadow(g, T);
      person(g, { c: OFFICER, x: 220, y: 1680, s: 0.92, t: T, expr: 'happy', pose: 'cheer', z: 0.9, id: 'o1' }); bicorne(g, 220, 1680, 0.92);
      nap(g, T, 540, 1720, 1.02, { expr: 'happy', pose: T > 8.5 ? 'hips' : 'cheer', talk: T > 9 && T < 11 });
      person(g, { c: OFFICER, x: 860, y: 1680, s: 0.92, t: T, expr: 'happy', pose: 'wave', z: 0.9, id: 'o2' }); bicorne(g, 860, 1680, 0.92);
    });
    dateCard(g, T, 6.0, '1807', 'VICTORY PARTY 🎉');
    hostBubble(g, T, "let's hunt rabbits!", 560, 680, 8.8, 11.5, 560, 900);
  }],
  // C — hundreds of rabbits rounded up
  [11.66, 15.34, 1700, (g, T) => {
    camera(g, { z: punch(T, 11.66) * 1.0, x: 540, y: 1150 }, () => {
      meadow(g, T);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { cage(g, 140 + i * 200, 1500 + r * 160, 0.9, 0); rabbit(g, 140 + i * 200, 1486 + r * 160, 0.45, T, { ph: i + r }); }
      person(g, { c: BERTHIER, x: 540, y: 1880, s: 1.0, t: T, expr: 'happy', pose: 'hips', z: 1.1, id: 'ber' }); bicorne(g, 540, 1880, 1.0);
    });
    bigStat(g, T, 11.9, 'HUNDREDS', 'OF RABBITS', 540, 460);
  }],
  // D — they were farm rabbits, not scared of people
  [15.34, 21.02, 1700, (g, T) => {
    camera(g, { z: punch(T, 15.34) * lerp(1.0, 1.08, prog(T, 15.3, 21)), x: 540, y: 1150 }, () => {
      meadow(g, T);
      g.fillStyle = '#a8784a'; g.fillRect(-400, 1180, W + 800, 18); for (let i = -1; i < 9; i++) g.fillRect(i * 150, 1120, 14, 100);
      person(g, { c: { skin: '#f0c8a8', hair: 'short', hairCol: '#6a4a2a', eye: '#3a2a1a', top: 'tee', topCol: '#a8783a', pants: '#4a3a2a', shoes: '#2a1a10' }, x: 320, y: 1700, s: 1.0, t: T, expr: 'happy', pose: 'wave', z: 0.9, id: 'farmer' });
      [[560, 1720], [700, 1700], [840, 1730], [640, 1620], [780, 1600]].forEach(([x, y], i) => rabbit(g, x, y, 0.6, T, { flip: true, ph: i, col: ['#d8cbb8', '#f4f0e8', '#8a6a4a'][i % 3] }));
      g.fillStyle = '#ff8a2a'; poly(g, [[380, 1240], [410, 1380], [350, 1250]]); g.fill();
    });
    pill(g, T, 15.6, 'FARM RABBITS 🥕', 540, 420, 62, PAL.yellow);
    if (T > 18.2) pill(g, T, 18.2, 'NOT SCARED OF PEOPLE', 540, 600, 50, '#fff');
  }],
  // E — they thought Napoleon was bringing food
  [21.02, 23.58, 1700, (g, T) => {
    camera(g, { z: punch(T, 21.02) * 1.06, x: 540, y: 1150 }, () => {
      meadow(g, T); rabbit(g, 540, 1720, 1.6, T, { flip: true });
      g.fillStyle = '#fff'; ell(g, 760, 760, 200, 150); g.fill(); ell(g, 640, 930, 30, 30); g.fill(); ell(g, 600, 1000, 18, 18); g.fill();
      g.save(); g.beginPath(); ell(g, 760, 760, 190, 140); g.clip(); nap(g, T, 720, 1000, 0.5, { expr: 'smile', noQA: true, still: true }); g.fillStyle = '#ff8a2a'; poly(g, [[820, 700], [860, 860], [790, 710]]); g.fill(); g.restore();
    });
    pill(g, T, 21.3, 'FOOD?! 🤤', 540, 420, 66, '#fff');
  }],
  // F — cages open: the rabbits CHARGE
  [23.58, 28.06, 1700, (g, T) => {
    const run = ease.in(prog(T, 24.4, 27.6));
    camera(g, { z: punch(T, 23.58) * 1.0, x: 540, y: 1150 }, () => {
      meadow(g, T);
      nap(g, T, 860, 1720, 1.0, { expr: run > 0.3 ? 'shock' : 'smile', facing: -0.6, lookX: -1, pose: run > 0.3 ? 'cover' : 'hips' });
      const r = rng(17); for (let i = 0; i < 14; i++) { const x0 = 60 + (i % 5) * 90 + r() * 40, y0 = 1480 + Math.floor(i / 5) * 130 + r() * 60; rabbit(g, lerp(x0, x0 + 360, run), y0, 0.5, T, { hop: run > 0, ph: i, speed: 14 }); }
      if (run === 0) [140, 300].forEach(x => cage(g, x, 1600, 1.0, prog(T, 23.8, 24.3)));
    });
    if (T > 24.6) pill(g, T, 24.6, 'CHARGE!!', 540, 460, 96, '#ff6a5a');
  }],
  // G — they climb his legs
  [28.06, 33.82, 1700, (g, T) => {
    camera(g, { z: punch(T, 28.06) * lerp(1.0, 1.15, prog(T, 28, 33.8)), x: 540 + Math.sin(T * 14) * 6, y: 1100 }, () => {
      meadow(g, T);
      nap(g, T, 540, 1740, 1.1, { expr: 'shock', pose: Math.sin(T * 7) > 0 ? 'cheer' : 'cover' });
      [[420, 1760], [660, 1760], [360, 1700], [720, 1720], [300, 1780], [780, 1790]].forEach(([x, y], i) => rabbit(g, x, y, 0.55, T, { flip: x > 540, hop: true, ph: i }));
      [[500, 1500], [580, 1380], [520, 1260]].forEach(([x, y], i) => { if (T > 29.0 + i * 0.8) rabbit(g, x, y, 0.42, T, { flip: i % 2 === 0, ph: i }); });
    });
    pill(g, T, 28.3, 'THEY KEPT COMING 🐇', 540, 420, 58, '#fff');
  }],
  // H — the Emperor retreats to his carriage
  [33.82, 36.86, 1700, (g, T) => {
    const [nx, nw] = walkTo(T, 33.9, 35.0, 300, 700); const inside = T > 35.0, drive = ease.in(prog(T, 35.3, 36.8));
    camera(g, { z: punch(T, 33.82) * 1.0, x: 540, y: 1150 }, () => {
      meadow(g, T);
      carriage(g, 760 + drive * 900, 1720, 1.0, T, drive > 0);
      if (!inside) nap(g, T, nx, 1700, 0.95, { walk: nw ? walkPh(T) * 1.6 : null, expr: 'shock', facing: 0.6, lookX: 1 });
      for (let i = 0; i < 6; i++) rabbit(g, lerp(80, 480, prog(T, 34.0, 36.8)) + i * 70 - 200, 1760 + (i % 2) * 40, 0.5, T, { hop: true, ph: i });
    });
    pill(g, T, 34.2, 'RETREAT!! 🏃', 540, 440, 76, '#fff');
  }],
  // I — at least, that's how the story goes
  [36.86, 39.6, 1700, (g, T) => {
    camera(g, { z: punch(T, 36.86) * 1.02, x: 540, y: 960 }, () => {
      paperBg(g, T);
      g.fillStyle = '#e8d8b0'; rr(g, 160, 520, 760, 820, 20); g.fill(); g.strokeStyle = '#8a6a3a'; g.lineWidth = 6; rr(g, 160, 520, 760, 820, 20); g.stroke();
      text(g, 'MEMOIRS', 540, 620, { size: 64, color: '#4a3a2a' }); g.fillStyle = '#a8946a'; for (let i = 0; i < 10; i++) g.fillRect(220, 700 + i * 52, 640 - (i % 3) * 80, 12);
      rabbit(g, 760, 1300, 0.7, T, { flip: true });
    });
    pill(g, T, 37.1, 'ACCORDING TO THE STORY 📜', 540, 330, 50, '#fff');
  }],
  // J — end card
  [39.6, 44.84, 1640, (g, T) => endCard2(g, T, 39.6, 44.84, (o, t) => meadow(o, t), 'FOLLOW FOR MORE', 'HISTORY THAT SOUNDS FAKE')],
];
export function draw(g, T) { runShots(g, T, SHOTS); }
