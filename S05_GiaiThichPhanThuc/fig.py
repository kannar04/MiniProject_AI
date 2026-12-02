"""Ve Hinh 1 (vung quyet dinh + phuong an phan thuc) thanh SVG trong HTML; chup PNG bang Chrome headless."""
import sys
sys.stdout.reconfigure(encoding="utf-8")

DATA = [
    ("H01", 20, 3, 1, 1), ("H02", 21, 5, 1, 0), ("H03", 29, 6, 1, 1), ("H04", 35, 6, 1, 1), ("H05", 38, 12, 1, 1),
    ("H06", 12, 2, 1, 0), ("H07", 16, 4, 1, 1), ("H08", 19, 5, 1, 0),
    ("H09", 25, 4, 0, 1), ("H10", 28, 6, 0, 1), ("H11", 33, 8, 0, 0), ("H12", 42, 10, 0, 1),
    ("H13", 13, 4, 0, 0), ("H14", 14, 5, 0, 0), ("H15", 17, 7, 0, 0), ("H16", 23, 9, 0, 1),
    ("H17", 21, 0, 0, 0), ("H18", 24, 1, 0, 1), ("H19", 27, 2, 0, 1),
    ("H20", 10, 1, 0, 0),
]

W, H = 1600, 760
PW, PH = 640, 520           # kich thuoc vung ve moi panel
OY = 90                     # le tren
PANELS = [(110, 0), (900, 1)]   # (le trai, C)
IMIN, IMAX, EMIN, EMAX = 5, 45, -0.5, 13

ACC = "#d9efd9"
REJ = "#f6dcdc"
FONT = "Times New Roman"


def X(ox, i):
    return ox + (i - IMIN) / (IMAX - IMIN) * PW


def Y(e):
    return OY + PH - (e - EMIN) / (EMAX - EMIN) * PH


def rect(ox, i0, i1, e0, e1, fill):
    x0, x1 = X(ox, max(i0, IMIN)), X(ox, min(i1, IMAX))
    y0, y1 = Y(min(e1, EMAX)), Y(max(e0, EMIN))
    return f'<rect x="{x0:.1f}" y="{y0:.1f}" width="{x1 - x0:.1f}" height="{y1 - y0:.1f}" fill="{fill}"/>'


def text(x, y, s, size=24, anchor="middle", weight="normal", fill="#000", style="normal"):
    return (f'<text x="{x:.1f}" y="{y:.1f}" font-family="{FONT}" font-size="{size}" text-anchor="{anchor}" '
            f'font-weight="{weight}" font-style="{style}" fill="{fill}">{s}</text>')


def arrow(x1, y1, x2, y2, color, dash=""):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" stroke-width="3"{d} '
            f'marker-end="url(#ah-{color[1:]})"/>')


out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',
       '<defs>']
for col in ("#c0392b", "#1f5fa8", "#1e7d32"):
    out.append(f'<marker id="ah-{col[1:]}" markerWidth="18" markerHeight="14" refX="16" refY="7" orient="auto" markerUnits="userSpaceOnUse">'
               f'<path d="M0,0 L18,7 L0,14 z" fill="{col}"/></marker>')
out.append('</defs><rect width="100%" height="100%" fill="#fff"/>')

for ox, c in PANELS:
    if c == 0:
        out += [rect(ox, IMIN, 20, EMIN, 3.5, REJ), rect(ox, 20, IMAX, EMIN, 3.5, ACC),
                rect(ox, IMIN, 25, 3.5, EMAX, REJ), rect(ox, 25, IMAX, 3.5, EMAX, ACC)]
        out += [text(X(ox, 12), Y(1.6), "L6 · từ chối", 22, fill="#8a2c2c"),
                text(X(ox, 36.5), Y(0.5), "L5 · chấp nhận (p = 0,67)", 22, fill="#1e5d28"),
                text(X(ox, 13), Y(11.6), "L4 · từ chối (p = 0,25)", 22, fill="#8a2c2c"),
                text(X(ox, 35), Y(11.6), "L3 · chấp nhận (p = 0,75)", 22, fill="#1e5d28")]
        title = "(a) Không có chứng chỉ (C = 0)"
    else:
        out += [rect(ox, IMIN, 20, EMIN, EMAX, REJ), rect(ox, 20, IMAX, EMIN, EMAX, ACC)]
        out += [text(X(ox, 12.5), Y(11.6), "L2 · từ chối (p = 0,33)", 22, fill="#8a2c2c"),
                text(X(ox, 32), Y(9.4), "L1 · chấp nhận (p = 0,80)", 22, fill="#1e5d28")]
        title = "(b) Có chứng chỉ (C = 1)"
    # khung, truc, luoi
    out.append(f'<rect x="{ox}" y="{OY}" width="{PW}" height="{PH}" fill="none" stroke="#444" stroke-width="1.5"/>')
    for i in range(5, 46, 5):
        out.append(f'<line x1="{X(ox, i):.1f}" y1="{OY + PH}" x2="{X(ox, i):.1f}" y2="{OY + PH + 8}" stroke="#444"/>')
        out.append(text(X(ox, i), OY + PH + 32, str(i), 22))
    for e in range(0, 13, 2):
        out.append(f'<line x1="{ox - 8}" y1="{Y(e):.1f}" x2="{ox}" y2="{Y(e):.1f}" stroke="#444"/>')
        out.append(text(ox - 14, Y(e) + 7, str(e), 22, anchor="end"))
    out.append(text(ox + PW / 2, OY + PH + 66, "Thu nhập I (triệu đồng/tháng)", 24))
    out.append(f'<text transform="translate({ox - 58},{OY + PH / 2}) rotate(-90)" font-family="{FONT}" font-size="24" '
               f'text-anchor="middle">Kinh nghiệm E (năm)</text>')
    out.append(text(ox + PW / 2, OY - 22, title, 26, weight="bold"))
    # du lieu tong hop
    for _, i, e, cc, y in DATA:
        if cc != c:
            continue
        px, py = X(ox, i), Y(e)
        if y:
            out.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="7" fill="none" stroke="#1e7d32" stroke-width="2.5"/>')
        else:
            out.append(f'<path d="M{px - 6:.1f},{py - 6:.1f} L{px + 6:.1f},{py + 6:.1f} M{px - 6:.1f},{py + 6:.1f} '
                       f'L{px + 6:.1f},{py - 6:.1f}" stroke="#8a2c2c" stroke-width="2.5"/>')

# Panel a: x, A, B, vung F2
ox = PANELS[0][0]
f2x0, f2x1, f2y0, f2y1 = X(ox, 5) + 3, X(ox, 23.4), Y(5.35), Y(3.65)
out.append(f'<rect x="{f2x0:.1f}" y="{f2y0:.1f}" width="{f2x1 - f2x0:.1f}" height="{f2y1 - f2y0:.1f}" fill="none" '
           f'stroke="#555" stroke-width="2" stroke-dasharray="7 5"/>')
out.append(text(X(ox, 23.4) - 4, f2y0 - 8, "vùng F₂ (12 tháng)", 20, anchor="end", fill="#333", style="italic"))
x0x, x0y = X(ox, 18), Y(4)
ax, ay = X(ox, 20), Y(3)
bx, by = X(ox, 25), Y(4)
out.append(arrow(x0x + 6, x0y + 5, ax - 9, ay - 6, "#c0392b", "8 5"))
out.append(arrow(x0x + 10, x0y, bx - 14, by, "#1f5fa8"))
out.append(f'<circle cx="{x0x:.1f}" cy="{x0y:.1f}" r="9" fill="#000"/>')
out.append(text(x0x - 14, x0y - 12, "x", 26, anchor="end", style="italic", weight="bold"))
out.append(f'<rect x="{ax - 8:.1f}" y="{ay - 8:.1f}" width="16" height="16" fill="#c0392b"/>')
out.append(text(ax + 4, ay + 36, "A", 26, weight="bold", fill="#c0392b"))
out.append(f'<polygon points="{bx:.1f},{by - 11:.1f} {bx + 11:.1f},{by:.1f} {bx:.1f},{by + 11:.1f} {bx - 11:.1f},{by:.1f}" fill="#1f5fa8"/>')
out.append(text(bx + 16, by - 12, "B", 26, anchor="start", weight="bold", fill="#1f5fa8"))

# Panel b: hinh chieu x, C
ox = PANELS[1][0]
x0x, x0y = X(ox, 18), Y(4)
cx, cy = X(ox, 20), Y(4)
out.append(f'<circle cx="{x0x:.1f}" cy="{x0y:.1f}" r="9" fill="#fff" stroke="#000" stroke-width="2.5"/>')
out.append(text(x0x - 14, x0y - 12, "x (nếu C = 1)", 22, anchor="end", style="italic"))
out.append(arrow(x0x + 10, x0y, cx - 13, cy, "#1e7d32"))
out.append(f'<polygon points="{cx:.1f},{cy - 12:.1f} {cx + 11:.1f},{cy + 8:.1f} {cx - 11:.1f},{cy + 8:.1f}" fill="#1e7d32"/>')
out.append(text(cx + 16, cy - 12, "C", 26, anchor="start", weight="bold", fill="#1e7d32"))

# chu giai
ly = H - 28
out.append(f'<circle cx="430" cy="{ly - 7}" r="7" fill="none" stroke="#1e7d32" stroke-width="2.5"/>')
out.append(text(445, ly, "hồ sơ tổng hợp được chấp nhận", 22, anchor="start"))
out.append(f'<path d="M785,{ly - 13} L797,{ly - 1} M785,{ly - 1} L797,{ly - 13}" stroke="#8a2c2c" stroke-width="2.5"/>')
out.append(text(808, ly, "hồ sơ tổng hợp bị từ chối", 22, anchor="start"))
out.append('</svg>')

svg = "\n".join(out)
html = f'<!doctype html><html><head><meta charset="utf-8"><style>html,body{{margin:0;padding:0;background:#fff}}</style></head><body>{svg}</body></html>'
open(sys.argv[1], "w", encoding="utf-8").write(html)
print("ok")
