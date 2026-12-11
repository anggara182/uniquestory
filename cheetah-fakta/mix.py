"""Score + foley + VO → out/mix.wav (48 kHz stereo). Everything synthesised; times from events.json and vo/words.json."""
import json, os, sys
import numpy as np
import soundfile as sf
LIB = os.environ.get('LIB', '/root/lemo-opuscar')
sys.path.insert(0, os.path.join(LIB, 'core/audio'))
import sfx
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, add, compress, limit

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'events.json')))
WORDS = json.load(open(os.path.join(HERE, 'vo/words.json')))
OFF = 0.3
def wt(w, n=0):
    hits = [x for x in WORDS if ''.join(c for c in x['w'].lower() if c.isalnum() or c == '-').startswith(w)]
    return hits[n]['t0'] + OFF
DUR = D['dur']; N = int(DUR * SR) + SR
music = np.zeros((N, 2)); fx = np.zeros((N, 2)); amb = np.zeros((N, 2))
rng = np.random.default_rng(3)

T_TAPI, T_LARI, T_OH, T_DIA2, T_CICIT, T_ALAM, T_JADI, T_BELUM, T_KESEL, T_DIRAMPAS = wt('tapi') - .15, wt('larinya'), wt('oh') - .15, wt('dia', 1), wt('mencicit'), wt('alam'), wt('jadi'), wt('belum'), wt('kesel'), wt('dirampas')

# ---------------- instruments ----------------
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def kalimba(m, d=1.2, v=1.0):
    tt = t_(d); f = mtof(m)
    x = np.sin(2 * np.pi * f * tt) * env_exp(d, .45) + .35 * np.sin(2 * np.pi * f * 5.4 * tt) * env_exp(d, .05) + .15 * np.sin(2 * np.pi * f * 2 * tt) * env_exp(d, .2)
    x[:96] *= np.linspace(0, 1, 96)
    return x * v * .5
def guitar(m, d=1.6, v=1.0):   # plucked nylon-ish: decaying harmonics, brighter at the attack
    tt = t_(d); f = mtof(m); x = np.zeros_like(tt)
    for h in range(1, 9): x += (1 / h ** 1.3) * np.sin(2 * np.pi * f * h * tt + h) * env_exp(d, .9 / (1 + .5 * h))
    x[:64] *= np.linspace(0, 1, 64)
    return x * v * .3
def bass(m, d=.9, v=1.0):
    tt = t_(d); f = mtof(m)
    x = np.sin(2 * np.pi * f * tt) + .45 * np.sin(2 * np.pi * 2 * f * tt) + .25 * np.sin(2 * np.pi * 3 * f * tt)
    e = env_exp(d, .35) * np.minimum(1, tt / .008); e[-480:] *= np.linspace(1, 0, 480)
    return x * e * v * .22
def shaker(v=1.0):
    d = .09; return hp(noise(d), 5000) * env_exp(d, .018) * v * .12
def cajon_lo(v=1.0):
    d = .3; tt = t_(d); return (np.sin(2 * np.pi * 75 * tt * (1 - .3 * tt)) * env_exp(d, .09) + lp(noise(d), 400) * env_exp(d, .02) * .4) * v * .55
def cajon_hi(v=1.0):
    d = .18; return (bp(noise(d), 900, 4500) * env_exp(d, .03) + np.sin(2 * np.pi * 320 * t_(d)) * env_exp(d, .025) * .3) * v * .35

BPM = 100; B = 60 / BPM
# progression (bars of 4 beats): Dm  Bb  F  C  (D dorian-ish, warm, acoustic)
CH = [[50, 53, 57, 62], [46, 50, 53, 58], [53, 57, 60, 65], [48, 52, 55, 60]]
CH_DUSK = [[45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55], [40, 44, 47, 52]]   # Am F G E: tension
def silent(t):   # music rests
    return (T_TAPI - .05 <= t < T_LARI) or (T_DIA2 - .1 <= t < T_CICIT + .35) or t >= DUR
def section(t):
    if t < T_TAPI: return 'groove'
    if t < T_OH: return 'dusk'
    if t < T_ALAM: return 'night'
    return 'end'

nbeats = int(DUR / B) + 1
for bi in range(nbeats):
    t = bi * B; bar, beat = bi // 4, bi % 4; sec = section(t)
    if silent(t): continue
    if sec in ('groove', 'end'):
        ch = CH[bar % 4]; light = (sec == 'groove' and t > wt('rahasianya') - .1) or sec == 'end'
        if beat in (0, 2): add(music, bass(ch[0] - 12 + (0 if beat == 0 else 7), B * 1.4, 1.0), t, .9, -.1)
        if beat == 3: add(music, bass(ch[0] - 12 + 12, B * .5, .7), t + B * .5, .7, -.1)
        for k in range(2):   # kalimba eighths, a rotating arpeggio
            n = ch[(bi * 2 + k) % 4] + 12 + (12 if (bi + k) % 7 == 3 else 0)
            add(music, kalimba(n, 1.0, .9 if k == 0 else .6), t + k * B / 2, .55 if light else .7, .35 if k else -.25)
        if beat == 0: add(music, guitar(ch[1], 2.2, .9), t, .45, .2); add(music, guitar(ch[2], 2.2, .8), t + .025, .4, .25)
        for k in range(4): add(fx if False else music, shaker(1 if k % 2 else .6), t + k * B / 4, .9, .4)
        if not light or sec == 'end':
            if beat in (0, 2): add(music, cajon_lo(), t, .9, 0)
            if beat in (1, 3): add(music, cajon_hi(), t, .9, -.05)
        elif beat == 2: add(music, cajon_lo(.6), t, .8, 0)
    elif sec == 'dusk':
        ch = CH_DUSK[bar % 4]
        if beat == 0: add(music, bass(ch[0] - 12, B * 3.5, 1.0), t, .9, 0)
        if beat in (0, 2): add(music, kalimba(ch[2] + 12, 1.6, .7), t, .5, .3)
        if beat == 3: add(music, guitar(ch[1] + 12, 1.5, .6), t, .35, -.2)
        add(music, shaker(.6), t + B / 2, .7, .4)
        if beat == 0 and t > T_DIRAMPAS - 1: add(music, cajon_lo(1), t, .9, 0)
    elif sec == 'night':
        ch = CH[bar % 4]
        if beat == 0: add(music, bass(ch[0] - 12, B * 3, .8), t, .8, 0)
        if beat in (0, 1, 2, 3): add(music, kalimba(ch[(bi) % 4] + 24, 1.2, .5), t, .4, .4 * (1 if bi % 2 else -1))
# final chord on "yang menang." — D major, rings out
tf = T_BELUM + .75
for i, m in enumerate([38, 50, 54, 57, 62, 66]): add(music, guitar(m, 3.6, 1.0), tf + i * .03, .6, -.3 + i * .12)
add(music, kalimba(74, 2.5, 1), tf, .6, .3); add(music, cajon_lo(1.2), tf, 1, 0)
# soft tails at each rest so it doesn't cut like a bug
fade = np.ones(N)
for a, b in [(T_TAPI - .05, T_LARI), (T_DIA2 - .1, T_CICIT + .35)]:
    i, j = int(a * SR), int(b * SR); fade[i:j] = 0; fade[max(0, i - 2400):i] = np.linspace(1, 0, min(2400, i))
music *= fade[:, None]

# ---------------- foley ----------------
def squeegee(d, v=1.0):
    tt = t_(d); x = bp(noise(d), 300, 2600) * (1 + .5 * np.sin(2 * np.pi * 250 * tt)); e = np.minimum(1, tt / .03) * np.minimum(1, (d - tt) / .06)
    return norm(x) * e * v * .5
def stamp_s(v=1.0):
    a = sfx.thump(1, 90) * .8; b = bp(noise(.08), 600, 3000) * env_exp(.08, .015); a[:len(b)] += b; return a * v
def tick(v=1.0): return sfx.click(1.3, 1) * v * .5
def boing(v=1.0):
    d = .7; tt = t_(d); f = 220 + 160 * np.sin(2 * np.pi * 9 * tt) * env_exp(d, .25); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env_exp(d, .3) * v * .5
def engine(d, f0=95, f1=95, v=1.0):
    tt = t_(d); f = np.linspace(f0, f1, len(tt)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sign(np.sin(ph)) * .4 + np.sin(ph * 2) * .3 + np.sin(ph * .5) * .3
    return lp(x, 1400) * v * .25
def chirp_s(n=4, v=1.0):
    out = []
    for k in range(n):
        d = .11; tt = t_(d); f = 2600 + 1400 * (tt / d) ** .7 + 300 * np.sin(2 * np.pi * 40 * tt); ph = 2 * np.pi * np.cumsum(f) / SR
        out.append(np.sin(ph) * np.sin(np.pi * tt / d) ** 2); out.append(np.zeros(int(.06 * SR)))
    return np.concatenate(out) * v * .5
def pant(d, v=1.0):
    tt = t_(d); x = bp(noise(d), 500, 3000); e = np.maximum(0, np.sin(2 * np.pi * 2.6 * tt)) ** 2
    return norm(x * e) * v * .45
def cackle(d, v=1.0):
    out = np.zeros(int(d * SR))
    for k in range(int(d / .13)):
        dd = .1; tt = t_(dd); f = 700 + 500 * (1 - tt / dd) + 60 * k % 120; ph = 2 * np.pi * np.cumsum(np.full(len(tt), f)) / SR
        s = (np.sign(np.sin(ph)) * .3 + np.sin(ph)) * np.sin(np.pi * tt / dd); i = int(k * .13 * SR); out[i:i + len(s)] += s[:len(out) - i]
    return lp(out, 3000) * v * .4
def down_s(v=1.0):
    d = .9; tt = t_(d); f = 600 * np.exp(-tt * 2.5); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.minimum(1, (d - tt) / .2) * v * .35
def pencil(d, v=1.0): return norm(bp(noise(d), 2500, 7000) * (.6 + .4 * np.sin(2 * np.pi * 14 * t_(d)))) * v * .2

for e in D['ev']:
    t, k, v, d = e['t'], e['type'], e.get('v', 1.0), e.get('d', .3)
    pan = float(rng.uniform(-.3, .3))
    if k == 'pull': add(fx, squeegee(d, 1), t, .55 * v, pan)
    elif k == 'reink': add(fx, squeegee(d, 1.2), t, .7, 0); add(fx, sfx.whoosh(.4), t, .3, 0)
    elif k == 'whoosh': add(fx, sfx.whoosh(d), t, .7 * v, pan)
    elif k == 'tree': add(fx, sfx.whoosh(.45), t, 1.0, .5)
    elif k == 'pass': add(fx, sfx.whoosh(.6), t, 1.0, .6)
    elif k == 'clack': add(fx, sfx.clack(1, 1), t, .6 * v, pan)
    elif k == 'clip': add(fx, sfx.clack(1.4, 1), t, .6, 0)
    elif k == 'stamp': add(fx, stamp_s(1), t, .8 * v, pan)
    elif k == 'snap': add(fx, sfx.clack(.8, 1) + 0, t, .9 * v, pan); add(fx, sfx.thump(.8, 80), t, .6, 0)
    elif k == 'tick': add(fx, tick(1), t, .7 * v, pan)
    elif k == 'ding': add(fx, sfx.ding(1), t, .5, .2)
    elif k == 'rev': add(fx, engine(d, 90, 260, 1), t, .7, .3)
    elif k == 'spring': add(fx, boing(1), t, .7, 0)
    elif k == 'heart': add(fx, sfx.heartbeat(1), t, .8, 0); add(fx, sfx.heartbeat(1), t + .55, .7, 0)
    elif k == 'turbo': add(fx, engine(.7, 120, 420, 1), t, .6, 0); add(fx, sfx.whoosh(.5), t + .2, .6, 0)
    elif k == 'scratch': add(fx, pencil(.35, 1.6), t, .8, pan)
    elif k == 'skid': add(fx, norm(bp(noise(d), 800, 4000)) * np.minimum(1, (d - t_(d)) / .3) * .25, t, .8, .3)
    elif k == 'pencil': add(fx, pencil(d, 1), t, .8, 0)
    elif k == 'down': add(fx, down_s(1), t, .8, 0)
    elif k == 'pant': add(fx, pant(d, 1), t, .75, -.1)
    elif k == 'growl': add(fx, sfx.roar(d, 1), t, .8, .4)
    elif k == 'cackle': add(fx, cackle(d, 1), t, .6, .5)
    elif k == 'chirp': add(fx, chirp_s(e.get('n', 4), 1), t, .9 * v, .1)
    elif k == 'lift': add(fx, sfx.creak(1), t, .5, 0); add(fx, sfx.whoosh(1.0), t + .2, .5, 0)

# ---------------- ambience ----------------
def bed(d, lo, hi, v):
    return norm(bp(brown(d) * .5 + noise(d) * .05, lo, hi)) * v
s1 = wt('dia') - .2
add(amb, engine(s1 + .3, 92, 102, 1) * np.minimum(1, (s1 + .3 - t_(s1 + .3)) / .3), 0, .55, -.1)     # the motorbike, L-cut into the tree wipe
add(amb, bed(T_OH - s1 + 1, 80, 900, 1) * np.minimum(1, t_(T_OH - s1 + 1) / 1.0), s1 - .4, .10, 0)       # savanna wind
for k in range(14):                                                                                        # far birds by day
    tb = s1 + 1 + k * 1.9 + rng.uniform(0, .8)
    if tb < T_TAPI - .3: add(amb, chirp_s(2, .3), tb, .15, float(rng.uniform(-.8, .8)))
nd = DUR - T_OH + .2; tt = t_(nd)
crick = hp(noise(nd), 4000) * (np.sin(2 * np.pi * 4300 * tt) > .2) * (np.sin(2 * np.pi * 18 * tt) > 0) * (np.sin(2 * np.pi * .7 * tt) > -.3)
add(amb, norm(bp(crick, 3800, 6000)) * np.minimum(1, tt / .8), T_OH - .2, .05, .3)                         # night insects (J-cut under the re-ink)
add(amb, bed(nd, 60, 500, 1), T_OH - .2, .06, 0)

# ---------------- voice ----------------
vo, sr = sf.read(os.path.join(HERE, 'vo/vo.wav'))
assert sr == SR, sr
if vo.ndim > 1: vo = vo.mean(1)
vo = compress(norm(hp(vo, 70)), .3, 3.0)
voice = np.zeros((N, 2)); add(voice, vo, OFF, 1.0, 0)
# duck the music under the voice (envelope follower)
env = np.abs(voice[:, 0]); from scipy.ndimage import uniform_filter1d, maximum_filter1d
env = uniform_filter1d(maximum_filter1d(env, int(.12 * SR)), int(.08 * SR)); g = 1 - .55 * np.clip(env / .12, 0, 1)
rms = lambda x: np.sqrt(np.mean(x ** 2) + 1e-12)
mus = music * g[:, None]
mus *= (rms(voice[voice[:, 0] != 0]) / max(rms(mus[np.abs(mus).sum(1) > 0]), 1e-9)) * 10 ** (-12 / 20)
mus = hp(mus.T, 55, 2).T; fxl = hp(fx.T, 60, 2).T; ambl = hp(amb.T, 70, 2).T
mix = voice + mus + fxl * .55 + ambl
for c in range(2): mix[:, c] = limit(mix[:, c], .95)
mix = mix[:int(DUR * SR)]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out/mix.wav'), mix.astype(np.float32), SR, subtype='FLOAT')
print('mix', mix.shape[0] / SR, 's peak', np.abs(mix).max())
