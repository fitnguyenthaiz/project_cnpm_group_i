# Biên bản rà soát thiết kế Sprint 3

## Rà soát sau gộp ngày 30/12/2026

[Phiếu rà soát sau gộp](2026-12-30-ra-soat-sau-gop.md) ghi nhận PR #1 đến #5 đã được tích hợp, các chỉnh sửa đồng bộ, kết quả kiểm tra tài liệu và các mục G0 còn mở. [Phiếu kiểm tra Odoo](../reports/2026-12-30-kiem-tra-Odoo.md) ghi bằng chứng chạy Lab cùng ngày. Đây là kết quả rà soát, chưa ghi nhận một cuộc họp hoặc phê duyệt tập thể mới.

## Rà soát NIC-12 ngày 29/12/2026

[Phiếu rà soát của Thái](2026-12-29-NIC-12-ra-soat-thiet-ke.md) ghi kết quả đối chiếu các sơ đồ, liên kết PR đã đọc, điểm cần phối hợp và phần có thể chuẩn bị để code. Đây là kết quả rà soát tài liệu, chưa ghi nhận cuộc họp hoặc xác nhận tập thể.

[Đối chiếu bản sửa của Thanh](2026-12-29-NIC-9-ra-soat-phan-hoi.md) ghi nhận ba góp ý về quyền trường nguồn, yêu cầu gửi lại và đường sửa lỗi đã được xử lý đúng trong thiết kế. PR đã được gộp. Phiếu giữ nhận xét ở thời điểm rà soát ban đầu.

## Phạm vi đã xác nhận trước cuộc họp

Ngày 28/12/2026, Thái thông báo đã xác nhận với giảng viên về phạm vi nghiệm thu. Dự án Studio gồm **5 luồng nghiệp vụ chính (STD-MF-01 đến STD-MF-05) và 2 luồng AI (STD-MF-06 và STD-MF-07)**. Các sơ đồ trong NIC-9 tập trung vào STD-MF-02. Xem [danh sách bảy luồng](../README.md).

## Mẫu biên bản

**Mẫu chuẩn bị họp · chưa ghi nhận cuộc họp đã diễn ra.** Sau buổi họp, lưu bản có ngày theo dạng `YYYY-MM-DD-sprint-03.md`. Ghi thời gian, hình thức họp, người chủ trì, người ghi biên bản và người tham dự thực tế.

## Nội dung cần trình bày

1. Tuấn và Thanh đi qua một tình huống từ chọn form đến lưu nháp. Mở [luồng màn hình](../SRS/diagrams/FLOW-02.svg) để giải thích nút quay lại sửa.
2. Trung và Thịnh đối chiếu hai sơ đồ Sequence với lớp và dữ liệu. Mô tả vì sao R2 không nhận được Email và vì sao gửi lại yêu cầu không ghi trùng.
3. Thái ghi rõ phần nào đã thống nhất, phần cần hỏi giảng viên và phần được phép triển khai trước.

| Việc cần quyết định | Kết luận và căn cứ | Người theo dõi | Hạn thống nhất |
|---|---|---|---|
| Biểu mẫu, widget, điều kiện và trường bắt buộc thử nghiệm | Chờ rà soát | Tuấn, Thanh | Chưa chốt |
| Quyền R1/R2 và dữ liệu minh họa | Chờ rà soát | Thịnh | Chưa chốt |
| Lưu phiên bản, khóa yêu cầu và xử lý xung đột | Chờ rà soát | Trung, Thịnh | Chưa chốt |
| Vị trí add-on và phần bắt đầu code | Chờ rà soát | Thái | Chưa chốt |

## Sau cuộc họp

Ghi các PR đã xem, nội dung yêu cầu sửa, người nhận và ngày hẹn. Cập nhật [Fit–Gap](../SRS/Fit-Gap.md), [bảng truy vết](../SRS/Traceability.md) và [báo cáo](../reports/README.md). Không ghi quyết định thay cho người chưa xác nhận.
