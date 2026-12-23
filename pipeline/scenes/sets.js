// sets.js — backgrounds & props for Mr. Brightside (flat purple night palette)
import { W, H, S, rr, ell, poly, linGrad, radGrad, glow, rgba, shade, mix, text, rng, pulse, beatIndex, clamp, lerp, ease, prog } from '../engine/core.js';
import { person, CAST } from '../engine/character.js';

export const PAL = { night0: '#140f26', night1: '#241a40', night2: '#352657', wall: '#2c2148', wallHi: '#3b2c5e', floor: '#1c1533', warm: '#ffb86b', pink: '#ff5fa2', teal: '#4fd6c9', yellow: '#ffc93c' };
const BULBS = ['#ffcf5c', '#ff6fa8', '#6fe3d6', '#b38cff', '#ff9a52'];

// ---------- city skyline (used in windows + street) ----------
export function skyline(g, x0, y0, w, h, seed, o = {}) {
  const r = rng(seed); let x = x0;
  while (x < x0 + w) {
    const bw = 50 + r() * 90, bh = h * (0.35 + r() * 0.65);
    g.fillStyle = o.col || '#1e1838'; g.fillRect(x, y0 + h - bh, bw - 4, bh);
    for (let yy = y0 + h - bh + 14; yy < y0 + h - 10; yy += 22) for (let xx = x + 8; xx < x + bw - 14; xx += 16) if (r() < (o.lit ?? 0.35)) { g.fillStyle = r() < 0.7 ? 'rgba(255,214,140,.75)' : 'rgba(170,150,255,.6)'; g.fillRect(xx, yy, 7, 10); }
    x += bw;
  }
}

// ---------- string lights ----------
export function stringLights(g, T, x0, x1, y, sag, n, seed = 1, a = 1) {
  g.strokeStyle = 'rgba(20,14,30,.9)'; g.lineWidth = 3; g.beginPath();
  for (let i = 0; i <= 40; i++) { const k = i / 40, x = lerp(x0, x1, k), yy = y + Math.sin(k * Math.PI) * sag; i ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke();
  const p = pulse(T, 3.5); const bi = beatIndex(T);
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n, x = lerp(x0, x1, k), yy = y + Math.sin(k * Math.PI) * sag + 10; const col = BULBS[(i + seed) % BULBS.length];
    const on = 0.65 + 0.35 * ((i + bi) % 3 === 0 ? p : 0.2);
    glow(g, x, yy, 34, col, on * a); g.fillStyle = col; ell(g, x, yy, 6, 8); g.fill();
  }
}

// ---------- bokeh ----------
export function bokeh(g, T, seed, n, o = {}) {
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = (o.y0 ?? 0) + r() * (o.h ?? H), rad = (o.r0 ?? 20) + r() * (o.r1 ?? 60); const col = (o.cols || BULBS)[i % (o.cols || BULBS).length];
    const tw = 0.5 + 0.5 * Math.sin(T * (0.6 + r()) + i); const dx = Math.sin(T * 0.3 + i) * 8;
    g.fillStyle = rgba(col, (o.a ?? 0.12) * (0.6 + 0.4 * tw)); ell(g, x + dx + (o.dx || 0), y, rad, rad); g.fill();
  }
  g.restore();
}

// ---------- party room ----------
// opts: {door: 0..1 open, beams: 0..1}
export function partyRoom(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, [PAL.night0, PAL.wall, PAL.night1]); g.fillRect(-400, -400, W + 800, H + 800);
  // big windows with skyline
  const wins = [[-60, 380, 380, 620], [380, 380, 330, 620]];
  wins.forEach(([x, y, w, h], i) => {
    g.save(); rr(g, x, y, w, h, 8); g.clip();
    g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#1a1440', '#3a2a6e', '#6a3f86']); g.fillRect(x, y, w, h);
    for (let s = 0; s < 18; s++) { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + ((s * 97) % w), y + ((s * 61) % (h * 0.4)), 2, 2); }
    skyline(g, x, y + h * 0.35, w, h * 0.65, 11 + i, { col: '#1b1535' });
    g.restore();
    g.strokeStyle = '#120d22'; g.lineWidth = 14; rr(g, x, y, w, h, 8); g.stroke(); g.lineWidth = 8; g.beginPath(); g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); g.moveTo(x, y + h * 0.45); g.lineTo(x + w, y + h * 0.45); g.stroke();
  });
  // door on the right
  const dx = 790, dy = 600, dw = 220, dh = 440; const open = o.door || 0;
  g.fillStyle = '#120d22'; rr(g, dx - 14, dy - 14, dw + 28, dh + 14, 6); g.fill();
  if (open > 0) { g.fillStyle = linGrad(g, 0, dy, 0, dy + dh, ['#fff2cf', '#ffc977']); g.fillRect(dx, dy, dw, dh); }
  g.fillStyle = '#3a2a55'; const pw = dw * (1 - open * 0.85); g.fillRect(dx, dy, pw, dh); g.fillStyle = PAL.yellow; ell(g, dx + pw - 22, dy + dh * 0.55, 7, 7); g.fill();
  if (open > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = linGrad(g, 0, dy + dh, 0, dy + dh + 520, [rgba('#ffc977', 0.35 * open), rgba('#ffc977', 0)]); poly(g, [[dx, dy + dh], [dx + dw, dy + dh], [dx + dw + 260, dy + dh + 520], [dx - 260, dy + dh + 520]]); g.fill(); g.restore(); }
  // floor
  g.fillStyle = linGrad(g, 0, 1040, 0, H, ['#2a1f48', '#1a1430']); g.fillRect(-400, 1040, W + 800, H);
  g.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 9; i++) g.fillRect(-400, 1060 + i * i * 12, W + 800, 2);
  stringLights(g, T, -40, 1120, 300, 90, 15, 1);
  stringLights(g, T, -40, 1120, 200, 60, 13, 3, 0.8);
  // colour beams
  if (o.beams) { g.save(); g.globalCompositeOperation = 'lighter'; [[200, PAL.pink], [880, PAL.teal]].forEach(([bx, col], i) => { const a = Math.sin(T * 0.9 + i * 2) * 0.35; g.save(); g.translate(bx, 120); g.rotate(a); g.fillStyle = linGrad(g, 0, 0, 0, 1400, [rgba(col, 0.22 * o.beams), rgba(col, 0)]); poly(g, [[-20, 0], [20, 0], [260, 1400], [-260, 1400]]); g.fill(); g.restore(); }); g.restore(); }
}

// crowd extras: fixed spots, bob on the beat (no walking => no collisions)
export const CROWD = [
  { c: 'P1', x: 120, z: 0.3, ph: 0 }, { c: 'P2', x: 300, z: 0.3, ph: 1 }, { c: 'P3', x: 470, z: 0.3, ph: 0 }, { c: 'P4', x: 640, z: 0.3, ph: 1 }, { c: 'P5', x: 990, z: 0.3, ph: 0 },
];
export function crowd(g, T, o = {}) {
  const p = pulse(T, 5);
  for (const m of (o.list || CROWD)) {
    if (o.skip && o.skip.includes(m.c)) continue;
    const y = o.y ?? 1330, s = o.s ?? 0.5; const bi = beatIndex(T) + m.ph;
    const bob = -p * 14 * (bi % 2 ? 1 : 0.6);
    const cheer = o.cheer && (bi % 4 === 0);
    person(g, { c: m.c, x: m.x, y, s, z: m.z, t: T, bob, pose: cheer ? 'cheer' : (m.pose || 'idle'), expr: cheer ? 'happy' : (m.expr || 'smile'), facing: m.f || 0, alpha: o.alpha ?? 1, id: 'crowd_' + m.c });
  }
}

// silhouette version of a cast member (for window / imagination shots)
export function silhouette(col) { return { sil: true, skin: col, hair: 'short', hairCol: col, top: 'tee', topCol: col, pants: col, shoes: col }; }

// ---------- bar exterior (hook) ----------
export function barExterior(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0e0b1c', '#1b1430', '#120e20']); g.fillRect(-400, -400, W + 800, H + 800);
  // brick wall
  g.fillStyle = '#2a1d2e'; g.fillRect(-400, 150, W + 800, 1250);
  for (let row = 0; row < 40; row++) for (let i = -8; i < 20; i++) { const x = i * 96 + (row % 2) * 48, y = 150 + row * 34; g.fillStyle = (i * 7 + row * 3) % 5 === 0 ? '#352434' : '#30212f'; g.fillRect(x + 2, y + 2, 92, 30); }
  // window
  const wx = 180, wy = 420, ww = 720, wh = 620;
  g.fillStyle = '#120c18'; rr(g, wx - 26, wy - 26, ww + 52, wh + 52, 10); g.fill();
  g.save(); rr(g, wx, wy, ww, wh, 6); g.clip();
  g.fillStyle = linGrad(g, 0, wy, 0, wy + wh, ['#ffcf8a', '#ff9e63', '#c8574e']); g.fillRect(wx, wy, ww, wh);
  glow(g, wx + ww * 0.55, wy + 160, 380, '#fff0c0', 0.9);
  // bar shelves inside
  g.fillStyle = 'rgba(90,40,40,.35)'; for (let i = 0; i < 3; i++) g.fillRect(wx, wy + 120 + i * 90, ww, 10);
  for (let i = 0; i < 16; i++) { g.fillStyle = 'rgba(80,30,40,.35)'; rr(g, wx + 30 + i * 44, wy + 72 + (i % 3) * 90, 16, 48, 5); g.fill(); }
  // couple silhouettes (head + shoulders), leaning in until their heads meet
  const lean = o.lean ?? 0; const col = '#3a1626';
  const bust = (x, dir, hairLong) => {
    g.save(); g.translate(x + dir * 30 * lean, wy + wh - 40); g.rotate(-dir * 0.16 * lean);
    g.fillStyle = col; rr(g, -150, -200, 300, 260, 120); g.fill();            // shoulders
    rr(g, -34, -260, 68, 80, 20); g.fill();                                     // neck
    ell(g, 0, -330, 92, 108); g.fill();                                         // head
    if (hairLong) { rr(g, -98, -420, 196, 250, 90); g.fill(); }
    ell(g, dir * 86, -330, 22, 30); g.fill();                                   // nose/chin profile hint
    g.restore();
  };
  bust(wx + 250, 1, false); bust(wx + 470, -1, true);
  g.restore();
  // glass reflection + frame bars
  g.save(); rr(g, wx, wy, ww, wh, 6); g.clip(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,255,255,.07)'; poly(g, [[wx + 80, wy], [wx + 220, wy], [wx + 20, wy + wh], [wx - 120, wy + wh]]); g.fill(); g.restore();
  g.strokeStyle = '#120c18'; g.lineWidth = 16; g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.stroke();
  // neon BAR sign
  const fl = T < 0.25 ? (Math.sin(T * 90) > 0 ? 1 : 0.2) : (Math.sin(T * 37) > 0.96 ? 0.5 : 1);
  neon(g, o.sign || 'BAR', 540, 300, o.signSize || 120, PAL.pink, fl);
  // pavement
  g.fillStyle = '#17121f'; g.fillRect(-400, 1400, W + 800, 600); g.fillStyle = 'rgba(255,170,110,.10)'; poly(g, [[wx, 1400], [wx + ww, 1400], [wx + ww + 200, 1920], [wx - 200, 1920]]); g.fill();
  // rain
  const r = rng(7); g.strokeStyle = 'rgba(200,200,255,.22)'; g.lineWidth = 2; g.beginPath();
  for (let i = 0; i < 110; i++) { const x = r() * (W + 200) - 100, sp = 1400 + r() * 600, y = ((r() * H + T * sp) % (H + 200)) - 100; g.moveTo(x, y); g.lineTo(x - 10, y + 44); } g.stroke();
}

export function neon(g, s, x, y, size, col, a = 1, o = {}) {
  g.save(); g.globalAlpha *= a;
  for (const [blur, w, c] of [[40, 10, col], [18, 6, col], [0, 2.5, '#fff']]) {
    g.font = `900 ${size}px "Montserrat"`; g.textAlign = 'center'; g.textBaseline = 'middle'; if (o.ls) g.letterSpacing = o.ls + 'px';
    g.shadowColor = col; g.shadowBlur = blur; g.lineWidth = w; g.strokeStyle = c; g.lineJoin = 'round'; g.strokeText(s, x, y);
  }
  g.restore();
}

// ---------- street at 2am ----------
export function street(g, T, scroll) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1300, ['#0b0a20', '#1d1846', '#3b2a66']); g.fillRect(-400, -400, W + 800, 1800);
  const r = rng(3); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.5})`; g.fillRect(r() * W, r() * 800, 2, 2); }
  g.fillStyle = '#fff6dd'; ell(g, 800, 330, 62, 62); g.fill(); glow(g, 800, 330, 260, '#cfc6ff', 0.7);
  // far + near buildings (parallax)
  g.save(); g.translate(-((scroll * 0.15) % 1200), 0); skyline(g, -200, 700, 2600, 520, 21, { col: '#191433', lit: 0.25 }); g.restore();
  g.save(); g.translate(-((scroll * 0.4) % 1400), 0); skyline(g, -200, 820, 2800, 600, 33, { col: '#120e26', lit: 0.18 }); g.restore();
  // sidewalk + road
  g.fillStyle = '#231c3a'; g.fillRect(-400, 1380, W + 800, 160); g.fillStyle = '#17122a'; g.fillRect(-400, 1540, W + 800, 500);
  g.fillStyle = 'rgba(255,255,255,.06)'; for (let i = -2; i < 12; i++) { const x = i * 160 - (scroll % 160); g.fillRect(x, 1380, 4, 160); }
  g.fillStyle = 'rgba(255,220,120,.5)'; for (let i = -2; i < 8; i++) { const x = i * 260 - ((scroll * 1.2) % 260); g.fillRect(x, 1700, 120, 10); }
  // streetlights (fastest layer, in front of buildings, behind walker)
  for (let i = -1; i < 4; i++) {
    const x = i * 560 - (scroll % 560) + 200;
    g.fillStyle = '#0d0a18'; g.fillRect(x - 8, 760, 16, 640); rr(g, x - 8, 750, 110, 16, 8); g.fill();
    g.fillStyle = '#ffe7a8'; rr(g, x + 70, 762, 44, 12, 6); g.fill();
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = linGrad(g, 0, 770, 0, 1400, ['rgba(255,220,140,.32)', 'rgba(255,220,140,0)']); poly(g, [[x + 70, 770], [x + 114, 770], [x + 280, 1400], [x - 100, 1400]]); g.fill(); g.restore();
  }
}

// ---------- concert crowd (chorus) ----------
export function concert(g, T, o = {}) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0b0716', '#1d1036', '#2c1248']); g.fillRect(-400, -400, W + 800, H + 800);
  const p = pulse(T, 4); const bi = beatIndex(T);
  // stage glow + beams
  glow(g, 540, 300, 700, PAL.pink, 0.5 + 0.5 * p);
  g.save(); g.globalCompositeOperation = 'lighter';
  [[-0.5, PAL.pink], [-0.15, PAL.teal], [0.2, '#b38cff'], [0.55, PAL.yellow]].forEach(([a0, col], i) => {
    const a = a0 + Math.sin(T * 1.3 + i) * 0.25; const on = (bi + i) % 2 ? 0.25 + 0.75 * p : 0.3;
    g.save(); g.translate(540 + (i - 1.5) * 180, 60); g.rotate(a); g.fillStyle = linGrad(g, 0, 0, 0, 1700, [rgba(col, 0.42 * on), rgba(col, 0)]); poly(g, [[-14, 0], [14, 0], [200, 1700], [-200, 1700]]); g.fill(); g.restore();
  });
  g.restore();
  // crowd rows (heads + shoulders, arms up on beats)
  const rows = [[1080, 0.62, '#4a2a74', 26], [1260, 0.78, '#3a2060', 20], [1460, 1.0, '#26143f', 15]];
  rows.forEach(([y, s, col, n], ri) => {
    const r = rng(40 + ri);
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) / n * (W + 120) - 60 + (r() - 0.5) * 30; const jump = ((i + bi + ri) % 2 === 0) ? p * 26 * s : 0; const yy = y - jump;
      g.fillStyle = rgba(PAL.pink, 0.55); ell(g, x, yy - 73 * s, 32 * s, 36 * s); g.fill(); rr(g, x - 54 * s, yy - 39 * s, 108 * s, 140 * s, 40 * s); g.fill();
      g.fillStyle = col; ell(g, x, yy - 70 * s, 30 * s, 34 * s); g.fill(); rr(g, x - 52 * s, yy - 36 * s, 104 * s, 140 * s, 40 * s); g.fill();
      if ((i * 7 + ri) % 3 !== 0) { g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = 18 * s; const up = 0.55 + 0.45 * ((i + bi) % 2 ? p : 0.3); g.beginPath(); g.moveTo(x + 36 * s, yy - 20 * s); g.lineTo(x + 70 * s, yy - 20 * s - 140 * s * up); g.stroke(); }
    }
  });
  // confetti
  const r = rng(99); for (let i = 0; i < 90; i++) { const x = r() * W, sp = 120 + r() * 180, y = ((r() * H + T * sp) % H); const col = ['#ffc93c', '#ff5fa2', '#4fd6c9', '#b38cff'][i % 4]; g.save(); g.translate(x + Math.sin(T * 2 + i) * 20, y); g.rotate(T * 3 + i); g.fillStyle = col; g.fillRect(-6, -3, 12, 6); g.restore(); }
}

// ---------- turntable card ----------
export function turntable(g, T, t0) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a1230', '#2a1d48', '#160f28']); g.fillRect(-400, -400, W + 800, H + 800);
  bokeh(g, T, 5, 14, { a: 0.08 });
  const cx = 540, cy = 900;
  g.fillStyle = '#d9d2e6'; rr(g, 130, 470, 820, 820, 40); g.fill(); g.fillStyle = '#c5bdd6'; rr(g, 130, 1230, 820, 60, 30); g.fill();
  g.fillStyle = '#0f0c16'; ell(g, cx - 40, cy, 330, 330); g.fill();
  const rot = (T - t0) * 3.4;
  g.save(); g.translate(cx - 40, cy); g.rotate(rot);
  for (let r0 = 120; r0 < 325; r0 += 9) { g.strokeStyle = r0 % 2 ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.09)'; g.lineWidth = 2; ell(g, 0, 0, r0, r0); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.08)'; poly(g, [[0, 0], [300, -120], [300, -40]]); g.fill();
  g.fillStyle = '#ffc93c'; ell(g, 0, 0, 110, 110); g.fill();
  text(g, 'THE KILLERS', 0, -30, { size: 26, color: '#2a1630' }); text(g, 'MR. BRIGHTSIDE', 0, 10, { size: 22, color: '#2a1630', weight: 800 }); text(g, '2003', 0, 46, { size: 20, color: '#2a1630', weight: 800 });
  g.fillStyle = '#2a1630'; ell(g, 0, 0, 9, 9); g.fill(); g.restore();
  // tone arm lowers
  const k = ease.inOut(prog(T, t0 + 0.1, t0 + 0.8));
  g.save(); g.translate(860, 560); g.rotate(lerp(0.05, 0.42, k)); g.strokeStyle = '#8f88a2'; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-30, 460); g.stroke(); g.fillStyle = '#5b556c'; rr(g, -60, 440, 60, 70, 10); g.fill(); g.fillStyle = '#b8b1c8'; ell(g, 0, 0, 44, 44); g.fill(); g.restore();
}
