# Video demo HW04 · Trương Nhật Đạt · 23120231

Đề yêu cầu video YouTube ở chế độ **Không công khai (Unlisted)**, tối thiểu 5 phút, có giọng thuyết minh tiếng Việt của sinh viên. Cần xuất hiện khuôn mặt hoặc chạy `whoami` và `hostname` trong terminal khi đang ghi màn hình.

## Trình tự quay khoảng 6 phút

| Mốc dự kiến | Nội dung trên màn hình và nội dung tự trình bày |
|---|---|
| 0:00–0:35 | Mở terminal tại thư mục dự án, chạy `whoami` và `hostname`. Giới thiệu MSSV, bộ ba từ HW02 và phạm vi video FR-16. |
| 0:35–1:20 | Mở `agent-skill/web-ui-automation/SKILL.md`. Cho thấy cách dùng dữ liệu ngoài, thiết lập riêng, báo cáo ba trình duyệt và tiêu chí phân biệt lỗi script với lỗi ứng dụng. |
| 1:20–2:05 | Mở `test-data/fr16.json` và `tests/fr16/invalid.spec.js`. Chỉ vào tên sản phẩm hợp lệ và dòng thiếu tên trong C11. Giải thích vì sao FR-16 yêu cầu cả lô rollback. |
| 2:05–3:40 | Chạy `npm.cmd run test:matrix -- fr16`. Khi đang chạy, trình bày cách bạn đã tự xem lại và sửa một đoạn script. Một điểm để kiểm tra là C11 có hai bằng chứng độc lập, phản hồi đếm dòng và trạng thái còn hay mất sau tải lại. Bạn có thể mở `git show b41217a -- tests/fr03/forms.js tests/fr03/reset.spec.js` để đối chiếu bản sửa kỹ thuật OTP, rồi trình bày thay đổi thực sự do chính bạn kiểm tra hoặc thực hiện. |
| 3:40–5:30 | Mở `index.html` ở cả ba thư mục `fr16/chromium`, `fr16/firefox`, `fr16/webkit` trong đường dẫn `Evidence` mà terminal in ra. Chỉ dòng `Run by: 23120231`, timestamp, ca C11 và ảnh kết quả 1/2. Giải thích vì sao script vẫn báo fail và đối chiếu GitHub issue FR-16. |
| 5:30–6:00 | Tóm tắt một phần bạn đã tự rà soát, cách skill được áp dụng từ dữ liệu đến báo cáo, và cách phân biệt ca với số lượt chạy. |

Bắt đầu quay khi dự án đã cài đủ npm dependencies và browser. Firefox có thể kéo thời gian thực tế dài hơn mốc gợi ý. Lệnh trên trả mã 1 khi lỗi EShop được phát hiện, đồng thời vẫn lưu đủ ba báo cáo.

Sau khi tải video lên, dùng cửa sổ riêng tư mở URL để xác nhận truy cập được và kiểm tra thời lượng. Dùng URL đó cho README và ZIP. Nếu dùng video riêng cho phần Agent Skill, lưu cả hai URL và ghi rõ mục đích của từng video.
