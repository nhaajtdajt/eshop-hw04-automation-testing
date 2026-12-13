# HW04 · Automation Testing

**Trương Nhật Đạt · MSSV 23120231 · Nhóm HW02, thành viên số 4**

## Phạm vi và nguồn kỳ vọng

Mục 5 đề HW04 yêu cầu giữ ba tính năng web từ HW02. Phân công và README hồ sơ HW02 xác nhận Pool A là FR-03 (quên và đặt lại mật khẩu), Pool B là FR-10 (trạng thái đơn hàng), Pool C là FR-16 (import sản phẩm từ CSV). Kiểm thử trên EShop commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Phạm vi gồm web bán hàng và web admin. [Đặc tả EShop ở commit đã ghim](https://github.com/ttbhanh/eshop-sut/blob/85af3ba/README.md)

## Thiết kế và thực thi

| Feature | Ca | Dữ liệu, hành động và phép kiểm chính |
|---|---|---|
| FR-03 | A01–A12 | Điều hướng đến quên mật khẩu, form trống, chỉ báo bước, định dạng OTP demo, quay lại và khôi phục email đã nhập, trường mật khẩu, xác nhận mật khẩu và đặt lại với mật khẩu hợp lệ. Kiểm tra URL, khả năng hiển thị, thuộc tính, focus và số lượng. |
| FR-10 | B01–B12 | Năm trạng thái, nút được phép trong từng trạng thái, năm chuyển tiếp admin, khách hủy đơn `pending` của mình và quyền hiển thị nút ở `shipping`. Kiểm tra nhãn và tập hợp nút trong đúng hàng, rồi xác minh sau tải lại với ca cập nhật. |
| FR-16 | C01–C12 | Template, file rỗng phần dữ liệu, bản xem trước, một và nhiều dòng hợp lệ, giá 0 và 1, dấu phẩy trong ô có nháy kép, tên trống, rollback, đuôi tệp. Kiểm tra nội dung tải xuống, trạng thái nút, thông báo và dữ liệu còn lại sau tải trang. |

`test-data/fr03.json`, `test-data/fr10.json` và `test-data/fr16.json` khai báo dữ liệu và kỳ vọng của từng ca. Playwright mở context riêng cho mỗi ca. Fixture chuẩn bị tài khoản và đơn mẫu trong SQLite dùng một lần dưới `.runtime/sut`. Luồng đăng nhập, yêu cầu OTP, cập nhật đơn và chọn file CSV đều đi qua UI. Ca ghi cần kiểm tra trạng thái sau khi tải lại. Với OTP, phép đo lưu số lượng chữ số và bản HTML công khai đã che mã trong ảnh và đoạn ngữ cảnh lỗi.

## Kết quả lượt chạy chốt

Lượt chạy toàn bộ ma trận thực hiện lúc `2026-12-12T14:17:59.689Z` (21:17:59 ngày 12/12 giờ Việt Nam), và riêng phân hệ FR-16 được chạy lại lúc `2026-12-13T03:33:29.028Z` (10:33:29 ngày 13/12 giờ Việt Nam) sau khi sinh viên tự rà soát và bổ sung phép kiểm rollback cho ca C11. Mỗi cặp feature và browser có một Playwright HTML report với dòng `Run by: 23120231` và timestamp riêng, đã kiểm tra bằng cách mở cả chín report. Ba trình duyệt cho cùng số liệu và cùng danh sách ca fail.

| Feature | Chromium | Firefox | WebKit | Ca fail trên cả ba |
|---|---:|---:|---:|---|
| FR-03 | 6 pass / 6 fail | 6 pass / 6 fail | 6 pass / 6 fail | A03, A04, A06, A07, A10, A12 |
| FR-10 | 10 pass / 2 fail | 10 pass / 2 fail | 10 pass / 2 fail | B10, B12 |
| FR-16 | 8 pass / 4 fail | 8 pass / 4 fail | 8 pass / 4 fail | C08, C10, C11, C12 |

Tổng 36 ca độc lập, 108 lần thực thi, 72 pass, 36 fail và 0 skip. A03 và A07 cùng phản ánh thiếu chỉ báo bước nên được báo chung. 11 lỗi chức năng trong bảng lỗi được đối chiếu trực tiếp với FR-03, FR-10 và FR-16. [Báo cáo và ảnh issue](Bug_Report.md) · [Ma trận kết quả](../reports/summary.json)

## Rà soát script AI và chênh lệch

| Hiện vật | Vấn đề ở lần thiết kế/chạy đầu | Sửa và kết quả xác minh |
|---|---|---|
| A09, lấy OTP và kiểm tra che mật khẩu | Firefox báo timeout ở bước lấy OTP trước khi chạy assertion của A09. Chọn sẵn `input[type=password]` khiến sai thuộc tính trông giống thiếu ô. | `b41217a` chờ phản hồi POST đúng endpoint rồi chờ bước 2. Định vị ô từ nhãn, kiểm tra `type` ở assertion. Lượt chốt pass A09 trên cả ba browser. |
| B10, B12, nút trên trạng thái đơn | Kiểm tra toàn trang có thể khớp nút thuộc đơn khác. Khi có nhiều đơn, ảnh có thể chụp ngoài hàng mục tiêu. | Khoanh đúng hàng theo ID, xác minh trạng thái trước rồi kiểm tra nút. Cuộn đến hàng trước khi lưu ảnh. Hai ca fail trên ba browser; bằng chứng là điều khiển hiển thị trong đúng hàng. |
| C11, import all-or-nothing | Thông báo hoàn tất chung chưa đủ chứng minh rollback nguyên tử; `invalid.spec.js` chưa đối chiếu tổng số dòng bảng trước/sau import (làm ca tên trống như C09 bỏ qua bước tải lại), `getByText(reason)` và `product()` chưa khoanh vùng đúng thẻ import và bảng `Tên SP`. | Sinh viên rà soát và sửa `tests/fr16/csv.js`, `tests/fr16/invalid.spec.js`: lưu `beforeCount` trước import, khoanh vùng `importCard` và `productTable`, luôn reload kiểm tra `toHaveCount(beforeCount)` lẫn sự vắng mặt của `KeepOut`. Chạy lại 3 trình duyệt: ảnh ghi `1/2` kèm `Hàng 3: Thiếu tên sản phẩm`, bảng tăng `9 → 10` dòng và `KeepOut` còn sau tải lại, xác nhận đủ 3 bằng chứng lỗi rollback. |

Chi tiết tự rà soát và kết quả kiểm tra lại ca C11 được ghi nhận thêm trong [phiếu tự rà soát](../submission/private/Student_Review.md) và [AI Critique](../submission/private/AI_Critique.md); phần thuyết minh trực tiếp thực hiện trong video demo.

## Giới hạn ca

- Các giao dịch OTP chạy với tài khoản demo riêng và chỉ đo hành vi UI. Môi trường demo hiển thị OTP tại UI, nên kiểm tra giao thư và độ trễ hộp thư cần môi trường có dịch vụ email.
- A12 dừng tại bước SUT từ chối mật khẩu đúng FR-01. Assertion đăng nhập bằng mật khẩu mới trong cùng kịch bản chỉ chạy sau khi đặt lại thành công.
- FR-10 dùng fixtures để tạo trạng thái xuất phát. B10 và B12 quan sát điều khiển trên đúng đơn. Các ca chuyển tiếp được phép riêng có bước xác minh lưu sau tải lại.
- FR-16 kiểm tra khổ CSV và các trường hợp nghiệp vụ nêu trong bảng. Quy mô tệp lớn và bộ ký tự ngoài các mẫu UTF-8 trong fixture cần một tập dữ liệu riêng.

## Liên kết đối chiếu

[Repo mã nguồn và báo cáo](https://github.com/nhaajtdajt/eshop-hw04-automation-testing) · [GitHub Issues](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues) · [RFC 4180 §2](https://datatracker.ietf.org/doc/html/rfc4180#section-2) · [ISTQB CTFL v4.0.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=41) · [Playwright HTML reporter](https://playwright.dev/docs/test-reporters#html-reporter)
