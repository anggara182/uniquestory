#!/usr/bin/env python3
"""Align an ElevenLabs Scribe transcript to the exact script words (Indonesian).
Scribe writes digits ("29%", "2018") and normalised spellings ("enggak"); captions must show the script.
usage: vo_align.py <script.txt> <stt.json> <raw_dir> [atempo=1.2]
writes <raw_dir>/words_orig.json (script words, original timing) and full.transcript.json (times / atempo)."""
import json, re, sys, difflib
SAT = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas']
def terbilang(n):
    if n < 12: return [SAT[n]] if n else ['nol']
    if n < 20: return [SAT[n - 10], 'belas']
    if n < 100: return [SAT[n // 10], 'puluh'] + (terbilang(n % 10) if n % 10 else [])
    if n < 200: return ['seratus'] + (terbilang(n - 100) if n > 100 else [])
    if n < 1000: return [SAT[n // 100], 'ratus'] + (terbilang(n % 100) if n % 100 else [])
    if n < 2000: return ['seribu'] + (terbilang(n - 1000) if n > 1000 else [])
    if n < 1000000: return terbilang(n // 1000) + ['ribu'] + (terbilang(n % 1000) if n % 1000 else [])
    return [str(n)]
def expand(t):
    m = re.fullmatch(r'(\d+)(%?)([.,?!]*)', t)
    if not m: return [t]
    w = terbilang(int(m.group(1))) + (['persen'] if m.group(2) else []); w[-1] += m.group(3); return w
SPELL = {'enggak': 'nggak', 'ketahuan': 'ketauan', 'keringat': 'keringet', 'datang': 'dateng', 'tetap': 'tetep'}
def norm(s):
    s = re.sub(r'[^a-z0-9]', '', s.lower()); return SPELL.get(s, s)
script_p, stt_p, raw, tempo = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]) if len(sys.argv) > 4 else 1.2
script = open(script_p).read().split()
exp = []
for x in json.load(open(stt_p))['words']:
    if x.get('type') != 'word': continue
    parts = expand(x['text']); d = (x['end'] - x['start']) / len(parts)
    for i, p in enumerate(parts): exp.append({'text': p, 'start': x['start'] + i * d, 'end': x['start'] + (i + 1) * d})
a, b = [norm(s) for s in script], [norm(x['text']) for x in exp]
out = [None] * len(script); miss = 0
for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
    if tag == 'equal' or (tag == 'replace' and i2 - i1 == j2 - j1):
        for k in range(i2 - i1): out[i1 + k] = (exp[j1 + k]['start'], exp[j1 + k]['end'])
    elif tag == 'replace' and j2 > j1:  # spread the transcript span over the script words
        s0, s1 = exp[j1]['start'], exp[j2 - 1]['end']; n = i2 - i1
        for k in range(n): out[i1 + k] = (s0 + (s1 - s0) * k / n, s0 + (s1 - s0) * (k + 1) / n)
        print('spread', script[i1:i2], '<-', [e['text'] for e in exp[j1:j2]])
    elif tag in ('delete',): miss += i2 - i1; print('missing', script[i1:i2])
for i in range(len(out)):
    if out[i] is None:
        p = out[i - 1][1] if i else 0; n = next((o[0] for o in out[i + 1:] if o), p + 0.3); out[i] = (p, min(n, p + 0.3))
words = [{'text': s, 'type': 'word', 'start': round(o[0], 3), 'end': round(o[1], 3)} for s, o in zip(script, out)]
json.dump({'words': words}, open(raw + '/words_orig.json', 'w'))
json.dump([{'words': [dict(w, start=round(w['start'] / tempo, 3), end=round(w['end'] / tempo, 3)) for w in words]}], open(raw + '/full.transcript.json', 'w'))
print('aligned', len(words), 'words, missing', miss)
