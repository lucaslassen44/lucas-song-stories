# usage: python3 mixer.py <projdir> <song.wav> cut1,cut2,... [extra sfx "name@t@gain;..."]
import sys, json, numpy as np, soundfile as sf, subprocess
D, songp, cuts = sys.argv[1], sys.argv[2], [float(x) for x in sys.argv[3].split(',') if x]
extra = sys.argv[4] if len(sys.argv) > 4 else ''
sr = 44100; tl = json.load(open(f'{D}/timeline.json')); END = tl['end']; N = int(END * sr)
nar, nsr = sf.read(f'{D}/narration_raw.wav'); nar = np.stack([nar, nar], 1)[:N]; nar = np.pad(nar, ((0, N - len(nar)), (0, 0)))
sfx = np.zeros((N, 2))
def add(name, t, gn):
    x, _ = sf.read(f'build/sfx/{name}.wav'); i = int(t * sr); n = max(0, min(len(x), N - i)); sfx[i:i + n] += (x[:n] * gn)[:, None]
for c in cuts: add("whoosh", c - 0.25, 0.1)
for e in [e for e in extra.split(';') if e]:
    n_, t_, g_ = e.split('@'); add(n_, float(t_), float(g_))
out = nar + sfx; sf.write(f'{D}/mix_noSong_pre.wav', out.astype(np.float32), sr)
song, ssr = sf.read(songp)
if song.ndim == 1: song = np.stack([song, song], 1)
song = song[:N]; song = np.pad(song, ((0, N - len(song)), (0, 0)))
duck = np.ones(N)
for l in tl['lines']: duck[int(max(0, l["at"] - 0.08) * sr):int(min(END, l["end"] + 0.1) * sr)] = 0.42
k = int(0.12 * sr); duck = np.convolve(duck, np.ones(k) / k, 'same')
vm = np.zeros(N, bool)
for l in tl['lines']: vm[int(l['at'] * sr):int(l['end'] * sr)] = True
vr = np.sqrt(np.mean(nar[vm, 0] ** 2)); mr = np.sqrt(np.mean(song[~vm].mean(1) ** 2)) + 1e-9
mg = vr / mr * 10 ** (-1.5 / 20)  # music in gaps ~1.5 dB under voice level; ducked 0.33 (~-9.6 dB) under voice
duck = np.where(duck < 1, 0.27 + (duck - 0.42) / 0.58 * 0.73, 1.0)
prev = song * duck[:, None] * mg + out; f = np.ones(N); fo = int(1.2 * sr); f[-fo:] = np.linspace(1, 0, fo); prev *= f[:, None]
sf.write(f'{D}/mix_preview_pre.wav', (prev / max(1, np.abs(prev).max() / 0.98)).astype(np.float32), sr)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/mix_noSong_pre.wav', '-af', 'highpass=f=70,equalizer=f=180:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.2:g=1.5,acompressor=threshold=-20dB:ratio=3:attack=5:release=90,loudnorm=I=-14:TP=-1', '-ar', '44100', f'{D}/mix_noSong.wav'])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/mix_preview_pre.wav', '-af', 'loudnorm=I=-14:TP=-1', '-ar', '44100', f'{D}/mix_preview.wav'])
print('mixed', END)
