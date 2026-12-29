# Studio trên Odoo 19 · Nhóm I CNPM

## Phạm vi toàn dự án

Giảng viên đã xác nhận **5 luồng nghiệp vụ chính và 2 luồng AI**. Các mã dưới đây theo mục 6 và 13 của `Studio/REQUIREMENTS.md`.

| Luồng | Chức năng |
|---|---|
| STD-MF-01 | Đề xuất trường dữ liệu tùy biến. |
| [STD-MF-02](SRS/STD-MF-02.md) | Thiết kế bố cục biểu mẫu, xem trước theo vai trò và lưu nháp. |
| STD-MF-03 | Cấu hình kiểm tra và tuyến duyệt. |
| STD-MF-04 | Duyệt và công bố cấu hình. |
| STD-MF-05 | Khôi phục hoặc ngừng cấu hình. |
| STD-MF-06 · STD-AI-01 | Chuyển mô tả tùy biến thành đề xuất cấu hình có cấu trúc (schema/DSL) để kiểm tra và duyệt. |
| STD-MF-07 · STD-AI-02 | Gợi ý giá trị đúng kiểu cho từng trường dựa trên ngữ cảnh hồ sơ. |

Hai luồng AI yêu cầu nhóm tự huấn luyện và đánh giá mô hình. Xem [quyết định về phạm vi](meetings/README.md) và [yêu cầu hồ sơ AI](SWD/CUSTOMIZATION.md).

## Sprint 3 · Thiết kế bố cục biểu mẫu và xem trước (23–30/12/2026)

Các sơ đồ và ca kiểm thử dưới đây tập trung vào STD-MF-02. Năm nhánh của BFD-02 là năm nhóm chức năng bên trong luồng này.

Nhóm dự kiến xây một **tiện ích chạy bên trong giao diện web của Odoo**. Người có quyền thiết kế mở một biểu mẫu nghiệp vụ có sẵn, chỉnh cách sắp xếp các trường, xem thử theo từng vai trò rồi lưu bản nháp. Nhân viên sử dụng biểu mẫu để làm việc hằng ngày. Họ chỉ thấy thay đổi sau bước duyệt và công bố thuộc STD-MF-04.

Việc tạo khảo sát từ trang trắng, gửi đường dẫn cho người khác điền và thu câu trả lời nằm ngoài STD-MF-02. Việc tạo thêm trường dữ liệu mới thuộc STD-MF-01.

## Ví dụ trên Odoo

Người thiết kế muốn đưa Tên lên đầu biểu mẫu liên hệ và chỉ hiện Điện thoại với doanh nghiệp. Họ cần xem trước với hai vai trò để chắc chắn người bị hạn chế không nhận được Email. Khi lưu, chỉ bản nháp thay đổi. Người đang dùng Odoo vẫn thấy biểu mẫu cũ.

**Xem [sơ đồ phân rã chức năng (BFD)](SRS/diagrams/BFD-02.svg)** để nắm 5 nhóm chức năng của STD-MF-02, rồi xem [luồng bốn màn hình](SRS/diagrams/FLOW-02.svg) để hình dung cách sử dụng. Có thể chèn [ảnh PNG](SRS/diagrams/BFD-02.png) vào báo cáo hoặc mở [tệp XML](SRS/diagrams/BFD-02.xml) bằng draw.io để sửa từng ô và đường nối.

Mở [So-do.html](So-do.html) bằng trình duyệt để xem cả 10 sơ đồ trên máy. BFD dùng tệp nguồn `.xml`, các sơ đồ còn lại dùng `.drawio`. Sau khi sửa, xuất lại SVG cùng tên để cập nhật trình xem.

> Bộ thiết kế của năm thành viên đã được gộp qua PR #1 đến #5. Biểu mẫu chính thức, ma trận quyền và các chính sách G0 còn nội dung cần xác nhận. Studio Lab đã chạy minh họa xem trước. Add-on đồ án và 18 ca kiểm thử chính thức chưa được triển khai/chạy. Xem [báo cáo hiện tại](reports/README.md) và [kiểm tra Odoo ngày 30/12](reports/2026-12-30-kiem-tra-Odoo.md).

[Bản in PDF 10 trang](reports/So-do-STD-MF-02.pdf) đã được xuất lại ngày 30/12/2026 từ SVG sau khi gộp phần của các thành viên, gồm đủ các sơ đồ trong trình xem và có mã sơ đồ cùng số trang để tra cứu. Các nhãn luồng dùng chữ đen, không có nền che đường nối. Khi chỉnh sửa, giữ cách trình bày này và bố trí chữ cách mũi tên. Cần xuất lại SVG, PNG của BFD và PDF sau khi sửa tệp nguồn để các bản xem thống nhất. PDF giữ trang theo tỉ lệ từng sơ đồ để chữ rõ, một số trang lớn hơn A3. Khi in cần chọn thu vừa trang. Script [export_diagram_pdf.cjs](../scripts/export_diagram_pdf.cjs) tạo PDF từ SVG.

## Phân công trong Sprint 3

| Phụ trách | Jira | Sơ đồ cần rà soát | Tài liệu đi kèm | Hạn |
|---|---|---|---|---|
| Tuấn | [NIC-8](https://fitngthz.atlassian.net/jira/browse/NIC-8) | [Use Case](SRS/diagrams/UC-02.svg) | [5 ca sử dụng](SRS/STD-MF-02.md) | 29/12 |
| Thanh | [NIC-9](https://fitngthz.atlassian.net/jira/browse/NIC-9) | [Activity](SRS/diagrams/ACT-02.svg) và [luồng màn hình](SRS/diagrams/FLOW-02.svg) | [Yêu cầu giao diện](SRS/README.md) | 29/12 |
| Trung | [NIC-10](https://fitngthz.atlassian.net/jira/browse/NIC-10) | [Class](SWD/diagrams/CLASS-02.svg) và [ERD](SWD/diagrams/ERD-02.svg) | [Từ điển dữ liệu](SWD/Data-Dictionary.md) | 29/12 |
| Thịnh | [NIC-11](https://fitngthz.atlassian.net/jira/browse/NIC-11) | [Sequence xem trước](SWD/diagrams/SEQ-Preview.svg) và [lưu nháp](SWD/diagrams/SEQ-Save.svg) | [Ca kiểm tra](testing/README.md) | 29/12 |
| Thái | [NIC-12](https://fitngthz.atlassian.net/jira/browse/NIC-12) | [Ngữ cảnh](SRS/diagrams/CTX-02.svg) và [Package](SWD/diagrams/PKG-02.svg) | [Khảo sát Odoo](SRS/Fit-Gap.md), [thiết kế](SWD/README.md) và [truy vết](SRS/Traceability.md) | 29/12 |

## Từ bản vẽ đến mã nguồn

1. **Đồng bộ nội dung đã gộp.** PR của năm thành viên đã có trong main. Thành viên cập nhật fork trước khi tạo nhánh cho phần tiếp theo, theo [quy trình Git và GitHub](CONTRIBUTING.md).
2. **Xác nhận các chính sách còn mở.** Dùng [Fit-Gap](SRS/Fit-Gap.md) để chốt biểu mẫu, quyền, danh sách cho phép và cơ chế lưu. Việc gộp PR chưa xác nhận thay các quyết định G0.
3. **Triển khai theo phần đã đủ căn cứ.** Đối chiếu [hợp đồng xử lý](SWD/API-Contract.md), Class, ERD và Sequence. Có thể chuẩn bị khung và giao diện tĩnh. Phần đọc dữ liệu thật, xem trước và lưu cần đáp ứng điều kiện trong [thiết kế](SWD/README.md).
4. **Ghi kết quả thật.** Bài kiểm Lab được ghi riêng tại [phiếu kiểm tra Odoo](reports/2026-12-30-kiem-tra-Odoo.md). TC-01 đến TC-18 tiếp tục chưa chạy cho add-on đồ án.

## Hồ sơ của nhóm

- [Kế hoạch và rủi ro](PMP/README.md) · [Biên bản rà soát](meetings/README.md) · [Báo cáo Sprint 3](reports/README.md) · [Báo cáo cá nhân](individual/README.md)
- [Bảng Jira](https://fitngthz.atlassian.net/jira/software/projects/NIC/boards/3/backlog) · [Kho gốc](https://github.com/fitnguyenthaiz/project_cnpm_group_i) · [Giới thiệu dự án](../README.md)
