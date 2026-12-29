# Thịnh · Trình tự xử lý và ca kiểm tra

[Sprint 3 · NIC-11](https://fitngthz.atlassian.net/jira/browse/NIC-11) · Hạn 29/12/2026 · Mẫu tự báo cáo

**Tài liệu cần rà soát** gồm [Xem trước](../../SWD/diagrams/SEQ-Preview.svg), [lưu nháp](../../SWD/diagrams/SEQ-Save.svg) và [ca kiểm tra](../../testing/README.md).

**Câu hỏi cần giải thích.** Làm sao chứng minh Email không có trong phản hồi R2? Điều gì xảy ra nếu hai phiên lưu đồng thời?

| Nội dung | Thành viên tự bổ sung |
|---|---|
| Phần đã sửa và lý do | SEQ-Preview: ghi rõ chỉ đọc, chỗ loại Email, xóa kết quả khi đổi vai trò. SEQ-Save: thêm nhánh `INVALID_LAYOUT` và mã lỗi. Gắn mã ca vào các nhánh. |
| Cách đối chiếu với đề bài và sơ đồ liên quan | So với mô tả NIC-11, STD-AC-02, STD-RQ-CORE-02 và API-Contract. |
| Kết quả kiểm tra, hạn chế còn lại | Mới rà soát thiết kế, chưa chạy ca nào. Tên phương thức và mã lỗi là đề xuất. Cơ chế lưu lịch sử khóa yêu cầu chưa chốt. |
| Liên kết PR, phiên bản và phản hồi của người rà soát | Chưa ghi nhận |
| Việc tiếp theo và người cần phối hợp | Chưa ghi nhận |

[Quay lại danh sách nhóm](../README.md)
