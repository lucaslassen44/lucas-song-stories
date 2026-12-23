// v3_promdress.js — "Prom Dress" v3: one continuous story (hallway rejection → getting ready → table 12 alone → the girl crying in her prom dress → you dance anyway).
import { runShots, punch, walkPh, walkTo, tears, speech, flowers, bowtie, discoBall, sparkles, hallway, promHall, roundTable, mirrorFrame, bedroom2, dust, titleCard, cameraFlash, MAYA,
  person, CAST, PAL, neon, bokeh, camera, blurred, text, rr, ell, poly, linGrad, glow, rgba, clamp, lerp, prog, ease, pulse, beatIndex, rng, qaBox, W, H, S } from './kit.js';
import { heart } from './brightside2.js';

S.beat0 = 5.85; S.period = 60 / 117.5;
const GIRL = { ...MAYA, top: 'tee', topCol: '#ff6fb5', dress: '#ff6fb5', pants: MAYA.skin, shoes: '#ffd25c' };
const HALL = { poster: 'PROM — SAT 8PM', posterSub: 'senior class of 2026' };
const tie = (x, y, s) => bowtie(g_, x + 4 * s, y - 470 * s, s);
let g_;

const SHOTS = [
  // A — hook: the prom poster, you at your locker with flowers
  [0.0, 4.26, 1660, (g, T) => {
    camera(g, { z: lerp(1.0, 1.1, ease.inOut(prog(T, 0, 4.26))), x: 540, y: lerp(1050, 950, prog(T, 0, 4.26)) }, () => {
      hallway(g, T, HALL);
      person(g, { c: 'YOU', x: 540, y: 1720, s: 1.1, t: T, expr: 'tense', lookY: 0.3, pose: { L: [0.12, 0.05], R: [0.5, 1.6] }, keepArms: true, z: 0.9, id: 'you' });
      flowers(g, 540 + 70, 1720 - 330 * 1.1, 1.3);
    });
  }, 'cut'],
  // B — "Prom."
  [4.26, 5.36, 1600, (g, T) => {
    camera(g, { z: punch(T, 4.26, 0.12), x: 540, y: 960 }, () => {
      g.fillStyle = '#140a22'; g.fillRect(-300, -300, W + 600, H + 600); discoBall(g, T, 540, 560, 130); sparkles(g, T, 40, 3);
      const t = T - 4.26, fl = t < 0.3 ? ([1, 0, 1, 0.3, 1, 0, 1][Math.floor(t / 0.045)] ?? 1) : 1;
      neon(g, 'PROM DRESS', 540, 1040, 130, '#ff6fb5', fl, { ls: 6 }); neon(g, 'MXMTOON', 540, 1200, 56, PAL.yellow, prog(T, 4.5, 4.8), { ls: 8 });
    });
  }, 'cut'],
  // C — you ask your crush; she already has a date; they walk off together
  [5.36, 14.92, 1700, (g, T) => {
    const [yx, yw] = walkTo(T, 7.3, 8.5, 160, 400);
    const [mx, mw] = walkTo(T, 9.9, 11.2, 1250, 900);
    const leave = prog(T, 12.2, 14.4), lx = ease.in(leave) * 700;
    const offer = T > 8.6 && T < 13.0;
    camera(g, { z: punch(T, 5.36) * lerp(1.0, 1.06, prog(T, 5.4, 14.9)), x: 560, y: 1100 }, () => {
      hallway(g, T, HALL);
      person(g, { c: 'HIM', x: mx + lx, y: 1690, s: 0.98, t: T, walk: mw || (leave > 0.02 && leave < 0.98) ? walkPh(T) : null, back: leave > 0.02, expr: 'smile', facing: -0.5, lookX: -1, pose: T > 11.2 && T < 12.2 ? 'wave' : 'pockets', z: 0.8, id: 'him' });
      person(g, { c: 'HER', x: 690 + lx, y: 1690, s: 0.95, t: T, walk: leave > 0.02 && leave < 0.98 ? walkPh(T) : null, back: leave > 0.02, expr: T < 9.4 ? 'neutral' : (T < 10.5 ? 'forced' : 'happy'), facing: T > 10.2 ? 0.5 : -0.5, lookX: T > 10.2 ? 1 : -1, z: 0.8, id: 'her' });
      person(g, { c: 'YOU', x: yx, y: 1720, s: 1.02, t: T, walk: yw ? walkPh(T) : null, expr: T < 5.9 ? 'neutral' : (T < 9.4 ? 'smile' : (T < 10.6 ? 'forced' : 'sad')), facing: T < 6.0 ? 0 : 0.6, lookX: T < 6.0 ? 0 : 1, pose: offer ? { L: [0.12, 0.05], R: [1.1, 0.4] } : { L: [0.12, 0.05], R: [0.5, 1.6] }, keepArms: true, z: 0.9, id: 'you' });
      const fx = offer ? yx + 160 : yx + 70, fy = offer ? 1720 - 470 * 1.02 : 1720 - 330 * 1.02; flowers(g, fx, fy, 1.3, prog(T, 13.0, 13.8));
    });
    speech(g, 'wanna go to prom?', 380, 640, ease.back(prog(T, 8.6, 8.9)) * (1 - prog(T, 9.9, 10.1)), 430, 900);
    speech(g, 'oh... i have a date 😬', 700, 700, ease.back(prog(T, 10.1, 10.4)) * (1 - prog(T, 12.1, 12.3)), 690, 900);
  }],
  // D — getting ready anyway: bowtie over the hoodie
  [14.92, 21.66, 1660, (g, T) => {
    const fix = T < 18.6 ? 1 : 1 - prog(T, 18.6, 19.1);
    g_ = g;
    camera(g, { z: punch(T, 14.92) * lerp(1.0, 1.08, prog(T, 14.9, 21.6)), x: 540, y: 1000 }, () => {
      bedroom2(g, T, { clock: '7:42' });
      mirrorFrame(g, 330, 860, 380, 980, () => { person(g, { c: 'YOU', x: 330, y: 1580, s: 1.15, t: T, expr: T > 17.5 ? 'sad' : 'neutral', noQA: true, noShadow: true }); tie(330, 1580, 1.15); });
      person(g, { c: 'YOU', x: 420, y: 2350, s: 1.9, t: T, back: true, pose: 'idle', pose2: { L: [2.3, 2.9], R: [2.3, 2.9] }, poseK: fix, z: 1.3, id: 'you' });
    });
  }, 'dip'],
  // E — table 12, alone; couples dance behind; you pretend to text
  [21.66, 30.18, 1700, (g, T) => {
    const b = beatIndex(T), p = pulse(T, 5);
    g_ = g;
    camera(g, { z: punch(T, 21.66) * lerp(1.0, 1.12, ease.inOut(prog(T, 21.7, 30.1))), x: 540, y: 1180 }, () => {
      blurred(g, 6, o => { promHall(o, T); [['P1', 160], ['P2', 290], ['P3', 780], ['P4', 910]].forEach(([id, x], i) => person(o, { c: id, x, y: 1420, s: 0.7, t: T, expr: 'laugh', pose: (b + i) % 2 ? 'cheer' : 'wave', bob: -p * 12, noQA: true })); });
      person(g, { c: 'YOU', x: 540, y: 1980, s: 1.25, t: T, expr: T > 24.6 ? 'forced' : 'sad', lookY: T > 26.4 ? 0.8 : 0.2, pose: T > 26.4 ? 'phone' : 'idle', phone: T > 26.4, z: 0.9, id: 'you' });
      tie(540, 1980, 1.25);
      if (T > 26.4) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 540, 1980 - 360 * 1.25, 180, '#9fd8ff', 0.35); g.restore(); }
      roundTable(g, 540, 1560, 1.25, 'TABLE 12');
      g.fillStyle = '#ff6fb5'; ell(g, 360, 1540, 34, 22); g.fill(); g.fillStyle = '#8fd0ff'; rr(g, 700, 1470, 40, 80, 8); g.fill();
    });
    [23.0, 25.2, 27.4].forEach((t0, i) => cameraFlash(g, [240, 860, 300][i], 1000, prog(T, t0, t0 + 0.3)));
  }],
  // F — the next table: a girl crying in her prom dress; her date left
  [30.18, 38.70, 1700, (g, T) => {
    g_ = g;
    camera(g, { z: punch(T, 30.18) * lerp(1.0, 1.06, prog(T, 30.2, 38.6)), x: lerp(420, 640, ease.inOut(prog(T, 30.3, 32.0))), y: 1200 }, () => {
      promHall(g, T, { ball: true });
      g.fillStyle = 'rgba(10,6,24,.35)'; g.fillRect(-400, -400, W + 800, H + 800);
      person(g, { c: 'YOU', x: 230, y: 1760, s: 1.05, t: T, expr: T > 31.0 ? 'sad' : 'forced', facing: 0.6, lookX: T > 30.8 ? 1 : 0, z: 0.9, id: 'you' }); tie(230, 1760, 1.05);
      roundTable(g, 230, 1560, 1.0, 'TABLE 12');
      person(g, { c: GIRL, x: 870, y: 1760, s: 1.02, t: T, expr: 'hurt', lookY: 0.5, pose: T > 34.6 ? 'phone' : 'head', phone: T > 34.6, z: 0.9, id: 'girl' });
      tears(g, 870, 1760, 1.02, T, 1);
      roundTable(g, 870, 1560, 1.0, 'TABLE 13');
    });
    if (T > 35.0) { const k = ease.back(prog(T, 35.0, 35.3)); g.save(); g.translate(770, 560); g.scale(k, k); g.fillStyle = '#111'; rr(g, -190, -150, 380, 300, 30); g.fill(); g.fillStyle = '#f4f2f8'; rr(g, -176, -136, 352, 272, 22); g.fill(); text(g, 'Tyler', 0, -96, { size: 30, color: '#1a1424' }); g.fillStyle = '#e3dfeb'; rr(g, -156, -60, 312, 110, 30); g.fill(); text(g, "sorry, leaving w jess", 0, -24, { size: 26, color: '#1a1424', weight: 800 }); text(g, '✌️', 0, 22, { size: 30 }); g.restore(); }
  }],
  // G — you walk over and ask her to dance; you're both terrible at it
  [38.70, 47.66, 1700, (g, T) => {
    const [yx, yw] = walkTo(T, 38.8, 40.2, -150, 380);
    const dance = T > 43.0, b = beatIndex(T), p = pulse(T, 5), side = dance ? Math.sin((T - S.beat0) / S.period * Math.PI) * 50 : 0;
    g_ = g;
    camera(g, { z: punch(T, 38.7) * (dance ? 1.0 + 0.03 * p : lerp(1.08, 1.0, prog(T, 38.7, 43))), x: 540, y: 1150 }, () => {
      promHall(g, T); sparkles(g, T, dance ? 40 : 10, 5);
      const gx = 720 - side * 0.6, ux = dance ? 360 + side : yx;
      person(g, { c: GIRL, x: gx, y: 1720, s: 1.0, t: T, expr: dance ? 'laugh' : (T > 41.6 ? 'smile' : 'hurt'), facing: -0.5, lookX: -1, pose: dance ? ['cheer', 'hips', 'wave', 'laugh'][(b + 1) % 4] : (T > 41.4 ? 'idle' : 'head'), bob: dance ? -p * 22 : 0, blush: T > 41.6 ? 1 : 0, z: 0.9, id: 'girl' });
      tears(g, gx, 1720, 1.0, T, 1 - prog(T, 41.0, 42.0));
      person(g, { c: 'YOU', x: ux, y: 1720, s: 1.02, t: T, walk: yw ? walkPh(T) : null, expr: dance ? 'laugh' : 'smile', facing: 0.5, lookX: 1, pose: dance ? ['wave', 'cheer', 'laugh', 'hips'][b % 4] : (T > 40.3 ? { L: [0.12, 0.05], R: [1.15, 0.3] } : 'idle'), bob: dance ? -p * 22 : 0, z: 0.9, id: 'you' }); tie(ux, 1720, 1.02);
    });
    speech(g, 'wanna dance?', 380, 640, ease.back(prog(T, 40.4, 40.7)) * (1 - prog(T, 42.0, 42.2)), 400, 900);
    if (dance) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const k = ((T - 43) * 0.6 + i / 5) % 1; g.globalAlpha = Math.sin(k * Math.PI) * 0.8; heart(g, 300 + i * 120, 1100 - k * 400, 22, '#ff7ab8'); } g.restore(); }
  }],
  // H — end card over the dance floor
  [47.66, 51.84, 1640, (g, T) => {
    const b = beatIndex(T), p = pulse(T, 5);
    camera(g, { z: punch(T, 47.66) * lerp(1.0, 1.04, prog(T, 47.7, 51.8)), x: 540, y: 1000 }, () => {
      blurred(g, 10, o => { promHall(o, T); person(o, { c: GIRL, x: 720, y: 1720, s: 1.0, t: T, expr: 'laugh', pose: ['cheer', 'hips'][b % 2], bob: -p * 22, noQA: true }); person(o, { c: 'YOU', x: 360, y: 1720, s: 1.02, t: T, expr: 'laugh', pose: ['wave', 'cheer'][b % 2], bob: -p * 22, noQA: true }); });
    });
    const k = ease.back(prog(T, 47.7, 48.05));
    if (k > 0) { g.save(); g.translate(540, 760); g.scale(k, k); g.fillStyle = 'rgba(12,8,26,.72)'; rr(g, -420, -120, 840, 240, 40); g.fill(); text(g, 'WHICH SONG SHOULD', 0, -38, { size: 56 }); text(g, 'I DO NEXT?', 0, 32, { size: 64, color: PAL.yellow }); g.restore(); const bb = Math.abs(Math.sin(T * 5)) * 18; text(g, '↓', 900, 1720 + bb, { size: 110, color: PAL.yellow, shadow: 'rgba(0,0,0,.6)' }); text(g, 'COMMENT', 900, 1620, { size: 34, weight: 800 }); }
    const f = prog(T, 51.3, 51.84); if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
  }, 'fade'],
];

export function draw(g, T) { g_ = g; runShots(g, T, SHOTS); }
