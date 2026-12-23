// h_emu.js — The Great Emu War (1932)
import { pill, runShots, punch, walkPh, walkTo, speech, burst, sparkles, dust, outback, emu, truck, helmet, dateCard, bigStat, hostBubble, SOLDIER, paperBg,
  person, PAL, camera, text, rr, ell, poly, linGrad, glow, clamp, lerp, prog, ease, pulse, rng, W, H, S } from './kit2.js';

S.beat0 = 0; S.period = 60 / 104;
const FARMER = { ...SOLDIER, topCol: '#8a6a4a', pants: '#4a4a5a' };
const COMMANDER = { ...SOLDIER, topCol: '#7a7a44', hairCol: '#2a2018' };
const herd = (g, T, n, x0, y0, spread, o = {}) => { const r = rng(o.seed || 5); for (let i = 0; i < n; i++) { const x = x0 + (r() - 0.5) * spread + (o.dx || 0) * (o.k || 0) * (0.7 + r() * 0.6), y = y0 + r() * (o.depth || 300); emu(g, x, y, (o.s || 0.6) * (0.75 + (y - y0) / (o.depth || 300) * 0.5), T, { run: o.run, ph: i * 1.7, flip: o.flip, peck: o.peck && (i % 2 ? Math.sin(T * 3 + i) > 0 : false), speed: 12 }); } };

const SHOTS = [
  // A — hook: a soldier and an emu stare each other down
  [0.0, 6.3, 1700, (g, T) => {
    const step = ease.out(prog(T, 3.9, 4.6));
    camera(g, { z: lerp(1.05, 1.18, ease.inOut(prog(T, 0, 6.3))), x: 540, y: 1180 }, () => {
      outback(g, T, { wheat: false });
      person(g, { c: SOLDIER, x: 300, y: 1640, s: 1.0, t: T, expr: T > 4.4 ? 'shock' : 'tense', facing: 0.6, lookX: 1, pose: T > 4.4 ? 'cover' : 'clench', z: 0.8, id: 'soldier' }); helmet(g, 300, 1640, 1.0);
      emu(g, lerp(820, 720, step), 1640, 1.05, T, { flip: true, angry: T > 3.9 });
    });
    dateCard(g, T, 0.5, '1932', 'AUSTRALIA');
    pill(g, T, 1.6, 'WAR ON BIRDS', 540, 580, 64, '#ff6a5a');
    if (T > 4.4) burst(g, 470, 820, 70, ease.back(prog(T, 4.4, 4.7)), '#ff3b4f', '!!');
  }, 'cut'],
  // B — after WW1 soldiers become wheat farmers
  [6.3, 10.94, 1700, (g, T) => {
    const grow = ease.out(prog(T, 7.0, 9.5));
    camera(g, { z: punch(T, 6.3) * 1.02, x: 540, y: 1150 }, () => {
      outback(g, T, { wheat: grow > 0.5 });
      if (grow <= 0.5) { g.fillStyle = '#c8a050'; for (let i = 0; i < 30; i++) { const x = (i * 97) % 1200 - 60, y = 1220 + (i * 53) % 600; rr(g, x, y - 40 * grow * 2, 10, 40 * grow * 2, 4); g.fill(); } }
      person(g, { c: FARMER, x: 540, y: 1700, s: 1.05, t: T, expr: 'happy', pose: T > 8.5 ? 'hips' : 'wave', z: 0.9, id: 'farmer' });
      g.fillStyle = '#c8a060'; ell(g, 540, 1700 - 1.05 * 600, 120, 26); g.fill(); g.beginPath(); g.ellipse(540, 1700 - 1.05 * 610, 70, 50, 0, Math.PI, 0); g.fill();
    });
    const k = ease.back(prog(T, 6.6, 6.95)); if (k > 0) { g.save(); g.translate(540, 420); g.scale(k, k); g.fillStyle = 'rgba(14,10,24,.78)'; rr(g, -380, -70, 760, 140, 30); g.fill(); text(g, 'WESTERN AUSTRALIA', 0, 4, { size: 54, color: PAL.yellow }); g.restore(); }
  }],
  // C — 20,000 emus show up and eat everything
  [10.94, 16.3, 1700, (g, T) => {
    const arrive = ease.out(prog(T, 11.0, 13.0));
    camera(g, { z: punch(T, 10.94) * lerp(1.0, 0.92, prog(T, 11, 16)), x: 540, y: 1150 }, () => {
      outback(g, T);
      herd(g, T, 22, lerp(1700, 560, arrive), 1250, 1100, { run: arrive < 1, flip: true, peck: arrive >= 1, depth: 560, s: 0.55, seed: 9 });
      person(g, { c: FARMER, x: 140, y: 1860, s: 1.05, t: T, expr: 'shock', pose: 'head', facing: 0.6, lookX: 1, z: 1, id: 'farmer' });
      g.fillStyle = '#c8a060'; ell(g, 140, 1860 - 1.05 * 600, 120, 26); g.fill(); g.beginPath(); g.ellipse(140, 1860 - 1.05 * 610, 70, 50, 0, Math.PI, 0); g.fill();
    });
    bigStat(g, T, 11.4, '20,000', 'EMUS', 540, 460);
  }],
  // D — the army arrives with machine guns
  [16.3, 20.54, 1700, (g, T) => {
    const [tx, moving] = walkTo(T, 16.4, 18.0, -500, 380);
    camera(g, { z: punch(T, 16.3) * 1.0, x: 540, y: 1150 }, () => {
      outback(g, T);
      herd(g, T, 8, 860, 1260, 400, { peck: true, flip: true, depth: 200, s: 0.5, seed: 3 });
      truck(g, tx, 1640, 1.0, T, { moving });
      [-120, 40].forEach((dx, i) => { person(g, { c: SOLDIER, x: tx + dx, y: 1440, s: 0.6, t: T, expr: 'tense', pose: 'clench', still: true, noQA: true, noShadow: true }); helmet(g, tx + dx, 1440, 0.6); });
    });
    pill(g, T, 18.2, 'MACHINE GUNS', 540, 560, 70);
  }],
  // E — easy, right? WRONG.
  [20.54, 23.34, 1700, (g, T) => {
    const wrong = T > 21.9;
    camera(g, { z: punch(T, 20.54) * (wrong ? 1.0 + 0.05 * (1 - prog(T, 21.9, 22.3)) : 1.0), x: 540, y: 1100 }, () => {
      outback(g, T, { wheat: false });
      person(g, { c: SOLDIER, x: 540, y: 1720, s: 1.1, t: T, expr: wrong ? 'shock' : 'happy', pose: wrong ? 'head' : 'cheer', z: 0.9, id: 'soldier' }); helmet(g, 540, 1720, 1.1);
    });
    if (!wrong) hostBubble(g, T, 'easy 😎', 540, 640, 20.7, 21.8, 540, 820);
    if (wrong) { g.fillStyle = 'rgba(200,20,30,.25)'; g.fillRect(0, 0, W, H); text(g, 'WRONG', 540, 620, { size: 160 * ease.back(prog(T, 21.9, 22.2)), color: '#ff3a3a', shadow: 'rgba(0,0,0,.7)' }); }
  }, 'cut'],
  // F — the emus scatter in small groups
  [23.34, 27.98, 1700, (g, T) => {
    const sc = ease.out(prog(T, 23.6, 26.0));
    camera(g, { z: punch(T, 23.34) * 1.0, x: 540, y: 1150 }, () => {
      outback(g, T);
      [[600, 1300, -1], [700, 1420, 1], [500, 1520, -1], [760, 1260, 1], [560, 1380, 1], [640, 1560, -1]].forEach(([x, y, d], i) => { const r = rng(i + 2); for (let j = 0; j < 3; j++) emu(g, x + d * sc * 480 + (r() - 0.5) * 120, y + (r() - 0.5) * 60, 0.5, T, { run: sc > 0.02, flip: d < 0, ph: i * 2 + j }); });
      person(g, { c: SOLDIER, x: 540, y: 1880, s: 1.05, t: T, back: true, pose: 'clench', z: 1.1, id: 'soldier' }); helmet(g, 540, 1880, 1.05);
    });
    [23.6, 24.0, 24.5, 25.1, 25.6].forEach(t0 => { const k = prog(T, t0, t0 + 0.12); if (k > 0 && k < 1) { g.fillStyle = 'rgba(255,230,140,.9)'; ell(g, 600, 1180, 50 * (1 - k), 30 * (1 - k)); g.fill(); } });
    pill(g, T, 24.2, 'SCATTER!', 540, 560, 80, '#fff');
  }],
  // G — truck chase: the emus outrun it
  [27.98, 33.34, 1700, (g, T) => {
    const scroll = (T - 27.98) * 900;
    camera(g, { z: punch(T, 27.98) * 1.0, x: 540, y: 1150 }, () => {
      g.save(); g.translate(-(scroll % 160), 0); outback(g, T, { wheat: false }); g.restore();
      const lead = 180 + ease.inOut(prog(T, 28.5, 33.0)) * 260;
      truck(g, 260 - lead * 0.2, 1700, 0.85, T, { moving: true });
      person(g, { c: SOLDIER, x: 120 - lead * 0.2, y: 1500, s: 0.55, t: T, expr: 'tense', pose: 'clench', still: true, noQA: true, noShadow: true }); helmet(g, 120 - lead * 0.2, 1500, 0.55);
      [0, 1, 2].forEach(i => emu(g, 600 + lead * 0.6 + i * 120, 1680 - i * 40, 0.6, T, { run: true, speed: 18, ph: i }));
      g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 12; i++) { const y = 1200 + i * 60, x = ((i * 271 - scroll * 2) % 1400 + 1400) % 1400 - 200; g.fillRect(x, y, 200, 4); }
    });
    if (T > 30.0) speech(g, 'bye 👋', 900, 760, ease.back(prog(T, 30.0, 30.3)), 900, 1100);
  }],
  // H — thousands of bullets later, they give up
  [33.34, 38.62, 1700, (g, T) => {
    const [tx, moving] = walkTo(T, 35.6, 38.4, 540, -600);
    camera(g, { z: punch(T, 33.34) * 1.0, x: 540, y: 1150 }, () => {
      outback(g, T);
      herd(g, T, 14, 760, 1250, 700, { peck: true, depth: 400, s: 0.5, seed: 21, flip: true });
      g.fillStyle = '#6a5a3a'; [[200, 1700], [330, 1720], [260, 1640]].forEach(([x, y]) => { rr(g, x - 60, y - 70, 120, 70, 6); g.fill(); });
      truck(g, tx, 1780, 0.95, T, { moving, flip: true });
      person(g, { c: SOLDIER, x: tx + 40, y: 1560, s: 0.6, t: T, expr: 'sad', pose: 'wave', still: true, noQA: true, noShadow: true }); helmet(g, tx + 40, 1560, 0.6);
      g.strokeStyle = '#8a6a4a'; g.lineWidth = 6; g.beginPath(); g.moveTo(tx + 120, 1440); g.lineTo(tx + 120, 1250); g.stroke(); g.fillStyle = '#fff'; poly(g, [[tx + 120, 1250], [tx + 230, 1270 + Math.sin(T * 8) * 8], [tx + 120, 1310]]); g.fill();
    });
    bigStat(g, T, 33.6, '1000s', 'OF BULLETS', 540, 480, '#fff');
  }],
  // I — the commander's quote
  [38.62, 44.62, 1700, (g, T) => {
    camera(g, { z: punch(T, 38.62) * lerp(1.0, 1.08, prog(T, 38.6, 44.6)), x: 540, y: 1100 }, () => {
      outback(g, T, { wheat: false });
      person(g, { c: COMMANDER, x: 330, y: 1720, s: 1.05, t: T, expr: 'tense', facing: 0.5, lookX: 1, talk: T < 44, pose: 'hips', z: 0.9, id: 'cmd' }); helmet(g, 330, 1720, 1.05, '#5a5a2e');
      g.fillStyle = '#3a2a1a'; rr(g, 300, 1720 - 1.05 * 470, 60, 10, 4); g.fill();
      emu(g, 780, 1720, 1.0, T, { flip: true });
    });
    const k = ease.back(prog(T, 39.2, 39.6)); if (k > 0) { g.save(); g.translate(540, 520); g.scale(k, k); g.fillStyle = 'rgba(250,244,230,.96)'; rr(g, -440, -170, 880, 340, 30); g.fill();
      text(g, '"With soldiers as tough', 0, -90, { size: 46, color: '#2a2430' }); text(g, 'as these birds, I could face', 0, -20, { size: 46, color: '#2a2430' }); text(g, 'ANY ARMY IN THE WORLD."', 0, 60, { size: 52, color: '#c83a2a' }); text(g, '— Major Meredith (paraphrased)', 0, 130, { size: 28, color: '#6a6070', weight: 800 }); g.restore(); }
  }],
  // J — the emus win; follow
  [44.62, 51.32, 1660, (g, T) => {
    camera(g, { z: punch(T, 44.62) * lerp(1.0, 1.05, prog(T, 44.6, 51.3)), x: 540, y: 1100 }, () => {
      outback(g, T);
      g.fillStyle = '#d8d0c0'; rr(g, 380, 1560, 320, 200, 10); g.fill(); text(g, '1', 540, 1660, { size: 110, color: '#a89880' });
      emu(g, 540, 1560, 1.0, T, { flip: true }); g.fillStyle = '#ffcf3a'; ell(g, 500, 1360, 30, 30); g.fill(); g.strokeStyle = '#3a6ad8'; g.lineWidth = 10; g.beginPath(); g.moveTo(470, 1290); g.lineTo(500, 1330); g.lineTo(530, 1290); g.stroke();
      herd(g, T, 6, 540, 1720, 1000, { depth: 200, s: 0.55, seed: 44, flip: true });
    });
    sparkles(g, T, 24, 3);
    pill(g, T, 44.8, 'EMUS WIN 🏆', 540, 420, 90);
    const f = prog(T, 47.2, 47.6); if (f > 0) { g.save(); g.globalAlpha = f; g.fillStyle = 'rgba(14,10,24,.8)'; rr(g, 240, 600, 600, 110, 55); g.fill(); text(g, 'FOLLOW FOR MORE', 540, 656, { size: 50, color: '#fff' }); g.restore(); }
    const e = prog(T, 50.8, 51.32); if (e > 0) { g.fillStyle = `rgba(0,0,0,${e})`; g.fillRect(0, 0, W, H); }
  }],
];
export function draw(g, T) { runShots(g, T, SHOTS); }
