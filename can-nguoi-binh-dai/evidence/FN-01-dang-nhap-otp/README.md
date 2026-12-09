# Bằng chứng kiểm thử FN-01 (Đăng nhập / đăng ký OTP)

- Ngày chụp lại: 09/12/2026 · Thiết bị: iPhone 17 Pro (iOS Simulator) · Branch `feature/fn-01-otp-login`
- Màn OTP (TC02, TC03, TC04, TC06, TC08) đã chụp lại sau khi sửa lệch chữ số trong ô; số nằm giữa ô.
- Giao diện: bản đã làm lại cho sát `man-hinh.html` (nền trắng, nút ghim đáy, 6 ô OTP, thanh bước, thẻ vai trò, icon SVG).
- App: Expo dev client (`vn.cannguoi.app`) nối API NestJS thật + PostgreSQL + Redis. `OTP_PROVIDER=fake` nên mã luôn là `123456`.
- Mỗi thư mục là một ca test; ảnh đánh số theo từng bước, chụp trực tiếp từ giả lập.

| Ca | Nội dung | FSD | Kết quả |
|---|---|---|---|
| TC01 | Số điện thoại sai (`123`) | A1 | Đạt: "Số điện thoại không hợp lệ" |
| TC02 | `+84 912 345 678` được chuẩn hóa, gửi OTP, đếm ngược gửi lại | AC-02 | Đạt: hiển thị `0912 345 678`, "Gửi lại mã sau N giây" |
| TC03 | Nhập sai OTP 5 lần | AC-03 | Đạt: còn 4, 3, 2, 1 lần, lần 5 bị khóa 15 phút |
| TC04 | Đang bị khóa, nhập đúng `123456` | AC-03 | Đạt: vẫn bị chặn |
| TC05 | Đang bị khóa, quay lại xin OTP | AC-03 | Đạt: bị chặn ngay ở bước xin mã |
| TC06 | Đăng ký người tuyển bằng số mới `0987654321` (vai trò, hồ sơ, tên chứa số điện thoại bị từ chối, 2 ô cam kết) | AC-04, A7 | Đạt: vào tab Đăng tin, 4 tab của người tuyển |
| TC07 | Tắt rồi mở lại app | phiên | Đạt: vẫn đăng nhập, "Xin chào, Quận Hai San" |
| TC08 | Đăng ký người tìm việc bằng số mới `0977000111` | AC-04 | Đạt: vào Trang chủ, 3 tab của người tìm việc |
| TC09 | Tài khoản bị quản trị khóa (đặt `status = locked`, lý do "Đăng tin lừa đảo") rồi đăng nhập OTP | A6 | Đạt: màn "Tài khoản đã bị khóa", có lý do; nút "Liên hệ quản trị viên" mở `zalo.me` |

TC00 (phiên cũ còn sót sau khi xóa tài khoản trên máy chủ) của lần chạy trước chưa được chụp lại.

## Đối chiếu dữ liệu
- PostgreSQL sau TC08: 2 người dùng, `employer` "Quận Hai San" và `seeker` "Nguyễn Văn An", cùng `termsVersion = 1.0`. TC09 sau đó khóa người tìm việc bằng SQL.
- Việc nhật ký API không chứa số điện thoại hay OTP chưa kiểm lại trong lần chụp này (lần trước: 0 dòng khớp).

## Lưu ý khi đọc ảnh
- Bàn phím iOS tự sửa chính tả khi gõ tên ("Quan" thành "Quận", "Nguyen Van" thành "Nguyễn Văn"). Không phải lỗi app.
- Gõ chữ ngay sau khi chuyển màn có thể bị rơi; bấm vào ô rồi gõ lại. Ảnh sai đã xóa và chụp lại.
- Ở bản dev, toast cảnh báo LogBox che đáy màn và nuốt cú bấm đầu vào nút ghim đáy; bấm lại hoặc tắt toast. Bản release không có.
- TC09: nút Zalo chỉ hiện khi đặt `EXPO_PUBLIC_ADMIN_ZALO` (chụp với giá trị thử `0900000000`). Màn chưa hiện ngày hết khóa vì API chưa trả `lockedUntil`.

## Lỗi nhỏ còn lại (chưa sửa)
- Sau khi bị báo khóa rồi sửa số điện thoại, dòng lỗi cũ vẫn nằm dưới ô số điện thoại.

## Chưa có ảnh
Hết hạn OTP 5 phút, gửi lại sau 60 giây, giới hạn 5 lần mỗi ngày, số đã có tài khoản, refresh token (đã có test tự động).
