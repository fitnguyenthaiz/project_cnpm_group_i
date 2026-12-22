# Odoo 19 Community – Studio Form Layout & Preview

## Giới thiệu

Đây là repository đồ án môn Công nghệ phần mềm của Nhóm I, sử dụng Odoo 19 Community làm nền tảng khảo sát và phát triển phần mở rộng.

Chủ đề nhóm lựa chọn thuộc phân hệ **Studio**:

> **STD-MF-02 – Thiết kế bố cục biểu mẫu và xem trước**

Mục tiêu là nghiên cứu cách người thiết kế sắp xếp trường trên biểu mẫu, cấu hình điều kiện hiển thị và xem trước bản nháp theo vai trò người dùng. Đây là đề tài học phần, không phải bản thay thế cho Odoo Studio thương mại.

## Mục tiêu

- Sắp xếp trường và nhóm trường trên biểu mẫu.
- Thiết lập thứ tự hiển thị và thứ tự nhập liệu.
- Chọn widget trong danh sách được cho phép.
- Cấu hình quy tắc ẩn hoặc hiện trường.
- Xem trước bố cục theo vai trò và dữ liệu mẫu.
- Lưu bản thiết kế ở dạng nháp kèm mô tả tác động.
- Kiểm tra quyền truy cập và các lỗi cấu hình trước khi chuyển sang bước duyệt.

## Phạm vi chức năng

Luồng **STD-MF-02** dự kiến gồm năm bước:

1. Chọn module, màn hình biểu mẫu và phiên bản nền.
2. Sắp xếp các trường, nhóm trường, widget và thứ tự nhập.
3. Cấu hình điều kiện hiển thị trong phạm vi được hỗ trợ.
4. Xem trước bản nháp với vai trò và bản ghi mẫu.
5. Lưu bản thiết kế cùng mô tả tác động.

Việc duyệt và công bố cấu hình thuộc luồng **STD-MF-04**, không thuộc phạm vi chính của STD-MF-02.

## Nguyên tắc thiết kế

### Bản xem trước không ảnh hưởng biểu mẫu đang sử dụng

Các thay đổi bố cục chỉ áp dụng trên bản nháp hoặc môi trường xem trước. Preview không được ghi đè biểu mẫu đang chạy hoặc làm thay đổi dữ liệu nghiệp vụ thật.

### Quyền truy cập được kiểm tra ở máy chủ

Khi xem trước theo vai trò hạn chế, trường và dữ liệu không thuộc quyền truy cập phải bị loại bỏ từ phía máy chủ. Chỉ ẩn trường trên giao diện là chưa đủ.

### Điều kiện hiển thị bị giới hạn

Điều kiện ẩn/hiện dự kiến dùng một tập quy tắc và toán tử được cho phép. Hệ thống không nhận hoặc thực thi mã Python, SQL, JavaScript hay HTML tùy ý từ người dùng.

### Lỗi cấu hình cần được phát hiện

Một số tình huống cần được kiểm tra gồm:

- Trường bắt buộc bị ẩn nhưng chưa có giá trị hợp lệ.
- Điều kiện hiển thị tham chiếu đến trường đã bị xóa.
- Kiểu dữ liệu của điều kiện không phù hợp với trường.
- Widget hoặc toán tử không nằm trong danh sách cho phép.
- Phiên bản nền thay đổi trong khi bản nháp đang được chỉnh sửa.

## Nền tảng và công cụ

Cấu hình hiện có trong repository sử dụng:

- Odoo 19.0 Community
- PostgreSQL 15
- Docker Compose
- Git và GitHub

Addon Studio dự kiến có tên `erp_studio_student`, với các dependency dự kiến là `base` và `web`. Addon này chưa được mô tả như một tính năng đã cài đặt hoặc chạy thành công.

Các đối tượng Odoo dự kiến cần khảo sát gồm `ir.model`, `ir.model.fields` và `ir.ui.view`.

## Cấu trúc repository hiện tại

```text
.
├── addons/
│   ├── lab_equipment/       # Addon thực hành quản lý thiết bị
│   └── lab_sale_extension/  # Addon thực hành mở rộng Sales Order
├── config/
│   └── odoo.conf.example    # Cấu hình Odoo mẫu
├── .env.example             # Biến môi trường mẫu
├── .gitignore
├── compose.yaml             # Cấu hình Docker Compose
├── LICENSE
└── README.md

