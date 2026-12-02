const fs = require('fs');
const path = require('path');
const L = require('./lib');
const {
  d, FONT, P, B, H1, H2, H3, caption, source, table, mr, up, frac, sub, sup, sum, rb, sb, fn, limlow, EQ, image, code,
} = L;
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, Footer, PageNumber, PageBreak, MathRun,
} = d;

const C = AlignmentType.CENTER;
const Lft = AlignmentType.LEFT;
const pb = () => new Paragraph({ children: [new PageBreak()] });
const nt = (t) => new MathRun({ text: t, normalText: true });
const abs = (ch) => [mr('|'), ...ch, mr('|')];

// ================= TRANG BIA =================
const cover = [
  P('==TRƯỜNG ĐẠI HỌC KINH TẾ TP. HỒ CHÍ MINH (UEH)==', { align: C, run: { bold: true }, after: 0 }),
  P('==[Tên khoa / viện]==', { align: C, run: { bold: true }, after: 600 }),
  P('HỌC PHẦN: NHẬP MÔN TRÍ TUỆ NHÂN TẠO', { align: C, run: { bold: true, size: 28 }, after: 1000 }),
  P('BÁO CÁO SEMINAR', { align: C, run: { bold: true, size: 36 }, after: 120 }),
  P('Đề tài S05', { align: C, run: { size: 28 }, after: 240 }),
  P('GIẢI THÍCH PHẢN THỰC', { align: C, run: { bold: true, size: 40 }, after: 60 }),
  P('(COUNTERFACTUAL EXPLANATIONS)', { align: C, run: { bold: true, size: 30 }, after: 240 }),
  P('Cần thay đổi điều gì để dự đoán thay đổi: ví dụ sàng lọc hồ sơ vay với dữ liệu tổng hợp', { align: C, run: { italics: true, size: 28 }, after: 1000 }),
  P('Giảng viên hướng dẫn: ==[Họ tên giảng viên]==', { align: Lft, indent: { left: 1700 }, after: 60 }),
  P('Lớp học phần: ==[Mã lớp học phần]==', { align: Lft, indent: { left: 1700 }, after: 60 }),
  P('Nhóm: ==[Số nhóm]==', { align: Lft, indent: { left: 1700 }, after: 200 }),
  table(['STT', 'Họ và tên', 'MSSV', 'Phần phụ trách'], [
    ['1', 'Nguyễn Tuấn Khôi', '==[MSSV]==', '==[Điền phần phụ trách]=='],
    ['2', '==[Họ và tên]==', '==[MSSV]==', '==[Điền phần phụ trách]=='],
    ['3', '==[Họ và tên]==', '==[MSSV]==', '==[Điền phần phụ trách]=='],
  ], [700, 3000, 1900, 3000], { align: [C, Lft, C, Lft], size: 24 }),
  P('', { after: 1200 }),
  P('TP. Hồ Chí Minh, ==tháng … năm 2026==', { align: C, run: { italics: true } }),
];

// ================= NOI DUNG =================
const body = require('./body')();

// ================= TAI LIEU THAM KHAO + PHU LUC =================
const back = [];
const bk = (...xs) => back.push(...xs);
const ref = (s) => new Paragraph({
  alignment: AlignmentType.LEFT, indent: { left: 567, hanging: 567 }, spacing: { after: 100, line: 280 },
  children: L.runs(s),
});
bk(H1('7. Tài liệu tham khảo và phụ lục'));
bk(H2('7.1. Tài liệu tham khảo'));
bk(ref('Kim, B., Khanna, R., & Koyejo, O. (2016). Examples are not enough, learn to criticize! Criticism for interpretability. In *Advances in Neural Information Processing Systems 29 (NIPS 2016)*.'));
bk(ref('Lundberg, S. M., & Lee, S.-I. (2017). A unified approach to interpreting model predictions. In *Advances in Neural Information Processing Systems 30 (NIPS 2017)*.'));
bk(ref('Mahajan, D., Tan, C., & Sharma, A. (2019). *Preserving causal constraints in counterfactual explanations for machine learning classifiers* [Bài tại hội thảo CausalML, NeurIPS 2019]. arXiv. https://arxiv.org/abs/1912.03277'));
bk(ref('Microsoft Research. (n.d.). *DiCE: Diverse Counterfactual Explanations – Publications*. https://www.microsoft.com/en-us/research/project/dice/publications/'));
bk(ref('Mothilal, R. K., Mahajan, D., Tan, C., & Sharma, A. (2021). Towards unifying feature attribution and counterfactual explanations: Different means to the same end. In *Proceedings of the 2021 AAAI/ACM Conference on AI, Ethics, and Society (AIES ’21)*. ACM. https://doi.org/10.1145/3461702.3462597'));
bk(ref('Mothilal, R. K., Sharma, A., & Tan, C. (2020). Explaining machine learning classifiers through diverse counterfactual explanations. In *Proceedings of the 2020 Conference on Fairness, Accountability, and Transparency (FAT\\* ’20)*. ACM. https://doi.org/10.1145/3351095.3372850'));
bk(ref('Ribeiro, M. T., Singh, S., & Guestrin, C. (2016). “Why should I trust you?”: Explaining the predictions of any classifier. In *Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining* (pp. 1135–1144). https://doi.org/10.1145/2939672.2939778'));
bk(ref('Wachter, S., Mittelstadt, B., & Russell, C. (2018). Counterfactual explanations without opening the black box: Automated decisions and the GDPR. *Harvard Journal of Law & Technology, 31*(2), 841–887. Bản tiền ấn phẩm: https://arxiv.org/abs/1711.00399'));
bk(ref('Đề bài S05: *Giải thích phản thực (Counterfactual Explanations)*, học phần Nhập môn Trí tuệ nhân tạo.'));

bk(H2('7.2. Ghi nguồn hình, bảng, dữ liệu và phương trình'));
bk(B('Phương trình (1): đề bài S05. Phương trình (2), (3), (4): Wachter và cs. (2018). Phương trình (5) và chỉ số DPP: Mothilal và cs. (2020). Phương trình (6), (7): nhóm cụ thể hóa từ (1) và (3).'));
bk(B('Bảng 1, Bảng 2: nhóm tổng hợp từ các tài liệu ở Mục 7.1. Bảng 3 đến Bảng 9, Hình 1 và các bảng trong phụ lục: nhóm tự xây dựng và tự tính.'));
bk(B('Dữ liệu: 20 hồ sơ H01–H20 là dữ liệu tổng hợp do nhóm tự đặt ra (Phụ lục A), không lấy từ người thật hay bộ dữ liệu có sẵn.'));
bk(B('Các kết quả trên LSAT, Pima, Adult-Income, LendingClub, German-Credit và COMPAS là của các bài báo gốc; nhóm chỉ thuật lại.'));

bk(H2('7.3. Phụ lục'));
bk(H3('Phụ lục A. Dữ liệu tổng hợp'));
const DATA = [
  ['H01', 20, 3, 1, 1], ['H02', 21, 5, 1, 0], ['H03', 29, 6, 1, 1], ['H04', 35, 6, 1, 1], ['H05', 38, 12, 1, 1],
  ['H06', 12, 2, 1, 0], ['H07', 16, 4, 1, 1], ['H08', 19, 5, 1, 0],
  ['H09', 25, 4, 0, 1], ['H10', 28, 6, 0, 1], ['H11', 33, 8, 0, 0], ['H12', 42, 10, 0, 1],
  ['H13', 13, 4, 0, 0], ['H14', 14, 5, 0, 0], ['H15', 17, 7, 0, 0], ['H16', 23, 9, 0, 1],
  ['H17', 21, 0, 0, 0], ['H18', 24, 1, 0, 1], ['H19', 27, 2, 0, 1], ['H20', 10, 1, 0, 0],
];
const leafOf = (i, e, c) => (c === 1 ? (i >= 20 ? 'L1' : 'L2') : e >= 4 ? (i >= 25 ? 'L3' : 'L4') : (i >= 20 ? 'L5' : 'L6'));
bk(caption('Bảng A1. 20 hồ sơ tổng hợp'));
bk(table(['Mã', 'Thu nhập *I* (triệu đồng/tháng)', 'Kinh nghiệm *E* (năm)', 'Chứng chỉ *C*', 'Kết quả lịch sử', 'Lá của cây'],
  DATA.map(([m, i, e, c, y]) => [m, String(i), String(e), String(c), y ? 'Chấp nhận' : 'Từ chối', leafOf(i, e, c)]),
  [1100, 1900, 1700, 1300, 1700, 1371], { align: [C, C, C, C, C, C], size: 21 }));
bk(source('Nguồn: nhóm tự đặt ra; không có thông tin cá nhân thật.'));

bk(H3('Phụ lục B. Quy tắc mô hình'));
bk(...code([
  'NẾU C = 1:',
  '    NẾU I ≥ 20  → lá L1, p = 4/5 = 0,80 → CHẤP NHẬN',
  '    NGƯỢC LẠI   → lá L2, p = 1/3 = 0,33 → TỪ CHỐI',
  'NGƯỢC LẠI (C = 0):',
  '    NẾU E ≥ 4:',
  '        NẾU I ≥ 25  → lá L3, p = 3/4 = 0,75 → CHẤP NHẬN',
  '        NGƯỢC LẠI   → lá L4, p = 1/4 = 0,25 → TỪ CHỐI',
  '    NGƯỢC LẠI (E ≤ 3):',
  '        NẾU I ≥ 20  → lá L5, p = 2/3 = 0,67 → CHẤP NHẬN',
  '        NGƯỢC LẠI   → lá L6, p = 0/1 = 0,00 → TỪ CHỐI',
  'Quyết định: f(x) = 1 (chấp nhận) nếu p(x) ≥ 0,5; f(x) = 0 nếu ngược lại.',
]));

bk(H3('Phụ lục C. Phép tính chi tiết'));
bk(P('**C.1. Trung vị và MAD.** Thu nhập sắp xếp tăng dần: 10, 12, 13, 14, 16, 17, 19, 20, 21, 21, 23, 24, 25, 27, 28, 29, 33, 35, 38, 42. Với 20 giá trị, trung vị là trung bình của giá trị thứ 10 và 11: (21 + 23)/2 = 22. Độ lệch tuyệt đối so với 22, sắp xếp: 1, 1, 1, 2, 2, 3, 3, 5, 5, 6, 6, 7, 8, 9, 10, 11, 12, 13, 16, 20; trung vị (6 + 6)/2 = 6, vậy MAD_{I} = 6 triệu đồng/tháng.'));
bk(P('Kinh nghiệm sắp xếp: 0, 1, 1, 2, 2, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 8, 9, 10, 12; trung vị (5 + 5)/2 = 5. Độ lệch so với 5, sắp xếp: 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 7; trung vị (2 + 2)/2 = 2, vậy MAD_{E} = 2 năm. Chứng chỉ: 12 giá trị 0 và 8 giá trị 1, trung vị 0, độ lệch gồm 12 số 0 và 8 số 1, nên MAD_{C} = 0.'));
bk(P('**C.2. Ngưỡng λ.** Viết các giá trị *J* ở Bảng 7 thành hàm của λ: *J*(*x*) = 0,5625λ; *J*(A) = 0,111λ + 0,833; *J*(B) = 0,0625λ + 1,167; *J*(C) = 0,04λ + 1,333. Giao điểm của từng cặp: *x* và A tại λ = 1,846; *x* và B tại 2,333; *x* và C tại 2,552; A và B tại 6,857; A và C tại 7,031; B và C tại 7,407. Suy ra: với *F*_{0}, nghiệm là giữ *x* khi λ < 1,85, A khi 1,85 < λ < 6,86, B khi 6,86 < λ < 7,41, C khi λ > 7,41; với *F*_{1}, giữ *x* khi λ < 2,33, B khi 2,33 < λ < 7,41, C khi λ > 7,41; với *F*_{2}, giữ *x* khi λ < 2,55, C khi λ > 2,55. Các lá L2, L6 không bao giờ là nghiệm trong khoảng λ từ 0 đến 12 (kiểm tra bằng quét λ bước 0,01).'));

bk(H3('Phụ lục D. Mã nguồn kiểm tra (Python 3, chỉ dùng thư viện chuẩn)'));
const src = fs.readFileSync(path.join(__dirname, '..', 'kiem_tra.py'), 'utf8').replace(/\r/g, '').split('\n');
while (src.length && src[src.length - 1] === '') src.pop();
bk(...code(src));
bk(P('**Kết quả chạy:**', { before: 120, keepNext: true }));
const outp = fs.readFileSync(path.join(__dirname, '..', 'kiem_tra_out.txt'), 'utf8').replace(/\r/g, '').split('\n').filter((l) => l.length);
bk(...code(outp));

// ================= TAI LIEU =================
const pageProps = {
  page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1701, right: 1134, header: 567, footer: 567 } },
};
const footer = new Footer({
  children: [new Paragraph({ alignment: C, children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 22 })] })],
});

const doc = new Document({
  creator: 'Nguyễn Tuấn Khôi',
  lastModifiedBy: 'Nguyễn Tuấn Khôi',
  title: 'Báo cáo Seminar S05 – Giải thích phản thực',
  subject: 'Nhập môn Trí tuệ nhân tạo',
  description: '',
  styles: {
    default: { document: { run: { font: FONT, size: 26 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 30, bold: true, color: '000000' },
        paragraph: { alignment: C, spacing: { before: 240, after: 120 }, keepNext: true, keepLines: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 28, bold: true, color: '000000' },
        paragraph: { spacing: { before: 180, after: 80 }, keepNext: true, keepLines: true, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 26, bold: true, italics: true, color: '000000' },
        paragraph: { spacing: { before: 120, after: 60 }, keepNext: true, keepLines: true, outlineLevel: 2 } },
    ],
  },
  numbering: {
    config: [
      { reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 567, hanging: 283 } } } }] },
      { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 567, hanging: 283 } } } }] },
    ],
  },
  sections: [
    { properties: pageProps, children: cover },
    { properties: { ...pageProps, page: { ...pageProps.page, pageNumbers: { start: 1 } } }, footers: { default: footer },
      children: [...body, pb(), ...back] },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  const out = process.argv[2] || path.join(__dirname, 'out.docx');
  fs.writeFileSync(out, buf);
  console.log('wrote', out, buf.length);
});
