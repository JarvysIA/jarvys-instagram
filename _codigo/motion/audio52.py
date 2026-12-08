# Trilha original e efeitos do reel 52 do Jarvys (sintetizados, sem direitos de terceiros).
# Uso: python3 audio.py timeline.json saida_dir
import json, sys, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 44100
OUT = sys.argv[1]
DUR = 30
N = int(DUR * SR)
rng = np.random.default_rng(7)

def t_(d): return np.arange(int(d * SR)) / SR
def midi(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def place(buf, sig, at, gain=1.0):
    i = int(at * SR)
    if i >= len(buf): return
    j = min(len(buf), i + len(sig)); buf[i:j] += sig[:j - i] * gain
def saw(f, d, det=0.0):
    t = t_(d); ph = (t * f * (1 + det)) % 1.0; return 2 * ph - 1
def env_adsr(d, a, r):
    n = int(d * SR); e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def reverb(x, secs=2.2, wet=0.25):
    n = int(secs * SR); ir = rng.standard_normal(n) * np.exp(-np.linspace(0, 7, n)); ir = lp(ir, 6000)
    ir /= np.sqrt((ir ** 2).sum()); y = fftconvolve(x, ir)[:len(x)]
    return x * (1 - wet) + y * wet * 1.6

# ---------------- efeitos
sfx = np.zeros(N)
def whoosh(at, d=0.6, g=1.0):
    n = int(d * SR); x = rng.standard_normal(n); e = np.sin(np.linspace(0, np.pi, n)) ** 2
    lo = bp(x, 300, 1800) * e; hi = bp(x, 1800, 7000) * e * np.linspace(0.2, 1, n)
    place(sfx, (lo * .6 + hi * .5) * g, at - d * 0.55)
def pop(at, f=820, g=1.0):
    tt = t_(0.12); fr = f * (1 + 0.6 * np.exp(-tt * 40)); s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt * 38)
    click = hp(rng.standard_normal(int(0.006 * SR)), 3000) * 0.25
    place(sfx, s * g, at); place(sfx, click * g, at)
def bubble(at, up=True, g=1.0):
    for i, m in enumerate((79, 84) if up else (84, 79)):
        tt = t_(0.22); place(sfx, np.sin(2 * np.pi * midi(m) * tt) * np.exp(-tt * 18) * g * .7, at + i * 0.07)
def thump(at, g=1.0):
    tt = t_(0.7); fr = 40 + 90 * np.exp(-tt * 18)
    place(sfx, np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt * 5) * g, at)
    for i, m in enumerate((88, 91, 95)):
        tt2 = t_(0.9); place(sfx, np.sin(2 * np.pi * midi(m) * tt2) * np.exp(-tt2 * 5) * .18 * g, at + 0.04 * i)
def riser(a, b, g=1.0):
    n = int((b - a) * SR); x = rng.standard_normal(n); r = np.linspace(0, 1, n) ** 2
    y = np.zeros(n); seg = n // 8
    for k in range(8):
        lo = 400 + k * 600; y[k * seg:(k + 1) * seg] = bp(x, lo, lo * 2.5)[k * seg:(k + 1) * seg]
    tone = np.sin(2 * np.pi * np.cumsum(np.linspace(220, 880, n)) / SR) * .25
    place(sfx, (y * .6 + tone) * r * g, a)
def ding(at, g=1.0):
    for i, m in enumerate((84, 88, 91)):
        tt = t_(0.6); place(sfx, (np.sin(2 * np.pi * midi(m) * tt) + .3 * np.sin(4 * np.pi * midi(m) * tt)) * np.exp(-tt * 6) * g * .5, at + i * 0.055)
def keys(a, b, n, g=1.0):
    for k in range(n):
        m = int(0.02 * SR); x = hp(rng.standard_normal(m), 2500) * np.exp(-np.linspace(0, 9, m)); place(sfx, x * g, a + k * (b - a) / n)

def squeal(at, d=0.7, f=3200, g=1.0):
    tt = t_(d); fr = f * (1 + 0.04 * np.sin(2 * np.pi * 23 * tt))
    s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.linspace(0, np.pi, len(tt))) ** .5
    place(sfx, lp(s, 6000) * g * .35, at)
def coin(at, g=1.0):
    for i, m in enumerate((88, 95)):
        tt = t_(0.35); place(sfx, np.sign(np.sin(2 * np.pi * midi(m) * tt)) * np.exp(-tt * 12) * g * .18, at + i * 0.08)
def hiss(at, d=1.2, g=1.0):
    n = int(d * SR); x = hp(rng.standard_normal(n), 3500); e = np.minimum(1, np.linspace(0, 4, n)) * np.linspace(1, 0, n) ** .7
    place(sfx, x * e * g * .35, at)
def shutter(at, g=1.0):
    for k in (0, .06):
        m = int(0.03 * SR); x = bp(rng.standard_normal(m), 1500, 6000) * np.exp(-np.linspace(0, 8, m)); place(sfx, x * g, at + k)
def tec(at, g=1.0):
    # clique seco do motor de arranque sem força
    tt = t_(0.09); s = np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 60)
    x = bp(rng.standard_normal(len(tt)), 900, 4000) * np.exp(-tt * 90) * .6
    place(sfx, (s + x) * g, at)
def rev(at, d=0.8, g=1.0):
    # ronco do motor acelerando e voltando (sintetizado)
    tt = t_(d); f = 55 + 110 * np.sin(np.pi * np.minimum(tt / d, 1)) ** 1.5
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .5 + np.sin(4 * np.pi * np.cumsum(f) / SR) * .3
    e = np.sin(np.pi * tt / d) ** .6
    place(sfx, lp(s, 900) * e * g * .5, at)
# reel 52, Você faz isso todo dia: acelerar antes de desligar (VO 0,5 s)
W0 = [0, 0.32, 0.48, 0.8, 1.48, 1.64, 1.76, 2.12, 2.24, 2.96, 3.12, 3.44, 4.32, 4.6, 4.8, 4.96, 5.16, 5.28, 6.32, 6.8, 7, 8.16, 8.84, 9, 9.12, 9.88, 10.16, 10.8, 10.96, 11.44, 11.6, 11.84, 12.56, 12.72, 13.28, 13.52, 14.08, 14.213, 14.4, 14.64, 14.8, 15.04, 15.2, 15.96, 16.08, 16.32, 16.72, 17.12, 17.28, 17.68, 18.4, 18.56, 19.52, 20.08, 20.36, 20.44, 20.8, 21.28, 21.36, 22.32, 22.52, 22.64, 22.84, 23, 23.32, 23.92, 24.08, 24.24, 24.56, 25.2, 25.48]
W = [w + .5 for w in W0]
pop(.2, 600, .45); whoosh(.6, .6, .5); rev(.3, .85, .8); rev(1.2, .85, .8); rev(2.1, .85, .7); thump(W[9] - .05, .8)
whoosh(4.5, .6, .8); pop(W[17], 640, .45); pop(W[18], 700, .45); thump(W[20], .6)
whoosh(8.3, .6, .8)
for k in range(6): pop(W[26] - .2 + k * .12, 900 + k * 40, .3)
thump(W[30], .5)
whoosh(12.75, .6, .8); bubble(W[33], False, .5); bubble(W[35], False, .5); pop(W[41], 700, .45)
whoosh(16.2, .6, .8); thump(W[45], .6); thump(W[48], .6)
whoosh(18.55, .6, .8); pop(W[52] - .1, 640, .45); ding(W[52] + .3, .25); pop(W[53] - .1, 700, .45); ding(W[53] + .3, .25); pop(W[58] - .2, 760, .45); ding(W[58] + .2, .3)
whoosh(22.5, .6, .8); whoosh(W[59] + .4, .5, .5); pop(W[60], 700, .4)
whoosh(24.1, .6, .8); pop(W[68] + .1, 640, .4); pop(W[68] + .35, 700, .4); bubble(W[69] - .1, True, .7)
whoosh(26.75, .7, .6); pop(27.1, 640, .55); pop(27.5, 700, .45); ding(28.7, .35)
sfx /= np.abs(sfx).max() + 1e-9
wavfile.write(f'{OUT}/sfx.wav', SR, (np.stack([sfx, sfx], 1) * 32000 * 0.9).astype(np.int16))
print('ok')
