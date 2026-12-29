# Rà soát thiết kế trước khi code · NIC-12

**Ngày 29/12/2026 · Phần tổng hợp của Thái.** Đây là phiếu rà soát bộ tài liệu và các PR đang mở. Chưa ghi nhận cuộc họp hoặc phê duyệt tập thể. Các quyết định nghiệp vụ chưa được nhóm xác nhận vẫn là đề xuất.

## Phạm vi đã đối chiếu

Nhiệm vụ [NIC-12](https://fitngthz.atlassian.net/browse/NIC-12) tiếp nối NIC-6. Căn cứ là đề bài Studio, đặc tả STD-MF-02, UC, Activity, luồng màn hình, Class, ERD, hai Sequence và TC-01 đến TC-18. Chỉ đọc nội dung PR của thành viên để rà soát, chưa đưa các thay đổi đó vào bản chung.

Phạm vi toàn đồ án đã được xác nhận gồm 5 luồng nghiệp vụ chính và 2 luồng AI. Các hình trong lượt rà soát này tập trung vào STD-MF-02. Đề xuất/tạo trường thuộc MF-01. Duyệt và công bố thuộc MF-04.

## Kết quả phần tài liệu của Thái

| Tài liệu | Nội dung đã làm rõ |
| --- | --- |
| [CTX-02](../SRS/diagrams/CTX-02.svg) và [nguồn](../SRS/diagrams/CTX-02.drawio) | Chốt ranh giới MF-02, đưa kho nháp vào trong hệ thống, phân biệt nền tảng Odoo, giới hạn cấu hình và các liên kết nghiệp vụ dự kiến MF-01/MF-06/MF-04. Bảy luồng dữ liệu D01–D07 có bảng giải thích kèm theo. |
| [PKG-02](../SWD/diagrams/PKG-02.svg) và [nguồn](../SWD/diagrams/PKG-02.drawio) | Bổ sung điểm gọi nghiệp vụ và ba package con schema, kiểm tra cấu hình, xem trước. Các phụ thuộc tới dữ liệu nháp, quyền và ORM thể hiện rõ trách nhiệm đọc, ghi và kiểm tra lại cấu hình. |
| [Fit-Gap](../SRS/Fit-Gap.md) | Tách điều đã quan sát với chính sách chờ chốt. Bổ sung hiện trạng Studio Lab và khác biệt đường dẫn add-on. |
| [Thiết kế phần mềm](../SWD/README.md) | Bảng trách nhiệm đọc/ghi, giới hạn quyền và thứ tự chuẩn bị triển khai. |
| [Truy vết](../SRS/Traceability.md) | Đối chiếu STD-FR-02, STD-MF-02, STD-RQ-CORE-02, STD-AC-02 với UC, UI, dữ liệu, sơ đồ và đủ 18 mã TC. |

## Các PR đã đọc

| Nội dung | Kết quả đối chiếu | Việc tiếp theo |
| --- | --- | --- |
| [Thanh · PR 1 · NIC-9](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/1) | Bản sửa mới đã xử lý cả ba [góp ý trước](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/1#issuecomment-8156758328). Đã kiểm tra bước lọc TC-18, các nhánh gửi lại TC-16 và đường sửa khi thiếu dữ liệu/xung đột. | Phần sửa phù hợp thiết kế, xem [kết quả đối chiếu](2026-12-29-NIC-9-ra-soat-phan-hoi.md). Chính sách G0 và thiết kế lịch sử khóa tiếp tục được theo dõi theo người phụ trách. Chưa gộp. |
| [Tuấn · PR 2 · NIC-8](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/2) | Use Case và đặc tả đã tách năm thao tác, vai trò mẫu và MF-04. [Phản hồi G0 đã đăng](https://github.com/fitnguyenthaiz/project_cnpm_group_i/pull/2#issuecomment-8171298790) trả lời các câu hỏi cần chốt. | Cập nhật G0-1 đã xác nhận. Thay câu khẳng định cả nhóm đã thống nhất bằng trạng thái đề xuất ở G0-2 đến G0-5. Cập nhật hiện trạng mẫu chỉ có trong Lab. Cảnh báo trường bắt buộc phải tôn trọng quyền đọc. Chưa gộp. |

Hai PR vẫn mở khi kiểm tra. Chưa có PR của Trung hoặc Thịnh trong danh sách PR đang mở ở thời điểm rà soát. Không kết luận hai thành viên chưa làm bài. Việc rà soát Class, ERD và hai Sequence dựa trên bản chung đang có.

## Các điểm còn phải thống nhất

| Mã theo dõi | Vấn đề và tác động | Phương án để nhóm xem xét | Người phối hợp | Điều kiện hoàn tất |
| --- | --- | --- | --- | --- |
| G0-2 | Chưa chốt phạm vi form và trường chính thức. | Dùng Liên hệ với ba trường hiển thị và một trường nguồn điều kiện đã khảo sát. | Tuấn, Trung | Xác nhận model, XML ID, view sau kế thừa và phạm vi công ty. |
| G0-3 | R1/R2 là lựa chọn xem trước, khác với tài khoản đăng nhập. | Lấy phần giao quyền thật và vai trò. Trường nguồn ngoài quyền làm mục phụ thuộc bị loại trước khi xét điều kiện. | Thịnh, Thái | Ma trận có người gọi ít quyền hơn R1, khác công ty và bị thu hồi quyền. |
| G0-4 | Widget mặc định đang được API minh họa ghi bằng mã `char`. | Thống nhất mã widget, ba trường hiển thị, nguồn Boolean, toán tử `eq` và giá trị `true/false`. | Tuấn, Thanh | Các ví dụ trong UI, hợp đồng và đặc tả dùng cùng danh sách. |
| G0-5 · khóa yêu cầu | ERD/Class mới có một `request_key` trên nháp, chưa giữ được các lần lưu trước. | Đề xuất sổ yêu cầu riêng, duy nhất theo người gọi/công ty/khóa, giữ nội dung đã chuẩn hóa cùng kết quả. Ghi sổ và nháp trong cùng giao dịch. | Trung, Thịnh | Chốt nơi lưu, ràng buộc duy nhất, nội dung đối chiếu, thời hạn giữ và hành vi gửi lại sau một lần lưu khác. Sửa cả ERD, Class, SEQ-Save. |
| G0-5 · căn cứ nền | Chưa xác định cách đánh dấu view nền sau kế thừa hoặc thời điểm xem trước hết hiệu lực. | Phân biệt căn cứ nền với phiên bản nháp. Đổi cấu hình hoặc bản nền phải làm mất hiệu lực kết quả xem trước cũ. | Trung, Thịnh | Hợp đồng và Sequence chỉ rõ kiểm tra trước khi ghi, kể cả hai phiên cùng sửa. |
| G0-5 · TC-12 | Mẫu đang dùng không chứng minh được trường bắt buộc ở mọi ngữ cảnh. | Chuẩn bị mẫu kiểm thử riêng. Chặn duyệt và đề xuất vẫn cho lưu nháp để sửa, cảnh báo theo quyền. | Tuấn, Thanh, Thịnh | Chốt mẫu, thông báo và điểm chuyển giao sang MF-04. |
| G0-6 | Add-on đồ án cần ở `custom_addons` nhưng Compose chỉ gắn `addons`. | Giữ mount cũ, bổ sung mount và `addons_path` phù hợp khi có add-on đồ án. | Thái | Kiểm tra cài/upgrade trên database thử và cách quay lại cấu hình. |

Các đầu việc trên theo phân công hoặc đề xuất phối hợp của lượt rà soát. Chưa tự đặt hạn mới hoặc xác nhận thay cho thành viên.

## Kết luận triển khai

Có thể chuẩn bị khung add-on, giao diện tĩnh bốn màn hình, dữ liệu trao đổi và giao diện hàm kiểm tra cấu hình. Đọc schema bằng ORM cần kiểm tra quyền trên môi trường thử trước khi tích hợp. Chính sách xem trước chờ G0-2 đến G0-4. Chức năng ghi nháp chờ G0-5. Cài add-on đồ án chờ kiểm tra G0-6.

Chưa đủ cơ sở kết luận toàn bộ thiết kế đã sẵn sàng để code chức năng lưu hoặc để nghiệm thu STD-MF-02. Cả 18 TC vẫn chưa chạy cho add-on đồ án. Các kết quả sơ bộ của Studio Lab được ghi riêng trong Fit-Gap. Docker Engine đang dừng ở lượt rà soát này nên không có lần kiểm thử Odoo mới.

## Kiểm tra tài liệu

Kiểm tra nguồn XML và SVG hợp lệ, chiều mũi tên phụ thuộc, nhãn dữ liệu đọc/ghi, phạm vi MF-04 và các đường dẫn nội bộ. Mở ảnh xuất để kiểm tra chữ tiếng Việt, bố cục trắng đen và độ rõ của đường nối.

Theo yêu cầu trình bày bổ sung, cả 10 sơ đồ trên máy dùng chữ đen và nhãn luồng không có nền. Đã bỏ các hình chữ nhật trắng sau nhãn, dời nhãn D06/D07, các nhãn phụ thuộc của PKG-02 và nhãn điều kiện/cảnh báo trong hai Sequence. Giữ nguyên nội dung nhãn và các điểm đầu, cuối của luồng. Tệp nguồn, SVG, PNG của BFD và PDF 10 trang đã được đồng bộ. Việc chỉnh định dạng các sơ đồ chung không đưa nội dung mới từ PR thành viên vào nhánh. Các kiểm tra này chỉ xác nhận chất lượng tài liệu.

## Theo dõi sau ngày lập phiếu

Ngày 30/12/2026, PR #1 đến #5 đã được gộp. Các nhận xét về PR đang mở, lịch sử yêu cầu còn thiếu hoặc Docker đang dừng ở trên ghi lại thời điểm rà soát ban đầu. Xem [kết quả rà soát sau gộp](2026-12-30-ra-soat-sau-gop.md) và [kiểm tra Odoo](../reports/2026-12-30-kiem-tra-Odoo.md) để biết tình trạng hiện tại. Phiếu này được giữ làm lịch sử, không tự xác nhận các chính sách G0 còn mở.
