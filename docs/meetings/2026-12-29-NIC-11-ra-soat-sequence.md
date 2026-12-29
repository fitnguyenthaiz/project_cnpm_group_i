# Rà soát NIC-11 · Sequence và ca kiểm tra

**Ngày:** 29/12/2026 · **Phần việc:** Thịnh · **PR:** [số 4](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/4)

Đây là phiếu đối chiếu tài liệu để gửi Leader rà soát, không phải biên bản nhóm đã phê duyệt. NIC-11 đang In Review tại thời điểm đọc Jira. NIC-5 đã Done, nhưng trạng thái đó chỉ ghi nhận việc lập danh sách, không chứng minh add-on đã qua kiểm thử.

## Căn cứ và phạm vi

- Jira NIC-11: hai Sequence xem trước/lưu nháp; kiểm quyền và phiên bản; nhánh xung đột/gửi lại; đối chiếu STD-AC-02, STD-RQ-CORE-02; có dữ liệu giả và kết quả mong đợi, gồm sai kiểu và trường đã xóa; nộp .drawio/.svg, cập nhật testing, gửi PR từ fork và liên kết vào Jira.
- Jira NIC-5: lập ca hợp lệ/ngoại lệ cho xem trước, quyền, trường bắt buộc bị ẩn và tham chiếu trường đã xóa.
- Excel đính kèm NIC-5 trên máy: 7 ca gốc dùng Giá vốn/Mã đơn, đánh số khác 18 TC hiện tại trong repo. Đã thêm bảng ánh xạ NIC5-TC-01..07 và biến thể TC-12b cho trường bắt buộc bị ẩn nhưng có giá trị hợp lệ; không đánh mất ca hợp lệ này khi chuyển sang ví dụ Liên hệ/Email.
- Đề bài môn học Odoo/Studio: REQUIREMENTS.md mục 3, 4, 5, 6 (STD-MF-02), 8 và STD-RQ-CORE-02; đối chiếu thêm Studio/README, CUSTOMIZATION, EXAMPLES và CUSTOMIZATION_GUIDE chung.
- Repo nhóm: SRS/STD-MF-02, Fit-Gap, Traceability; SWD/API-Contract, Data-Dictionary, kiến trúc và các ACT/FLOW/Class/ERD liên quan. Đồng bộ main trước khi hoàn tất bản sửa.
- Báo cáo PDCMS do Thịnh cung cấp: 419 trang, chỉ tham khảo bố cục và cách dùng sơ đồ; không dùng nghiệp vụ nha khoa hoặc stack Spring/Next.js làm yêu cầu Studio.

Toàn đồ án gồm 5 luồng nghiệp vụ và 2 luồng AI. NIC-11 chỉ hoàn thiện thiết kế STD-MF-02; tạo trường mới thuộc MF-01, duyệt/công bố thuộc MF-04.

## Nội dung PR trước và sau rà soát

| Vấn đề ở bản f643b7d | Điều chỉnh trong NIC-11 |
| --- | --- |
| Đã có R1/R2, ACL, sai kiểu/trường mất, nháp, gửi lại và xung đột; nhiều bước ghi ngắn nên khó kiểm chứng thứ tự. | Giữ các ý đúng, bổ sung guard và mã nhánh P-01..P-08 / S-01..S-10 để truy vết. |
| Lời gọi preview chưa ghi view/base_revision; lưu chưa ghi mã nháp tùy chọn. | Phân biệt tạo mới/cập nhật; gửi đúng mã nháp, phiên bản nền và bản nháp; nhấn mạnh cấu hình gốc từ UI-02. |
| Xóa kết quả cũ chỉ ghi ở cuối Sequence; TC-18 chưa có phản hồi riêng. | Đưa xóa kết quả trước request; bỏ lượt muộn/cấu hình cũ ở khi nhận; bổ sung nhánh nguồn điều kiện bị cấm. |
| Đọc mẫu trước bước lọc, không chỉ rõ danh sách trường được phép đọc. | Tính giao quyền và loại phụ thuộc bị cấm trước khi đọc mẫu; ORM chỉ đọc trường được phép, không sudo. Lọc phản hồi cả nhãn/warnings/lỗi. |
| Version được ghi ở bước validate và “nếu còn khớp”; rollback chưa chỉ rõ đủ đối tượng. | Đặt kiểm tra lại khóa + hai phiên bản và ghi trong cùng giao dịch nguyên tử; tách nhánh key cạnh tranh, version cũ, lỗi ghi, thành công. Hủy cả Draft/Items/Rules/version/lịch sử. |
| Bảng nhánh chưa có dòng riêng TC-10, TC-17, TC-18 và retry sau một lần lưu khác. | Bổ sung vai trò, fixture, bước, expected và trạng thái cho từng nhánh/biến thể; hướng dẫn kiểm response R2. |
| Báo cáo cá nhân còn thiếu liên kết PR và việc phối hợp; PDF chung chưa theo cặp mới. | Điền báo cáo có giới hạn thực tế; đồng bộ hai trang Sequence trong PDF, giữ các trang khác từ main. |

## Điều còn chờ nhóm xác nhận

G0-2/G0-3: biểu mẫu, mẫu giả, quyền thật và vai trò; G0-4: widget/toán tử; G0-5: chính sách lưu Draft kèm BLOCK_APPROVAL, lịch sử khóa, nội dung chuẩn hóa, thời hạn giữ, cơ chế đồng thời và hiệu lực preview. Phần critical trong Sequence là hợp đồng cần đạt, chưa chứng minh triển khai. Class/ERD vẫn thiếu lịch sử đủ cho TC-16b; Trung, Thịnh và Thái cần thống nhất trước code. Không tự thêm entity được coi là đã duyệt vào phần của Trung.

Các tên PreviewService.preview, LayoutDraft.save_draft và mã lỗi là quy ước thiết kế theo hợp đồng nhóm. Khung critical biểu diễn yêu cầu không xen kẽ kiểm tra/ghi; bản thân ký hiệu UML không thay cơ chế transaction/khóa khi hiện thực Odoo.

## Báo cáo mẫu và bộ sơ đồ nên dùng

Số trang sau tính từ bìa PDF là 1; mục lục của mẫu có lệch so với trang thực tế. Đã xem mục lục 2-5 và các trang minh họa 26, 54, 143, 151, 153, 158.

| Mẫu PDCMS | Áp dụng cho Studio |
| --- | --- |
| Giới thiệu, kế hoạch, SRS, SDD, kiểm thử, bàn giao | Giữ cấu trúc hồ sơ hiện có PMP/SRS/SWD/testing/reports; chưa cần viết báo cáo cuối kỳ như đã triển khai xong. |
| Use Case ở trang 26, ERD ở 54/151, Package ở 143, Class/Sequence trong thiết kế chi tiết 152-158 | Bộ nhóm đang có Use Case, Activity, Package, Class, Sequence phù hợp giai đoạn thiết kế. BFD, Context, Screen Flow, ERD bổ sung góc nhìn chức năng/ranh giới/điều hướng/dữ liệu; chúng không phải tất cả đều là UML. |
| Sequence theo từng chức năng, có phản hồi và nhánh | Hai Sequence riêng cho preview và save phù hợp NIC-11; không cần sao chép các tầng Controller/Repository của hệ thống mẫu sang Odoo. |
| Các hình chi tiết khá dày khi thu về trang báo cáo | Giữ SVG để phóng to, nguồn draw.io để sửa; hai trang Sequence xuất vector theo khổ sơ đồ để đọc được khi zoom. |

State Machine có thể hữu ích khi nhóm thiết kế vòng đời nháp/chờ duyệt/công bố/khôi phục cho MF-04/MF-05; Deployment phù hợp khi chốt môi trường triển khai. Đây là đề xuất về sau, không phải yêu cầu nộp thêm trong NIC-11 và không phải loại sơ đồ được xác nhận từ các trang mẫu đã xem.

## Kiểm tra và bàn giao

- Kiểm cú pháp XML và ID/đường nối draw.io; đối chiếu toàn bộ nhãn trong nguồn với SVG; kiểm mã nhánh và liên kết tài liệu.
- Xuất PDF vector từ cùng mô hình sơ đồ, render để kiểm bố cục; PDF chung giữ 10 trang, thay đúng trang 9/10 bằng Sequence mới và giữ các trang 1-8 của main.
- Những bước trên kiểm tra tài liệu. **Cả 18 TC và mọi biến thể chưa chạy** cho erp_studio_student; không ghi đạt chức năng, bảo mật hoặc đồng thời khi chưa có môi trường và bằng chứng.
- PR giữ trên fork qthjnhhh, cùng nhánh docs/thinh/NIC-11-sequence. Chờ Thái duyệt; không merge vào main hoặc chuyển Jira sang Done thay Leader.

## Cập nhật khi đồng bộ hai PR

Đã bổ sung view trong lời gọi lưu, quy đổi phiên bản tạo mới tại máy chủ và ghi rõ căn cứ S-06 còn chờ G0-5. Hai Sequence chuyển về trắng đen, các nhãn điều kiện được dời khỏi đường dọc. PDF tổng hợp tạm giữ theo main và sẽ xuất lại sau khi cả phần Class/ERD và Sequence được gộp. Các kết quả xuất PDF ở trên ghi nhận bản nộp ban đầu.

## Theo dõi sau ngày lập phiếu

Ngày 30/12/2026, PR #1 đến #5 đã được gộp. Các nhận xét về PR đang mở, lịch sử yêu cầu còn thiếu hoặc Docker đang dừng ở trên ghi lại thời điểm rà soát ban đầu. Xem [kết quả rà soát sau gộp](2026-12-30-ra-soat-sau-gop.md) và [kiểm tra Odoo](../reports/2026-12-30-kiem-tra-Odoo.md) để biết tình trạng hiện tại. Phiếu này được giữ làm lịch sử, không tự xác nhận các chính sách G0 còn mở.
