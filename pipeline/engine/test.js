import { person } from './character.js';
import { linGrad, text } from './core.js';
export function draw(g, t) {
  g.fillStyle = linGrad(g, 0, 0, 0, 1920, ['#2a1f47', '#3b2a5e', '#1b1430']); g.fillRect(0, 0, 1080, 1920);
  const row1 = [['YOU', 'neutral', 'cup'], ['HER', 'smile', 'idle'], ['HIM', 'happy', 'pockets'], ['WRITER', 'tense', 'idle'], ['P1', 'laugh', 'cheer']];
  row1.forEach(([c, e, p], i) => { person(g, { c, x: 120 + i * 210, y: 820, s: 0.62, t, expr: e, pose: p, cup: p === 'cup' }); text(g, `${c} ${e}`, 120 + i * 210, 860, { size: 22 }); });
  const row2 = [['P2', 'sad', 'hips'], ['P3', 'shock', 'wave'], ['P4', 'forced', 'phone'], ['P5', 'sing', 'cheer'], ['YOU', 'hurt', 'clench']];
  row2.forEach(([c, e, p], i) => { person(g, { c, x: 120 + i * 210, y: 1300, s: 0.62, t, expr: e, pose: p, phone: p === 'phone', cup: p === 'clench' }); text(g, `${c} ${e}`, 120 + i * 210, 1340, { size: 22 }); });
  person(g, { c: 'YOU', x: 200, y: 1820, s: 0.62, t, back: true, headphones: true });
  [0, 0.25, 0.5, 0.75].forEach((w, i) => person(g, { c: 'HER', x: 420 + i * 190, y: 1820, s: 0.62, t, walk: w, expr: 'smile', facing: 1 }));
  person(g, { c: 'YOU', x: 540, y: 520, s: 0.55, t, expr: 'smile', headphones: true, pose: 'tap' });
}
