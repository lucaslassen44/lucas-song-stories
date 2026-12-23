# chain.py <dir>: set each line's "at" = previous line end + its "gap" (default 0.45s); "at" in script wins if "fix":true. Sets end = last end + tail.
import json, sys, os
D = sys.argv[1]; S = json.load(open(f'{D}/script.json')); t = None
for L in S['lines']:
    r = json.load(open(f"{D}/lines/{L['id']}.json")); al = r.get('normalized_alignment') or r['alignment']
    dur = al['character_end_times_seconds'][-1] - max(0, al['character_start_times_seconds'][0] - 0.03) + 0.22
    if t is None or L.get('fix'): L['at'] = L.get('at', 0.3)
    else: L['at'] = round(t + L.get('gap', 0.45), 2)
    t = L['at'] + dur; L['dur'] = round(dur, 2)
S['end'] = round(t + S.get('tail', 2.4), 2)
json.dump(S, open(f'{D}/script.json', 'w'), indent=1)
for L in S['lines']: print(L['id'], L['at'], round(L['at'] + L['dur'], 2), L['text'])
print('END', S['end'])
