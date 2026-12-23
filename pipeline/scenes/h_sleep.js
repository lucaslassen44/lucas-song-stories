// h_sleep.js — What if you never slept?
import { runShots, punch, pill, dateCard, bigStat, hostBubble, endCard2, clockFace,
  person, PAL, camera, text, rr, ell, poly, linGrad, glow, clamp, lerp, prog, ease, pulse, rng, W, H, S } from './kit2.js';

S.beat0 = 0; S.period = 60 / 76;
const RANDY = { skin: '#f0c8a8', hair: 'short', hairCol: '#4a3020', eye: '#3a2a1a', top: 'tee', topCol: '#4a6aa8', pants: '#3a3a4a', shoes: '#2a1a10' };
function bedroom(g, T, o = {}) {
  const dark = o.dark ?? 0.6;
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#2a2a4a', '#3a3a5a', '#2a2a40']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#1a1a34'; rr(g, 640, 420, 300, 360, 10); g.fill(); g.fillStyle = '#fff6c8'; ell(g, 800, 540, 50, 50); g.fill(); g.fillStyle = '#1a1a34'; ell(g, 824, 528, 46, 46); g.fill();
  g.strokeStyle = '#5a4a6a'; g.lineWidth = 12; g.strokeRect(640, 420, 300, 360); g.beginPath(); g.moveTo(790, 420); g.lineTo(790, 780); g.stroke();
  g.fillStyle = '#4a3a5a'; g.fillRect(-400, 1400, W + 800, 900);
  g.fillStyle = '#6a4a6a'; rr(g, 60, 1300, 520, 180, 20); g.fill(); g.fillStyle = '#e8e0f0'; rr(g, 80, 1270, 160, 70, 30); g.fill(); g.fillStyle = '#8a6aa8'; rr(g, 230, 1290, 350, 110, 20); g.fill();
  if (o.phone) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, o.phone[0], o.phone[1], 260, '#9fd0ff', 0.4); g.restore(); }
  g.fillStyle = `rgba(0,0,20,${dark * 0.4})`; g.fillRect(-400, -400, W + 800, H + 800);
}
function lab(g, T) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#d8e4e8', '#c8d4d8']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#a8b4b8'; g.fillRect(-400, 1380, W + 800, 900);
  g.fillStyle = '#e8ecee'; rr(g, 120, 520, 280, 200, 10); g.fill(); g.strokeStyle = '#6a7a80'; g.lineWidth = 8; g.strokeRect(120, 520, 280, 200);
  g.strokeStyle = '#3aa86a'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = 140 + i * 6, y = 620 + Math.sin(i * 0.9 + T * 6) * (i % 7 === 0 ? 40 : 8); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
}
const eyeBags = (g, x, y, s, k) => { if (k <= 0) return; g.strokeStyle = `rgba(90,50,90,${0.6 * k})`; g.lineWidth = 6 * s; [-24, 24].forEach(dx => { g.beginPath(); g.arc(x + dx * s, y - 505 * s, 16 * s, 0.2, Math.PI - 0.2); g.stroke(); }); };
const zzz = (g, T, x, y) => { for (let i = 0; i < 3; i++) { const k = (T * 0.5 + i / 3) % 1; text(g, 'z', x + k * 80, y - k * 160, { size: 40 + k * 40, color: `rgba(255,255,255,${1 - k})` }); } };

const SHOTS = [
  // A — hook: phone at 3am, wide awake
  [0.0, 2.54, 1700, (g, T) => {
    camera(g, { z: lerp(1.08, 1.15, prog(T, 0, 2.5)), x: 540, y: 1100 }, () => {
      bedroom(g, T, { phone: [540, 1240] });
      person(g, { c: 'YOU', x: 540, y: 1720, s: 1.05, t: T, expr: 'tense', pose: 'phone', z: 0.9, id: 'you' }); eyeBags(g, 540, 1720, 1.05, 1);
    });
    pill(g, T, 0.3, 'NEVER SLEEP?', 540, 360, 70, '#fff');
  }, 'cut'],
  // B — one night: like being drunk
  [2.54, 7.42, 1700, (g, T) => {
    const sway = Math.sin(T * 2.2) * 0.08;
    camera(g, { z: punch(T, 2.54) * 1.0, x: 540, y: 1100 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#f0e8d8', '#e0d4c0']); g.fillRect(-400, -400, W + 800, H + 800); g.fillStyle = '#c8b498'; g.fillRect(-400, 1380, W + 800, 900);
      g.save(); g.translate(540, 1720); g.rotate(sway); person(g, { c: 'YOU', x: 0, y: 0, s: 1.05, t: T, expr: 'dizzy', pose: 'head', noQA: true }); eyeBags(g, 0, 0, 1.05, 1); g.restore();
      if (T > 4.4) for (let i = 0; i < 3; i++) { const a = T * 3 + i * 2.1; text(g, '★', 540 + Math.cos(a) * 110, 1000 + Math.sin(a) * 30, { size: 50, color: PAL.yellow }); }
    });
    pill(g, T, 2.8, '1 NIGHT', 540, 340, 64, '#fff');
    if (T > 4.4) pill(g, T, 4.4, '≈ BEING DRUNK 🥴', 540, 520, 54, PAL.yellow);
  }],
  // C — two days: microsleeps
  [7.42, 13.98, 1700, (g, T) => {
    const blink = ((T - 8.5) % 1.6 + 1.6) % 1.6 < 0.5 && T > 8.5;
    camera(g, { z: punch(T, 7.42) * lerp(1.0, 1.12, prog(T, 7.4, 14)), x: 540, y: 1100 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#e8e4dc', '#d4ccc0']); g.fillRect(-400, -400, W + 800, H + 800);
      g.fillStyle = '#8a6a4a'; rr(g, 560, 1340, 500, 50, 8); g.fill(); g.fillStyle = '#3a3a44'; rr(g, 660, 1080, 300, 220, 10); g.fill(); g.fillStyle = '#9fc8f0'; rr(g, 676, 1096, 268, 188, 6); g.fill(); g.fillRect(790, 1300, 40, 40);
      person(g, { c: 'YOU', x: 340, y: 1760, s: 1.05, t: T, expr: blink ? 'sleep' : 'tense', facing: 0.5, lookX: 1, z: 0.9, id: 'you' }); eyeBags(g, 340, 1760, 1.05, 1);
      if (blink) zzz(g, T, 420, 960);
    });
    if (blink) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 0, W, H); }
    pill(g, T, 7.7, '2 DAYS', 540, 340, 64, '#fff');
    if (T > 9.2) pill(g, T, 9.2, 'MICROSLEEPS 😵', 540, 520, 54, '#ff9a8a');
  }],
  // D — Randy Gardner, 1964, 11 days awake
  [13.98, 21.5, 1700, (g, T) => {
    const days = Math.min(11, Math.floor(lerp(0, 11.99, prog(T, 16.0, 20.5))));
    camera(g, { z: punch(T, 13.98) * 1.0, x: 540, y: 1100 }, () => {
      lab(g, T);
      person(g, { c: RANDY, x: 620, y: 1720, s: 1.05, t: T, expr: days > 6 ? 'tense' : 'smile', pose: 'hips', facing: -0.4, lookX: -0.6, z: 0.9, id: 'randy' }); eyeBags(g, 620, 1720, 1.05, days / 11);
    });
    dateCard(g, T, 14.2, '1964', 'RANDY GARDNER');
    if (T > 16.0) bigStat(g, T, 16.0, `DAY ${days}`, 'NO SLEEP', 540, 600, days >= 11 ? '#ff6a5a' : PAL.yellow);
  }],
  // E — forgetting words, hallucinating, thinking he's someone else
  [21.5, 27.9, 1700, (g, T) => {
    const w = Math.sin(T * 1.7) * 0.03;
    camera(g, { z: punch(T, 21.5) * 1.0, x: 540, y: 1100 }, () => {
      lab(g, T); g.save(); g.translate(540, 960); g.rotate(w); g.translate(-540, -960);
      person(g, { c: RANDY, x: 620, y: 1720, s: 1.05, t: T, expr: 'dizzy', pose: 'head', z: 0.9, id: 'randy' }); eyeBags(g, 620, 1720, 1.05, 1);
      if (T > 23.6) { g.globalAlpha = 0.6 + 0.3 * Math.sin(T * 4); text(g, '🐟', 240 + Math.sin(T) * 40, 1080, { size: 150 }); text(g, '🦄', 880, 800 + Math.cos(T * 1.3) * 30, { size: 150 }); g.globalAlpha = 1; }
      g.restore();
    });
    if (T < 23.6) hostBubble(g, T, 'the... uh... the thing?', 640, 820, 21.8, 23.5, 620, 1040);
    else if (T < 25.6) pill(g, T, 23.6, 'HALLUCINATIONS', 540, 380, 58, '#c8a0ff');
    else hostBubble(g, T, "I'm a famous football player", 620, 820, 25.6, 27.8, 620, 1040);
  }],
  // F — sleep cleans the brain, saves memories, resets
  [27.9, 33.18, 1760, (g, T) => {
    const k = prog(T, 28.2, 33);
    camera(g, { z: punch(T, 27.9) * 1.0, x: 540, y: 960 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a2048', '#2a3060', '#1a2048']); g.fillRect(-400, -400, W + 800, H + 800);
      g.fillStyle = '#f0a0b8'; ell(g, 540, 960, 320, 250); g.fill(); g.strokeStyle = '#d07a98'; g.lineWidth = 12; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(380 + i * 64, 960 + (i % 2 ? 40 : -40), 70, i % 2 ? Math.PI : 0, i % 2 ? Math.PI * 2 : Math.PI); g.stroke(); }
      const r = rng(3); for (let i = 0; i < 14; i++) { const gx = 300 + r() * 480, gy = 760 + r() * 400, gone = k > i / 14; if (!gone) { g.fillStyle = '#6a8a3a'; ell(g, gx, gy, 16, 16); g.fill(); } }
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, lerp(220, 860, k), 960, 160, '#8fd0ff', 0.6); g.restore();
    });
    const items = ['CLEANS 🧽', 'SAVES MEMORIES 💾', 'RESETS 🔄'];
    items.forEach((t, i) => { if (T > 28.4 + i * 1.5) pill(g, T, 28.4 + i * 1.5, t, 540, 300 + i * 140, 50, ['#8fd0ff', PAL.yellow, '#9fe6a0'][i]); });
  }],
  // G — if you're watching this at 3 AM... go to bed
  [33.18, 38.06, 1700, (g, T) => {
    const lie = ease.inOut(prog(T, 36.0, 37.4));
    camera(g, { z: punch(T, 33.18) * 1.0, x: 540, y: 1100 }, () => {
      bedroom(g, T, { phone: lie < 0.5 ? [540, 1240] : null, dark: lerp(0.4, 1, lie) });
      if (lie < 0.5) { person(g, { c: 'YOU', x: 540, y: 1720, s: 1.05, t: T, expr: T > 35 ? 'shock' : 'tense', pose: 'phone', z: 0.9, id: 'you' }); eyeBags(g, 540, 1720, 1.05, 1); }
      else { g.fillStyle = '#e8e0f0'; rr(g, 80, 1270, 160, 70, 30); g.fill(); g.fillStyle = '#f0c8a8'; ell(g, 170, 1260, 50, 46); g.fill(); g.fillStyle = '#5a3a24'; ell(g, 160, 1228, 56, 30); g.fill(); g.fillStyle = '#f2c230'; rr(g, 200, 1250, 380, 120, 30); g.fill(); zzz(g, T, 250, 1160); }
    });
    if (T > 33.4 && T < 36.0) { const c = clockFace; c(g, 540, 600, 120, 3); }
    if (T > 36.2) pill(g, T, 36.2, 'GO TO BED 😴', 540, 420, 70, '#fff');
  }],
  // H — end card
  [38.06, 42.76, 1640, (g, T) => endCard2(g, T, 38.06, 42.76, (o, t) => bedroom(o, t), 'FOLLOW FOR MORE', 'WHAT IFS 😴')],
];
export function draw(g, T) { runShots(g, T, SHOTS); }
