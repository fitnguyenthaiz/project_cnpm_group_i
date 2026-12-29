# Thịnh · Trình tự xử lý và ca kiểm tra

[NIC-11](https://fitngthz.atlassian.net/browse/NIC-11) · Sprint 3 · Hạn 29/12/2026 · Rà soát 29/12/2026

**Kết quả:** hoàn thiện thiết kế đề xuất trên [PR số 4](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/4). Chờ Thái rà soát và gộp; chưa nghiệm thu chức năng.

| Nội dung | Kết quả tự báo cáo |
| --- | --- |
| Phần sửa và lý do | Đồng bộ SEQ-Preview/SEQ-Save (.drawio/.svg), bổ sung quyền role/sample/nguồn điều kiện, lượt xem cũ, căn cứ nền. Lưu gửi cấu hình gốc, phân biệt tạo mới/cập nhật, tra lịch sử trước phiên bản, kiểm tra/ghi nguyên tử và rollback đủ dữ liệu. |
| Đối chiếu | NIC-11, danh sách NIC-5; STD-FR-02, STD-MF-02, STD-AC-02, STD-RQ-CORE-02 và mục 3/4/8 đề bài; SRS, API Contract, Data Dictionary, ACT/FLOW và Traceability của nhóm. Xem [phiếu rà soát](../../meetings/2026-12-29-NIC-11-ra-soat-sequence.md). |
| Ca kiểm tra | [Ma trận](../../testing/README.md) có vai trò, dữ liệu giả, thao tác, kết quả và mã nhánh P-01..P-08 / S-01..S-10. Hậu tố a/b/c/d là biến thể của 18 TC hiện có. |
| Kiểm tra và hạn chế | Đã kiểm XML/SVG, đối chiếu nhãn nguồn/ảnh và đọc lại PDF. Đây là kiểm tra tài liệu. Cả 18 TC và biến thể chưa chạy cho erp_studio_student. Tên hàm/mã lỗi là quy ước thiết kế; G0-2..G0-5 còn chờ xác nhận. |
| PR và phản hồi | [PR #4](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/4), fork qthjnhhh, nhánh docs/thinh/NIC-11-sequence. Bản trước rà soát f643b7d. Chưa có phản hồi phê duyệt tại lúc đọc PR; không ghi đã được Thái duyệt. |
| Việc tiếp theo | Trung/Thịnh/Thái chốt G0-5 và đồng bộ Class/ERD với lịch sử khóa trước code. Tuấn/Thanh đối chiếu dữ liệu và đường sửa lỗi. Thái rà soát PR rồi quyết định tích hợp. |

**Chứng minh Email không lộ:** kiểm response của chính yêu cầu R2, gồm metadata, nhãn, giá trị, warnings và lỗi; đối chứng R1 có dữ liệu giả. UI không hiện chưa đủ. TC-09 kiểm phản hồi R1 đến muộn; TC-10 kiểm R1 không nâng quyền người gọi; TC-18 kiểm nguồn điều kiện bị cấm. Hiện mới có hướng dẫn, chưa có kết quả chạy.

**Hai phiên lưu đồng thời:** với hai khóa khác nhau cùng nháp v3, chỉ một ghi v4, phiên kia nhận VERSION_CONFLICT. Cùng khóa/cùng nội dung chỉ một hiệu ứng và trả kết quả cũ; cùng khóa/khác nội dung là KEY_CONFLICT. Kiểm tra và ghi phải nguyên tử. Lỗi ghi hủy nháp, mục, điều kiện, version và lịch sử cùng lúc. Cơ chế cụ thể vẫn chờ G0-5.

[Xem trước](../../SWD/diagrams/SEQ-Preview.svg) · [Lưu nháp](../../SWD/diagrams/SEQ-Save.svg) · [Danh sách nhóm](../README.md)

## Đồng bộ sau rà soát

Đã làm rõ view của yêu cầu lưu và cách máy chủ chuẩn hóa phiên bản tạo mới để hai bộ thiết kế dùng cùng cách hiểu. Căn cứ kiểm tra trường bắt buộc và hiệu lực preview tiếp tục chờ G0-5. PDF tổng hợp tạm giữ theo main để hai PR không xung đột tệp nhị phân. Bản nguồn và SVG của phần việc vẫn được cập nhật. Sau khi cả NIC-10 và NIC-11 được gộp, cần xuất lại PDF chung đủ các sơ đồ mới. Chưa chạy kiểm thử add-on.

## Ghi nhận sau khi gộp ngày 30/12/2026

Phần việc đã được gộp vào main. PDF chung được xuất lại từ bộ SVG đã tích hợp. [Kết quả rà soát sau gộp](../../meetings/2026-12-30-ra-soat-sau-gop.md) và [báo cáo Sprint 3](../../reports/README.md) ghi tình trạng hiện tại. Các ghi nhận PDF tạm giữ ở trên mô tả giai đoạn trước khi gộp. Các mục G0 còn mở và trạng thái chưa chạy kiểm thử add-on được giữ nguyên.
