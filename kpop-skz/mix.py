# mix.py <sample-dir> <electro|chip|pop> — synthesised 15 s K-pop-ish groove (original progression and hook) + SFX from <dir>/events.json
# Writes <dir>/out/mix.wav. No samples, no generation: everything is numpy.
import sys, json, wave, os
import numpy as np

SR = 48000
d, style = sys.argv[1], sys.argv[2]
EVJ = json.load(open(os.path.join(d, 'events.json')))
DUR = float(EVJ['dur']) + 0.3
N = int(DUR * SR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
BPM = 120; B = 60 / BPM; S16 = B / 4
T_IN, T_BRK, T_DROP, T_END = 0.8, 9.5, 10.0, 14.0
MK = {e['name']: e['t'] for e in EVJ['ev'] if e['type'] == 'mus'}
T_IN, T_BRK, T_DROP, T_END = MK.get('in', T_IN), MK.get('brk', T_BRK), MK.get('drop', T_DROP), MK.get('end', T_END)
T_BTN = MK.get('btn', T_END)

def tt(n): return np.arange(n) / SR
def env(n, a=0.005, dcy=0.2):
    t = tt(n); e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / dcy); return e
def put(sig, t0, g=1.0, pan=0.0):
    i = int(t0 * SR)
    if i >= N or i + len(sig) <= 0: return
    if i < 0: sig = sig[-i:]; i = 0
    sig = sig[:N - i]
    L[i:i + len(sig)] += sig * g * np.sqrt((1 - pan) / 2) * 1.414
    R[i:i + len(sig)] += sig * g * np.sqrt((1 + pan) / 2) * 1.414
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def osc(f, n, kind='saw', ph=0):
    t = tt(n); x = (f * t + ph) % 1
    if kind == 'saw': return 2 * x - 1
    if kind == 'sq': return np.where(x < .5, 1., -1.)
    if kind == 'pulse': return np.where(x < .25, 1., -1.)
    if kind == 'tri': return 4 * np.abs(x - .5) - 1
    return np.sin(2 * np.pi * x)
from scipy.signal import lfilter
def lp(x, a):  # one-pole lowpass, a in (0,1]: smaller = darker (a may be an array: a sweeping filter)
    if np.ndim(a) == 0: return lfilter([a], [1, -(1 - a)], x)
    y = np.empty_like(x); s = 0.
    for i in range(len(x)): s += a[i] * (x[i] - s); y[i] = s
    return y
def hp(x, a): return x - lp(x, a)
def noise(n): return rng.standard_normal(n)

# ---------- instruments ----------
def kick(soft=False):
    n = int(.35 * SR); t = tt(n); f = 45 + (150 if not soft else 90) * np.exp(-t * 35)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * (9 if not soft else 12))
    return s + .3 * noise(n) * np.exp(-t * 200) * (0 if soft else 1)
def clap():
    n = int(.25 * SR); t = tt(n); e = np.exp(-t * 25) + .6 * np.exp(-((t - .012) % .011) * 300) * (t < .035)
    return hp(noise(n), .5) * e * .6
def hat(open_=False):
    n = int((.18 if open_ else .05) * SR); return hp(hp(noise(n), .7), .7) * env(n, .001, .06 if open_ else .012) * .35
def chipnoise(dur, dcy):
    n = int(dur * SR); x = np.repeat(rng.choice([-1., 1.], n // 40 + 1), 40)[:n]; return x * env(n, .001, dcy)
def pluck(f, dur=.5, bright=.5):
    n = int(dur * SR); t = tt(n); s = sum((bright ** (k - 1)) * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (4 + k * 3)) for k in range(1, 6)); return s * .5
def bell(f, dur=1.2):
    n = int(dur * SR); t = tt(n); return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 3) + .25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 6)) * np.exp(-t * 2.5) * .4

# chords: Am F C G (one bar each), original hook in A minor
CH = [[57, 60, 64], [53, 57, 60], [48, 55, 60], [55, 59, 62]]
BASS = [45, 41, 36, 43]
HOOK = [69, None, 69, 72, 69, None, 76, 74, 72, None, 72, 74, 76, None, 74, 72]   # 16 eighths = 2 bars

def chord_at(t): return int(((t - T_IN) // (4 * B)) % 4)

beats = np.arange(T_IN, T_END, B)
eighths = np.arange(T_IN, T_END, B / 2)
in_break = lambda t: T_BRK <= t < T_DROP

for i, t in enumerate(eighths):
    c = chord_at(t); onbeat = i % 2 == 0
    if in_break(t): continue
    # drums
    if onbeat:
        put(kick(style == 'pop') if style != 'chip' else (osc(1, int(.18 * SR), 'tri') * 0 + np.sin(2 * np.pi * np.cumsum(60 + 120 * np.exp(-tt(int(.18 * SR)) * 30)) / SR) * env(int(.18 * SR), .001, .08)), t, .9)
        if (i // 2) % 2 == 1:
            put(clap() if style != 'chip' else chipnoise(.15, .05), t, .55 if style != 'pop' else .45)
            if style == 'pop': put(hp(noise(int(.06 * SR)), .6) * env(int(.06 * SR), .001, .01), t + .01, .25, .4)   # finger snap
    else:
        put(hat(style == 'electro') if style != 'chip' else chipnoise(.04, .012) * .4, t, .5, .3)
    # bass
    f = hz(BASS[c] + (12 if not onbeat else 0))
    n = int(B / 2 * .9 * SR)
    if style == 'electro': put(lp(osc(f, n, 'saw'), .12) * env(n, .003, .15), t, .45)
    elif style == 'chip': put(osc(f, n, 'tri') * env(n, .002, .3), t, .4)
    else: put(pluck(f, .45, .3), t, .55)
    # chords
    if style == 'electro' and not onbeat:
        n = int(.2 * SR)
        for k, m in enumerate(CH[c]):
            for det in (-.08, .08): put(lp(osc(hz(m + 12) * (1 + det / 100), n, 'saw'), .25) * env(n, .002, .07), t, .09, (k - 1) * .5)
    if style == 'pop' and not onbeat:
        for k, m in enumerate(CH[c]): put(pluck(hz(m + 12), .3, .5), t + k * .012, .16, (k - 1) * .4)

# chip arpeggio on 16ths
if style == 'chip':
    for i, t in enumerate(np.arange(T_IN, T_END, S16)):
        if in_break(t): continue
        c = chord_at(t); m = CH[c][i % 3] + 12 * (1 + (i // 3) % 2); n = int(S16 * .9 * SR)
        put(osc(hz(m), n, 'pulse') * env(n, .001, .06), t, .07, .3 if i % 2 else -.3)

# hook (enters after the first 2 bars)
H0 = T_IN + 8 * B
for i, t in enumerate(np.arange(H0, T_END, B / 2)):
    m = HOOK[i % 16]
    if m is None or in_break(t): continue
    n = int(B / 2 * .85 * SR)
    if style == 'electro': s = lp(osc(hz(m), n, 'sq') * .5 + osc(hz(m) * 1.005, n, 'saw') * .5, .3) * env(n, .005, .25)
    elif style == 'chip': s = osc(hz(m), n, 'sq') * env(n, .002, .4) * (1 + .3 * np.sin(2 * np.pi * 6 * tt(n)))
    else: s = bell(hz(m), .6)
    put(s, t, .16 if style != 'pop' else .3, .1)

# break riser + final hit
n = int((T_DROP - T_BRK) * SR); t = tt(n)
put(hp(noise(n), .3 + .0) * (t / t[-1]) ** 2 * .35, T_BRK)
put(osc(1, n, 'sin') * 0 + np.sin(2 * np.pi * np.cumsum(200 + 1400 * (t / t[-1]) ** 2) / SR) * .12 * (t / t[-1]), T_BRK)
n = int(1.0 * SR)
for k, m in enumerate([57, 60, 64, 69]):
    if style == 'electro': s = lp(osc(hz(m), n, 'saw'), .2) * env(n, .003, .45)
    elif style == 'chip': s = osc(hz(m), n, 'sq') * env(n, .002, .4)
    else: s = pluck(hz(m), 1.0, .5)
    put(s, T_BTN, .14, (k - 1.5) * .4)
put(kick(style == 'pop'), T_BTN, 1.0)

# ---------- SFX ----------
def sfx(e):
    ty, t0, dd = e['type'], e['t'], e.get('d', .2)
    chip = style == 'chip'
    if ty == 'slam':
        n = int(.6 * SR); tt_ = tt(n)
        put(np.sin(2 * np.pi * np.cumsum(40 + 80 * np.exp(-tt_ * 20)) / SR) * np.exp(-tt_ * 5) + lp(noise(n), .2) * np.exp(-tt_ * 14) * .7, t0, .9)
    elif ty == 'stamp':
        n = int(.3 * SR); tt_ = tt(n)
        put(np.sin(2 * np.pi * 90 * tt_) * np.exp(-tt_ * 25) + lp(noise(n), .4) * np.exp(-tt_ * 40), t0, .8)
    elif ty in ('pop', 'boing'):
        n = int((.12 if ty == 'pop' else .45) * SR); tt_ = tt(n)
        f = 300 + 900 * tt_ / tt_[-1] if ty == 'pop' else 220 * (1 + .5 * np.sin(2 * np.pi * 12 * tt_) * np.exp(-tt_ * 5))
        put(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .1 if ty == 'pop' else .2), t0, .35)
    elif ty in ('whoosh', 'flip'):
        n = int(.35 * SR); tt_ = tt(n); x = noise(n); y = lp(x, .05 + .4 * np.sin(np.pi * tt_ / tt_[-1]) ** 2 * .5)
        put(y * np.sin(np.pi * tt_ / tt_[-1]) * 1.2, t0 - .15, .12 if ty == 'whoosh' else .7, -.3 if ty == 'whoosh' else .3)
    elif ty == 'tick':
        n = int(.025 * SR); put((osc(1800, n, 'sq') if chip else hp(noise(n), .6)) * env(n, .0005, .006), t0, .22, .2)
    elif ty == 'alarm':
        for k in range(4):
            n = int(.18 * SR); put(osc(hz(84 if k % 2 == 0 else 79), n, 'sq') * env(n, .002, .5), t0 + k * .2, .12)
    elif ty == 'ding':
        put(bell(hz(88), 1.5), t0, .35); put(bell(hz(93), 1.5), t0 + .08, .25)
    elif ty == 'fanfare' or ty == 'levelup':
        seq = [72, 76, 79, 84] if ty == 'fanfare' else [67, 72, 76, 79, 84, 88]
        for k, m in enumerate(seq):
            n = int(.14 * SR); put(osc(hz(m), n, 'sq') * env(n, .002, .2), t0 + k * .07, .13)
    elif ty == 'blip':
        n = int(.03 * SR); put(osc(hz(84 + (int(t0 * 37) % 3) * 2), n, 'sq') * env(n, .001, .015), t0, .06)
    elif ty in ('pen', 'write'):
        n = int(max(dd, .05) * SR); tt_ = tt(n); x = hp(noise(n), .5)
        am = .5 + .5 * np.abs(np.sin(2 * np.pi * (7 + 3 * np.sin(tt_ * 5)) * tt_))
        put(x * am * env(n, .01, 10) * np.minimum(1, (tt_[-1] - tt_) / .03 + .01), t0, .08, .2)
    elif ty == 'marker':
        n = int(max(dd, .05) * SR); tt_ = tt(n); x = lp(noise(n), .35) + .2 * np.sin(2 * np.pi * 900 * tt_)
        put(x * (.6 + .4 * np.sin(2 * np.pi * 9 * tt_)) * np.minimum(1, (tt_[-1] - tt_) / .03 + .01) * np.minimum(1, tt_ / .02), t0, .07, -.2)
for e in EVJ['ev']: sfx(e)

# ---------- VO (one take) + ducking ----------
VOF = os.path.join(d, '..', 'vo', 'vo.wav')
if '--vo' in sys.argv and os.path.exists(VOF):
    wv = wave.open(VOF); v = np.frombuffer(wv.readframes(wv.getnframes()), np.int16).astype(float) / 32768; wv.close()
    i0 = int(0.3 * SR); v = v[:N - i0]
    lev = np.sqrt(lfilter([1 / 2400], [1, -(1 - 1 / 2400)], v ** 2))            # VO level (~50 ms)
    act = lfilter([1 / 6000], [1, -(1 - 1 / 6000)], (lev > .02).astype(float))   # smoothed speech activity
    duck = np.ones(N); duck[i0:i0 + len(v)] = 1 - .62 * np.clip(act * 3, 0, 1)
    L *= duck; R *= duck
    pkm = max(np.abs(L).max(), np.abs(R).max()); L /= pkm / .5; R /= pkm / .5
    vv = np.zeros(N); vv[i0:i0 + len(v)] = v / np.abs(v).max() * .95
    L += vv; R += vv

# fade + soft limit
fade = np.ones(N); fi = int((DUR - .6) * SR); fade[fi:] = np.linspace(1, 0, N - fi)
L *= fade; R *= fade
pk = max(np.abs(L).max(), np.abs(R).max()); L, R = np.tanh(L / pk * 1.2) * .9, np.tanh(R / pk * 1.2) * .9
os.makedirs(os.path.join(d, 'out'), exist_ok=True)
w = wave.open(os.path.join(d, 'out', 'mix.wav'), 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.stack([L, R], 1) * 32767).astype(np.int16).tobytes()); w.close()
print('mix', style, f'{DUR:.1f}s')
