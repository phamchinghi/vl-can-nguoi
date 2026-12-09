# Bằng chứng kiểm thử FN-10 (Xem chi tiết tin)

- Ngày chụp: 09/12/2026 · Thiết bị: iPhone 17 Pro (iOS Simulator) · Branch `feature/fn-10-job-detail`
- App: Expo dev client nối API NestJS thật + PostgreSQL, dữ liệu từ `pnpm --filter api db:seed:demo`. Chụp khi đang đăng nhập (người tuyển) vì chưa có khối liên hệ (FN-11), màn chi tiết giống nhau với khách.
- Tin cụ thể mở bằng cách bấm thẻ ở Trang chủ (TC01, TC03) hoặc deep link `vn.cannguoi.app:///jobs/<mã>` (TC04 đến TC06).

| Ca | Nội dung | FSD | Kết quả |
|---|---|---|---|
| TC01 | Mở tin Đang tuyển từ Trang chủ | Luồng chính | Đạt: nhãn Cần gấp/Đã xác minh, tiêu đề, người tuyển, "Hết hạn sau 6 ngày", lương kèm ghi chú, 4 ô (ca và giờ làm, ngày bắt đầu, số người, khu vực và địa chỉ), mô tả; `03-api-response.txt` |
| TC02 | Khung nhắc an toàn | AC-02 | Đạt: câu nhắc đúng FSD hiện trên tin Đang tuyển |
| TC03 | Bấm thẻ "Việc tương tự" | Luồng chính | Đạt: mở chi tiết tin được bấm; API trả tối đa 5 tin cùng ngành hoặc khu vực |
| TC04 | Tin Đã tuyển đủ | A1, AC-01 | Đạt: dải "Tin này đã ngừng tuyển", không có khung an toàn; CSDL có số liên hệ nhưng API không trả (`02-api-khong-tra-lien-he.txt`) |
| TC05 | Tin Hết hạn | A1 | Đạt: cùng dải ngừng tuyển |
| TC06 | Tin bị ẩn hoặc mã không tồn tại | A2 | Đạt: "Tin không tồn tại hoặc đã bị gỡ" và nút "Về Trang chủ" đưa về Trang chủ; API trả 404 `JOB_NOT_FOUND` |
| TC07 | Không lộ liên hệ | BR-33 | Đạt: 0 lần xuất hiện số `09000000xx` hay từ khóa phone/zalo/facebook/contact trong API danh sách và chi tiết |

## Lưu ý khi đọc ảnh
- TC04 dùng "Tin thử số 3" đã đặt `status = filled` bằng SQL; TC05 dùng tin hết hạn của dữ liệu mẫu.
- "Việc tương tự" của tin ngừng tuyển vẫn hiện các tin đang tuyển.

## Chưa có
Khối liên hệ (FN-11); nút Lưu, Chia sẻ, Báo cáo (FN-13, FN-12, FN-15); ảnh tin; A3 (người đăng xem tin của mình) và ngoại lệ quản trị xem tin Chờ duyệt/Bị ẩn (cần API có xác thực).
