"""Hot-jazz score + cartoon foley + VO → out/mix.wav (48 kHz stereo). Everything synthesised in numpy (no samples, no downloads);
times from events.json (exported by the page) and vo/words.json. 120 bpm = 12 frames a beat at 24 fps: the cast breathes on this beat."""
import json, os, sys
import numpy as np
import soundfile as sf
LIB = os.environ.get('LIB', '/root/lemo-opuscar')
sys.path.insert(0, os.path.join(LIB, 'core/audio'))
import sfx
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, add, compress, limit

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'events.json')))
WORDS = json.load(open(os.path.join(HERE, 'vo/words.json')))
OFF = 0.3
def wt(w, n=0):
    hits = [x for x in WORDS if ''.join(c for c in x['w'].lower() if c.isalnum() or c == '-').startswith(w)]
    return hits[n]['t0'] + OFF
DUR = D['dur']; N = int(DUR * SR) + 2 * SR
music = np.zeros((N, 2)); fx = np.zeros((N, 2))
rng = np.random.default_rng(7)
BEAT = .5; BAR = 4 * BEAT
T_TAPI, T_LARI, T_HABIS, T_OH, T_DIA2, T_CICIT, T_IRIS = wt('tapi') - .12, wt('larinya'), wt('habis'), wt('oh'), wt('dia', 1), wt('mencicit'), 57.2

# ———————————————— instruments ————————————————
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def phase(f, d): return 2 * np.pi * np.cumsum(np.broadcast_to(f, len(t_(d)))) / SR
def piano(m, d=.6, v=1.0):
    tt = t_(d); f = mtof(m); x = np.zeros_like(tt)
    for k, a in enumerate([1, .55, .32, .22, .12, .08], 1): x += a * np.sin(2 * np.pi * f * k * (1 + .0004 * k * k) * tt) * np.exp(-tt * (2.5 + k * 1.6))
    x += .3 * np.sin(2 * np.pi * f * 1.003 * tt) * np.exp(-tt * 3)
    return x * np.minimum(1, tt / .003) * np.minimum(1, (d - tt) / .03) * v * .25
def tuba(m, d=.42, v=1.0):
    tt = t_(d); f = mtof(m); ph = 2 * np.pi * f * tt
    x = np.sin(ph) + .45 * np.sin(2 * ph) + .2 * np.sin(3 * ph) + .08 * np.sin(4 * ph)
    e = np.minimum(1, tt / .035) * np.exp(-tt * 3.2) * np.minimum(1, (d - tt) / .05)
    return lp(x * e, 900) * v * .42
def banjo(m, d=.28, v=1.0):
    tt = t_(d); f = mtof(m); x = np.zeros_like(tt)
    for k in range(1, 9): x += (1 / k) * np.sin(2 * np.pi * f * k * tt) * np.exp(-tt * (9 + k * 5))
    return hp(x, 300) * v * .22
def clarinet(m, d, v=1.0, vib=1.0):
    tt = t_(d); f = mtof(m) * (1 + .006 * vib * np.sin(2 * np.pi * 5.4 * tt) * np.minimum(1, tt / .25)); ph = phase(f, d)
    x = np.sin(ph) + .38 * np.sin(3 * ph) + .17 * np.sin(5 * ph) + .07 * np.sin(7 * ph) + .05 * np.sin(2 * ph)
    e = np.minimum(1, tt / .04) * np.minimum(1, (d - tt) / .06) * (1 - .15 * tt / max(d, .01))
    return lp(x * e, 3200) * v * .16
def brush_hit(v=1.0): d = .18; return bp(noise(d), 1500, 7000) * env_exp(d, .05) * v * .12
def swish(d, v=1.0): tt = t_(d); return bp(noise(d), 2000, 8000) * np.sin(np.pi * tt / d) ** 2 * v * .05
def xylo(m, v=1.0):
    d = .4; tt = t_(d); f = mtof(m)
    return (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 9) + .4 * np.sin(2 * np.pi * f * 3.9 * tt) * np.exp(-tt * 25)) * v * .3
def woodblock(f=1800, v=1.0): d = .1; tt = t_(d); return (np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 1.6 * tt)) * np.exp(-tt * 55) * v * .45

# ———————————————— the score ————————————————
CH = {  # root (midi), chord tones (midi, mid register)
    'F6': (41, [65, 69, 72, 74]), 'D7': (38, [66, 69, 72, 74]), 'G7': (43, [65, 67, 71, 74]), 'C7': (36, [64, 67, 70, 72]),
    'F7': (41, [63, 65, 69, 72]), 'Bb6': (46, [65, 67, 70, 74]), 'Dm': (38, [62, 65, 69, 74]), 'Gm': (43, [62, 67, 70, 74]), 'A7': (45, [61, 64, 67, 69]),
}
HOT = ['F6', 'D7', 'G7', 'C7', 'F6', 'F7', 'Bb6', 'C7']
SAD = ['Dm', 'Gm', 'A7', 'Dm']
def silent(t): return (T_TAPI <= t < T_LARI) or (T_DIA2 - .05 <= t < T_CICIT + .45) or t >= T_IRIS
def mood(t): return 'sad' if T_HABIS - .1 <= t < T_OH - .05 else 'hot'
nb = int(T_IRIS / BEAT) + 1
for b in range(nb):
    t = b * BEAT
    if silent(t): continue
    bar, bt = b // 4, b % 4
    sad = mood(t) == 'sad'
    name = (SAD[bar % 4] if sad else HOT[bar % 8]); root, tones = CH[name]
    # tuba oom (1, 3) + piano pah (2, 4)
    if bt in (0, 2): add(music, tuba(root + (0 if bt == 0 else 7) - (12 if root > 40 else 0) + 12, .42, .9 if not sad else .7), t, 1, -.15)
    elif not sad:
        for m in tones[:3]: add(music, piano(m, .32, .55), t, 1, .2)
        add(music, brush_hit(.9), t, 1, .3)
    else: add(music, woodblock(1300 if bt == 1 else 1100, .5), t, 1, .3)      # sneaky pizzicato feel
    if not sad:
        for i, m in enumerate(tones): add(music, banjo(m + 12, .22, .5 if bt % 2 else .35), t + i * .008, 1, -.35)
        add(music, swish(BEAT, .8), t, 1, .25)
    # clarinet: syncopated riff from the chord tones, phrase every bar, rests on the last beat of odd bars
    if bt == 0 and not (sad and bar % 2):
        pat = [(0, .75, 0), (.75, .25, 1), (1.0, .5, 2), (1.5, .5, 3), (2.0, 1.0, 2)] if bar % 2 == 0 else [(0, .5, 3), (.5, .5, 2), (1.0, .25, 1), (1.25, .75, 0), (2.5, 1.0, 1)]
        for st, du, ix in pat:
            tt0 = t + st * BEAT
            if silent(tt0): continue
            m = tones[ix % len(tones)] + (0 if not sad else -12) + (12 if not sad and bar % 4 == 3 else 0)
            add(music, clarinet(m, du * BEAT * .95, .9 if not sad else .7), tt0, 1, -.1)
# ending: "shave and a haircut" in F, right after the iris
s = .19; END = [(0, 77, 1), (2, 72, 1), (3, 72, 1), (4, 74, 1), (6, 72, 1.4), (10, 76, 1), (12, 77, 2.5)]
for k, m, du in END:
    tt0 = T_IRIS + .1 + k * s
    add(music, clarinet(m, s * du * .95, 1.1), tt0, 2.6, 0); add(music, piano(m - 12, .4, .7), tt0, 2.2, .2)
    if k in (0, 12): add(music, tuba(41, .6, 1.0), tt0, 2.2, -.15)
add(music, xylo(89, 1), T_IRIS + .1 + 12 * s, 2.2, .3)
fade = np.ones(N); i0 = int((DUR - .15) * SR); fade[i0:] = np.linspace(1, 0, N - i0).clip(0)
music *= fade[:, None]

# ———————————————— foley ————————————————
def sweep(f0, f1, d, v=1.0, curve=1.0, wave='sin'):
    tt = t_(d); f = f0 + (f1 - f0) * (tt / d) ** curve; ph = phase(f, d)
    x = np.sin(ph) if wave == 'sin' else (np.sin(ph) + .3 * np.sin(2 * ph))
    return x * np.minimum(1, tt / .02) * np.minimum(1, (d - tt) / .04) * v * .35
def honk(v=1.0):   # "a-ooga"
    out = []
    for f0, f1, d in [(240, 330, .32), (330, 250, .38)]:
        tt = t_(d); f = np.linspace(f0, f1, len(tt)); ph = phase(f, d); x = np.sign(np.sin(ph)) * .5 + np.sin(2 * ph) * .3
        out.append(lp(x, 2200) * np.minimum(1, tt / .02) * np.minimum(1, (d - tt) / .03))
    return np.concatenate(out) * v * .3
def squeak(v=1.0):
    d = .22; tt = t_(d); f = 1400 + 900 * np.sin(np.pi * tt / d); return np.sin(phase(f, d)) * np.sin(np.pi * tt / d) * v * .25
def ratchet(d, v=1.0):
    out = np.zeros(int(d * SR) + 100)
    for k in range(int(d / .045)): c = sfx.click(1.6, 1) * .4; i = int(k * .045 * SR); out[i:i + len(c)] += c[:len(out) - i]
    return out * v
def boing(v=1.0):
    d = .8; tt = t_(d); f = 180 + 140 * np.sin(2 * np.pi * 11 * tt) * env_exp(d, .3); return np.sin(phase(f, d)) * env_exp(d, .35) * v * .5
def chirp(v=1.0):
    out = []
    for k in range(2):
        d = .1; tt = t_(d); f = 2800 + 1500 * (tt / d) ** .6; out.append(np.sin(phase(f, d)) * np.sin(np.pi * tt / d) ** 2); out.append(np.zeros(int(.05 * SR)))
    return np.concatenate(out) * v * .4
def pant(d, v=1.0):
    tt = t_(d); x = bp(noise(d), 500, 3000); e = np.maximum(0, np.sin(2 * np.pi * 3 * tt)) ** 2; return norm(x * e) * v * .35
def cackle(d, v=1.0):
    out = np.zeros(int(d * SR))
    for k in range(int(d / .13)):
        dd = .1; tt = t_(dd); f = 650 + 450 * (1 - tt / dd) + (k % 3) * 60; ph = phase(f, dd)
        s = (np.sign(np.sin(ph)) * .3 + np.sin(ph)) * np.sin(np.pi * tt / dd); i = int(k * .13 * SR); out[i:i + len(s)] += s[:len(out) - i]
    return lp(out, 3000) * v * .35
def scratch(v=1.0):
    d = .55; tt = t_(d); sp = np.sin(2 * np.pi * 3.5 * tt); x = bp(noise(d), 400, 3000) * np.abs(sp); tone = np.sin(phase(500 + 400 * sp, d)) * .5
    return norm(x + tone * np.abs(sp)) * np.minimum(1, (d - tt) / .05) * v * .5
def skid(v=1.0):
    d = .55; tt = t_(d); x = bp(noise(d), 1800, 4500) + .5 * np.sin(phase(2300 - 600 * tt / d, d)); return norm(x) * np.minimum(1, tt / .02) * np.minimum(1, (d - tt) / .15) * v * .3
def growl(v=1.0):
    d = 1.1; tt = t_(d); f = 70 + 25 * np.sin(2 * np.pi * 7 * tt); x = np.sign(np.sin(phase(f, d))) * .4 + bp(noise(d), 80, 400)
    return lp(x, 500) * np.sin(np.pi * tt / d) * v * .5
def raspberry(d=.5, v=1.0):
    tt = t_(d); f = 120 - 50 * tt / d; return lp(np.sign(np.sin(phase(f, d))) * (1 + .5 * np.sin(2 * np.pi * 30 * tt)), 1500) * np.minimum(1, (d - tt) / .05) * v * .18
def flutter(d, v=1.0): tt = t_(d); return bp(noise(d), 300, 2000) * np.maximum(0, np.sin(2 * np.pi * 14 * tt)) * v * .3
def hiss(d, v=1.0): tt = t_(d); return (bp(noise(d), 3000, 9000) * .6 + .4 * np.sin(phase(2600, d))) * np.sin(np.pi * tt / d) * v * .2
def bite(v=1.0): d = .12; return layer([(0, bp(noise(d), 800, 5000) * env_exp(d, .03)), (0, sfx.click(.7, 1) * .5)]) * v * .6
def engine(d, v=1.0):
    tt = t_(d); f = 60 + 90 * (tt / d) ** .5; ph = phase(f, d); x = np.sign(np.sin(ph)) * .4 + np.sin(ph * .5) * .3 + bp(noise(d), 100, 900) * .3
    return lp(x, 1600) * np.minimum(1, tt / .05) * np.minimum(1, (d - tt) / .2) * v * .35

def layer(parts):   # [(offset s, array)] → one buffer
    n = max(int(o * SR) + len(x) for o, x in parts); out = np.zeros(n)
    for o, x in parts: i = int(o * SR); out[i:i + len(x)] += x
    return out

for e in D['ev']:
    t, ty, d = e['t'], e['type'], e.get('d', .5)
    S = {
        'honk': lambda: honk(), 'pop': lambda: np.concatenate([xylo(84, .7)[:int(.06 * SR)], xylo(88, .8)[:int(.06 * SR)], xylo(91, .9)]),
        'zip': lambda: sfx.whoosh(.3, .9), 'slide_up': lambda: sweep(500, 1500, d, .9, .8), 'slide_down': lambda: sweep(1500, 500, d, .9, .8),
        'squeak': lambda: squeak(), 'tsk': lambda: np.concatenate([sfx.click(1.4, .7), np.zeros(int(.08 * SR)), sfx.click(1.4, .7)]),
        'ding': lambda: sfx.ding(.8), 'bell': lambda: sfx.ding(1.2), 'wood': lambda: woodblock(1700, .9), 'flag': lambda: flutter(.6, .8),
        'ratchet': lambda: ratchet(d), 'boing': lambda: boing(), 'thud': lambda: sfx.thump(1, 70), 'inflate': lambda: sweep(300, 900, .35, .9, .6) + bp(noise(.35), 500, 2500) * .05,
        'heart': lambda: sfx.thump(.8, 60), 'vroom': lambda: engine(.9), 'kick': lambda: np.concatenate([sfx.pop(1), sweep(600, 1600, .4, .7)]),
        'scrape': lambda: norm(bp(noise(.45), 400, 3000)) * np.sin(np.pi * t_(.45) / .45) * .35, 'skid': lambda: skid(), 'shine': lambda: layer([(k * .06, xylo(96 + k * 3, .5)) for k in range(3)]),
        'scratch': lambda: scratch(), 'drain': lambda: sweep(1400, 260, d, .7, .7), 'pant': lambda: pant(d), 'grab': lambda: sfx.whoosh(.25, .8),
        'tiptoe': lambda: layer([(k * .25, woodblock(1500 + 300 * (k % 2), .6)) for k in range(max(1, int(d / .25)))]),
        'cackle': lambda: cackle(1.0), 'steam': lambda: hiss(.8), 'inhale': lambda: norm(bp(noise(d), 400, 2500)) * (t_(d) / d) ** 1.5 * .3 + sweep(300, 700, d, .3),
        'cit': lambda: chirp(1.0), 'deflate': lambda: raspberry(.5), 'flap': lambda: flutter(.5, .7), 'growl': lambda: growl(), 'bite': lambda: bite(), 'iris': lambda: sweep(900, 300, .35, .6),
    }
    if ty in S: add(fx, S[ty](), t, 1.0, float(rng.uniform(-.3, .3)))

# ———————————————— voice + mix ————————————————
vo, sr = sf.read(os.path.join(HERE, 'vo/vo.wav'))
assert sr == SR, sr
if vo.ndim > 1: vo = vo.mean(1)
vo = compress(norm(hp(vo, 70)), .3, 3.0)
voice = np.zeros((N, 2)); add(voice, vo, OFF, 1.0, 0)
from scipy.ndimage import uniform_filter1d, maximum_filter1d
env = uniform_filter1d(maximum_filter1d(np.abs(voice[:, 0]), int(.12 * SR)), int(.08 * SR)); g = 1 - .5 * np.clip(env / .12, 0, 1)
rms = lambda x: np.sqrt(np.mean(x ** 2) + 1e-12)
mus = music * g[:, None]
mus *= (rms(voice[voice[:, 0] != 0]) / max(rms(mus[np.abs(mus).sum(1) > 0]), 1e-9)) * 10 ** (-13 / 20)
mus = hp(mus.T, 50, 2).T; fxl = hp(fx.T, 60, 2).T
mix = voice + mus + fxl * .5
for c in range(2): mix[:, c] = limit(mix[:, c], .95)
mix = mix[:int(DUR * SR)]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out/mix.wav'), mix.astype(np.float32), SR, subtype='FLOAT')
print('mix', mix.shape[0] / SR, 's peak', np.abs(mix).max())
