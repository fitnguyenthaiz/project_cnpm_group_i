# Đối chiếu phản hồi và bản sửa của Thanh · NIC-9

**Rà soát ngày 29/12/2026 · Thái · NIC-12.** Đã đọc nội dung cập nhật trên [PR của Thanh](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/1), báo cáo NIC-9 và cả nguồn draw.io lẫn SVG của ACT-02. Việc đối chiếu dùng STD-FR-02, STD-MF-02, STD-AC-02, STD-RQ-CORE-02, hợp đồng xử lý và TC-01 đến TC-18. PR vẫn chưa gộp.

## Ba góp ý đã được xử lý

| Nội dung | Bằng chứng trong nguồn và báo cáo | Kết luận |
| --- | --- | --- |
| Quyền trường nguồn · TC-18 | ACT đi từ `filter` sang `dependencies` rồi mới xét điều kiện. Bước mới loại mục phụ thuộc khi không đọc được trường nguồn. Báo cáo có M1/M2, cả hai đều loại Điện thoại khi không đọc được `is_company`. | Đúng với phương án đã đề xuất. Không suy ra dữ liệu bị giới hạn qua trạng thái hiện/ẩn. Quyền thật và vai trò mẫu đều tham gia quyết định. |
| Yêu cầu lưu gửi lại · TC-16 | Sau kiểm tra quyền và dữ liệu bắt buộc, ACT tra lịch sử theo người gọi/công ty/khóa. Cùng nội dung đi tới `replay`, khác nội dung đi tới `key-conflict`. Chỉ khóa chưa dùng mới đi sang kiểm tra cấu hình và phiên bản cho lần ghi mới. | Trình tự phù hợp hợp đồng. Lần gửi lại không ghi hoặc tăng phiên bản. Báo cáo cũng nêu K1 phải còn trả được kết quả cũ sau lần lưu K2. |
| Sửa dữ liệu thiếu và xung đột · TC-13, TC-15 | Nhánh `missing` nối về `impact` tại UI-04. `version-error` nối sang `reconcile`, tải bản mới và quay UI-02 để áp lại phần sửa, xem trước rồi lưu. | Đã có đường thực hiện tiếp và giữ phần đang sửa. Không ghi đè bản mới hơn. |

ACT còn có vòng mất phản hồi → giữ nguyên yêu cầu → gửi lại, cùng nhánh hủy toàn bộ giao dịch khi lưu lỗi. Nội dung phản hồi và phần sửa trong tệp thực tế phù hợp nhau.

## Kiểm tra tính thống nhất của tài liệu

- Cả 79 nhãn trong nguồn ACT-02 đều có trong SVG. Các liên kết của ba nhánh bổ sung đã được đối chiếu trực tiếp từ nguồn XML.
- FLOW-02 giữ nguyên trong lần sửa này. Bốn màn hình và ví dụ Liên hệ vẫn thuộc STD-MF-02.
- Phần lưu tiếp tục ghi cấu hình gốc, tác động và dữ liệu nháp. Xem trước không ghi bản ghi nghiệp vụ, lưu nháp không công bố.
- Báo cáo ghi đúng rằng các kiểm tra là rà soát thiết kế. Chưa có kết quả chạy các ca kiểm thử add-on.

## Kết luận phù hợp với đề tài

Ba góp ý trước đã được xử lý đúng về mặt thiết kế. Không phát hiện sai sót trọng yếu mới trong ba nội dung này. Có thể chấp nhận phần sửa của NIC-9 khi rà soát nội dung PR. Việc phê duyệt hoặc gộp PR vẫn do Thái quyết định.

Phương án cho lưu nháp khi có cảnh báo chặn duyệt, danh sách widget/toán tử và mẫu thử TC-12/TC-18 vẫn cần được nhóm xác nhận. Báo cáo Thanh đã ghi rõ các điểm G0 này. Cơ chế lưu lịch sử yêu cầu thuộc thiết kế dữ liệu cần Trung và Thịnh hoàn thiện, không nên coi phần chưa có trong ERD là nội dung Thanh chưa sửa.

Kết quả phản hồi cũ của K1 chỉ xác nhận lần lưu K1. Khi muốn sửa tiếp sau K2, phải đọc lại trạng thái mới. Chi tiết này trong báo cáo là phù hợp và cần được giữ khi triển khai.

Chưa đưa nội dung bản sửa từ PR Thanh vào nhánh công việc này. ACT-02 và FLOW-02 trong bản chung chỉ được chuẩn hóa định dạng cùng các sơ đồ khác theo yêu cầu trình bày. Không chạy kiểm thử Odoo hoặc đánh dấu 18 TC đã đạt từ kết quả đọc sơ đồ.

## Theo dõi sau ngày lập phiếu

Ngày 30/12/2026, PR #1 đến #5 đã được gộp. Các nhận xét về PR đang mở, lịch sử yêu cầu còn thiếu hoặc Docker đang dừng ở trên ghi lại thời điểm rà soát ban đầu. Xem [kết quả rà soát sau gộp](2026-12-30-ra-soat-sau-gop.md) và [kiểm tra Odoo](../reports/2026-12-30-kiem-tra-Odoo.md) để biết tình trạng hiện tại. Phiếu này được giữ làm lịch sử, không tự xác nhận các chính sách G0 còn mở.
