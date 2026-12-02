# Findings R3: sections 5–6, cover subtitle, 7.2 notes, Appendix C prose

The reviewer agent could not write this file itself because the harness blocks sub-agents from writing .md files, so the editor saved its reply here. Editor changes to that copy:
- "&gt;" was turned back into ">".
- Entries with two OLD/NEW pairs were split into a/b.
- R3-01 has an editor tweak, marked "editor".

Unchanged on purpose: the cover subtitle (its wording comes from the brief), build.js lines 62–64 and 81, Appendix C.1, the captions, the "Nguồn:" lines and the Bảng 8/9 cells.

### R3-01
- Where: body.js line 169 (5.1, paragraph after Bảng 8)
- Pattern: A12 choppy parallel sentences
- Why: four clipped "Xếp theo" sentences become two, with the main point first.
  - Editor: "ngược hẳn lại" became "ngược lại", because "hẳn" is a repeated tic.
OLD:
```
Cả ba phương án đều hợp lệ. Xếp theo độ gần: A, B, C. Xếp theo tính thưa: B đứng đầu (một đặc trưng). Xếp theo điểm của mô hình: C (0,80), B (0,75), A (0,67). Xếp theo tính khả thi: C, B, A. Thứ tự theo độ gần ngược hẳn thứ tự theo tính khả thi, đúng như cảnh báo ở Mục 3.2.
```
NEW:
```
Cả ba phương án đều hợp lệ. Xếp theo độ gần thì thứ tự là A, B, C, còn theo tính khả thi thì ngược lại (C, B, A), đúng như cảnh báo ở Mục 3.2. B thưa nhất vì chỉ đổi một đặc trưng; điểm của mô hình cao nhất ở C (0,80), rồi đến B (0,75) và A (0,67).
```

### R3-02a
- Where: body.js line 170 (5.1, Tính đa dạng)
- Pattern: A14 bold label
- Why: the topic moves into the first sentence.
OLD:
```
**Tính đa dạng.** Tập {B, C} đi theo hai hướng khác nhau (tăng mạnh thu nhập, hoặc lấy chứng chỉ).
```
NEW:
```
Tập {B, C} đa dạng vì đi theo hai hướng khác nhau: tăng mạnh thu nhập hoặc lấy chứng chỉ.
```

### R3-02b
- Where: body.js line 170 (5.1)
- Pattern: A10 one-line closing moral; A11 "những người" used for the applicant
- Why: the closing line joins the comparison it depends on.
OLD:
```
Tập {C, C2} với C2 = (21; 4; 1) chỉ cho det *K* = 0,265 (*d* = 0,167). Đưa {B, C} hữu ích hơn cho những người có hoàn cảnh khác nhau.
```
NEW:
```
Tập {C, C2} với C2 = (21; 4; 1) chỉ cho det *K* = 0,265 (*d* = 0,167), nên với người nộp có hoàn cảnh khác nhau, đưa {B, C} hữu ích hơn.
```

### R3-03
- Where: body.js line 182 (5.2, Khi không có ràng buộc)
- Pattern: A14 bold label plus a bold phrase; semicolon chain; A11 "người xây mô hình"
- Why: the three reasons become two sentences, and the modeller gets one name across the report.
OLD:
```
**Khi không có ràng buộc (*F*_{0}),** nghiệm là A với mọi λ từ 1,85 đến 6,86. A là phương án **đổi được dự đoán nhưng không hợp lý ngoài đời**: kinh nghiệm đã tích lũy không thể giảm; cách duy nhất để “đạt” A là khai sai hồ sơ; và A chỉ khai thác lỗi của lá L5 (3 hồ sơ), nên nó nói về mô hình nhiều hơn về người nộp. Với người xây mô hình, A lại có ích
```
NEW:
```
Khi không có ràng buộc (*F*_{0}), nghiệm là A với mọi λ từ 1,85 đến 6,86. A đổi được dự đoán nhưng không hợp lý ngoài đời: kinh nghiệm đã tích lũy không thể giảm, nên cách duy nhất để “đạt” A là khai sai hồ sơ. Mặt khác, A chỉ khai thác lỗi của lá L5 (3 hồ sơ), nên nó nói về mô hình nhiều hơn là về người nộp. Với người lập mô hình, A lại có ích
```

### R3-04
- Where: body.js line 183 (5.2, Khi thêm ràng buộc)
- Pattern: A14 bold label; semicolon chain; A10 aphoristic ending
- Why: the closing moral becomes the topic sentence.
OLD:
```
**Khi thêm ràng buộc,** với *F*_{1} vùng L5 bị loại, nghiệm chuyển sang B và *J* tăng từ 1,167 lên 1,354 (λ = 3); với *F*_{2}, B bị loại vì 25 > 23,4 và nghiệm là C (*J* = 1,453). Mỗi ràng buộc làm lời khuyên “đắt” hơn nhưng thực tế hơn.
```
NEW:
```
Mỗi ràng buộc làm lời khuyên “đắt” hơn nhưng thực tế hơn. Thêm *F*_{1} thì vùng L5 bị loại, nghiệm chuyển sang B và *J* tăng từ 1,167 lên 1,354 (λ = 3). Với *F*_{2}, B cũng bị loại vì 25 > 23,4 và nghiệm là C (*J* = 1,453).
```

### R3-05
- Where: body.js line 184 (5.2, Vai trò của λ và của chuẩn hóa)
- Pattern: A14 bold label; A10 closing moral that repeats 3.2; comma splice
- Why: the label and the moral become one topic sentence.
OLD:
```
**Vai trò của λ và của chuẩn hóa.** Khi λ nhỏ (dưới 1,85 với *F*_{0}, dưới 2,55 với *F*_{2}), nghiệm là giữ nguyên *x*, tức không có phản thực, nên Wachter và cs. tăng dần λ; khi λ trên 7,41, mọi tập đều cho C (Phụ lục C.2). Nếu bỏ MAD và cộng theo đơn vị gốc, A và C cùng có khoảng cách 3, B là 7; nếu đo thu nhập bằng nghìn đồng, A và C là 2.001, B là 7.000, kinh nghiệm và chứng chỉ gần như mất trọng lượng. “Gần nhất” vì vậy phụ thuộc vào lựa chọn của người lập mô hình.
```
NEW:
```
Nghiệm còn phụ thuộc vào λ và vào đơn vị, cách chuẩn hóa do người lập mô hình chọn. Khi λ nhỏ (dưới 1,85 với *F*_{0}, dưới 2,55 với *F*_{2}), nghiệm là giữ nguyên *x*, tức không có phản thực, nên Wachter và cs. tăng dần λ; khi λ trên 7,41, mọi tập đều cho C (Phụ lục C.2). Nếu bỏ MAD và cộng theo đơn vị gốc, A và C cùng có khoảng cách 3, B là 7. Nếu đo thu nhập bằng nghìn đồng, A và C là 2.001, B là 7.000, tức kinh nghiệm và chứng chỉ gần như mất trọng lượng.
```

### R3-06
- Where: body.js line 187 (5.3, Tính hữu ích và khả năng thực hiện)
- Pattern: A14 bold label; chain of three semicolons; subjectless ending
- Why: one "Về ..." opener keeps both outline terms. The "đưa cả B và C" point already appears in 5.1 and CH2.
OLD:
```
**Tính hữu ích và khả năng thực hiện.** C là lời khuyên dùng được nhất: hai việc cụ thể làm được trong 12 tháng theo giả định, điểm của lá cao nhất; nhưng lấy chứng chỉ tốn tiền và thời gian mà chi phí 1 trong khoảng cách không phản ánh hết. B đơn giản nhưng tăng 38,9 % thu nhập trong ngắn hạn là khó với đa số người; đưa cả B và C tốt hơn chỉ đưa một phương án. Trong thực tế các đặc trưng phụ thuộc nhau (có chứng chỉ có thể làm thu nhập tăng); Mahajan và cs. (2019) đề xuất dùng mô hình nhân quả cho việc này, còn ví dụ của nhóm bỏ qua (giả định a).
```
NEW:
```
Về tính hữu ích và khả năng thực hiện, C là lời khuyên dùng được nhất: hai việc cụ thể làm được trong 12 tháng theo giả định, điểm của lá cao nhất. Tuy vậy, chi phí 1 đơn vị trong khoảng cách chưa phản ánh hết tiền và thời gian để lấy chứng chỉ. B đơn giản nhưng tăng 38,9 % thu nhập trong ngắn hạn là khó với đa số người. Ví dụ của nhóm cũng bỏ qua việc các đặc trưng phụ thuộc nhau (giả định a), chẳng hạn có chứng chỉ thì thu nhập có thể tăng; Mahajan và cs. (2019) đề xuất dùng mô hình nhân quả cho trường hợp này.
```

### R3-07a
- Where: body.js line 188 (5.3, Rủi ro đạo đức)
- Pattern: A14 bold label
- Why: a plain topic sentence.
OLD:
```
**Rủi ro đạo đức.** Lời khuyên không phải cam kết:
```
NEW:
```
Rủi ro đạo đức trước hết nằm ở chỗ lời khuyên không phải cam kết:
```

### R3-07b
- Where: body.js line 188 (5.3)
- Pattern: a term mismatch with 3.3
- Why: both papers report "đổi chủng tộc" (lines 63 and 69), so "dân tộc" misreports them.
OLD:
```
đổi giới tính hay dân tộc như trong hai bài báo
```
NEW:
```
đổi chủng tộc hay giới tính như trong hai bài báo
```

### R3-08
- Where: body.js line 189 (5.3, Giới hạn)
- Pattern: A14 bold label; semicolon chain
- Why: the topic sentence echoes the outline. It says "hạn chế", so it does not clash with "giới hạn 30 %".
OLD:
```
**Giới hạn.** Dữ liệu chỉ có 20 hồ sơ tự đặt, điểm mỗi lá dựa trên 1 đến 5 hồ sơ; cây đặt tay, có lỗi cố ý ở L5; trọng số của chứng chỉ và giới hạn 30 % trong 12 tháng là giả định.
```
NEW:
```
Dữ liệu và mô hình đều có hạn chế: chỉ 20 hồ sơ tự đặt, điểm mỗi lá dựa trên 1 đến 5 hồ sơ, cây đặt tay có lỗi cố ý ở L5. Trọng số của chứng chỉ và giới hạn 30 % trong 12 tháng cũng là giả định.
```

### R3-09
- Where: body.js line 193 (6, CH1)
- Pattern: unclear pronoun "nó"
OLD:
```
Wachter và cs. (2018) tìm nó mà không mở hộp đen;
```
NEW:
```
Wachter và cs. (2018) tìm phản thực mà không mở hộp đen;
```

### R3-10
- Where: body.js line 194 (6, CH2)
- Pattern: run-on after a semicolon, where "; nên" reads as "so"
OLD:
```
theo giả định; nên đưa kèm B như hướng thứ hai.
```
NEW:
```
theo giả định. B nên được đưa kèm như hướng thứ hai.
```

### R3-11
- Where: body.js line 195 (6, CH3)
- Pattern: A10 aphoristic ending stated as a general rule
- Why: tie the claim to this profile, to avoid over-generalising.
OLD:
```
Phương án thay đổi ít nhất vì thế không phải lời khuyên tốt nhất.
```
NEW:
```
Ở hồ sơ này, phương án thay đổi ít nhất không phải lời khuyên tốt nhất.
```

### R3-12
- Where: body.js line 196 (6, Hướng mở rộng)
- Pattern: A14 bold label
- Why: R3-15 below supersedes this entry; it stays for the record.
OLD:
```
**Hướng mở rộng.** Huấn luyện mô hình trên tập dữ liệu tổng hợp lớn hơn
```
NEW:
```
Hướng mở rộng là huấn luyện mô hình trên tập dữ liệu tổng hợp lớn hơn
```

### R3-15
- Where: body.js line 196, applied after R3-12
- Pattern: none; this fills an outline gap. Mục 6 asks for a short limits note, and Section 6 had none.
OLD:
```
Hướng mở rộng là huấn luyện
```
NEW:
```
Vì ví dụ chỉ có 20 hồ sơ tự đặt, hướng mở rộng là huấn luyện
```

### R3-13
- Where: build.js line 65 (7.2)
- Pattern: imprecise wording (LSAT and the others are datasets)
OLD:
```
Các ví dụ về LSAT, Pima, Adult-Income, LendingClub, German-Credit và COMPAS là kết quả của các bài báo gốc, nhóm chỉ thuật lại.
```
NEW:
```
Các kết quả trên LSAT, Pima, Adult-Income, LendingClub, German-Credit và COMPAS là của các bài báo gốc; nhóm chỉ thuật lại.
```

### R3-14a
- Where: build.js line 101 (Phụ lục C.2)
- Pattern: translated-sounding lead-in
OLD:
```
Với λ = 3 ở trên, các hàm mục tiêu theo λ là:
```
NEW:
```
Viết các giá trị *J* ở Bảng 7 thành hàm của λ:
```

### R3-14b
- Where: build.js line 101 (Phụ lục C.2)
- Pattern: translated-sounding lead-in
OLD:
```
Giải từng cặp bằng nhau:
```
NEW:
```
Giao điểm của từng cặp:
```

## Global notes (from the reviewer's reply)

1. **Replacing labels can create a new tic.** Use "Về ..." once or twice at most, and don't open every former label paragraph with "X: ...".
2. **Semicolon chains** remain at lines 18, 28, 62, 63, 68, 79, 104, 124, 125 and 135. Semicolons in tuples such as (18; 4; 0) are fine.
3. **Terms:**
   - "người nhận" (lines 49, 51, 66) should become "người nộp". "Người dùng" at line 68 is the DiCE user, which is correct.
   - Use "chủng tộc" when reporting the papers.
4. **Negative parallelisms.** Keep "thay vì" (lines 18 and 120) and CH2's "không gần nhất ... nhưng". Line 62, "chứ không cần biết cấu trúc bên trong", repeats line 56.
5. **The thesis line** appears in the abstract, 3.2 and CH3. Add no more copies.
6. **Bold to keep:** "**C.1.**", "**C.2.**" and "**Kết quả chạy:**" are numbered subheads, not run-in labels.
7. **Content gap for the group:** 7.2 has no source note for AI tools, which the brief and the outline require. That is the team's call.
