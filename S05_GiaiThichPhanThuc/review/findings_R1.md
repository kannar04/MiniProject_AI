# Findings R1: sections 1–3 (body.js lines 16–79)

The reviewer agent could not write this file itself because the harness blocks sub-agents from writing .md files, so the editor saved its reply here. Editor adjustments are marked "editor":
- R1-13: the last clause now matches the 2021 paper (unify_p.txt line 437: the top features "often cannot lead to changes in the model output on their own").
- R1-20: a colon instead of a third "tức".

### R1-01
- Where: body.js line 18 (1. Tóm tắt, first sentence)
- Pattern: A8 negative parallelism ("thay vì X, ta hỏi Y")
- Why: Section 2 makes the contrast properly, and "ta" breaks the "nhóm" voice.
OLD:
```
Báo cáo tìm hiểu lời giải thích phản thực: thay vì hỏi vì sao mô hình từ chối một hồ sơ, ta hỏi cần thay đổi điều gì để mô hình chấp nhận.
```
NEW:
```
Báo cáo tìm hiểu lời giải thích phản thực, loại giải thích cho biết cần thay đổi điều gì ở một hồ sơ bị từ chối để mô hình chấp nhận.
```

### R1-02
- Where: body.js line 18 (1. Tóm tắt, results)
- Pattern: A12 choppy same-shape sentences
- Why: four short parallel sentences become two of different length. Every number is kept.
OLD:
```
Có ba phương án đổi được dự đoán thành chấp nhận. Phương án gần nhất (A, khoảng cách 0,833) đòi giảm kinh nghiệm nên không làm được. Cấm giảm kinh nghiệm thì nghiệm là B: tăng thu nhập lên 25 triệu đồng (khoảng cách 1,167). Thêm giới hạn 12 tháng thì nghiệm là C: có chứng chỉ và thu nhập 20 triệu đồng (khoảng cách 1,333).
```
NEW:
```
Có ba phương án đổi được dự đoán thành chấp nhận, nhưng phương án gần nhất (A, khoảng cách 0,833) đòi giảm kinh nghiệm nên không làm được. Khi cấm giảm kinh nghiệm, nghiệm là B (tăng thu nhập lên 25 triệu đồng, khoảng cách 1,167); thêm giới hạn 12 tháng thì nghiệm là C (có chứng chỉ và thu nhập 20 triệu đồng, khoảng cách 1,333).
```

### R1-03
- Where: body.js line 23 (2. Giới thiệu, first sentence)
- Pattern: A8 setting up a point only to correct it
- Why: the outline asks only what the applicant wants to know. "No need to open the model" is Wachter's point and is made in 3.3.
OLD:
```
người nộp thường không cần biết cấu trúc bên trong của mô hình; họ muốn biết có thể cải thiện điều gì để lần sau được chấp nhận.
```
NEW:
```
người nộp thường muốn biết mình có thể cải thiện điều gì để lần sau được chấp nhận.
```

### R1-04
- Where: body.js line 23 (2. Giới thiệu, third sentence)
- Pattern: translated wording ("đòi một hồ sơ")
OLD:
```
hướng về tương lai và đòi một hồ sơ cụ thể khác
```
NEW:
```
hướng về tương lai và được trả lời bằng một hồ sơ cụ thể khác
```

### R1-05
- Where: body.js line 23 (2. Giới thiệu, last sentence)
- Pattern: A6 "quan trọng" (English "matters"); a clause as subject; "biết" three times
OLD:
```
Biết thu nhập quan trọng chưa cho biết phải tăng bao nhiêu, cũng chưa cho biết có con đường nào ngắn hơn.
```
NEW:
```
Biết thu nhập là lý do chính, người nộp vẫn chưa biết phải tăng bao nhiêu, hay có cách nào ngắn hơn không.
```

### R1-06
- Where: body.js line 24 (lead-in before CH1–CH3)
- Pattern: A14 bold label
OLD:
```
**Câu hỏi nghiên cứu.**
```
NEW:
```
Báo cáo nhằm trả lời ba câu hỏi nghiên cứu:
```

### R1-07
- Where: body.js line 25 (CH1)
- Pattern: English serial comma ", và"; "và ... và"
OLD:
```
được tìm như thế nào, và khác gì với LIME/SHAP và ví dụ nguyên mẫu?
```
NEW:
```
được tìm như thế nào và khác gì với LIME/SHAP hay ví dụ nguyên mẫu?
```

### R1-08
- Where: body.js line 26 (CH2)
- Pattern: serial comma; "bài toán tổng hợp" reads as "synthesis problem"
OLD:
```
Với một hồ sơ bị từ chối trong bài toán tổng hợp, có những phương án phản thực nào, và phương án nào vừa gần vừa khả thi?
```
NEW:
```
Với một hồ sơ minh họa bị từ chối, có những phương án phản thực nào và phương án nào vừa gần vừa khả thi?
```

### R1-09
- Where: body.js line 28 (2. Giới thiệu, scope and contribution)
- Pattern: A14 bold label; serial comma
- Why: "Về phạm vi" and "Đóng góp của báo cáo là" keep both outline items without the label.
OLD:
```
**Phạm vi và đóng góp.** Ví dụ dùng một cây quyết định nhỏ do nhóm đặt ngưỡng, ba đặc trưng, 20 hồ sơ tổng hợp và một hồ sơ minh họa; nhóm không dùng thông tin cá nhân thật. Báo cáo tổng hợp hai bài báo bằng lời của nhóm, giải đầy đủ một ví dụ số có mã kiểm tra (Phụ lục D), và so sánh nghiệm theo ba tập ràng buộc,
```
NEW:
```
Về phạm vi, ví dụ chỉ dùng một cây quyết định nhỏ do nhóm đặt ngưỡng, ba đặc trưng, 20 hồ sơ tổng hợp và một hồ sơ minh họa; nhóm không dùng thông tin cá nhân thật. Đóng góp của báo cáo là tổng hợp hai bài báo bằng lời của nhóm, giải đầy đủ một ví dụ số có mã kiểm tra (Phụ lục D) và so sánh nghiệm theo ba tập ràng buộc,
```

### R1-10
- Where: body.js line 33 (3.1, first two sentences)
- Pattern: A14 several bold terms in one sentence; translated "; nó mô tả ..."
OLD:
```
Gọi *f* là mô hình phân loại, *x* là **đầu vào gốc** (hồ sơ đang xét) và *y*^{*} là **kết quả mong muốn** (ở đây *y*^{*} = 1, chấp nhận). Một **phản thực** là một **đầu vào thay đổi** *x*′ sao cho *f*(*x*′) = *y*^{*}; nó mô tả một hồ sơ chưa tồn tại mà người nộp có thể trở thành.
```
NEW:
```
Gọi *f* là mô hình phân loại, *x* là đầu vào gốc (hồ sơ đang xét) và *y*^{*} là kết quả mong muốn (ở đây *y*^{*} = 1, chấp nhận). Một **phản thực** là một đầu vào thay đổi *x*′ sao cho *f*(*x*′) = *y*^{*}, tức một hồ sơ chưa có thật mà người nộp có thể đạt tới.
```

### R1-11
- Where: body.js line 33 (3.1, last sentence)
- Pattern: stiff nominal "việc tìm"
OLD:
```
Đề bài S05 viết việc tìm *x*′ thành bài toán tối ưu (1); các ký hiệu được định nghĩa cho ví dụ ở Mục 4.2.
```
NEW:
```
Theo đề bài S05, *x*′ được tìm bằng bài toán tối ưu (1); Mục 4.2 định nghĩa các ký hiệu cho ví dụ.
```

### R1-12
- Where: body.js line 39 (Bảng 1, row 2)
- Pattern: "ví dụ" used in two senses
OLD:
```
Ví dụ nguyên mẫu, ví dụ MMD-critic
```
NEW:
```
Ví dụ nguyên mẫu, chẳng hạn MMD-critic
```

### R1-13
- Where: body.js line 43 (3.1, after Bảng 1)
- Pattern: A3 vague "gắn với"; A14 two bold terms; run-on sentence
- Editor: the last clause now says "on their own" ("tự chúng"), as in the paper (unify_p.txt line 437).
OLD:
```
Ba cách này bổ sung cho nhau: theo Mothilal, Mahajan, Tan và Sharma (2021), phản thực gắn với **tính cần** (đặc trưng nào phải đổi thì kết quả mới đổi), còn LIME/SHAP gắn với **tính đủ**, và các đặc trưng xếp đầu theo LIME hay SHAP nhiều khi không đủ để đổi kết quả.
```
NEW:
```
Ba cách này bổ sung cho nhau. Theo Mothilal, Mahajan, Tan và Sharma (2021), phản thực xét tính cần (đặc trưng nào phải đổi thì kết quả mới đổi), còn LIME/SHAP xét tính đủ; các đặc trưng xếp đầu theo LIME hay SHAP nhiều khi tự chúng không đổi được kết quả.
```

### R1-14
- Where: body.js line 49 (3.2)
- Pattern: A11 "người nhận" for the applicant
OLD:
```
để người nhận chọn được phương án hợp với mình
```
NEW:
```
để người nộp chọn được phương án hợp với mình
```

### R1-15
- Where: body.js line 51 (3.2)
- Pattern: A11 "người nhận" for the applicant
OLD:
```
chỉ đổi những đặc trưng người nhận tác động được
```
NEW:
```
chỉ đổi những đặc trưng người nộp tác động được
```

### R1-16
- Where: body.js line 52 (3.2, why the smallest change is not enough)
- Pattern: A14 bold label; A12 four same-length sentences; "điểm" used in two senses
OLD:
```
**Vì sao thay đổi nhỏ nhất chưa đủ.** Điểm gần nhất có thể nằm ngoài vùng làm được (ở Mục 5, phương án gần nhất đòi giảm kinh nghiệm). “Gần” phụ thuộc vào đơn vị và trọng số người lập mô hình chọn. Cùng một thay đổi có chi phí khác nhau với mỗi người (Mothilal và cs., 2020). Điểm gần nhất thường nằm sát ranh giới,
```
NEW:
```
Chỉ tìm thay đổi nhỏ nhất là chưa đủ. Phương án gần nhất có thể đòi một thay đổi không làm được, như giảm kinh nghiệm ở Mục 5. “Gần” lại phụ thuộc vào đơn vị và trọng số người lập mô hình chọn, và cùng một thay đổi có chi phí khác nhau với mỗi người (Mothilal và cs., 2020). Phương án đó còn thường nằm sát ranh giới,
```

### R1-17
- Where: body.js line 56 (3.3 Wachter, aims)
- Pattern: A14 bold label; serial commas
- Why: Wachter's three aims are a real list, so they stay.
OLD:
```
**Mục tiêu.** Bài báo ra đời trong cuộc tranh luận về “quyền được giải thích” trong GDPR, quy định bảo vệ dữ liệu của Liên minh châu Âu. Các tác giả cho rằng giải thích không cần mở “hộp đen”, và nêu ba mục tiêu của lời giải thích: giúp người bị ảnh hưởng hiểu quyết định, cho họ căn cứ để phản đối, và cho biết
```
NEW:
```
Bài báo ra đời trong cuộc tranh luận về “quyền được giải thích” trong GDPR, quy định bảo vệ dữ liệu của Liên minh châu Âu. Các tác giả cho rằng giải thích không cần mở “hộp đen” và nêu ba mục tiêu của lời giải thích: giúp người bị ảnh hưởng hiểu quyết định, cho họ căn cứ để phản đối và cho biết
```

### R1-18
- Where: body.js line 57 (3.3 Wachter, method)
- Pattern: A14 bold label; sentence without a subject
OLD:
```
**Phương pháp.** Tìm “thế giới khả dĩ gần nhất”
```
NEW:
```
Phương pháp của bài là tìm “thế giới khả dĩ gần nhất”
```

### R1-19
- Where: body.js line 62 (3.3 Wachter, after (4))
- Pattern: A8 "X chứ không Y"; serial comma
OLD:
```
Bài dùng bộ tối ưu ADAM, chạy từ nhiều điểm khởi đầu ngẫu nhiên để có nhiều phản thực, và chỉ cần gọi được mô hình chứ không cần biết cấu trúc bên trong.
```
NEW:
```
Bài dùng bộ tối ưu ADAM và chạy từ nhiều điểm khởi đầu ngẫu nhiên để có nhiều phản thực. Cách tìm này chỉ cần gọi được mô hình.
```

### R1-20
- Where: body.js line 63 (3.3 Wachter, experiments)
- Pattern: A14 bold label; A2 tail with a "sự" nominal
- Editor: a colon instead of "tức", which was getting frequent.
OLD:
```
**Thí nghiệm và nhận định.** Trên dữ liệu LSAT với một mạng nơ-ron hai lớp ẩn 20 nơ-ron (941 trọng số), khi buộc biến chủng tộc chỉ nhận 0 hoặc 1, phản thực gợi ý sinh viên da đen “đổi chủng tộc”, lộ ra sự phụ thuộc vào một thuộc tính được pháp luật bảo vệ.
```
NEW:
```
Trong thí nghiệm trên dữ liệu LSAT với một mạng nơ-ron hai lớp ẩn 20 nơ-ron (941 trọng số), khi buộc biến chủng tộc chỉ nhận 0 hoặc 1, phản thực gợi ý sinh viên da đen “đổi chủng tộc”: quyết định phụ thuộc vào một thuộc tính được pháp luật bảo vệ.
```

### R1-21
- Where: body.js line 63 (3.3 Wachter, legal argument)
- Pattern: long two-part sentence joined by a semicolon
OLD:
```
Các tác giả lập luận rằng GDPR không có quyền được giải thích mang tính ràng buộc, nhưng phản thực hỗ trợ quyền phản đối quyết định; họ đề xuất
```
NEW:
```
Các tác giả lập luận rằng GDPR không có quyền được giải thích mang tính ràng buộc, nhưng phản thực hỗ trợ quyền phản đối quyết định. Họ đề xuất
```

### R1-22
- Where: body.js line 63 (3.3 Wachter, limits)
- Pattern: note-style run-in
OLD:
```
Giới hạn được nêu:
```
NEW:
```
Bài cũng nêu giới hạn:
```

### R1-23
- Where: body.js line 66 (3.3 DiCE, first sentence)
- Pattern: A14 bold label; A11 "người nhận"
OLD:
```
**Mục tiêu và phương pháp.** Một phản thực duy nhất có thể không dùng được với người nhận,
```
NEW:
```
Một phản thực duy nhất có thể không dùng được với người nộp,
```

### R1-24
- Where: body.js line 68 (3.3 DiCE, after (5))
- Pattern: semicolon chain
- Why: "bài dùng" shows that λ₁ and λ₂ are the paper's own settings.
OLD:
```
với yloss dạng hinge; khoảng cách chia cho MAD với đặc trưng liên tục và bằng 0 hoặc 1 với đặc trưng phân loại; độ đa dạng là det(*K*) với *K*_{ij} = 1/(1 + dist(*c*_{i}, *c*_{j})) (quá trình điểm xác định, DPP); λ_{1} = 0,5 và λ_{2} = 1.
```
NEW:
```
với yloss dạng hinge, khoảng cách chia cho MAD với đặc trưng liên tục và bằng 0 hoặc 1 với đặc trưng phân loại. Độ đa dạng là det(*K*) với *K*_{ij} = 1/(1 + dist(*c*_{i}, *c*_{j})), theo quá trình điểm xác định (DPP); bài dùng λ_{1} = 0,5 và λ_{2} = 1.
```

### R1-25
- Where: body.js line 69 (3.3 DiCE, findings)
- Pattern: A14 bold label
OLD:
```
**Phát hiện.** Trên bốn bộ dữ liệu (Bảng 2),
```
NEW:
```
Trên bốn bộ dữ liệu (Bảng 2),
```

### R1-26
- Where: body.js line 72 (Bảng 2, Wachter cell)
- Pattern: A3 vague "quan hệ với"
OLD:
```
quan hệ với GDPR
```
NEW:
```
đối chiếu với GDPR
```

### R1-27
- Where: body.js line 79 (3.3, separating the sources)
- Pattern: A14 bold label; semicolon
OLD:
```
**Phân biệt nguồn.** Mục 3.3 thuật lại phát hiện của các tác giả. Từ Mục 4, dữ liệu, cây quyết định, ràng buộc và mọi con số do nhóm tự xây dựng; nhóm chỉ mượn
```
NEW:
```
Mục 3.3 thuật lại phát hiện của các tác giả, còn từ Mục 4 trở đi, dữ liệu, cây quyết định, ràng buộc và mọi con số đều do nhóm tự xây dựng. Nhóm chỉ mượn
```

## Global notes (from the reviewer's reply, shortened)

1. **Terms.**
   - "người nộp" everywhere; "Người dùng" at line 68 is the DiCE tool user.
   - "người lập mô hình" and "người xây mô hình" should become one term.
   - "thay đổi nhỏ nhất" and "thay đổi ít nhất" should become one term.
2. **"điểm"** stands for the score *p*. Use "phương án" or "hồ sơ" for points where possible.
3. **Serial comma ", và"** remains at line 196 ("vào ràng buộc, và thử").
4. **Negative parallelisms.** Keep line 120 and CH2. Rewrite candidates are lines 182, 188 and 195.
5. **The repeated moral** should stay in the abstract and CH3 only. Also check lines 170 and 183.
6. **Line 169** is the choppy "Xếp theo" pattern.
7. **Bold.** The six criteria in 3.2 are a definition list, one bold each, so they stay.
8. **"Về ..." openers.** Don't use many.
9. **"tức"** is getting frequent. Don't add more.
10. **"ta"** at line 142 ("ta được Bảng 7") is the last one left.
11. **Line 43** needed an accuracy check against the 2021 paper. Done in R1-13.
