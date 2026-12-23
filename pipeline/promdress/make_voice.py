# ElevenLabs narration with per-character timestamps -> lines wavs, timeline.json, narration.wav
import json, base64, subprocess, re, sys, os, urllib.request, numpy as np, soundfile as sf
D = os.path.dirname(os.path.abspath(__file__)); S = json.load(open(f'{D}/script.json'))
os.makedirs(f'{D}/lines', exist_ok=True); SR = 44100
only = set(sys.argv[1:])
def tts(text, model):
    body = json.dumps({'text': text, 'model_id': model, 'voice_settings': {'stability': 0.5, 'similarity_boost': 0.8, 'style': 0.35, 'use_speaker_boost': True}}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{S['voice']}/with-timestamps?output_format=mp3_44100_128", body, {'xi-api-key': 'proxy-injected', 'Content-Type': 'application/json'})
    return json.load(urllib.request.urlopen(req, timeout=120))
tl = {'lines': [], 'end': S['end']}; mix = np.zeros(int(S['end'] * SR) + SR)
for L in S['lines']:
    plain = L['text'].replace('*', ''); cache = f"{D}/lines/{L['id']}.json"
    if L['id'] in only or not os.path.exists(cache):
        try: r = tts(plain, 'eleven_v3')
        except Exception as e: print('v3 failed', e); r = tts(plain, 'eleven_multilingual_v2')
        json.dump(r, open(cache, 'w'))
    r = json.load(open(cache)); open(f"{D}/lines/{L['id']}.mp3", 'wb').write(base64.b64decode(r['audio_base64']))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f"{D}/lines/{L['id']}.mp3", '-ar', str(SR), '-ac', '1', f"{D}/lines/{L['id']}.wav"])
    a, _ = sf.read(f"{D}/lines/{L['id']}.wav")
    al = r.get('normalized_alignment') or r['alignment']; ch, st, en = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
    # trim leading silence to first char
    lead = max(0, st[0] - 0.03); a = a[int(lead * SR):int((en[-1] + 0.22) * SR)]
    fo = int(0.06 * SR); a[-fo:] *= np.linspace(1, 0, fo)
    # words with times
    words = []; cur = ''; t0 = None
    for c, s0, e0 in zip(ch, st, en):
        if c.isspace():
            if cur: words.append([cur, t0 - lead, last - lead]); cur = ''
            continue
        if not cur: t0 = s0
        cur += c; last = e0
    if cur: words.append([cur, t0 - lead, last - lead])
    # highlight flags from *markers*
    marked = re.findall(r'\S+', L['text']); hi = []; inside = False
    for w in marked:
        st_ = w.startswith('*'); en_ = w.rstrip('.,?!…').endswith('*') and (len(w.strip('*.,?!…')) > 0)
        hi.append(st_ or inside or en_)
        if st_ and not en_: inside = True
        elif en_: inside = False
    # chunk: break after punctuation or every 4 words
    chunks = []; buf = []
    for i, w in enumerate(words):
        buf.append((w, hi[i] if i < len(hi) else False))
        if (re.search(r'[.,?!…]$', w[0]) and w[0] != 'Mr.') or len(buf) >= 4 or i == len(words) - 1:
            chunks.append({'text': ' '.join(('*' + x[0] + '*') if h else x[0] for x, h in buf), 't0': L['at'] + buf[0][0][1], 't1': L['at'] + buf[-1][0][2]}); buf = []
    # merge one-word tail chunks into the previous chunk when that stays short
    k = 1
    while k < len(chunks):
        if len(chunks[k]['text'].split()) == 1 and len(chunks[k - 1]['text'].split()) <= 4:
            chunks[k - 1]['text'] += ' ' + chunks[k]['text']; chunks[k - 1]['t1'] = chunks[k]['t1']; chunks.pop(k)
        else: k += 1
    for i in range(len(chunks) - 1): chunks[i]['t1'] = chunks[i + 1]['t0']
    dur = len(a) / SR; chunks[-1]['t1'] = L['at'] + dur
    i0 = int(L['at'] * SR); n = min(len(a), len(mix) - i0); mix[i0:i0 + n] += a[:n]
    tl['lines'].append({'id': L['id'], 'at': L['at'], 'dur': dur, 'end': L['at'] + dur, 'chunks': chunks})
for a_, b_ in zip(tl['lines'], tl['lines'][1:]):
    flag = '  <-- OVERLAP' if b_['at'] - a_['end'] < 0.12 else ''
    print(f"{a_['id']} {a_['at']:.2f}-{a_['end']:.2f}{flag}")
print(tl['lines'][-1]['id'], f"{tl['lines'][-1]['at']:.2f}-{tl['lines'][-1]['end']:.2f}")
json.dump(tl, open(f'{D}/timeline.json', 'w'), indent=1)
sf.write(f'{D}/narration_raw.wav', mix[:int(S['end'] * SR)], SR)
