# Kế hoạch dự án · Nhóm I CNPM

**Sprint 3 trong 10 sprint dự kiến · 23–30/12/2026**. Đầu ra của tuần là bộ sơ đồ đã được nhóm rà soát và danh sách quyết định còn thiếu để bắt đầu lập trình STD-MF-02. Kết quả của sprint này được đánh giá qua tài liệu có thể mở, sửa và kiểm tra chéo.

## Tình trạng ngày 30/12/2026

NIC-8 đến NIC-12 đang Done trên Jira, Sprint 3 vẫn hoạt động tại thời điểm kiểm tra. PR #1 đến #5 đã được gộp. [Báo cáo Sprint 3](../reports/README.md) và [phiếu rà soát sau gộp](../meetings/2026-12-30-ra-soat-sau-gop.md) ghi kết quả thực tế. Các quyết định G0 còn mở được giữ theo [Fit-Gap](../SRS/Fit-Gap.md). Các bước hướng dẫn chuẩn bị/gửi duyệt dưới đây là quy trình đã dùng và tiếp tục áp dụng cho phần việc sau.

## Phân công và phụ thuộc

| Người phụ trách | Đầu vào từ Sprint 2 | Việc cần nộp | Nhánh gợi ý | Hạn |
|---|---|---|---|---|
| Tuấn | NIC-3 · yêu cầu | [NIC-8](https://fitngthz.atlassian.net/jira/browse/NIC-8) · Use Case và đặc tả | `docs/tuan/NIC-8-use-case` | 29/12 |
| Thanh | NIC-7 · luồng thao tác | [NIC-9](https://fitngthz.atlassian.net/jira/browse/NIC-9) · Activity và luồng màn hình | `docs/thanh/NIC-9-flow` | 29/12 |
| Trung | NIC-4 · đối tượng Odoo | [NIC-10](https://fitngthz.atlassian.net/jira/browse/NIC-10) · Class, ERD và từ điển | `docs/trung/NIC-10-data` | 29/12 |
| Thịnh | NIC-5 · ca kiểm tra | [NIC-11](https://fitngthz.atlassian.net/jira/browse/NIC-11) · hai Sequence và ca kiểm tra | `docs/thinh/NIC-11-sequence` | 29/12 |
| Thái | NIC-6 · phạm vi | [NIC-12](https://fitngthz.atlassian.net/jira/browse/NIC-12) · ngữ cảnh, Package và rà soát | `docs/thai/NIC-12-architecture` | 29/12 |

**Trước khi vẽ.** Thái chia sẻ tài liệu nền theo [hướng dẫn GitHub](../CONTRIBUTING.md). Tuấn và Thanh đối chiếu mã UC với UI. Trung và Thịnh thống nhất tên lớp, trường và kết quả trả về. Cả nhóm dùng chung ví dụ trong [đặc tả](../SRS/STD-MF-02.md).

**Khi gửi duyệt.** Mỗi người mở lại nguồn và ảnh của mình, so sánh luồng bình thường với ít nhất một nhánh lỗi, ghi các điểm còn bất đồng vào PR và gắn PR vào Jira. Thái kiểm tra thay đổi trên từng PR, ghi kết luận rồi cập nhật báo cáo khi có bằng chứng. Các tên nhánh ở bảng là gợi ý, chưa được tạo.

## Rủi ro và hành động

| Dấu hiệu | Người xử lý | Việc làm tiếp theo |
|---|---|---|
| Kế hoạch mới có thiết kế chi tiết cho STD-MF-02 | Thái | Đối chiếu [bảy luồng đã xác nhận](../README.md) khi lập kế hoạch các sprint tiếp theo. Chuẩn bị sớm dữ liệu cho hai luồng AI. |
| Hai sơ đồ mô tả khác nhau về trường bị ẩn | Tuấn, Thanh | Tách trường ẩn do điều kiện khỏi trường ngoài quyền. Đối chiếu TC-09 và TC-12. |
| Thiết kế lưu trùng hoặc ghi đè bản mới | Trung, Thịnh | Kiểm tra TC-15, TC-16 và chốt cách lưu lịch sử trước khi làm chức năng ghi. |
| Add-on đặt ngoài thư mục đang gắn vào Docker | Thái | Chốt đường dẫn, kiểm tra trên một bản thử riêng. |

## Tiêu chí kết thúc phần thiết kế

- [ ] Ảnh của từng sơ đồ trong [danh mục](../So-do.html) khớp với tệp nguồn. Từng thành viên giải thích được phần mình sửa.
- [ ] Năm thao tác, bốn màn hình và tên dữ liệu nhất quán với [bảng truy vết](../SRS/Traceability.md).
- [ ] Có phương án lọc quyền phía máy chủ, cảnh báo chặn duyệt, xử lý phiên bản và chống trùng.
- [ ] Đã ghi lại các quyết định G0, người phụ trách và phần việc có thể bắt đầu code trong [biên bản](../meetings/README.md).
- [ ] Có đường dẫn PR, nhận xét và kết quả rà soát trong [báo cáo](../reports/README.md).
