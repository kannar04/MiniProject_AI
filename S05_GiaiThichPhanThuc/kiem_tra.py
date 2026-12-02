# Kiểm tra ví dụ phản thực S05: dữ liệu tổng hợp, cây quyết định nhỏ, vét cạn lưới.
from fractions import Fraction as Fr
from statistics import median

# (mã, thu nhập I triệu đồng/tháng, kinh nghiệm E năm, chứng chỉ C, kết quả 1 = chấp nhận)
DATA = [("H01", 20, 3, 1, 1), ("H02", 21, 5, 1, 0), ("H03", 29, 6, 1, 1), ("H04", 35, 6, 1, 1),
        ("H05", 38, 12, 1, 1), ("H06", 12, 2, 1, 0), ("H07", 16, 4, 1, 1), ("H08", 19, 5, 1, 0),
        ("H09", 25, 4, 0, 1), ("H10", 28, 6, 0, 1), ("H11", 33, 8, 0, 0), ("H12", 42, 10, 0, 1),
        ("H13", 13, 4, 0, 0), ("H14", 14, 5, 0, 0), ("H15", 17, 7, 0, 0), ("H16", 23, 9, 0, 1),
        ("H17", 21, 0, 0, 0), ("H18", 24, 1, 0, 1), ("H19", 27, 2, 0, 1), ("H20", 10, 1, 0, 0)]

def leaf(i, e, c):                      # cây quyết định của nhóm
    if c == 1:
        return "L1" if i >= 20 else "L2"
    if e >= 4:
        return "L3" if i >= 25 else "L4"
    return "L5" if i >= 20 else "L6"

def mad(xs):
    m = median(xs)
    return Fr(median([abs(x - m) for x in xs]))

MAD_I = mad([r[1] for r in DATA])       # = 6
MAD_E = mad([r[2] for r in DATA])       # = 2
P = {}                                  # p của lá = tỷ lệ hồ sơ được chấp nhận trong lá
for name in ("L1", "L2", "L3", "L4", "L5", "L6"):
    rows = [r for r in DATA if leaf(r[1], r[2], r[3]) == name]
    P[name] = Fr(sum(r[4] for r in rows), len(rows))

X = (18, 4, 0)                          # hồ sơ bị từ chối được chọn
Y_STAR = 1

def d(x, xp):
    return abs(xp[0] - x[0]) / MAD_I + abs(xp[1] - x[1]) / MAD_E + (xp[2] != x[2])

def J(xp, lam):
    return lam * (P[leaf(*xp)] - Y_STAR) ** 2 + d(X, xp)

F = {   # tập ràng buộc: (I nhỏ nhất, I lớn nhất, E nhỏ nhất, E lớn nhất)
    "F0": (5, Fr(60), 0, 40),            # chỉ miền giá trị
    "F1": (5, Fr(60), 4, 40),            # + kinh nghiệm không giảm, không bỏ chứng chỉ
    "F2": (5, Fr(234, 10), 4, 5),        # + trong 12 tháng: E tăng tối đa 1, I tăng tối đa 30 %
}

for lam in (1, 2, 3, 5, 10):
    for fname, (i0, i1, e0, e1) in F.items():
        best, i = None, Fr(i0)
        while i <= i1:                  # vét cạn: I bước 0,5; E nguyên; C ∈ {0, 1}
            for e in range(e0, e1 + 1):
                for c in (0, 1):
                    v = J((i, e, c), lam)
                    if best is None or v < best[0]:
                        best = (v, (float(i), e, c))
            i += Fr(1, 2)
        ok = P[leaf(*best[1])] >= Fr(1, 2)
        print(f"λ={lam:<2} {fname}: x' = {best[1]}  J = {float(best[0]):.3f}  "
              f"{'hợp lệ' if ok else 'giữ nguyên x (không hợp lệ)'}")
