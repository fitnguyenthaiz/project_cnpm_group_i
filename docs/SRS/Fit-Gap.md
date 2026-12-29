# Khảo sát và quyết định trước khi triển khai STD-MF-02

**Cập nhật ngày 30/12/2026 · Thái · NIC-12.** Căn cứ gồm đề bài Studio, bộ tài liệu sau khi PR #1 đến #5 được gộp và [kiểm tra Odoo thực tế](../reports/2026-12-30-kiem-tra-Odoo.md) cùng ngày. [Phiếu rà soát](../meetings/2026-12-29-NIC-12-ra-soat-thiet-ke.md) ghi những nội dung cần phối hợp. Các đề xuất G0 chưa có xác nhận tập thể vẫn giữ trạng thái chờ.

## Phần đã quan sát và phần cần xây

| Hạng mục | Căn cứ hiện có | Kết luận cho thiết kế |
| --- | --- | --- |
| Nền tảng | Đã kiểm tra Odoo 19.0-20261215 và PostgreSQL 15.20 trên hai container hiện hữu ngày 30/12/2026. DB healthy, trang đăng nhập phản hồi HTTP 200. | Môi trường cục bộ đang hoạt động. Các kiểm tra Lab được ghi riêng với kiểm thử add-on đồ án. |
| Module nền | Đã xác minh `base`, `web`, `contacts`, `lab_studio_mf02` ở trạng thái installed. `web_studio` là uninstallable. Chưa có `erp_studio_student` trong mã nguồn, danh mục module hoặc registry. | Phần đồ án cần add-on riêng dựa trên `base` và `web`. Studio Lab chỉ minh họa xem trước. |
| Biểu mẫu | Đã xác minh lại `base.view_partner_form` của `res.partner` và bốn trường minh họa ngày 30/12. Mô tả view dưới tài khoản thử đã được khảo sát ở lần thiết lập trước. | Có cơ sở kỹ thuật cho ví dụ Liên hệ. Việc chọn biểu mẫu chính thức còn chờ G0-2. |
| Trường mẫu | `name`, `phone`, `email` có kiểu `char`. `is_company` là `boolean`. Cả bốn không bắt buộc ở cấp model khi kiểm tra ngày 30/12. | Ba trường đầu dùng để hiển thị. `is_company` dùng làm nguồn điều kiện. TC-12 cần mẫu kiểm thử riêng và cần đối chiếu thêm điều kiện ở view. |
| Quyền xem trước | Studio Lab có hai lựa chọn R1/R2, hai mẫu M1/M2 và ba tài khoản thử. Ngày 30/12 đã chạy lại bài kiểm máy chủ đạt 8 tổ hợp và một trường hợp bị từ chối trong giao dịch chỉ đọc. Giao diện cũng đã được xem với bốn lựa chọn vai trò/mẫu. | Đây là bằng chứng của Lab. Quy tắc ẩn Email của Lab không thay quyền của ứng dụng Liên hệ. Chưa chứng minh TC-01 đến TC-18 của add-on đồ án đạt. |
| Lưu nháp | Class, ERD, hợp đồng và Sequence đã có `LayoutDraft`, `LayoutItem`, `VisibilityRule`, `SaveRequest`. Chưa có chức năng lưu tương ứng trên Odoo. | Đã có phương án dữ liệu riêng và lịch sử yêu cầu. Nhóm cần xác nhận G0-5 và cơ chế hiện thực trước khi viết thao tác ghi. |
| Thư mục add-on | [Compose](../../compose.yaml) gắn `./addons` vào `/mnt/extra-addons`. Đề bài đặt add-on đồ án trong `custom_addons/erp_studio_student`. | Đề xuất giữ mount của các bài thực hành và thêm mount riêng cho `custom_addons`. Chưa sửa Compose, cấu hình hoặc volume trong NIC-12. |

## Các quyết định G0

| Mã | Quyết định hoặc phương án để rà soát | Trạng thái | Người theo dõi và bằng chứng cần bổ sung |
| --- | --- | --- | --- |
| G0-1 | Toàn dự án Studio gồm 5 luồng nghiệp vụ chính và 2 luồng AI. Sprint 3 tập trung STD-MF-02. | Đã được Thái xác nhận với giảng viên, ghi nhận trong biên bản trước. | Thái giữ phạm vi này khi tổng hợp kế hoạch các sprint. |
| G0-2 | Liên hệ, `res.partner`, `base.view_partner_form`. Ba trường hiển thị và một trường nguồn điều kiện như bảng trên. | Đã xác minh ví dụ kỹ thuật. Chờ thống nhất phạm vi chính thức. | Tuấn và Trung xác nhận danh sách được dùng, cách đọc view sau kế thừa và phạm vi công ty. |
| G0-3 | Quyền xem trước là phần giao giữa quyền thật của người gọi và vai trò mẫu. R2 loại Email. R1 không cấp thêm quyền. | Đã có bản thử. Chờ chốt ma trận quyền của add-on đồ án. | Thịnh và Thái xác nhận quyền ở mức chức năng, bản ghi, công ty, trường và trường nguồn điều kiện. Bổ sung thử khác công ty và thu hồi quyền. |
| G0-4 | Widget đề xuất gồm mặc định cho `char`, `phone` và `email`. Điều kiện chỉ dùng `eq` với giá trị Boolean trên `is_company`. | Chờ nhóm chốt danh sách. | Thanh và Tuấn thống nhất cách ghi widget mặc định trong schema, mẫu đúng/sai và màn hình sửa lỗi. Trong API minh họa hiện dùng mã `char`. |
| G0-5 | Nhóm phẳng, mỗi mục tối đa một điều kiện. Chỉ lưu nháp, có mô tả tác động, kiểm tra thay đổi đồng thời và xử lý yêu cầu gửi lại. | Đã tích hợp phương án Class, ERD và Sequence. Còn cơ chế thực thi và chính sách cần xác nhận. | Trung và Thịnh cùng nhóm xác nhận SaveRequest, chuẩn hóa nội dung, phương án giữ lịch sử, giao dịch và phối hợp writer nền. Chốt nguồn giá trị hoặc bằng chứng preview còn hiệu lực cho S-06/TC-12/TC-12b. Không tin cờ UI hoặc đưa dữ liệu mẫu vào nháp. |
| G0-6 | Add-on đồ án theo đường dẫn đề bài. Giữ nguyên nơi gắn các add-on thực hành. | Đã chỉ ra chênh lệch cấu hình. Chưa kiểm tra cài/upgrade add-on đồ án. | Thái chuẩn bị mount, `addons_path`, cách quay lại cấu hình và bằng chứng cài trên database thử trước khi áp dụng. |

## Ví dụ chung đang dùng để đối chiếu

| Lựa chọn | M1 · Doanh nghiệp | M2 · Cá nhân |
| --- | --- | --- |
| R1 khi người gọi có quyền đọc cả ba trường | Tên, Điện thoại, Email | Tên, Email |
| R2 hạn chế Email | Tên, Điện thoại | Tên |

Nếu người gọi không có quyền đọc Email, R1 vẫn loại Email. Nếu không có quyền đọc trường nguồn `is_company`, phương án TC-18 là loại cả mục Điện thoại trước khi đánh giá điều kiện trên M1 lẫn M2. Cảnh báo cũng phải giữ giới hạn quyền này.

## Kết luận để bắt đầu triển khai

Có thể chuẩn bị khung add-on, giao diện tĩnh bốn màn hình, định dạng dữ liệu trao đổi và bộ kiểm tra cấu hình với danh sách cho phép được truyền rõ ràng. Phần tích hợp đọc view cần kiểm tra trên môi trường thử đúng quyền trước khi sử dụng dữ liệu thật. [Kiến trúc](../SWD/README.md) ghi cụ thể các bước và điều kiện phụ thuộc.

Trước khi triển khai chính thức quyền xem trước, chốt G0-2 đến G0-4. Trước khi viết chức năng lưu, xác nhận G0-5 trên mô hình đã tích hợp và bổ sung cơ chế giao dịch cụ thể cùng căn cứ S-06. Trước khi cài add-on đồ án, hoàn tất G0-6. Chưa có căn cứ nghiệm thu toàn bộ STD-MF-02 hoặc hai luồng AI.
