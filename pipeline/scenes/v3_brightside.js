// v3_brightside.js — Mr. Brightside v3: one continuous night (bar → your apartment → the text → the walk → the kiss → the cab → 3am → the notebook → morning).
import { runShots, punch, walkPh, walkTo, tears, speech, phoneTyping, apartment, doorPanel, DOOR, streetNight, bedroom2, bed, dust, endCard, titleCard, thought,
  rain, person, CAST, PAL, neon, bokeh, skyline, camera, blurred, text, rr, ell, poly, linGrad, glow, rgba, clamp, lerp, prog, ease, pulse, beatIndex, rng, qaBox, W, H, S } from './kit.js';
import { barExterior } from './sets.js';
import { barInterior, taxi, sunrise, heart } from './brightside2.js';

S.beat0 = 0.232; S.period = 0.40635;
const SIGN = 'CROWN & ANCHOR';
const shake = (T, t0, a = 14) => { const k = 1 - prog(T, t0, t0 + 0.4); return k > 0 ? [Math.sin(T * 90) * a * k, Math.cos(T * 77) * a * k] : [0, 0]; };
const kissPhoto = g => { g.fillStyle = '#c8574e'; g.fillRect(-150, -160, 300, 320); glow(g, 0, -60, 200, '#ffcf8a', 0.7); person(g, { c: 'HER', x: -40, y: 420, s: 0.7, t: 0, expr: 'smile', facing: 0.6, tilt: 0.12, still: true, noQA: true, noShadow: true }); person(g, { c: 'HIM', x: 50, y: 420, s: 0.72, t: 0, expr: 'smile', facing: -0.6, tilt: -0.12, still: true, noQA: true, noShadow: true }); g.fillStyle = 'rgba(40,10,20,.25)'; g.fillRect(-150, -160, 300, 320); };

function deskNight(g, T, k) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#120e22', '#1d1634', '#0f0b1c']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#0a0816'; rr(g, 120, 260, 520, 560, 10); g.fill(); g.save(); rr(g, 140, 280, 480, 520, 6); g.clip(); g.fillStyle = linGrad(g, 0, 280, 0, 800, ['#1c1840', '#33285e']); g.fillRect(140, 280, 480, 520); skyline(g, 140, 520, 480, 280, 9, { col: '#141030', lit: 0.3 }); rain(g, T, 40, 0.3); g.restore();
  glow(g, 800, 900, 520, '#ffb86b', 0.55); g.fillStyle = '#2a2236'; poly(g, [[720, 780], [880, 780], [840, 700], [760, 700]]); g.fill(); g.fillStyle = '#1a1424'; g.fillRect(796, 780, 8, 300);
}
function notebook(g, T, k, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.05);
  g.fillStyle = 'rgba(0,0,0,.35)'; rr(g, -250, -150, 520, 300, 12); g.fill(); g.fillStyle = '#f3ecdd'; rr(g, -260, -160, 520, 300, 12); g.fill();
  g.strokeStyle = '#c9bfa8'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -160); g.lineTo(0, 140); g.stroke();
  g.strokeStyle = '#9db4d6'; g.lineWidth = 2; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-240, -110 + i * 28); g.lineTo(240, -110 + i * 28); g.stroke(); }
  const lines = ['coming out of my cage', "and i've been doing just fine", "it was only a kiss", "jealousy...", 'MR. BRIGHTSIDE'];
  g.save(); g.beginPath(); g.rect(-250, -160, 500 * 1, 300); g.clip();
  lines.forEach((l, i) => { const lk = clamp(k * lines.length - i); if (lk <= 0) return; g.save(); g.beginPath(); g.rect(i < 4 ? -240 : 10, -140 + (i % 4) * 56, 230 * lk + (i === 4 ? 30 : 0), 60); g.clip(); text(g, l, i < 4 ? -125 : 125, -114 + (i % 4) * 56 + (i === 4 ? 56 : 0), { size: i === 4 ? 34 : 22, color: i === 4 ? '#c8243c' : '#2a2440', weight: 800 }); g.restore(); });
  g.restore(); g.restore();
}

const SHOTS = [
  // A — hook: outside the bar, a couple in the window
  [0.0, 5.80, 1600, (g, T) => {
    camera(g, { z: lerp(1.0, 1.14, ease.inOut(prog(T, 0, 5.8))), x: 540, y: lerp(1000, 900, prog(T, 0, 5.8)) }, () => {
      barExterior(g, T, { sign: SIGN, signSize: 92, lean: ease.inOut(prog(T, 2.2, 4.0)) });
      person(g, { c: 'YOU', x: 540, y: 1800, s: 1.25, t: T, back: true, z: 1, id: 'you' });
    });
    if (T > 4.0) { g.save(); g.globalCompositeOperation = 'lighter'; const k = prog(T, 4.0, 5.0); g.globalAlpha = Math.sin(k * Math.PI); heart(g, 560, 640 - k * 120, 40, '#ff4f6d'); g.restore(); }
  }, 'cut'],
  // B — imagine it's you + title
  [5.80, 8.06, 1600, (g, T) => titleCard(g, T, 5.8, 'MR. BRIGHTSIDE', 'THE KILLERS', '#ff4f9a'), 'cut'],
  // C — Friday: she heads out with "her friends", you trust her; she leaves through the door
  [8.06, 14.20, 1700, (g, T) => {
    const p1 = prog(T, 11.6, 12.8), p2 = prog(T, 12.8, 13.6);
    let hx = lerp(640, 880, ease.inOut(p1)), hy = lerp(1660, 1300, ease.inOut(p1)), hs = lerp(1.0, 0.86, p1);
    if (p2 > 0) { hy = lerp(1300, 1082, ease.inOut(p2)); hs = lerp(0.86, 0.7, p2); }
    const open = ease.out(prog(T, 12.4, 12.8)) * (1 - ease.in(prog(T, 13.6, 13.95)));
    camera(g, { z: punch(T, 8.06) * lerp(1.0, 1.05, prog(T, 8.1, 14.2)), x: 560, y: 1150 }, () => {
      apartment(g, T, {});
      const walking = (p1 > 0.02 && p1 < 0.98) || (p2 > 0.02 && p2 < 0.98);
      const drawHer = () => person(g, { c: 'HER', x: hx, y: hy, s: hs, t: T, back: T > 11.7, walk: walking ? walkPh(T) : null, expr: 'happy', facing: -0.5, lookX: -1, pose: T < 9.6 ? 'phone' : (T < 11.4 ? 'wave' : 'idle'), phone: T < 9.6, talk: T > 8.3 && T < 10.8 ? Math.abs(Math.sin(T * 14)) : 0, z: lerp(0.7, 0.2, p1), id: 'her' });
      if (T < 13.95) { if (p2 > 0) { g.save(); g.beginPath(); g.rect(DOOR.x, DOOR.y, DOOR.w, 2000); g.clip(); drawHer(); g.restore(); } else drawHer(); }
      person(g, { c: 'YOU', x: 300, y: 1680, s: 1.02, t: T, expr: T > 13.9 ? 'smile' : 'happy', facing: 0.6, lookX: 1, pose: T > 10.9 && T < 12.6 ? 'wave' : 'pockets', z: 0.9, id: 'you' });
      doorPanel(g, open);
    });
    speech(g, 'girls night!! 💅', 700, 620, ease.back(prog(T, 8.4, 8.7)) * (1 - prog(T, 10.9, 11.1)), 680, 900);
    speech(g, 'have fun ❤️', 330, 700, ease.back(prog(T, 11.1, 11.4)) * (1 - prog(T, 13.4, 13.6)), 300, 900);
  }],
  // D — midnight: the picture
  [14.20, 18.66, 1740, (g, T) => {
    phoneTyping(g, T, { t0: 14.2, name: 'Mike', avatarCol: '#2f8f7f', msgs: [['bro...', false, 14.6], ["isn't that ur girl??", false, 15.3], ['[photo]', false, 16.0], ['where', true, 18.05]], typingAt: [14.2, 14.6], photo: kissPhoto, typed: { text: 'where', from: 17.0, to: 17.7 }, sendAt: 18.0 });
    const [sx] = shake(T, 16.0, 10); if (T > 16.0 && T < 16.4) { g.fillStyle = `rgba(255,255,255,${0.4 * (1 - prog(T, 16.0, 16.4))})`; g.fillRect(0, 0, W, H); }
  }, 'up'],
  // E — the walk to the bar in the rain
  [18.66, 21.64, 1700, (g, T) => {
    const sc = (T - 18.66) * 340;
    camera(g, { z: punch(T, 18.66) * lerp(1.0, 1.06, prog(T, 18.7, 21.6)), x: 540, y: 1100 }, () => {
      streetNight(g, T, { scroll: sc, rain: true });
      person(g, { c: 'YOU', x: 520, y: 1680, s: 1.05, t: T, walk: walkPh(T) * 1.2, expr: 'tense', facing: 0.5, lookX: 1, z: 0.9, id: 'you' });
    });
    neon(g, SIGN, 540, 330, 70, PAL.pink, prog(T, 20.4, 20.6) * (Math.sin(T * 37) > 0.9 ? 0.5 : 1));
  }],
  // F1 — inside: there she is, with him
  [21.64, 24.14, 1700, (g, T) => {
    const [yx, walking] = walkTo(T, 21.7, 22.8, -120, 250);
    camera(g, { z: punch(T, 21.64) * lerp(1.0, 1.08, prog(T, 21.7, 24.1)), x: 560, y: 1100 }, () => {
      barInterior(g, T);
      person(g, { c: 'HIM', x: 800, y: 1590, s: 0.92, t: T, expr: 'smile', facing: -0.6, lookX: -1, pose: 'cup', cup: true, z: 0.5, id: 'him' });
      person(g, { c: 'HER', x: 640, y: 1680, s: 0.92, t: T, expr: 'laugh', facing: 0.6, lookX: 1, pose: 'laugh', z: 0.8, id: 'her' });
      person(g, { c: 'YOU', x: yx, y: 1720, s: 1.02, t: T, walk: walking ? walkPh(T) : null, expr: T > 22.8 ? 'shock' : 'tense', facing: 0.6, lookX: 1, z: 0.9, id: 'you' });
    });
  }],
  // F2 — "only a kiss": over your shoulder, they kiss; your cup crunches
  [24.14, 29.50, 1720, (g, T) => {
    const lean = ease.inOut(prog(T, 24.6, 25.6)) * (1 - ease.inOut(prog(T, 27.6, 28.4)));
    const [sx, sy] = shake(T, 25.6, 10);
    camera(g, { z: punch(T, 24.14) * lerp(1.0, 1.16, ease.inOut(prog(T, 24.2, 27.0))), x: 640, y: 1050, sx, sy }, () => {
      barInterior(g, T);
      person(g, { c: 'HIM', x: lerp(820, 742, lean), y: 1590, s: 0.92, t: T, expr: 'smile', facing: -0.8, lookX: -1, tilt: -0.14 * lean, pose: 'cup', cup: true, z: 0.5, id: 'him' });
      person(g, { c: 'HER', x: 640, y: 1680, s: 0.92, t: T, expr: lean > 0.5 ? 'smile' : 'laugh', facing: 0.8, lookX: 1, tilt: 0.12 * lean, z: 0.8, id: 'her' });
      if (lean > 0.7) { g.save(); g.globalCompositeOperation = 'lighter'; heart(g, 700, 1680 - 700 * 0.92 - 40 - (T % 1) * 40, 26, '#ff4f6d'); g.restore(); }
      person(g, { c: 'YOU', x: 180, y: 2380, s: 2.0, t: T, back: true, pose: 'idle', pose2: { L: [0.12, 0.05], R: [0.6, 1.5] }, poseK: 1, z: 1.4, id: 'you' });
    });
    if (T > 25.6 && T < 26.4) text(g, 'CRUNCH', 300, 1180, { size: 70, color: '#fff', shadow: 'rgba(0,0,0,.7)' });
    if (T > 26.9) { g.save(); g.globalAlpha = 0.7 * prog(T, 26.9, 27.3) * (1 - prog(T, 29.0, 29.4)); g.strokeStyle = '#fff'; g.lineWidth = 6; const r = rng(3); g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; g.moveTo(540, 900); g.lineTo(540 + Math.cos(a) * (200 + r() * 300), 900 + Math.sin(a) * (200 + r() * 300)); } g.stroke(); g.restore(); }
  }],
  // G — the cab: she hails, they get in (sink behind the car), it drives off; you watch from the lamp post
  [29.50, 34.44, 1720, (g, T) => {
    const arrive = ease.out(prog(T, 30.0, 31.2)), leave = ease.in(prog(T, 32.8, 34.3));
    const tx = lerp(1500, 700, arrive) - leave * 1300, moving = (arrive > 0 && arrive < 1) || leave > 0;
    const pIn = prog(T, 31.4, 32.4), sink = ease.inOut(prog(T, 32.0, 32.7));
    camera(g, { z: punch(T, 29.5) * 1.02, x: 540, y: 1050 }, () => {
      barExterior(g, T, { sign: SIGN, signSize: 92, lean: 0 });
      g.fillStyle = '#100c18'; g.fillRect(-400, 1560, W + 800, 500);
      if (T < 32.8) {
        g.save(); g.beginPath(); g.rect(-400, -400, W + 800, 1560 - 120 * 0.85 + 400 + 70); g.clip();
        const hx = lerp(560, 640, ease.inOut(pIn)), mx = lerp(800, 795, ease.inOut(pIn));
        person(g, { c: 'HIM', x: mx, y: 1520 + sink * 430, s: 0.82, t: T, expr: 'smile', facing: -0.3, z: 0.3, id: 'him', noQA: sink > 0 });
        person(g, { c: 'HER', x: hx, y: 1520 + sink * 430, s: 0.8, t: T, walk: pIn > 0.02 && pIn < 0.98 ? walkPh(T) : null, expr: 'happy', pose: T > 29.7 && T < 31.2 ? 'hailL' : 'idle', facing: 0.3, z: 0.3, id: 'her', noQA: sink > 0 });
        g.restore();
      }
      taxi(g, tx, 1590, 0.85, T, moving); qaBox('taxi', tx, 0.6, 290, 1350, 1590, { alpha: 1 });
      if (T > 32.6) { [[-60, 'HER'], [60, 'HIM']].forEach(([dx, c]) => { g.save(); g.translate(tx + dx * 0.85, 1590 - 230 * 0.85); g.fillStyle = 'rgba(20,16,30,.85)'; ell(g, 0, 0, 24, 28); g.fill(); g.restore(); }); }
      // you, foreground left, behind a lamp post
      person(g, { c: 'YOU', x: 130, y: 2150, s: 1.7, t: T, expr: 'hurt', facing: 0.7, lookX: 1, z: 1.3, id: 'you' });
      tears(g, 130, 2150, 1.7, T, ease.out(prog(T, 33.0, 34.0)));
      g.fillStyle = '#1a1626'; g.fillRect(250, -200, 40, 2400);
    });
  }],
  // H — 3am: you can't sleep; the replay loops in thought bubbles, over and over
  [34.44, 43.20, 1700, (g, T) => {
    const loops = T < 39.1 ? 1 : 1 + Math.min(5, Math.floor((T - 39.1) / 0.6) + 1), green = ease.inOut(prog(T, 39.0, 43.0));
    camera(g, { z: punch(T, 34.44) * lerp(1.0, 1.15, ease.inOut(prog(T, 34.5, 43.1))), x: 540, y: 1150 }, () => {
      bedroom2(g, T, { clock: T > 40 ? '3:47' : '3:07', rain: true }); bed(g, false);
      person(g, { c: 'YOU', x: 300, y: 1700, s: 1.1, t: T, expr: 'sad', lookY: -0.8, lookX: 0.6, pose: 'head', z: 0.9, id: 'you' });
      bed(g, true);
      if (green > 0) { g.fillStyle = `rgba(80,220,110,${0.2 * green})`; g.fillRect(-400, -400, W + 800, H + 800); }
    });
    const spots = [[680, 620], [400, 340], [880, 900], [800, 300], [620, 1080], [920, 1260]];
    for (let i = 0; i < loops; i++) { const [x, y] = spots[i], k = ease.back(prog(T, i === 0 ? 35.2 : 39.1 + (i - 1) * 0.6, (i === 0 ? 35.2 : 39.1 + (i - 1) * 0.6) + 0.3)); if (k <= 0) continue; const r = i === 0 ? 210 : 150; thought(g, x, y, r, k); g.save(); g.beginPath(); g.ellipse(x, y, r * 0.8, r * 0.58, 0, 0, Math.PI * 2); g.clip(); g.translate(x, y); g.scale(r / 200, r / 200); const lean = (Math.sin((T + i) * 2) + 1) / 2; person(g, { c: 'HER', x: -40 + lean * 6, y: 330, s: 0.55, t: T, expr: 'smile', facing: 0.7, tilt: 0.12 * lean, noQA: true, noShadow: true }); person(g, { c: 'HIM', x: 40 - lean * 6, y: 330, s: 0.57, t: T, expr: 'smile', facing: -0.7, tilt: -0.12 * lean, noQA: true, noShadow: true }); g.restore(); }
    if (i0(T)) {}
  }, 'dip'],
  // I — you write it all down
  [43.20, 48.54, 1720, (g, T) => {
    const k = prog(T, 43.6, 47.6);
    camera(g, { z: punch(T, 43.2) * lerp(1.0, 1.06, prog(T, 43.2, 48.5)), x: 540, y: 1100 }, () => {
      deskNight(g, T, k);
      person(g, { c: 'YOU', x: 540, y: 1560, s: 1.0, t: T, expr: 'tense', lookY: 0.9, pose: { L: [0.5, 1.2], R: [0.45 + Math.sin(T * 18) * 0.04, 1.45] }, keepArms: true, z: 0.9, id: 'you' });
      g.fillStyle = '#4a3328'; g.fillRect(-300, 1240, W + 600, 60); g.fillStyle = '#2e1f18'; g.fillRect(-300, 1300, W + 600, 900);
      notebook(g, T, k, 540, 1450, 1.0);
      const r = rng(4); for (let i = 0; i < 5; i++) { if (T < 44 + i * 0.8) continue; g.fillStyle = '#efe8d8'; ell(g, 140 + r() * 800, 1430 + r() * 300, 34, 28); g.fill(); }
    });
    if (T > 46.4) neon(g, 'MR. BRIGHTSIDE', 540, 380, 90, '#4fe07a', prog(T, 46.4, 46.7), { ls: 4 });
  }],
  // J — morning: "morning babe" → "i'm fine"
  [48.54, 54.66, 1740, (g, T) => {
    phoneTyping(g, T, { t0: 48.54, name: 'Jess ❤️', msgs: [['morning babe ❤️', false, 48.9], ['last night was so boring lol', false, 49.8], ["i'm fine", true, 53.4]], typingAt: [48.54, 48.9], typed: { text: 'im fine', from: 52.0, to: 52.9 }, sendAt: 53.3, readAt: 54.0, readLabel: 'Read 9:02 AM' });
  }, 'up'],
  // K — you walk out into the sunrise, pretending to be fine
  [54.66, 59.58, 1700, (g, T) => {
    camera(g, { z: punch(T, 54.66) * lerp(1.06, 1.0, prog(T, 54.7, 59.5)), x: 540, y: 1050 }, () => {
      sunrise(g, T, 0.6 + 0.4 * prog(T, 54.7, 59.5)); dust(g, T, 30);
      person(g, { c: 'YOU', x: 540, y: 1660, s: 1.15, t: T, walk: walkPh(T), expr: T > 57.2 ? 'sad' : 'forced', headphones: true, z: 1, id: 'you' });
    });
    neon(g, 'MR. BRIGHTSIDE', 540, 380, 96, PAL.yellow, prog(T, 55.0, 55.3), { ls: 4 });
  }, 'fade'],
  // L — end card
  [59.58, 63.84, 1640, (g, T) => endCard(g, T, 59.58, 63.84, (o, t) => sunrise(o, t, 1))],
];
function i0() { return false; }

export function draw(g, T) { runShots(g, T, SHOTS); }
