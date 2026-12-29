# Kiểm tra Odoo và hướng dẫn trình bày kết quả

**Ngày 30/12/2026 · Môi trường cục bộ của nhóm · STD-MF-02**

## Kết quả kiểm tra thực tế

| Hạng mục | Kết quả |
| --- | --- |
| Nền tảng | Odoo 19.0-20261215 và PostgreSQL 15.20. Hai container hiện hữu đang chạy, database healthy. |
| Kết nối | Trang đăng nhập tại localhost cổng 8069 phản hồi HTTP 200. |
| Cơ sở dữ liệu | `project_cnpm_group_i`. Giữ nguyên dữ liệu và volume hiện hữu. |
| Module đã cài | `base`, `web`, `contacts`, `lab_studio_mf02`. |
| Studio Enterprise | `web_studio` có trạng thái `uninstallable` trên môi trường hiện tại. |
| Add-on đồ án | Chưa có module `erp_studio_student` trong mã nguồn hoặc danh mục module. Registry chưa có model tiền tố `erp.studio` hoặc `erp_studio`. |
| Form khảo sát | `base.view_partner_form` của `res.partner`. Có `name`, `phone`, `email` kiểu char và `is_company` kiểu Boolean. Cả bốn không bắt buộc ở cấp model. |
| Tài nguyên Lab | Một mẫu STUDIO-M1, một mẫu STUDIO-M2, ba tài khoản thử nội bộ và hai nhóm quyền Lab. Có menu Studio Lab và action xem trước Liên hệ. |
| Cấu hình add-on | `addons` được gắn vào `/mnt/extra-addons`. `custom_addons` chưa được gắn và chưa có add-on đồ án để cài. |

Lượt kiểm tra giữ nguyên module đã cài, quyền, mật khẩu, cấu hình container và dữ liệu nghiệp vụ. Không cần thay môi trường hiện hữu để chạy bản minh họa. Phần cần điều chỉnh hiện tại là tài liệu mô tả tiến độ và phân biệt Lab với add-on chính.

## Bài kiểm máy chủ

Đã chạy bài kiểm có sẵn tại [checks/preview.py](../../addons/lab_studio_mf02/checks/preview.py) với từng tài khoản thử thường, không có quyền quản trị hệ thống và không nâng quyền khi gọi preview. Bài kiểm được bọc trong giao dịch `READ ONLY` và kết thúc bằng rollback.

| Tài khoản thử | Vai trò | M1 · Doanh nghiệp | M2 · Cá nhân |
| --- | --- | --- | --- |
| Thiết kế | R1 | Tên, Điện thoại, Email | Tên, Email |
| Thiết kế | R2 | Tên, Điện thoại | Tên |
| Giới hạn | R1 | Tên, Điện thoại | Tên |
| Giới hạn | R2 | Tên, Điện thoại | Tên |

Đạt đủ 8 tổ hợp ở bảng trên. Tài khoản Nhân viên không thấy menu Lab và bị từ chối khi gọi preview trực tiếp, đạt một trường hợp từ chối.

Có thể chạy lại qua script trong kho mã. Script chỉ sử dụng container đang có, giữ thông tin kết nối trong container và xuất kết quả tóm tắt.

```powershell
python scripts/check_odoo_lab.py
```

[Kết quả JSON đã lưu](evidence/2026-12-30-odoo-lab.json) của lần kiểm tra này có `preview_combinations_passed = 8`, `access_denial_cases_passed = 1`, `sample_counts = {M1: 1, M2: 1}`, `project_models = []` và `read_only = true`. Script không khởi động, tạo lại hoặc nâng cấp dịch vụ. Nếu môi trường đã đổi hoặc thiếu tài nguyên Lab, kết quả cần được kiểm tra lại.

## Quan sát giao diện

Đã mở menu Studio Lab trong phiên Odoo hiện hữu và kiểm tra đủ bốn lựa chọn R1/M1, R2/M1, R2/M2, R1/M2. Kết quả khớp ma trận hiển thị ở trên. Việc xem bằng phiên hiện hữu chỉ xác nhận giao diện. Bằng chứng quyền tài khoản thường dựa trên bài kiểm máy chủ riêng.

Trong Lab đang chạy, Email giả của M1 là `demo@example.invalid`, của M2 là `personal@example.invalid`. Giá trị `person@example.invalid` trong kế hoạch kiểm thử add-on là một fixture dự kiến khác. Các giá trị này đều thuộc dữ liệu giả. Khi chạy TC chính thức cần ghi đúng fixture đã chọn.

## Đối chiếu với thiết kế của nhóm

| Nội dung thiết kế | Hiện trạng Odoo | Việc tiếp theo |
| --- | --- | --- |
| Chọn form và căn cứ nền | Đã khảo sát form Liên hệ, Lab dùng form cố định. | Xây UI-01 và đọc schema sau khi phạm vi G0-2 được xác nhận. |
| Sắp trường, nhóm, thứ tự nhập và widget | Lab có bố cục cố định, chưa có trình chỉnh. | Xây UI-02, kiểm tra cấu hình và thứ tự nhóm theo thiết kế. |
| Điều kiện hiển thị | Lab có quy tắc cố định, chỉ hiện Điện thoại với doanh nghiệp. | Chốt allowlist G0-4 và xây cấu hình điều kiện có kiểm tra kiểu. |
| Xem trước theo quyền | Có minh họa R1/R2, hai mẫu và giao quyền tài khoản với vai trò mẫu trong Lab. | Tích hợp preview cho cấu hình đang sửa, kiểm thêm phạm vi công ty, thu hồi quyền và nguồn điều kiện bị cấm. |
| Lưu nháp và SaveRequest | Đã có Class, ERD, Sequence và hợp đồng dự kiến. Chưa có model hoặc chức năng tương ứng. | Xác nhận G0-5, bổ sung căn cứ S-06, rồi triển khai và chạy TC-13 đến TC-17. |
| Cài add-on đồ án | Chưa có mã `erp_studio_student`. | Hoàn tất G0-6 và thử cài trên cơ sở dữ liệu thử trước khi dùng môi trường chung. |

Quyền ẩn Email của Lab chỉ giới hạn dữ liệu do Lab trả về. Ứng dụng Liên hệ gốc tiếp tục dùng quyền Odoo của tài khoản. Lab chưa phải trình thiết kế Studio hoàn chỉnh. **18 ca kiểm thử chính thức và các biến thể vẫn chưa chạy trên add-on đồ án.**

## Cách trình bày khi giảng viên hỏi

> Nhóm đã dựng môi trường Odoo Community bằng Docker và khảo sát biểu mẫu Liên hệ. Trên Odoo đã có bản minh họa xem trước với hai mẫu doanh nghiệp, cá nhân và hai vai trò. Khi đổi vai trò hạn chế, Email được loại khỏi kết quả. Khi chọn mẫu cá nhân, Điện thoại được ẩn theo điều kiện minh họa. Bài kiểm máy chủ đã đạt tám tổ hợp và một trường hợp từ chối quyền. Trong tuần này nhóm đã hoàn thành, rà soát và gộp bộ sơ đồ cùng thiết kế dữ liệu. Phần chỉnh bố cục và lưu nháp của add-on chính sẽ được triển khai sau khi chốt các chính sách còn mở.

## Trình diễn trong vài phút

1. Mở Odoo đang chạy tại `http://localhost:8069`, chọn **Studio Lab → Xem trước Liên hệ**.
2. Chọn R1 và M1 để thấy Tên, Điện thoại, Email.
3. Giữ M1, chuyển R2 để thấy Email được loại.
4. Giữ R2, chọn M2 để chỉ còn Tên.
5. Chuyển R1 trên M2 để thấy Tên và Email, Điện thoại tiếp tục ẩn.
6. Mở PDF sơ đồ và báo cáo để giải thích phần đang thiết kế. Nêu rõ các thao tác chỉnh bố cục và lưu nháp chưa có trên Lab.

Xem [hướng dẫn Lab](../../addons/lab_studio_mf02/README.md), [báo cáo Sprint 3](README.md) và [Fit-Gap](../SRS/Fit-Gap.md).
