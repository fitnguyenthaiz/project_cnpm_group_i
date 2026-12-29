# Studio trên Odoo · Nhóm I CNPM

Đề tài xây dựng add-on cho Odoo Community, hỗ trợ người được phân quyền thiết kế và quản lý cấu hình biểu mẫu nghiệp vụ. Phạm vi toàn dự án gồm **5 luồng nghiệp vụ chính và 2 luồng AI** theo tài liệu môn học.

Sprint 3, từ ngày 23 đến 30/12/2026, tập trung vào **STD-MF-02 · Thiết kế bố cục biểu mẫu và xem trước**. Người thiết kế chọn một biểu mẫu có sẵn, sắp xếp trường và nhóm, cấu hình hiển thị, xem trước theo vai trò rồi lưu nháp kèm mô tả tác động. Bản nháp được giữ riêng với biểu mẫu đang sử dụng.

## Tình trạng hiện tại

Ngày 30/12/2026, bộ thiết kế của năm thành viên đã được gộp vào kho chung qua PR #1 đến #5. Các tài liệu được đối chiếu lại sau khi gộp.

| Hạng mục | Kết quả hiện có |
| --- | --- |
| Yêu cầu và thiết kế MF-02 | Có đặc tả năm thao tác, 10 sơ đồ, hợp đồng xử lý, từ điển dữ liệu và kế hoạch 18 ca kiểm thử cùng các biến thể. |
| Môi trường cục bộ | Odoo 19.0-20261215 và PostgreSQL 15.20 đang chạy bằng Docker Compose trên máy Thái. |
| Minh họa chạy trên Odoo | Studio Lab đã cài, có hai liên hệ giả M1/M2 và lựa chọn xem trước R1/R2. Bài kiểm máy chủ đạt 8 tổ hợp và một trường hợp từ chối. |
| Add-on đồ án | Chưa có mã hoặc module cài đặt mang tên `erp_studio_student`. Trình chỉnh bố cục và chức năng lưu nháp còn ở bước thiết kế. |
| Kiểm thử chính thức | TC-01 đến TC-18 và các biến thể chưa chạy trên add-on đồ án. Kết quả Lab được ghi riêng. |
| Chính sách trước triển khai | G0-1 về phạm vi đã được xác nhận. G0-2 đến G0-6 còn nội dung cần nhóm thống nhất hoặc kiểm tra. |

Xem [báo cáo Sprint 3](docs/reports/README.md), [kết quả kiểm tra Odoo](docs/reports/2026-12-30-kiem-tra-Odoo.md) và [các quyết định còn mở](docs/SRS/Fit-Gap.md). Việc gộp tài liệu chưa phải kết luận nghiệm thu chức năng.

## Phạm vi chức năng

| Mã | Nội dung |
| --- | --- |
| STD-MF-01 | Đề xuất trường dữ liệu tùy biến. |
| STD-MF-02 | Thiết kế bố cục, xem trước theo vai trò và lưu nháp. |
| STD-MF-03 | Cấu hình kiểm tra và tuyến duyệt. |
| STD-MF-04 | Duyệt và công bố cấu hình. |
| STD-MF-05 | Khôi phục hoặc ngừng cấu hình. |
| STD-MF-06 · STD-AI-01 | Chuyển mô tả tùy biến thành đề xuất cấu hình có cấu trúc bằng mô hình tự huấn luyện. |
| STD-MF-07 · STD-AI-02 | Gợi ý giá trị trường đúng kiểu từ ngữ cảnh hồ sơ bằng mô hình tự huấn luyện. |

Trong MF-02, xem trước chỉ đọc dữ liệu được phép. Lưu nháp chỉ ghi cấu hình custom và lịch sử yêu cầu. Máy chủ phải kiểm tra quyền, kiểu dữ liệu, widget, điều kiện, phiên bản và yêu cầu gửi lại. Việc áp dụng cấu hình lên biểu mẫu đang dùng thuộc MF-04.

## Đọc tài liệu

1. Mở [mục lục dự án](docs/README.md) và [đặc tả STD-MF-02](docs/SRS/STD-MF-02.md) để hiểu cách sử dụng.
2. Mở [trình xem 10 sơ đồ](docs/So-do.html) trên máy hoặc [PDF tổng hợp](docs/reports/So-do-STD-MF-02.pdf) để thuyết trình. Bản chỉnh sửa nằm cùng thư mục với SVG, dùng `.xml` cho BFD và `.drawio` cho các hình còn lại.
3. Đối chiếu [thiết kế phần mềm](docs/SWD/README.md), [hợp đồng xử lý](docs/SWD/API-Contract.md), [từ điển dữ liệu](docs/SWD/Data-Dictionary.md) và [bảng truy vết](docs/SRS/Traceability.md) trước khi viết mã.
4. Dùng [ma trận kiểm thử](docs/testing/README.md) để chuẩn bị dữ liệu và ghi kết quả thực tế khi add-on đã sẵn sàng.

Các sơ đồ dùng trắng đen. Tên luồng dùng chữ đen và không có nền. Khi chỉnh nguồn, cần xuất lại các bản xem tương ứng để giữ nội dung thống nhất.

## Chạy môi trường Odoo

Thực hiện phần chuẩn bị trong [hướng dẫn Docker](docs/SWD/Runbook.md) trước, nhất là khi máy đã có dữ liệu. Giữ `.env` và `config/odoo.conf` trên máy, sử dụng mật khẩu riêng và tránh đưa vào Git.

Với máy đã cấu hình dự án, mở Docker Desktop rồi chạy tại thư mục chứa `compose.yaml`.

```powershell
docker compose config --quiet
docker compose up -d --wait --wait-timeout 120
docker compose ps
```

Mở Odoo tại `http://localhost:8069`. Trên máy Thái, cơ sở dữ liệu đang dùng là `project_cnpm_group_i`. Menu **Studio Lab → Xem trước Liên hệ** mở bản minh họa đã cài. Hướng dẫn riêng và bài kiểm nằm tại [add-on Studio Lab](addons/lab_studio_mf02/README.md).

R1 giữ giới hạn quyền thật của tài khoản. R2 giới hạn thêm Email trong kết quả Lab. M1 là doanh nghiệp, M2 là cá nhân. Điều kiện minh họa chỉ hiện Điện thoại với doanh nghiệp. Lab hiện dùng bố cục cố định, chưa cung cấp công cụ chỉnh bố cục hoặc lưu nháp của đề tài.

## Cấu trúc kho mã

```text
.
├── addons/
│   ├── lab_equipment/
│   ├── lab_sale_extension/
│   └── lab_studio_mf02/
├── config/odoo.conf.example
├── docs/
│   ├── SRS/
│   ├── SWD/
│   ├── testing/
│   ├── individual/
│   ├── meetings/
│   └── reports/
├── scripts/
├── .env.example
└── compose.yaml
```

`custom_addons/erp_studio_student` là vị trí dự kiến của add-on đồ án theo đề bài. Hiện Compose mới gắn thư mục `addons` vào container. Việc bổ sung đường dẫn và kiểm tra cài đặt được theo dõi ở G0-6.

## Làm việc nhóm

Mỗi thành viên làm trên nhánh riêng, gửi PR về kho gốc và ghi mã Jira, nội dung thay đổi, cách kiểm tra cùng điểm còn chờ xác nhận. Thành viên đồng bộ `main` sau khi PR đã được gộp. Xem [quy trình Git và GitHub](docs/CONTRIBUTING.md) và [báo cáo cá nhân](docs/individual/README.md).
