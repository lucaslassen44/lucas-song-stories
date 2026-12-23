# autosfx.py <key> [extra]  -> sfx string synced to every on-screen element in scenes/h_<key>.js
import re, sys
k = sys.argv[1]; src = open(f'scenes/h_{k}.js').read(); ev = []
for m in re.finditer(r'\bpill\(g, T, ([\d.]+)', src): ev.append(('pop', float(m.group(1)), 0.2))
for m in re.finditer(r'\bbigStat\(g, T, ([\d.]+)', src): ev += [('ding', float(m.group(1)), 0.16), ('pop', float(m.group(1)), 0.22)]
for m in re.finditer(r'\bdateCard\(g, T, ([\d.]+)', src): ev += [('shutter', float(m.group(1)), 0.22), ('tick', float(m.group(1)) + 0.12, 0.15)]
for m in re.finditer(r'\bhostBubble\(g, T, [^,]+, [\d.]+, [\d.]+, ([\d.]+)', src): ev.append(('bloop', float(m.group(1)), 0.2))
for m in re.finditer(r'endCard2\(g, T, ([\d.]+)', src): ev += [('ding', float(m.group(1)) + 0.1, 0.22)]
ev = sorted(set(ev), key=lambda e: e[1]); out = ';'.join(f'{n}@{t:.2f}@{g}' for n, t, g in ev)
print(out + (';' + sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] else ''))
