# One-take VO -> words + trimmed/tempo'd vo.wav. Run from the project folder after saving vo/raw/resp.json.
import json, base64, subprocess, os
r = json.load(open('vo/raw/resp.json'))
open('vo/raw/full.mp3', 'wb').write(base64.b64decode(r['audio_base64']))
a = r['alignment']; json.dump(a, open('vo/raw/align.json', 'w'))
W, cur, t0, last = [], '', None, None
for c, s, e in zip(a['characters'], a['character_start_times_seconds'], a['character_end_times_seconds']):
    if c.isspace():
        if cur: W.append({'w': cur.replace('"', ''), 't0': t0, 't1': last}); cur = ''
        continue
    if not cur: t0 = s
    cur += c; last = e
if cur: W.append({'w': cur.replace('"', ''), 't0': t0, 't1': last})
W = [w for w in W if w['w'] and w['w'] not in ('...', '…')]
json.dump(W, open('vo/raw/words_raw.json', 'w'), ensure_ascii=False)
segs, keep, s0 = [], .15, max(0, W[0]['t0'] - .15)
for x, y in zip(W, W[1:]):
    if y['t0'] - x['t1'] > 0.3: segs.append((s0, x['t1'] + keep)); s0 = y['t0'] - keep
segs.append((s0, W[-1]['t1'] + .3))
def mapt(t):
    acc = 0
    for s, e in segs:
        if t <= e: return acc + max(0, t - s)
        acc += e - s
    return acc
out = [{'w': w['w'], 't0': round(mapt(w['t0']) / 1.08, 3), 't1': round(mapt(w['t1']) / 1.08, 3)} for w in W]
json.dump(out, open('vo/words.json', 'w'), ensure_ascii=False)
f = '+'.join(f'between(t,{s:.3f},{e:.3f})' for s, e in segs)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'vo/raw/full.mp3', '-af', f"aselect='{f}',asetpts=N/SR/TB,atempo=1.08", '-ar', '48000', 'vo/vo.wav'], check=True)
os.remove('vo/raw/resp.json')
print(len(W), 'words; last end', out[-1]['t1'])
print(' '.join(f"{w['w']}@{w['t0'] + .3:.1f}" for w in out))
