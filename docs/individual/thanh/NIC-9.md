# Thanh · Hoạt động và điều hướng biểu mẫu

[Sprint 3 · NIC-9](https://fitngthz.atlassian.net/jira/browse/NIC-9) · Hạn 29/12/2026 · [PR #1](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/1) · [Nhánh đang gửi duyệt](https://github.com/chunguyenlanthanh/project_cnpm_group_i/tree/docs/thanh/NIC-9-flow)

## Từ chọn biểu mẫu đến lưu nháp

[ACT-02](../../SRS/diagrams/ACT-02.svg) tách năm bước của STD-MF-02 thành hai làn **Người thiết kế** và **Hệ thống**. [FLOW-02](../../SRS/diagrams/FLOW-02.svg) dùng ví dụ Liên hệ trong [đặc tả UC-01 đến UC-05](../../SRS/STD-MF-02.md) để minh họa từng nút và vị trí cảnh báo. Hai bước sắp xếp trường và đặt điều kiện cùng nằm ở UI-02.

1. Tại UI-01, chọn biểu mẫu Liên hệ và phiên bản nền V1, rồi bấm **Thiết kế**.
2. Tại UI-02, đưa Tên lên đầu nhóm, chọn thứ tự nhập và widget. Đặt điều kiện chỉ hiện Điện thoại khi `is_company = true`. Bấm **Xem trước**.
3. Tại UI-03, xem mẫu doanh nghiệp M1 với R1, sau đó đổi sang R2. Nếu người thiết kế có đủ quyền, R1 thấy Tên, Điện thoại và Email. R2 chỉ thấy Tên và Điện thoại. Với mẫu cá nhân M2, điều kiện hiển thị loại thêm Điện thoại.
4. Bấm **Tiếp tục** để đến UI-04. Nhập mô tả tác động và bấm **Lưu bản nháp**. Hệ thống lưu cấu hình từ UI-02, giữ nguyên biểu mẫu đang dùng. Giá trị mẫu và kết quả đã lọc ở UI-03 không được ghi vào nháp.

Ví dụ R1/R2 ở trên giả định quyền hiệu lực cho phép đọc `is_company`. Tình huống thiếu quyền đọc trường nguồn được tách riêng trong TC-18 dưới đây.

## Khi có lỗi hoặc cảnh báo

| Tình huống | Phản hồi và đường quay lại | Ca đối chiếu |
|---|---|---|
| Điều kiện sai kiểu hoặc trường nguồn không còn tồn tại | Dừng xem trước, chỉ ra điều kiện sai ở UI-02 và giữ phần hợp lệ. Chọn lại nguồn hoặc giá trị Boolean rồi bấm **Xem trước**. | TC-06, TC-07 |
| Đổi vai trò hoặc mẫu | Xóa kết quả cũ ngay. Máy chủ lọc lại theo cả quyền người gọi và vai trò mẫu. UI-03 bỏ phản hồi cũ đến muộn. Trường ngoài quyền không xuất hiện trong dữ liệu, nhãn hay cảnh báo. | TC-08 đến TC-10 |
| Không được đọc trường nguồn của điều kiện | Trước khi xét điều kiện, máy chủ loại cả mục phụ thuộc khỏi kết quả. Không dùng bố cục, nhãn hoặc thông báo lỗi để tiết lộ giá trị trường nguồn. | TC-18 |
| Trường bắt buộc bị ẩn theo điều kiện và chưa có giá trị | Trên mẫu riêng, UI-03 cảnh báo **chặn duyệt**. Chọn **Sửa bố cục** để quay lại UI-02, bỏ điều kiện ẩn và xem lại. Cũng có thể tiếp tục sang UI-04 để lưu nháp kèm cảnh báo. Duyệt và công bố thuộc STD-MF-04. | TC-12 |
| Thiếu mô tả tác động hoặc khóa yêu cầu | UI-04 giữ nội dung và báo phần còn thiếu. Bổ sung mô tả hoặc để giao diện chuẩn bị khóa còn thiếu, rồi gửi lại yêu cầu lưu. | TC-13 |
| Phiên bản nền hoặc nháp đã thay đổi | Nhận `VERSION_CONFLICT`, giữ phần đang sửa và không ghi đè bản mới. Tải phiên bản mới, đối chiếu rồi áp lại phần sửa ở UI-02. Xem trước lại trước khi về UI-04 lưu bằng yêu cầu mới. | TC-15 |
| Đã lưu nhưng mất phản hồi | Gửi lại đúng khóa và đúng nội dung của lần trước. Sau khi kiểm tra quyền, máy chủ tra lịch sử và trả kết quả đã lưu, không ghi thêm hoặc tăng phiên bản. | TC-16 |
| Gửi cùng khóa với nội dung khác | Nhận `KEY_CONFLICT`, không ghi và giữ nội dung tại UI-04. Đối chiếu yêu cầu trước, chỉ dùng khóa mới khi đã xác nhận muốn lưu nội dung mới. | TC-16 |

## Tình huống riêng cho TC-18

Dùng một vai trò thử được đọc Điện thoại nhưng không được đọc `is_company`. Đây là tình huống quyền riêng, cần cấu hình và xác nhận trước khi chạy thử. Bố cục gốc vẫn có điều kiện chỉ hiện Điện thoại khi `is_company = true`.

| Mẫu thử | Giá trị trường nguồn trong bộ dữ liệu giả | Kết quả cần thấy dưới vai trò thử |
|---|---|---|
| M1 · Doanh nghiệp | `is_company = true` | Điện thoại bị loại khỏi phản hồi và bản xem trước. |
| M2 · Cá nhân | `is_company = false` | Điện thoại cũng bị loại khỏi phản hồi và bản xem trước. |

Giá trị trường nguồn trong bảng chỉ mô tả dữ liệu chuẩn bị cho người kiểm tra. Máy chủ phải kiểm tra quyền trên trường nguồn trước khi xét giá trị ấy. Không trả tên, nhãn, giá trị của mục bị loại hoặc cảnh báo phân biệt M1/M2 có thể làm lộ loại liên hệ. Quy tắc này áp dụng theo giao của quyền thật của người gọi và vai trò mẫu. Trên ACT-02, bước loại mục phụ thuộc nằm ngay sau bước lọc trường theo quyền.

## Gửi lại yêu cầu lưu và sửa lỗi

Ví dụ yêu cầu K1 đã lưu thành công nháp số 24 ở phiên bản 1 nhưng phản hồi bị mất. UI-04 giữ nguyên cấu hình, tác động, các phiên bản đã gửi và khóa K1 để thử lại. Máy chủ kiểm tra quyền, tra lịch sử theo người gọi, công ty và K1, rồi trả mã nháp, phiên bản và cảnh báo của lần lưu đó. Lần gửi lại không tăng phiên bản hoặc tạo thêm bản ghi.

Việc tra lịch sử diễn ra trước kiểm tra phiên bản cho một lần ghi mới. Nếu nháp đã được lưu thêm bằng K2, lần gửi lại K1 vẫn trả kết quả cũ của K1. Kết quả đó xác nhận lần lưu K1, không đại diện cho phiên bản mới nhất. Muốn sửa tiếp, người dùng phải đọc lại dữ liệu hiện hành. Nếu nội dung gửi với K1 khác nội dung đã lưu, máy chủ trả `KEY_CONFLICT`.

Trên ACT-02, nhánh thiếu tác động hoặc khóa quay lại UI-04 để bổ sung. Nhánh `VERSION_CONFLICT` dẫn sang bước giữ nội dung, tải dữ liệu mới và đối chiếu, rồi quay UI-02 để áp lại phần sửa và xem trước. Các đường này không kết thúc ở nút báo lỗi.

## Kết quả rà soát cập nhật ngày 29/12/2026

Đã đối chiếu STD-FR-02, STD-MF-02, STD-AC-02 và STD-RQ-CORE-02 với [hợp đồng xử lý](../../SWD/API-Contract.md), [Sequence xem trước](../../SWD/diagrams/SEQ-Preview.svg), [Sequence lưu nháp](../../SWD/diagrams/SEQ-Save.svg) và [ma trận kiểm thử](../../testing/README.md).

Đã cập nhật [nguồn ACT-02](../../SRS/diagrams/ACT-02.drawio) và xuất lại SVG bằng draw.io sau phản hồi về TC-18, TC-16, TC-13 và TC-15. Đã đối chiếu nhãn giữa nguồn và ảnh xuất, kiểm tra đường đi từ lỗi đến bước sửa và gửi lại. [FLOW-02](../../SRS/diagrams/FLOW-02.drawio) giữ nguyên bố cục bốn màn hình. Phần thay đổi lần này nằm trong ACT-02 và báo cáo cá nhân.

Các ca kiểm thử trên Odoo chưa chạy. Những kiểm tra trên đây thuộc rà soát thiết kế. Cơ chế lưu lịch sử khóa cho TC-16 vẫn cần được chốt theo [từ điển dữ liệu](../../SWD/Data-Dictionary.md). Cần cùng Tuấn và Thái xác nhận [G0-4](../../SRS/Fit-Gap.md) về widget, phép so sánh Boolean và thống nhất mẫu riêng cho TC-12, TC-18. PR tiếp tục chờ Thái duyệt.

[Quay lại danh sách nhóm](../README.md)
