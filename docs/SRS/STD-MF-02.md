# STD-MF-02 · Thiết kế bố cục biểu mẫu và xem trước

**Phụ trách rà soát:** Tuấn (NIC-8) · **Nguồn:** `Studio/REQUIREMENTS.md` (`STD-FR-02`, `STD-RQ-CORE-02`, `STD-AC-02`) · **Nền tảng:** Odoo 19.0 Community.

> Ghi chú: Tài liệu này dùng để nhóm rà soát thiết kế cho luồng `STD-MF-02`. G0-1 đã xác nhận phạm vi 5 luồng nghiệp vụ và 2 luồng AI. Các mục `G0-2`–`G0-6` trong [Fit-Gap](Fit-Gap.md) còn nội dung chờ xác nhận hoặc kiểm tra và 18 ca kiểm thử trong [ma trận kiểm thử](../testing/README.md) chưa chạy do chưa cài add-on `erp_studio_student`.

## 1. Mục đích và ranh giới

**Người thiết kế** cần sắp xếp lại trường trên biểu mẫu có sẵn, đặt điều kiện ẩn/hiện, xem thử theo từng vai trò rồi lưu bản nháp để kiểm tra bố cục và quyền xem trước khi đưa đi duyệt.

- **Tác nhân:** Chỉ có một tác nhân là **Người thiết kế** (đã đăng nhập và có quyền cấu hình biểu mẫu được chọn).
- **Vai trò mẫu và bản ghi mẫu:** Là dữ liệu người thiết kế chọn trong lúc xem trước (`UC-04`), không phải tác nhân riêng.
- **Tách phạm vi:** `STD-MF-02` chỉ làm tới bước lưu bản nháp kèm mô tả tác động, không sửa `ir.ui.view` đang chạy. Tạo trường mới thuộc `STD-MF-01`, còn duyệt và công bố thuộc `STD-MF-04`.

![Người thiết kế và năm ca sử dụng](diagrams/UC-02.svg)

## 2. Ví dụ dùng chung của nhóm

Ví dụ kỹ thuật đang đề xuất dùng biểu mẫu Liên hệ (`res.partner`, Form View `base.view_partner_form`) với 4 trường: `name`, `phone`, `email` (kiểu `char`) và `is_company` (kiểu `boolean`). Quy tắc minh họa là chỉ hiện **Điện thoại** khi `is_company = true`.

- **Mẫu M1 (Công ty Mẫu):** `is_company = true`, Điện thoại `000 000 0000`, Email `demo@example.invalid`.
- **Mẫu M2 (Cá nhân):** `is_company = false`, dùng dữ liệu giả.

| Vai trò mẫu (đề xuất) | M1 · Doanh nghiệp | M2 · Cá nhân |
|---|---|---|
| **R1** · Được xem Email | Tên, Điện thoại, Email | Tên, Email |
| **R2** · Bị giới hạn Email | Tên, Điện thoại | Tên |

`R1`, `R2` và `M1`, `M2` đang có trong Studio Lab trên Odoo để minh họa. Add-on đồ án chưa được triển khai. Biểu mẫu và ma trận quyền chính thức còn chờ `G0-2`, `G0-3`. [Kiểm tra ngày 30/12/2026](../reports/2026-12-30-kiem-tra-Odoo.md) ghi bằng chứng của Lab. Nếu tài khoản người thiết kế thực tế không có quyền xem Email thì chọn `R1` vẫn không thấy Email (`TC-10`). Cờ bắt buộc ở cấp model của cả 4 trường này đều là `false` nên khi thử nhánh trường bắt buộc bị ẩn sẽ dùng một trường bắt buộc giả lập riêng (`TC-12`).

## 3. Tóm tắt 5 thao tác (khớp `Traceability` và `FLOW-02`)

| Mã | Tên thao tác | Màn hình | Tác động chính | Ca kiểm thử |
|---|---|---|---|---|
| `UC-01` | Chọn biểu mẫu và phiên bản nền | `UI-01` | Kiểm tra quyền, đọc schema và lấy `base_revision` | `TC-01`, `TC-02` |
| `UC-02` | Sắp xếp trường, nhóm, widget và thứ tự nhập | `UI-02` | Xếp nhóm, vị trí, thứ tự Tab, chọn widget hợp lệ | `TC-03`, `TC-04` |
| `UC-03` | Cấu hình điều kiện hiển thị | `UI-02` | Đặt `VisibilityRule` theo toán tử cho phép, kiểm tra kiểu | `TC-04`–`TC-07` |
| `UC-04` | Xem trước theo vai trò với bản ghi mẫu | `UI-03` | Xem thử theo `R1`/`R2` và `M1`/`M2` đã lọc quyền tại server | `TC-08`–`TC-11`, `TC-18` |
| `UC-05` | Lưu bản nháp kèm mô tả tác động | `UI-04` | Lưu `LayoutDraft`, kiểm tra `version`, `base_revision`, `request_key` | `TC-11`–`TC-17` |

## 4. Đặc tả chi tiết từng thao tác

### `UC-01` · Chọn biểu mẫu và phiên bản nền (`UI-01`)
- **Tiền điều kiện:** Người thiết kế đã đăng nhập và có quyền cấu hình biểu mẫu được chọn trong công ty hiện tại.
- **Luồng chính:**
  1. Người thiết kế chọn mô hình và Form View trên `UI-01`.
  2. Máy chủ kiểm tra quyền, phạm vi công ty và kiểm tra view có thuộc danh sách được phép tùy biến không.
  3. Máy chủ gọi `get_form_schema` (chỉ đọc) để lấy danh sách trường, kiểu dữ liệu, widget được phép và dấu phiên bản nền `base_revision`.
  4. Giao diện mở phiên chỉnh sửa tạm hoặc nạp lại bản nháp đã lưu trước đó (chưa tự tạo bản nháp mới trong DB).
- **Ngoại lệ:** Thiếu quyền, khác công ty hoặc view ngoài phạm vi thì từ chối và không trả cấu trúc biểu mẫu. Nếu bản nền không đọc được hoặc vừa thay đổi thì báo lỗi để tải lại.
- **Kết quả kiểm tra được:** Hiển thị đúng biểu mẫu, `base_revision` và các trường được phép dùng; không sửa màn hình đang chạy và không tự sinh bản nháp mới (`TC-01`, `TC-02`, `TC-11`).

### `UC-02` · Sắp xếp trường, nhóm, widget và thứ tự nhập (`UI-02`)
- **Tiền điều kiện:** Đã chọn được biểu mẫu và nhận danh sách trường hợp lệ từ `UC-01`.
- **Luồng chính:**
  1. Người thiết kế kéo/chọn các trường hợp lệ vào nhóm (`group_name`), chỉnh vị trí (`position`), thứ tự bấm Tab (`tab_order`) và chọn `widget`.
  2. Máy chủ kiểm tra trường còn tồn tại, đúng model, không trùng vị trí trong nhóm, không trùng thứ tự Tab và widget nằm trong danh sách cho phép (tương thích kiểu trường).
  3. Bố cục mới được cập nhật trên vùng làm việc của `UI-02`. Theo phương án G0-5 trong từ điển dữ liệu, máy chủ suy ra `group_order` từ lần xuất hiện đầu của nhóm trong danh sách `items`. Hiển thị theo `(group_order, position)`, thứ tự nhập theo `tab_order`. Tên nhóm được chuẩn hóa trước khi so sánh. `group` trong API ánh xạ tới `group_name`, chưa hỗ trợ nhóm lồng. Kiểm thêm biến thể nhiều nhóm `TC-03b`.
- **Ngoại lệ:** Trường đã xóa, khác model, widget ngoài danh sách hoặc trùng vị trí/thứ tự Tab thì báo đúng chỗ lỗi và không chấp nhận cấu hình sai. Nếu bố cục làm ẩn trường bắt buộc chưa có giá trị thì bật cảnh báo `BLOCK_APPROVAL`.
- **Kết quả kiểm tra được:** Bố cục trên `UI-02` đổi đúng thứ tự và widget; cấu hình sai bị báo lỗi rõ chỗ cần sửa; form đang chạy giữ nguyên (`TC-03`, `TC-04`, `TC-12`).

### `UC-03` · Cấu hình điều kiện hiển thị (`UI-02`)
- **Tiền điều kiện:** Đã có các trường trên vùng thiết kế của `UI-02` (bước này có thể bỏ qua nếu trường luôn hiện).
- **Luồng chính:**
  1. Người thiết kế chọn trường đích, rồi chọn trường nguồn, toán tử và giá trị so sánh (ví dụ: hiện `phone` khi `is_company = true`).
  2. Máy chủ kiểm tra trường nguồn còn tồn tại và cùng model với Form View, kiểm tra toán tử thuộc danh sách cho phép và đối chiếu kiểu giá trị (`type-check`).
  3. Máy chủ từ chối mọi đoạn mã Python, SQL, JS, HTML tùy ý (không dùng `eval`).
  4. Quy tắc hợp lệ được gắn vào phần tử bố cục tương ứng (`VisibilityRule`).
- **Ngoại lệ:** Tham chiếu trường đã xóa, sai model, sai kiểu dữ liệu hoặc dùng toán tử không hỗ trợ thì từ chối và chỉ rõ chỗ sai. Nếu điều kiện làm ẩn trường bắt buộc chưa có giá trị thì phát cảnh báo `BLOCK_APPROVAL`.
- **Kết quả kiểm tra được:** Điều kiện đúng chạy khớp với `M1`/`M2` khi xem trước; điều kiện sai kiểu hoặc tham chiếu trường đã mất bị chặn trước khi công bố (`TC-05`, `TC-06`, `TC-07`).

### `UC-04` · Xem trước theo vai trò với bản ghi mẫu (`UI-03`)
- **Tiền điều kiện:** Đã có bố cục đang sửa ở `UI-02` và dữ liệu mẫu `M1`/`M2`.
- **Luồng chính:**
  1. Người thiết kế chuyển sang `UI-03`, chọn vai trò mẫu (`R1` hoặc `R2`) từ danh sách máy chủ cấp và chọn bản ghi mẫu (`M1` hoặc `M2`).
  2. Máy chủ gọi `PreviewService.preview` (chỉ đọc, không cần lưu nháp trước), kiểm tra quyền thật của người gọi, công ty hiện tại và vai trò mẫu (không tin ID quyền/công ty gửi tùy tiện từ trình duyệt).
  3. Máy chủ áp dụng ACL, Record Rules và quyền cấp trường để lọc bỏ toàn bộ trường/dữ liệu ngoài quyền trước khi gửi phản hồi, tuyệt đối không dùng `sudo()`.
  4. Giao diện hiển thị kết quả xem trước và cảnh báo (nếu có). Khi đổi giữa `R1` và `R2`, giao diện xóa ngay kết quả cũ và bỏ qua phản hồi đến muộn của lần gọi trước.
  5. Nếu cần chỉnh lại bố cục, người thiết kế bấm quay về `UI-02`.
- **Ngoại lệ:** Chọn vai trò/mẫu ngoài quyền hoặc gọi RPC trực tiếp trái phép thì từ chối. Nếu điều kiện hiển thị dựa trên trường mà vai trò mẫu không được đọc thì không đánh giá để tránh lộ gián tiếp (đề xuất loại luôn phần tử phụ thuộc khỏi phản hồi preview theo `TC-18`). Nếu thay đổi bố cục hoặc `base_revision` thì kết quả xem trước cũ không còn hiệu lực.
- **Kết quả kiểm tra được:** Với `R2`, tên trường, nhãn và giá trị Email không xuất hiện trên cả màn hình `UI-03` lẫn phản hồi máy chủ; xem trước không tự tạo nháp và không làm đổi form đang dùng (`TC-08`–`TC-11`, `TC-18`).

### `UC-05` · Lưu bản nháp kèm mô tả tác động (`UI-04`)
- **Tiền điều kiện:** Đã chỉnh xong bố cục trên `UI-02` và xem trước ở `UI-03`.
- **Phân biệt trạng thái:**
  - **Lưu nháp (`Draft`):** Lưu cấu hình hiện tại vào kho nháp riêng (`LayoutDraft`, `LayoutItem`, `VisibilityRule`). Lưu nháp chưa có nghĩa là cấu hình đã hợp lệ để duyệt hay đã công bố.
  - **Đủ điều kiện chuyển sang xem xét:** Bản nháp có đủ mô tả tác động, qua kiểm tra cấu trúc, khớp phiên bản và không có lỗi chặn.
  - **Duyệt và công bố:** Thuộc riêng `STD-MF-04`, không xảy ra trong `UC-05`.
- **Luồng chính:**
  1. Người thiết kế nhập mô tả tác động (`impact`) rồi bấm lưu trên `UI-04`.
  2. Giao diện gửi `LayoutDraft.save_draft` kèm `view` đã xác minh và **cấu hình gốc từ `UI-02`** (không lấy kết quả đã lọc của `R2` để ghi đè mất trường Email — `TC-14`), `base_revision` và `request_key`. Tạo mới có thể bỏ mã nháp/phiên bản để máy chủ chuẩn hóa thành `draft_id=null`, expected version bằng 0. Cập nhật phải gửi mã nháp và `version` đã đọc, view phải khớp nháp.
  3. Máy chủ kiểm tra lại quyền, công ty, kiểm tra `impact` không trống và đối chiếu `request_key` (gửi lặp cùng nội dung thì trả kết quả cũ, cùng khóa nhưng khác nội dung thì báo `KEY_CONFLICT`).
  4. Máy chủ kiểm tra lại cấu hình, `base_revision` và `version`; nếu có trường bắt buộc bị ẩn chưa có giá trị thì gắn cảnh báo `BLOCK_APPROVAL`.
  5. Trong một giao dịch duy nhất, máy chủ lưu `LayoutDraft` cùng các `LayoutItem`, `VisibilityRule`, lịch sử `SaveRequest` và tăng `version` (nếu lỗi giữa chừng thì hủy toàn bộ giao dịch — `TC-17`).
  6. Trả về mã nháp, phiên bản mới và cảnh báo (nếu có); không ghi đè `ir.ui.view` đang sử dụng.
- **Ngoại lệ:** Thiếu `impact`, `request_key` hoặc phiên bản khi cập nhật thì không ghi và báo nội dung cần điền (`TC-13`). Nếu bản nền đổi hoặc có người khác vừa lưu phiên bản mới hơn thì báo xung đột, không ghi đè (`TC-15`).
- **Kết quả kiểm tra được:** Lưu xong nhận được mã nháp và `version` mới, giữ đủ cấu hình gốc (không lưu giá trị mẫu `M1`/`M2`), form đang chạy giữ nguyên; gửi lại yêu cầu mạng không tạo trùng bản nháp (`TC-11`–`TC-17`).

## 5. Hai tình huống cần chú ý và các mục chờ chốt G0

- **Trường bị giới hạn quyền (`STD-AC-02`):** Điều kiện ẩn/hiện chỉ là hiển thị trên giao diện, không thay thế phân quyền. Máy chủ phải lọc dữ liệu cấm trước khi trả về, không dùng `sudo()`, không để vai trò mẫu mở rộng quyền thật của người gọi, và không để điều kiện hiển thị làm lộ gián tiếp giá trị bị ẩn (`TC-09`, `TC-10`, `TC-18`).
- **Trường bắt buộc bị ẩn nhưng chưa có giá trị:** Nếu cho công bố thì người dùng cuối sẽ không thấy ô để nhập mà hệ thống vẫn bắt buộc lưu, gây kẹt thao tác. Vì vậy hệ thống phải gắn `BLOCK_APPROVAL` để chặn duyệt ở `STD-MF-04`. Cảnh báo chỉ mô tả trường khi người nhận được phép đọc tên trường đó. Phương án vẫn cho lưu `Draft` để sửa tiếp (theo `API-Contract` và `TC-12`) đang chờ chốt ở `G0-5`. Nguồn giá trị hoặc bằng chứng preview còn hiệu lực phải được máy chủ xác minh để phân biệt mẫu đang trống với mẫu đã có giá trị hợp lệ. Không tin cờ hợp lệ do UI gửi hoặc lưu giá trị mẫu vào nháp. Kiểm riêng `TC-12a` và `TC-12b`.
- **Các quyết định trước khi code** được quản lý tại [Fit-Gap.md](Fit-Gap.md). Phạm vi nghiệm thu (`G0-1`) đã được xác nhận. Các phần còn mở gồm xác minh 4 trường và view kế thừa của `res.partner` (`G0-2`), ma trận quyền `R1`/`R2` và dữ liệu `M1`/`M2` (`G0-3`), danh sách widget và toán tử DSL (`G0-4`), cấu trúc nhóm/quy tắc lưu nháp kèm `BLOCK_APPROVAL`/lịch sử `request_key`/cách đối chiếu hiệu lực xem trước (`G0-5`), và đường dẫn thư mục add-on trong Docker (`G0-6`).

**Tài liệu đối chiếu:** [Fit-Gap](Fit-Gap.md) · [Traceability](Traceability.md) · [FLOW-02](diagrams/FLOW-02.svg) · [ACT-02](diagrams/ACT-02.svg) · [Data Dictionary](../SWD/Data-Dictionary.md) · [API Contract](../SWD/API-Contract.md) · [SEQ-Preview](../SWD/diagrams/SEQ-Preview.svg) · [SEQ-Save](../SWD/diagrams/SEQ-Save.svg) · [Ma trận kiểm thử](../testing/README.md).
