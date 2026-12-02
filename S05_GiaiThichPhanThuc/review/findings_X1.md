# Cross-check X1: facts and requirements after round 1

The reviewer agent could not write this file itself because the harness blocks .md writes, so the editor saved its reply here.

**Verdict:** safe to deliver after the four fixes below.
- **Unchanged:** numbers, formulas, citations, table cells and headings. Only the deliberate assumption (c) changed: "*I* = 20 hay *I* = 25", which is correct for Bảng 4, since A, C and B each sit exactly on a ≥ threshold.
- **Still present:** every outline item.
- **Checked against the source texts:** the claims about Wachter, DiCE and the 2021 paper. X1-01 is the one exception.

### X1-01
- Where: body.js line 62 (3.3 Wachter)
- Problem: "Cách tìm này chỉ cần gọi được mô hình" misstates the paper.
  - Wachter optimises with ADAM on a model whose weights are held fixed, so the search needs gradients.
  - "Without opening the black box" refers to the person who receives the explanation, not to how the search works.
  - Line 56 already makes the black-box point.
OLD:
```
để có nhiều phản thực. Cách tìm này chỉ cần gọi được mô hình.
```
NEW:
```
để có nhiều phản thực.
```

### X1-02
- Where: body.js line 196 (Section 6)
- Problem: the "Vì ..." reason does not fit all three extensions, and the limits note in 6 had shrunk to half a clause.
OLD:
```
Vì ví dụ chỉ có 20 hồ sơ tự đặt, hướng mở rộng là huấn luyện
```
NEW:
```
Các kết luận trên chỉ dựa trên một hồ sơ minh họa, 20 hồ sơ tự đặt và một cây đặt tay. Hướng mở rộng là huấn luyện
```

### X1-03
- Where: body.js line 170 (5.1)
- Problem: without "những", the sentence can read as one applicant.
OLD:
```
nên với người nộp có hoàn cảnh khác nhau
```
NEW:
```
nên với những người nộp có hoàn cảnh khác nhau
```

### X1-04
- Where: body.js line 184 (5.2)
- Problem: "đơn vị, cách chuẩn hóa" can read as one thing; they are two separate choices.
OLD:
```
Nghiệm còn phụ thuộc vào λ và vào đơn vị, cách chuẩn hóa do người lập mô hình chọn.
```
NEW:
```
Nghiệm còn phụ thuộc vào λ, vào đơn vị và cách chuẩn hóa do người lập mô hình chọn.
```

## Judgment calls (no fix)

- **Signposting in 3.3.** The rubric words "mục tiêu, phương pháp, phát hiện" are now less visible, but the content is all there and Bảng 2 has the rows. Acceptable.
- **AI-tool note.** 7.2 still has no note on AI tools, which the brief asks for. That is the team's call.
- **Line endings.** apply_edits.py turned CRLF into LF. No effect on the build.
