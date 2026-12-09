# Bằng chứng kiểm thử FN-11 (Xem liên hệ, Gọi / Zalo / Facebook)

- Ngày chụp: 09/12/2026 · Thiết bị: iPhone 17 Pro (iOS Simulator) · Branch `feature/fn-11-job-contact`
- App: Expo dev client nối API NestJS thật + PostgreSQL + Redis. Dữ liệu từ `pnpm --filter api db:seed:demo` (tin "Cần 3 người thu hoạch tôm" có đủ điện thoại, Zalo, Facebook; các tin khác chỉ có điện thoại). OTP giả `123456`.
- API mới: `GET /api/jobs/:id/contact` và `POST /api/jobs/:id/contact/clicks` (cần đăng nhập). Phần tự động kiểm: `apps/api/test/contact.e2e.spec.ts` (19 ca) và `apps/mobile/src/features/contact`.

| Ca | Nội dung | FSD | Kết quả |
|---|---|---|---|
| TC01 | Khách mở tin: số che "09xx xxx xxx" và nút "Đăng nhập để xem liên hệ" | Luồng chính | Đạt |
| TC02 | Bấm nút đăng nhập, nhập OTP, tự quay lại đúng tin và thấy liên hệ | Luồng chính, FN-01 AC-01 | Đạt |
| TC03 | Đã đăng nhập: số đầy đủ, "Gọi ngay", "Nhắn Zalo", "Nhắn Facebook" | Luồng chính | Đạt |
| TC04 | Tin chỉ có số điện thoại: chỉ hiện "Gọi ngay" | A4 | Đạt |
| TC05 | Bấm nút ghi nhận sự kiện: `contact_view` rồi `zalo_click` / `call_click`; Zalo mở `https://zalo.me/<số>` | Luồng chính | Đạt (xem lưu ý) |
| TC06 | Tin thứ 31 trong ngày bị chặn đúng câu "Bạn đã xem liên hệ của nhiều tin hôm nay…"; xem lại tin đã xem vẫn được | A1, AC-03 | Đạt |
| TC07 | Tài khoản bị khóa lúc đang dùng: máy chủ từ chối, app đăng xuất và sang màn "Tài khoản đã bị khóa" kèm lý do | A2 | Đạt |
| TC08 | API không đăng nhập: không có số, Zalo, Facebook (danh sách, chi tiết, liên hệ đều sạch; liên hệ trả 401); đã đăng nhập thì 200 kèm `Cache-Control: no-store` | AC-01 | Đạt |
| TC09 | Tin Đã tuyển đủ: không có khối liên hệ trên app; API liên hệ trả 404 dù đã đăng nhập | FN-10 AC-01 | Đạt |
| TC10 | 12 lần gọi liên tiếp: các lần quá 10 trong phút bị 429 `CONTACT_RATE_LIMITED`, khóa Redis còn 300 giây | A3 | Đạt |

## Lưu ý khi đọc bằng chứng
- TC05: giả lập iOS không có ứng dụng Gọi và Zalo, nên "Gọi ngay" chỉ in cảnh báo của Metro (`Unable to open the Phone app in the simulator`) và `zalo.me` mở trang trống trong Safari. Sự kiện vẫn được ghi (`02-su-kien-trong-csdl.txt`). AC-02 (mở đúng cuộc trò chuyện Zalo) cần thử trên điện thoại thật có cài Zalo.
- TC06: để nhanh, 29 lượt xem trước đó được chèn thẳng vào bảng `JobEvent` của tài khoản thử, tin thứ 31 là tin thật mở trên app.
- TC07: khóa bằng SQL (`status = locked`), sau đó mở khóa lại.
- TC10: lần bị chặn đầu tiên là lần thứ 10 trong file vì lần gọi ở TC08 đã tính vào cùng phút.
- Ảnh TC02 chụp ở thanh trạng thái có chữ "Safari" vì trước đó đã mở `zalo.me`; không ảnh hưởng nội dung.

## Chưa có
- A5 (thiết bị không gọi được thì "Sao chép số"): cần thư viện clipboard (`expo-clipboard` là module native, phải dựng lại bản dev client) và chỉ áp dụng cho máy tính; chưa làm.
- Nút Lưu, Chia sẻ, Báo cáo (FN-13, FN-12, FN-15); thống kê (FN-07) mới có dữ liệu sự kiện, chưa có màn hình.
