// h_dance.js — The Dancing Plague of 1518
import { runShots, punch, pill, oldTown, dateCard, bigStat, hostBubble, endCard2, crowdHeads, sparkles, DANCER,
  person, PAL, camera, text, rr, ell, poly, linGrad, glow, clamp, lerp, prog, ease, pulse, beatIndex, rng, W, H, S } from './kit2.js';

S.beat0 = 0; S.period = 60 / 104;
const PEAS = [['#6a4a3a', '#8a5a3a'], ['#3a5a4a', '#2a3a3a'], ['#7a3a3a', '#4a3a2a'], ['#4a4a6a', '#3a2a2a'], ['#8a7a4a', '#4a3a2a'], ['#5a3a5a', '#3a2a2a']];
const peasant = (i, f) => ({ skin: ['#f0d0b4', '#e0b898', '#f6dcc4', '#c89a78'][i % 4], hair: f ? 'long' : 'short', hairCol: ['#4a2a1a', '#2a1a10', '#8a5a2a', '#1a1410'][i % 4], eye: '#3a2a1a', top: 'tee', topCol: PEAS[i % 6][0], pants: f ? PEAS[i % 6][0] : PEAS[i % 6][1], dress: f ? PEAS[i % 6][0] : undefined, shoes: '#3a2a1a', female: !!f });
const COUNCIL = { skin: '#f0d0b4', hair: 'short', hairCol: '#8a8a8a', eye: '#3a2a1a', top: 'jacket', topCol: '#1e1a2a', pants: '#1e1a2a', shoes: '#141018' };
const MOVES = ['cheer', 'wave', 'hips', 'laugh'];
const dancer = (g, T, c, x, y, s, i, o = {}) => { const b = beatIndex(T), p = pulse(T, 5); person(g, { c, x: x + Math.sin(T * 3 + i) * 14, y, s, t: T, expr: o.expr || (i % 3 ? 'happy' : 'forced'), pose: MOVES[(b + i) % 4], bob: -p * 22 * (o.tired ? 0.3 : 1), tilt: Math.sin(T * 4 + i) * 0.12, z: o.z || 0.8, id: o.id, noQA: !o.id }); };

const SHOTS = [
  // A — hook: a whole city dancing
  [0.0, 6.14, 1700, (g, T) => {
    camera(g, { z: lerp(1.0, 1.1, ease.inOut(prog(T, 0, 6.1))), x: 540, y: 1150 }, () => {
      oldTown(g, T);
      [[120, 1380, 0.62], [330, 1400, 0.64], [560, 1380, 0.62], [790, 1400, 0.64], [990, 1380, 0.62]].forEach(([x, y, s], i) => dancer(g, T, peasant(i, i % 2), x, y, s, i));
      [[220, 1720, 0.95], [540, 1740, 0.98], [860, 1720, 0.95]].forEach(([x, y, s], i) => dancer(g, T, i === 1 ? DANCER : peasant(i + 3, i % 2 === 0), x, y, s, i + 5, { id: 'd' + i, z: 1, expr: 'tense' }));
    });
    dateCard(g, T, 0.5, '1518', 'STRASBOURG');
    pill(g, T, 3.2, "CAN'T STOP 😵", 540, 580, 62, '#ff6a5a');
  }, 'cut'],
  // B — one woman dances for days
  [6.14, 13.9, 1700, (g, T) => {
    const day = Math.floor(prog(T, 7.2, 13.4) * 3), night = Math.max(0, Math.sin(prog(T, 7.2, 13.4) * Math.PI * 3));
    camera(g, { z: punch(T, 6.14) * 1.02, x: 540, y: 1150 }, () => {
      oldTown(g, T, { night: night > 0.5 });
      g.fillStyle = `rgba(10,10,40,${0.3 * night})`; g.fillRect(-400, -400, W + 800, H + 800);
      person(g, { c: peasant(1, 0), x: 130, y: 1620, s: 0.9, t: T, expr: 'shock', facing: 0.6, lookX: 1, z: 0.8, id: 'n1' });
      person(g, { c: peasant(2, 1), x: 950, y: 1620, s: 0.88, t: T, expr: 'shock', facing: -0.6, lookX: -1, pose: 'head', z: 0.8, id: 'n2' });
      dancer(g, T, DANCER, 540, 1720, 1.0, 0, { id: 'frau', z: 0.9, expr: T > 10 ? 'forced' : 'happy' });
    });
    if (T > 7.2) pill(g, T, 7.2, `DAY ${Math.min(3, day + 1)}${day >= 2 ? '+' : ''}`, 540, 420, 70, '#fff');
  }],
  // C — within a week, dozens
  [13.9, 16.54, 1700, (g, T) => {
    camera(g, { z: punch(T, 13.9) * 1.0, x: 540, y: 1150 }, () => {
      oldTown(g, T);
      [100, 300, 500, 700, 900].forEach((x, i) => dancer(g, T, peasant(i + 1, i % 2), x + (i % 2) * 40, 1420, 0.66, i));
      [200, 540, 880].forEach((x, i) => dancer(g, T, i === 1 ? DANCER : peasant(i, (i + 1) % 2), x, 1740, 0.98, i + 4, { id: 'w' + i, z: 1 }));
    });
    pill(g, T, 14.0, 'WEEK 1: DOZENS', 540, 420, 62);
  }],
  // D — within a month, ~400
  [16.54, 19.66, 1700, (g, T) => {
    camera(g, { z: punch(T, 16.54) * lerp(1.0, 0.94, prog(T, 16.5, 19.6)), x: 540, y: 1100 }, () => {
      oldTown(g, T);
      for (let row = 0; row < 3; row++) [0, 1, 2, 3, 4, 5, 6].forEach(i => dancer(g, T, peasant(i + row, (i + row) % 2), 60 + i * 160 + (row % 2) * 80, 1360 + row * 170, 0.5 + row * 0.12, i + row * 7));
      crowdHeads(g, T, 2000, 9, '#2a1a1a', 1.2, false);
    });
    bigStat(g, T, 16.7, '~400', 'DANCERS', 540, 460);
  }],
  // E — city leaders: MORE dancing (musicians + stage)
  [19.66, 26.38, 1700, (g, T) => {
    const stageOn = T > 22.6;
    camera(g, { z: punch(T, 19.66) * 1.0, x: 540, y: 1150 }, () => {
      oldTown(g, T);
      if (!stageOn) {
        person(g, { c: COUNCIL, x: 380, y: 1720, s: 1.0, t: T, expr: 'happy', pose: T > 20.6 ? 'cheer' : 'hips', talk: true, z: 0.9, id: 'c1' });
        person(g, { c: { ...COUNCIL, hairCol: '#4a3a2a', topCol: '#3a1a2a' }, x: 700, y: 1720, s: 0.98, t: T, expr: 'smile', pose: 'clench', facing: -0.5, lookX: -1, z: 0.9, id: 'c2' });
      } else {
        g.fillStyle = '#7a5a3a'; rr(g, 140, 1380, 800, 90, 6); g.fill(); g.fillStyle = '#5a3a22'; g.fillRect(160, 1470, 30, 200); g.fillRect(890, 1470, 30, 200);
        [[330, 1380, '#3a5a8a'], [540, 1380, '#8a3a3a'], [750, 1380, '#4a6a3a']].forEach(([x, y, col], i) => { person(g, { c: { ...peasant(i, 0), topCol: col }, x, y, s: 0.7, t: T, expr: 'happy', pose: i === 1 ? 'clench' : 'tap', bob: -pulse(T, 5) * 8, noQA: true }); g.fillStyle = '#c89a5a'; ell(g, x + 30, y - 260, 40, 30); g.fill(); });
        [180, 420, 660, 900].forEach((x, i) => dancer(g, T, peasant(i + 2, i % 2), x, 1760, 0.95, i, { id: 's' + i, z: 1 }));
        g.fillStyle = PAL.yellow; for (let i = 0; i < 5; i++) { const k = ((T * 0.7 + i / 5) % 1); text(g, '♪', 300 + i * 120, 1100 - k * 300, { size: 60, color: `rgba(255,210,92,${Math.sin(k * Math.PI)})` }); }
      }
    });
    if (!stageOn) hostBubble(g, T, 'MORE dancing!', 400, 640, 20.4, 22.5, 390, 900);
    if (stageOn) pill(g, T, 22.7, 'BAND + STAGE 🎺', 540, 380, 62);
  }],
  // F — it made everything worse
  [26.38, 28.38, 1700, (g, T) => {
    camera(g, { z: punch(T, 26.38, 0.12) * 1.0, x: 540, y: 1100 }, () => {
      oldTown(g, T);
      for (let row = 0; row < 3; row++) [0, 1, 2, 3, 4, 5, 6].forEach(i => dancer(g, T, peasant(i + row * 2, (i + row) % 2), 60 + i * 160 + (row % 2) * 80, 1360 + row * 170, 0.5 + row * 0.12, i + row * 5));
    });
    g.fillStyle = 'rgba(200,20,30,.22)'; g.fillRect(0, 0, W, H);
    pill(g, T, 26.5, 'WORSE', 540, 600, 110, '#ff5a4a');
  }, 'cut'],
  // G — exhaustion
  [28.38, 32.22, 1700, (g, T) => {
    camera(g, { z: punch(T, 28.38) * lerp(1.0, 1.1, prog(T, 28.4, 32.2)), x: 540, y: 1150 }, () => {
      oldTown(g, T, { night: true }); g.fillStyle = 'rgba(10,10,40,.25)'; g.fillRect(-400, -400, W + 800, H + 800);
      [220, 540, 860].forEach((x, i) => { dancer(g, T, i === 1 ? DANCER : peasant(i + 1, i % 2 === 0), x, 1740, 0.98, i, { id: 'e' + i, z: 1, expr: 'hurt', tired: true }); for (let k = 0; k < 2; k++) { const d = ((T * 1.2 + k * 0.5 + i * 0.3) % 1); g.fillStyle = `rgba(150,210,255,${1 - d})`; ell(g, x + 60 + k * 20, 1740 - 0.98 * 560 + d * 120, 9, 13); g.fill(); } });
    });
    pill(g, T, 28.6, 'EXHAUSTION 😩', 540, 420, 64, '#fff');
  }],
  // H — nobody knows why: theories
  [32.22, 35.9, 1700, (g, T) => {
    camera(g, { z: punch(T, 32.22) * 1.0, x: 540, y: 1000 }, () => { oldTown(g, T, { night: true }); g.fillStyle = 'rgba(10,10,30,.5)'; g.fillRect(-400, -400, W + 800, H + 800); text(g, '?', 540, 900 + Math.sin(T * 2) * 20, { size: 400, color: 'rgba(255,210,92,.25)' }); });
    pill(g, T, 32.5, 'STRESS? 🤯', 540, 560, 64, '#fff');
    pill(g, T, 33.2, 'MOLDY BREAD? 🍞', 540, 760, 64, '#fff');
    pill(g, T, 33.9, 'MASS PANIC? 😱', 540, 960, 64, '#fff');
  }],
  // I — end card
  [35.9, 40.84, 1640, (g, T) => endCard2(g, T, 35.9, 40.84, (o, t) => oldTown(o, t), 'FOLLOW FOR MORE', 'HISTORY THAT SOUNDS FAKE')],
];
export function draw(g, T) { runShots(g, T, SHOTS); }
