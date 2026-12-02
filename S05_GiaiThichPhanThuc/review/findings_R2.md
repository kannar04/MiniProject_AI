# Findings R2: section 4 (body.js lines 81–156)

The reviewer agent could not write this file itself because the harness blocks sub-agents from writing .md files, so the editor saved its reply here. Two notes on that copy:
- "&lt;" in the agent's reply was turned back into "<".
- R2-05 and R2-07 carry editor adjustments, each marked "editor".

The "Bước 1–5" labels stay. The step texts, table cells, captions, source lines and figure note were read and left alone.

### R2-01
- Where: body.js line 84 (4.1, first paragraph)
- Pattern: A14 run-in label fragment; A7 plain "là"
- Why: a label followed by a fragment with no verb reads like lecture notes.
OLD:
```
Bối cảnh giả định: sàng lọc sơ bộ hồ sơ vay tín chấp.
```
NEW:
```
Bài toán giả định là sàng lọc sơ bộ hồ sơ vay tín chấp.
```

### R2-02
- Where: body.js line 92 (4.1, Mô hình)
- Pattern: A14 bold label; a semicolon joins unrelated clauses
- Why: the bold works only as a label, and "Ngưỡng do nhóm đặt;" is a stray fragment.
OLD:
```
**Mô hình** là một cây quyết định ba tầng (Bảng 4). Ngưỡng do nhóm đặt; điểm *p* của mỗi lá là tỷ lệ hồ sơ được chấp nhận trong số hồ sơ tổng hợp rơi vào lá.
```
NEW:
```
Mô hình là một cây quyết định ba tầng do nhóm đặt ngưỡng (Bảng 4). Điểm *p* của mỗi lá là tỷ lệ hồ sơ được chấp nhận trong số hồ sơ tổng hợp rơi vào lá đó.
```

### R2-03
- Where: body.js line 104 (4.1, Hồ sơ được chọn)
- Pattern: A14 bold label; colon fragment "Theo cây:"; A12 mirrored closing line
- Why: the label becomes a plain "là" sentence and the closing slogan becomes one plain sentence.
OLD:
```
**Hồ sơ được chọn:** *x* = (18; 4; 0), tức thu nhập 18 triệu đồng/tháng, 4 năm kinh nghiệm, chưa có chứng chỉ. Theo cây: *C* = 0 → *E* ≥ 4 → *I* < 25, hồ sơ rơi vào L4 với *p* = 0,25 < 0,5 nên bị từ chối. Đường đi này trả lời “Vì sao từ chối?”; phần sau trả lời “Cần thay đổi gì?”.
```
NEW:
```
Hồ sơ được chọn là *x* = (18; 4; 0), tức thu nhập 18 triệu đồng/tháng, 4 năm kinh nghiệm, chưa có chứng chỉ. Đi theo cây (*C* = 0 → *E* ≥ 4 → *I* < 25), hồ sơ rơi vào L4 với *p* = 0,25 < 0,5 nên bị từ chối. Đường đi này chỉ trả lời câu hỏi “Vì sao từ chối?”.
```

### R2-04
- Where: body.js line 120 (4.2, Hàm mất mát)
- Pattern: A14 bold label; A7 plain "là"
- Why: the label goes. The "thay vì" stays because choosing *p* over the 0/1 label is a real design point.
OLD:
```
**Hàm mất mát.** Nhóm dùng sai số bình phương trên điểm *p* như (2), thay vì trên nhãn 0/1, để phân biệt
```
NEW:
```
Hàm mất mát là sai số bình phương như (2), tính trên điểm *p* thay vì nhãn 0/1 để phân biệt
```

### R2-05
- Where: body.js line 122 (4.2, Khoảng cách)
- Pattern: A14 bold label
- Why: with the label gone, the bare imperative would have no subject.
  - Editor: "hai đặc trưng số" instead of "liên tục", because Bảng 3 gives *E* as a whole number.
OLD:
```
**Khoảng cách.** Áp dụng (3) cho hai đặc trưng liên tục và cộng chi phí đổi chứng chỉ:
```
NEW:
```
Khoảng cách tính theo (3) cho hai đặc trưng số, cộng thêm chi phí đổi chứng chỉ:
```

### R2-06
- Where: body.js line 124 (4.2, after equation (7))
- Pattern: semicolon chain; awkward "tức coi lấy"
- Why: splitting gives two readable sentences, and "coi lấy" reads like a translation.
OLD:
```
nên không chia được; nhóm dùng cách của Mothilal và cs. (2020) cho đặc trưng phân loại: đổi chứng chỉ tốn 1 đơn vị, tức coi lấy chứng chỉ “đắt” ngang tăng 6 triệu đồng thu nhập.
```
NEW:
```
nên không chia được. Nhóm dùng cách của Mothilal và cs. (2020) cho đặc trưng phân loại: đổi chứng chỉ tốn 1 đơn vị, tức là lấy chứng chỉ “đắt” ngang tăng 6 triệu đồng thu nhập.
```

### R2-07
- Where: body.js line 125 (4.2, Giả định và ràng buộc)
- Pattern: A14 bold label; A12 three short same-shape sentences
- Why: a plain lead-in replaces the label. The (a)(b)(c) letters stay because 5.3 cites "(giả định a)".
  - Editor: (c) now names both thresholds that are hit exactly (C at 20, B at 25) and says "đạt ngưỡng".
OLD:
```
**Giả định và ràng buộc.** (a) Các đặc trưng độc lập: đổi một đặc trưng không kéo theo đặc trưng khác. (b) Mô hình không đổi trong lúc người nộp thực hiện thay đổi. (c) Thu nhập đúng ngưỡng (*I* = 20) được tính là chấp nhận.
```
NEW:
```
Ví dụ có ba giả định: (a) các đặc trưng độc lập (đổi một đặc trưng không kéo theo đặc trưng khác); (b) mô hình không đổi trong lúc người nộp thực hiện thay đổi; (c) thu nhập bằng đúng ngưỡng (*I* = 20 hay *I* = 25) được tính là đạt ngưỡng.
```

### R2-08
- Where: body.js line 135 (4.3, Cách tìm)
- Pattern: A14 bold label; A11 "điểm" used for both the score and a point; repeated "bằng … bằng"
- Why: "chọn điểm nhỏ nhất" could be read as "smallest score".
OLD:
```
**Cách tìm.** Trong mỗi lá, *p* và loss không đổi, nên chỉ cần: (i) với mỗi lá, đưa từng đặc trưng tới giá trị gần *x* nhất thỏa điều kiện của lá và của *F* (khoảng cách (7) cộng riêng từng đặc trưng); (ii) tính *J* = λ·loss + *d* cho 6 điểm đó và chọn điểm nhỏ nhất. Nhóm kiểm tra lại bằng vét cạn lưới (thu nhập bước 0,5; 9.102 điểm với *F*_{0}, 8.214 với *F*_{1}, 148 với *F*_{2}) bằng mã ở Phụ lục D; kết quả trùng khớp.
```
NEW:
```
Trong mỗi lá, *p* và loss không đổi, nên chỉ cần hai bước: (i) với mỗi lá, đưa từng đặc trưng tới giá trị gần *x* nhất thỏa điều kiện của lá và của *F* (khoảng cách (7) cộng riêng từng đặc trưng); (ii) tính *J* = λ·loss + *d* cho 6 điểm đó và chọn điểm có *J* nhỏ nhất. Vét cạn trên lưới bằng mã ở Phụ lục D (thu nhập bước 0,5; 9.102 điểm với *F*_{0}, 8.214 với *F*_{1}, 148 với *F*_{2}) cho kết quả trùng khớp.
```

### R2-09
- Where: body.js line 136 (4.3, lead-in to Bước 1–5)
- Pattern: A14 bold label paragraph
- Why: a plain lead-in introduces the bold step labels, which stay.
OLD:
```
**Ví dụ giải đầy đủ (λ = 3), phương án C:**
```
NEW:
```
Phương án C được giải đầy đủ với λ = 3:
```

## Global notes (from the reviewer's reply)

1. **Bold run-in labels.** Sections 2, 3, 5 and 6 need the same treatment. That includes unbolded colon labels such as "Giới hạn được nêu:" on line 63.
2. **The moral "phương án thay đổi ít nhất chưa chắc là lời khuyên tốt nhất" is restated** on lines 18, 52, 169 and 195. Keep it in the Tóm tắt and CH3 only.
   - Other aphoristic closing lines: line 52 "Vì vậy cần thêm…", line 170 "Đưa {B, C} hữu ích hơn…", line 183 "Mỗi ràng buộc làm…", line 184 "“Gần nhất” vì vậy…". Line 188 echoes line 52.
3. **Line 169's "Xếp theo …" run** should be rewritten as varied prose.
4. **About 8 negative parallelisms** (lines 18, 62, 120, 182, 188, 194, 195). Keep 194 and 120, and rephrase the rest.
5. **Names for people and things:**
   - "người nhận" (lines 49, 51, 66) should become "người nộp".
   - "người xây mô hình" (line 182) should become "người lập mô hình".
   - Use "điểm *p*" for the score and "phương án" for a candidate.
6. **Semicolon chains** on lines 63, 182, 187, 188 and 189.
7. **Repeated words:**
   - "hẳn" appears 3 times (lines 69, 169, 195).
   - Scare-quoted words: “thưởng” (103), “đắt” (124, 183), “đạt” (182). Keep one “đắt” at most.
8. **Several bold terms in one sentence** on lines 33 and 43.
9. **Lines 122 and 124 call *I* and *E* "đặc trưng liên tục"**, but *E* is a whole number. Handled in R2-05.
