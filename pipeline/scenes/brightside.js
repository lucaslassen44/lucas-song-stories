// brightside.js — shot list for "Mr. Brightside" (song time T = video time)
import { W, H, S, CAP, clamp, lerp, prog, ease, rr, ell, poly, linGrad, radGrad, glow, rgba, text, captions, camera, blurred, pulse, beatIndex, rng, measure } from '../engine/core.js';
import { person, walkAlong, CAST } from '../engine/character.js';
import { PAL, partyRoom, crowd, barExterior, neon, street, concert, turntable, bokeh, silhouette, stringLights } from './sets.js';

const ROOM_CROWD = [{ c: 'P1', x: 110, z: 0.3, ph: 0 }, { c: 'P2', x: 280, z: 0.3, ph: 1 }, { c: 'P3', x: 450, z: 0.3, ph: 0, f: 0.4 }, { c: 'P4', x: 615, z: 0.3, ph: 1, f: -0.4 }];
const chunk = (id, i) => S.timeline.lines.find(l => l.id === id).chunks[i];
const punch = (T, t0, amt = 0.06) => 1 + amt * (1 - ease.out(prog(T, t0, t0 + 0.32)));

// ---------------------------------------------------------------- shots
const SHOTS = [
  // 0 — HOOK: outside the bar, the writer sees them through the window
  [0.0, 6.10, (g, T) => {
    S.capY = 1330;
    const z = lerp(1.0, 1.16, ease.inOut(prog(T, 0, 6.1))) * (1 + 0.22 * (1 - ease.out(prog(T, 0, 0.55))));
    camera(g, { z, x: 580, y: 860 }, () => {
      const lean = ease.inOut(prog(T, chunk('H1', 2).t0 - 0.2, chunk('H1', 2).t0 + 0.5));
      barExterior(g, T, { lean });
      person(g, { c: 'WRITER', x: 300, y: 2260, s: 2.2, t: T, back: true, z: 1.2, id: 'writer' });
    });
  }],
  // 1 — "Now imagine it's you." lights snap on with the drums
  [6.10, 8.05, (g, T) => {
    S.capY = 1380;
    const on = ease.out(prog(T, 6.10, 6.35));
    camera(g, { z: punch(T, 6.1, 0.12) * lerp(1.0, 1.06, prog(T, 6.1, 8.05)), x: 540, y: 960 }, () => {
      blurred(g, 10, o => { partyRoom(o, T, { beams: on }); crowd(o, T, { list: ROOM_CROWD, y: 1330, s: 0.5 }); });
      g.fillStyle = `rgba(6,3,14,${0.75 * (1 - on)})`; g.fillRect(-200, -200, W + 400, H + 400);
      person(g, { c: 'YOU', x: 540, y: 1700, s: 1.55, t: T, expr: T < 6.6 ? 'neutral' : 'smile', pose: 'cup', cup: true, z: 1, id: 'you' });
    });
    bokeh(g, T, 2, 10, { a: 0.10 * on, r0: 30, r1: 80 });
  }],
  // 2 — the party, you came for one person (push in on you looking at the door)
  [8.05, 12.85, (g, T) => {
    S.capY = 1560;
    const push = ease.inOut(prog(T, 10.55, 12.6));
    camera(g, { z: punch(T, 8.05) * lerp(1.0, 1.35, push), x: lerp(560, 380, push), y: lerp(1040, 1240, push) }, () => {
      partyRoom(g, T, { beams: 0.8 });
      crowd(g, T, { list: [...ROOM_CROWD, { c: 'P5', x: 990, z: 0.3, ph: 0 }], y: 1330, s: 0.5 });
      person(g, { c: 'YOU', x: 300, y: 1760, s: 0.82, t: T, expr: push > 0.3 ? 'neutral' : 'smile', pose: 'cup', cup: true, lookX: push > 0.3 ? 1 : 0.2, facing: push > 0.3 ? 0.6 : 0.1, z: 0.9, id: 'you' });
    });
  }],
  // 3 — she walks in (door -> her spot), sees you, smiles
  [12.85, 16.0, (g, T) => {
    S.capY = 1560;
    const door = ease.out(prog(T, 12.85, 13.3));
    const k = prog(T, 13.15, 14.75); const kk = ease.inOut(k);
    const hx = lerp(905, 770, kk), hy = lerp(1060, 1520, kk), hs = lerp(0.40, 0.66, kk), hz = lerp(0.35, 0.6, kk);
    const wk = walkAlong(T, 13.15, 14.75, 0, 1);
    const sees = T > chunk('A3', 1).t0; const smiles = T > chunk('A3', 2).t0;
    camera(g, { z: punch(T, 12.85) * lerp(1.04, 1.1, prog(T, 12.85, 16)), x: 600, y: 1200 }, () => {
      partyRoom(g, T, { door, beams: 0.7 });
      crowd(g, T, { list: ROOM_CROWD, y: 1330, s: 0.5 });
      person(g, { c: 'HER', x: hx, y: hy, s: hs, z: hz, t: T, walk: wk.walk, expr: smiles ? 'happy' : 'neutral', lookX: sees ? -1 : 0, facing: sees ? -0.7 : -0.3, blush: smiles ? 0.8 : 0, id: 'her' });
      person(g, { c: 'YOU', x: 260, y: 1760, s: 0.82, t: T, expr: smiles ? 'smile' : 'neutral', pose: 'cup', cup: true, lookX: 1, facing: 0.6, z: 0.9, blush: smiles ? 0.6 : 0, id: 'you' });
    });
  }],
  // 4 — two-shot, everything's fine
  [16.0, 18.65, (g, T) => {
    S.capY = 1660;
    camera(g, { z: punch(T, 16.0) * lerp(1.0, 1.07, prog(T, 16, 18.65)), x: 540, y: 960 }, () => {
      blurred(g, 14, o => partyRoom(o, T, { beams: 0.4 }));
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radGrad(g, 540, 820, 0, 700, ['rgba(255,170,120,.28)', 'rgba(255,120,160,0)']); g.fillRect(0, 0, W, H); g.restore();
      person(g, { c: 'YOU', x: 290, y: 2120, s: 1.85, t: T, expr: 'happy', lookX: 1, facing: 0.7, pose: 'cup', cup: true, blush: 0.7, z: 1, id: 'you' });
      person(g, { c: 'HER', x: 800, y: 2120, s: 1.85, t: T, expr: 'happy', lookX: -1, facing: -0.7, blush: 0.9, tilt: -0.04, z: 1, id: 'her' });
    });
    hearts(g, T, 16.0);
  }],
  // 5 — TITLE: neon sign on the full-band hit
  [18.65, 21.65, (g, T) => {
    S.capY = 1500;
    camera(g, { z: punch(T, 18.65, 0.1) * lerp(1.0, 1.05, prog(T, 18.65, 21.65)), x: 540, y: 960 }, () => {
      g.fillStyle = '#140c1c'; g.fillRect(-200, -200, W + 400, H + 400);
      for (let row = 0; row < 60; row++) for (let i = -2; i < 14; i++) { const x = i * 96 + (row % 2) * 48, y = row * 34; g.fillStyle = (i * 7 + row * 3) % 5 === 0 ? '#25172a' : '#1f1424'; g.fillRect(x + 2, y + 2, 92, 30); }
      glow(g, 540, 820, 620, PAL.pink, 0.5);
      const t = T - 18.65; const fl = t < 0.32 ? ([1, 0, 1, 0.3, 1, 0, 1][Math.floor(t / 0.046)] ?? 1) : (Math.sin(T * 43) > 0.97 ? 0.6 : 1);
      neon(g, 'MR.', 540, 640, 120, PAL.pink, fl, { ls: 6 });
      neon(g, 'BRIGHTSIDE', 540, 800, 150, PAL.pink, fl, { ls: 2 });
      const k2 = prog(T, chunk('T1', 2).t0 - 0.05, chunk('T1', 2).t0 + 0.2);
      if (k2 > 0) neon(g, 'THE KILLERS', 540, 960, 64, PAL.yellow, k2 * (Math.sin(T * 51) > 0.98 ? 0.6 : 1), { ls: 8 });
    });
  }],
  // 5b — the record: their very first single
  [21.65, 24.45, (g, T) => {
    S.capY = 1520;
    camera(g, { z: punch(T, 21.65) * lerp(1.0, 1.05, prog(T, 21.65, 24.45)), x: 540, y: 960 }, () => turntable(g, T, 21.65));
    const k = ease.back(prog(T, 21.85, 22.2));
    g.save(); g.translate(540, 360); g.scale(k, k); g.fillStyle = '#ffc93c'; rr(g, -250, -48, 500, 96, 48); g.fill(); text(g, 'FIRST SINGLE · 2003', 0, 2, { size: 40, color: '#1b1030' }); g.restore();
  }],
  // 6 — then HE shows up: walks in, taps her arm, she turns and smiles at him
  [24.45, 26.05, (g, T) => {
    S.capY = 1560;
    const wk = walkAlong(T, 24.45, 25.25, 1250, 740);
    const tapK = ease.inOut(prog(T, 25.25, 25.5)) * (1 - ease.inOut(prog(T, 25.8, 26.05)));
    const turned = T > 25.55;
    camera(g, { z: punch(T, 24.45), x: 600, y: 1150 }, () => {
      partyRoom(g, T, { beams: 0.6 });
      crowd(g, T, { list: ROOM_CROWD.slice(0, 3), y: 1330, s: 0.5 });
      person(g, { c: 'HER', x: 430, y: 1700, s: 0.95, z: 0.6, t: T, expr: turned ? 'happy' : 'smile', lookX: turned ? 1 : -0.5, facing: turned ? 0.7 : -0.3, id: 'her' });
      person(g, { c: 'HIM', x: wk.x, y: 1700, s: 0.95, z: 0.6, t: T, walk: wk.walk, expr: 'happy', facing: -0.6, lookX: -1, pose: 'idle', pose2: { L: [1.5, 0.9], R: [0.12, 0.05] }, poseK: tapK, id: 'him' });
    });
  }],
  // 6b — close on you: "it's nothing" (forced smile), them blurred behind
  [26.05, 30.55, (g, T) => {
    S.capY = 1520;
    camera(g, { z: punch(T, 26.05) * lerp(1.0, 1.08, prog(T, 26.05, 30.55)), x: 540, y: 960 }, () => {
      blurred(g, 12, o => { partyRoom(o, T, { beams: 0.5 }); person(o, { c: 'HER', x: 760, y: 1500, s: 0.72, t: T, expr: 'laugh', facing: 0.5, noQA: true }); person(o, { c: 'HIM', x: 930, y: 1500, s: 0.72, t: T, expr: 'happy', facing: -0.5, talk: Math.abs(Math.sin(T * 9)), noQA: true }); });
      const e = T < chunk('B2', 1).t0 ? 'tense' : 'forced';
      person(g, { c: 'YOU', x: 400, y: 2190, s: 2.5, t: T, expr: e, lookX: 1, facing: 0.35, pose: 'cup', cup: true, z: 1.2, id: 'you' });
    });
  }],
  // 7 — over your shoulder: she laughs at something he says
  [30.55, 32.60, (g, T) => {
    S.capY = 1560;
    camera(g, { z: punch(T, 30.55) * lerp(1.0, 1.06, prog(T, 30.55, 32.6)), x: 620, y: 1150 }, () => {
      partyRoom(g, T, { beams: 0.5 });
      crowd(g, T, { list: ROOM_CROWD.slice(0, 2), y: 1330, s: 0.5 });
      const lp = Math.sin(T * 14) * 4;
      person(g, { c: 'HER', x: 640, y: 1560, s: 0.8, z: 0.6, t: T, expr: 'laugh', pose: 'laugh', facing: 0.6, lookX: 1, bob: T > 30.9 ? lp : 0, id: 'her' });
      person(g, { c: 'HIM', x: 850, y: 1560, s: 0.8, z: 0.6, t: T, expr: 'happy', facing: -0.6, lookX: -1, talk: T < 30.95 ? Math.abs(Math.sin(T * 10)) : 0, pose: 'pockets', id: 'him' });
      blurred(g, 6, o => person(o, { c: 'YOU', x: 170, y: 2620, s: 2.3, t: T, back: true, noQA: true }));
      S.qa.push({ id: 'you', x: 170, z: 1.4, l: 170 - 212, r: 170 + 212, t: 1240, b: 2620, alpha: 1, order: S.qa.length });
    });
  }],
  // 7b — you hold your drink tighter (cup crushes on the beat)
  [32.60, 35.30, (g, T) => {
    S.capY = 1640;
    const crush = ease.out(prog(T, 33.15, 33.45));
    camera(g, { z: punch(T, 32.6) * lerp(1.0, 1.1, prog(T, 32.6, 35.3)), x: 540, y: 900 }, () => {
      blurred(g, 14, o => partyRoom(o, T, { beams: 0.3 }));
      g.fillStyle = 'rgba(20,6,30,.35)'; g.fillRect(-200, -200, W + 400, H + 400);
      person(g, { c: 'YOU', x: 540, y: 1960, s: 2.3, t: T, expr: 'hurt', lookX: 1, facing: 0.25, pose: 'clench', cup: true, cupCrush: crush, z: 1.2, id: 'you' });
    });
    if (crush > 0 && crush < 1) { g.fillStyle = `rgba(255,255,255,${0.15 * (1 - crush)})`; g.fillRect(0, 0, W, H); }
  }],
  // 8 — they leave together through the door
  [35.30, 38.10, (g, T) => {
    S.capY = 1560;
    const k = ease.inOut(prog(T, 35.5, 37.3)); const wk = walkAlong(T, 35.5, 37.3, 0, 1);
    const door = 1 - ease.inOut(prog(T, 37.35, 37.75));
    const fade = 1 - prog(T, 37.0, 37.3);
    camera(g, { z: punch(T, 35.3) * 1.04, x: 600, y: 1200 }, () => {
      partyRoom(g, T, { door, beams: 0.4 });
      crowd(g, T, { list: ROOM_CROWD, y: 1330, s: 0.5 });
      const s = lerp(0.8, 0.4, k), y = lerp(1560, 1070, k), z = lerp(0.6, 0.36, k);
      person(g, { c: 'HER', x: lerp(740, 868, k), y, s, z, t: T, walk: wk.walk, expr: 'smile', facing: 0.6, alpha: fade, id: 'her' });
      person(g, { c: 'HIM', x: lerp(925, 950, k), y, s, z, t: T, walk: wk.walk, expr: 'happy', facing: 0.6, alpha: fade, id: 'him' });
      person(g, { c: 'YOU', x: 240, y: 1780, s: 0.85, t: T, expr: 'sad', lookX: 1, facing: 0.6, pose: 'clench', cup: true, cupCrush: 1, z: 0.9, id: 'you' });
    });
  }],
  // 9 — your mind fills in the blanks (polaroids snap in on the beat)
  [38.10, 41.55, (g, T) => {
    S.capY = 1560;
    g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a0714', '#2e0c22', '#14050f']); g.fillRect(0, 0, W, H);
    glow(g, 540, 900, 700, '#ff2f6d', 0.35 + 0.25 * pulse(T, 4));
    const snaps = [38.35, 39.16, 39.97];
    const pics = [[300, 640, -0.12, 'taxi'], [780, 760, 0.1, 'glasses'], [470, 1060, -0.05, 'door']];
    const shake = Math.exp(-((T - snaps.filter(s => s <= T).pop()) || 9) * 10) * 14;
    g.save(); g.translate((Math.random() - 0.5) * 0, shake * Math.sin(T * 80));
    pics.forEach(([x, y, r, kind], i) => { const k = ease.back(prog(T, snaps[i], snaps[i] + 0.22)); if (k > 0) polaroid(g, T, x, y, r, k, kind); });
    g.restore();
    const ys = ease.out(prog(T, 40.4, 40.9));
    if (ys > 0) person(g, { c: 'YOU', x: 540, y: lerp(2700, 2420, ys), s: 2.6, t: T, expr: 'hurt', lookX: 0, z: 1.2, id: 'you' });
  }],
  // 10 — phone: type "who was that?" ... delete
  [41.55, 47.30, (g, T) => { S.capY = 1700; phoneScene(g, T); }],
  // 11 — 2 a.m., walking home alone
  [47.30, 54.95, (g, T) => {
    S.capY = 1600;
    const push = ease.inOut(prog(T, 52.0, 54.9)); const scroll = (T - 47.3) * 230;
    camera(g, { z: punch(T, 47.3) * lerp(1.0, 1.55, push), x: 540, y: lerp(960, 900, push) }, () => {
      street(g, T, scroll);
      person(g, { c: 'YOU', x: 540, y: 1520, s: 1.35, t: T, walk: (T - S.beat0) / (2 * S.period) + 0.25, keepArms: false, expr: push > 0.4 ? 'hurt' : 'sad', facing: 0.5, lookY: 0.6, headphones: true, z: 0.9, id: 'you' });
    });
    const ck = prog(T, 47.3, 47.6) * (1 - prog(T, 49.4, 49.9));
    if (ck > 0) { g.save(); g.globalAlpha = ck; text(g, '2:00', 540, 470, { size: 170, shadow: 'rgba(0,0,0,.6)' }); text(g, 'AM', 540, 590, { size: 48, color: '#cfc6ff', weight: 800, ls: 10 }); g.restore(); }
  }],
  // 12 — CHORUS: the whole world still screams this song
  [54.95, 61.75, (g, T) => {
    S.capY = 1600;
    const youIn = T > 57.75;
    camera(g, { z: punch(T, youIn ? 57.75 : 54.95, 0.1) * lerp(1.0, 1.06, prog(T, 54.95, 61.75)), x: 540, y: 960 }, () => {
      concert(g, T);
      if (youIn) { const p = pulse(T, 5); person(g, { c: 'YOU', x: 540, y: 2000, s: 1.9, t: T, expr: 'sing', pose: 'cheer', bob: -p * 18, headphones: false, z: 1.2, id: 'you' }); }
    });
    if (T < 55.15) { g.fillStyle = `rgba(255,255,255,${0.6 * (1 - prog(T, 54.95, 55.15))})`; g.fillRect(0, 0, W, H); }
  }],
  // 13 — end: soft smile, call to action
  [61.75, 66.5, (g, T) => {
    S.capY = 1600;
    camera(g, { z: punch(T, 61.75) * lerp(1.0, 1.08, prog(T, 61.75, 66.5)), x: 540, y: 960 }, () => {
      blurred(g, 16, o => { partyRoom(o, T, { beams: 0.6 }); });
      bokeh(g, T, 8, 18, { a: 0.12, r0: 30, r1: 90 });
      person(g, { c: 'YOU', x: 540, y: 2150, s: 2.2, t: T, expr: 'smile', lookX: 0, z: 1.2, id: 'you' });
    });
    const k = ease.back(prog(T, 62.3, 62.7));
    if (k > 0) {
      g.save(); g.translate(540, 360); g.scale(k, k); g.fillStyle = 'rgba(12,8,26,.72)'; rr(g, -420, -120, 840, 240, 40); g.fill();
      text(g, 'WHICH SONG SHOULD', 0, -38, { size: 56 }); text(g, 'I DO NEXT?', 0, 32, { size: 64, color: PAL.yellow }); g.restore();
      const b = Math.abs(Math.sin(T * 5)) * 18; text(g, '↓', 900, 1700 + b, { size: 110, color: PAL.yellow, shadow: 'rgba(0,0,0,.6)' }); text(g, 'COMMENT', 900, 1610, { size: 34, weight: 800 });
    }
    const f = prog(T, 65.7, 66.5); if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
  }],
];

// ---------------------------------------------------------------- inserts
function hearts(g, T, t0) {
  g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(4);
  for (let i = 0; i < 9; i++) { const st = t0 + 0.3 + r() * 1.6, x = 380 + r() * 320, k = prog(T, st, st + 1.6); if (k <= 0 || k >= 1) continue; const y = 900 - k * 420, s = 18 + r() * 14; g.globalAlpha = Math.sin(k * Math.PI) * 0.7; heart(g, x + Math.sin(k * 6 + i) * 20, y, s, '#ff6f9f'); }
  g.restore();
}
function heart(g, x, y, s, col) { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + s * 0.9); g.bezierCurveTo(x - s * 1.6, y - s * 0.2, x - s * 0.6, y - s * 1.3, x, y - s * 0.4); g.bezierCurveTo(x + s * 0.6, y - s * 1.3, x + s * 1.6, y - s * 0.2, x, y + s * 0.9); g.fill(); }

function polaroid(g, T, x, y, r, k, kind) {
  g.save(); g.translate(x, y); g.rotate(r * k); g.scale(k, k);
  g.fillStyle = 'rgba(0,0,0,.4)'; rr(g, -176, -196, 360, 410, 10); g.fill();
  g.fillStyle = '#f4eee6'; rr(g, -180, -200, 360, 410, 10); g.fill();
  g.save(); rr(g, -156, -176, 312, 300, 4); g.clip();
  g.fillStyle = linGrad(g, 0, -176, 0, 124, ['#5a1630', '#2a0a18']); g.fillRect(-160, -180, 320, 310);
  const sil = '#14050c';
  if (kind === 'taxi') {
    g.fillStyle = '#ffcf5c'; rr(g, -150, 10, 300, 110, 24); g.fill(); g.fillStyle = '#3a1020'; rr(g, -110, -70, 220, 90, 30); g.fill();
    g.fillStyle = sil; ell(g, -30, -30, 26, 30); g.fill(); ell(g, 22, -28, 24, 30); g.fill();
    g.fillStyle = '#ff3b4f'; rr(g, -140, 40, 40, 16, 6); g.fill(); rr(g, 100, 40, 40, 16, 6); g.fill();
    text(g, 'TAXI', 0, 72, { size: 30, color: '#3a2a10' });
  } else if (kind === 'glasses') {
    g.strokeStyle = '#f6d9e6'; g.lineWidth = 6;
    [[-40, 0.25], [40, -0.25]].forEach(([gx, a]) => { g.save(); g.translate(gx, 20); g.rotate(a); g.beginPath(); g.moveTo(-34, -80); g.quadraticCurveTo(-30, -10, 0, -6); g.quadraticCurveTo(30, -10, 34, -80); g.stroke(); g.beginPath(); g.moveTo(0, -6); g.lineTo(0, 60); g.moveTo(-26, 60); g.lineTo(26, 60); g.stroke(); g.fillStyle = 'rgba(255,90,120,.6)'; g.beginPath(); g.moveTo(-30, -50); g.quadraticCurveTo(0, -24, 30, -50); g.lineTo(30, -60); g.lineTo(-30, -60); g.fill(); g.restore(); });
    glow(g, 0, -70, 60, '#fff', 0.8);
  } else {
    g.fillStyle = '#3a1020'; g.fillRect(-60, -150, 120, 260); g.fillStyle = '#ffd48a'; g.fillRect(-60, -150, 46, 260);
    g.fillStyle = sil; ell(g, -30, -40, 16, 18); g.fill(); rr(g, -48, -22, 36, 120, 14); g.fill(); ell(g, 6, -36, 15, 17); g.fill(); rr(g, -10, -20, 32, 116, 14); g.fill();
  }
  g.restore();
  g.restore();
}

function phoneScene(g, T) {
  const t0 = 41.55; const lift = ease.out(prog(T, t0, t0 + 0.45)); const drop = ease.inOut(prog(T, 46.3, 47.2));
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#120c22', '#20163a', '#0e0a1a']); g.fillRect(0, 0, W, H);
  bokeh(g, T, 12, 12, { a: 0.07, r0: 40, r1: 100 });
  const py = lerp(500, 0, lift) + drop * 140;
  g.save(); g.translate(0, py);
  // phone body
  g.fillStyle = 'rgba(0,0,0,.5)'; rr(g, 170, 230, 760, 1420, 90); g.fill();
  g.fillStyle = '#0d0b14'; rr(g, 160, 210, 760, 1420, 90); g.fill();
  const scr = [186, 236, 708, 1368]; const dim = prog(T, 45.75, 46.1);
  g.save(); rr(g, scr[0], scr[1], scr[2], scr[3], 70); g.clip();
  g.fillStyle = '#f4f2f8'; g.fillRect(scr[0], scr[1], scr[2], scr[3]);
  // header
  g.fillStyle = '#ffffff'; g.fillRect(scr[0], scr[1], scr[2], 190);
  g.fillStyle = '#d9553f'; ell(g, 540, 330, 44, 44); g.fill(); text(g, 'J', 540, 332, { size: 44 });
  text(g, 'Jess', 540, 400, { size: 32, color: '#1a1424', weight: 800 });
  g.fillStyle = '#e4e0ec'; g.fillRect(scr[0], scr[1] + 190, scr[2], 2);
  // bubbles
  bubble(g, 'you coming tonight?', 230, 520, false); bubble(g, 'obviously!!', 850, 620, true); bubble(g, 'yay see u there', 230, 720, false);
  // input + typing
  const tStart = chunk('B7', 1).t0, tEnd = chunk('B7', 1).t1 - 0.1, msg = 'who was that?';
  const dStart = chunk('B8', 0).t0, dEnd = dStart + 0.45;
  let n = Math.floor(msg.length * prog(T, tStart, tEnd)); if (T > dStart) n = Math.floor(msg.length * (1 - prog(T, dStart, dEnd)));
  const typed = msg.slice(0, n);
  g.fillStyle = '#ffffff'; rr(g, 214, 1180, 560, 76, 38); g.fill(); g.strokeStyle = '#d6d0e2'; g.lineWidth = 3; rr(g, 214, 1180, 560, 76, 38); g.stroke();
  text(g, typed || (T < tStart ? 'Message' : ''), 246, 1219, { size: 34, align: 'left', color: typed ? '#1a1424' : '#a9a3b6', weight: 800 });
  if (Math.floor(T * 2.4) % 2 === 0 && T < 45.8) { const cw = measure(g, typed, 34, 800); g.fillStyle = '#7b5cff'; g.fillRect(250 + cw, 1196, 4, 46); }
  g.fillStyle = typed ? '#7b5cff' : '#cfc8dd'; ell(g, 832, 1218, 38, 38); g.fill(); text(g, '↑', 832, 1220, { size: 40 });
  // keyboard with key pops
  g.fillStyle = '#d7d3e0'; g.fillRect(scr[0], 1290, scr[2], 320);
  const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  rows.forEach((row, ri) => [...row].forEach((ch, i) => {
    const kw = 62, x = 540 - (row.length * kw) / 2 + i * kw + 4, y = 1310 + ri * 92;
    const ci = msg.indexOf(ch); let hot = false;
    for (let j = 0; j < msg.length; j++) if (msg[j] === ch) { const tt = lerp(tStart, tEnd, (j + 1) / msg.length); if (T > tt - 0.05 && T < tt + 0.1) hot = true; }
    g.fillStyle = hot ? '#7b5cff' : '#ffffff'; rr(g, x, y - (hot ? 10 : 0), kw - 8, 78, 10); g.fill(); text(g, ch, x + (kw - 8) / 2, y + 39 - (hot ? 10 : 0), { size: 32, color: hot ? '#fff' : '#1a1424', weight: 800 });
  }));
  const delHot = T > dStart && T < dEnd; g.fillStyle = delHot ? '#ff4f6d' : '#b9b3c6'; rr(g, 830, 1494, 80, 78, 10); g.fill(); text(g, '⌫', 870, 1534, { size: 34, color: '#fff' });
  if (dim > 0) { g.fillStyle = `rgba(0,0,0,${0.92 * dim})`; g.fillRect(scr[0], scr[1], scr[2], scr[3]); }
  g.restore();
  // hands: palms behind the phone, fingertips wrap the right edge, thumbs on the left edge
  const sk = CAST.YOU.skin, skD = '#6f4630';
  g.fillStyle = '#5b3c9e'; rr(g, 60, 1790, 360, 400, 80); g.fill(); rr(g, 660, 1810, 360, 400, 80); g.fill();
  g.fillStyle = sk; rr(g, 120, 1560, 280, 300, 110); g.fill(); rr(g, 680, 1580, 280, 300, 110); g.fill();
  [0, 1, 2].forEach(i => { g.fillStyle = sk; rr(g, 892, 1150 + i * 96, 70, 78, 36); g.fill(); g.fillStyle = skD; rr(g, 900, 1162 + i * 96, 10, 50, 5); g.fill(); });
  g.save(); g.translate(205, 1350); g.rotate(0.35); g.fillStyle = sk; rr(g, -42, -150, 84, 230, 42); g.fill(); g.fillStyle = '#efd2c0'; rr(g, -26, -140, 52, 46, 18); g.fill(); g.restore();
  g.restore();
}
function bubble(g, s, x, y, mine) {
  const w = measure(g, s, 32, 800) + 60; const bx = mine ? x - w : x;
  g.fillStyle = mine ? '#7b5cff' : '#e3dfeb'; rr(g, bx, y - 38, w, 76, 34); g.fill();
  text(g, s, bx + w / 2, y + 1, { size: 32, color: mine ? '#fff' : '#1a1424', weight: 800 });
}

// grain + vignette overlay
let GRAIN = null;
function finish(g, T) {
  if (!GRAIN) { GRAIN = document.createElement('canvas'); GRAIN.width = 256; GRAIN.height = 256; const o = GRAIN.getContext('2d'); const d = o.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 14; } o.putImageData(d, 0, 0); }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = radGrad(g, W / 2, H * 0.45, H * 0.35, H * 0.85, ['rgba(0,0,0,0)', 'rgba(0,0,0,.38)']); g.fillRect(0, 0, W, H);
  const pat = g.createPattern(GRAIN, 'repeat'); const o = Math.floor(T * 30) * 37 % 256; g.translate(-o, -(o * 3) % 256); g.fillStyle = pat; g.globalCompositeOperation = 'overlay'; g.fillRect(0, 0, W + 256, H + 256);
  g.restore();
}

export function draw(g, T) {
  const sh = SHOTS.find(s => T >= s[0] && T < s[1]) || SHOTS[SHOTS.length - 1];
  S.shot = SHOTS.indexOf(sh); S.capY = CAP.y;
  sh[2](g, T);
  finish(g, T);
  const keep = CAP.y; CAP.y = S.capY; captions(g, T); CAP.y = keep;
  S.qa.forEach(q => (q.shot = S.shot));
}
export const SHOT_TIMES = SHOTS.map(s => [s[0], s[1]]);
