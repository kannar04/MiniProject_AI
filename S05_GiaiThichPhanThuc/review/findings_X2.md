# Cross-check X2: fresh read for AI patterns after round 1

The reviewer agent could not write this file itself because the harness blocks .md writes, so the editor saved its reply here.

**Editor decisions:**
- X2-05 is replaced by E2-01, because its NEW kept "cách tìm này chỉ cần gọi được mô hình", which X1-01 shows is wrong.
- X2-19 is skipped in favour of X1-02, because the outline asks for a short limits note in Section 6.
- All other entries are applied.

**Reader's verdict:** "Fairly human already. It reads like a careful student report rather than a generated one, because almost every paragraph carries specific numbers, named sources and the group's own worked example."

Still visible after the fixes:
- many "…, nên …" causal joins and the hedge "chỉ";
- the "claim: explanation" colon;
- one topic sentence per outline point in 5.3 (this comes from the outline).

### X2-01
- Where: body.js line 18 (Tóm tắt, last sentence)
- Pattern: A10 restated moral (also in 3.2 and CH3)
OLD:
```
Phương án thay đổi nhỏ nhất chưa chắc là lời khuyên dùng được.
```
NEW:
```
Nhóm chọn C làm lời khuyên chính, B làm hướng thứ hai.
```

### X2-02
- Where: body.js line 23 (Giới thiệu)
- Pattern: A12 mirrored sentences
OLD:
```
Câu hỏi “Cần thay đổi gì để được chấp nhận?” hướng về tương lai và được trả lời bằng một hồ sơ cụ thể khác, ví dụ
```
NEW:
```
Còn câu hỏi “Cần thay đổi gì để được chấp nhận?” hướng về tương lai, và câu trả lời là một hồ sơ cụ thể khác, chẳng hạn
```

### X2-03
- Where: body.js line 28 (scope)
- Pattern: a phrase repeated word for word from 5.2
OLD:
```
trong đó có một phương án đổi được dự đoán nhưng không hợp lý ngoài đời.
```
NEW:
```
trong đó có một phương án hợp lệ nhưng không khả thi.
```

### X2-04
- Where: body.js line 52 (3.2)
- Pattern: A10 formula closer; "Phương án đó" dangles
OLD:
```
như giảm kinh nghiệm ở Mục 5. “Gần” lại phụ thuộc vào đơn vị và trọng số người lập mô hình chọn, và cùng một thay đổi có chi phí khác nhau với mỗi người (Mothilal và cs., 2020). Phương án đó còn thường nằm sát ranh giới, nên mô hình chỉ cần cập nhật nhẹ là lời khuyên mất hiệu lực. Vì vậy cần thêm ràng buộc khả thi, tính thưa và nhiều phương án đa dạng.
```
NEW:
```
như giảm kinh nghiệm ở Mục 5, và thường nằm sát ranh giới, nên mô hình chỉ cần cập nhật nhẹ là lời khuyên mất hiệu lực. “Gần” lại phụ thuộc vào đơn vị và trọng số người lập mô hình chọn, và cùng một thay đổi có chi phí khác nhau với mỗi người (Mothilal và cs., 2020).
```

### X2-05 (not applied; see E2-01)
- Where: body.js line 62
- Pattern: A12 choppy sentences; subject mismatch ("Chia cho MAD ... ít bị ảnh hưởng")
- Its NEW kept the claim that X1-01 removes, so the editor wrote E2-01 instead.

### X2-06
- Where: body.js line 69 (DiCE results)
- Pattern: A2 superficial analysis tail
OLD:
```
Một số phản thực đề xuất đổi chủng tộc hay giới tính, làm lộ thiên lệch.
```
NEW:
```
Thiên lệch của mô hình lộ ra khi một số phản thực đề xuất đổi chủng tộc hay giới tính.
```

### X2-07
- Where: body.js line 79
- Pattern: clumsy join left from round 1
OLD:
```
còn từ Mục 4 trở đi, dữ liệu, cây quyết định, ràng buộc và mọi con số đều do nhóm tự xây dựng.
```
NEW:
```
còn dữ liệu, cây quyết định, ràng buộc và mọi con số từ Mục 4 trở đi đều do nhóm tự xây dựng.
```

### X2-08
- Where: body.js line 124
- Pattern: "tức là" density; scare quotes; repeats the sentence two lines earlier
OLD:
```
đổi chứng chỉ tốn 1 đơn vị, tức là lấy chứng chỉ “đắt” ngang tăng 6 triệu đồng thu nhập.
```
NEW:
```
đổi chứng chỉ tốn 1 đơn vị, ngang với tăng 6 triệu đồng thu nhập.
```

### X2-09
- Where: body.js line 125
- Pattern: semicolon join; "chứng chỉ chỉ" collision
OLD:
```
Kinh nghiệm và chứng chỉ chỉ đổi theo một chiều; trong bài toán thật, tuổi, giới tính hay nơi sinh phải được khóa.
```
NEW:
```
Kinh nghiệm và chứng chỉ đều chỉ đổi theo một chiều, còn trong bài toán thật thì tuổi, giới tính hay nơi sinh phải được khóa.
```

### X2-10
- Where: body.js line 169 (5.1)
- Pattern: the same moral repeated
OLD:
```
(C, B, A), đúng như cảnh báo ở Mục 3.2.
```
NEW:
```
(C, B, A).
```

### X2-11
- Where: body.js line 182 (5.2)
- Pattern: translated idiom ("nói về mô hình nhiều hơn là về người nộp")
OLD:
```
Mặt khác, A chỉ khai thác lỗi của lá L5 (3 hồ sơ), nên nó nói về mô hình nhiều hơn là về người nộp. Với người lập mô hình, A lại có ích vì chỉ ra nhánh cần sửa,
```
NEW:
```
Mặt khác, chính vì A chỉ khai thác lỗi của lá L5 (3 hồ sơ) nên nó lại có ích với người lập mô hình: A chỉ ra nhánh cần sửa,
```

### X2-12
- Where: body.js line 184 (5.2)
- Pattern: "tức … nên …" chain; mirrored "Nếu …" sentences
OLD:
```
nghiệm là giữ nguyên *x*, tức không có phản thực, nên Wachter và cs. tăng dần λ; khi λ trên 7,41, mọi tập đều cho C (Phụ lục C.2). Nếu bỏ MAD và cộng theo đơn vị gốc, A và C cùng có khoảng cách 3, B là 7. Nếu đo thu nhập bằng nghìn đồng, A và C là 2.001, B là 7.000; khi đó kinh nghiệm và chứng chỉ gần như mất trọng lượng.
```
NEW:
```
nghiệm là giữ nguyên *x* và không có phản thực nào, vì thế Wachter và cs. tăng dần λ; khi λ trên 7,41, mọi tập đều cho C (Phụ lục C.2). Nếu bỏ MAD và cộng theo đơn vị gốc, A và C cùng có khoảng cách 3, còn B là 7. Đo thu nhập bằng nghìn đồng thì A và C là 2.001, B là 7.000, và kinh nghiệm cùng chứng chỉ gần như mất trọng lượng.
```

### X2-13
- Where: body.js line 187 (5.3)
- Pattern: a "Về …" opener left in place of a removed label; a colon followed by a fragment list
OLD:
```
Về tính hữu ích và khả năng thực hiện, C là lời khuyên dùng được nhất: hai việc cụ thể làm được trong 12 tháng theo giả định, điểm của lá cao nhất.
```
NEW:
```
Xét tính hữu ích và khả năng thực hiện thì C là lời khuyên dùng được nhất, vì gồm hai việc cụ thể làm được trong 12 tháng theo giả định và có điểm của lá cao nhất.
```

### X2-14
- Where: body.js line 188 (5.3 ethics)
- Pattern: aphorism with a colon closer
OLD:
```
Cùng một chi phí trên giấy có thể là gánh nặng khác nhau: học chứng chỉ nặng hơn nhiều với người thu nhập thấp.
```
NEW:
```
Khoảng cách (7) tính chi phí như nhau cho mọi người, trong khi học chứng chỉ nặng hơn nhiều với người thu nhập thấp.
```

### X2-15
- Where: body.js line 189 (5.3 limits)
- Pattern: A12 run of colon and semicolon sentences
OLD:
```
Các con số chỉ đúng cho hồ sơ *x* và mô hình này: không thể suy ra rằng lấy chứng chỉ luôn là lời khuyên tốt nhất. Cách tìm theo lá chỉ dùng được cho cây nhỏ; mô hình phức tạp hơn cần tối ưu bằng gradient hoặc DiCE.
```
NEW:
```
Các con số chỉ đúng cho hồ sơ *x* và mô hình này, chưa đủ để kết luận rằng lấy chứng chỉ luôn là lời khuyên tốt nhất. Cách tìm theo lá chỉ hợp với cây nhỏ, còn mô hình phức tạp hơn cần tối ưu bằng gradient hoặc DiCE.
```

### X2-16
- Where: body.js line 193 (CH1)
- Pattern: A3 vague "bổ sung cho". CH1 asks how it differs and how it is found.
OLD:
```
để kết quả đổi, bổ sung cho LIME/SHAP và ví dụ nguyên mẫu. Wachter và cs. (2018) tìm phản thực mà không mở hộp đen;
```
NEW:
```
để kết quả đổi, còn LIME/SHAP chỉ ra đặc trưng đã góp phần vào kết quả và ví dụ nguyên mẫu đưa ra các hồ sơ điển hình giống nó. Wachter và cs. (2018) tìm phản thực bằng bài toán tối ưu (2) mà không mở hộp đen;
```

### X2-17
- Where: body.js line 194 (CH2)
- Pattern: translated passive
OLD:
```
B nên được đưa kèm như hướng thứ hai.
```
NEW:
```
Nên đưa kèm B làm hướng thứ hai.
```

### X2-18
- Where: body.js line 195 (CH3)
- Pattern: the answer echoes the question; "phi thực tế" where the report says "khả thi"
OLD:
```
Ràng buộc thực tế làm nghiệm thay đổi: không ràng buộc cho A (phi thực tế), cấm giảm kinh nghiệm cho B, thêm giới hạn 12 tháng cho C.
```
NEW:
```
Không ràng buộc thì nghiệm là A (không khả thi), cấm giảm kinh nghiệm thì nghiệm chuyển sang B, thêm giới hạn 12 tháng thì thành C.
```

### X2-19 (not applied; X1-02 kept instead)
- Where: body.js line 196
- Proposed dropping the limits clause because it repeats 5.3. The outline asks for a short limits note in 6, so X1-02's sentence stays.
