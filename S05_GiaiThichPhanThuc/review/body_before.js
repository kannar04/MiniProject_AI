// Noi dung chinh cua bao cao (Muc 1-6)
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { d, P, B, H1, H2, H3, caption, source, table, mr, up, frac, sub, sup, sum, rb, sb, fn, limlow, EQ, image } = L;
const { AlignmentType, MathRun } = d;
const C = AlignmentType.CENTER;
const Lft = AlignmentType.LEFT;
const nt = (t) => new MathRun({ text: t, normalText: true });
const abs = (ch) => [mr('|'), ...ch, mr('|')];

module.exports = function body() {
  const out = [];
  const add = (...xs) => out.push(...xs);

  // ---------- 1. Tom tat ----------
  add(H1('1. Tóm tắt'));
  add(P('Báo cáo tìm hiểu lời giải thích phản thực: thay vì hỏi vì sao mô hình từ chối một hồ sơ, ta hỏi cần thay đổi điều gì để mô hình chấp nhận. Phần lý thuyết tổng hợp bài báo của Wachter, Mittelstadt và Russell (2018) và đối chiếu với phương pháp DiCE của Mothilal, Sharma và Tan (2020). Phần minh họa do nhóm tự xây dựng: 20 hồ sơ vay tổng hợp với ba đặc trưng (thu nhập, số năm kinh nghiệm, chứng chỉ nghề nghiệp) và một cây quyết định ba tầng. Với hồ sơ bị từ chối *x* = (18 triệu đồng/tháng; 4 năm; chưa có chứng chỉ), nhóm giải bài toán min [λ·loss + *d*] theo từng lá của cây và kiểm tra lại bằng vét cạn. Có ba phương án đổi được dự đoán thành chấp nhận. Phương án gần nhất (A, khoảng cách 0,833) đòi giảm kinh nghiệm nên không làm được. Cấm giảm kinh nghiệm thì nghiệm là B: tăng thu nhập lên 25 triệu đồng (khoảng cách 1,167). Thêm giới hạn 12 tháng thì nghiệm là C: có chứng chỉ và thu nhập 20 triệu đồng (khoảng cách 1,333). Phương án thay đổi ít nhất chưa chắc là lời khuyên dùng được.'));
  add(P('**Từ khóa:** giải thích phản thực, AI có thể giải thích, tính khả thi, DiCE, cây quyết định.'));

  // ---------- 2. Gioi thieu ----------
  add(H1('2. Giới thiệu'));
  add(P('Khi một hồ sơ vay bị mô hình học máy từ chối, người nộp thường không cần biết cấu trúc bên trong của mô hình; họ muốn biết có thể cải thiện điều gì để lần sau được chấp nhận. Câu hỏi “Vì sao mô hình từ chối?” hướng về quá khứ và được trả lời bằng các đặc trưng đã góp phần vào kết quả, ví dụ “thu nhập thấp là lý do chính”. Câu hỏi “Cần thay đổi gì để được chấp nhận?” hướng về tương lai và đòi một hồ sơ cụ thể khác, ví dụ “nếu thu nhập là 25 triệu đồng thay vì 18 triệu đồng thì hồ sơ được chấp nhận”. Biết thu nhập quan trọng chưa cho biết phải tăng bao nhiêu, cũng chưa cho biết có con đường nào ngắn hơn.'));
  add(P('**Câu hỏi nghiên cứu.**', { keepNext: true, after: 40 }));
  add(B('**CH1:** Lời giải thích phản thực là gì, được tìm như thế nào, và khác gì với LIME/SHAP và ví dụ nguyên mẫu?'));
  add(B('**CH2:** Với một hồ sơ bị từ chối trong bài toán tổng hợp, có những phương án phản thực nào, và phương án nào vừa gần vừa khả thi?'));
  add(B('**CH3:** Các ràng buộc thực tế (kinh nghiệm không giảm, giới hạn thời gian) làm nghiệm thay đổi ra sao?'));
  add(P('**Phạm vi và đóng góp.** Ví dụ dùng một cây quyết định nhỏ do nhóm đặt ngưỡng, ba đặc trưng, 20 hồ sơ tổng hợp và một hồ sơ minh họa; nhóm không dùng thông tin cá nhân thật. Báo cáo tổng hợp hai bài báo bằng lời của nhóm, giải đầy đủ một ví dụ số có mã kiểm tra (Phụ lục D), và so sánh nghiệm theo ba tập ràng buộc, trong đó có một phương án đổi được dự đoán nhưng không hợp lý ngoài đời.', { before: 60 }));

  // ---------- 3. Co so ly thuyet ----------
  add(H1('3. Cơ sở lý thuyết và tổng quan bài báo'));
  add(H2('3.1. Khái niệm và các cách giải thích liên quan'));
  add(P('Gọi *f* là mô hình phân loại, *x* là **đầu vào gốc** (hồ sơ đang xét) và *y*^{*} là **kết quả mong muốn** (ở đây *y*^{*} = 1, chấp nhận). Một **phản thực** là một **đầu vào thay đổi** *x*′ sao cho *f*(*x*′) = *y*^{*}; nó mô tả một hồ sơ chưa tồn tại mà người nộp có thể trở thành. Ví dụ của Wachter và cs. (2018): “Bạn bị từ chối vì thu nhập năm là 30.000 bảng; nếu thu nhập là 45.000 bảng, bạn đã được cho vay.” Đề bài S05 viết việc tìm *x*′ thành bài toán tối ưu (1); các ký hiệu được định nghĩa cho ví dụ ở Mục 4.2.'));
  add(EQ([fn([limlow([up('min')], [mr('x′')])], [sb([mr('λ⋅'), up('loss'), rb([mr('f'), rb([mr('x′')]), mr(','), sup([mr('y')], [mr('*')])]), mr('+'), mr('d'), rb([mr('x,x′')])])]),
    nt('   với ràng buộc   '), mr('x′∈F')], 1));
  add(caption('Bảng 1. So sánh ba cách giải thích một quyết định'));
  add(table(['Cách giải thích', 'Câu hỏi trả lời', 'Kết quả đưa ra', 'Ví dụ câu trả lời'], [
    ['Quy gán đóng góp đặc trưng: LIME (Ribeiro và cs., 2016), SHAP (Lundberg & Lee, 2017)', 'Đặc trưng nào góp phần vào dự đoán, góp bao nhiêu?', 'Trọng số cho từng đặc trưng (từ mô hình tuyến tính xấp xỉ quanh *x*, hoặc giá trị Shapley)', '“Thu nhập kéo điểm xuống nhiều nhất.”'],
    ['Ví dụ nguyên mẫu, ví dụ MMD-critic (Kim và cs., 2016)', 'Hồ sơ này giống những hồ sơ điển hình nào?', 'Vài mẫu thật đại diện cho từng lớp', '“Hồ sơ của bạn giống nhóm hồ sơ bị từ chối điển hình này.”'],
    ['Phản thực (Wachter và cs., 2018)', 'Cần thay đổi gì, đến mức nào, để kết quả đổi?', 'Một hay nhiều hồ sơ *x*′ có *f*(*x*′) = *y*^{*}', '“Nếu thu nhập là 25 triệu đồng/tháng, hồ sơ được chấp nhận.”'],
  ], [2500, 2100, 2471, 2000]));
  add(source('Nguồn: nhóm tổng hợp từ các tài liệu được trích trong bảng.'));
  add(P('Ba cách này bổ sung cho nhau: theo Mothilal, Mahajan, Tan và Sharma (2021), phản thực gắn với **tính cần** (đặc trưng nào phải đổi thì kết quả mới đổi), còn LIME/SHAP gắn với **tính đủ**, và các đặc trưng xếp đầu theo LIME hay SHAP nhiều khi không đủ để đổi kết quả.'));

  add(H2('3.2. Tiêu chí đánh giá lời giải thích phản thực'));
  add(B('**Tính hợp lệ (validity):** *x*′ thật sự cho *f*(*x*′) = *y*^{*}.'));
  add(B('**Độ gần (proximity):** khoảng cách *d*(*x*, *x*′) nhỏ.'));
  add(B('**Tính thưa (sparsity):** ít đặc trưng bị đổi, nên lời khuyên dễ hiểu và dễ làm.'));
  add(B('**Tính đa dạng (diversity):** các phương án đi theo những hướng khác nhau để người nhận chọn được phương án hợp với mình.'));
  add(B('**Tính khả thi (feasibility):** *x*′ có thể tồn tại, đúng với dữ liệu và quan hệ nhân quả; ví dụ không thể có bằng cấp cao hơn mà tuổi không tăng (Mahajan và cs., 2019).'));
  add(B('**Khả năng thực hiện (actionability):** chỉ đổi những đặc trưng người nhận tác động được; tuổi, giới tính, dân tộc là bất biến.'));
  add(P('**Vì sao thay đổi nhỏ nhất chưa đủ.** Điểm gần nhất có thể nằm ngoài vùng làm được (ở Mục 5, phương án gần nhất đòi giảm kinh nghiệm). “Gần” phụ thuộc vào đơn vị và trọng số người lập mô hình chọn. Cùng một thay đổi có chi phí khác nhau với mỗi người (Mothilal và cs., 2020). Điểm gần nhất thường nằm sát ranh giới, nên mô hình chỉ cần cập nhật nhẹ là lời khuyên mất hiệu lực. Vì vậy cần thêm ràng buộc khả thi, tính thưa và nhiều phương án đa dạng.', { before: 60 }));

  add(H2('3.3. Tổng quan nghiên cứu'));
  add(H3('Wachter, Mittelstadt và Russell (2018)'));
  add(P('**Mục tiêu.** Bài báo ra đời trong cuộc tranh luận về “quyền được giải thích” trong GDPR, quy định bảo vệ dữ liệu của Liên minh châu Âu. Các tác giả cho rằng giải thích không cần mở “hộp đen”, và nêu ba mục tiêu của lời giải thích: giúp người bị ảnh hưởng hiểu quyết định, cho họ căn cứ để phản đối, và cho biết cần thay đổi gì để có kết quả mong muốn sau này.'));
  add(P('**Phương pháp.** Tìm “thế giới khả dĩ gần nhất” (closest possible world) trong đó kết quả khác đi, bằng bài toán', { keepNext: true }));
  add(EQ([fn([limlow([up('arg min')], [mr('x′')])], [fn([limlow([up('max')], [mr('λ')])], [mr('λ'), sup([rb([sub([mr('f')], [mr('w')]), rb([mr('x′')]), mr('−y′')])], [mr('2')]), mr('+'), mr('d'), rb([sub([mr('x')], [mr('i')]), mr(',x′')])])])], 2));
  add(P('với *f*_{w} là mô hình đã huấn luyện (trọng số *w* cố định), *x*_{i} là hồ sơ đang xét và *y*′ là kết quả mong muốn; λ được tăng dần tới khi *f*_{w}(*x*′) đủ gần *y*′. Khoảng cách là chuẩn L1 chia cho độ lệch tuyệt đối trung vị (MAD) của từng đặc trưng *k*, tính trên tập dữ liệu *P*:', { keepNext: true }));
  add(EQ([mr('d'), rb([sub([mr('x')], [mr('i')]), mr(',x′')]), mr('='), sum([frac(abs([sub([mr('x')], [mr('i,k')]), mr('−'), sub([mr('x′')], [mr('k')])]), [sub([up('MAD')], [mr('k')])])], [mr('k')])], 3));
  add(EQ([sub([up('MAD')], [mr('k')]), mr('='), fn([limlow([up('median')], [mr('j∈P')])], [rb(abs([sub([mr('X')], [mr('j,k')]), mr('−'), fn([limlow([up('median')], [mr('l∈P')])], [rb([sub([mr('X')], [mr('l,k')])])])]))])], 4));
  add(P('Chia cho MAD đưa các đặc trưng về cùng thang và ít bị ảnh hưởng bởi giá trị ngoại lai; chuẩn L1 cho nghiệm thưa. Bài dùng bộ tối ưu ADAM, chạy từ nhiều điểm khởi đầu ngẫu nhiên để có nhiều phản thực, và chỉ cần gọi được mô hình chứ không cần biết cấu trúc bên trong.'));
  add(P('**Thí nghiệm và nhận định.** Trên dữ liệu LSAT với một mạng nơ-ron hai lớp ẩn 20 nơ-ron (941 trọng số), khi buộc biến chủng tộc chỉ nhận 0 hoặc 1, phản thực gợi ý sinh viên da đen “đổi chủng tộc”, lộ ra sự phụ thuộc vào một thuộc tính được pháp luật bảo vệ. Trên dữ liệu tiểu đường Pima, phản thực chỉ đổi một hoặc hai biến (ví dụ nồng độ insulin). Các tác giả lập luận rằng GDPR không có quyền được giải thích mang tính ràng buộc, nhưng phản thực hỗ trợ quyền phản đối quyết định; họ đề xuất **phản thực vô điều kiện**, cung cấp khi được yêu cầu cho cả quyết định thuận lẫn bất lợi. Giới hạn được nêu: phản thực không mô tả toàn bộ hệ thống, không chứng minh mô hình công bằng, và các biến phụ thuộc nhau (thu nhập tăng do đổi nghề) có thể làm lời khuyên kém giá trị.'));

  add(H3('Mothilal, Sharma và Tan (2020): DiCE'));
  add(P('**Mục tiêu và phương pháp.** Một phản thực duy nhất có thể không dùng được với người nhận, nên DiCE tối ưu cùng lúc *k* phản thực vừa gần vừa đa dạng:', { keepNext: true }));
  add(EQ([fn([limlow([up('arg min')], [sub([mr('c')], [mr('1')]), mr(',…,'), sub([mr('c')], [mr('k')])])], [frac([sub([mr('λ')], [mr('1')])], [mr('k')]), sum([up('yloss'), rb([mr('f'), rb([sub([mr('c')], [mr('i')])]), mr(',y')])], [mr('i=1')], [mr('k')]), mr('+'), frac([mr('1')], [mr('k')]), sum([up('dist'), rb([sub([mr('c')], [mr('i')]), mr(',x')])], [mr('i=1')], [mr('k')]), mr('−'), sub([mr('λ')], [mr('2')]), fn([up('det')], [rb([mr('K')])])])], 5));
  add(P('với yloss dạng hinge; khoảng cách chia cho MAD với đặc trưng liên tục và bằng 0 hoặc 1 với đặc trưng phân loại; độ đa dạng là det(*K*) với *K*_{ij} = 1/(1 + dist(*c*_{i}, *c*_{j})) (quá trình điểm xác định, DPP); λ_{1} = 0,5 và λ_{2} = 1. Người dùng có thể khóa đặc trưng và giới hạn khoảng giá trị; sau tối ưu có bước làm thưa.'));
  add(P('**Phát hiện.** Trên bốn bộ dữ liệu (Bảng 2), DiCE cho gần 100 % phản thực hợp lệ và độ đa dạng cao hơn hẳn các phương pháp cơ sở (tới mười một lần trên LendingClub), đổi lại các phương án nằm xa *x* hơn. Một mô hình 1-NN học từ các phản thực xấp xỉ ranh giới quyết định cục bộ tốt không kém LIME (Adult-Income: F1 là 0,44 so với 0,19). Một số phản thực đề xuất đổi chủng tộc hay giới tính, làm lộ thiên lệch. Khi lọc theo ràng buộc nhân quả (học vấn tăng thì tuổi tăng; học vấn không giảm), hơn một phần ba phản thực có đổi học vấn bị loại.'));
  add(caption('Bảng 2. Đối chiếu hai bài báo'));
  add(table(['Tiêu chí', 'Wachter và cs. (2018)', 'Mothilal và cs. (2020)'], [
    ['Mục tiêu', 'Giải thích quyết định mà không mở hộp đen; quan hệ với GDPR', 'Sinh và đánh giá một tập phản thực đa dạng, khả thi'],
    ['Hàm mục tiêu', 'λ(*f*(*x*′) − *y*′)^{2} + *d*; một phương án mỗi lần tối ưu', 'Hinge + khoảng cách − λ_{2}·det(*K*); *k* phương án cùng lúc'],
    ['Tính khả thi', 'Chưa xử lý trực tiếp; nêu thành giới hạn', 'Khóa đặc trưng, giới hạn khoảng, lọc nhân quả'],
    ['Dữ liệu thử', 'LSAT, Pima', 'Adult-Income, LendingClub, German-Credit, COMPAS'],
    ['Đóng góp', 'Phản thực vô điều kiện; phân tích pháp lý', 'Thư viện DiCE; chỉ số hợp lệ, gần, thưa, đa dạng'],
  ], [1700, 3685, 3686]));
  add(source('Nguồn: nhóm tổng hợp từ Wachter và cs. (2018) và Mothilal và cs. (2020).'));
  add(P('**Phân biệt nguồn.** Mục 3.3 thuật lại phát hiện của các tác giả. Từ Mục 4, dữ liệu, cây quyết định, ràng buộc và mọi con số do nhóm tự xây dựng; nhóm chỉ mượn dạng hàm mục tiêu (đề S05; Wachter và cs.), cách chuẩn hóa bằng MAD (Wachter và cs.), cách tính khoảng cách cho đặc trưng nhị phân và chỉ số DPP (Mothilal và cs.).'));

  // ---------- 4. Phuong phap ----------
  add(H1('4. Phương pháp và ví dụ tính toán'));
  add(H2('4.1. Thiết kế bài toán sàng lọc hồ sơ'));
  add(P('Bối cảnh giả định: sàng lọc sơ bộ hồ sơ vay tín chấp. Nhóm tự đặt ra 20 hồ sơ H01–H20 (Phụ lục A), trong đó 11 hồ sơ được chấp nhận; mỗi hồ sơ có ba đặc trưng (Bảng 3).'));
  add(caption('Bảng 3. Đặc trưng của hồ sơ'));
  add(table(['Ký hiệu', 'Đặc trưng', 'Đơn vị', 'Miền giá trị', 'Thay đổi được?'], [
    ['*I*', 'Thu nhập hằng tháng', 'triệu đồng/tháng', 'số thực trong [5; 60]', 'Có, cả hai chiều, nhưng chậm'],
    ['*E*', 'Số năm kinh nghiệm', 'năm', 'số nguyên trong [0; 40]', 'Chỉ tăng, tối đa 1 năm mỗi năm'],
    ['*C*', 'Chứng chỉ nghề nghiệp', 'không đơn vị', '{0 = chưa có; 1 = có}', 'Chỉ 0 → 1'],
  ], [900, 2200, 1600, 2300, 2071], { align: [C, Lft, C, C, Lft] }));
  add(source('Nguồn: nhóm tự xây dựng.'));
  add(P('**Mô hình** là một cây quyết định ba tầng (Bảng 4). Ngưỡng do nhóm đặt; điểm *p* của mỗi lá là tỷ lệ hồ sơ được chấp nhận trong số hồ sơ tổng hợp rơi vào lá. Mô hình chấp nhận (*f* = 1) khi *p* ≥ 0,5 và từ chối (*f* = 0) khi ngược lại.'));
  add(caption('Bảng 4. Quy tắc của cây quyết định'));
  add(table(['Lá', 'Điều kiện', 'Chấp nhận / tổng số hồ sơ', '*p*', 'Dự đoán'], [
    ['L1', '*C* = 1 và *I* ≥ 20', '4/5', '0,80', 'Chấp nhận'],
    ['L2', '*C* = 1 và *I* < 20', '1/3', '0,33', 'Từ chối'],
    ['L3', '*C* = 0, *E* ≥ 4 và *I* ≥ 25', '3/4', '0,75', 'Chấp nhận'],
    ['L4', '*C* = 0, *E* ≥ 4 và *I* < 25', '1/4', '0,25', 'Từ chối'],
    ['L5', '*C* = 0, *E* ≤ 3 và *I* ≥ 20', '2/3', '0,67', 'Chấp nhận'],
    ['L6', '*C* = 0, *E* ≤ 3 và *I* < 20', '0/1', '0,00', 'Từ chối'],
  ], [900, 3300, 2071, 1200, 1600], { align: [C, Lft, C, C, C] }));
  add(source('Nguồn: nhóm tự xây dựng; *p* tính từ dữ liệu ở Phụ lục A.'));
  add(P('Lá L5 là điểm yếu nhóm cố ý giữ lại: chưa có chứng chỉ mà ít kinh nghiệm (≤ 3 năm) chỉ cần 20 triệu đồng, trong khi có từ 4 năm kinh nghiệm lại cần 25 triệu đồng. Nhánh “thưởng” cho ít kinh nghiệm này chỉ dựa trên 3 hồ sơ, kiểu lỗi hay gặp khi cây học từ dữ liệu nhỏ.'));
  add(P('**Hồ sơ được chọn:** *x* = (18; 4; 0), tức thu nhập 18 triệu đồng/tháng, 4 năm kinh nghiệm, chưa có chứng chỉ. Theo cây: *C* = 0 → *E* ≥ 4 → *I* < 25, hồ sơ rơi vào L4 với *p* = 0,25 < 0,5 nên bị từ chối. Đường đi này trả lời “Vì sao từ chối?”; phần sau trả lời “Cần thay đổi gì?”.'));

  add(H2('4.2. Phát biểu bài toán tối ưu và ràng buộc'));
  add(P('Bảng 5 định nghĩa các ký hiệu của bài toán (1) cho ví dụ.'));
  add(caption('Bảng 5. Ký hiệu của bài toán (1) trong ví dụ'));
  add(table(['Ký hiệu', 'Ý nghĩa', 'Đơn vị / miền', 'Trong ví dụ'], [
    ['*x* = (*I*, *E*, *C*)', 'Hồ sơ gốc', '(triệu đồng/tháng; năm; {0, 1})', '(18; 4; 0)'],
    ['*x*′ = (*I*′, *E*′, *C*′)', 'Hồ sơ phản thực, biến cần tìm', 'như *x*', '–'],
    ['*f*, *p*(*x*′)', 'Cây ở Bảng 4 và điểm của lá chứa *x*′; *f* = 1 khi *p* ≥ 0,5', '*f* ∈ {0, 1}; *p* ∈ [0; 1]', '*f*(*x*) = 0; *p*(*x*) = 0,25'],
    ['*y*^{*}', 'Kết quả mong muốn', '{0, 1}', '1 (chấp nhận)'],
    ['loss', 'Sai lệch giữa điểm và kết quả mong muốn, công thức (6)', '[0; 1], không đơn vị', '0,5625 tại *x*'],
    ['*d*', 'Khoảng cách L1 chuẩn hóa, công thức (7)', '≥ 0, không đơn vị', '0 tại *x*'],
    ['λ', 'Trọng số giữa “đổi được kết quả” và “thay đổi ít”', 'λ > 0', '3 (xét thêm 1 đến 10)'],
    ['*F*', 'Tập hồ sơ được phép (ràng buộc)', 'Bảng 6', '*F*_{0}, *F*_{1}, *F*_{2}'],
  ], [1800, 3500, 2171, 1600]));
  add(source('Nguồn: nhóm tự xây dựng theo đề S05 và Wachter và cs. (2018).'));
  add(P('**Hàm mất mát.** Nhóm dùng sai số bình phương trên điểm *p* như (2), thay vì trên nhãn 0/1, để phân biệt lá chắc chắn (*p* = 0,80) với lá sát ngưỡng (*p* = 0,67):', { keepNext: true }));
  add(EQ([up('loss'), rb([mr('f'), rb([mr('x′')]), mr(','), sup([mr('y')], [mr('*')])]), mr('='), sup([rb([mr('p'), rb([mr('x′')]), mr('−'), sup([mr('y')], [mr('*')])])], [mr('2')])], 6));
  add(P('**Khoảng cách.** Áp dụng (3) cho hai đặc trưng liên tục và cộng chi phí đổi chứng chỉ:', { keepNext: true }));
  add(EQ([mr('d'), rb([mr('x,x′')]), mr('='), frac(abs([mr('I′−I')]), [sub([up('MAD')], [mr('I')])]), mr('+'), frac(abs([mr('E′−E')]), [sub([up('MAD')], [mr('E')])]), mr('+'), up('1'), sb([mr('C′≠C')])], 7));
  add(P('với MAD_{I} = 6 triệu đồng/tháng và MAD_{E} = 2 năm tính theo (4) (Phụ lục C.1); 1[·] bằng 1 khi điều kiện đúng và 0 khi sai. Như vậy tăng 6 triệu đồng hay thêm 2 năm kinh nghiệm đều tính là 1 đơn vị. Chứng chỉ có MAD bằng 0 (12/20 hồ sơ có *C* = 0) nên không chia được; nhóm dùng cách của Mothilal và cs. (2020) cho đặc trưng phân loại: đổi chứng chỉ tốn 1 đơn vị, tức coi lấy chứng chỉ “đắt” ngang tăng 6 triệu đồng thu nhập.'));
  add(P('**Giả định và ràng buộc.** (a) Các đặc trưng độc lập: đổi một đặc trưng không kéo theo đặc trưng khác. (b) Mô hình không đổi trong lúc người nộp thực hiện thay đổi. (c) Thu nhập đúng ngưỡng (*I* = 20) được tính là chấp nhận. Kinh nghiệm và chứng chỉ chỉ đổi theo một chiều; trong bài toán thật, tuổi, giới tính hay nơi sinh phải được khóa. Bảng 6 nêu ba tập ràng buộc được so sánh.'));
  add(caption('Bảng 6. Ba tập ràng buộc được so sánh'));
  add(table(['Tập', 'Ràng buộc', 'Ý nghĩa'], [
    ['*F*_{0}', '5 ≤ *I*′ ≤ 60; *E*′ ∈ {0, …, 40}; *C*′ ∈ {0, 1}', 'Chỉ miền giá trị, như bài toán gốc của Wachter và cs.'],
    ['*F*_{1}', '*F*_{0} và *E*′ ≥ *E* = 4; *C*′ ≥ *C*', 'Kinh nghiệm không giảm, chứng chỉ không mất'],
    ['*F*_{2}', '*F*_{1} và *E*′ ≤ *E* + 1 = 5; *I*′ ≤ 1,3·*I* = 23,4; lấy được chứng chỉ trong 12 tháng', 'Những gì làm được trong 12 tháng (giả định: thu nhập tăng tối đa 30 %)'],
  ], [900, 4400, 3771], { align: [C, Lft, Lft] }));
  add(source('Nguồn: nhóm tự xây dựng.'));

  add(H2('4.3. Tìm các phương án phản thực'));
  add(P('**Cách tìm.** Trong mỗi lá, *p* và loss không đổi, nên chỉ cần: (i) với mỗi lá, đưa từng đặc trưng tới giá trị gần *x* nhất thỏa điều kiện của lá và của *F* (khoảng cách (7) cộng riêng từng đặc trưng); (ii) tính *J* = λ·loss + *d* cho 6 điểm đó và chọn điểm nhỏ nhất. Nhóm kiểm tra lại bằng vét cạn lưới (thu nhập bước 0,5; 9.102 điểm với *F*_{0}, 8.214 với *F*_{1}, 148 với *F*_{2}) bằng mã ở Phụ lục D; kết quả trùng khớp.'));
  add(P('**Ví dụ giải đầy đủ (λ = 3), phương án C:**', { keepNext: true, after: 40 }));
  add(B('**Bước 1, thay đặc trưng.** Lấy chứng chỉ (*C*′ = 1), giữ *E*′ = 4. Lá chấp nhận của nhánh *C* = 1 là L1, cần *I* ≥ 20; giá trị gần 18 nhất thỏa điều kiện là *I*′ = 20. Vậy *x*′_{C} = (20; 4; 1).'));
  add(B('**Bước 2, tính dự đoán.** *C*′ = 1 và *I*′ = 20 ≥ 20 → lá L1, *p* = 0,80 ≥ 0,5 → *f*(*x*′_{C}) = 1 = *y*^{*}: hợp lệ.'));
  add(B('**Bước 3, tính loss và khoảng cách.** loss = (0,80 − 1)^{2} = 0,040; *d* = |20 − 18|/6 + |4 − 4|/2 + 1 = 0,333 + 0 + 1 = 1,333.'));
  add(B('**Bước 4, tính hàm mục tiêu.** *J* = 3 × 0,040 + 1,333 = 1,453, nhỏ hơn *J*(*x*) = 3 × 0,5625 + 0 = 1,688 nếu giữ nguyên hồ sơ.'));
  add(B('**Bước 5, kiểm tra ràng buộc.** *E*′ = 4 ≥ 4 và *C*′ ≥ *C* nên C thuộc *F*_{1}; *E*′ ≤ 5 và *I*′ = 20 ≤ 23,4 (tăng 11,1 %) nên C thuộc *F*_{2}.'));
  add(P('Làm tương tự cho cả 6 lá, ta được Bảng 7 và Hình 1.', { before: 60 }));
  add(caption('Bảng 7. Điểm gần x nhất trong từng lá và giá trị mục tiêu (λ = 3)'));
  add(table(['Lá', '*x*′ gần nhất (*I*′; *E*′; *C*′)', '*p*', 'loss', '*d*', '*J* = 3·loss + *d*', 'Thuộc *F*_{1}?', 'Thuộc *F*_{2}?'], [
    ['L1 (C)', '(20; 4; 1)', '0,80', '0,040', '1,333', '**1,453**', 'Có', 'Có'],
    ['L2', '(18; 4; 1)', '0,33', '0,444', '1,000', '2,333', 'Có', 'Có'],
    ['L3 (B)', '(25; 4; 0)', '0,75', '0,063', '1,167', '**1,354**', 'Có', 'Không: *I*′ > 23,4'],
    ['L4 (giữ *x*)', '(18; 4; 0)', '0,25', '0,563', '0', '1,688', 'Có', 'Có'],
    ['L5 (A)', '(20; 3; 0)', '0,67', '0,111', '0,833', '**1,167**', 'Không: *E*′ < 4', 'Không'],
    ['L6', '(18; 3; 0)', '0,00', '1,000', '0,500', '3,500', 'Không', 'Không'],
  ], [1250, 1700, 700, 800, 800, 1350, 1200, 1271], { align: [Lft, C, C, C, C, C, C, C], size: 21 }));
  add(source('Nguồn: nhóm tự tính, kiểm tra bằng vét cạn ở Phụ lục D. Số in đậm là nghiệm tối ưu với *F*_{0} (A), *F*_{1} (B) và *F*_{2} (C); L2 và L6 có *p* < 0,5 nên không hợp lệ.'));
  const png = fs.readFileSync(path.join(__dirname, 'hinh1.png'));
  add(image(png, 560, 266));
  add(caption('Hình 1. Vùng quyết định của cây, 20 hồ sơ tổng hợp, hồ sơ x và ba phương án A, B, C'));
  add(source('Ghi chú: nền đỏ là vùng từ chối, nền xanh là vùng chấp nhận; (a) chưa có chứng chỉ, (b) có chứng chỉ; khung nét đứt là vùng *F*_{2} khi *C* = 0. Nguồn: nhóm tự vẽ từ Bảng 4 và Phụ lục A.'));

  // ---------- 5. Ket qua ----------
  add(H1('5. Kết quả và thảo luận'));
  add(H2('5.1. Bảng so sánh kết quả'));
  add(caption('Bảng 8. So sánh hồ sơ gốc x và ba hồ sơ phản thực x′ (thu nhập: triệu đồng/tháng; kinh nghiệm: năm)'));
  add(table(['Hồ sơ', 'Thu nhập', 'Kinh nghiệm', 'Chứng chỉ', 'Đặc trưng thay đổi', 'Dự đoán trước → sau (*p*)', 'Khoảng cách *d*', 'Tính khả thi'], [
    ['*x* (gốc)', '18', '4', '0', 'Không', 'Từ chối (0,25)', '0', '–'],
    ['A', '20', '3', '0', '*I* +2; *E* −1 (2 đặc trưng)', 'Từ chối → Chấp nhận (0,67)', '0,833', 'Không: kinh nghiệm không thể giảm'],
    ['B', '25', '4', '0', '*I* +7, tức +38,9 % (1 đặc trưng)', 'Từ chối → Chấp nhận (0,75)', '1,167', 'Một phần: đạt *F*_{1}, vượt giới hạn 12 tháng'],
    ['C', '20', '4', '1', '*I* +2, tức +11,1 %; *C* 0 → 1 (2 đặc trưng)', 'Từ chối → Chấp nhận (0,80)', '1,333', 'Có: đạt *F*_{2}'],
  ], [850, 1050, 1000, 850, 1700, 1500, 900, 1221], { align: [C, C, C, C, Lft, C, C, Lft], size: 21, keepTogether: true }));
  add(source('Nguồn: nhóm tự tính từ mô hình ở Bảng 4.'));
  add(P('Cả ba phương án đều hợp lệ. Xếp theo độ gần: A, B, C. Xếp theo tính thưa: B đứng đầu (một đặc trưng). Xếp theo điểm của mô hình: C (0,80), B (0,75), A (0,67). Xếp theo tính khả thi: C, B, A. Thứ tự theo độ gần ngược hẳn thứ tự theo tính khả thi, đúng như cảnh báo ở Mục 3.2.'));
  add(P('**Tính đa dạng.** Tập {B, C} đi theo hai hướng khác nhau (tăng mạnh thu nhập, hoặc lấy chứng chỉ). Theo chỉ số DPP với khoảng cách (7): *d*(B, C) = 5/6 + 1 = 1,833; *K*_{12} = 1/(1 + 1,833) = 0,353; det *K* = 1 − 0,353^{2} = 0,875. Tập {C, C2} với C2 = (21; 4; 1) chỉ cho det *K* = 0,265 (*d* = 0,167). Đưa {B, C} hữu ích hơn cho những người có hoàn cảnh khác nhau.'));

  add(H2('5.2. So sánh có và không có ràng buộc'));
  add(caption('Bảng 9. Nghiệm tối ưu theo λ và tập ràng buộc (giá trị J trong ngoặc)'));
  add(table(['λ', '*F*_{0}: chỉ miền giá trị', '*F*_{1}: kinh nghiệm không giảm', '*F*_{2}: trong 12 tháng'], [
    ['1', 'Giữ *x*, không hợp lệ (0,563)', 'Giữ *x*, không hợp lệ (0,563)', 'Giữ *x*, không hợp lệ (0,563)'],
    ['2', 'A (1,056)', 'Giữ *x*, không hợp lệ (1,125)', 'Giữ *x*, không hợp lệ (1,125)'],
    ['3', '**A (1,167)**', '**B (1,354)**', '**C (1,453)**'],
    ['5', 'A (1,389)', 'B (1,479)', 'C (1,533)'],
    ['10', 'C (1,733)', 'C (1,733)', 'C (1,733)'],
  ], [800, 2757, 2757, 2757], { align: [C, C, C, C] }));
  add(source('Nguồn: nhóm tự tính; kết quả vét cạn trên lưới ở Phụ lục D.'));
  add(P('**Khi không có ràng buộc (*F*_{0}),** nghiệm là A với mọi λ từ 1,85 đến 6,86. A là phương án **đổi được dự đoán nhưng không hợp lý ngoài đời**: kinh nghiệm đã tích lũy không thể giảm; cách duy nhất để “đạt” A là khai sai hồ sơ; và A chỉ khai thác lỗi của lá L5 (3 hồ sơ), nên nó nói về mô hình nhiều hơn về người nộp. Với người xây mô hình, A lại có ích vì chỉ ra nhánh cần sửa, giống cách Wachter và cs. (2018) phát hiện mô hình LSAT phụ thuộc vào chủng tộc.'));
  add(P('**Khi thêm ràng buộc,** với *F*_{1} vùng L5 bị loại, nghiệm chuyển sang B và *J* tăng từ 1,167 lên 1,354 (λ = 3); với *F*_{2}, B bị loại vì 25 > 23,4 và nghiệm là C (*J* = 1,453). Mỗi ràng buộc làm lời khuyên “đắt” hơn nhưng thực tế hơn.'));
  add(P('**Vai trò của λ và của chuẩn hóa.** Khi λ nhỏ (dưới 1,85 với *F*_{0}, dưới 2,55 với *F*_{2}), nghiệm là giữ nguyên *x*, tức không có phản thực, nên Wachter và cs. tăng dần λ; khi λ trên 7,41, mọi tập đều cho C (Phụ lục C.2). Nếu bỏ MAD và cộng theo đơn vị gốc, A và C cùng có khoảng cách 3, B là 7; nếu đo thu nhập bằng nghìn đồng, A và C là 2.001, B là 7.000, kinh nghiệm và chứng chỉ gần như mất trọng lượng. “Gần nhất” vì vậy phụ thuộc vào lựa chọn của người lập mô hình.'));

  add(H2('5.3. Phân tích phản biện'));
  add(P('**Tính hữu ích và khả năng thực hiện.** C là lời khuyên dùng được nhất: hai việc cụ thể làm được trong 12 tháng theo giả định, điểm của lá cao nhất; nhưng lấy chứng chỉ tốn tiền và thời gian mà chi phí 1 trong khoảng cách không phản ánh hết. B đơn giản nhưng tăng 38,9 % thu nhập trong ngắn hạn là khó với đa số người; đưa cả B và C tốt hơn chỉ đưa một phương án. Trong thực tế các đặc trưng phụ thuộc nhau (có chứng chỉ có thể làm thu nhập tăng); Mahajan và cs. (2019) đề xuất dùng mô hình nhân quả cho việc này, còn ví dụ của nhóm bỏ qua (giả định a).'));
  add(P('**Rủi ro đạo đức.** Lời khuyên không phải cam kết: nếu mô hình được cập nhật, người làm theo C vẫn có thể bị từ chối. Phản thực có thể khuyến khích gian lận (A) hoặc khai thu nhập vừa đủ ngưỡng; C nằm đúng ngưỡng 20 nên thực tế cần một biên an toàn. Với dữ liệu thật, phản thực có thể đề xuất đổi giới tính hay dân tộc như trong hai bài báo. Cùng một chi phí trên giấy có thể là gánh nặng khác nhau: học chứng chỉ nặng hơn nhiều với người thu nhập thấp.'));
  add(P('**Giới hạn.** Dữ liệu chỉ có 20 hồ sơ tự đặt, điểm mỗi lá dựa trên 1 đến 5 hồ sơ; cây đặt tay, có lỗi cố ý ở L5; trọng số của chứng chỉ và giới hạn 30 % trong 12 tháng là giả định. Các con số chỉ đúng cho hồ sơ *x* và mô hình này: không thể suy ra rằng lấy chứng chỉ luôn là lời khuyên tốt nhất. Cách tìm theo lá chỉ dùng được cho cây nhỏ; mô hình phức tạp hơn cần tối ưu bằng gradient hoặc DiCE.'));

  // ---------- 6. Ket luan ----------
  add(H1('6. Kết luận'));
  add(P('**CH1.** Lời giải thích phản thực cho biết hồ sơ phải khác đi thế nào để kết quả đổi, bổ sung cho LIME/SHAP và ví dụ nguyên mẫu. Wachter và cs. (2018) tìm nó mà không mở hộp đen; Mothilal và cs. (2020) mở rộng thành tập phương án đa dạng và nêu rõ vấn đề khả thi.'));
  add(P('**CH2.** Hồ sơ *x* = (18; 4; 0) có ba phương án đổi được dự đoán: A = (20; 3; 0), B = (25; 4; 0) và C = (20; 4; 1). Phù hợp nhất là C: lấy chứng chỉ nghề nghiệp và nâng thu nhập lên 20 triệu đồng/tháng. C không gần nhất (*d* = 1,333 so với 0,833 của A) nhưng là phương án duy nhất làm được trong 12 tháng theo giả định; nên đưa kèm B như hướng thứ hai.'));
  add(P('**CH3.** Ràng buộc thực tế làm đổi hẳn nghiệm: không ràng buộc cho A (phi thực tế), cấm giảm kinh nghiệm cho B, thêm giới hạn 12 tháng cho C. Phương án thay đổi ít nhất vì thế không phải lời khuyên tốt nhất.'));
  add(P('**Hướng mở rộng.** Huấn luyện mô hình trên tập dữ liệu tổng hợp lớn hơn và chạy thư viện DiCE, đưa quan hệ nhân quả (chứng chỉ → thu nhập) vào ràng buộc, và thử trên nhiều hồ sơ để kiểm tra độ ổn định của kết luận.'));

  return out;
};
