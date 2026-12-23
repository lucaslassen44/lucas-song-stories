"""Generate the narration with Kokoro (voice am_puck, 'Puck v2' direction) and a timeline
with per-caption-chunk timings. Usage: python3 tts/make_voice.py script.json build/"""
import json, sys, os, re, subprocess
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 24000
script = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out + '/lines', exist_ok=True)
k = Kokoro(f'{HERE}/kokoro-v1.0.onnx', f'{HERE}/voices-v1.0.bin')

def shift(a, semi):
    if abs(semi) < 0.05: return a
    sf.write('/tmp/_i.wav', a, SR)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '/tmp/_i.wav', '-af', f'rubberband=pitch={2 ** (semi / 12)}:formant=preserved', '/tmp/_o.wav'], check=True)
    b, _ = sf.read('/tmp/_o.wav'); return b

def trim(a, th=0.012):
    idx = np.where(np.abs(a) > th)[0]
    return a[max(0, idx[0] - 200):min(len(a), idx[-1] + 1400)] if len(idx) else a

def soften(a):
    n = int(SR * 0.08); a = a.copy(); a[-n:] *= np.linspace(1, 0, n) ** 1.5; return a

def pauses(a, win=0.02, th_db=-38, min_len=0.09):
    """centres of silent gaps inside the line (seconds)"""
    w = int(SR * win); n = len(a) // w
    e = np.array([np.sqrt(np.mean(a[i * w:(i + 1) * w] ** 2) + 1e-12) for i in range(n)])
    db = 20 * np.log10(e / (e.max() + 1e-9)); quiet = db < th_db
    res = []; i = 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]: j += 1
            if (j - i) * win >= min_len and i > 0 and j < n: res.append(((i + j) / 2) * win)
            i = j
        else: i += 1
    return res

def weight(s):
    s = re.sub(r'[*"]', '', s)
    return max(1, len(re.findall(r'[aeiouy]+', s.lower()))) + 0.15 * len(s)

tl = []
def phrases(text):
    """split on ellipses / sentence ends / commas, keep the pause each one earns"""
    parts = re.findall(r'[^.?!,]+(?:\.\.\.|[.?!,])?', text)
    res = []
    for p in parts:
        p = p.strip()
        if not p: continue
        pause = 0.42 if p.endswith('...') else 0.24 if p[-1] in '.?!' else 0.12 if p.endswith(',') else 0
        res.append((p, pause))
    if res: res[-1] = (res[-1][0], 0)
    return res

tl = []
for L in script['lines']:
    segs = []; bounds = []
    for ph, pause in phrases(L['tts']):
        a, _ = k.create(ph, voice=script['voice'], speed=L['speed'], lang='en-us')
        a = trim(a); n = int(SR * 0.05); a[-n:] *= np.linspace(1, 0, n)
        segs.append(a)
        if pause: segs.append(np.zeros(int(SR * pause))); bounds.append((sum(len(x) for x in segs) - int(SR * pause / 2)) / SR)
    a = soften(shift(np.concatenate(segs), L['semi'])) * 10 ** (L['gain'] / 20)
    sf.write(f"{out}/lines/{L['id']}.wav", a, SR)
    dur = len(a) / SR
    # chunk timing: a chunk that ends in punctuation ends at the next real pause; others split by syllables
    ends = bounds + [dur]; b = [0.0]; pi = 0; caps = L['cap']; i = 0
    while i < len(caps):
        j = i
        while j < len(caps) - 1 and not re.search(r'[.?!,]["*]*$', caps[j].strip()): j += 1
        seg_end = ends[min(pi, len(ends) - 1)] if j < len(caps) - 1 else dur; pi += 1
        group = caps[i:j + 1]; ws = [weight(c) for c in group]; t0 = b[-1]; acc = 0
        for w in ws[:-1]: acc += w; b.append(t0 + (seg_end - t0) * acc / sum(ws))
        b.append(seg_end); i = j + 1
    b[-1] = dur
    chunks = [{'text': c, 't0': round(L['at'] + b[i], 3), 't1': round(L['at'] + b[i + 1], 3)} for i, c in enumerate(L['cap'])]
    tl.append({'id': L['id'], 'at': L['at'], 'dur': round(dur, 3), 'end': round(L['at'] + dur, 3), 'chunks': chunks})
    print(f"{L['id']:3s} at {L['at']:6.2f} dur {dur:5.2f} end {L['at'] + dur:6.2f} cuts {[round(x,2) for x in b]}")

# overlap check
for x, y in zip(tl, tl[1:]):
    gap = y['at'] - x['end']
    if gap < 0.12: print(f"!! {x['id']} -> {y['id']} gap {gap:.2f}s (overlap/too tight)")
json.dump({'lines': tl, 'end': script['end']}, open(f'{out}/timeline.json', 'w'), indent=1)

# full narration track
total = script['end'] + 1
mix = np.zeros(int(total * SR))
for L in tl:
    a, _ = sf.read(f"{out}/lines/{L['id']}.wav"); s = int(L['at'] * SR); mix[s:s + len(a)] += a[:len(mix) - s]
sf.write(f'{out}/narration_raw.wav', mix, SR)
print('ok')
