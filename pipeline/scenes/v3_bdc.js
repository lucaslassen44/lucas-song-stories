// v3_bdc.js — Boys Don't Cry v3: one continuous story (your apartment → the fight → texts → friends → her building → the roof → sunrise).
import { runShots, punch, walkPh, walkTo, tears, burst, smileMask, flowers, speech, phoneTyping, apartment, doorPanel, apartmentRed, DOOR, streetNight, dust, endCard,
  rain, msgBubble, person, CAST, PAL, neon, bokeh, skyline, camera, blurred, text, rr, ell, poly, linGrad, glow, rgba, clamp, lerp, prog, ease, pulse, beatIndex, rng, qaBox, W, H, S } from './kit.js';
import { barInterior, rooftop, sunrise } from './brightside2.js';

S.beat0 = 0.77; S.period = 60 / 112.3;
const shake = (T, t0, a = 14) => { const k = 1 - prog(T, t0, t0 + 0.4); return k > 0 ? [Math.sin(T * 90) * a * k, Math.cos(T * 77) * a * k] : [0, 0]; };

function herBuilding(g, T, lit) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0c0b26', '#1c1844', '#2a1f4e']); g.fillRect(-400, -400, W + 800, H + 800);
  skyline(g, -400, 700, W + 800, 500, 17, { col: '#16133a', lit: 0.2 }); rain(g, T, 90, 0.22);
  g.fillStyle = '#3a2c4a'; g.fillRect(140, 180, 800, 1240); g.fillStyle = '#2e2240'; for (let i = 0; i < 12; i++) g.fillRect(140, 220 + i * 100, 800, 6);
  // her window (top right) — warm until the lights go off
  g.fillStyle = '#1a1428'; rr(g, 600, 300, 260, 300, 8); g.fill();
  if (lit > 0) { g.fillStyle = rgba('#ffcf8a', lit); rr(g, 616, 316, 228, 268, 4); g.fill(); glow(g, 730, 450, 260, '#ffcf8a', 0.5 * lit); g.fillStyle = rgba('#7a4a3a', 0.6 * lit); ell(g, 700, 470, 26, 30); g.fill(); rr(g, 670, 500, 60, 90, 20); g.fill(); }
  g.strokeStyle = '#1a1428'; g.lineWidth = 10; g.beginPath(); g.moveTo(730, 316); g.lineTo(730, 584); g.stroke();
  [[220, 300], [220, 700], [600, 700]].forEach(([x, y]) => { g.fillStyle = '#1a1428'; rr(g, x, y, 260, 300, 8); g.fill(); g.fillStyle = '#2a2240'; rr(g, x + 16, y + 16, 228, 268, 4); g.fill(); });
  // door + number
  g.fillStyle = '#1a1220'; rr(g, 420, 1040, 240, 380, 8); g.fill(); g.fillStyle = '#5a3a48'; rr(g, 436, 1056, 208, 364, 6); g.fill(); g.fillStyle = PAL.yellow; ell(g, 612, 1250, 9, 9); g.fill();
  g.fillStyle = '#e8e0d0'; rr(g, 500, 980, 80, 44, 6); g.fill(); text(g, '4B', 540, 1003, { size: 30, color: '#2a1a24' });
  glow(g, 540, 1000, 180, '#ffe0a0', 0.4);
  g.fillStyle = '#2a2540'; g.fillRect(-400, 1420, W + 800, 900); g.fillStyle = 'rgba(160,170,255,.08)'; for (let i = 0; i < 6; i++) ell(g, 200 + i * 160, 1600 + (i % 2) * 120, 80, 10), g.fill();
}

const SHOTS = [
  // A — hook: you at the window, rain
  [0.0, 6.07, 1560, (g, T) => {
    camera(g, { z: lerp(1.0, 1.12, prog(T, 0, 6.07)), x: 300, y: 900 }, () => {
      apartment(g, T, {});
      person(g, { c: 'YOU', x: 290, y: 1500, s: 1.15, t: T, back: true, z: 0.9, id: 'you' });
      doorPanel(g, 0);
      g.save(); g.globalAlpha = 0.5; rain(g, T, 50, 0.2); g.restore();
    });
  }, 'cut'],
  // B — "Cry." close-up, single tear
  [6.07, 7.35, 1620, (g, T) => {
    camera(g, { z: lerp(1.0, 1.06, prog(T, 6.07, 7.35)), x: 540, y: 960 }, () => {
      g.fillStyle = '#1a1430'; g.fillRect(-300, -300, W + 600, H + 600);
      person(g, { c: 'YOU', x: 540, y: 3300, s: 4.4, t: T, expr: 'hurt', still: true, noQA: true });
      const k = prog(T, 6.2, 7.3); g.fillStyle = 'rgba(170,225,255,.95)'; const ex = 540 + 22 * 4.4, ey = 3300 - 530 * 4.4 + 40 + k * 300;
      g.beginPath(); g.moveTo(ex, ey - 30); g.quadraticCurveTo(ex + 22, ey + 10, ex, ey + 22); g.quadraticCurveTo(ex - 22, ey + 10, ex, ey - 30); g.fill();
    });
  }, 'cut'],
  // C — "imagine it's you": you turn around, title
  [7.35, 9.19, 1600, (g, T) => {
    camera(g, { z: punch(T, 7.35) * 1.05, x: 540, y: 1000 }, () => {
      apartment(g, T, {}); doorPanel(g, 0);
      person(g, { c: 'YOU', x: 540, y: 1750, s: 1.4, t: T, expr: 'neutral', facing: 0, z: 1, id: 'you' });
    });
    neon(g, "BOYS DON'T CRY", 540, 330, 92, '#ff4f6d', prog(T, 7.4, 7.6), { ls: 4 }); neon(g, 'THE CURE', 540, 450, 46, PAL.yellow, prog(T, 7.7, 7.9), { ls: 6 });
  }],
  // D — the fight, she walks out the door (one continuous take)
  [9.19, 19.48, 1700, (g, T) => {
    const angry = T > 9.4 && T < 15.5, [sx, sy] = shake(T, 18.3, 18);
    const yell = T > 13.3 && T < 14.6;
    // her path: 9.2–15.9 in place, 15.9–17.1 walk to the door, 17.1–17.9 through it, door shuts 17.9–18.3
    const p1 = prog(T, 15.9, 17.1), p2 = prog(T, 17.1, 17.9);
    let hx = lerp(650, 880, ease.inOut(p1)), hy = lerp(1650, 1300, ease.inOut(p1)), hs = lerp(0.98, 0.86, p1);
    if (p2 > 0) { hy = lerp(1300, 1082, ease.inOut(p2)); hs = lerp(0.86, 0.7, p2); }
    const open = ease.out(prog(T, 16.7, 17.1)) * (1 - ease.in(prog(T, 17.9, 18.3)));
    camera(g, { z: punch(T, 9.19) * (yell ? 1.06 + 0.02 * Math.sin(T * 30) : lerp(1.0, 1.04, prog(T, 9.2, 19.4))), x: 560, y: 1150, sx, sy }, () => {
      apartment(g, T, {});
      apartmentRed(g, angry ? 0.5 + 0.5 * pulse(T, 4) : 0);
      // she is drawn inside the door clip once she reaches it, so the frame and panel hide her as she leaves
      const drawHer = () => person(g, { c: 'HER', x: hx, y: hy, s: hs, t: T, back: T > 16.0, walk: (p1 > 0.02 && p1 < 0.98) || (p2 > 0.02 && p2 < 0.98) ? walkPh(T) : null, expr: T < 13.3 ? 'tense' : (T < 14.0 ? 'shock' : 'hurt'), facing: -0.6, lookX: -1, pose: T < 13.3 ? 'hips' : 'idle', z: lerp(0.7, 0.2, p1), id: 'her' });
      if (T < 18.3) { if (p2 > 0) { g.save(); g.beginPath(); g.rect(DOOR.x, DOOR.y, DOOR.w, 2000); g.clip(); drawHer(); g.restore(); } else drawHer(); }
      if (T > 14.0 && T < 16.0) tears(g, hx, hy, hs, T, ease.out(prog(T, 14.0, 14.8)));
      if (T > 15.9 && T < 17.1) { g.fillStyle = '#2a2236'; rr(g, hx + 48 * hs, hy - 330 * hs, 70 * hs, 80 * hs, 14); g.fill(); }
      const reach = T > 16.2 && T < 18.6;
      person(g, { c: 'YOU', x: 320, y: 1660, s: 1.02, t: T, expr: yell ? 'sing' : (T > 13.3 ? (T > 14.6 ? 'shock' : 'sing') : 'tense'), facing: lerp(0.6, 0.8, p1), lookX: 1, pose: reach ? 'tapR' : (angry ? 'hips' : 'idle'), z: 0.9, id: 'you' });
      doorPanel(g, open);
    });
    if (angry) { burst(g, 360, 600, 110, ease.back(prog(T, 9.5, 9.75)) * (1 - prog(T, 12.6, 12.8))); burst(g, 760, 720, 80, ease.back(prog(T, 10.6, 10.8)) * (1 - prog(T, 12.6, 12.8)), '#ff7a3b'); }
    if (yell) burst(g, 400, 620, 150, ease.back(prog(T, 13.3, 13.5)), '#ff2040', '!!!');
    if (T > 18.3 && T < 19.0) text(g, 'SLAM', 860, 560, { size: 90 * (1 + 0.3 * (1 - prog(T, 18.3, 18.6))), color: '#fff', shadow: 'rgba(0,0,0,.7)' });
  }],
  // E — "i'm sorry" … Read
  [19.48, 24.38, 1740, (g, T) => {
    phoneTyping(g, T, { t0: 19.48, name: 'Jess', msgs: [["i didn't mean it", true, 19.6], ["i'm sorry", true, 21.65]], typed: { text: "im sorry", from: 20.0, to: 21.2 }, sendAt: 21.6, readAt: 22.5, readLabel: 'Read 11:52 PM', dim: prog(T, 23.6, 24.4) * 0.6 });
  }, 'up'],
  // F — next day with the friends: "you good?" → you laugh it off
  [24.38, 31.64, 1680, (g, T) => {
    const p = pulse(T, 6), laugh = T > 27.6 && T < 30.2;
    camera(g, { z: punch(T, 24.38) * lerp(1.0, 1.06, prog(T, 24.4, 31.6)), x: 540, y: 1100 }, () => {
      barInterior(g, T);
      person(g, { c: 'P1', x: 200, y: 1700, s: 0.92, t: T, expr: laugh ? 'laugh' : 'neutral', pose: laugh ? 'laugh' : 'cup', cup: !laugh, facing: 0.5, lookX: T > 30.3 ? -0.6 : 1, bob: laugh ? -p * 10 : 0, z: 0.9, id: 'p1' });
      person(g, { c: 'P3', x: 860, y: 1700, s: 0.95, t: T, expr: laugh ? 'laugh' : 'neutral', pose: laugh ? 'laugh' : 'pockets', facing: -0.5, lookX: T > 30.3 ? 0.6 : -1, bob: laugh ? -p * 10 : 0, z: 0.9, id: 'p3' });
      person(g, { c: 'YOU', x: 530, y: 1720, s: 0.98, t: T, expr: T > 30.3 ? 'hurt' : (laugh ? 'laugh' : 'forced'), pose: laugh ? 'laugh' : 'cup', cup: !laugh, bob: laugh ? -p * 12 : 0, z: 0.9, id: 'you' });
    });
    speech(g, 'you good bro?', 330, 620, ease.back(prog(T, 24.8, 25.1)) * (1 - prog(T, 27.3, 27.5)), 220, 900);
    speech(g, 'never been better lol', 560, 700, ease.back(prog(T, 27.7, 28.0)) * (1 - prog(T, 30.0, 30.2)), 540, 900);
    if (laugh) { ['HA', 'HAHA', 'HA'].forEach((s, i) => { const k = prog(T, 27.8 + i * 0.4, 28.8 + i * 0.4); if (k > 0 && k < 1) { g.save(); g.globalAlpha = Math.sin(k * Math.PI); text(g, s, [200, 540, 860][i], 860 - k * 120, { size: 48, color: PAL.yellow }); g.restore(); } }); }
  }],
  // G — home again: you come in through the same door, the smile drops, it hits you
  [31.64, 36.58, 1700, (g, T) => {
    const pIn = prog(T, 31.8, 32.6), pWalk = prog(T, 32.6, 33.8);
    const open = ease.out(prog(T, 31.7, 32.0)) * (1 - ease.in(prog(T, 32.9, 33.2)));
    let x = 880, y = lerp(1082, 1300, ease.inOut(pIn)), s = lerp(0.7, 0.86, pIn);
    if (pWalk > 0) { x = lerp(880, 540, ease.inOut(pWalk)); y = lerp(1300, 1680, ease.inOut(pWalk)); s = lerp(0.86, 1.05, pWalk); }
    const broke = T > 34.4;
    camera(g, { z: punch(T, 31.64) * lerp(1.0, broke ? 1.25 : 1.05, ease.inOut(prog(T, 33.8, 36.5))), x: 540, y: lerp(1150, 1000, prog(T, 33.8, 36.5)) }, () => {
      apartment(g, T, {});
      g.fillStyle = 'rgba(10,8,30,.35)'; g.fillRect(-400, -400, W + 800, H + 800);
      const drawMe = () => person(g, { c: 'YOU', x, y, s, t: T, walk: (pIn > 0.02 && pIn < 0.98) || (pWalk > 0.02 && pWalk < 0.98) ? walkPh(T) : null, expr: broke ? 'hurt' : (T > 33.9 ? 'sad' : 'forced'), pose: broke ? 'head' : 'idle', z: lerp(0.2, 0.9, pWalk), id: 'you' });
      if (pIn >= 0.98) doorPanel(g, open);
      if (pIn < 0.98 && pWalk === 0) { g.save(); g.beginPath(); g.rect(DOOR.x, DOOR.y, DOOR.w, 2000); g.clip(); drawMe(); g.restore(); } else drawMe();
      if (broke) tears(g, x, y, s, T, ease.out(prog(T, 34.6, 35.6)));
      if (pIn < 0.98) doorPanel(g, open);
    });
  }, 'dip'],
  // H1 — flowers, walking to her place (camera tracks, street scrolls)
  [36.58, 40.88, 1700, (g, T) => {
    const sc = (T - 36.58) * 260;
    camera(g, { z: punch(T, 36.58) * 1.0, x: 540, y: 1100 }, () => {
      streetNight(g, T, { scroll: sc, rain: true });
      person(g, { c: 'YOU', x: 480, y: 1680, s: 1.05, t: T, walk: walkPh(T), expr: 'sad', facing: 0.4, lookX: 1, pose: { L: [0.12, 0.05], R: [0.5, 1.6] }, keepArms: true, z: 0.9, id: 'you' });
      flowers(g, 480 + 70, 1680 - 330 * 1.05, 1.3);
    });
  }],
  // H2 — her door: the light goes off, knock, no answer, flowers droop
  [40.88, 45.86, 1720, (g, T) => {
    const lit = 1 - prog(T, 41.6, 41.75), knock = T > 42.2 && T < 43.8, kb = knock ? Math.max(0, Math.sin((T - 42.2) * 12)) : 0;
    camera(g, { z: punch(T, 40.88) * lerp(1.0, 1.12, ease.inOut(prog(T, 42.0, 45.8))), x: 540, y: lerp(960, 1220, ease.inOut(prog(T, 41.9, 43.0))) }, () => {
      herBuilding(g, T, lit);
      person(g, { c: 'YOU', x: 540, y: 1720, s: 1.02, t: T, back: true, pose: knock ? 'idle' : 'idle', pose2: { L: [0.12, 0.05], R: [2.6 - kb * 0.3, 0.9] }, poseK: knock ? 1 : 0, z: 0.9, id: 'you' });
      flowers(g, 540 - 90, 1720 - 300 * 1.02, 1.3, prog(T, 44.0, 45.0));
    });
    if (knock) { const k = (T - 42.2) % 0.52 < 0.2; if (k) text(g, 'knock', 700 + Math.sin(T * 7) * 20, 920, { size: 46, color: '#fff', shadow: 'rgba(0,0,0,.7)' }); }
  }, 'fade'],
  // I — the roof in the rain: you finally cry
  [45.86, 50.76, 1680, (g, T) => {
    camera(g, { z: punch(T, 45.86) * lerp(1.2, 1.0, ease.inOut(prog(T, 45.9, 50.7))), x: 540, y: 1050 }, () => {
      rooftop(g, T); rain(g, T, 150, 0.28);
      person(g, { c: 'YOU', x: 560, y: 1600, s: 1.1, t: T, expr: 'hurt', lookY: 0.5, pose: T > 47.5 ? 'head' : 'pockets', z: 1, id: 'you' });
      tears(g, 560, 1600, 1.1, T, ease.out(prog(T, 46.4, 47.6)));
      flowers(g, 380, 1640, 1.1, 1.0);
    });
  }, 'dip'],
  // J — your best friend walks up, hand on your shoulder; the rain stops, the sky starts to warm
  [50.76, 57.14, 1660, (g, T) => {
    const [fx, walking] = walkTo(T, 51.0, 53.2, -160, 330), dawn = ease.inOut(prog(T, 53.5, 57.1));
    camera(g, { z: punch(T, 50.76) * lerp(1.0, 1.04, prog(T, 50.8, 57.1)), x: 540, y: 1050 }, () => {
      rooftop(g, T);
      if (dawn > 0) { g.save(); g.globalAlpha = dawn * 0.85; sunrise(g, T, dawn * 0.6); g.restore(); }
      g.save(); g.globalAlpha = 1 - dawn; rain(g, T, 150, 0.28); g.restore();
      person(g, { c: 'P1', x: fx, y: 1600, s: 1.05, t: T, walk: walking ? walkPh(T) : null, expr: 'sad', facing: 0.5, lookX: 1, pose: T > 53.4 ? 'tapR' : 'idle', z: 1, id: 'p1' });
      person(g, { c: 'YOU', x: 600, y: 1600, s: 1.1, t: T, expr: T > 54.5 ? 'sad' : 'hurt', lookX: T > 53.6 ? -0.7 : 0, lookY: T > 53.6 ? 0 : 0.5, pose: T > 53.6 ? 'pockets' : 'head', z: 1, id: 'you' });
      tears(g, 600, 1600, 1.1, T, 1 - prog(T, 55.5, 57.0));
    });
  }],
  // K — sunrise, both from behind
  [57.14, 60.70, 1660, (g, T) => {
    camera(g, { z: lerp(1.08, 1.0, ease.inOut(prog(T, 57.1, 60.7))), x: 540, y: 1000 }, () => {
      sunrise(g, T, 0.7 + 0.3 * prog(T, 57.1, 60.7)); dust(g, T, 30);
      person(g, { c: 'P1', x: 400, y: 1640, s: 1.05, t: T, back: true, pose: 'tapR', z: 1, id: 'p1' });
      person(g, { c: 'YOU', x: 640, y: 1640, s: 1.08, t: T, back: true, z: 1, id: 'you' });
    });
  }, 'fade'],
  // L — end card
  [60.70, 64.64, 1640, (g, T) => endCard(g, T, 60.7, 64.64, (o, t) => sunrise(o, t, 1))],
];

export function draw(g, T) { runShots(g, T, SHOTS); }
