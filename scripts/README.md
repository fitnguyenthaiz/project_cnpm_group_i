# Xuất PDF sơ đồ

Script đọc mười tệp SVG trong tài liệu và tạo `docs/reports/So-do-STD-MF-02.pdf`. Nguồn SVG được giữ nguyên. PDF giữ văn bản có thể tìm kiếm, nét đứt và đầu mũi tên.

## Môi trường đã sử dụng

| Thành phần | Bản đã chạy |
|---|---|
| Node.js | 24.24.0 |
| Playwright | 1.62.1 |
| pdf-lib | 1.17.1 |
| Trình duyệt | Microsoft Edge trên Windows, chạy ẩn |

Các thư viện được khai báo cố định trong `package.json`. Có thể cài bằng npm trong thư mục `scripts`.

```powershell
Set-Location scripts
npm install
npm run export-pdf
```

Trên Windows, script mặc định dùng Microsoft Edge đã cài. Trên hệ điều hành khác, script dùng Chromium do Playwright quản lý. Có thể cài Chromium và chọn kênh này trên Windows bằng các lệnh sau khi đã vào thư mục `scripts`.

```powershell
npm exec -- playwright install chromium
$env:STUDIO_PDF_BROWSER_CHANNEL = 'chromium'
npm run export-pdf
```

Để ghi sang một tệp khác khi kiểm tra, truyền đường dẫn sau tên lệnh.

```powershell
npm run export-pdf -- ./So-do-kiem-tra.pdf
```

Đường dẫn đầu ra tùy chọn được tính từ thư mục đang chạy lệnh. Script tự tìm nguồn SVG theo vị trí trong kho mã.

## Cách trình bày và giới hạn

Mỗi sơ đồ chiếm một trang, theo thứ tự BFD, Context, Use Case, Activity, Flow, Package, Class, ERD, Sequence xem trước và Sequence lưu nháp. Kích thước trang theo tỉ lệ từng sơ đồ để giữ chữ rõ. Một số trang dài và lớn hơn A3. Khi in có thể chọn thu vừa trang, nhưng chữ sẽ nhỏ hơn.

Nguồn sử dụng font Arial. Máy thiếu Arial có thể dùng font thay thế, làm thay đổi chiều rộng hoặc cách hiển thị chữ dù nội dung SVG được giữ nguyên. Nên xem lại PDF sau khi xuất trên máy khác, nhất là các nhãn gần mũi tên và đường dọc.

Bản PDF tích hợp đã được kiểm tra đủ mười trang, đủ 786 phần tử chữ từ nguồn SVG và không có ảnh raster. Script tự kiểm số trang và bảo toàn tệp nguồn trong mỗi lần chạy. Các kiểm tra nội dung và bố cục của bản đã nộp vẫn cần được thực hiện lại khi nguồn sơ đồ thay đổi.

## Kiểm tra Studio Lab

Script Python dùng bài kiểm đã có trong add-on Lab, chạy trong giao dịch chỉ đọc và rollback khi kết thúc. Thông tin kết nối lấy từ môi trường bên trong container, không xuất mật khẩu. Không tạo, khởi động hoặc nâng cấp dịch vụ. Chạy từ thư mục gốc của kho mã khi container và tài nguyên Lab đã có.

```powershell
python scripts/check_odoo_lab.py
```

Có thể chọn container và cơ sở dữ liệu hiện hữu bằng các tham số sau.

```powershell
python scripts/check_odoo_lab.py --container odoo-lab-web-1 --database project_cnpm_group_i
```

Kết quả Lab được ghi riêng với 18 ca kiểm thử của add-on đồ án. [Phiếu kiểm tra ngày 30/12/2026](../docs/reports/2026-12-30-kiem-tra-Odoo.md) giải thích phạm vi và kết quả đã lưu.
