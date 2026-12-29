# Ma trận kiểm thử · STD-MF-02

**Thịnh · NIC-11**. Cả 18 ca dưới đây **chưa chạy**. Mục tiêu hiện tại là kiểm tra các nhánh trên sơ đồ. Chỉ điền kết quả thực tế sau khi có add-on và môi trường thử riêng.

## Chuẩn bị

Có thể dùng [hướng dẫn Studio Lab](../../addons/lab_studio_mf02/README.md) để đối chiếu nhanh M1, M2, R1 và R2 trên Odoo cục bộ. Kết quả của bản thử chỉ dùng để kiểm tra môi trường, chưa tính vào 18 ca bên dưới.

Dùng [hai liên hệ giả M1, M2](../SRS/STD-MF-02.md), vai trò R1 và R2, một tài khoản có quyền thiết kế và một tài khoản thường bị giới hạn. Không dùng tài khoản quản trị để chứng minh phân quyền. Chụp trạng thái biểu mẫu nền, dữ liệu mẫu và số bản nháp trước mỗi ca có thao tác ghi. Mỗi ca bắt đầu từ cấu hình hợp lệ, trừ thay đổi nêu tại dòng đó.

| Mã | Thao tác | Kết quả mong đợi |
|---|---|---|
| TC-01 | Mở UI-01 và chọn biểu mẫu Liên hệ được cấp quyền. | Nhận đúng mô hình, phiên bản và danh sách trường được phép. |
| TC-02 | Dùng tài khoản chưa được cấp quyền hoặc khác công ty để mở, xem trước và lưu nháp qua giao diện và lời gọi trực tiếp. | Từ chối, không trả dữ liệu ngoài phạm vi và không ghi thay đổi. |
| TC-03 | Đưa Tên lên đầu nhóm Liên hệ, kiểm tra vị trí và thứ tự di chuyển bằng Tab. | Thứ tự hiển thị và nhập liệu đúng với cấu hình. |
| TC-04 | Thử widget ngoài danh sách, hai vị trí trùng trong nhóm và thứ tự Tab trùng, từng trường hợp riêng. | Báo đúng vị trí lỗi, không áp dụng cấu hình sai. |
| TC-05 | Đặt điều kiện `is_company = true` rồi lần lượt chọn M1 và M2. | Điện thoại hiện với M1 và ẩn với M2. |
| TC-06 | Dùng chuỗi thay cho Boolean rồi thử toán tử không được hỗ trợ. | Máy chủ từ chối và chỉ chỗ sửa. Không thực thi biểu thức người dùng. |
| TC-07 | Dùng mô tả mẫu có trường nguồn đã mất hoặc thuộc mô hình khác. | Dừng xử lý, phát hiện phụ thuộc sai trước khi công bố. Không xóa trường thật để thử. |
| TC-08 | Xem M1 với R1 và người gọi có đủ quyền. | Nhận Tên, Điện thoại, Email của mẫu giả. |
| TC-09 | Đổi từ R1 sang R2 trên M1 và so sánh phản hồi, màn hình và cảnh báo. | Không còn tên trường, nhãn hoặc giá trị Email trong kết quả R2. Không hiện lại phản hồi R1 đến muộn. |
| TC-10 | Người có quyền thiết kế nhưng bị giới hạn Email chọn R1. | Không mở rộng quyền của người gọi. Email vẫn bị loại. |
| TC-11 | Mở biểu mẫu thật ở phiên thứ hai rồi xem trước và lưu nháp ở phiên thứ nhất. | Biểu mẫu thật và bản ghi nghiệp vụ ở phiên thứ hai giữ nguyên. Xem trước không tự tạo nháp. |
| TC-12 | Dùng mẫu riêng có một trường bắt buộc bị ẩn và chưa có giá trị. | Cảnh báo chặn duyệt. Theo đề xuất, vẫn có thể lưu nháp để sửa. |
| TC-13 | Gửi yêu cầu lưu thiếu mô tả tác động, sau đó thiếu khóa yêu cầu. | Không ghi, thông báo nội dung cần bổ sung và giữ phần đang sửa. |
| TC-14 | Lưu cấu hình gốc sau khi xem ở R2, mở lại bằng người thiết kế có đủ quyền. | Đúng cấu hình ban đầu gồm cả trường được phép thiết kế, đúng tác động và số phiên bản. Không lưu giá trị mẫu. |
| TC-15 | Hai phiên cùng đọc một nháp. Lưu phiên đầu rồi lưu phiên sau. Lặp lại với phiên bản nền đã đổi. | Trả xung đột cho phiên cũ. Không ghi đè dữ liệu mới. |
| TC-16 | Gửi lại cùng khóa và nội dung, thử lại sau khi có lần lưu khác, cuối cùng dùng cùng khóa với nội dung khác. | Lần lặp không tạo thêm hiệu ứng. Nội dung khác bị từ chối. Cần chốt lịch sử khóa trước khi chạy đủ ca. |
| TC-17 | Mô phỏng lỗi kiểm thử sau khi tạo phần đầu bản nháp nhưng trước khi ghi hết các trường. | Hủy toàn bộ giao dịch, số lượng và phiên bản trở về trạng thái trước lần lưu. |
| TC-18 | Chọn vai trò không được đọc trường nguồn của một điều kiện. | Không suy ra dữ liệu ẩn qua bố cục hoặc lỗi. Theo đề xuất, loại cả mục phụ thuộc khỏi phản hồi. |

## Đối chiếu nhánh Sequence với ca kiểm tra · NIC-11

Đối chiếu **STD-AC-02** (không lộ Email: TC-08, TC-09, TC-10, TC-18) và **STD-RQ-CORE-02** (không chạy mã tùy ý, điều kiện phải đúng kiểu và trường còn tồn tại: TC-06, TC-07). Xem trước chỉ đọc; lưu nháp chỉ ghi dữ liệu nháp. Dữ liệu dưới đây là giả.

| Sơ đồ | Nhánh | Ca | Dữ liệu giả | Kết quả mong đợi | Trạng thái |
|---|---|---|---|---|---|
| SEQ-Preview | Không đủ quyền | TC-02 | Tài khoản thường, gọi preview trực tiếp | Từ chối, không trả dữ liệu mẫu | Chưa chạy |
| SEQ-Preview | Trường đã xóa | TC-07 | Điều kiện của Điện thoại trỏ tới trường giả `x_da_xoa` | Dừng xem trước, chỉ ra trường lỗi | Chưa chạy |
| SEQ-Preview | Sai kiểu | TC-06 | `is_company = "abc"` | Máy chủ từ chối, chỉ chỗ sửa | Chưa chạy |
| SEQ-Preview | R1 được xem Email | TC-08 | M1, R1, Email `demo@example.invalid` | Nhận Tên, Điện thoại, Email | Chưa chạy |
| SEQ-Preview | R2 bị giới hạn | TC-09 | M1, R2 | Phản hồi không có tên trường, nhãn hay giá trị Email | Chưa chạy |
| SEQ-Preview | Trường bắt buộc bị ẩn | TC-12 | Một trường bắt buộc giả, bị ẩn, để trống | Cảnh báo chặn duyệt | Chưa chạy |
| SEQ-Save | Thiếu dữ liệu yêu cầu | TC-13 | `impact` rỗng, sau đó thiếu `request_key` | Không ghi, giữ phần đang sửa | Chưa chạy |
| SEQ-Save | Gửi lại yêu cầu | TC-16 | Khóa `K1` gửi lại cùng và khác nội dung | Trả kết quả cũ, hoặc `KEY_CONFLICT` | Chưa chạy |
| SEQ-Save | Trường đã xóa hoặc sai kiểu | TC-06, TC-07 | Như hai dòng trên, gửi vào `save_draft` | `INVALID_LAYOUT`, không ghi | Chưa chạy |
| SEQ-Save | Xung đột phiên bản | TC-15 | Hai phiên cùng đọc v3, lưu lần lượt | Phiên sau nhận `VERSION_CONFLICT` | Chưa chạy |
| SEQ-Save | Ghi thành công | TC-14 | `impact` = "Đưa Tên lên đầu", khóa `K2` | Lưu nháp, biểu mẫu đang dùng không đổi | Chưa chạy |

## Cách ghi kết quả từng lần chạy

| Ca và phiên bản mã | Ngày, người thử, vai trò | Kết quả thực tế và bằng chứng đã che dữ liệu riêng | Đạt, lỗi hoặc bị chặn | Jira liên quan |
|---|---|---|---|---|
| Chưa chạy | — | — | — | — |

Ghi riêng từng biến thể khi một ca có nhiều lần thử. So sánh với [truy vết](../SRS/Traceability.md). Khi có lỗi, mô tả bước tái hiện và giữ bằng chứng trước và sau khi sửa.
