"""Trilha própria dos anúncios, feita por código. Uso: node anuncios.js eventos | python som.py"""
import json, sys, wave
import numpy as np
R = 44100
rng = np.random.default_rng(3)
f = lambda m: 440 * 2 ** ((m - 69) / 12)
def nota(m, d=.5, g=.2):
    t = np.arange(int(R * d)) / R
    return g * sum(a * np.sin(2 * np.pi * f(m) * k * t) * np.exp(-t * (7 + 3 * k)) for a, k in ((1, 1), (.35, 4), (.12, 9)))
def baixo(m):
    t = np.arange(int(R * .45)) / R
    return .24 * np.sin(2 * np.pi * f(m) * t) * np.exp(-t * 5)
def pop():
    t = np.arange(int(R * .16)) / R
    return .3 * np.sin(2 * np.pi * (380 * t + 1500 * t * t)) * np.exp(-t * 22)
def sino():
    t = np.arange(int(R * .9)) / R
    return .16 * (np.sin(2 * np.pi * 1318.5 * t) + .7 * np.sin(2 * np.pi * 1975.5 * t)) * np.exp(-t * 5)
AC = [(48, (60, 64, 67, 72)), (45, (57, 60, 64, 69)), (41, (60, 65, 69, 72)), (43, (59, 62, 67, 71))]
for linha in sys.stdin:
    v = json.loads(linha)
    n = int(v["d"] * R)
    x = np.zeros(n + 2 * R)
    def poe(s, t):
        i = int(t * R)
        if 0 <= i < n:
            x[i:i + len(s)] += s
    b, k = 60 / 112 / 2, 0
    while k * b < v["d"]:
        g, ch = AC[(k // 8) % 4]
        s = k % 8
        if s in (0, 3, 6): poe(baixo(g), k * b)
        poe(nota(ch[(0, 2, 1, 3, 2, 1, 3, 2)[s]] + 12, g=.1 if s % 2 else .15), k * b)
        if s in (2, 6): poe(.05 * rng.standard_normal(2200) * np.exp(-np.arange(2200) / 380), k * b)
        k += 1
    for t in v["ev"]: poe(pop(), t)
    for t in v["sino"] + [v["ev"][-2]]: poe(sino(), t)
    x = x[:n]
    q = int(R * 1.2)
    x[-q:] *= np.linspace(1, 0, q)
    x *= .8 / np.abs(x).max()
    w = wave.open(f"telas/{v['nome']}.wav", "wb")
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
    w.writeframes((x * 32767).astype("<i2").tobytes()); w.close()
