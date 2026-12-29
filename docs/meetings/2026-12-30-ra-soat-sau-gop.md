# Rà soát tài liệu sau khi gộp các PR

**Ngày 30/12/2026 · STD-MF-02 · Nhóm I CNPM**

## Căn cứ

PR #1 của Thanh, #2 của Tuấn, #3 của Thái, #4 của Thịnh và #5 của Trung đã được gộp vào main. Lượt rà soát này sử dụng phần nộp của các thành viên làm nội dung chính thức trong kho chung. Bộ tài liệu chuẩn bị ban đầu được cập nhật theo nội dung đã tích hợp.

Đã đối chiếu đề bài Studio, SRS, BFD, Context, Use Case, Activity, Flow, Package, Class, ERD, hai Sequence, API Contract, Data Dictionary và kế hoạch TC-01 đến TC-18. G0-1 về phạm vi 5 luồng nghiệp vụ và 2 luồng AI đã được xác nhận. Việc gộp PR chưa xác nhận thay các chính sách G0 khác.

## Kết quả và chỉnh sửa

| Nội dung | Kết quả rà soát và cách xử lý |
| --- | --- |
| Thiết kế dữ liệu và lời gọi lưu | Class, ERD, API và Sequence đã thống nhất view, đầu vào tạo mới, phiên bản khi cập nhật, SaveRequest và kết quả lịch sử. Bổ sung các điểm này vào đặc tả UC-05. |
| Thứ tự nhiều nhóm | Data Dictionary có group_order suy ra từ lần xuất hiện đầu của nhóm. Bổ sung mô tả vào UC-02 và biến thể TC-03b. Giữ trạng thái phương án G0-5, chưa chạy. |
| Trường bắt buộc bị ẩn | Activity/Flow có câu dễ được hiểu là chính sách cho lưu Draft đã chốt. Sửa nhãn để ghi rõ đề xuất chờ G0-5. Giữ nguyên đường luồng và bố cục hình. Cảnh báo trong đặc tả cũng phải tuân thủ quyền đọc. |
| Sơ đồ Package | Bổ sung tên SaveRequest vào trách nhiệm lịch sử yêu cầu lưu theo thiết kế của Trung, giữ ghi chú G0-5. |
| Tài liệu lỗi thời | Cập nhật các đoạn tổng hợp còn ghi ERD thiếu lịch sử, G0-1 còn chờ hoặc PR chưa gộp. Các phiếu có ngày giữ nội dung lịch sử và thêm liên kết theo dõi mới. |
| README và báo cáo | Viết lại theo kết quả hiện có, bổ sung Lab và tách khỏi add-on đồ án chưa triển khai. Trạng thái Jira được đối chiếu trực tiếp, không tự chuyển nhiệm vụ hoặc kết thúc sprint. |
| PDF sơ đồ | Xuất lại đủ 10 trang từ SVG đã tích hợp. Giữ chữ tiếng Việt, nét đứt và đầu mũi tên. PDF dùng văn bản có thể tìm kiếm và trang theo tỉ lệ sơ đồ để giữ chữ rõ. |

## Kiểm tra chất lượng tài liệu

Đã kiểm tra nguồn XML, sự tương ứng nội dung nhãn với SVG và các điểm đầu/cuối luồng. Lượt rà soát độc lập chưa phát hiện mâu thuẫn chính mới giữa Class, ERD, API và Sequence. Các sơ đồ vẫn dùng trắng đen, nhãn luồng chữ đen và không nền.

PDF giữ đủ 10 sơ đồ theo thứ tự BFD, Context, Use Case, Activity, Flow, Package, Class, ERD, Sequence Preview và Sequence Save. Một số trang lớn hơn A3 để tránh thu chữ quá nhỏ. Khi in cần chọn thu vừa trang hoặc bố trí lại trang in riêng. Các kiểm tra này xác nhận chất lượng tài liệu, chưa chứng minh chức năng add-on đã đạt.

## Nội dung giữ lại để nhóm xem xét

- G0-2 về form, trường, view sau kế thừa và phạm vi công ty chính thức.
- G0-3/G0-4 về ma trận quyền, widget và toán tử được phép.
- G0-5 về cách triển khai giao dịch, phối hợp khi nền thay đổi, chính sách giữ lịch sử và xử lý yêu cầu gửi lại. Đã có phương án dữ liệu và trình tự, cần xác nhận trước khi hiện thực.
- S-06/TC-12/TC-12b cần nguồn giá trị hoặc bằng chứng preview do máy chủ xác minh. Không tự thêm cờ hợp lệ do UI khai hoặc lưu giá trị mẫu vào nháp.
- G0-6 về đường dẫn add-on và kiểm tra cài đặt trên cơ sở dữ liệu thử.

## Đối chiếu Odoo

Đã kiểm tra môi trường và chạy lại bài kiểm Lab chỉ đọc. Kết quả được ghi tại [phiếu kiểm tra Odoo](../reports/2026-12-30-kiem-tra-Odoo.md). Lab đang chạy minh họa xem trước, chưa có trình chỉnh bố cục hoặc lưu nháp của erp_studio_student. 18 ca kiểm thử chính thức và các biến thể tiếp tục chưa chạy.

Tại thời điểm đọc Jira, NIC-8 đến NIC-12 đều Done và Sprint 3 đang hoạt động. Phiếu này ghi kết quả rà soát, chưa ghi nhận một cuộc họp, nghiệm thu toàn bộ thiết kế hoặc xác nhận tập thể mới.
