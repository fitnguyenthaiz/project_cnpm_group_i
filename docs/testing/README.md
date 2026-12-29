# Ma trận kiểm thử · STD-MF-02

**Thịnh · NIC-11**. Cả 18 ca dưới đây **chưa chạy**. Mục tiêu hiện tại là kiểm tra các nhánh trên sơ đồ. Chỉ điền kết quả thực tế sau khi có add-on và môi trường thử riêng.

## Chuẩn bị

Có thể dùng [hướng dẫn Studio Lab](../../addons/lab_studio_mf02/README.md) để đối chiếu nhanh M1, M2, R1 và R2 trên Odoo cục bộ. Kết quả của bản thử chỉ dùng để kiểm tra môi trường, chưa tính vào 18 ca bên dưới.

Dùng [hai liên hệ giả M1, M2](../SRS/STD-MF-02.md), vai trò R1 và R2, một tài khoản có quyền thiết kế và một tài khoản thường bị giới hạn. Không dùng tài khoản quản trị để chứng minh phân quyền. Chụp trạng thái biểu mẫu nền, dữ liệu mẫu và số bản nháp trước mỗi ca có thao tác ghi. Mỗi ca bắt đầu từ cấu hình hợp lệ, trừ thay đổi nêu tại dòng đó.

| Mã | Thao tác | Kết quả mong đợi |
|---|---|---|
| TC-01 | Mở UI-01 và chọn biểu mẫu Liên hệ được cấp quyền. | Nhận đúng mô hình, phiên bản và danh sách trường được phép. |
| TC-02 | Dùng tài khoản chưa được cấp quyền hoặc khác công ty để mở, xem trước và lưu nháp qua giao diện và lời gọi trực tiếp. | Từ chối, không trả dữ liệu ngoài phạm vi và không ghi thay đổi. |
| TC-03 | Đưa Tên lên đầu nhóm Liên hệ, kiểm tra vị trí và thứ tự di chuyển bằng Tab. | Thứ tự hiển thị và nhập liệu đúng với cấu hình. |
| TC-04 | Thử widget ngoài danh sách, hai vị trí trùng trong nhóm và thứ tự Tab trùng, từng trường hợp riêng. | Báo đúng vị trí lỗi, không áp dụng cấu hình sai. |
| TC-05 | Đặt điều kiện `is_company = true` rồi lần lượt chọn M1 và M2. | Điện thoại hiện với M1 và ẩn với M2. |
| TC-06 | Dùng chuỗi thay cho Boolean rồi thử toán tử không được hỗ trợ. | Máy chủ từ chối và chỉ chỗ sửa. Không thực thi biểu thức người dùng. |
| TC-07 | Dùng mô tả mẫu có trường nguồn đã mất hoặc thuộc mô hình khác. | Dừng xử lý, phát hiện phụ thuộc sai trước khi công bố. Không xóa trường thật để thử. |
| TC-08 | Xem M1 với R1 và người gọi có đủ quyền. | Nhận Tên, Điện thoại, Email của mẫu giả. |
| TC-09 | Đổi từ R1 sang R2 trên M1 và so sánh phản hồi, màn hình và cảnh báo. | Không còn tên trường, nhãn hoặc giá trị Email trong kết quả R2. Không hiện lại phản hồi R1 đến muộn. |
| TC-10 | Người có quyền thiết kế nhưng bị giới hạn Email chọn R1. | Không mở rộng quyền của người gọi. Email vẫn bị loại. |
| TC-11 | Mở biểu mẫu thật ở phiên thứ hai rồi xem trước và lưu nháp ở phiên thứ nhất. | Biểu mẫu thật và bản ghi nghiệp vụ ở phiên thứ hai giữ nguyên. Xem trước không tự tạo nháp. |
| TC-12 | Dùng mẫu riêng có một trường bắt buộc bị ẩn và chưa có giá trị. | Cảnh báo chặn duyệt. Theo đề xuất, vẫn có thể lưu nháp để sửa. |
| TC-13 | Gửi yêu cầu lưu thiếu mô tả tác động, sau đó thiếu khóa yêu cầu. | Không ghi, thông báo nội dung cần bổ sung và giữ phần đang sửa. |
| TC-14 | Lưu cấu hình gốc sau khi xem ở R2, mở lại bằng người thiết kế có đủ quyền. | Đúng cấu hình ban đầu gồm cả trường được phép thiết kế, đúng tác động và số phiên bản. Không lưu giá trị mẫu. |
| TC-15 | Hai phiên cùng đọc một nháp. Lưu phiên đầu rồi lưu phiên sau. Lặp lại với phiên bản nền đã đổi. | Trả xung đột cho phiên cũ. Không ghi đè dữ liệu mới. |
| TC-16 | Gửi lại cùng khóa và nội dung, thử lại sau khi có lần lưu khác, cuối cùng dùng cùng khóa với nội dung khác. | Lần lặp không tạo thêm hiệu ứng. Nội dung khác bị từ chối. Cần chốt lịch sử khóa trước khi chạy đủ ca. |
| TC-17 | Mô phỏng lỗi kiểm thử sau khi tạo phần đầu bản nháp nhưng trước khi ghi hết các trường. | Hủy toàn bộ giao dịch, số lượng và phiên bản trở về trạng thái trước lần lưu. |
| TC-18 | Chọn vai trò không được đọc trường nguồn của một điều kiện. | Không suy ra dữ liệu ẩn qua bố cục hoặc lỗi. Theo đề xuất, loại cả mục phụ thuộc khỏi phản hồi. |

## Đối chiếu nhánh Sequence với ca kiểm tra · NIC-11

Rà soát thiết kế ngày **29/12/2026** theo NIC-11 và danh sách gốc NIC-5. P-* thuộc SEQ-Preview, S-* thuộc SEQ-Save. Hậu tố a/b/c/d chỉ biến thể của ca hiện có. **Cả 18 TC và mọi biến thể đều chưa chạy trên add-on đồ án erp_studio_student.**

### Dữ liệu và vai trò chung

- A: người thiết kế thường, công ty C1, có quyền cấu hình res.partner / base.view_partner_form. B: có quyền thiết kế nhưng bị giới hạn Email. C: không có quyền thiết kế. Không dùng admin để chứng minh phân quyền.
- M1: Công ty Mẫu; is_company = true; Điện thoại 000 000 0000; Email demo@example.invalid. M2: Cá nhân Mẫu; is_company = false; Điện thoại 000 000 0001; Email person@example.invalid. Chỉ tạo dữ liệu giả trên database thử.
- L1: bố cục gốc gồm Tên, Điện thoại, Email; chỉ hiện Điện thoại khi is_company eq true. R1 cho Email, R2 giới hạn Email; quyền xem trước là giao với quyền thật của người gọi. Các kết quả thông thường giả định nguồn is_company được đọc; TC-18 kiểm ngoại lệ nguồn bị cấm.
- V1/V2: căn cứ nền ví dụ. D1/v3: mã nháp và phiên bản ví dụ. K1/K2: khóa yêu cầu. impact = “Đưa Tên lên đầu”. Không đoán ID của database thật.
- Freq: trường bắt buộc giả lập trong fixture riêng; không sửa trường nghiệp vụ thật để tạo lỗi. G0-2..G0-5 vẫn cần nhóm xác nhận.

### Truy vết từng nhánh

Tệp Excel gốc đính kèm NIC-5 có **7 ca**, dùng ví dụ Giá vốn/Mã đơn; repo hiện có **18 ca**, dùng Liên hệ/Email. Mã TC trong phần còn lại của tài liệu và hai Sequence là mã **repo**. Ký hiệu NIC5-TC-* dưới đây chỉ mã trong Excel gốc để tránh nhầm số; dữ liệu/role cũ là giả định, không tự dùng Sales Manager làm quyền đã cấu hình trên Odoo.

| Ca Excel NIC-5 | Ca repo tương ứng | Cách giữ ý nghĩa |
| --- | --- | --- |
| NIC5-TC-01 · Xem trước độc lập | TC-03, TC-11a/c | Sắp lại trường và chứng minh form thật không đổi. |
| NIC5-TC-02 · Vai trò có quyền | TC-08 | Đối chứng R1 được xem Email giả thay cho Giá vốn giả. |
| NIC5-TC-03 · Vai trò hạn chế | TC-09, TC-10 | Kiểm cả UI và response, không chỉ ẩn giá trị trên màn hình. |
| NIC5-TC-04 · Gọi trực tiếp ngoài quyền | TC-02 | Từ chối tại máy chủ cho preview/save ngoài phạm vi. |
| NIC5-TC-05 · Bắt buộc bị ẩn, thiếu giá trị | TC-12a | Gắn BLOCK_APPROVAL; xử lý lưu Draft còn chờ G0-5. |
| NIC5-TC-06 · Bắt buộc bị ẩn, đã có giá trị | TC-12b | Nhánh opt không chạy khi Freq có giá trị hợp lệ; không cảnh báo thiếu giá trị. |
| NIC5-TC-07 · Nguồn điều kiện đã xóa | TC-07 | Fixture tham chiếu trường mất bị từ chối; duyệt/công bố thực tế thuộc MF-04. |

| Nhánh | TC / vai trò | Dữ liệu và thao tác | Kết quả mong đợi | Trạng thái |
| --- | --- | --- | --- | --- |
| P-01 | TC-02 / C hoặc A ngoài C1 | Gọi preview trực tiếp khi thiếu quyền, khác công ty, role/sample ngoài danh sách; từng biến thể riêng. | ACCESS_DENIED; không trả dữ liệu/metadata ngoài quyền, không ghi. | Chưa chạy |
| P-02 | TC-11b / A | Đọc V1, thay nền fixture thành V2, gửi preview vẫn mang V1. | Hủy lượt xem, yêu cầu tải lại nền; không tạo nháp. | Chưa chạy |
| P-03, S-05 | TC-04 / A | Lần lượt gửi widget ngoài allowlist, trùng position trong nhóm, trùng tab_order qua preview/save. | INVALID_LAYOUT; chỉ vị trí được phép sửa; không ghi cấu hình sai. | Chưa chạy |
| P-03, S-05 | TC-06 / A | Thay Boolean bằng chuỗi “abc”, dùng toán tử ngoài danh sách, rồi chuỗi mã tùy ý; thử cả hai thao tác. | Từ chối sai kiểu/toán tử/mã; không eval/thực thi Python, SQL, JS; không ghi. | Chưa chạy |
| P-03, S-05 | TC-07 / A | Dùng schema giả có nguồn x_da_xoa; lặp với trường khác model. Không xóa trường thật. | INVALID_LAYOUT, không đánh giá/lưu cấu hình sai tham chiếu; không lộ metadata bị cấm. | Chưa chạy |
| P-04 | TC-18 / A, role bị cấm nguồn | Cấm đọc is_company; xem cả M1/M2, R1/R2. | Loại Điện thoại trước khi xét điều kiện; chỉ Tên và Email nếu được phép. Không suy nguồn qua cảnh báo/lỗi. Phương án chờ G0-3/G0-5. | Chưa chạy |
| P-05, S-06 | TC-12 / A | Ẩn Freq bắt buộc, chưa có giá trị; preview rồi lưu với impact. | BLOCK_APPROVAL không lộ trường ngoài quyền; đề xuất vẫn lưu Draft để sửa, không duyệt/công bố. Chờ G0-5. | Chưa chạy |
| Không vào opt P-05/S-06 | TC-12b / A | Freq bị ẩn nhưng đã có giá trị hợp lệ trong fixture, ví dụ mã vùng VN-HCM; kiểm preview và save. | Không gắn BLOCK_APPROVAL vì thiếu giá trị. Các kiểm tra quyền/cấu trúc/phiên bản khác vẫn áp dụng. Không tự coi là đã được duyệt. | Chưa chạy |
| P-06 | TC-05, TC-08 / A + R1 | Xem L1 trên M1 rồi M2; A đọc được Email và nguồn điều kiện. | M1: Tên/Điện thoại/Email. M2: Tên/Email. | Chưa chạy |
| P-07, P-08 | TC-09 / A + R2 | Xem R1 rồi đổi R2; trì hoãn phản hồi R1; kiểm toàn bộ response, UI, cảnh báo. | M1: Tên/Điện thoại. M2: Tên. Không có tên/nhãn/giá trị Email trong R2. UI xóa kết quả cũ, bỏ phản hồi muộn. | Chưa chạy |
| P-07 | TC-10 / B + R1 | B có quyền thiết kế nhưng bị giới hạn Email, vẫn chọn R1. | Không nâng quyền B; Email bị loại ở response và UI. | Chưa chạy |
| P-08 | TC-09b, TC-11b / A | Gửi hai lượt liên tiếp; đổi mẫu, bố cục hoặc nền khi lượt trước đang xử lý. | Chỉ nhận kết quả khớp lượt và bố cục/nền hiện tại. Không tái hiện kết quả cũ. | Chưa chạy |
| Ghi chú chỉ đọc | TC-11a / A | So sánh số nháp, view và bản ghi trước/sau preview; mở form thật ở phiên khác. | Không tạo nháp, không đổi dữ liệu/view. | Chưa chạy |
| S-01 | TC-02 / C hoặc A ngoài phạm vi | Gọi save trực tiếp khi thiếu quyền, khác công ty, mã nháp ngoài phạm vi; thử riêng. | ACCESS_DENIED; không đọc/ghi nháp ngoài quyền. | Chưa chạy |
| S-02 | TC-13 / A | impact chỉ có khoảng trắng; sau đó thiếu request_key. | Không ghi; chỉ nội dung cần bổ sung, giữ cấu hình đang sửa. | Chưa chạy |
| S-03 | TC-16a / A | Lưu K1/L1/impact thành công rồi gửi lại chính payload K1. | Trả kết quả cũ, không tăng version hay sinh thêm nháp/mục/điều kiện. | Chưa chạy |
| S-03 | TC-16b / A | Lưu thay đổi mới bằng K2; gửi lại payload gốc K1, gồm expected version gốc. | Tra lịch sử trước kiểm tra phiên bản cho lần ghi mới; trả kết quả K1 cũ, không ghi đè bản hiện tại. Chờ lịch sử G0-5. | Chưa chạy |
| S-04 | TC-16c / A | Giữ K1 nhưng đổi impact hoặc cấu hình. | KEY_CONFLICT, không ghi; thao tác mới cần khóa mới. | Chưa chạy |
| S-07 | TC-16d / A, hai phiên | Hai yêu cầu cùng K1 vượt qua bước tra trước ghi; thử cùng/khác nội dung. | Giữ khóa duy nhất nguyên tử theo owner/company/key, chỉ một hiệu ứng; cùng nội dung trả kết quả cũ, khác báo KEY_CONFLICT. Cơ chế chờ G0-5. | Chưa chạy |
| S-08 | TC-15a / A, hai phiên | Cùng đọc D1/v3; hai khóa khác nhau; lưu lần lượt rồi thử hai lời gọi cạnh tranh thật. | Chỉ một ghi v4; phiên còn lại VERSION_CONFLICT. So sánh version và ghi nguyên tử. | Chưa chạy |
| S-08 | TC-15b / A | D1 vẫn v3 nhưng nền V1 đã đổi V2 trước khi lưu. | VERSION_CONFLICT, không ghi nháp/mục/điều kiện/lịch sử thành công. | Chưa chạy |
| S-09 | TC-17 / A | Chèn lỗi sau ghi Draft, trước khi xong Items/Rules/lịch sử; thử từng điểm lỗi trên môi trường thử. | Rollback toàn bộ cả version và khóa mới; số lượng/giá trị như trước. UI giữ nội dung; không ghi nhận thành công giả. | Chưa chạy |
| S-10 | TC-14 / A sau R2 | Xem R2 rồi lưu L1 gốc với impact, mở lại bằng A đủ quyền; thử tạo mới/cập nhật. | Trả mã nháp và version đầu/mới. Đủ cấu hình L1 kể cả Email, không lưu giá trị M1/M2. | Chưa chạy |
| S-10, ghi chú cuối | TC-11c / A | Lưu nháp, đồng thời mở form thật ở phiên khác; so sánh view/bản ghi. | Chỉ nháp thay đổi, không đổi dữ liệu nghiệp vụ/view và không tự công bố. | Chưa chạy |

TC-01/TC-03 thuộc UC-01/UC-02 và FLOW-02. Hai Sequence bắt đầu tại UI-03/UI-04; các ca kiểm cấu hình được kiểm lại ở máy chủ, kể cả gọi trực tiếp.

### Chứng minh Email không có trong phản hồi R2

1. Dùng dữ liệu giả và người thiết kế thường; chụp request/response R1 trên M1 làm đối chứng có Email và demo@example.invalid.
2. Xóa lịch sử Network để không nhầm R1 với R2. Gửi R2/M1; xác nhận đúng vai trò, mẫu và lượt trong request. Lưu response đã che dữ liệu riêng.
3. Kiểm toàn bộ JSON, gồm items, values, labels, schema, warnings và error details: không có định danh trường Email, nhãn Email hoặc giá trị giả bị cấm. Kiểm DOM/CSS ẩn chưa đủ.
4. Lặp TC-10 (B chọn R1), TC-18 (nguồn bị cấm), TC-09 (R1 đến muộn sau khi chọn R2). Ghi phiên bản mã, tài khoản thử, công ty, mẫu, revision và bằng chứng cho từng biến thể.

Đây là hướng dẫn kiểm tra, chưa phải bằng chứng các ca đã đạt.

### Điều kiện trước khi chạy

[Fit-Gap](../SRS/Fit-Gap.md) quản lý G0-2/G0-3 về form/quyền/mẫu, G0-4 về widget/toán tử, G0-5 về lưu nháp. Khung critical nêu hợp đồng nguyên tử, không khẳng định cơ chế đã được cài đặt.

Đề xuất để Trung/Thịnh/Thái duyệt tại G0-5: so sánh khóa theo thao tác, view, draft_id, cấu hình gốc chuẩn hóa, impact và các phiên bản đã gửi; không gồm lượt UI, role/sample hay giá trị preview. Phân vùng khóa theo owner/company; giữ kết quả cũ qua các lần lưu khác. Class/ERD đã có phương án SaveRequest và đề xuất giữ lịch sử khi nháp tồn tại. Cơ chế đồng thời, cách xác định revision, căn cứ preview và xác nhận chính sách lưu trữ tiếp tục chờ G0-5. Việc gộp tài liệu chưa thay cho quyết định này.

Bản .drawio và .svg dùng cùng nội dung, chữ đen và nhãn không nền. PDF tổng hợp đã được xuất lại ngày 30/12/2026 sau khi cả NIC-10 và NIC-11 được gộp. Bản nguồn, SVG và PDF đã được kiểm tra cùng lượt.

## Cách ghi kết quả từng lần chạy

| Ca và phiên bản mã | Ngày, người thử, vai trò | Kết quả thực tế và bằng chứng đã che dữ liệu riêng | Đạt, lỗi hoặc bị chặn | Jira liên quan |
|---|---|---|---|---|
| Chưa chạy | — | — | — | — |

Ghi riêng từng biến thể khi một ca có nhiều lần thử. So sánh với [truy vết](../SRS/Traceability.md). Khi có lỗi, mô tả bước tái hiện và giữ bằng chứng trước và sau khi sửa.

### Bổ sung đối chiếu hợp đồng lưu

Khi tạo mới, gửi view được phép cùng cấu hình và căn cứ nền, bỏ draft_id/version hoặc để máy chủ quy đổi thành null/0 trong nội dung chuẩn hóa. Khi cập nhật, view phải khớp nháp và version bắt buộc có giá trị đã đọc. Bổ sung biến thể view ngoài phạm vi hoặc không khớp nháp vào TC-02, biến thể thiếu version cập nhật vào TC-13. S-06/TC-12/TC-12b còn phụ thuộc nguồn giá trị hoặc bằng chứng preview được máy chủ xác minh tại G0-5. Không dùng cờ của UI làm kết quả kiểm tra. Tất cả các biến thể vẫn chưa chạy.

### Bổ sung kiểm tra thứ tự nhiều nhóm

TC-03b dùng ít nhất hai nhóm phẳng với tên không theo thứ tự chữ cái, chẳng hạn nhóm Z trước nhóm A. Thử các mục cùng nhóm nằm xen trong danh sách, sau đó đổi lần xuất hiện đầu của hai nhóm. Máy chủ phải suy ra group_order theo lần xuất hiện đầu sau chuẩn hóa tên, hiển thị theo (group_order, position) và giữ tab_order độc lập. Lưu rồi mở lại để đối chiếu thứ tự. API tiếp tục dùng group ánh xạ tới group_name. Không nhận group_order tự khai để đổi quy tắc. Đây là biến thể của TC-03 theo phương án G0-5, chưa chạy.
