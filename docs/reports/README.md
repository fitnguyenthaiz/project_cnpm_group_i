# Báo cáo tiến độ Sprint 3 · 23–30/12/2026

**Cập nhật ngày 28/12/2026 · Nhóm I CNPM · STD-MF-02**

## Kết quả đến ngày 27/12/2026

- Nhóm chuyển từ bước tìm hiểu yêu cầu sang thiết kế. Đã đối chiếu báo cáo PDCMS, cách tổ chức tài liệu của nhóm Sign và yêu cầu Studio. [Bảng đối chiếu](../references/README.md) ghi số trang để tra cứu.
- Đã kiểm tra môi trường Odoo 19 Community và PostgreSQL 15 trên máy Thái. Biểu mẫu `base.view_partner_form` là ứng viên để minh họa quy tắc hiển thị. [Fit–Gap](../SRS/Fit-Gap.md) tách kết quả kiểm tra khỏi các giả định.
- Đã tạo năm nhiệm vụ NIC-8 đến NIC-12. Tại lúc lập báo cáo, cả năm ở To Do và Jira chưa bắt đầu Sprint 3. Bốn bạn có hạn ngày 29/12, Thái tổng hợp ngày 30/12. Xem [phân công](../PMP/README.md).
- Bộ tài liệu trên máy đã có 9 bản vẽ đề xuất, đặc tả năm thao tác và 18 ca kiểm tra dự kiến. Chưa có bằng chứng từng thành viên đã duyệt bản vẽ, chưa có PR của bộ tài liệu này và chưa có kết quả kiểm thử add-on.

## Cập nhật ngày 28/12/2026

- Giảng viên đã xác nhận [phạm vi toàn dự án](../README.md) gồm 5 luồng nghiệp vụ chính và 2 luồng AI. Sprint 3 tập trung vào STD-MF-02.
- Thanh đã gửi [PR số 1 cho NIC-9](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/1). [Nhận xét trên PR](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/1#issuecomment-8156758328) đề nghị làm rõ quyền đọc trường dùng trong điều kiện, xử lý khi gửi lại yêu cầu lưu và cách quay lại sửa khi lưu thất bại. PR đang chờ cập nhật.

## Rà soát NIC-12 ngày 29/12/2026

- Thái đã cập nhật CTX-02 và PKG-02, đồng thời đối chiếu Fit-Gap, kiến trúc và bảng truy vết với bốn mã yêu cầu trọng tâm của STD-MF-02. Xem [báo cáo cá nhân](../individual/thai/NIC-12.md) và [phiếu rà soát](../meetings/2026-12-29-NIC-12-ra-soat-thiet-ke.md).
- Đã đọc PR của Thanh và Tuấn, ghi các điểm còn cần hoàn thiện. Hai PR vẫn chưa gộp để tiếp tục kiểm tra nội dung.

- Trong lần đối chiếu tiếp theo cùng ngày, Thanh đã cập nhật ACT-02 và báo cáo NIC-9, đáp ứng ba góp ý về quyền trường nguồn, yêu cầu gửi lại và đường sửa lỗi. Xem [kết quả rà soát phản hồi](../meetings/2026-12-29-NIC-9-ra-soat-phan-hoi.md). CTX-02 và PKG-02 cũng được bổ sung ranh giới, luồng dữ liệu và trách nhiệm của các package con.
- Đã thống nhất cách trình bày cả 10 sơ đồ trên máy, dùng chữ đen, nhãn luồng không có nền và dời các nhãn giao với đường nối. Tệp nguồn, SVG, PNG của BFD và PDF 10 trang được cập nhật cùng lượt. Nội dung của các PR vẫn được rà soát riêng, chưa gộp vào bản chung.
- G0-1 đã xác nhận phạm vi toàn dự án. G0-2 đến G0-6 còn nội dung cần chốt hoặc kiểm tra. Có thể chuẩn bị khung add-on và giao diện tĩnh, phần lưu nháp còn phụ thuộc thiết kế lịch sử khóa yêu cầu.
- Studio Lab có kết quả kiểm tra sơ bộ từ lần thiết lập trước. Lượt này Docker Engine đang dừng và không có lần chạy Odoo mới. Cả 18 ca kiểm thử của add-on đồ án vẫn chưa chạy.

## Cập nhật NIC-10 ngày 29/12/2026

Trung đã hoàn thiện phương án CLASS-02, ERD-02 và từ điển dữ liệu trên nhánh `docs/trung/NIC-10-class-erd`. Thiết kế bổ sung SaveRequest để nhận ra yêu cầu gửi lại sau những lần lưu khác, quy định thứ tự nhóm và tách phiên bản nền khỏi phiên bản nháp. Xem [báo cáo cá nhân](../individual/trung/NIC-10.md) để đối chiếu phạm vi, cách kiểm tra và các mục chờ Thái/Thịnh rà soát. Đây là thiết kế đề xuất chờ duyệt, chưa thay trạng thái các quyết định G0.

Ở bản nộp ban đầu, PDF sơ đồ chung đã được đồng bộ trang 7 (Class) và 8 (ERD). Lượt đồng bộ PR tạm giữ PDF theo main để tránh xung đột với phần Sequence. PDF chung sẽ xuất lại sau khi hai PR được gộp. Đã kiểm tra XML, nhãn giữa nguồn/SVG và hình render; chưa chạy TC-01 đến TC-18 hoặc viết model Odoo.

## Phối hợp tiếp theo

Từng thành viên đồng bộ fork, sửa hình và nội dung phụ trách trên nhánh riêng, rồi gửi PR. Trong buổi rà soát, nhóm cần xác nhận mẫu dữ liệu, chính sách quyền và cách xử lý bản nháp khi hai phiên cùng sửa. Khi lập kế hoạch cho các sprint sau, cần tính cả sáu luồng còn lại.

## Cập nhật khi kết thúc sprint

| Nội dung | Kết quả cần bổ sung từ bằng chứng thật |
|---|---|
| PR đã gộp và việc đã hoàn thành | Mã Jira, liên kết PR và phiên bản tệp đã duyệt |
| Khác biệt so với kế hoạch | Việc còn lại, lý do, người xử lý và mốc tiếp theo |
| Kết luận buổi rà soát | Liên kết [biên bản](../meetings/README.md), quyết định cho phép triển khai, phần tiếp tục chờ |
| Phần việc cá nhân | Liên kết từng [báo cáo cá nhân](../individual/README.md) sau khi thành viên bổ sung |
