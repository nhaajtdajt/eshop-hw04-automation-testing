# HW04 · Kiểm thử tự động giao diện web EShop

**Trương Nhật Đạt · 23120231 · Thành viên 4**

[Repo công khai](https://github.com/nhaajtdajt/eshop-hw04-automation-testing) · [Báo cáo chính](docs/HW04_Report.md) · [Danh sách lỗi](docs/Bug_Report.md) · [GitHub Issues](https://github.com/nhaajtdajt/eshop-hw04-automation-testing/issues) · [Hướng dẫn video](docs/DEMO_GUIDE.md)

SUT EShop `85af3ba`, theo ba tính năng web đã nhận ở HW02. Chromium, Firefox và WebKit cho cùng kết quả trong lượt kiểm thử chốt ngày 12/12/2026 theo giờ Việt Nam. [Đặc tả EShop](https://github.com/ttbhanh/eshop-sut/blob/85af3ba/README.md)

| Pool | Feature | Ca riêng | Đã chạy | Pass | Fail | Lỗi | Báo cáo HTML |
|---|---|---:|---:|---:|---:|---:|---|
| A | FR-03 · Quên và đặt lại mật khẩu | 12 | 36 | 18 | 18 | 5 | [Chromium](reports/fr03/chromium/index.html) · [Firefox](reports/fr03/firefox/index.html) · [WebKit](reports/fr03/webkit/index.html) |
| B | FR-10 · Trạng thái đơn hàng | 12 | 36 | 30 | 6 | 2 | [Chromium](reports/fr10/chromium/index.html) · [Firefox](reports/fr10/firefox/index.html) · [WebKit](reports/fr10/webkit/index.html) |
| C | FR-16 · Import sản phẩm từ CSV | 12 | 36 | 24 | 12 | 4 | [Chromium](reports/fr16/chromium/index.html) · [Firefox](reports/fr16/firefox/index.html) · [WebKit](reports/fr16/webkit/index.html) |
| **Tổng** | **3 tính năng** | **36** | **108** | **72** | **36** | **11** | **9 lượt, 0 skip** |

Các tệp HTML là báo cáo Playwright đã chạy. Tải hoặc clone repo rồi mở `index.html` tại từng thư mục trên để trình duyệt tải được tệp ảnh kèm theo. JSON tổng hợp ở [reports/summary.json](reports/summary.json).

## Chạy lại trên Windows

Cần Node.js 22.13 trở lên, Git, npm và ba cổng localhost 3000, 5173, 5174 còn trống. Lệnh chuẩn bị tải bản SUT riêng vào `.runtime/sut` và ghim đúng commit. Có thể truyền đường dẫn checkout EShop hiện có làm một đối số sau `setup-sut.mjs`.

```powershell
npm.cmd ci
npx.cmd playwright install chromium firefox webkit
node scripts/setup-sut.mjs
npm.cmd run test:matrix
```

Chạy cả ba trình duyệt cho FR-16 bằng `npm.cmd run test:matrix -- fr16`. Chạy riêng Chromium thêm `chromium` ở cuối. Mở thư mục `Evidence` in trong terminal. Mã thoát `1` phản ánh có test fail trong ma trận, kèm báo cáo HTML và JSON để đối chiếu. Kịch bản chạy riêng và tùy chọn như trên đều sử dụng dữ liệu trong `test-data/`.

## Demo và tự chấm

| Tiêu chí | Tối đa | Tự chấm của sinh viên |
|---|---:|---:|
| Task 1 · Feature A | 25 | Chờ xác nhận |
| Task 1 · Feature B | 25 | Chờ xác nhận |
| Task 1 · Feature C | 25 | Chờ xác nhận |
| Task 2 · Demo video | 15 | Chờ video |
| Agent Skill | 10 | Chờ demo |
| **Tổng** | **100** | **Chờ sinh viên tự chấm** |

**Video YouTube Unlisted** · Chờ URL có phần thuyết minh của sinh viên. [Agent Skill kèm ví dụ FR-16](agent-skill/web-ui-automation/SKILL.md).
