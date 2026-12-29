# Trung · Mô hình lớp và dữ liệu

[Sprint 3 · NIC-10](https://fitngthz.atlassian.net/jira/browse/NIC-10) · Hạn 29/12/2026 · Cập nhật thiết kế ngày 29/12/2026.

## Nội dung thực hiện

Nhiệm vụ tập trung vào Class Diagram, ERD và từ điển dữ liệu cho bố cục nháp STD-MF-02. Đây là phương án thiết kế để Thái review; chưa tạo model, bảng hoặc chức năng lưu trên Odoo.

| Tài liệu | Nội dung của NIC-10 và lý do |
| --- | --- |
| [CLASS-02](../../SWD/diagrams/CLASS-02.svg) · [nguồn draw.io](../../SWD/diagrams/CLASS-02.drawio) | Mô tả LayoutDraft, LayoutItem, VisibilityRule, PreviewService và SaveRequest đề xuất; thuộc tính, thao tác và số lượng ở hai đầu quan hệ. Tách dịch vụ khỏi dữ liệu lưu. |
| [ERD-02](../../SWD/diagrams/ERD-02.svg) · [nguồn draw.io](../../SWD/diagrams/ERD-02.drawio) | Phân biệt native/custom; bổ sung lịch sử yêu cầu, PK/FK/UQ, owner/company, hai version, nhóm/vị trí/Tab và điều kiện. |
| [Data Dictionary](../../SWD/Data-Dictionary.md) | Ghi kiểu, delete policy, ràng buộc, kiểm tra field đúng model/form, canonical_request, giao dịch/rollback và giới hạn preview. |
| [PDF sơ đồ chung](../../reports/So-do-STD-MF-02.pdf) | Đồng bộ trang 7 (CLASS-02) và 8 (ERD-02) với hai bản SVG mới; giữ nội dung tám trang khác và kích thước 10 trang. |

`request_key` vẫn là đầu vào save_draft, chuyển nơi lưu sang SaveRequest. Chỉ lưu khóa cuối trên LayoutDraft không nhận ra lần gửi lại cũ sau một lần lưu khác. SaveRequest giữ cấu hình chuẩn hóa và kết quả phiên bản của từng lần thành công, UQ theo người dùng/công ty/khóa; không lưu giá trị mẫu hoặc snapshot response.

Thêm group_order để phân biệt thứ tự nhóm, position trong nhóm và tab_order toàn form. Máy chủ suy ra nhóm theo lần xuất hiện đầu trong items gốc; API vẫn nhận group. Mỗi field tối đa một mục/nháp là giới hạn đề xuất của đồ án, không phải giới hạn Odoo native.

## Cách đối chiếu

- Đọc nhiệm vụ NIC-10 và báo cáo NIC-4 của Trung, đối chiếu Studio/README.md, REQUIREMENTS.md, CUSTOMIZATION.md của đề bài. Tài liệu đính kèm cung cấp bối cảnh/yêu cầu nghiệp vụ, không cấp quyền tự công bố hay thay đổi môi trường.
- Dùng ví dụ res.partner, base.view_partner_form, ba trường name/phone/email char và nguồn is_company Boolean theo [Fit-Gap](../../SRS/Fit-Gap.md); không khẳng định có khảo sát Odoo mới trong NIC-10.
- Giữ LayoutDraft, LayoutItem, VisibilityRule, PreviewService, get_form_schema, validate, preview, save_draft để khớp [Sequence của Thịnh](../../SWD/diagrams/SEQ-Save.svg) và [API Contract](../../SWD/API-Contract.md). SaveRequest làm rõ trách nhiệm ORM, không thêm API hoặc sửa sơ đồ thuộc NIC-11.
- Đối chiếu [SRS](../../SRS/STD-MF-02.md): preview chỉ đọc, lưu cấu hình gốc UI-02, không đổi view đang dùng; duyệt/công bố thuộc MF-04. Quyền kiểm tra ở máy chủ, không sudo(); nguồn điều kiện không đọc được thì loại mục phụ thuộc theo TC-18.
- PDF báo cáo nhóm/trường khác chỉ dùng tham khảo cách chia phần và trình bày sơ đồ; không sao chép mô hình dữ liệu hoặc nghiệp vụ của đề tài đó vào Studio.

## Hai điểm cần giải thích khi review

**Vì sao có hai phiên bản?** base_revision nhận diện form nền hiệu lực sau kế thừa và metadata/chính sách liên quan; version nhận diện lần ghi nháp. Hai người đọc v3 chỉ một người được ghi v4 bằng thao tác so sánh-và-ghi nguyên tử. Nền đổi phải phát hiện dù chưa ai sửa nháp. Cách đồng bộ revision nền với writer thực tế vẫn cần chốt trước code.

**Nhận ra yêu cầu gửi lại bằng gì?** owner_id/company_id/request_key tìm SaveRequest. Canonical giống trả version kết quả gốc và mã cảnh báo lọc theo quyền hiện tại, không ghi thêm; khác trả KEY_CONFLICT. A tạo v1, B sửa v2, phát lại A trả kết quả v1 nhưng nháp giữ v2. Lỗi rollback cả nháp/mục/điều kiện và SaveRequest.

## Kiểm tra tài liệu và giới hạn

| Kiểm tra | Tình trạng ghi nhận |
| --- | --- |
| XML drawio/SVG hợp lệ | Đã phân tích đủ bốn tệp XML, không trùng ID, các tham chiếu parent/source/target tồn tại. |
| Nhãn/thuộc tính và số lượng quan hệ khớp nguồn/SVG | Đã đối chiếu tự động: 65 nhãn Class, 128 nhãn ERD khớp; đã sửa bội số lịch sử thành 1..* cho nháp đã lưu. |
| Hình xuất đọc rõ, không chồng chữ/đường nối | Đã render và xem hai SVG cùng hai trang PDF mới; kiểm tra chữ tiếng Việt, bội số và đường nối. |
| PDF sơ đồ chung | Đủ 10 trang; trang 7/8 khớp bản mới. Đối chiếu luồng nội dung tám trang khác và kích thước cả 10 trang với main, không thay đổi. |
| git diff --check, phạm vi file thay đổi | Đã kiểm tra không lỗi khoảng trắng; thay đổi chỉ thuộc tài liệu NIC-10 và PDF/báo cáo bàn giao liên quan. |
| TC-01 đến TC-18 của add-on | Chưa chạy; NIC-10 chỉ thiết kế, không có căn cứ ghi đạt runtime. |

G0-2 đến G0-5 vẫn chờ Thái và nhóm rà soát: phạm vi form, ma trận quyền, allowlist, nhóm phẳng/một điều kiện, lưu Draft có BLOCK_APPROVAL, lịch sử yêu cầu không TTL trong MF-02, giao dịch/revision nền. Đây là phương án review, không phải biên bản tập thể đã phê duyệt.

## Bàn giao

Nhánh `docs/trung/NIC-10-class-erd` từ fork của Trung về main của fitnguyenthaiz/project_cnpm_group_i. Liên kết PR sẽ bổ sung vào Jira NIC-10 và phần bàn giao trong cuộc trao đổi sau khi tạo PR. Chỉ Thái review và merge; NIC-10 không tự gộp main.

Việc tiếp theo: Thái rà soát thiết kế; Trung và Thịnh đối chiếu SaveRequest/phát lại/đồng thời/rollback với TC-15 đến TC-17 và Sequence lưu; Tuấn/Thanh thống nhất schema nhóm/allowlist. Chỉ triển khai ghi sau khi xác nhận các quyết định liên quan và có chiến lược runtime cụ thể.

[Quay lại danh sách nhóm](../README.md)

## Đồng bộ sau rà soát

Đã làm rõ view của yêu cầu lưu và cách máy chủ chuẩn hóa phiên bản tạo mới để hai bộ thiết kế dùng cùng cách hiểu. Căn cứ kiểm tra trường bắt buộc và hiệu lực preview tiếp tục chờ G0-5. PDF tổng hợp tạm giữ theo main để hai PR không xung đột tệp nhị phân. Bản nguồn và SVG của phần việc vẫn được cập nhật. Sau khi cả NIC-10 và NIC-11 được gộp, cần xuất lại PDF chung đủ các sơ đồ mới. Chưa chạy kiểm thử add-on.

## Ghi nhận sau khi gộp ngày 30/12/2026

Phần việc đã được gộp vào main. PDF chung được xuất lại từ bộ SVG đã tích hợp. [Kết quả rà soát sau gộp](../../meetings/2026-12-30-ra-soat-sau-gop.md) và [báo cáo Sprint 3](../../reports/README.md) ghi tình trạng hiện tại. Các ghi nhận PDF tạm giữ ở trên mô tả giai đoạn trước khi gộp. Các mục G0 còn mở và trạng thái chưa chạy kiểm thử add-on được giữ nguyên.
