# Editor entries, round 2 (applied after X1 and X2)

### E2-01
- Where: body.js line 62 (3.3 Wachter)
- Replaces X2-05 and X1-01. It takes X2's smoother wording and X1's correction: the claim that the search only needs to call the model is dropped.
OLD:
```
Chia cho MAD đưa các đặc trưng về cùng thang và ít bị ảnh hưởng bởi giá trị ngoại lai; chuẩn L1 cho nghiệm thưa. Bài dùng bộ tối ưu ADAM và chạy từ nhiều điểm khởi đầu ngẫu nhiên để có nhiều phản thực. Cách tìm này chỉ cần gọi được mô hình.
```
NEW:
```
Cách chuẩn hóa bằng MAD đưa các đặc trưng về cùng thang và ít bị giá trị ngoại lai chi phối, còn chuẩn L1 cho nghiệm thưa. Để có nhiều phản thực, bài chạy bộ tối ưu ADAM từ nhiều điểm khởi đầu ngẫu nhiên.
```

### E2-02
- Where: body.js line 196 (after X1-02)
- Takes the "rồi" from X2-19, because training the model comes before running DiCE.
OLD:
```
lớn hơn và chạy thư viện DiCE,
```
NEW:
```
lớn hơn rồi chạy thư viện DiCE,
```

### E2-03
- Where: body.js line 69 (3.3 DiCE)
- Fact fix flagged by X2. "Tốt không kém" undersold the result.
  - dice_p.txt line 1049: the 1-NN classifiers "obtain higher F1 score than the LIME classifier in most configurations".
  - dice_p.txt line 1041: the exception is LendingClub.
OLD:
```
xấp xỉ ranh giới quyết định cục bộ tốt không kém LIME (Adult-Income: F1 là 0,44 so với 0,19)
```
NEW:
```
xấp xỉ ranh giới quyết định cục bộ tốt hơn LIME trong đa số cấu hình, trừ LendingClub (Adult-Income: F1 là 0,44 so với 0,19)
```
