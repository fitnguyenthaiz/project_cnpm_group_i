# Báo cáo tiến độ Sprint 3

**Thời gian từ 23 đến 30/12/2026 · Cập nhật ngày 30/12/2026 · Nhóm I CNPM**

## Công việc trong tuần

Trong tuần này, nhóm tập trung phân tích và thiết kế chức năng STD-MF-02 về bố cục biểu mẫu và xem trước. Phạm vi toàn đồ án đã được xác nhận gồm 5 luồng nghiệp vụ chính và 2 luồng AI. Các luồng còn lại sẽ được triển khai theo kế hoạch của những sprint tiếp theo.

Nhóm đã đọc yêu cầu Studio, đối chiếu với báo cáo mẫu và phân chia phần thiết kế cho từng thành viên. Từ bộ tài liệu chuẩn bị ban đầu, các thành viên đã cập nhật phần được giao, gửi PR, phản hồi nhận xét và đưa nội dung vào kho chung. Sau khi gộp, tài liệu được rà soát thêm để thống nhất tên thao tác, dữ liệu và cách mô tả nhánh lỗi.

## Kết quả theo thành viên

| Thành viên | Nhiệm vụ | Kết quả đã có trong kho chung |
| --- | --- | --- |
| Tuấn | NIC-8 | Sơ đồ Use Case và đặc tả năm thao tác từ chọn biểu mẫu đến lưu nháp. [PR #2](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/2) đã gộp. |
| Thanh | NIC-9 | Sơ đồ Activity và luồng bốn màn hình, có các nhánh kiểm quyền, phản hồi đến muộn, gửi lại yêu cầu và quay lại sửa lỗi. [PR #1](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/1) đã gộp. |
| Trung | NIC-10 | Sơ đồ Class, ERD và từ điển dữ liệu, bổ sung lịch sử yêu cầu SaveRequest cùng cách xác định thứ tự nhóm. [PR #5](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/5) đã gộp. |
| Thịnh | NIC-11 | Hai sơ đồ Sequence cho xem trước và lưu nháp, đối chiếu với 18 ca kiểm thử và các biến thể. [PR #4](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/4) đã gộp. |
| Thái | NIC-12 | Sơ đồ ngữ cảnh, sơ đồ gói, khảo sát Odoo, bảng truy vết và tổng hợp rà soát thiết kế. [PR #3](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/3) đã gộp. |

Tại thời điểm kiểm tra Jira ngày 30/12/2026, NIC-8 đến NIC-12 đều ở trạng thái Done và Sprint 3 vẫn đang hoạt động. Kết quả này ghi nhận tiến độ nhiệm vụ thiết kế. Các chức năng của add-on tiếp tục cần triển khai và kiểm thử. [Báo cáo cá nhân](../individual/README.md) giữ phần trình bày chi tiết của từng thành viên.

## Rà soát sau khi gộp

Bộ tài liệu hiện có 10 sơ đồ, gồm BFD, ngữ cảnh, Use Case, Activity, luồng màn hình, Package, Class, ERD và hai Sequence. Các sơ đồ được trình bày trắng đen, nhãn luồng dùng chữ đen và không có nền che đường nối. [PDF tổng hợp](So-do-STD-MF-02.pdf) được xuất lại từ các SVG sau khi đã tích hợp phần của Trung và Thịnh.

Hợp đồng lưu đã được làm rõ ở điểm nhận diện biểu mẫu, đầu vào tạo mới và phiên bản cần gửi khi cập nhật. Class, ERD và Sequence cùng mô tả lịch sử yêu cầu để gửi lại một lần lưu cũ vẫn nhận được kết quả tương ứng, đồng thời giữ nguyên dữ liệu mới hơn. Nội dung về thứ tự nhiều nhóm được bổ sung vào đặc tả và kế hoạch kiểm thử.

Một số nhận xét trước đây còn ghi ERD thiếu lịch sử yêu cầu hoặc PR chưa gộp đã được cập nhật trong tài liệu tổng hợp. Các phiếu rà soát có ngày được giữ làm hồ sơ quá trình, kèm liên kết tới [kết quả rà soát sau gộp](../meetings/2026-12-30-ra-soat-sau-gop.md). Việc gộp PR chưa thay cho xác nhận các chính sách G0.

## Phần đã thực hiện trên Odoo

Môi trường hiện hữu đã được kiểm tra lại ngày 30/12/2026. Odoo 19.0-20261215 và PostgreSQL 15.20 đang chạy bằng Docker Compose. Các module nền và Studio Lab đã được cài trên cơ sở dữ liệu của nhóm.

Studio Lab đã có hai liên hệ giả và hai lựa chọn vai trò xem trước. Khi chuyển sang vai trò R2, Email được loại khỏi kết quả Lab. Khi chọn mẫu cá nhân, Điện thoại được ẩn theo điều kiện minh họa. Giao diện đã được kiểm tra với đủ bốn lựa chọn R1/R2 và M1/M2.

Bài kiểm máy chủ của Lab đạt 8 tổ hợp giữa hai tài khoản thử, hai vai trò và hai mẫu. Một trường hợp tài khoản không có quyền cũng bị từ chối đúng dự kiến. Bài kiểm chạy trong giao dịch chỉ đọc và kết thúc bằng rollback. Lượt rà soát không cài hoặc nâng cấp module, thay quyền, mật khẩu hay dữ liệu nghiệp vụ. [Phiếu kiểm tra Odoo](2026-12-30-kiem-tra-Odoo.md) ghi cách minh họa và các giới hạn.

Add-on chính `erp_studio_student` chưa có mã nguồn hoặc module đã cài. Studio Lab hiện minh họa xem trước với bố cục cố định. Các thao tác sắp xếp bố cục, cấu hình điều kiện tổng quát, lưu nháp và xử lý đồng thời vẫn đang ở bước thiết kế. **TC-01 đến TC-18 và các biến thể chưa chạy trên add-on đồ án.**

## Nội dung cần tiếp tục xác nhận

| Nội dung | Tình trạng và phần còn lại |
| --- | --- |
| Biểu mẫu và dữ liệu minh họa | Liên hệ đã được xác minh về kỹ thuật. Nhóm cần chốt phạm vi form, trường, view kế thừa và công ty ở G0-2. |
| Quyền và danh sách cho phép | G0-3/G0-4 còn ma trận quyền chính thức, widget và toán tử. Quyền Email của Lab chỉ giới hạn bản xem trước Lab. |
| Lưu nháp | Đã có phương án dữ liệu và trình tự xử lý. G0-5 còn cơ chế giao dịch cụ thể, phối hợp khi nền thay đổi và xác nhận chính sách lịch sử yêu cầu. |
| Cảnh báo trường bắt buộc | Cần chốt mẫu thử và căn cứ phía máy chủ để biết trường bị ẩn đã có giá trị hợp lệ hay chưa. Cách cho lưu nháp khi có cảnh báo tiếp tục là đề xuất ở G0-5. |
| Add-on đồ án | G0-6 còn đường dẫn gắn vào Docker và kiểm tra cài đặt trên cơ sở dữ liệu thử. Chưa thay cấu hình môi trường đang dùng. |

Các nội dung còn mở được giữ trong [Fit-Gap](../SRS/Fit-Gap.md). Nhóm có thể tiếp tục chuẩn bị khung add-on, giao diện tĩnh và bộ kiểm tra cấu hình theo hợp đồng dự kiến. Trước khi tích hợp từng phần, cần xác nhận các chính sách liên quan và ghi lại kết quả kiểm thử thật.
