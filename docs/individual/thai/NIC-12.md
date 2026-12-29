# Thái · Ngữ cảnh, kiến trúc và rà soát thiết kế

[Sprint 3 · NIC-12](https://fitngthz.atlassian.net/browse/NIC-12) · Hạn trên Jira ngày 29/12/2026 · Cập nhật ngày 29/12/2026.

## Phần đã thực hiện

| Nội dung | Kết quả và lý do |
| --- | --- |
| Sơ đồ ngữ cảnh | Cập nhật [CTX-02.svg](../../SRS/diagrams/CTX-02.svg) và [nguồn draw.io](../../SRS/diagrams/CTX-02.drawio), xác định một ranh giới MF-02, bảy luồng dữ liệu và các kết nối nghiệp vụ dự kiến. Kho nháp được đặt bên trong ranh giới. |
| Sơ đồ gói | Cập nhật [PKG-02.svg](../../SWD/diagrams/PKG-02.svg) và [nguồn draw.io](../../SWD/diagrams/PKG-02.drawio), tách điểm gọi nghiệp vụ, các package con schema/kiểm tra cấu hình/xem trước, dữ liệu nháp, phân quyền và ORM. |
| Quyết định trước code | Cập nhật [Fit-Gap](../../SRS/Fit-Gap.md), giữ G0-1 đã xác nhận và trạng thái chờ của những chính sách chưa được nhóm chốt. |
| Kiến trúc và truy vết | Cập nhật [SWD](../../SWD/README.md) và [Traceability](../../SRS/Traceability.md), đối chiếu dữ liệu, thao tác, màn hình và đủ mã TC-01 đến TC-18. |
| Rà soát bài thành viên | Đọc [PR Thanh](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/1) và [PR Tuấn](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/2), ghi kết quả trong [phiếu rà soát](../../meetings/2026-12-29-NIC-12-ra-soat-thiet-ke.md). Hai PR vẫn chưa gộp. |
| Trình bày bộ sơ đồ | Chuẩn hóa chữ đen và nhãn luồng không có nền trên cả 10 sơ đồ. Dời các nhãn giao đường nối, đồng bộ nguồn chỉnh sửa, SVG, PNG của BFD và [PDF 10 trang](../../reports/So-do-STD-MF-02.pdf). Giữ nguyên nội dung luồng trong bản chung. |

## Cách đối chiếu với đề bài

STD-FR-02 và STD-MF-02 được theo dõi qua năm thao tác từ chọn biểu mẫu tới lưu nháp. STD-RQ-CORE-02 được đối chiếu tại phần kiểm tra kiểu, widget, trường nguồn và dữ liệu xem trước. STD-AC-02 được đối chiếu tại bước lọc máy chủ, đổi vai trò và trường nguồn ngoài quyền. Các yêu cầu toàn vẹn từ mục 4 và 8 được theo dõi thêm qua TC-15 đến TC-17.

Use Case, Activity, luồng màn hình, Class, ERD và hai Sequence đều đã được đọc. PR đang mở được so sánh riêng với bản chung, không thay thế nội dung của các thành viên trong lần tổng hợp này. Biên bản ghi người phối hợp cho từng điểm còn thiếu, chưa ghi nhận cuộc họp hoặc phê duyệt tập thể.

## Phần nào đã đủ căn cứ để bắt đầu code?

Có thể chuẩn bị khung add-on, bốn màn hình tĩnh và giao diện dữ liệu có cấu trúc. Phần đọc schema chỉ tích hợp sau khi kiểm tra form và quyền trên môi trường thử. Trước khi tích hợp quyền xem trước, nhóm cần chốt biểu mẫu, ma trận quyền và danh sách widget/toán tử. Trước khi ghi nháp cần hoàn thiện mô hình lịch sử khóa yêu cầu và cách đối chiếu căn cứ nền.

## Điểm nào còn cần xác nhận hoặc kiểm tra trên Odoo?

Phạm vi 5 luồng nghiệp vụ và 2 luồng AI đã được xác nhận. Các lựa chọn biểu mẫu, quyền mẫu, widget, điều kiện, mẫu bắt buộc, lịch sử yêu cầu và cách bố trí add-on vẫn cần xử lý theo G0. Cần cùng Trung và Thịnh thống nhất ERD/Sequence, cùng Tuấn và Thanh thống nhất ví dụ và nhánh lỗi.

Docker Engine đang dừng ở lượt rà soát này. Không có kết quả chạy Odoo mới. Các kiểm tra XML, ảnh và đường dẫn chỉ là kiểm tra tài liệu. Cả 18 ca kiểm thử của add-on đồ án vẫn giữ trạng thái chưa chạy. Kết quả Studio Lab trong lần thiết lập trước chỉ là kiểm tra sơ bộ môi trường xem trước.

## Liên kết góp ý và phối hợp tiếp

- [Góp ý PR Thanh](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/1#issuecomment-8156758328) đã được phản hồi bằng bản sửa phù hợp. [Phiếu đối chiếu](../../meetings/2026-12-29-NIC-9-ra-soat-phan-hoi.md) ghi bằng chứng của TC-18, gửi lại yêu cầu và đường sửa lỗi lưu. PR vẫn chưa gộp.
- [Phản hồi PR Tuấn](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/2#issuecomment-8171298790) giải thích vai trò, trường, widget, phạm vi và hiện trạng môi trường.
- Trung và Thịnh hoàn thiện thiết kế dữ liệu, Sequence cùng chính sách gửi lại. Thái tổng hợp kết luận sau khi nhận xác nhận. Việc nghiệm thu toàn bộ thiết kế vẫn còn mở.

[Quay lại danh sách nhóm](../README.md)

## Tổng hợp sau gộp ngày 30/12/2026

PR #1 đến #5 đã được gộp. Đã đối chiếu lại bài chính thức của các thành viên, cập nhật README, báo cáo chung, Fit-Gap, bảng truy vết và đặc tả. Thứ tự nhiều nhóm được đưa vào ca kiểm tra TC-03b. Nhãn cảnh báo trong Activity/Flow giữ rõ trạng thái đề xuất G0-5, Package nêu SaveRequest theo thiết kế dữ liệu đã tích hợp. PDF chung được xuất lại từ đủ 10 SVG.

Đã kiểm tra Odoo đang chạy và bài kiểm Lab chỉ đọc đạt 8 tổ hợp cùng một trường hợp từ chối. Giao diện đã được xem với bốn lựa chọn R1/R2 và M1/M2. Chưa cài hoặc viết add-on erp_studio_student, chưa chạy 18 ca kiểm thử chính thức. Các nhận xét Docker dừng hoặc PR chưa gộp ở các mục trên ghi nhận lượt rà soát trước.

[Kết quả sau gộp](../../meetings/2026-12-30-ra-soat-sau-gop.md) và [phiếu kiểm tra Odoo](../../reports/2026-12-30-kiem-tra-Odoo.md) giữ bằng chứng và những phần còn cần nhóm xác nhận.
