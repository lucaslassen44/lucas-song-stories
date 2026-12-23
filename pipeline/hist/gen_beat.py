# gen_beat.py <out.wav> <seconds> <style> <cuts "a,b,c"> [big "t1,t2"]
# Catchy, original procedural beat synced to the video's cuts (no samples, no copyright).
# - every scene cut restarts the groove on a downbeat with an impact + crash
# - "big" cuts get a riser + half-beat drop-out (stop) right before them = the "drop"
# - repeating 2-bar hook melody, 808 bass with glide, trap hats with rolls, clap on 2 & 4
# styles: bounce (playful major), dark (phonk-ish minor), hype (epic minor), dreamy (spacey)
import sys, numpy as np, soundfile as sf
out, dur, style = sys.argv[1], float(sys.argv[2]), sys.argv[3]
cuts = [float(x) for x in sys.argv[4].split(',') if x] if len(sys.argv) > 4 else []
big = [float(x) for x in sys.argv[5].split(',') if x] if len(sys.argv) > 5 else []
SR = 44100; N = int(dur * SR); L = np.zeros(N); R = np.zeros(N); rng = np.random.default_rng(11)
P = {  # bpm, root, scale, chord roots (scale degrees), hook (scale degree, 16th pos, len16), lead timbre
 'bounce': dict(bpm=104, root=60, sc=[0, 2, 4, 5, 7, 9, 11], prog=[0, 5, 3, 4], lead='pluck',
                hook=[(4, 0, 2), (4, 3, 1), (5, 4, 2), (4, 6, 2), (2, 8, 2), (0, 11, 1), (2, 12, 4), (4, 16, 2), (4, 19, 1), (7, 20, 2), (5, 22, 2), (4, 24, 3), (2, 28, 4)]),
 'dark':   dict(bpm=96, root=57, sc=[0, 2, 3, 5, 7, 8, 10], prog=[0, 5, 6, 4], lead='bell',
                hook=[(7, 0, 2), (6, 2, 1), (7, 3, 2), (4, 6, 2), (5, 8, 3), (4, 11, 1), (2, 12, 4), (7, 16, 2), (6, 18, 1), (7, 19, 2), (9, 22, 2), (7, 24, 3), (4, 28, 4)]),
 'hype':   dict(bpm=100, root=55, sc=[0, 2, 3, 5, 7, 8, 10], prog=[0, 5, 2, 6], lead='saw',
                hook=[(4, 0, 3), (4, 3, 1), (5, 4, 2), (7, 6, 2), (5, 8, 3), (4, 11, 1), (2, 12, 4), (4, 16, 3), (4, 19, 1), (7, 20, 2), (9, 22, 2), (7, 24, 3), (5, 28, 4)]),
 'dreamy': dict(bpm=92, root=62, sc=[0, 2, 4, 7, 9, 11, 14], prog=[0, 3, 5, 4], lead='bell',
                hook=[(4, 0, 3), (5, 3, 1), (4, 4, 2), (2, 6, 2), (4, 8, 4), (1, 12, 4), (4, 16, 3), (5, 19, 1), (6, 20, 2), (5, 22, 2), (4, 24, 4), (2, 28, 4)]),
}[style]
beat = 60 / P['bpm']; s16 = beat / 4
def deg(d, oct=0): q, r = divmod(d, 7); return P['root'] + P['sc'][r] + 12 * (q + oct)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def put(sig, at, g=1.0, pan=0.0):
    i = int(at * SR)
    if i >= N or i + len(sig) <= 0: return
    a = max(0, -i); j = min(N, i + len(sig)); s = sig[a:j - i] * g
    L[i + a:j] += s * (1 - max(0, pan)); R[i + a:j] += s * (1 + min(0, pan))
def T(d): return np.arange(int(d * SR)) / SR
# ---------- instruments ----------
def kick(): t = T(0.45); f = 160 * np.exp(-t * 30) + 48; return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7))
def clap():
    t = T(0.25); n = rng.standard_normal(len(t)); e = np.zeros(len(t))
    for k in (0, 0.008, 0.017): e += (t >= k) * np.exp(-np.maximum(t - k, 0) * 60)
    e += np.exp(-t * 14) * 0.5; n = np.convolve(n, [1, -0.9], 'same'); return n * e * 0.5
def hat(op=False): t = T(0.18 if op else 0.05); n = rng.standard_normal(len(t)); n = np.diff(n, prepend=0); n = np.convolve(n, np.ones(3) / 3, "same"); return n * np.exp(-t * (14 if op else 80)) * 0.12
def b808(m, d, glide_from=None):
    t = T(d); f0 = hz(m - 24); f = np.full(len(t), f0)
    if glide_from is not None: g = np.exp(-t * 18); f = f0 + (hz(glide_from - 24) - f0) * g
    s = np.sin(2 * np.pi * np.cumsum(f) / SR); s = np.tanh(s * 2.5) * 0.7
    e = np.minimum(1, t / 0.005) * np.exp(-t * 1.6); r = int(0.03 * SR); e[-r:] *= np.linspace(1, 0, r); return s * e
def lead(m, d):
    t = T(d + 0.25); f = hz(m)
    if P['lead'] == 'pluck': s = (np.sin(2 * np.pi * f * t) + 0.45 * np.sin(4 * np.pi * f * t) + 0.2 * np.sin(6 * np.pi * f * t)) * np.exp(-t * 7)
    elif P['lead'] == 'bell': s = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 6) + 0.25 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 3.2)
    else:
        s = sum(np.sin(2 * np.pi * f * k * t * (1 + det)) / k for k in range(1, 8) for det in (-0.004, 0.004)) * 0.35
        e = np.minimum(1, t / 0.01) * np.where(t < d, 1, np.exp(-(t - d) * 18)); s = s * e
    return s * (0.2 if P["lead"] == "saw" else 0.32)
def chord(ms, d):
    t = T(d); s = np.zeros(len(t))
    for m in ms:
        for det in (-0.1, 0.1): s += np.sin(2 * np.pi * hz(m + det) * t) + 0.25 * np.sin(4 * np.pi * hz(m + det) * t)
    e = np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.2); return s * e / (len(ms) * 2) * 0.16
def crash(): t = T(1.6); n = rng.standard_normal(len(t)); n = np.diff(n, prepend=0); return n * np.exp(-t * 2.8) * 0.18
def impact():
    t = T(1.2); f = 90 * np.exp(-t * 6) + 32; sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3)
    n = rng.standard_normal(len(t)) * np.exp(-t * 18) * 0.4; return np.tanh((sub + n) * 1.8) * 0.8
def riser(d):
    t = T(d); n = rng.standard_normal(len(t)); k = t / d; out = np.zeros(len(t)); a = 0.0
    for i in range(0, len(t), 512):  # sweeping one-pole lowpass on noise
        c = 0.02 + 0.5 * k[i] ** 2; seg = n[i:i + 512]; y = np.zeros(len(seg))
        for j, x in enumerate(seg): a += c * (x - a); y[j] = a
        out[i:i + 512] = y
    tone = np.sin(2 * np.pi * np.cumsum(200 + 900 * k ** 2) / SR) * 0.25
    return (out * 1.6 + tone) * k ** 1.5 * 0.5
# ---------- arrangement ----------
anchors = sorted(set([0.0] + [c for c in cuts if 0 < c < dur]))
seg_ends = anchors[1:] + [dur]
crash_s, imp_s = crash(), impact()
for si, (a0, a1) in enumerate(zip(anchors, seg_ends)):
    stop_at = a1 - beat * 0.5 if a1 in big else None   # drop-out before a big cut
    energy = 1.0 if si == 0 or si == len(anchors) - 1 or si % 2 == 0 else 0.75
    put(crash_s, a0, 0.9 if si else 0.6); put(imp_s, a0, 0.55 if si else 0.4)
    nsteps = int((a1 - a0) / s16) + 1
    for st in range(nsteps):
        tt = a0 + st * s16
        if tt >= a1 or (stop_at and tt >= stop_at): break
        bar16 = st % 32; b = st % 16; chord_i = (st // 16) % 4; rootd = P['prog'][chord_i]
        # drums
        if b in (0, 10) or (b == 7 and energy == 1.0) or (bar16 == 30): put(kick(), tt, 0.95)
        if b in (4, 12): put(clap(), tt, 0.75)
        roll = (bar16 >= 28) and energy == 1.0
        if roll: [put(hat(), tt + k * s16 / 3, 0.8, 0.25) for k in range(3)]
        elif st % 2 == 0 or energy == 1.0: put(hat(b == 14), tt, 0.9 if b % 4 == 2 else 0.6, 0.25)
        # 808 bass
        if b in (0, 10) or (b == 7 and energy == 1.0):
            prev = deg(P['prog'][(chord_i - 1) % 4]) if b == 0 and st else None
            put(b808(deg(rootd), s16 * (3 if b == 7 else 6), prev), tt, 0.75)
        # chords every bar
        if b == 0: put(chord([deg(rootd, 0), deg(rootd + 2, 0), deg(rootd + 4, 0)], s16 * 16), tt, 1.0, -0.2)
    # hook melody restarts with each scene
    for rep in range(0, int((a1 - a0) / (32 * s16)) + 1):
        for d_, p16, l16 in P['hook']:
            tt = a0 + (rep * 32 + p16) * s16
            if tt >= a1 - 0.05 or (stop_at and tt >= stop_at - 0.02): continue
            put(lead(deg(d_, 1), l16 * s16), tt, 0.85 if energy == 1.0 else 0.6, 0.15)
    if a1 in big: put(riser(min(2.0, a1 - a0 - 0.05)), a1 - min(2.0, a1 - a0 - 0.05), 0.55)
# ---------- master ----------
mix = np.stack([L, R], 1)
fo = int(1.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix * 1.3); mix = mix / (np.abs(mix).max() + 1e-9) * 0.85
sf.write(out, mix.astype(np.float32), SR)
print('beat', out, dur, style, len(anchors), 'sections')
