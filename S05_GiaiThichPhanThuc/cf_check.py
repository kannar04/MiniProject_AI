"""Kiem tra so lieu cho bao cao S05 (giai thich phan thuc).
Du lieu tong hop, cay quyet dinh nho, tim phan thuc bang liet ke la + vet can luoi.
Chay: python -I cf_check.py
"""
import sys
from fractions import Fraction as Fr

sys.stdout.reconfigure(encoding="utf-8")

# (ma, thu nhap I trieu/thang, kinh nghiem E nam, chung chi C, quyet dinh lich su 1=chap nhan)
DATA = [
    ("H01", 20, 3, 1, 1), ("H02", 21, 5, 1, 0), ("H03", 29, 6, 1, 1), ("H04", 35, 6, 1, 1), ("H05", 38, 12, 1, 1),
    ("H06", 12, 2, 1, 0), ("H07", 16, 4, 1, 1), ("H08", 19, 5, 1, 0),
    ("H09", 25, 4, 0, 1), ("H10", 28, 6, 0, 1), ("H11", 33, 8, 0, 0), ("H12", 42, 10, 0, 1),
    ("H13", 13, 4, 0, 0), ("H14", 14, 5, 0, 0), ("H15", 17, 7, 0, 0), ("H16", 23, 9, 0, 1),
    ("H17", 21, 0, 0, 0), ("H18", 24, 1, 0, 1), ("H19", 27, 2, 0, 1),
    ("H20", 10, 1, 0, 0),
]

# Cay quyet dinh: moi la = (ten, dieu kien vung dang hop chu nhat)
# vung: I in [ilo, ihi), E in [elo, ehi], C = c
INF = 10**9
LEAVES = [
    # ten, C, E_min, E_max, I_min, I_max(ex), nhan
    ("L1", 1, 0, INF, 20, INF, 1),
    ("L2", 1, 0, INF, 0, 20, 0),
    ("L3", 0, 4, INF, 25, INF, 1),
    ("L4", 0, 4, INF, 0, 25, 0),
    ("L5", 0, 0, 3, 20, INF, 1),
    ("L6", 0, 0, 3, 0, 20, 0),
]


def leaf_of(i, e, c):
    for name, lc, emin, emax, imin, imax, _ in LEAVES:
        if c == lc and emin <= e <= emax and imin <= i < imax:
            return name
    raise ValueError((i, e, c))


def median(xs):
    s = sorted(xs)
    n = len(s)
    return Fr(s[n // 2]) if n % 2 else Fr(s[n // 2 - 1] + s[n // 2], 2)


def mad(xs):
    m = median(xs)
    return median([abs(Fr(x) - m) for x in xs])


I_all = [r[1] for r in DATA]
E_all = [r[2] for r in DATA]
print("median I", float(median(I_all)), "MAD_I", float(mad(I_all)))
print("median E", float(median(E_all)), "MAD_E", float(mad(E_all)))
print("C share", sum(r[3] for r in DATA), "/", len(DATA), "MAD_C", float(mad([r[3] for r in DATA])))
print("sorted I", sorted(I_all))
print("abs dev I", sorted(float(abs(Fr(x) - median(I_all))) for x in I_all))
print("sorted E", sorted(E_all))
print("abs dev E", sorted(float(abs(Fr(x) - median(E_all))) for x in E_all))
print("accepted total", sum(r[4] for r in DATA))

P = {}
for name, *_ in LEAVES:
    rows = [r for r in DATA if leaf_of(r[1], r[2], r[3]) == name]
    acc = sum(r[4] for r in rows)
    P[name] = Fr(acc, len(rows)) if rows else None
    print(name, [r[0] for r in rows], f"{acc}/{len(rows)}", float(P[name]))

MAD_I = mad(I_all)
MAD_E = mad(E_all)
X0 = (18, 4, 0)
print("x0 leaf", leaf_of(*X0), "p", float(P[leaf_of(*X0)]))


def dist(a, b):
    return abs(Fr(a[0]) - b[0]) / MAD_I + abs(Fr(a[1]) - b[1]) / MAD_E + (1 if a[2] != b[2] else 0)


def loss(p):
    return (1 - p) ** 2


def J(xp, lam):
    return lam * loss(P[leaf_of(*xp)]) + dist(X0, xp)


def closest_in_leaf(leaf, x, F):
    """Diem gan x nhat trong vung la giao F (F: I_lo,I_hi,E_lo,E_hi,C_allowed). Tra None neu rong."""
    name, lc, emin, emax, imin, imax, _ = leaf
    if lc not in F["C"]:
        return None
    ilo, ihi = max(imin, F["I"][0]), min(imax - Fr(1, 2) if imax < INF else INF, F["I"][1])
    elo, ehi = max(emin, F["E"][0]), min(emax, F["E"][1])
    if ilo > ihi or elo > ehi:
        return None
    i = min(max(x[0], ilo), ihi)
    e = min(max(x[1], elo), ehi)
    return (i, e, lc)


FSETS = {
    "F0 (chi mien gia tri)": {"I": (5, 60), "E": (0, 40), "C": (0, 1)},
    "F1 (khong giam E, khong bo C)": {"I": (5, 60), "E": (4, 40), "C": (0, 1)},
    "F2 (F1 + 12 thang: E<=5, I<=1.3*18)": {"I": (5, Fr(234, 10)), "E": (4, 5), "C": (0, 1)},
}
# C: khong bo chung chi -> C' >= C; x0 co C=0 nen ca 0 va 1 deu duoc.

for lam in (1, 2, 3, 5, 10):
    print(f"\n=== lambda = {lam}")
    for fname, F in FSETS.items():
        rows = []
        for leaf in LEAVES:
            xp = closest_in_leaf(leaf, X0, F)
            if xp is None:
                rows.append((leaf[0], None))
                continue
            rows.append((leaf[0], xp, float(P[leaf[0]]), float(loss(P[leaf[0]])), float(dist(X0, xp)), float(J(xp, lam))))
        best = min((r for r in rows if r[1] is not None), key=lambda r: r[5])
        print(fname, "-> best", best[0], best[1], "J=%.3f" % best[5], "valid" if P[best[0]] >= Fr(1, 2) else "INVALID")
        if lam == 3:
            for r in rows:
                print("   ", r)

# Vet can luoi: I buoc 0.5, E nguyen, C {0,1}
print("\n=== vet can luoi (lambda=3)")
for fname, F in FSETS.items():
    best = None
    cnt = 0
    i = Fr(F["I"][0])
    while i <= F["I"][1]:
        for e in range(int(F["E"][0]), int(F["E"][1]) + 1):
            for c in F["C"]:
                cnt += 1
                v = J((i, e, c), 3)
                if best is None or v < best[0]:
                    best = (v, (float(i), e, c))
        i += Fr(1, 2)
    print(fname, "so diem", cnt, "best", best[1], "J=%.4f" % float(best[0]))

# Da dang (DPP, Mothilal va cs. 2020) cho tap 2 phan thuc
B = (25, 4, 0)
Cc = (20, 4, 1)
C2 = (21, 4, 1)
for name, a, b in (("{B, C}", B, Cc), ("{C, C'}", Cc, C2)):
    dd = dist(a, b)
    k = 1 / (1 + dd)
    print(name, "dist", float(dd), "K12", round(float(k), 4), "det", round(float(1 - k * k), 4))

# Khoang cach khong chuan hoa (L1 tho) de minh hoa vai tro cua MAD
def raw(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1]) + abs(a[2] - b[2])
for nm, xp in (("A", (20, 3, 0)), ("B", B), ("C", Cc)):
    print(nm, "raw L1", raw(X0, xp), "MAD dist", round(float(dist(X0, xp)), 4), "dI%", round((xp[0] - 18) / 18 * 100, 1))

# Nguong lambda: J = lambda*loss + d ; diem hoa giua hai phuong an
print("\n=== nguong lambda")
cand = {"x": X0, "A": (20, 3, 0), "B": B, "C": Cc}
L = {k: loss(P[leaf_of(*v)]) for k, v in cand.items()}
D = {k: dist(X0, v) for k, v in cand.items()}
for a, b in (("x", "A"), ("x", "B"), ("x", "C"), ("A", "B"), ("A", "C"), ("B", "C")):
    lam = (D[b] - D[a]) / (L[a] - L[b])
    print(f"{a} vs {b}: lambda* = {float(lam):.3f}")
# quet lambda min 0..12 buoc 0.01 cho F0
import itertools
prev = None
for k in range(1, 1201):
    lam = Fr(k, 100)
    best = min(("A", "B", "C", "x"), key=lambda n: lam * L[n] + D[n])
    if best != prev:
        print("F0 tu lambda =", float(lam), "->", best)
        prev = best
prev = None
for k in range(1, 1201):
    lam = Fr(k, 100)
    best = min(("B", "C", "x"), key=lambda n: lam * L[n] + D[n])
    if best != prev:
        print("F1 tu lambda =", float(lam), "->", best)
        prev = best
prev = None
for k in range(1, 1201):
    lam = Fr(k, 100)
    best = min(("C", "x"), key=lambda n: lam * L[n] + D[n])
    if best != prev:
        print("F2 tu lambda =", float(lam), "->", best)
        prev = best
