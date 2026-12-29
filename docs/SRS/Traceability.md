# Truy vết yêu cầu, thiết kế và ca kiểm thử STD-MF-02

**Rà soát sau gộp ngày 30/12/2026 · Thái · NIC-12.** Mã UC-01 đến UC-05 là năm thao tác trong STD-MF-02. UI-01 đến UI-04 là màn hình đề xuất. Các TC chỉ ca kiểm thử đã thiết kế, cả 18 ca chưa chạy cho add-on đồ án. [Phiếu rà soát sau gộp](../meetings/2026-12-30-ra-soat-sau-gop.md) ghi các điểm đã đồng bộ và phần tiếp tục chờ G0.

Nguồn là `Odoo/Odoo/Studio/REQUIREMENTS.md` trong bộ tài liệu môn học, mục 3, 4, 5, 6, 8 và 12. Toàn dự án vẫn gồm 5 luồng nghiệp vụ và 2 luồng AI. Bảng này đối chiếu riêng STD-MF-02.

| Mã và nội dung nguồn | UC, UI | Dữ liệu và thao tác | Sơ đồ | TC liên quan | Kết luận rà soát và người theo dõi |
| --- | --- | --- | --- | --- | --- |
| STD-FR-02, STD-MF-02 bước 1 | UC-01, UI-01 | `get_form_schema` đọc view, trường, quyền và `base_revision`. Không tự tạo nháp. | CTX-02, UC-02, PKG-02 | TC-01, TC-02, TC-11 | Đủ mô tả để chuẩn bị giao diện đọc. G0-2 và G0-6 cần xác nhận trước tích hợp. Tuấn, Trung, Thái. |
| STD-FR-02, STD-MF-02 bước 2 | UC-02, UI-02 | `LayoutItem` chứa nhóm, `group_order`, vị trí, thứ tự nhập và widget. | FLOW-02, CLASS-02, ERD-02 | TC-03/TC-03b, TC-04 | Có đối tượng và màn hình. Danh sách widget và ràng buộc cần thống nhất tại G0-4/G0-5. Tuấn, Thanh, Trung. |
| STD-RQ-CORE-02, STD-MF-02 bước 3 | UC-03, UI-02 | `VisibilityRule` chỉ tham chiếu trường hợp lệ, đúng model và kiểu. `validate` từ chối toán tử, widget hoặc mã tùy ý. | ACT-02, CLASS-02, SEQ-Preview | TC-04, TC-05, TC-06, TC-07 | Cần giữ nhánh trường nguồn đã mất và sai kiểu trên cả đặc tả lẫn Sequence. G0-4. Tuấn, Thanh, Thịnh. |
| STD-AC-02, STD-MF-02 bước 4, mục 3 | UC-04, UI-03 | `preview` giao quyền thật với vai trò mẫu rồi loại dữ liệu ngoài quyền tại máy chủ. UI bỏ kết quả cũ/đến muộn. | ACT-02, FLOW-02, SEQ-Preview, PKG-02 | TC-02, TC-08, TC-09, TC-10 | ACT/FLOW đã có xử lý phản hồi đến muộn. Vẫn cần kiểm tra quyền qua lời gọi trực tiếp và khác công ty khi có add-on. G0-3. Thịnh, Thái. |
| STD-AC-02, quyền trường nguồn | UC-04, UI-03 | Nếu không đọc được nguồn điều kiện, phương án đề xuất loại luôn mục phụ thuộc và không tiết lộ qua cảnh báo. | ACT-02, SEQ-Preview | TC-18 | ACT và SEQ-Preview đã có bước loại mục phụ thuộc trước khi xét điều kiện và ví dụ M1/M2. Còn xác nhận chính sách và kiểm thử G0-3/G0-5. |
| STD-MF-02 ngoại lệ trường bắt buộc | UC-04/UC-05, UI-03/UI-04 | Cảnh báo chặn duyệt. Việc cho lưu nháp để sửa còn là đề xuất. Không lộ trường ngoài quyền trong cảnh báo. | ACT-02, SEQ-Preview, SEQ-Save | TC-12/TC-12b | Cần mẫu bắt buộc riêng và căn cứ giá trị do máy chủ xác minh. Không sửa field nghiệp vụ để tạo lỗi. G0-5. Tuấn, Thanh, Thịnh. |
| STD-FR-02, hậu điều kiện và STD-MF-02 bước 5 | UC-05, UI-04 | `save_draft` ghi cấu hình gốc, `impact`, các mục và điều kiện. Không lưu mẫu/R1/R2 hoặc sửa view đang dùng. | CTX-02, PKG-02, CLASS-02, ERD-02, SEQ-Save | TC-11, TC-13, TC-14 | Ranh giới đọc/ghi đã làm rõ trong CTX/PKG. Chưa có chức năng lưu của add-on đồ án. Trung, Thịnh, Thái. |
| Mục 4 và 8, thay đổi đồng thời | UC-05, UI-04 | Đối chiếu `version` của nháp và `base_revision` của form trong thao tác ghi nguyên tử. | ERD-02, SEQ-Save | TC-15 | Class, ERD và Sequence đã phân biệt hai loại phiên bản. Cần chốt cách xác định revision, phối hợp writer nền và cơ chế giao dịch cụ thể. G0-5. Trung, Thịnh. |
| Mục 8, yêu cầu gửi lại | UC-05, UI-04 | Tra lịch sử theo người gọi, công ty và khóa. Trùng nội dung trả kết quả cũ, khác nội dung báo xung đột khóa. | ERD-02, SEQ-Save, ACT-02 | TC-16 | ACT/Sequence đã tra lịch sử trước khi xét phiên bản cho lần ghi mới. Class/ERD đã có SaveRequest giữ nội dung yêu cầu và kết quả lịch sử. Cơ chế đồng thời và chính sách tiếp tục chờ G0-5. Trung, Thịnh. |
| Mục 8, lỗi giữa giao dịch | UC-05, UI-04 | Nháp, mục, điều kiện và lịch sử yêu cầu cùng thành công hoặc cùng hủy. UI giữ nội dung để sửa. | SEQ-Save, ACT-02 | TC-17, TC-13, TC-15 | Sequence đã mô tả hủy ghi. ACT đã bổ sung đường sửa dữ liệu thiếu, đối chiếu xung đột và giữ nội dung khi hủy giao dịch. Chưa có kết quả chạy. Trung, Thịnh. |

## Cách dùng bảng khi duyệt

Với STD-AC-02, theo dõi dữ liệu từ CTX-02 qua gói xử lý máy chủ, SEQ-Preview và UI-03. Dùng M1/M2 để đối chiếu R1/R2, kể cả tài khoản có ít quyền hơn R1. TC-18 cần trường nguồn bị hạn chế để kiểm tra khả năng lộ thông tin qua bố cục. Sequence hiện tại đã tách đủ M1/M2 theo quyền. Cần kiểm thử trên add-on khi được triển khai.

Với thao tác lưu, đối chiếu UI-04, ERD và SEQ-Save. Phản hồi đã lọc ở UI-03 không thay thế cấu hình gốc UI-02. SaveRequest đã được đề xuất để giữ kết quả của các lần lưu, kể cả gửi lại khóa cũ sau một lần lưu khác. Trả kết quả lịch sử không được ghi đè nháp hiện tại. Cơ chế này còn cần xác nhận và kiểm thử theo G0-5.

Các phát hiện trên là kết quả đọc thiết kế. Khi có add-on, bổ sung kết quả chạy và minh chứng vào [ma trận kiểm thử](../testing/README.md). Trạng thái Jira hoặc việc mở PR không thay cho kết quả kiểm thử.
