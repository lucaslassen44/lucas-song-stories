// node render.mjs --mode video|test --from 0 --to 66.5 --fps 30 --workers 4 --out build/video.mp4
// node render.mjs --stills 1.2,5,9 --outdir qa/stills      (png stills)
// node render.mjs --qa --fps 30                             (collision report only, no images)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const A = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, arr) => { if (a.startsWith('--')) acc.push([a.slice(2), arr[i + 1] && !arr[i + 1].startsWith('--') ? arr[i + 1] : true]); return acc; }, []));
const ROOT = path.dirname(new URL(import.meta.url).pathname);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(d); }); });
await new Promise(res => srv.listen(0, res)); const PORT = srv.address().port;
const mode = A.mode || 'video'; const fps = +(A.fps || 30);
const browser = await chromium.launch({ args: ['--disable-gpu-vsync', '--force-color-profile=srgb'] });
async function page() { const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.error('PAGE ERROR', e.message)); p.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); }); await p.goto(`http://localhost:${PORT}/index.html?mode=${mode}`); await p.waitForFunction('window.ready === true', null, { timeout: 60000 }); return p; }
if (A.stills) {
  const p = await page(); const dir = A.outdir || 'qa/stills'; fs.mkdirSync(dir, { recursive: true });
  for (const t of String(A.stills).split(',').map(Number)) { const { img } = await p.evaluate(t => window.frame(t, 'image/png'), t); fs.writeFileSync(`${dir}/t${t.toFixed(2).padStart(6, '0')}.png`, Buffer.from(img.split(',')[1], 'base64')); }
  console.log('stills done'); await browser.close(); srv.close(); process.exit(0);
}
const end = +(A.to ?? JSON.parse(fs.readFileSync(path.join(ROOT, 'build/timeline.json'))).end), start = +(A.from || 0);
const f0 = Math.round(start * fps), f1 = Math.round(end * fps), N = f1 - f0;
if (A.qa) { // collision pass
  const p = await page(); const out = [];
  for (let f = f0; f < f1; f += +(A.step || 1)) { const qa = await p.evaluate(t => { window.S_qa_only = true; return window.frame(t, 'image/jpeg').qa; }, f / fps); out.push({ t: f / fps, qa }); }
  fs.writeFileSync(A.out || 'qa/boxes.json', JSON.stringify(out)); console.log('qa frames', out.length); await browser.close(); srv.close(); process.exit(0);
}
const Wn = +(A.workers || 4); const chunk = Math.ceil(N / Wn); const outFile = A.out || 'build/video.mp4'; const parts = [];
let done = 0; const t0 = Date.now();
await Promise.all(Array.from({ length: Wn }, async (_, w) => {
  const a = f0 + w * chunk, b = Math.min(f1, a + chunk); if (a >= b) return; const part = `${outFile}.part${w}.mp4`; parts[w] = part;
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', part], { stdio: ['pipe', 'inherit', 'inherit'] });
  const p = await page();
  for (let f = a; f < b; f++) { const { img } = await p.evaluate(t => window.frame(t), f / fps); const buf = Buffer.from(img.split(',')[1], 'base64'); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); done++; if (done % 60 === 0) process.stdout.write(`\r${done}/${N} frames  ${(done / ((Date.now() - t0) / 1000)).toFixed(1)} fps`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
}));
fs.writeFileSync(outFile + '.list', parts.filter(Boolean).map(p => `file '${path.resolve(p)}'`).join('\n'));
await new Promise(r => spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', outFile + '.list', '-c', 'copy', outFile], { stdio: 'inherit' }).on('close', r));
parts.filter(Boolean).forEach(p => fs.unlinkSync(p)); fs.unlinkSync(outFile + '.list');
console.log(`\nDone ${outFile} ${N} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`); await browser.close(); srv.close();
