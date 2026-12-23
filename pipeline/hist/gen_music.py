# gen_music.py <out.wav> <seconds> <mood>  — original procedural background music (no samples, no copyright).
# moods: curious (playful pizzicato), eerie (dark pad + pulse), epic (minor drums + strings), wonder (spacey pad + bells)
import sys, numpy as np, soundfile as sf
out, dur, mood = sys.argv[1], float(sys.argv[2]), sys.argv[3]
SR = 44100; N = int(dur * SR); t = np.arange(N) / SR; mix = np.zeros(N); rng = np.random.default_rng(7)
def note(m): return 440 * 2 ** ((m - 69) / 12)
def env(n, a, r):
    e = np.ones(n); a = int(a * SR); r = int(r * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e
def put(sig, at, gain=1.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if i < N: mix[i:j] += sig[:j - i] * gain
def pluck(m, d=0.35):
    n = int(d * SR); tt = np.arange(n) / SR; f = note(m)
    return (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt * 9)
def bell(m, d=1.6):
    n = int(d * SR); tt = np.arange(n) / SR; f = note(m)
    return (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 3)) * np.exp(-tt * 2.2)
def pad(ms, d):
    n = int(d * SR); tt = np.arange(n) / SR; s = np.zeros(n)
    for m in ms:
        for det in (-0.08, 0.0, 0.08):
            f = note(m + det); s += np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.3 * tt)) * 0.5 + 0.18 * np.sin(4 * np.pi * f * tt)
    return s / (len(ms) * 3) * env(n, min(0.8, d / 3), min(0.8, d / 3))
def kick():
    n = int(0.35 * SR); tt = np.arange(n) / SR; f = 120 * np.exp(-tt * 18) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
def tick(d=0.05):
    n = int(d * SR); return rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 90) * 0.5
def bass(m, d):
    n = int(d * SR); tt = np.arange(n) / SR; f = note(m)
    return (np.sin(2 * np.pi * f * tt) + 0.25 * np.sign(np.sin(2 * np.pi * f * tt))) * env(n, 0.01, 0.1) * 0.5
P = {
 'curious': dict(bpm=104, prog=[[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]], arp=1, drums='light'),
 'eerie':   dict(bpm=76,  prog=[[57, 60, 64], [53, 57, 60], [55, 58, 62], [52, 56, 59]], arp=0, drums='pulse'),
 'epic':    dict(bpm=92,  prog=[[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]], arp=1, drums='big'),
 'wonder':  dict(bpm=70,  prog=[[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]], arp=0, drums='none'),
}[mood]
beat = 60 / P['bpm']; bar = beat * 4; nb = int(dur / bar) + 1
for b in range(nb):
    ch = P['prog'][b % 4]; t0 = b * bar
    put(pad([m - 12 for m in ch] + [ch[0]], bar + 0.6), t0, 0.55)
    put(bass(ch[0] - 24, bar * 0.95), t0, 0.35 if mood != 'wonder' else 0.15)
    if P['arp']:
        seq = [ch[0], ch[1], ch[2], ch[1] + 12 if mood == 'curious' else ch[2] + 5, ch[2], ch[1], ch[0] + 12, ch[1]]
        for i, m in enumerate(seq): put(pluck(m + 12, 0.3 if mood == 'curious' else 0.5), t0 + i * beat / 2, 0.22)
    else:
        for i in range(2): put(bell(ch[(b + i) % 3] + 24), t0 + i * bar / 2 + beat * 0.5, 0.12)
    for i in range(4):
        tb = t0 + i * beat
        if P['drums'] == 'light': put(tick(), tb + beat / 2, 0.25); put(kick(), tb, 0.35) if i % 2 == 0 else None
        elif P['drums'] == 'pulse': put(kick(), tb, 0.28)
        elif P['drums'] == 'big': put(kick(), tb, 0.6); put(tick(0.12), tb + beat / 2, 0.35) if i % 2 else None
# simple room reverb (feedback delays) + fades + normalize
for dl, g in ((0.031, 0.35), (0.047, 0.28), (0.071, 0.22), (0.113, 0.15)):
    d = int(dl * SR); y = mix.copy(); y[d:] += mix[:-d] * g; mix = y
mix *= env(N, 1.2, 2.0); mix = np.tanh(mix * 1.2); mix /= np.abs(mix).max() + 1e-9; mix *= 0.6
sf.write(out, np.stack([mix, mix], 1), SR)
print('music', out, round(dur, 2), mood)
