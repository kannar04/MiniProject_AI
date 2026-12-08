# Seminar S05 – Giải thích phản thực (Counterfactual Explanations): mã kiểm tra

Mã Python dùng để tính và kiểm tra ví dụ số trong báo cáo seminar S05, môn Nhập môn Trí tuệ nhân tạo (UEH). Dữ liệu là 20 hồ sơ vay tổng hợp H01–H20 do nhóm tự đặt, không có thông tin cá nhân thật.

## Các tệp

| Tệp | Nội dung | Phần tương ứng trong báo cáo |
|---|---|---|
| `kiem_tra.py` | Bản ngắn: cây quyết định, MAD, *p* của từng lá, vét cạn lưới với λ = 1, 2, 3, 5, 10 và ba tập ràng buộc F0, F1, F2 | Bảng 9, Phụ lục D |
| `cf_check.py` | Bản đầy đủ: liệt kê điểm gần *x* nhất trong từng lá, số điểm của lưới, chỉ số DPP, khoảng cách theo đơn vị gốc, các ngưỡng λ và quét λ từ 0 đến 12 bước 0,01 | Bảng 7, Bảng 9, Phụ lục C, các số về DPP và khoảng cách theo đơn vị gốc |
| `fig.py` | Vẽ Hình 1 thành tệp HTML (SVG) | Hình 1 |

## Cách chạy

Cần Python 3.7 trở lên. Chạy các lệnh trong thư mục `S05_GiaiThichPhanThuc`. Mã chỉ dùng thư viện chuẩn.

```
python -X utf8 kiem_tra.py
python -X utf8 cf_check.py
python fig.py hinh1.html
```

Trên Windows, tùy chọn `-X utf8` giúp in được ký tự λ và chữ tiếng Việt khi lưu kết quả ra tệp, ví dụ `python -X utf8 kiem_tra.py > kiem_tra_out.txt`. `fig.py` ghi ra tệp HTML; mở tệp đó bằng trình duyệt để xem hình.


## Ghi chú

- Thu nhập *I* tính bằng triệu đồng/tháng, kinh nghiệm *E* tính bằng năm, chứng chỉ *C* là 0 hoặc 1. Hồ sơ bị từ chối được chọn là *x* = (18; 4; 0).
- Chú thích trong `cf_check.py` và `fig.py` viết không dấu.
