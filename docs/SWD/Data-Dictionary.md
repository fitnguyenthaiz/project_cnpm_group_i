# Từ điển dữ liệu cho bố cục nháp

**Trung · NIC-10 · 29/12/2026.** Thiết kế logic đề xuất cho STD-MF-02 của `erp_studio_student` trên Odoo 19 Community; chưa tạo bảng, viết model hoặc chạy kiểm thử add-on. PK là khóa chính, FK là khóa ngoại, UQ là ràng buộc duy nhất. Tên model custom là đề xuất, bảng vật lý do Odoo ORM quản lý.

![Dữ liệu nháp và các tham chiếu tới Odoo](diagrams/ERD-02.svg)

Đọc cùng [Class](diagrams/CLASS-02.svg), [API Contract](API-Contract.md), [Sequence xem trước](diagrams/SEQ-Preview.svg) và [Sequence lưu nháp](diagrams/SEQ-Save.svg). G0-2 đến G0-5 tại [Fit-Gap](../SRS/Fit-Gap.md) vẫn chờ Thái và nhóm rà soát. Tài liệu này không xác nhận quyết định tập thể hoặc kết quả chạy Odoo mới.

## 1. Đối tượng Odoo có sẵn

| Đối tượng native | Thuộc tính dùng đối chiếu | Vai trò và giới hạn |
| --- | --- | --- |
| `ir.model` | `id`: Integer PK; `model`: Char | Định danh model nghiệp vụ, ví dụ `res.partner`. Không tạo model nghiệp vụ song song. |
| `ir.model.fields` | `id`: Integer PK; `model_id`: Many2one FK tới `ir.model`; `name`: Char; `ttype`: Selection | Mô tả trường đích/nguồn và kiểu. FK đúng model chưa đủ chứng minh trường thuộc form hiệu lực hoặc được phép đọc. |
| `ir.ui.view` | `id`: Integer PK; `model`: Char; `type`: Selection; `inherit_id`: Many2one FK tự tham chiếu; `arch_db`: Text/XML | Chọn form được phép và đọc cấu trúc sau kế thừa. `model` là **chuỗi, không phải FK model_id**. MF-02 không ghi vào view native. |
| `res.users` | `id`: Integer PK | Chủ sở hữu/người gửi yêu cầu; lấy từ phiên máy chủ, không tin owner_id tự khai từ UI. |
| `res.company` | `id`: Integer PK | Công ty hiện tại phải hợp lệ với phiên và quyền người dùng. |

Theo bằng chứng khảo sát trước đã ghi trong [Fit-Gap](../SRS/Fit-Gap.md), ví dụ kỹ thuật là Liên hệ `res.partner`, XML ID `base.view_partner_form`. Ba trường hiển thị `name`, `phone`, `email` có kiểu char; `is_company` kiểu boolean dùng làm nguồn điều kiện. Đây không phải xác minh runtime mới trong NIC-10. Phạm vi chính thức, view kế thừa, quyền và allowlist vẫn thuộc G0-2 đến G0-4.

Cả bốn trường không bắt buộc ở cấp model trong lần khảo sát đó. Vẫn phải đối chiếu required trên view hiệu lực; TC-12 cần mẫu riêng có trường bắt buộc. M1/M2 và R1/R2 chỉ minh họa preview, không phải thực thể nghiệp vụ mới.

## 2. Các thực thể custom đề xuất

### LayoutDraft - `erp.studio.layout.draft`

| Thuộc tính | Kiểu Odoo dự kiến | Ràng buộc và ý nghĩa |
| --- | --- | --- |
| `id` | Integer tự sinh | PK, dương. |
| `owner_id` | Many2one(`res.users`) | FK bắt buộc, ondelete=restrict; người tạo/chủ sở hữu bất biến do máy chủ gán từ phiên khi tạo. |
| `company_id` | Many2one(`res.company`) | FK bắt buộc, ondelete=restrict; kiểm tra phạm vi công ty ở mọi lần đọc/ghi. |
| `view_id` | Many2one(`ir.ui.view`) | FK bắt buộc, ondelete=restrict; form nằm trong danh sách cho phép. |
| `base_revision` | Char | Bắt buộc, không rỗng; dấu phiên bản nền do máy chủ cấp. |
| `version` | Integer | Bắt buộc, >0; tạo mới là 1, mỗi lần cập nhật thành công tăng đúng 1. |
| `impact` | Text | Bắt buộc, trim hai đầu và không rỗng sau trim. |

Không đổi owner/company/view của nháp bằng yêu cầu cập nhật thông thường. `request_key` vẫn là đầu vào `LayoutDraft.save_draft` nhưng **không lưu trên LayoutDraft**; lịch sử nằm ở SaveRequest. MF-02 chưa bổ sung trạng thái duyệt/công bố của MF-04.

### LayoutItem - `erp.studio.layout.item`

| Thuộc tính | Kiểu Odoo dự kiến | Ràng buộc và ý nghĩa |
| --- | --- | --- |
| `id` | Integer tự sinh | PK, dương. |
| `draft_id` | Many2one(`erp.studio.layout.draft`) | FK bắt buộc, ondelete=cascade; thuộc đúng một nháp. |
| `field_id` | Many2one(`ir.model.fields`) | FK bắt buộc, ondelete=restrict; đúng model và schema form hiệu lực. |
| `group_name` | Char | Bắt buộc; chuẩn hóa khoảng trắng, không rỗng; nhóm phẳng. |
| `group_order` | Integer | Bắt buộc, >0; máy chủ suy ra theo lần xuất hiện đầu của nhóm trong danh sách items gốc. |
| `position` | Integer | Bắt buộc, >0; vị trí mục trong nhóm. |
| `tab_order` | Integer | Bắt buộc, >0; thứ tự nhập toàn bản nháp. |
| `widget` | Char | Bắt buộc; thuộc allowlist và tương thích ttype; ví dụ hiện dùng char/phone/email. |

Các UQ dự kiến tại cơ sở dữ liệu:

- UQ(`draft_id, field_id`): mỗi trường xuất hiện tối đa một lần trong một nháp. Đây là **chính sách đơn giản hóa của đồ án**; Odoo native có thể lặp cùng trường trên form.
- UQ(`draft_id, group_order, position`): không trùng vị trí trong nhóm.
- UQ(`draft_id, tab_order`): không trùng thứ tự nhập toàn nháp.

Máy chủ kiểm tra thêm: trong một nháp, cùng group_order phải cùng group_name và ngược lại. Chuẩn hóa tên nhóm trước khi so sánh. Nhóm gặp đầu tiên trong danh sách items gốc nhận thứ tự 1, nhóm mới tiếp theo nhận 2, kể cả khi các mục cùng nhóm nằm rải trong yêu cầu. Không tin group_order tùy tiện từ UI. API `group` ánh xạ sang group_name; không đổi tên đầu vào hiện có. Hiển thị theo (group_order, position), không xếp tên nhóm theo bảng chữ cái; nhập liệu theo tab_order. Chưa hỗ trợ nhóm lồng.

### VisibilityRule - `erp.studio.visibility.rule`

| Thuộc tính | Kiểu Odoo dự kiến | Ràng buộc và ý nghĩa |
| --- | --- | --- |
| `id` | Integer tự sinh | PK, dương. |
| `item_id` | Many2one(`erp.studio.layout.item`) | FK bắt buộc, UQ, ondelete=cascade; một mục tối đa một điều kiện. |
| `source_field_id` | Many2one(`ir.model.fields`) | FK bắt buộc, ondelete=restrict; đúng model/schema form; có thể là node invisible, không cần LayoutItem hiển thị riêng. |
| `operator` | Selection | Bắt buộc; allowlist ban đầu đề xuất chỉ `eq`. |
| `typed_value` | Json | Giá trị cấu hình đúng kiểu; ban đầu chỉ Boolean thật `true`/`false`, không nhận chuỗi `"true"`, số 1 hay mã thực thi. |

Ví dụ phone hiển thị khi is_company eq true. Không có VisibilityRule nghĩa là không bổ sung điều kiện custom; quyền và giới hạn native vẫn áp dụng. Chưa hỗ trợ AND/OR, truy cập quan hệ hoặc biểu thức Python/SQL/JavaScript/HTML tùy ý.

### SaveRequest - `erp.studio.save.request`

Thực thể **mới đề xuất ở NIC-10** lưu lịch sử yêu cầu thành công để đáp ứng TC-16; không tạo API công khai mới.

| Thuộc tính | Kiểu Odoo dự kiến | Ràng buộc và ý nghĩa |
| --- | --- | --- |
| `id` | Integer tự sinh | PK, dương. |
| `owner_id` | Many2one(`res.users`) | FK bắt buộc, ondelete=restrict; người gọi đã xác thực của lần lưu này, dùng làm phạm vi khóa yêu cầu. Có thể khác chủ sở hữu nháp nếu được máy chủ cấp quyền sửa rõ ràng. |
| `company_id` | Many2one(`res.company`) | FK bắt buộc, ondelete=restrict; công ty hợp lệ của phiên, khớp nháp. |
| `request_key` | Char | Bắt buộc, không rỗng, tối đa 128 ký tự; khóa opaque cho một ý định lưu, không chứa bí mật/dữ liệu mẫu. |
| `canonical_request` | Json | Bắt buộc, bất biến; nội dung cấu hình yêu cầu đã chuẩn hóa, gồm requested draft_id/null, expected version, view, base_revision, impact và mục/điều kiện gốc. |
| `draft_id` | Many2one(`erp.studio.layout.draft`) | FK bắt buộc, ondelete=restrict; nháp đã tạo/cập nhật thành công. |
| `result_version` | Integer | Bắt buộc, >0 và <= version nháp hiện tại; phiên bản kết quả lịch sử, **không phải FK**. |
| `result_warning_codes` | Json | Bắt buộc; danh sách mã cảnh báo, `[]` nếu không có; không lưu tên trường, nhãn hoặc giá trị bị hạn chế. |
| `create_date` | Datetime do Odoo tự quản lý | Tự sinh khi tạo; thời điểm yêu cầu thành công theo quy ước thời gian Odoo. |

UQ(`owner_id, company_id, request_key`) tại cơ sở dữ liệu, trong đó owner_id của SaveRequest là người gọi lần lưu; không bắt buộc bằng LayoutDraft.owner_id. company_id phải bằng công ty nháp. Khóa, canonical_request và kết quả đã ghi bất biến; không dùng lại cho ý định mới. MF-02 không có TTL hoặc thao tác xóa lịch sử; giữ toàn bộ lịch sử khi nháp tồn tại. FK draft_id restrict ngăn xóa nháp còn lịch sử. Chính sách lưu trữ/xóa sau MF-02 phải thiết kế riêng, không tự dọn bằng tác vụ nền.

canonical_request chỉ chứa cấu hình gốc UI-02. Chuẩn hóa impact/tên nhóm/JSON bằng quy tắc xác định; giữ thứ tự items, kiểu JSON và expected version đã gửi. Tạo mới UI có thể bỏ draft_id/version, máy chủ chuẩn hóa thành requested draft_id=null, expected version=0; cập nhật dùng draft_id và version đã đọc. Không thay expected version bằng version hiện tại khi phát lại. Thứ tự khóa đối tượng JSON không có ý nghĩa, nhưng Boolean true khác chuỗi "true". Loại vai trò, mã mẫu, giá trị liên hệ, response preview, dữ liệu phiên và timestamp khỏi nội dung so sánh.

## 3. Số lượng đối tượng và vòng đời tham chiếu

| Quan hệ | Số lượng hai đầu | Hành vi |
| --- | --- | --- |
| res.users - LayoutDraft | Người dùng `1` - nháp `0..*`; mỗi nháp đúng một chủ sở hữu. | FK restrict. |
| res.company - LayoutDraft | Công ty `1` - nháp `0..*`; mỗi nháp đúng một công ty. | FK restrict. |
| ir.ui.view - LayoutDraft | View `1` - nháp `0..*`; mỗi nháp đúng một view. | FK restrict. |
| LayoutDraft - LayoutItem | Nháp `1` - mục `0..*`; mỗi mục thuộc đúng một nháp. | Hợp thành, cascade nháp đến mục. |
| LayoutItem - VisibilityRule | Mục `1` - quy tắc `0..1`; mỗi quy tắc thuộc đúng một mục. | UQ item_id; cascade mục đến quy tắc. |
| ir.model.fields - LayoutItem | Field `1` - mục `0..*`; mỗi mục dùng đúng một field. | FK restrict. |
| ir.model.fields - VisibilityRule | Field nguồn `1` - quy tắc `0..*`; mỗi quy tắc dùng một nguồn. | FK restrict. |
| ir.model - ir.model.fields | Model `1` - field `0..*`; mỗi field thuộc một model. | Quan hệ native model_id; không thay đổi vòng đời native. |
| LayoutDraft - SaveRequest | Nháp đã lưu `1` - yêu cầu thành công `1..*`; mỗi yêu cầu trỏ đúng một nháp. | FK restrict; nháp vừa tạo bằng save_draft có ít nhất một yêu cầu cùng giao dịch. |
| res.users - SaveRequest | Người gọi `1` - yêu cầu `0..*`. | FK restrict; người gọi có thể khác chủ sở hữu nháp nếu có quyền sửa hợp lệ. |
| res.company - SaveRequest | Công ty `1` - yêu cầu `0..*`. | FK restrict, cùng phạm vi với nháp. |

ir.ui.view.model đối chiếu tên kỹ thuật với ir.model.model ở máy chủ, không có FK model_id giả. Phải tìm được model đích duy nhất. Nếu nâng cấp làm mất metadata/tham chiếu ngoài thao tác xóa thông thường, chặn xử lý để đối soát; không tự dọn nháp, điều kiện hay lịch sử.

## 4. Kiểm tra trường thuộc đúng biểu mẫu

`validate` dùng chung cho preview và lưu yêu cầu mới:

1. Xác minh người gọi, công ty, quyền thiết kế, view được cho phép và type=form. Đọc schema hiệu lực sau kế thừa trong đúng ngữ cảnh quyền/công ty/cấu hình.
2. Kiểm tra field_id và source_field_id còn tồn tại, `field.model_id.model == view.model`; không chỉ đối chiếu nhãn hoặc tên trường.
3. Kiểm tra tên kỹ thuật thuộc schema form hiệu lực/allowlist do máy chủ cấp. Field có trên res.partner nhưng ngoài phạm vi form vẫn bị từ chối. is_company có thể là node nguồn invisible, không bắt buộc có LayoutItem hiển thị.
4. Kiểm tra quyền thực tế, widget theo kiểu, nhóm/vị trí/Tab, số lượng điều kiện, toán tử và kiểu JSON. Cấu hình gốc chỉ chứa trường mà người gọi được phép thiết kế.
5. Với preview, áp dụng thêm giới hạn vai trò mẫu, ACL, Record Rules và quyền cấp trường trước phản hồi. Nếu không đọc được nguồn điều kiện, loại cả mục phụ thuộc theo TC-18, không đánh giá bằng dữ liệu bị giới hạn; cảnh báo chỉ chứa thông tin chung an toàn.

Ẩn theo điều kiện không thay thế phân quyền. R1 không mở rộng quyền thật; R2 loại Email khỏi tên trường, nhãn, giá trị và cảnh báo. Không dùng `sudo()` để vượt quyền khi dựng preview.

## 5. Phiên bản nền và hai người cùng sửa

`base_revision` theo dõi form nền; `version` theo dõi nháp custom. LayoutDraft.owner_id giữ nguyên người tạo/chủ sở hữu. Quyền sở hữu không thay thế kiểm tra quyền thiết kế: người thứ hai chỉ được sửa nếu ACL/Record Rule và chính sách studio editor phía máy chủ cho phép trong phạm vi công ty; nếu không thì ACCESS_DENIED. Ma trận quyền này còn chờ G0-3, NIC-10 không cấp thêm quyền. Cơ chế version áp dụng cho hai người được phép sửa hoặc hai phiên của cùng người dùng:

- Máy chủ cấp base_revision từ form hiệu lực sau kế thừa và metadata field/widget/chính sách liên quan. write_date riêng của root view không đủ: view con, kiểu trường hoặc allowlist có thể đổi.
- Tạo mới UI có thể bỏ version, máy chủ chuẩn hóa expected version=0, kết quả v1. Cập nhật bắt buộc có version đã đọc, không quy đổi version bị thiếu thành 0. Cập nhật nháp v3 gửi expected version=3, chỉ giao dịch còn khớp được ghi v4.
- So sánh version và ghi nháp/mục/điều kiện/SaveRequest nguyên tử trong một giao dịch. Dùng compare-and-write hoặc khóa bản ghi và kiểm tra lại; không tách đọc version và ghi vô điều kiện.
- Hai khóa khác nhau cùng sửa v3: chỉ một yêu cầu thành công v4, yêu cầu còn lại nhận `VERSION_CONFLICT`; không giữ SaveRequest thành công giả. UI giữ nội dung để đối chiếu.
- Nền đổi trả VERSION_CONFLICT; không ghi đè revision mới hoặc tự coi cấu hình cũ tương thích.

**Phải chốt trước code:** cách đọc revision nền nhất quán và phối hợp với mọi writer cấu hình nền. So sánh revision nằm trong giao dịch với kỷ luật khóa/phiên bản/serialization của writer; chỉ đọc một chuỗi rồi ghi nháp không tự ngăn được nền đổi giữa hai bước. Cần xác định writer, phạm vi khóa và retry thực tế trên Odoo trước khi khẳng định cơ chế đã hoạt động. Đây vẫn là phương án Thái/Thịnh cần rà soát.

## 6. Chống trùng và phát lại yêu cầu cũ

1. Kiểm tra quyền hiện tại của người gọi, công ty và nháp trước cả khi phát lại. Chuẩn hóa đầu vào xác định, tìm SaveRequest bằng owner_id/company_id/request_key.
2. Đã có khóa, canonical_request giống: không ghi bất cứ dữ liệu nào; trả draft_id và **result_version gốc**, mã cảnh báo được lọc lại theo quyền hiện tại. Không lưu lại hoặc tăng version.
3. Đã có khóa, nội dung khác: `KEY_CONFLICT`. Đổi expected version cũng là thay nội dung, cần khóa mới.
4. Chưa có khóa: kiểm tra cấu hình, revision nền/version nháp; ghi nháp/mục/quy tắc và SaveRequest trong một giao dịch. Thất bại rollback toàn bộ, kể cả lịch sử yêu cầu.
5. Hai yêu cầu đồng thời cùng khóa: UQ ở cơ sở dữ liệu chỉ cho một yêu cầu thắng. Triển khai cần savepoint và retry đúng giao dịch/snapshot; khi phải rollback toàn giao dịch thì chạy lại toàn bộ sau rollback, gồm kiểm tra quyền và tra lịch sử. Không tiếp tục giao dịch đã lỗi hoặc ghi nháp lần hai trước khi đối chiếu nội dung yêu cầu thắng.

Ví dụ A tạo nháp v1, B sửa thành v2, phát lại A đúng nội dung tạo ban đầu vẫn trả kết quả v1 nhưng nháp giữ v2. result_version <= version hiện tại vì đó là lịch sử, không bảo đảm là bản mới nhất. UI phải đọc nháp hiện tại trước khi sửa tiếp bằng khóa mới.

SaveRequest không lưu snapshot response hoặc dữ liệu bản ghi mẫu. Mã cảnh báo khi phát lại phải lọc theo quyền hiện tại; không tiết lộ thông tin đã bị thu hồi quyền. Thiếu quyền trả `ACCESS_DENIED`, không trả kết quả cũ chỉ vì biết khóa. Giữ toàn bộ lịch sử trong MF-02 là phương án G0-5, chưa được coi là quyết định tập thể đã duyệt.

## 7. Tên dịch vụ thống nhất với Sequence

| Tên giữ nguyên | Trách nhiệm | Giới hạn ghi | Đối chiếu |
| --- | --- | --- | --- |
| `get_form_schema` | Đọc model/schema hiệu lực/base_revision/allowlist theo quyền; có thể thể hiện như trách nhiệm trên lớp dịch vụ. | Không ghi. | UI-01, TC-01/02; phần đọc schema trong SEQ-Preview. |
| `PreviewService.validate` / `validate` | Kiểm tra trường/model/form, kiểu/widget/điều kiện/thứ tự; dùng lại cho lưu. | Không ghi. | SEQ-Preview kiểm tra cấu hình; SEQ-Save bước 7. |
| `PreviewService.preview` | Nhận cấu hình đang sửa, revision, vai trò và mã mẫu được cấp; trả kết quả lọc quyền. | Không ghi native/nháp, không tự tạo SaveRequest. | SEQ-Preview; TC-08 đến TC-12, TC-18. |
| `LayoutDraft.save_draft` | Nhận view, cấu hình gốc, impact, version khi cập nhật, base_revision, request_key, mã nháp nếu có; kiểm tra quyền, phát lại hoặc lưu nguyên tử. | Chỉ LayoutDraft/LayoutItem/VisibilityRule/SaveRequest. | SEQ-Save bước 2, 5-7, 9-11; TC-13 đến TC-17. |

PreviewService là lớp dịch vụ, **không phải bảng**. SaveRequest làm rõ chỗ ORM tra lịch sử ở SEQ-Save bước 5-6 và ghi kết quả ở bước 9; không đổi lời gọi save_draft hoặc tạo API công khai mới. NIC-10 không sửa sơ đồ của Thịnh; cần Thịnh rà soát chi tiết lịch sử/giao dịch trong NIC-11.

Giữ các mã đề xuất hiện có: `INVALID_LAYOUT`, `KEY_CONFLICT`, `VERSION_CONFLICT`, `ACCESS_DENIED`. Dữ liệu thiếu phải chỉ rõ để sửa trước ghi. Required bị ẩn và thiếu giá trị sinh `BLOCK_APPROVAL`; phương án vẫn cho lưu Draft để sửa tiếp chờ G0-5. Lưu nháp không đồng nghĩa duyệt/công bố.

## 8. Dữ liệu không lưu và ranh giới ghi

Không lưu bản sao res.partner, giá trị Tên/Email/Điện thoại của mẫu, mật khẩu, response preview hoặc lựa chọn vai trò/mẫu vào các thực thể trên. Boolean cấu hình trong điều kiện khác với giá trị lấy từ bản ghi mẫu.

Preview và lưu nháp không ghi ir.model, ir.model.fields, ir.ui.view hoặc dữ liệu nghiệp vụ; không tạo view tạm rồi gán action đang dùng. Không lấy kết quả R2 đã lọc thay cấu hình gốc UI-02. Duyệt/công bố/khôi phục/xóa lịch sử nằm ngoài MF-02.

## 9. Truy vết và phần cần xác nhận

| Hạng mục | Căn cứ/ca đối chiếu | Trạng thái |
| --- | --- | --- |
| Native/custom và ví dụ form | NIC-4; Studio/README.md, CUSTOMIZATION.md; [Fit-Gap](../SRS/Fit-Gap.md); TC-01/02/07 | Có khảo sát kỹ thuật trước; G0-2 chờ phạm vi chính thức. |
| Nhóm/widget/điều kiện/đúng form | STD-RQ-CORE-02; [SRS](../SRS/STD-MF-02.md); TC-03 đến TC-07 | Đề xuất G0-4/5 chờ rà soát. |
| Preview không ghi/không lộ dữ liệu | STD-FR-02, STD-AC-02; SEQ-Preview; TC-08 đến TC-12, TC-18 | G0-3 chờ ma trận quyền; chưa chạy add-on. |
| Version/chống trùng/rollback | API Contract, SEQ-Save; TC-13 đến TC-17 | SaveRequest và chiến lược giao dịch thuộc phương án G0-5 cần Thái/Thịnh rà soát trước code. |

[Ma trận kiểm thử](../testing/README.md) là kế hoạch runtime, không phải kết quả đạt. Kết quả kiểm tra XML, nhãn drawio/SVG, hình render, PDF và git diff --check được ghi trong [báo cáo NIC-10](../individual/trung/NIC-10.md).

## Đối chiếu đầu vào và căn cứ preview

Mỗi lần lưu phải nhận diện view được phép. Khi tạo mới chưa có mã nháp, máy chủ lấy view từ đầu vào đã xác minh cùng cấu hình và căn cứ nền. Khi cập nhật, view phải khớp LayoutDraft.view_id. Không chuyển nháp sang biểu mẫu khác bằng lời gọi lưu thông thường. View tiếp tục là một phần của canonical_request.

Nguồn dữ liệu để S-06 biết trường bắt buộc bị ẩn đã có giá trị hợp lệ hay chưa cần nhóm chốt tại G0-5, cùng hiệu lực preview theo cấu hình và căn cứ nền. SaveRequest và dữ liệu nháp không lưu bản sao giá trị mẫu hoặc tin cờ hợp lệ do UI gửi. Đây là điểm phối hợp với NIC-11, chưa được giải quyết chỉ bằng thêm bảng lịch sử.
