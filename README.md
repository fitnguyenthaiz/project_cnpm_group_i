# Odoo 19 Community – ERP Lab & Custom Module Development

Dự án thực hành triển khai **Odoo 19.0 Community** và **PostgreSQL 15** bằng **Docker Compose**, vận hành quy trình ERP liên thông và phát triển custom addon chuẩn Odoo 19 có thể quản lý bằng Git.

- **Phiên bản cố định:** `odoo:19.0` (Community – LGPL-3) & `postgres:15`
- **Hệ điều hành hỗ trợ:** macOS (Apple Silicon ARM64 / Intel) và Windows 10/11 (WSL 2)
- **Mục tiêu:** Dựng môi trường local có lưu trữ persistent, thực hành nghiệp vụ P2P/O2C/MRP và xây dựng custom module có kiểm thử tự động.

---

## Kiến trúc hệ thống

```text
Web Browser (http://localhost:8069)
        │
        ▼ (127.0.0.1:8069)
┌─────────────────────────────────────────────────────┐
│                   Docker Compose                    │
│                                                     │
│  ./addons ────────▶ [ Odoo 19.0 ] ◀──── ./config/   │
│  (Custom Addons)    │  Sales, CRM │     odoo.conf   │
│                     │  Purchase   │                 │
│                     │  Inventory  │                 │
│                     │  Custom App │                 │
│                     └──────┬──────┘                 │
│                            │ :5432 (internal)       │
│  odoo_data ─────────┘      ▼                        │
│  (Filestore)       [ PostgreSQL 15 ] ◀── db_data    │
│                       (odoo_lab)        (DB Volume) │
└─────────────────────────────────────────────────────┘
```

- **Odoo (`web`):** Chỉ bind vào `127.0.0.1` trên máy host để tránh mở lab ra mạng LAN.
- **PostgreSQL (`db`):** Giao tiếp nội bộ qua Docker DNS (`HOST=db`, port `5432`), không publish cổng ra ngoài.
- **Lưu trữ bền vững:** Dữ liệu DB (`db_data`) và tệp đính kèm (`odoo_data`) nằm trên named volumes; thư mục `addons/` được bind mount để phát triển trực tiếp.

---

## Yêu cầu hệ thống

| Thành phần | Đề xuất cho môi trường Lab |
| :--- | :--- |
| **CPU** | 4 luồng trở lên (bật Intel VT-x / AMD-V trên Windows) |
| **RAM** | Tối thiểu 8 GB (khuyến nghị 16 GB; cấp 4–6 GB cho Docker) |
| **Ổ đĩa trống** | 15–25 GB (chứa Docker image, dữ liệu và backup) |
| **Công cụ** | Docker Desktop, Git, VS Code, trình duyệt web |

---

## Cấu trúc thư mục

```text
odoo-lab/
├── compose.yaml                 # Cấu hình dịch vụ Odoo 19.0 & PostgreSQL 15
├── .env.example                 # Biến môi trường mẫu (copy thành .env)
├── .gitignore                   # Bỏ qua secrets, backup và file tạm
├── config/
│   └── odoo.conf.example        # Cấu hình Odoo mẫu (copy thành odoo.conf)
├── addons/
│   ├── lab_equipment/           # Custom addon: Quản lý thiết bị CNTT
│   └── lab_sale_extension/      # Custom addon: Mở rộng Sales Order (Project Code)
├── backups/                     # Thư mục lưu file backup (không commit)
├── docs/                        # Tài liệu dự án (SRS, SWD, TEST_PLAN, DATA_DICTIONARY, ROLE_MATRIX, DEPLOYMENT)
└── README.md
```

---

## Hướng dẫn cài đặt và khởi chạy

### 1. Clone repository

```bash
git clone <URL_REPOSITORY_CUA_BAN>
cd odoo-lab
```

### 2. Tạo file cấu hình từ mẫu

Tạo `.env` và `config/odoo.conf` từ các file `.example`, sau đó thay đổi mật khẩu mặc định bằng các chuỗi ngẫu nhiên đủ mạnh (khác nhau giữa mật khẩu DB và Master Password):

```bash
# macOS / Linux / WSL
cp .env.example .env
cp config/odoo.conf.example config/odoo.conf
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
Copy-Item config/odoo.conf.example config/odoo.conf
```

> **Lưu ý bảo mật:** Tuyệt đối không commit `.env`, `config/odoo.conf`, file backup hoặc dữ liệu thật lên Git.

### 3. Khởi động container

```bash
docker compose config --quiet
docker compose pull
docker compose up -d
docker compose ps
```

Kiểm tra log khởi động:

```bash
docker compose logs --tail=100 web
docker compose logs --tail=50 db
```

### 4. Khởi tạo cơ sở dữ liệu

Truy cập **http://localhost:8069** (hoặc `http://127.0.0.1:8069`) và điền thông tin khởi tạo:

- **Master Password:** Giá trị `admin_passwd` trong `config/odoo.conf`
- **Database Name:** `odoo_lab`
- **Email / Password:** Tài khoản quản trị lab (ví dụ `admin@example.test`)
- **Country:** `Vietnam` | **Currency:** `VND` | **Timezone:** `Asia/Ho_Chi_Minh`
- **Demo Data:** Bỏ chọn để thực hành từ dữ liệu sạch

---

## Quy trình nghiệp vụ ERP (Standard Modules)

Các ứng dụng chuẩn cần cài đặt trong **Apps**: `Contacts`, `CRM`, `Sales`, `Purchase`, `Inventory`, `Invoicing` (tùy chọn: `Manufacturing`, `Employees`, `Project`).

1. **Purchase-to-Pay (P2P):** Tạo RFQ → Confirm thành PO → Nhập kho (Receipt) → Tạo & ghi sổ Vendor Bill → Thanh toán.
2. **Order-to-Cash (O2C):** CRM Opportunity → Quotation → Sales Order → Xuất kho (Delivery) → Tạo & ghi sổ Customer Invoice → Thanh toán/Đối soát.
3. **Manufacturing (Tùy chọn):** Khai báo BOM (`KIT-01` = `1 P001` + `1 P002`) → Tạo và hoàn tất Manufacturing Order (MO).

---

## Các Custom Addons

### 1. `lab_equipment` – Quản lý thiết bị CNTT
- **Mục đích:** Quản lý danh mục thiết bị nội bộ độc lập với Inventory (`lab.equipment.category`, `lab.equipment`).
- **Tính năng chính:**
  - Mã thiết bị duy nhất (`UNIQUE`), ràng buộc số lượng dương và đơn giá không âm bằng `models.Constraint` (Odoo 19).
  - Tự động tính `total_value = quantity * unit_price` (VND, `store=True`).
  - Trạng thái thiết bị (`Available`, `In Use`, `Maintenance`), hỗ trợ lọc, nhóm và Archive.
  - Dữ liệu danh mục mặc định (`data/category_data.xml` với `noupdate="1"`).
  - Giao diện XML chuẩn Odoo 19 (`<list>`, `<form>`, `<search>`).
  - Phân quyền ACL (`security/ir.model.access.csv`): Internal user (`base.group_user`) được đọc/tạo/sửa, **không được xóa**; Portal user không có quyền truy cập.

### 2. `lab_sale_extension` – Mở rộng Sales Order
- **Mục đích:** Thực hành kế thừa model (`_inherit = 'sale.order'`) và kế thừa view (`sale.view_order_form`) bằng XPath mà không chỉnh sửa source core.
- **Tính năng chính:** Bổ sung trường `Internal Project Code` (`lab_project_code`, `copy=False`, `index=True`) ngay sau trường `partner_id` trên form báo giá / đơn bán.

---

## Cài đặt, nâng cấp & kiểm thử Addon qua CLI

Luôn dừng service `web` trước khi chạy lệnh CLI thao tác schema trên cùng database:

### Cài đặt lần đầu (`-i`)
```bash
docker compose stop web
docker compose run --rm web odoo -d odoo_lab -i lab_equipment,lab_sale_extension --stop-after-init --no-http
docker compose up -d web
```

### Nâng cấp sau khi sửa model / XML / ACL (`-u`)
```bash
docker compose stop web
docker compose run --rm web odoo -d odoo_lab -u lab_equipment --stop-after-init --no-http
docker compose up -d web
```

### Chạy Automated Tests (`TransactionCase`)
Tạo một database thử nghiệm riêng (ví dụ `odoo_test`, bỏ chọn Demo Data) từ `/web/database/manager`, sau đó chạy:

```bash
docker compose stop web
docker compose run --rm web odoo -d odoo_test -i lab_equipment --test-enable --test-tags /lab_equipment --stop-after-init --no-http
docker compose up -d web
```

> Nếu addon đã được cài trên `odoo_test`, thay `-i` bằng `-u`. Không chạy automated test trên database chứa dữ liệu quan trọng.

---

## Vận hành & Sao lưu (Backup / Restore)

### Các lệnh Docker Compose thường dùng

| Lệnh | Công dụng |
| :--- | :--- |
| `docker compose stop` / `start` | Dừng / khởi động lại container, giữ nguyên dữ liệu |
| `docker compose restart web` | Nạp lại code Python sau khi chỉnh sửa business logic |
| `docker compose logs -f web` | Theo dõi log Odoo theo thời gian thực (`Ctrl+C` để thoát) |
| `docker compose down` | Xóa container & network, **giữ lại** named volumes |

> **Cảnh báo:** Không chạy `docker compose down -v` vì tùy chọn `-v` sẽ xóa toàn bộ named volumes (`db_data`, `odoo_data`) gây mất toàn bộ dữ liệu ERP.

### Sao lưu đồng bộ Database + Filestore (Khuyến nghị)
1. Truy cập `http://localhost:8069/web/database/manager`.
2. Chọn **Backup** ở database `odoo_lab`, nhập Master Password và chọn định dạng **ZIP** (bao gồm cả PostgreSQL dump và filestore).
3. Lưu vào thư mục `backups/` và kiểm thử **Restore** sang một database tên khác (ví dụ `odoo_restore_test`).

### SQL Dump nhanh (chỉ DB, không gồm Filestore)
```bash
docker compose exec -T db pg_dump -U odoo -d odoo_lab -Fc -f /tmp/odoo_lab.dump
docker compose cp db:/tmp/odoo_lab.dump backups/odoo_lab.dump
docker compose exec db rm /tmp/odoo_lab.dump
```

---

## Phạm vi & Giấy phép

- Cấu hình trong repository này phục vụ **môi trường lab / phát triển local** (đơn công ty, `workers=0`, `list_db=True`). Không sử dụng trực tiếp cho môi trường production nếu chưa triển khai reverse proxy HTTPS, tách quyền PostgreSQL role, vô hiệu hóa `list_db` và thiết lập quy trình backup tự động.
- Các custom addon trong dự án phát hành theo giấy phép **LGPL-3**, tương thích với lõi Odoo 19.0 Community.
