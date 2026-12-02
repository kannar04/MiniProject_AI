# Seminar S05 – Giải thích phản thực (Counterfactual Explanations): mã kiểm tra

Mã Python dùng để tính và kiểm tra ví dụ số trong báo cáo seminar S05, môn Nhập môn Trí tuệ nhân tạo (UEH). Dữ liệu là 20 hồ sơ vay tổng hợp H01–H20 do nhóm tự đặt, không có thông tin cá nhân thật.

## Các tệp

| Tệp | Nội dung | Phần tương ứng trong báo cáo |
|---|---|---|
| `kiem_tra.py` | Bản ngắn: cây quyết định, MAD, *p* của từng lá, vét cạn lưới với λ = 1, 2, 3, 5, 10 và ba tập ràng buộc F0, F1, F2 | Phụ lục D (in nguyên văn) |
| `kiem_tra_out.txt` | Kết quả chạy `kiem_tra.py` | Phụ lục D, phần "Kết quả chạy" |
| `cf_check.py` | Bản đầy đủ: liệt kê điểm gần *x* nhất trong từng lá, số điểm của lưới, chỉ số DPP, khoảng cách theo đơn vị gốc, các ngưỡng λ và quét λ từ 0 đến 12 bước 0,01 | Bảng 7, Bảng 9, Phụ lục C, các số về DPP và khoảng cách theo đơn vị gốc |
| `cf_check_out.txt` | Kết quả chạy `cf_check.py` | |
| `fig.py` | Vẽ Hình 1 thành tệp HTML (SVG) | Hình 1 |
| `hinh1.html`, `hinh1.png` | Hình 1 do `fig.py` vẽ; `hinh1.png` là ảnh chụp tệp HTML, dùng trong báo cáo | Hình 1 |
| `build/` | Mã dựng tệp Word của báo cáo bằng Node.js và thư viện `docx`: `body.js` là nội dung chính, `build.js` là trang bìa, tài liệu tham khảo và phụ lục, `lib.js` là các hàm định dạng, `topdf.ps1` xuất PDF bằng Microsoft Word | Toàn bộ báo cáo |
| `review/` | Rà soát ngôn ngữ ngày 22/11/2026 (các tệp viết bằng tiếng Anh): bảng kiểm `checklist.md`, các đề xuất sửa kèm lý do `findings_*.md`, nhật ký `CHANGELOG_review.md`, văn bản và mã trước và sau khi sửa, bản Word trước rà soát, hai công cụ `apply_edits.py` và `dump_text.py` | |

## Cách chạy

Cần Python 3.7 trở lên. Mã chỉ dùng thư viện chuẩn nên không phải cài thêm gói nào.

```
python -X utf8 kiem_tra.py
python -X utf8 cf_check.py
python fig.py hinh1.html
```

Trên Windows, tùy chọn `-X utf8` giúp in được ký tự λ và chữ tiếng Việt khi lưu kết quả ra tệp, ví dụ `python -X utf8 kiem_tra.py > kiem_tra_out.txt`. `fig.py` ghi ra tệp HTML; mở tệp đó bằng trình duyệt để xem hình.

## Dựng lại tệp Word

Cần Node.js 16 trở lên.

```
cd build
npm install
node build.js out.docx
```

`build.js` lấy `kiem_tra.py`, `kiem_tra_out.txt` và `hinh1.png` ở thư mục gốc, nên khi sửa các tệp này rồi dựng lại thì Phụ lục D và Hình 1 cũng đổi theo. Trong mã, chữ đặt giữa `==...==` sẽ được tô vàng trong tệp Word: đó là những chỗ nhóm còn phải điền. Ô MSSV của thành viên 1 cũng để trống như hai thành viên còn lại.

Xuất PDF (Windows, cần cài Microsoft Word; dùng đường dẫn đầy đủ):

```
powershell -ExecutionPolicy Bypass -File topdf.ps1 C:\duong\dan\out.docx C:\duong\dan\out.pdf
```

## Công cụ rà soát

```
python -X utf8 review/dump_text.py build/out.docx out.txt
python -X utf8 review/apply_edits.py --dry review/findings_R1.md
```

`dump_text.py` xuất chữ của một tệp Word ra văn bản thường, mỗi đoạn một dòng, để so sánh hai phiên bản. `apply_edits.py` áp dụng các cặp OLD/NEW trong tệp findings vào `build/body.js` và `build/build.js`; `--dry` chỉ chạy thử, không ghi tệp. Các đề xuất trong `review/` đã được áp dụng vào `build/`, nên chạy lại sẽ báo không tìm thấy OLD.

## Ghi chú

- Thu nhập *I* tính bằng triệu đồng/tháng, kinh nghiệm *E* tính bằng năm, chứng chỉ *C* là 0 hoặc 1. Hồ sơ bị từ chối được chọn là *x* = (18; 4; 0).
- Chú thích trong `cf_check.py` và `fig.py` viết không dấu.
