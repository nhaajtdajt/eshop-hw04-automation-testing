# HW04 · Báo cáo lỗi chức năng

**23120231 · SUT EShop `85af3ba` · Chromium, Firefox, WebKit**

11 lỗi được xác nhận từ 12 ca fail lặp lại trên cả ba trình duyệt. A03 và A07 cùng kiểm tra chỉ báo bước của một flow. Ảnh SUT nằm trong từng issue, phần dưới liên kết thêm ảnh chụp từ trang GitHub sau khi đăng.

| Issue | Feature | Ca | Bằng chứng trang issue |
|---|---|---|---|
| [#1 Vắng chỉ báo bước của luồng quên mật khẩu](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/1) | FR-03 | A03, A07 | [Ảnh GitHub](../reports/github-issues/issue-01.png) |
| [#2 Bước lấy OTP thiếu nút Quay lại đăng nhập](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/2) | FR-03 | A04 | [Ảnh GitHub](../reports/github-issues/issue-02.png) |
| [#3 Mã OTP demo có 4 chữ số thay vì 6](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/3) | FR-03 | A06 | [Ảnh GitHub](../reports/github-issues/issue-03.png) |
| [#4 Form đặt lại mật khẩu thiếu ô xác nhận](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/4) | FR-03 | A10 | [Ảnh GitHub](../reports/github-issues/issue-04.png) |
| [#5 Mật khẩu đúng quy tắc FR-01 bị từ chối](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/5) | FR-03 | A12 | [Ảnh GitHub](../reports/github-issues/issue-05.png) |
| [#6 Đơn Đã hủy vẫn hiện nút Đánh dấu Đã giao](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/6) | FR-10 | B10 | [Ảnh GitHub](../reports/github-issues/issue-06.png) |
| [#7 Hồ sơ khách hiện nút Hủy đơn khi đơn đang giao](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/7) | FR-10 | B12 | [Ảnh GitHub](../reports/github-issues/issue-07.png) |
| [#8 Bản xem trước CSV tách dấu phẩy trong ô có nháy kép](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/8) | FR-16 | C08 | [Ảnh GitHub](../reports/github-issues/issue-08.png) |
| [#9 Import chấp nhận giá sản phẩm bằng 0](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/9) | FR-16 | C10 | [Ảnh GitHub](../reports/github-issues/issue-09.png) |
| [#10 Import một phần khi một dòng của CSV thiếu tên](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/10) | FR-16 | C11 | [Ảnh GitHub](../reports/github-issues/issue-10.png) |
| [#11 Tệp .txt vẫn mở được bản xem trước và nút Import](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/11) | FR-16 | C12 | [Ảnh GitHub](../reports/github-issues/issue-11.png) |

## #1 · Vắng chỉ báo bước của luồng quên mật khẩu

**Ca A03, A07 · FR-03**

**Thao tác kiểm tra.** Mở trang Quên mật khẩu. Quan sát đầu form bước 1. Yêu cầu OTP cho tài khoản demo của bộ test rồi quan sát đầu form bước 2.

**Kỳ vọng.** Hiển thị vị trí hiện tại trong luồng hai bước, ví dụ Bước 1 / 2 và Bước 2 / 2.

**Quan sát.** Hai form đều thiếu chỉ báo bước.

[GitHub issue #1](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/1) · [Ảnh A03](../reports/bug-evidence/A03.png) · [Ảnh A07](../reports/bug-evidence/A07.png)

## #2 · Bước lấy OTP thiếu nút Quay lại đăng nhập

**Ca A04 · FR-03**

**Thao tác kiểm tra.** Từ trang Đăng nhập, mở liên kết Quên mật khẩu và quan sát các điều khiển ở bước đầu.

**Kỳ vọng.** Có điều khiển Quay lại đăng nhập đưa người dùng về trang Đăng nhập.

**Quan sát.** Form bước đầu chỉ có ô email và nút lấy OTP. Không có điều khiển quay lại đăng nhập ở bước này.

[GitHub issue #2](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/2) · [Ảnh A04](../reports/bug-evidence/A04.png)

## #3 · Mã OTP demo có 4 chữ số thay vì 6

**Ca A06 · FR-03**

**Thao tác kiểm tra.** Dùng tài khoản mẫu thuộc bộ kiểm thử, yêu cầu OTP một lần rồi đếm số chữ số của mã hiển thị trong chế độ demo.

**Kỳ vọng.** Mã hiện trên giao diện demo gồm 6 chữ số.

**Quan sát.** Ba trình duyệt đều ghi nhận 4 chữ số. Ảnh kết quả chỉ hiện số lượng ký tự.

[GitHub issue #3](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/3) · [Ảnh A06-assertion](../reports/bug-evidence/A06-assertion.png)

## #4 · Form đặt lại mật khẩu thiếu ô xác nhận

**Ca A10 · FR-03**

**Thao tác kiểm tra.** Yêu cầu OTP cho tài khoản demo thuộc bộ kiểm thử rồi quan sát các trường của bước 2.

**Kỳ vọng.** Có các trường OTP, mật khẩu mới và xác nhận mật khẩu mới.

**Quan sát.** Form chỉ có ô OTP và một ô mật khẩu.

[GitHub issue #4](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/4) · [Ảnh A10](../reports/bug-evidence/A10.png)

## #5 · Mật khẩu đúng quy tắc FR-01 bị từ chối

**Ca A12 · FR-03**

**Thao tác kiểm tra.** Dùng mã từ luồng Quên mật khẩu của chính tài khoản demo. Nhập mật khẩu mới có ít nhất 8 ký tự, đủ chữ hoa, chữ thường, số và ký tự đặc biệt rồi bấm Đặt lại mật khẩu.

**Kỳ vọng.** Form chấp nhận mật khẩu hợp lệ và chuyển về trang đăng nhập sau khi cập nhật.

**Quan sát.** Hộp thoại báo mật khẩu quá yếu; ca kiểm thử dừng tại thông báo này và chưa thực hiện kiểm tra đăng nhập bằng mật khẩu mới.

[GitHub issue #5](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/5) · [Ảnh A12-assertion](../reports/bug-evidence/A12-assertion.png)

## #6 · Đơn Đã hủy vẫn hiện nút Đánh dấu Đã giao

**Ca B10 · FR-10**

**Thao tác kiểm tra.** Đăng nhập admin demo, mở Đơn hàng và quan sát cột Hành động của một đơn đã hủy trong dữ liệu kiểm thử.

**Kỳ vọng.** Đã hủy là trạng thái cuối. Hàng của đơn không có nút chuyển trạng thái.

**Quan sát.** Hàng vẫn hiển thị nút Đánh dấu Đã giao. Ca kiểm thử xác nhận lỗi hiển thị.

[GitHub issue #6](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/6) · [Ảnh B10](../reports/bug-evidence/B10.png)

## #7 · Hồ sơ khách hiện nút Hủy đơn khi đơn đang giao

**Ca B12 · FR-10**

**Thao tác kiểm tra.** Đăng nhập tài khoản khách demo có đơn của chính mình đang giao và mở Lịch sử đơn hàng.

**Kỳ vọng.** Khách chỉ thấy tùy chọn hủy với đơn chờ xác nhận hoặc đã xác nhận.

**Quan sát.** Hàng có nhãn Đang giao vẫn hiện nút Hủy đơn. Ca kiểm thử xác nhận lỗi hiển thị.

[GitHub issue #7](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/7) · [Ảnh B12](../reports/bug-evidence/B12.png)

## #8 · Bản xem trước CSV tách dấu phẩy trong ô có nháy kép

**Ca C08 · FR-16**

**Thao tác kiểm tra.** Trong màn hình Sản phẩm của admin demo, chọn CSV hợp lệ có trường mô tả chứa «Màu đỏ, cỡ M», bao bằng dấu nháy kép.

**Kỳ vọng.** Toàn bộ mô tả nằm trong một ô theo FR-16 và RFC 4180 §2.

**Quan sát.** Bản xem trước tách mô tả sang ô liền kề. Ca kiểm thử dừng ở bản xem trước.

[GitHub issue #8](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/8) · [Ảnh C08](../reports/bug-evidence/C08.png)

## #9 · Import chấp nhận giá sản phẩm bằng 0

**Ca C10 · FR-16**

**Thao tác kiểm tra.** Chọn và import một CSV chứa một sản phẩm mẫu có giá bằng 0. Mở lại danh sách sản phẩm sau khi tải lại trang.

**Kỳ vọng.** Giá phải là số dương. Dòng có giá 0 phải bị từ chối và sản phẩm không xuất hiện.

**Quan sát.** Báo cáo ghi thêm 1/1. Sản phẩm xuất hiện sau tải lại.

[GitHub issue #9](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/9) · [Ảnh C10](../reports/bug-evidence/C10.png)

## #10 · Import một phần khi một dòng của CSV thiếu tên

**Ca C11 · FR-16**

**Thao tác kiểm tra.** Chọn CSV có hai dòng: dòng đầu có tên và giá dương, dòng thứ hai bỏ trống tên. Import rồi tải lại danh sách sản phẩm.

**Kỳ vọng.** Một dòng lỗi phải làm cả lô rollback; không có sản phẩm mới.

**Quan sát.** Báo cáo ghi thêm 1/2 và báo thiếu tên ở dòng sai. Sản phẩm hợp lệ vẫn tồn tại sau tải lại.

[GitHub issue #10](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/10) · [Ảnh C11](../reports/bug-evidence/C11.png)

## #11 · Tệp .txt vẫn mở được bản xem trước và nút Import

**Ca C12 · FR-16**

**Thao tác kiểm tra.** Chọn tệp `products.txt` chứa dữ liệu phân cách dấu phẩy hợp lệ trong admin demo.

**Kỳ vọng.** Chỉ tệp có đuôi `.csv` được chấp nhận.

**Quan sát.** Tệp `.txt` tạo bản xem trước và nút Import được bật.

[GitHub issue #11](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues/11) · [Ảnh C12](../reports/bug-evidence/C12.png)
