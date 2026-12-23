// character.js — flat-vector people in the songifierr style. Feet at (x, y), height = 600*s px.
import { ell, rr, capsule, poly, shade, rgba, linGrad, clamp, lerp, ease, qaBox } from './core.js';

export const CAST = {
  YOU:  { skin: '#eec7a3', hair: 'curlyfade', hairCol: '#5b3a22', eye: '#6b4222', top: 'hoodie', topCol: '#f4c232', pants: '#2c2c3e', shoes: '#f4f1ea' },
  HER:  { skin: '#e3b58f', hair: 'long', hairCol: '#2a1a1e', top: 'sweater', topCol: '#d9553f', pants: '#2b2b45', shoes: '#f2ede6', female: true },
  HIM:  { skin: '#efc6a0', hair: 'swoop', hairCol: '#e0b85c', top: 'leather', topCol: '#1f1d24', pants: '#3a4660', shoes: '#141218', inner: '#ededf2' },
  WRITER: { skin: '#e9c3a0', hair: 'short', hairCol: '#2b1d18', top: 'jacket', topCol: '#2f3550', pants: '#1f2233', shoes: '#111' },
  P1: { skin: '#c48a5f', hair: 'curly', hairCol: '#1a1214', top: 'tee', topCol: '#2f8f7f', pants: '#2b2840', shoes: '#eee' },
  P2: { skin: '#f0cfae', hair: 'bob', hairCol: '#c9733a', top: 'tee', topCol: '#5a8fd6', pants: '#2b2840', shoes: '#eee', female: true },
  P3: { skin: '#6e4630', hair: 'buzz', hairCol: '#140e10', top: 'jacket', topCol: '#3c6fb4', pants: '#24223a', shoes: '#eee' },
  P4: { skin: '#d9a27a', hair: 'bun', hairCol: '#3a2418', top: 'sweater', topCol: '#8d4bb8', pants: '#2b2840', shoes: '#eee', female: true },
  P5: { skin: '#a8714c', hair: 'short', hairCol: '#1a1214', top: 'tee', topCol: '#c24a6a', pants: '#24223a', shoes: '#eee' },
};

// arm pose = [shoulderAngle, elbowAngle] in radians, 0 = straight down, + = outward (away from body)
const POSES = {
  idle:   { L: [0.12, 0.05], R: [0.12, 0.05] },
  cup:    { L: [0.12, 0.05], R: [0.18, 1.95] },
  clench: { L: [0.12, 0.05], R: [0.10, 2.25] },
  phone:  { L: [0.32, 2.15], R: [0.32, 2.15] },
  wave:   { L: [0.12, 0.05], R: [2.6, 0.35] },
  tap:    { L: [1.3, 0.35], R: [0.12, 0.05] },   // near arm reaches out to the viewer's left
  tapR:   { L: [0.12, 0.05], R: [1.3, 0.35] },
  pockets:{ L: [0.28, 0.7], R: [0.28, 0.7] },
  cheer:  { L: [2.75, 0.25], R: [2.75, 0.25] },
  hips:   { L: [0.75, 1.9], R: [0.75, 1.9] },
  laugh:  { L: [0.15, 1.6], R: [0.12, 0.05] },
  head:   { L: [2.4, 4.485], R: [2.4, 4.485] },   // hands on the sides of the head
  cover:  { L: [2.639, 4.203], R: [2.639, 4.203] }, // hands over the eyes
  hail:   { L: [0.12, 0.05], R: [2.9, 0.15] },
  hailL:  { L: [2.9, 0.15], R: [0.12, 0.05] },
};
export function blendPose(a, b, k) { const A = POSES[a] || a, B = POSES[b] || b; const m = (p, q) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; return { L: m(A.L, B.L), R: m(A.R, B.R) }; }

const UA = 108, FA = 100; // upper / fore arm length
function arm(g, side, pose, c, sleeve, o) {
  const sx = side * 72, sy = -438; const [sa, ea] = pose;
  const a1 = sa * side; // angle from straight-down, positive moves outward
  const ex = sx + Math.sin(a1) * UA, ey = sy + Math.cos(a1) * UA;
  const a2 = a1 - ea * side; // elbow bends forward/inward
  const hx = ex + Math.sin(a2) * FA, hy = ey + Math.cos(a2) * FA;
  capsule(g, sx, sy, ex, ey, 40, sleeve); capsule(g, ex, ey, hx, hy, 34, sleeve);
  // cuff + hand
  g.fillStyle = c.skin; ell(g, hx, hy + 4, 16, 17); g.fill();
  return { hx, hy };
}

function legs(g, c, walk, s) {
  // walk: phase in cycles (null = standing). Front-ish view: small stride + alternating knee lift.
  const ph = walk == null ? 0 : walk * Math.PI * 2;
  [[-1, 0], [1, Math.PI]].forEach(([side, off]) => {
    const hx = side * 30, hy = -258;
    const sw = walk == null ? 0 : Math.sin(ph + off) * 0.13;
    const lift = walk == null ? 0 : Math.max(0, Math.sin(ph + off)) * 26;
    const fx = hx + Math.sin(sw) * 140 + side * 4, fy = -lift;
    const kx = (hx + fx) / 2 + side * lift * 0.15, ky = (hy + fy) / 2 - lift * 0.25;
    capsule(g, hx, hy, kx, ky, 50, c.pants); capsule(g, kx, ky, fx, fy - 18, 46, c.pants);
    g.fillStyle = c.shoes; rr(g, fx - 30, fy - 26, 60, 26, 12); g.fill();
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(fx - 30, fy - 8, 60, 6);
  });
}

function torso(g, c, back) {
  const col = c.topCol;
  // body
  g.fillStyle = col;
  poly(g, [[-82, -452], [82, -452], [76, -268], [-76, -268]]); g.fill();
  rr(g, -86, -470, 172, 60, 28); g.fill();
  // soft side shade
  g.save(); poly(g, [[-82, -452], [82, -452], [76, -268], [-76, -268]]); g.clip(); g.fillStyle = 'rgba(10,0,30,.16)'; g.fillRect(28, -480, 80, 230); g.restore();
  if (c.dress) { g.fillStyle = c.dress; poly(g, [[-80, -290], [80, -290], [128, -120], [-128, -120]]); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; poly(g, [[-30, -290], [0, -290], [-20, -120], [-70, -120]]); g.fill(); g.fillStyle = shade(c.dress, -0.2); rr(g, -82, -300, 164, 22, 10); g.fill(); }
  if (back) return;
  if (c.top === 'hoodie') {
    g.fillStyle = shade(col, -0.18); rr(g, -46, -472, 92, 34, 16); g.fill();
    g.strokeStyle = '#efeaf7'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-14, -446); g.lineTo(-16, -398); g.moveTo(14, -446); g.lineTo(16, -398); g.stroke();
    g.fillStyle = shade(col, -0.12); rr(g, -50, -340, 100, 46, 14); g.fill();
  } else if (c.top === 'leather') {
    g.fillStyle = c.inner; poly(g, [[-30, -458], [30, -458], [18, -300], [-18, -300]]); g.fill();
    g.fillStyle = shade(col, 0.12); poly(g, [[-30, -458], [-6, -380], [-34, -300], [-50, -455]]); g.fill(); poly(g, [[30, -458], [6, -380], [34, -300], [50, -455]]); g.fill();
    g.strokeStyle = '#8c8c98'; g.lineWidth = 3; g.beginPath(); g.moveTo(40, -330); g.lineTo(40, -290); g.stroke();
  } else if (c.top === 'sweater') {
    g.fillStyle = shade(col, -0.15); rr(g, -86, -290, 172, 24, 10); g.fill();
    g.fillStyle = c.skin; ell(g, 0, -462, 30, 14); g.fill();
  } else if (c.top === 'jacket') {
    g.fillStyle = '#e9e6f0'; poly(g, [[-22, -458], [22, -458], [12, -300], [-12, -300]]); g.fill();
    g.strokeStyle = shade(col, -0.3); g.lineWidth = 4; g.beginPath(); g.moveTo(-22, -458); g.lineTo(-12, -300); g.moveTo(22, -458); g.lineTo(12, -300); g.stroke();
  } else { // tee
    g.fillStyle = c.skin; ell(g, 0, -462, 26, 12); g.fill();
  }
}

function hairBack(g, c) {
  g.fillStyle = c.hairCol;
  if (c.hair === 'long') { rr(g, -70, -600, 140, 175, 60); g.fill(); poly(g, [[-70, -500], [70, -500], [80, -400], [-80, -400]]); g.fill(); }
  if (c.hair === 'bob') { rr(g, -66, -598, 132, 120, 50); g.fill(); }
  if (c.hair === 'curly') { for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; ell(g, Math.cos(a) * 54, -545 + Math.sin(a) * 64, 26, 26); g.fill(); } }
}
function hairFront(g, c, back) {
  g.fillStyle = c.hairCol;
  const h = c.hair;
  if (back) { // back of head: hair covers it
    ell(g, 0, -545, 57, 68); g.fill();
    if (h === 'long') { rr(g, -70, -580, 140, 180, 60); g.fill(); }
    if (h === 'bun') { ell(g, 0, -612, 26, 22); g.fill(); }
    if (h === 'curlyfade') { [[-38, -590], [-14, -606], [12, -606], [36, -590], [0, -592]].forEach(([x, y]) => { ell(g, x, y, 22, 22); g.fill(); }); }
    return;
  }
  if (h === 'short') { g.beginPath(); g.ellipse(0, -560, 58, 52, 0, Math.PI, 0); g.fill(); rr(g, -58, -580, 22, 46, 10); g.fill(); rr(g, 36, -580, 22, 46, 10); g.fill(); poly(g, [[-50, -590], [30, -606], [56, -570], [-20, -582]]); g.fill(); }
  else if (h === 'buzz') { g.beginPath(); g.ellipse(0, -556, 56, 50, 0, Math.PI, 0); g.fill(); }
  else if (h === 'long') { g.beginPath(); g.ellipse(0, -560, 62, 54, 0, Math.PI, 0); g.fill(); poly(g, [[-62, -560], [-20, -600], [10, -560], [-58, -520]]); g.fill(); rr(g, -64, -575, 20, 120, 10); g.fill(); rr(g, 44, -575, 20, 120, 10); g.fill(); }
  else if (h === 'bob') { g.beginPath(); g.ellipse(0, -560, 62, 54, 0, Math.PI, 0); g.fill(); rr(g, -64, -578, 22, 86, 10); g.fill(); rr(g, 42, -578, 22, 86, 10); g.fill(); poly(g, [[-60, -566], [60, -566], [50, -548], [-50, -548]]); g.fill(); }
  else if (h === 'bun') { g.beginPath(); g.ellipse(0, -560, 58, 52, 0, Math.PI, 0); g.fill(); ell(g, 0, -618, 28, 24); g.fill(); }
  else if (h === 'curlyfade') {
    // faded sides: thin translucent layer hugging the skull down to the ears
    g.save(); ell(g, 0, -540, 56, 66); g.clip();
    g.fillStyle = rgba(c.hairCol, 0.45); g.beginPath(); g.ellipse(0, -552, 60, 46, 0, Math.PI, 0); g.fill();
    g.restore();
    // curly top: overlapping curls, darker underlayer + lighter top layer
    const curls = [[-40, -590, 19], [-22, -604, 21], [0, -610, 22], [22, -604, 21], [40, -590, 19], [-30, -586, 18], [-10, -596, 20], [12, -597, 20], [32, -585, 18], [-46, -575, 14], [46, -575, 14]];
    g.fillStyle = shade(c.hairCol, -0.18); curls.forEach(([x, y, r]) => { ell(g, x, y + 4, r, r); g.fill(); });
    g.fillStyle = c.hairCol; curls.forEach(([x, y, r]) => { ell(g, x, y, r * 0.92, r * 0.92); g.fill(); });
    g.strokeStyle = shade(c.hairCol, 0.22); g.lineWidth = 3; g.lineCap = 'round';
    curls.slice(0, 9).forEach(([x, y, r]) => { g.beginPath(); g.arc(x - 2, y - 2, r * 0.5, Math.PI * 1.1, Math.PI * 1.8); g.stroke(); });
    // fringe curls dipping onto forehead
    g.fillStyle = c.hairCol; [[-18, -578, 11], [4, -580, 12], [24, -576, 10]].forEach(([x, y, r]) => { ell(g, x, y, r, r); g.fill(); });
  }
  else if (h === 'curly') { for (let i = 0; i < 7; i++) { const a = Math.PI + (i / 6) * Math.PI; ell(g, Math.cos(a) * 46, -560 + Math.sin(a) * 44, 22, 22); g.fill(); } }
  else if (h === 'swoop') { g.beginPath(); g.ellipse(0, -560, 58, 50, 0, Math.PI, 0); g.fill(); poly(g, [[-58, -566], [-30, -616], [40, -622], [70, -582], [20, -575]]); g.fill(); }
}

const EXPR = {
  neutral: { brow: 0, mouth: 'flat', lid: 0.18 },
  smile:   { brow: -0.06, mouth: 'smile', lid: 0.12 },
  happy:   { brow: -0.12, mouth: 'grin', lid: 0.0 },
  laugh:   { brow: -0.16, mouth: 'laugh', lid: 0.45 },
  sad:     { brow: 0.32, mouth: 'frown', lid: 0.35 },
  tense:   { brow: 0.22, mouth: 'tight', lid: 0.2 },
  forced:  { brow: 0.26, mouth: 'smile', lid: 0.22 },
  shock:   { brow: -0.24, mouth: 'o', lid: -0.1 },
  sing:    { brow: 0.1, mouth: 'shout', lid: 0.3 },
  hurt:    { brow: 0.4, mouth: 'tight', lid: 0.42 },
};

function face(g, c, o) {
  const E = EXPR[o.expr] || EXPR.neutral; const fx = (o.facing || 0) * 12;
  const lx = (o.lookX || 0) * 5, ly = (o.lookY || 0) * 4;
  const blink = o.blink || 0;
  // ears
  g.fillStyle = shade(c.skin, -0.06); ell(g, -56, -535, 11, 17); g.fill(); ell(g, 56, -535, 11, 17); g.fill();
  // head
  g.fillStyle = c.skin; ell(g, 0, -540, 56, 66); g.fill();
  if (c.sil) return;
  g.save(); ell(g, 0, -540, 56, 66); g.clip(); g.fillStyle = 'rgba(40,0,40,.08)'; g.fillRect(18 + fx, -620, 60, 160); g.restore();
  // eyes
  [-1, 1].forEach(s => {
    const ex = s * 22 + fx, ey = -538;
    g.fillStyle = '#fffaf6'; ell(g, ex, ey, 13, 10.5); g.fill();
    g.fillStyle = c.eye || '#2a1a14'; ell(g, ex + lx, ey + ly + 1, 7, 7.5); g.fill(); if (c.eye) { g.fillStyle = '#1a0f0a'; ell(g, ex + lx, ey + ly + 1, 3.6, 3.8); g.fill(); }
    g.fillStyle = '#fff'; ell(g, ex + lx - 2.4, ey + ly - 2.2, 2.1, 2.1); g.fill();
    const lid = clamp(Math.max(E.lid, blink));
    if (lid > 0) { g.fillStyle = shade(c.skin, -0.05); g.fillRect(ex - 15, ey - 13, 30, 23 * lid); }
    if (E.lid < 0) { g.strokeStyle = '#2a1a14'; g.lineWidth = 2; ell(g, ex, ey, 14, 12); g.stroke(); }
    // brow
    g.strokeStyle = shade(c.hairCol, 0.05); g.lineWidth = 5.5; g.lineCap = 'round';
    const b = E.brow * s; g.beginPath(); g.moveTo(ex - 12, ey - 21 + b * 18); g.lineTo(ex + 12, ey - 21 - b * 18); g.stroke();
  });
  // nose
  g.strokeStyle = shade(c.skin, -0.25); g.lineWidth = 3; g.beginPath(); g.moveTo(fx + 2, -528); g.quadraticCurveTo(fx + 7, -512, fx - 2, -510); g.stroke();
  // mouth (talk flap opens it a little)
  const my = -492, mx = fx; const talk = o.talk || 0;
  g.lineCap = 'round'; g.strokeStyle = '#4a1f22'; g.lineWidth = 4.5; g.fillStyle = '#5a1e26';
  const m = talk > 0.15 && (E.mouth === 'flat' || E.mouth === 'smile' || E.mouth === 'tight') ? 'talk' : E.mouth;
  if (m === 'flat') { g.beginPath(); g.moveTo(mx - 12, my); g.lineTo(mx + 12, my); g.stroke(); }
  else if (m === 'smile') { g.beginPath(); g.moveTo(mx - 15, my - 3); g.quadraticCurveTo(mx, my + 9, mx + 15, my - 3); g.stroke(); }
  else if (m === 'grin') { g.beginPath(); g.moveTo(mx - 17, my - 4); g.quadraticCurveTo(mx, my + 18, mx + 17, my - 4); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.fillRect(mx - 12, my - 3, 24, 5); }
  else if (m === 'laugh') { ell(g, mx, my + 2, 15, 11); g.fill(); g.fillStyle = '#fff'; g.fillRect(mx - 11, my - 8, 22, 5); }
  else if (m === 'frown') { g.beginPath(); g.moveTo(mx - 13, my + 4); g.quadraticCurveTo(mx, my - 5, mx + 13, my + 4); g.stroke(); }
  else if (m === 'tight') { g.beginPath(); g.moveTo(mx - 11, my + 1); g.quadraticCurveTo(mx, my - 2, mx + 11, my + 2); g.stroke(); }
  else if (m === 'o') { ell(g, mx, my + 2, 8, 10); g.fill(); }
  else if (m === 'shout') { ell(g, mx, my + 3, 13, 15); g.fill(); g.fillStyle = '#fff'; g.fillRect(mx - 9, my - 10, 18, 4); }
  else if (m === 'talk') { ell(g, mx, my + 1, 10, 3 + talk * 6); g.fill(); }
  // blush for happy moments
  if (o.blush) { g.fillStyle = `rgba(255,90,110,${0.25 * o.blush})`; ell(g, -32 + fx, -510, 12, 6); g.fill(); ell(g, 32 + fx, -510, 12, 6); g.fill(); }
}

// main entry. o: {c (cast key), x, y, s, z, t, pose, pose2, poseK, expr, walk, facing, back, cup, phone, headphones, talk, lookX, lookY, alpha, id, noQA}
export function person(g, o) {
  const c = typeof o.c === 'string' ? CAST[o.c] : o.c; const s = o.s ?? 1; const t = o.t ?? 0;
  const breath = Math.sin(t * 2.1 + (o.x || 0) * 0.01) * 0.008;
  const bob = (o.walk != null ? Math.abs(Math.sin(o.walk * Math.PI * 2)) * -10 : 0) + (o.bob || 0);
  // blink every ~3.7s (seeded by x)
  const bp = (t + (o.x || 0) * 0.003) % 3.7; const blink = bp < 0.12 ? Math.sin(bp / 0.12 * Math.PI) : 0;
  const pose = o.pose2 ? blendPose(o.pose || 'idle', o.pose2, o.poseK ?? 0) : (POSES[o.pose || 'idle'] || o.pose);
  const walkPose = o.walk != null ? { L: [0.1 + Math.sin(o.walk * Math.PI * 2) * 0.06, 0.35 + Math.sin(o.walk * Math.PI * 2) * 0.25], R: [0.1 - Math.sin(o.walk * Math.PI * 2) * 0.06, 0.35 - Math.sin(o.walk * Math.PI * 2) * 0.25] } : null;
  const P0 = walkPose && !o.keepArms ? walkPose : pose;
  // v3 secondary motion: arms drift, body sways, head tilts — so nobody ever stands frozen
  const ph = (o.x || 0) * 0.013 + (o.y || 0) * 0.007, live = o.still ? 0 : 1;
  const P = { L: [P0.L[0] + live * 0.035 * Math.sin(t * 1.8 + ph), P0.L[1] + live * 0.06 * Math.sin(t * 2.3 + ph + 1)], R: [P0.R[0] + live * 0.035 * Math.sin(t * 1.7 + ph + 2), P0.R[1] + live * 0.06 * Math.sin(t * 2.1 + ph + 3)] };
  const sway = live * (o.walk != null ? Math.sin(o.walk * Math.PI * 2) * 0.022 : Math.sin(t * 1.1 + ph) * 0.013);
  const tiltLive = live * (o.walk != null ? Math.sin(o.walk * Math.PI * 4) * 0.02 : Math.sin(t * 1.35 + ph) * 0.04);
  g.save(); g.globalAlpha *= o.alpha ?? 1; g.translate(o.x, o.y); g.scale(s, s);
  // floor shadow
  if (!o.noShadow) { g.fillStyle = 'rgba(8,2,20,.35)'; ell(g, 0, 2, 92, 16); g.fill(); }
  g.translate(0, bob); g.scale(1, 1 + breath); g.rotate((o.lean || 0) + sway);
  const sleeve = c.topCol;
  if (o.back) {
    legs(g, c, o.walk, s); arm(g, -1, P.L, c, sleeve); arm(g, 1, P.R, c, sleeve); torso(g, c, true);
    g.fillStyle = c.skin; rr(g, -16, -490, 32, 30, 10); g.fill();
    g.fillStyle = c.skin; ell(g, 0, -540, 56, 66); g.fill(); hairFront(g, c, true);
    if (o.headphones) headphones(g, true);
  } else {
    hairBack(g, c);
    legs(g, c, o.walk, s);
    // back arm first, front arm after torso when it crosses the body
    const crossR = P.R[1] > 1.2 || P.R[0] < 0; const crossL = P.L[1] > 1.2 || P.L[0] < 0;
    let hands = {};
    if (!crossL) hands.L = arm(g, -1, P.L, c, sleeve);
    if (!crossR) hands.R = arm(g, 1, P.R, c, sleeve);
    torso(g, c, false);
    g.fillStyle = c.skin; rr(g, -16, -492, 32, 34, 10); g.fill();
    g.save(); g.translate(0, -480); g.rotate((o.tilt || 0) + tiltLive); g.translate(0, 480);
    face(g, c, { expr: o.expr, facing: o.facing, lookX: o.lookX, lookY: o.lookY, blink, talk: o.talk, blush: o.blush });
    hairFront(g, c, false); if (o.headphones) headphones(g, false);
    g.restore();
    if (crossL) hands.L = arm(g, -1, P.L, c, sleeve);
    if (crossR) hands.R = arm(g, 1, P.R, c, sleeve);
    if (o.cup && hands.R) cup(g, hands.R.hx, hands.R.hy, o.cupCrush || 0);
    if (o.phone) phone(g, 0, -360);
  }
  g.restore();
  if (!o.noQA) qaBox(o.id || o.c, o.x, o.z ?? 0, 92 * s, o.y - 620 * s, o.y, { alpha: o.alpha ?? 1, walking: o.walk != null });
}

function cup(g, x, y, crush) {
  g.save(); g.translate(x, y - 6);
  const w = 26 - crush * 6;
  g.fillStyle = '#e8434b'; poly(g, [[-w, -48], [w, -48], [w - 6, 18], [-w + 6, 18]]); g.fill();
  g.fillStyle = '#f3f0f7'; rr(g, -w - 2, -54, w * 2 + 4, 10, 4); g.fill();
  if (crush > 0.2) { g.strokeStyle = '#a3222b'; g.lineWidth = 3; g.beginPath(); g.moveTo(-w + 4, -20); g.lineTo(0, -12); g.lineTo(w - 4, -24); g.stroke(); }
  g.restore();
}
function phone(g, x, y) { g.fillStyle = '#16131f'; rr(g, x - 26, y - 46, 52, 92, 10); g.fill(); g.fillStyle = '#7fd3ff'; rr(g, x - 21, y - 40, 42, 76, 6); g.fill(); }
function headphones(g, back) {
  g.strokeStyle = '#18151f'; g.lineWidth = 12; g.beginPath(); g.ellipse(0, -556, 64, 62, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
  g.fillStyle = '#18151f'; rr(g, -74, -560, 26, 46, 10); g.fill(); rr(g, 48, -560, 26, 46, 10); g.fill();
  g.fillStyle = '#7b5cff'; rr(g, -70, -552, 8, 30, 4); g.fill(); rr(g, 62, -552, 8, 30, 4); g.fill();
}

// walk helper: position between two points; one step lands on every beat (period from core S)
import { S } from './core.js';
export function walkAlong(t, t0, t1, x0, x1) {
  const k = clamp((t - t0) / (t1 - t0)); const x = lerp(x0, x1, ease.sine(k) * 0.15 + k * 0.85);
  const moving = t > t0 && t < t1;
  // phase 0.25 / 0.75 = foot plant; align plants with beats
  const ph = (t - S.beat0) / (2 * S.period) + 0.25;
  return { x, walk: moving ? ph : null, moving };
}
