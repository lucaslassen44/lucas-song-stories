// bdc.js — "Boys Don't Cry" (The Cure). Song time T = video time; song starts at 0:00 (guitar intro), first vocal ~0:22.
import { W, H, S, CAP, clamp, lerp, prog, ease, rr, ell, poly, linGrad, radGrad, glow, rgba, text, captions, camera, blurred, pulse, beatIndex, rng, qaBox } from '../engine/core.js';
import { person, CAST } from '../engine/character.js';
import { PAL, partyRoom, neon, street, bokeh, skyline, silhouette } from './sets.js';
import { rain, barInterior, bedroom, thought, rooftop, sunrise, msgBubble, heart, finish, mix2 } from './brightside2.js';

S.beat0 = 0.77; S.period = 60 / 112.3;
const chunk = (id, i) => S.timeline.lines.find(l => l.id === id).chunks[i];
const punch = (T, t0, amt = 0.06) => 1 + amt * (1 - ease.out(prog(T, t0, t0 + 0.32)));
const walkPh = T => (T - S.beat0) / (2 * S.period) + 0.25;

// ---------------------------------------------------------------- props
// tears running from both eyes of a front-facing person at (x, y) scale s
function tears(g, x, y, s, T, k, facing = 0) {
  if (k <= 0) return;
  [-1, 1].forEach(sd => {
    const ex = x + (sd * 22 + facing * 12) * s, ey = y - 530 * s;
    const len = 70 * s * k;
    g.fillStyle = 'rgba(150,210,255,.55)'; rr(g, ex - 3 * s, ey, 6 * s, len, 3 * s); g.fill();
    const dk = ((T * 0.9 + (sd > 0 ? 0.4 : 0)) % 1); g.fillStyle = 'rgba(170,225,255,.95)';
    g.beginPath(); const dy = ey + len * dk; g.moveTo(ex, dy - 9 * s); g.quadraticCurveTo(ex + 7 * s, dy + 4 * s, ex, dy + 7 * s); g.quadraticCurveTo(ex - 7 * s, dy + 4 * s, ex, dy - 9 * s); g.fill();
  });
}
function apartment(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#2a2142', '#352a52', '#221b38']); g.fillRect(-400, -400, W + 800, H + 800);
  g.fillStyle = '#1a1430'; rr(g, 80, 380, 400, 470, 10); g.fill(); g.save(); rr(g, 96, 396, 368, 438, 6); g.clip(); g.fillStyle = linGrad(g, 0, 396, 0, 834, ['#141238', '#2c2464']); g.fillRect(96, 396, 368, 438); skyline(g, 96, 600, 368, 234, 71, { col: '#120f2c', lit: 0.3 }); rain(g, T, 40, 0.3); g.restore();
  g.strokeStyle = '#1a1430'; g.lineWidth = 10; g.beginPath(); g.moveTo(280, 396); g.lineTo(280, 834); g.stroke();
  // door (right) with open amount
  const dx = 760, dy = 560, dw = 240, dh = 520, open = o.door || 0;
  g.fillStyle = '#120e22'; rr(g, dx - 14, dy - 14, dw + 28, dh + 14, 6); g.fill();
  if (open > 0) { g.fillStyle = linGrad(g, 0, dy, 0, dy + dh, ['#3a3456', '#2a2442']); g.fillRect(dx, dy, dw, dh); }
  const pw = dw * (1 - open * 0.85); g.fillStyle = '#5a4470'; g.fillRect(dx, dy, pw, dh); g.fillStyle = PAL.yellow; ell(g, dx + pw - 24, dy + dh * 0.55, 8, 8); g.fill();
  // lamp + couch
  glow(g, 620, 700, 380, '#ffb86b', 0.35);
  g.fillStyle = linGrad(g, 0, 1080, 0, H, ['#2c2340', '#1a1428']); g.fillRect(-400, 1080, W + 800, H);
  g.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 8; i++) g.fillRect(-400, 1100 + i * i * 13, W + 800, 2);
  if (o.red) { g.fillStyle = `rgba(255,30,60,${0.22 * o.red})`; g.fillRect(-400, -400, W + 800, H + 800); }
}
function cassette(g, T, t0) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#24122e', '#3a1a44', '#1a0c22']); g.fillRect(-400, -400, W + 800, H + 800);
  bokeh(g, T, 5, 14, { a: 0.08, cols: ['#ff6fa8', '#b38cff', '#ffcf5c'] });
  const k = ease.back(prog(T, t0, t0 + 0.35));
  g.save(); g.translate(540, 860); g.scale(k, k); g.rotate(-0.04);
  g.fillStyle = 'rgba(0,0,0,.4)'; rr(g, -404, -244, 820, 520, 34); g.fill();
  g.fillStyle = '#f2eee6'; rr(g, -410, -260, 820, 520, 34); g.fill();
  g.fillStyle = '#e8434b'; rr(g, -360, -210, 720, 150, 14); g.fill();
  text(g, "BOYS DON'T CRY", 0, -150, { size: 64, color: '#fff' }); text(g, 'THE CURE · 1979', 0, -88, { size: 34, color: '#ffe0e3', weight: 800 });
  g.fillStyle = '#2a2436'; rr(g, -260, -30, 520, 160, 70); g.fill();
  const rot = (T - t0) * 4;
  [-150, 150].forEach(cx => { g.save(); g.translate(cx, 50); g.rotate(rot); g.fillStyle = '#f2eee6'; ell(g, 0, 0, 52, 52); g.fill(); g.fillStyle = '#2a2436'; for (let i = 0; i < 6; i++) { g.save(); g.rotate(i * Math.PI / 3); rr(g, -8, -44, 16, 22, 4); g.fill(); g.restore(); } ell(g, 0, 0, 16, 16); g.fill(); g.restore(); });
  g.fillStyle = '#6a4a3a'; rr(g, -100, 20, 200, 60, 10); g.fill();
  g.fillStyle = '#d8d2c6'; poly(g, [[-300, 260], [300, 260], [250, 170], [-250, 170]]); g.fill();
  g.restore();
}
// phone close-up held in the left hand; right thumb types, moving between keys
const KEYROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
function keyPos(ch) { for (let r = 0; r < 3; r++) { const i = KEYROWS[r].indexOf(ch); if (i >= 0) { const kw = 62; return [540 - (KEYROWS[r].length * kw) / 2 + i * kw + 31, 1349 + r * 92]; } } return [540, 1530]; }
function phoneTyping(g, T, o) {
  // o: {t0 (lift), msgs: [[text, mine, showAt]], typed: {text, from, to}, sendAt, readAt, dim}
  const lift = ease.out(prog(T, o.t0, o.t0 + 0.45));
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#120c22', '#20163a', '#0e0a1a']); g.fillRect(0, 0, W, H);
  bokeh(g, T, 12, 12, { a: 0.07, r0: 40, r1: 100 });
  g.save(); g.translate(0, lerp(500, 0, lift));
  // left hand behind the phone (palm + fingers wrapping the left edge)
  const sk = CAST.YOU.skin, skD = '#d9a882';
  g.fillStyle = CAST.YOU.topCol; rr(g, 40, 1760, 360, 420, 80); g.fill();
  g.fillStyle = sk; rr(g, 110, 1500, 300, 330, 120); g.fill();
  g.fillStyle = 'rgba(0,0,0,.5)'; rr(g, 170, 230, 760, 1420, 90); g.fill();
  g.fillStyle = '#0d0b14'; rr(g, 160, 210, 760, 1420, 90); g.fill();
  const scr = [186, 236, 708, 1368]; const dim = o.dim || 0;
  g.save(); rr(g, scr[0], scr[1], scr[2], scr[3], 70); g.clip();
  g.fillStyle = '#f4f2f8'; g.fillRect(scr[0], scr[1], scr[2], scr[3]);
  g.fillStyle = '#ffffff'; g.fillRect(scr[0], scr[1], scr[2], 190);
  g.fillStyle = '#d9553f'; ell(g, 540, 330, 44, 44); g.fill(); text(g, 'J', 540, 332, { size: 44 });
  text(g, 'Jess', 540, 400, { size: 32, color: '#1a1424', weight: 800 });
  let y = 520; (o.msgs || []).forEach(([s, mine, at]) => { if (T < at) return; bubble(g, s, mine ? 850 : 230, y, mine, ease.back(prog(T, at, at + 0.25))); y += 100; });
  if (o.readAt && T > o.readAt) text(g, 'Read 11:52 PM', 850, y - 36, { size: 24, color: '#8a84a0', weight: 800, align: 'right' });
  // input
  const tp = o.typed; let typed = '';
  if (tp) { const n = Math.floor(tp.text.length * prog(T, tp.from, tp.to)); typed = T > (o.sendAt || 1e9) ? '' : tp.text.slice(0, n); }
  g.fillStyle = '#ffffff'; rr(g, 214, 1180, 560, 76, 38); g.fill(); g.strokeStyle = '#d6d0e2'; g.lineWidth = 3; rr(g, 214, 1180, 560, 76, 38); g.stroke();
  text(g, typed || 'Message', 246, 1219, { size: 34, align: 'left', color: typed ? '#1a1424' : '#a9a3b6', weight: 800 });
  g.fillStyle = typed ? '#7b5cff' : '#cfc8dd'; ell(g, 832, 1218, 38, 38); g.fill(); text(g, '↑', 832, 1220, { size: 40 });
  g.fillStyle = '#d7d3e0'; g.fillRect(scr[0], 1290, scr[2], 320);
  let hotCh = null, tipX = 760, tipY = 1640;
  if (tp && T > tp.from - 0.2 && T < (o.sendAt || tp.to) + 0.3) {
    const N = tp.text.length; const f = clamp((T - tp.from) / (tp.to - tp.from)) * N; const j = Math.min(N - 1, Math.floor(f)); const ph = f - Math.floor(f);
    let ch = tp.text[j] === ' ' ? null : tp.text[j]; const [kx, ky] = ch ? keyPos(ch) : [540, 1530];
    const press = Math.sin(clamp(ph) * Math.PI); tipX = kx; tipY = ky + 10 - press * 6; if (press > 0.5 && T < tp.to) hotCh = ch;
    if (o.sendAt && T > o.sendAt - 0.35) { const sk2 = ease.inOut(prog(T, o.sendAt - 0.35, o.sendAt)); tipX = lerp(tipX, 832, sk2); tipY = lerp(tipY, 1222, sk2); }
  }
  KEYROWS.forEach((row, ri) => [...row].forEach((ch, i) => {
    const kw = 62, x = 540 - (row.length * kw) / 2 + i * kw + 4, yk = 1310 + ri * 92, hot = ch === hotCh;
    g.fillStyle = hot ? '#7b5cff' : '#ffffff'; rr(g, x, yk - (hot ? 8 : 0), kw - 8, 78, 10); g.fill(); text(g, ch, x + (kw - 8) / 2, yk + 39 - (hot ? 8 : 0), { size: 32, color: hot ? '#fff' : '#1a1424', weight: 800 });
  }));
  if (dim > 0) { g.fillStyle = `rgba(0,0,0,${0.9 * dim})`; g.fillRect(scr[0], scr[1], scr[2], scr[3]); }
  g.restore();
  // left thumb along the left edge, left fingers peeking on the right edge
  g.save(); g.translate(176, 1420); g.rotate(0.12); g.fillStyle = sk; rr(g, -40, -170, 74, 250, 37); g.fill(); g.fillStyle = '#f3dccb'; rr(g, -26, -160, 46, 44, 16); g.fill(); g.restore();
  [0, 1, 2].forEach(i => { g.fillStyle = sk; rr(g, 896, 1180 + i * 92, 64, 74, 32); g.fill(); g.fillStyle = skD; rr(g, 904, 1192 + i * 92, 9, 46, 4); g.fill(); });
  // right hand + thumb (in front of the screen), thumb tip at (tipX, tipY)
  const bx = 1010, by = 1980; const ang = Math.atan2(tipY - by, tipX - bx); const len = Math.hypot(tipX - bx, tipY - by);
  g.fillStyle = CAST.YOU.topCol; rr(g, 760, 1860, 400, 300, 80); g.fill();
  g.fillStyle = sk; ell(g, 960, 1860, 150, 120); g.fill();
  g.save(); g.translate(bx, by); g.rotate(ang);
  g.fillStyle = 'rgba(0,0,0,.18)'; rr(g, 0, -40, len + 40, 86, 43); g.fill();
  g.fillStyle = sk; rr(g, 0, -46, len + 34, 88, 44); g.fill();
  g.strokeStyle = skD; g.lineWidth = 4; g.beginPath(); g.moveTo(len * 0.55, -30); g.quadraticCurveTo(len * 0.6, 0, len * 0.55, 30); g.stroke();
  g.fillStyle = '#f6e2d4'; rr(g, len - 30, -30, 54, 60, 22); g.fill();
  g.restore();
  g.restore();
}
function bubble(g, s, x, y, mine, k = 1) {
  g.font = '800 32px "Montserrat"'; const w = g.measureText(s).width + 60; const bx = mine ? x - w : x;
  g.save(); g.translate(bx + w / 2, y); g.scale(k, k);
  g.fillStyle = mine ? '#7b5cff' : '#e3dfeb'; rr(g, -w / 2, -38, w, 76, 34); g.fill();
  text(g, s, 0, 1, { size: 32, color: mine ? '#fff' : '#1a1424', weight: 800 }); g.restore();
}
function burst(g, x, y, r, k, col = '#ff3b4f') {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = col; g.beginPath();
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr_ = i % 2 ? r : r * 0.72; i ? g.lineTo(Math.cos(a) * rr_ * 1.3, Math.sin(a) * rr_) : g.moveTo(Math.cos(a) * rr_ * 1.3, Math.sin(a) * rr_); }
  g.closePath(); g.fill(); text(g, '#@!%', 0, 4, { size: r * 0.5, color: '#fff' }); g.restore();
}
function smileMask(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.2)'; ell(g, 6, 8, 74, 84); g.fill();
  g.fillStyle = '#ffd84a'; ell(g, 0, 0, 74, 84); g.fill();
  g.fillStyle = '#2a1a14'; ell(g, -24, -18, 9, 13); g.fill(); ell(g, 24, -18, 9, 13); g.fill();
  g.strokeStyle = '#2a1a14'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(0, 4, 40, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
  g.restore();
}
function hangout(g, T) { barInterior(g, T); }
const FRIENDS = (T, y, s, laughK, ids = ['P1', 'P3']) => {
  const b = beatIndex(T), p = pulse(T, 6);
  person(g_, { c: ids[0], x: 220, y, s, t: T, expr: 'laugh', pose: 'laugh', facing: 0.5, lookX: 1, bob: -p * 8 * laughK, z: 0.9, id: 'f1' });
  person(g_, { c: ids[1], x: 860, y, s, t: T, expr: 'laugh', facing: -0.5, lookX: -1, pose: 'cup', cup: true, bob: -p * 8 * laughK, z: 0.9, id: 'f2' });
};
let g_ = null;

// ---------------------------------------------------------------- shots [t0, t1, capY, fn]
const SHOTS = [
  // 0 — hook: alone at the window at night
  [0.0, 6.10, 1500, (g, T) => {
    const z = lerp(1.0, 1.15, ease.inOut(prog(T, 0, 6.1))) * (1 + 0.18 * (1 - ease.out(prog(T, 0, 0.5))));
    camera(g, { z, x: 540, y: 980 }, () => {
      bedroom(g, T, 0);
      person(g, { c: 'YOU', x: 760, y: 1700, s: 1.25, t: T, back: true, z: 1, id: 'you' });
      rain(g, T, 30, 0.12);
    });
  }],
  // 1 — "Cry." extreme close-up, a tear wells up
  [6.10, 7.10, 1600, (g, T) => {
    camera(g, { z: punch(T, 6.1, 0.16), x: 540, y: 960 }, () => {
      bedroom(g, T, 0); g.fillStyle = 'rgba(10,10,40,.4)'; g.fillRect(-200, -200, W + 400, H + 400);
      person(g, { c: 'YOU', x: 540, y: 4250, s: 6.0, t: T, expr: 'hurt', z: 1.4, id: 'you' });
      tears(g, 540, 4250, 6.0, T, ease.out(prog(T, 6.2, 7.0)) * 0.5);
    });
  }],
  // 2 — title: the cassette
  [7.10, 10.40, 1560, (g, T) => { cassette(g, T, 7.1); }],
  // 3 — now imagine it's you
  [10.40, 12.40, 1560, (g, T) => {
    camera(g, { z: punch(T, 10.4, 0.1) * lerp(1, 1.05, prog(T, 10.4, 12.4)), x: 540, y: 960 }, () => {
      blurred(g, 12, o => apartment(o, T));
      person(g, { c: 'YOU', x: 540, y: 2150, s: 2.3, t: T, expr: 'neutral', z: 1.2, id: 'you' });
    });
  }],
  // 4 — you said something you can't take back, she walks out (door slams)
  [12.40, 16.60, 1640, (g, T) => {
    const wk = clamp((T - 13.6) / 1.9); const hx = lerp(560, 860, ease.inOut(wk)); const moving = T > 13.6 && T < 15.5;
    const door = ease.out(prog(T, 15.0, 15.3)) * (1 - ease.in(prog(T, 16.05, 16.2)));
    const gone = 1 - prog(T, 15.5, 15.85);
    const reach = ease.out(prog(T, 14.6, 15.0));
    camera(g, { z: punch(T, 12.4) * (T > 16.05 ? punch(T, 16.05, 0.05) : 1), x: 560, y: 1150 }, () => {
      apartment(g, T, { door });
      person(g, { c: 'HER', x: hx, y: 1560, s: lerp(0.9, 0.8, wk), z: 0.6, t: T, walk: moving ? walkPh(T) : null, expr: T < 13.6 ? 'hurt' : 'sad', facing: T < 13.6 ? -0.6 : 0.6, lookX: T < 13.6 ? -1 : 1, alpha: gone, id: 'her' });
      person(g, { c: 'YOU', x: 230, y: 1600, s: 0.95, z: 0.62, t: T, expr: T < 13.4 ? 'tense' : 'shock', facing: 0.6, lookX: 1, pose: 'idle', pose2: 'tapR', poseK: reach * 0.8, id: 'you' });
    });
  }],
  // 5 — all you want to do is say sorry (alone, picks up phone)
  [16.60, 21.90, 1660, (g, T) => {
    camera(g, { z: punch(T, 16.6) * lerp(1.0, 1.1, prog(T, 16.6, 21.9)), x: 520, y: 1100 }, () => {
      apartment(g, T, {});
      person(g, { c: 'YOU', x: 400, y: 1620, s: 1.05, t: T, expr: 'sad', pose: T > 18.6 ? 'phone' : 'idle', phone: T > 18.6, lookY: T > 18.6 ? 0.8 : 0, facing: 0.3, z: 0.7, id: 'you' });
      if (T > 18.6) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 400, 1620 - 360 * 1.05, 200, '#9fd8ff', 0.4); g.restore(); }
    });
  }],
  // 6 — "I would say I'm sorry": typing on the phone, sent, read, no reply
  [21.90, 29.00, 1740, (g, T) => {
    phoneTyping(g, T, { t0: 21.9, msgs: [['you there?', true, 0], ['…', false, 0], ["i'm sorry", true, 25.15]], typed: { text: "i'm sorry", from: 22.6, to: 24.4 }, sendAt: 25.1, readAt: 26.6 });
  }],
  // 7 — "said too much, been too unkind": flashback of the fight (red)
  [29.00, 35.00, 1660, (g, T) => {
    const red = 0.6 + 0.4 * pulse(T, 4);
    camera(g, { z: punch(T, 29.0, 0.08) * lerp(1.0, 1.08, prog(T, 29, 35)), x: 540, y: 1120 }, () => {
      apartment(g, T, { red });
      person(g, { c: 'YOU', x: 330, y: 1640, s: 1.0, z: 0.7, t: T, expr: T < 32.8 ? 'sing' : 'tense', facing: 0.6, lookX: 1, pose: T < 32.8 ? 'hips' : 'idle', id: 'you' });
      person(g, { c: 'HER', x: 760, y: 1640, s: 0.95, z: 0.7, t: T, expr: 'hurt', facing: -0.6, lookX: -1, id: 'her' });
    });
    burst(g, 420, 560, 120, ease.back(prog(T, 29.2, 29.45)) * (T < 32.8 ? 1 : 1 - prog(T, 32.8, 33.0)));
    if (T > 30.9) burst(g, 300, 760, 80, ease.back(prog(T, 30.9, 31.1)) * (T < 32.8 ? 1 : 1 - prog(T, 32.8, 33.0)), '#ff7a3b');
  }],
  // 8 — "try to laugh about it, cover it all up with lies": friends ask, you lie
  [35.00, 40.70, 1660, (g, T) => {
    g_ = g;
    camera(g, { z: punch(T, 35.0) * lerp(1.0, 1.04, prog(T, 35, 40.7)), x: 540, y: 1100 }, () => {
      hangout(g, T); FRIENDS(T, 1700, 0.9, 0.5);
      person(g, { c: 'YOU', x: 540, y: 1700, s: 0.9, t: T, expr: T > 37.6 ? 'happy' : 'forced', pose: 'cup', cup: true, z: 0.9, id: 'you' });
    });
    msgBubble(g, 'you good bro?', 290, 640, ease.back(prog(T, 35.3, 35.6)) * (1 - prog(T, 37.3, 37.5)));
    msgBubble(g, 'never been better lol', 600, 760, ease.back(prog(T, 37.6, 37.9)));
  }],
  // 9 — laughing it off with a smile mask, which comes down to show the tears
  [40.70, 45.30, 1700, (g, T) => {
    const down = ease.inOut(prog(T, 43.3, 43.9));
    camera(g, { z: punch(T, 40.7) * lerp(1.0, 1.08, prog(T, 40.7, 45.3)), x: 540, y: 960 }, () => {
      blurred(g, 12, o => hangout(o, T));
      person(g, { c: 'YOU', x: 540, y: 2250, s: 2.5, t: T, expr: 'hurt', pose: 'idle', pose2: { L: [0.12, 0.05], R: [0.35, 2.75] }, poseK: 1 - down * 0.85, z: 1.2, id: 'you' });
      tears(g, 540, 2250, 2.5, T, ease.out(prog(T, 43.6, 44.6)));
      smileMask(g, 540, lerp(2250 - 540 * 2.5, 2250 - 300 * 2.5, down) + Math.sin(T * 14) * 6 * (1 - down), 2.5);
    });
  }],
  // 10 — "'cause boys don't cry": wipe it away fast, act tough
  [45.30, 52.00, 1660, (g, T) => {
    const wipe = Math.max(0, Math.sin(clamp(prog(T, 45.5, 46.3)) * Math.PI));
    camera(g, { z: punch(T, 45.3, 0.1) * lerp(1.0, 1.06, prog(T, 45.3, 52)), x: 540, y: 960 }, () => {
      g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a1430', '#2a2048', '#120e22']); g.fillRect(-200, -200, W + 400, H + 400);
      g.fillStyle = '#d8d4e4'; rr(g, 200, 260, 680, 900, 30); g.fill(); g.fillStyle = linGrad(g, 0, 280, 0, 1140, ['#5a6a8a', '#2e3550']); rr(g, 220, 280, 640, 860, 24); g.fill();
      g.save(); rr(g, 220, 280, 640, 860, 24); g.clip(); person(g, { c: 'YOU', x: 540, y: 1960, s: 2.4, t: T, expr: T < 46.3 ? 'hurt' : 'tense', noQA: true }); tears(g, 540, 1960, 2.4, T, 1 - prog(T, 45.6, 46.3)); g.fillStyle = 'rgba(160,190,230,.22)'; g.fillRect(220, 280, 640, 860); g.restore();
      g.fillStyle = 'rgba(255,255,255,.18)'; poly(g, [[300, 280], [420, 280], [260, 1140], [220, 1140], [220, 600]]); g.fill();
      person(g, { c: 'YOU', x: 540, y: 2700, s: 2.6, t: T, back: true, pose: 'idle', pose2: { L: [0.12, 0.05], R: [2.5, 2.9] }, poseK: wipe, z: 1.3, id: 'you' });
    });
  }],
  // 11 — instrumental: alone on the roof, finally lets it out (V2)
  [52.00, 57.50, 1680, (g, T) => {
    camera(g, { z: punch(T, 52.0) * lerp(1.15, 1.0, ease.inOut(prog(T, 52, 57.4))), x: 540, y: 1050 }, () => {
      rooftop(g, T); rain(g, T, 120, 0.25);
      person(g, { c: 'YOU', x: 540, y: 1580, s: 1.1, t: T, expr: 'hurt', lookY: 0.6, pose: 'pockets', z: 1, id: 'you' });
      tears(g, 540, 1580, 1.1, T, ease.out(prog(T, 53.5, 55.0)));
    });
  }],
  // 12 — "break down at your feet, beg forgiveness, plead": imagining knocking on her door
  [57.50, 63.50, 1680, (g, T) => {
    g.fillStyle = '#100c20'; g.fillRect(0, 0, W, H);
    const k = ease.back(prog(T, 57.5, 57.85));
    g.save(); g.translate(540, 860); g.scale(1.55 * k, 1.55 * k); thought(g, 0, 0, 330, 1);
    g.save(); ell(g, 0, 0, 300, 220); g.clip();
    g.fillStyle = '#2a2442'; g.fillRect(-320, -240, 640, 480); g.fillStyle = '#5a4470'; rr(g, 40, -170, 150, 300, 8); g.fill(); g.fillStyle = PAL.yellow; ell(g, 170, -10, 7, 7); g.fill(); g.fillStyle = '#d9cfa0'; rr(g, 90, -200, 50, 22, 4); g.fill(); text(g, '4B', 115, -189, { size: 16, color: '#2a2442' });
    g.fillStyle = '#1c1830'; g.fillRect(-320, 130, 640, 120);
    const knock = beatIndex(T) % 2 ? 1 : 0;
    person(g, { c: 'YOU', x: -60, y: 150, s: 0.42, t: T, expr: 'hurt', facing: 0.7, lookX: 1, pose: 'idle', pose2: { L: [0.12, 0.05], R: [1.45, 0.7 + knock * 0.35] }, poseK: 1, noQA: true });
    // flowers in the other hand
    g.fillStyle = '#3a8a4a'; g.fillRect(-60 - 34, 150 - 150, 5, 60); [[-92, -2, '#ff6f9f'], [-84, -10, '#ffcf5c'], [-100, -12, '#ff4f6d']].forEach(([x, y, c]) => { g.fillStyle = c; ell(g, x, 150 - 160 + y, 9, 9); g.fill(); });
    g.restore(); g.restore();
    g.fillStyle = 'rgba(240,236,255,.9)'; ell(g, 560, 1340, 30, 24); g.fill(); ell(g, 600, 1430, 18, 14); g.fill();
    if (T > 61.8) text(g, 'knock knock...', 540, 300, { size: 54, color: '#cfc6ff', weight: 800 });
  }],
  // 13 — "too late, nothing I can do": she's moved on (through her window), you outside in the rain
  [63.50, 69.40, 1720, (g, T) => {
    camera(g, { z: punch(T, 63.5) * lerp(1.0, 1.06, prog(T, 63.5, 69.4)), x: 560, y: 1000 }, () => {
      g.fillStyle = '#1c1838'; g.fillRect(-300, -300, W + 600, H + 600);
      for (let r = 0; r < 50; r++) for (let i = -4; i < 16; i++) { g.fillStyle = (i + r) % 3 ? '#231e44' : '#28224c'; g.fillRect(i * 80 + (r % 2) * 40, r * 40, 76, 36); }
      g.fillStyle = '#0c0a18'; rr(g, 360, 380, 600, 520, 10); g.fill();
      g.save(); rr(g, 376, 396, 568, 488, 6); g.clip(); g.fillStyle = linGrad(g, 0, 396, 0, 884, ['#ffcf8a', '#ff9e7a']); g.fillRect(376, 396, 568, 488);
      const p = pulse(T, 6);
      person(g, { c: 'HER', x: 560, y: 1100, s: 0.62, t: T, expr: 'laugh', pose: 'laugh', bob: -p * 6, noQA: true, noShadow: true });
      person(g, { c: 'P2', x: 760, y: 1100, s: 0.6, t: T, expr: 'laugh', facing: -0.5, bob: -p * 6, noQA: true, noShadow: true });
      g.restore();
      g.strokeStyle = '#0c0a18'; g.lineWidth = 12; g.beginPath(); g.moveTo(660, 396); g.lineTo(660, 884); g.stroke();
      g.fillStyle = '#141024'; g.fillRect(-300, 1320, W + 600, 900);
      rain(g, T, 140, 0.3);
      blurred(g, 4, o => person(o, { c: 'YOU', x: 160, y: 2500, s: 2.1, t: T, back: true, noQA: true }));
      qaBox('you', 160, 1.4, 193, 1200, 2500, { alpha: 1 });
    });
  }],
  // 14 — laughing it off again, on the beat; the smile keeps slipping
  [69.40, 77.70, 1660, (g, T) => {
    g_ = g; const slip = T > 74.6 && (beatIndex(T) % 2 === 1);
    camera(g, { z: punch(T, 69.4) * lerp(1.0, 1.1, prog(T, 69.4, 77.7)), x: 540, y: 1100 }, () => {
      hangout(g, T); FRIENDS(T, 1700, 0.9, 1, ['P4', 'P5']);
      person(g, { c: 'YOU', x: 540, y: 1700, s: 0.9, t: T, expr: slip ? 'sad' : 'laugh', pose: slip ? 'idle' : 'laugh', bob: slip ? 0 : -pulse(T, 6) * 8, z: 0.9, id: 'you' });
    });
  }],
  // 15 — "hiding the tears": smiling while one tear rolls
  [77.70, 79.80, 1700, (g, T) => {
    camera(g, { z: punch(T, 77.7) * lerp(1.0, 1.08, prog(T, 77.7, 79.8)), x: 540, y: 960 }, () => {
      blurred(g, 14, o => hangout(o, T));
      person(g, { c: 'YOU', x: 540, y: 2250, s: 2.5, t: T, expr: 'forced', z: 1.2, id: 'you' });
      tears(g, 540, 2250, 2.5, T, ease.out(prog(T, 78.0, 79.4)));
    });
  }],
  // 16 — "'cause boys don't cry": walking home alone, then you stop and it all comes out
  [79.80, 86.30, 1660, (g, T) => {
    const stop = 83.0; const walking = T < stop; const scroll = (Math.min(T, stop) - 79.8) * 200;
    camera(g, { z: punch(T, 79.8) * (T > stop ? lerp(1.0, 1.3, ease.inOut(prog(T, stop, 86.2))) : 1), x: 540, y: lerp(960, 900, prog(T, stop, 86.2)) }, () => {
      street(g, T, scroll + 1200); rain(g, T, 90, 0.2);
      person(g, { c: 'YOU', x: 540, y: 1520, s: 1.3, t: T, walk: walking ? walkPh(T) : null, expr: walking ? 'sad' : 'hurt', facing: walking ? 0.5 : 0, lookY: 0.6, pose: 'pockets', keepArms: true, z: 0.9, id: 'you' });
      tears(g, 540, 1520, 1.3, T, ease.out(prog(T, 83.4, 84.6)));
    });
  }],
  // 17 — "but maybe they should": a friend walks up and puts a hand on your shoulder
  [86.30, 89.80, 1660, (g, T) => {
    const k = clamp((T - 86.4) / 1.6); const fx = lerp(-150, 250, ease.out(k)); const walking = T > 86.4 && T < 88.0;
    const hand = ease.inOut(prog(T, 88.0, 88.5));
    camera(g, { z: punch(T, 86.3) * 1.02, x: 520, y: 1000 }, () => {
      sunrise(g, T, ease.inOut(prog(T, 86.3, 89.8)) * 0.6);
      person(g, { c: 'P1', x: fx, y: 1560, s: 1.15, t: T, walk: walking ? walkPh(T) : null, expr: 'sad', facing: 0.5, lookX: 1, pose: 'idle', pose2: 'tapR', poseK: hand, id: 'friend' });
      person(g, { c: 'YOU', x: 600, y: 1560, s: 1.15, t: T, expr: T > 88.6 ? 'smile' : 'hurt', facing: T > 88.3 ? -0.4 : 0, lookX: T > 88.3 ? -1 : 0, z: 0.9, id: 'you' });
      tears(g, 600, 1560, 1.15, T, 1 - prog(T, 88.6, 89.6) * 0.6);
    });
  }],
  // 18 — end card
  [89.80, 92.00, 1640, (g, T) => {
    camera(g, { z: punch(T, 89.8) * lerp(1.0, 1.05, prog(T, 89.8, 92)), x: 540, y: 960 }, () => {
      blurred(g, 16, o => apartment(o, T)); bokeh(g, T, 8, 18, { a: 0.12, r0: 30, r1: 90 });
      person(g, { c: 'YOU', x: 540, y: 2150, s: 2.2, t: T, expr: 'smile', z: 1.2, id: 'you' });
    });
    const k = ease.back(prog(T, 89.9, 90.3));
    if (k > 0) { g.save(); g.translate(540, 360); g.scale(k, k); g.fillStyle = 'rgba(12,8,26,.72)'; rr(g, -420, -120, 840, 240, 40); g.fill(); text(g, 'WHICH SONG SHOULD', 0, -38, { size: 56 }); text(g, 'I DO NEXT?', 0, 32, { size: 64, color: PAL.yellow }); g.restore(); const b = Math.abs(Math.sin(T * 5)) * 18; text(g, '↓', 900, 1720 + b, { size: 110, color: PAL.yellow, shadow: 'rgba(0,0,0,.6)' }); text(g, 'COMMENT', 900, 1620, { size: 34, weight: 800 }); }
    const f = prog(T, 91.4, 92.0); if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
  }],
];

export function draw(g, T) {
  const sh = SHOTS.find(s => T >= s[0] && T < s[1]) || SHOTS[SHOTS.length - 1];
  S.shot = SHOTS.indexOf(sh);
  sh[3](g, T);
  finish(g, T);
  const keep = CAP.y; CAP.y = sh[2]; captions(g, T); CAP.y = keep;
  S.qa.forEach(q => (q.shot = S.shot));
}
