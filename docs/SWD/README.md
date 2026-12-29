# Thiết kế phần mềm cho STD-MF-02

**Rà soát sau gộp ngày 30/12/2026 · Thái · NIC-12.** Kiến trúc dưới đây mô tả add-on đồ án dự kiến `erp_studio_student`. Tên package thể hiện trách nhiệm thiết kế, chưa phải toàn bộ thư mục hoặc API đã được triển khai.

## Ranh giới xử lý

Người thiết kế làm việc với bố cục tạm, xem trước theo quyền rồi lưu bản nháp kèm mô tả tác động. [Sơ đồ ngữ cảnh](../SRS/diagrams/CTX-02.svg) lấy riêng STD-MF-02 làm ranh giới. Bên ngoài gồm người thiết kế, nền tảng Odoo và thiết lập giới hạn Studio. Các luồng MF-01, MF-06 và MF-04 xuất hiện ở mức liên kết nghiệp vụ dự kiến. Dữ liệu nháp nằm bên trong ranh giới MF-02.

Việc tạo trường thuộc STD-MF-01. Duyệt và công bố thuộc STD-MF-04. MF-02 không có thao tác áp bố cục vào view đang dùng. Điểm trao đổi dự kiến với MF-04 là mã bản nháp, cấu hình, căn cứ nền, mô tả tác động và cảnh báo. Hợp đồng tích hợp này cần kiểm tra tiếp khi thiết kế MF-04.

## Các gói và quan hệ phụ thuộc

![Các package của add-on và các dịch vụ nền Odoo](diagrams/PKG-02.svg)

Mũi tên nét đứt đi từ gói sử dụng đến gói được sử dụng. Các package lồng trong gói xử lý bố cục tách trách nhiệm đọc schema, kiểm tra cấu hình và xem trước. Hình mô tả quan hệ phụ thuộc, thứ tự xử lý chi tiết nằm trong hai Sequence. Odoo Web và ORM là dịch vụ nền của cùng hệ thống, không yêu cầu tách máy chủ.

| Gói | Trách nhiệm và dữ liệu | Giới hạn cần giữ |
| --- | --- | --- |
| Giao diện · `views/static` | UI-01 chọn form. UI-02 giữ cấu hình đang sửa. UI-03 nhận kết quả đã lọc. UI-04 gửi cấu hình gốc và tác động để lưu. | Xóa kết quả cũ khi đổi vai trò/mẫu và bỏ phản hồi đến muộn. Không dùng phản hồi đã lọc của R2 thay cấu hình gốc để lưu. |
| Điểm gọi nghiệp vụ · model methods | Nhóm các điểm gọi `get_form_schema`, `PreviewService.preview` và `LayoutDraft.save_draft` theo hợp đồng dự kiến. Điều phối sang xử lý bố cục hoặc dữ liệu nháp. | Đây là nhóm trách nhiệm logic, không yêu cầu tạo controller, server hoặc lớp trung gian mới. Mỗi phương thức công khai phải xác minh người gọi và công ty. |
| Xử lý bố cục và xem trước · `services` | `get_form_schema` đọc schema. `validate` đối chiếu trường, kiểu, widget và điều kiện. `preview` dựng kết quả cho mẫu được phép. | Xem trước chỉ đọc. Không tự tạo nháp. Không nhận mã tùy ý hoặc bản ghi ngoài danh sách được cấp. |
| Dữ liệu nháp · `models` | `LayoutDraft.save_draft` gọi kiểm tra cấu hình, quyền và phiên bản rồi ghi nháp, các mục, điều kiện, mô tả tác động và lịch sử SaveRequest qua ORM theo phương án NIC-10/NIC-11. | Ghi nguyên tử. Đã có thiết kế SaveRequest, cơ chế thực thi và xác nhận chính sách còn chờ G0-5. Giữ nguyên dữ liệu nghiệp vụ và view đang dùng. |
| Phân quyền · `security` | Nhóm, ACL, record rules và các kiểm tra quyền tại điểm đọc/ghi. Lấy người gọi và công ty từ phiên máy chủ. | Vai trò mẫu chỉ giới hạn thêm quyền. Kiểm tra quyền cả khi gọi trực tiếp phương thức. Không dùng nâng quyền để dựng kết quả xem trước. |
| Odoo · `base/ORM` | Đọc `ir.ui.view`, `ir.model`, `ir.model.fields`, quyền hiện tại và hai liên hệ giả. Lưu các model nháp của add-on. | Chỉ đọc dữ liệu native trong MF-02. Không sửa `ir.ui.view` hoặc `res.partner` khi xem trước/lưu nháp. |
| Odoo · `web` | Cung cấp khung giao diện và lời gọi đến model phía máy chủ. | Ẩn nút chỉ hỗ trợ giao diện. Quyền thực tế vẫn được kiểm tra tại máy chủ. |

`security/` chứa khai báo quyền. Phần kiểm tra dữ liệu nhạy cảm vẫn phải chạy trong phương thức máy chủ, không thể chỉ dựa vào việc hiển thị menu.

Ba package con trong phần xử lý bố cục có trách nhiệm riêng.

| Package con | Đầu vào và kết quả | Yêu cầu liên quan |
| --- | --- | --- |
| Schema biểu mẫu | View được cấp quyền và mô tả sau kế thừa → schema, trường hợp lệ, widget và căn cứ nền. | STD-MF-02 bước 1, TC-01, TC-02 |
| Kiểm tra cấu hình | Cấu hình gốc cùng danh sách cho phép → lỗi trường/kiểu/widget/toán tử hoặc cấu hình hợp lệ. | STD-RQ-CORE-02, TC-03 đến TC-07 |
| Xem trước | Cấu hình hợp lệ, mã vai trò, mã mẫu và quyền thật → kết quả đã lọc và cảnh báo theo quyền. | STD-AC-02, TC-08 đến TC-12, TC-18 |

Gói dữ liệu nháp sử dụng lại phần kiểm tra cấu hình và kiểm tra quyền trước khi ghi. Chức năng xem trước không phụ thuộc thao tác ghi nháp. Các mũi tên đi tới ORM lần lượt phục vụ đọc dữ liệu nền, kiểm tra quyền và ghi dữ liệu custom. Class, ERD và Sequence đã có phương án lịch sử SaveRequest. Nhóm tiếp tục xác nhận cơ chế giao dịch, revision nền và căn cứ cảnh báo S-06 ở G0-5 trước khi viết thao tác ghi.

Trong gói xử lý bố cục, phần xem trước phụ thuộc phần kiểm tra cấu hình. Phần kiểm tra cấu hình dựa vào schema và danh mục được phép đã đọc từ form. Các quan hệ này cũng được thể hiện bằng mũi tên giữa ba package con.

Sơ đồ package không liệt kê file cấu hình, demo hoặc từng lớp kiểm thử vì các nội dung đó thuộc cách tổ chức mã nguồn và kế hoạch kiểm thử. Các model nháp được tạo trong add-on, cùng một cơ sở dữ liệu Odoo với model native. MF-04 tiếp nhận bản nháp qua hợp đồng nghiệp vụ riêng, không phải package được gọi để công bố trong MF-02.

## Quy tắc đọc và ghi

| Thao tác | Đọc | Ghi |
| --- | --- | --- |
| Chọn biểu mẫu | View trong phạm vi được cho phép, trường còn tồn tại, kiểu, quyền và căn cứ nền | Không ghi |
| Sửa cấu hình tại UI-02 | Schema đã được cấp | Chỉ sửa bản làm việc trong giao diện |
| Xem trước | Cấu hình đang sửa, quyền thật, vai trò/mẫu hợp lệ và dữ liệu giả được phép | Không ghi nháp, không ghi dữ liệu mẫu |
| Lưu nháp | Cấu hình gốc, tác động, quyền hiện tại, căn cứ nền, phiên bản nháp và yêu cầu đã xử lý | Chỉ ghi dữ liệu nháp và lịch sử yêu cầu theo phương án được chốt, trong cùng giao dịch |
| Duyệt/công bố | Dữ liệu bàn giao từ nháp | Thuộc STD-MF-04, ngoài luồng đang thiết kế |

Máy chủ lọc trường theo cả quyền người gọi lẫn vai trò mẫu trước khi phản hồi. Theo phương án TC-18, khi không đọc được trường nguồn điều kiện, loại cả mục phụ thuộc thay vì đánh giá bằng giá trị bị giới hạn. Cảnh báo không được tiết lộ lại tên hoặc giá trị đã loại.

## Liên kết các sơ đồ

| Nội dung cần đọc | Ảnh | Bản chỉnh sửa |
| --- | --- | --- |
| Ranh giới người dùng, add-on và Odoo | [CTX-02](../SRS/diagrams/CTX-02.svg) | [draw.io](../SRS/diagrams/CTX-02.drawio) |
| Package và phụ thuộc | [PKG-02](diagrams/PKG-02.svg) | [draw.io](diagrams/PKG-02.drawio) |
| Lớp và quan hệ dữ liệu | [Class](diagrams/CLASS-02.svg), [ERD](diagrams/ERD-02.svg) | [Class](diagrams/CLASS-02.drawio), [ERD](diagrams/ERD-02.drawio) |
| Gọi xem trước | [SEQ-Preview](diagrams/SEQ-Preview.svg) | [draw.io](diagrams/SEQ-Preview.drawio) |
| Gọi lưu nháp | [SEQ-Save](diagrams/SEQ-Save.svg) | [draw.io](diagrams/SEQ-Save.drawio) |

## Phần có thể chuẩn bị để bắt đầu code

| Phần việc | Điều kiện trước khi tích hợp |
| --- | --- |
| Khung add-on và nhóm quyền riêng | Thống nhất đường dẫn theo G0-6 rồi kiểm tra cài trên database thử. Giữ nguyên nhóm quyền native. |
| Giao diện tĩnh UI-01 đến UI-04 và dữ liệu có cấu trúc | Có thể chuẩn bị theo hợp đồng dự kiến. Danh sách trường/widget/toán tử vẫn phải lấy từ cấu hình đã được chốt. |
| Kiểm tra cấu hình và đọc schema | Có thể viết kiểm tra kiểu và giao diện hàm. Chỉ nối với form thực sau khi kiểm tra model/view và quyền trên môi trường thử. |
| Xem trước theo quyền | Dùng Studio Lab để giải thích ví dụ. Chốt G0-2 đến G0-4 và bổ sung TC-18 trước khi tích hợp logic chính thức. |
| Lưu nháp, xử lý hai lần lưu và gửi lại | Chờ xác nhận G0-5 trên phương án ERD, Class và Sequence đã tích hợp. Bổ sung cơ chế giao dịch và căn cứ S-06 trước khi triển khai ghi. |
| Công bố, khôi phục và AI | Lập thiết kế riêng cho các luồng tương ứng, giữ đầy đủ phạm vi toàn đồ án. |

Studio Lab hiện là bản thử chỉ đọc hai liên hệ giả với bố cục cố định. Chưa có bằng chứng nó đáp ứng các thao tác sắp xếp, chọn widget hoặc lưu bản nháp tùy ý của add-on đồ án. Cả 18 ca trong [ma trận kiểm thử](../testing/README.md) vẫn chưa chạy cho `erp_studio_student`.

Xem [Fit-Gap](../SRS/Fit-Gap.md), [hợp đồng dự kiến](API-Contract.md), [từ điển dữ liệu](Data-Dictionary.md), [truy vết](../SRS/Traceability.md) và [kết quả rà soát NIC-12](../meetings/2026-12-29-NIC-12-ra-soat-thiet-ke.md).
