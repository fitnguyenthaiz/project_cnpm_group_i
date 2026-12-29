# Chạy Odoo 19 trên Windows bằng Docker Compose

Mở Docker Desktop và đợi Docker Engine sẵn sàng. Trong File Explorer, mở thư mục `project_cnpm_group_i` chứa `compose.yaml`, gõ `powershell` vào thanh địa chỉ và nhấn Enter.

Ngày 27/12/2026, nhóm đã kiểm tra Odoo **19.0-20261215** và PostgreSQL **15** trên máy của Thái. Đây là kết quả kiểm tra môi trường nền. Chức năng STD-MF-02 cần được kiểm tra riêng khi có mã nguồn.

Ngày 30/12/2026 đã kiểm tra lại môi trường hiện hữu, xác nhận Odoo 19.0-20261215 và PostgreSQL 15.20 đang chạy. Studio Lab đã cài và bài kiểm chỉ đọc đạt 8 tổ hợp cùng một trường hợp từ chối. Xem [phiếu kiểm tra](../reports/2026-12-30-kiem-tra-Odoo.md) để phân biệt kết quả Lab với add-on đồ án chưa triển khai.

## 1. Kiểm tra trước khi chạy

```powershell
docker info --format '{{.ServerVersion}}'
docker compose version
docker compose ls --all
docker volume ls --filter 'label=com.docker.compose.project=odoo-lab'
Test-Path -LiteralPath '.env' -PathType Leaf
Test-Path -LiteralPath 'config/odoo.conf' -PathType Leaf
```

**Máy đã chạy dự án.** Nếu cả hai tệp đều có và dự án `odoo-lab` trỏ đúng thư mục, giữ nguyên cấu hình và chuyển đến bước 2. Nếu đã có dữ liệu nhưng thiếu tệp, hãy khôi phục cấu hình cũ trước. Đổi mật khẩu ở `.env` không tự đổi mật khẩu PostgreSQL trong cơ sở dữ liệu đã tạo.

**Máy mới tải mã nguồn.** Compose dùng tên cố định `odoo-lab`. Nếu đã có dự án cùng tên ở thư mục khác hoặc volume chưa rõ nguồn gốc, dừng tại đây để tránh dùng nhầm dữ liệu. Nếu máy chưa có dữ liệu của dự án, tạo các tệp còn thiếu bằng lệnh sau.

```powershell
if (-not (Test-Path -LiteralPath '.env')) {
    Copy-Item -LiteralPath '.env.example' -Destination '.env'
}
if (-not (Test-Path -LiteralPath 'config/odoo.conf')) {
    Copy-Item -LiteralPath 'config/odoo.conf.example' -Destination 'config/odoo.conf'
}
```

Mở hai tệp vừa tạo bằng trình soạn thảo. Thay các giá trị `REPLACE_...` bằng hai mật khẩu dài, ngẫu nhiên và khác nhau. `ODOO_DB_PASSWORD` trong `.env` dùng để Odoo kết nối PostgreSQL. `admin_passwd` trong `config/odoo.conf` là **Master Password** để quản lý cơ sở dữ liệu. Giữ hai tệp trên máy, tránh đưa mật khẩu vào Git, Jira hoặc ảnh chụp màn hình.

## 2. Khởi động và kiểm tra

Chạy lần lượt và dừng nếu lệnh báo lỗi. `config --quiet` kiểm tra cấu hình mà không in nội dung chứa mật khẩu.

```powershell
docker compose config --quiet
docker compose up -d --wait --wait-timeout 120
docker compose ps
docker compose exec -T web odoo --version
$port = (docker compose port web 8069).Split(':')[-1]
$url = "http://127.0.0.1:$port/web/login"
(Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 30).StatusCode
```

Kiểm tra `db` hiển thị `healthy` và `web` đang chạy. Dịch vụ web có thể cần thêm vài giây để nhận yêu cầu. Mã HTTP `200` cho biết trang đã phản hồi. Mở [Odoo trên cổng mặc định](http://127.0.0.1:8069/web/login) hoặc dùng `Start-Process $url` nếu đổi cổng.

- **Đã có cơ sở dữ liệu** — chọn đúng cơ sở dữ liệu và đăng nhập bằng tài khoản Odoo. Trên máy của Thái, tên cơ sở dữ liệu là `project_cnpm_group_i`. Nếu dữ liệu cũ không xuất hiện, kiểm tra lại dự án và volume trước khi tạo mới.
- **Lần đầu trên máy trống** — mở `/web/database/manager` trên cùng địa chỉ, chọn tạo mới hoặc khôi phục bản sao lưu được nhóm cho phép vào tên mới. Khi tạo mới, nhập Master Password, tên cơ sở dữ liệu, tài khoản quản trị Odoo và mật khẩu đăng nhập riêng. Chọn quốc gia Việt Nam, ngôn ngữ phù hợp và bỏ chọn dữ liệu demo nếu cần môi trường sạch.

## 3. Dừng và xử lý sự cố

- Kết thúc buổi làm việc bằng `docker compose stop`. Dữ liệu PostgreSQL và tệp Odoo nằm trong hai volume `db_data` và `odoo_data`. Dùng lại bước 2 để khởi động.
- Nếu trang chưa mở, chạy `docker compose ps -a` và xem tại máy bằng `docker compose logs --tail 60 db web`. Kiểm tra Docker Desktop, hai tệp cấu hình và cổng đang dùng. Nếu cổng bị chiếm, đổi `ODOO_HTTP_PORT` trong `.env` rồi chạy lại bước 2. Che thông tin nhạy cảm trước khi chia sẻ nhật ký.
- Trước khi thay đổi cấu trúc dữ liệu, tạo bản sao lưu dạng ZIP có cả filestore từ trang quản lý cơ sở dữ liệu và lưu ngoài kho Git. Giữ nguyên volume khi xử lý lỗi.

## 4. Vị trí add-on

Compose hiện gắn `./addons` vào `/mnt/extra-addons`. Thư mục `custom_addons/` trong hướng dẫn môn học chưa được gắn vào container. Nếu chọn thư mục này, nhóm cần cập nhật đường dẫn gắn và `addons_path` cho khớp trước khi cài thử `erp_studio_student`.
