# Efeitos do reel 3D A16 do Jarvys (sintetizados, sem direitos de terceiros).
# Uso: python3 audio_a13.py saida_dir
import json, sys, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 44100
OUT = sys.argv[1]
DUR = 31.5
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
def grind(a, d, g=1.0):
    # atrito metálico: ruído áspero pulsando
    n = int(d * SR); x = bp(rng.standard_normal(n), 1200, 5000); tt = np.arange(n) / SR
    e = (0.5 + 0.5 * np.sin(2 * np.pi * 9 * tt)) * np.minimum(1, tt * 3)
    place(sfx, x * e * g * .3, a)
def rain(a, d, g=1.0):
    n = int(d * SR); x = bp(rng.standard_normal(n), 1200, 7000); e = np.minimum(1, np.linspace(0, d / .6, n)) * np.minimum(1, np.linspace(d / .6, 0, n))
    place(sfx, x * e * g * .12, a)
def swish(at, g=1.0):
    n = int(0.55 * SR); x = bp(rng.standard_normal(n), 700, 3500); e = np.sin(np.linspace(0, np.pi, n)) ** 1.5
    place(sfx, x * e * g * .35, at)
# reel 3D A09, correia dentada (VO 0,4 s)
def motor(a, b, f=48, g=1.0):
    n = int((b - a) * SR); tt = np.arange(n) / SR
    x = np.sign(np.sin(2 * np.pi * f * tt)) * .3 + lp(rng.standard_normal(n), 300) * .6
    e = np.minimum(1, np.linspace(0, 8, n)) * np.minimum(1, np.linspace(5, 0, n))
    place(sfx, lp(x, 900) * e * g * .5, a)
def snap(at, g=1.0):
    n = int(.25 * SR); x = hp(rng.standard_normal(n), 1500) * np.exp(-np.linspace(0, 18, n)); place(sfx, x * g, at)
def clang(at, g=1.0):
    tt = t_(.9); x = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, d in ((523, 5), (1187, 7), (1730, 9), (2650, 12))) * .3
    place(sfx, x * g, at); thump(at, g * .8)
def boing(at, g=1.0):
    # mola quicando: tom que cai e vibra
    tt = t_(0.5); fr = 220 * (1 + .5 * np.exp(-tt * 6)) * (1 + .08 * np.sin(2 * np.pi * 18 * tt))
    place(sfx, np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt * 6) * g * .5, at)
def thud(at, g=1.0):
    tt = t_(0.35); fr = 60 + 70 * np.exp(-tt * 25); place(sfx, np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt * 9) * g, at)
# reel 3D A16, luz da bateria (VO 0,4 s)
motor(0.0, 3.85, 46, .35); [pop(.1 + k * .125, 900 if k % 2 else 700, .2) for k in range(5)]; ding(.75, .25)
whoosh(3.9, .6, .9); motor(3.9, 11.75, 52, .3); hiss(4.0, 3.6, .18); pop(4.32, 1200, .45); pop(6.62, 820, .45); pop(7.72, 520, .5)
snap(8.9, .9); clang(8.93, .5); [thud(9.05 + k * .22, .35) for k in range(4)]; pop(8.92, 600, .45); pop(10.02, 580, .45); pop(10.82, 560, .45)
whoosh(11.8, .6, .9); motor(11.8, 14.7, 44, .35); pop(12.32, 760, .4); thud(14.72, .8); clang(14.78, .5)
whoosh(16.0, .6, .9); motor(16.0, 21.15, 52, .3); pop(18.67, 900, .45); snap(19.3, .9); clang(19.33, .45); hiss(19.6, 1.55, .5); pop(19.77, 560, .45); clang(20.42, .6)
whoosh(21.22, .6, .9); pop(22.52, 760, .45); ding(22.62, .3); pop(23.42, 800, .45); ding(23.52, .3)
whoosh(24.52, .5, .7); pop(24.92, 700, .4)
whoosh(26.67, .5, .7); pop(27.32, 760, .4); pop(27.42, 640, .4); pop(28.12, 820, .45)
whoosh(29.1, .6, .8); thump(29.12, .7); ding(29.82, .5)

sfx /= np.abs(sfx).max() + 1e-9
wavfile.write(f'{OUT}/sfx.wav', SR, (np.stack([sfx, sfx], 1) * 32000 * 0.9).astype(np.int16))
print('ok')
