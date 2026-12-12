# FN-16 – Kiểm duyệt tin và xử lý báo cáo

Ngày chụp: 12/12/2026. Giả lập iPhone 17 Pro (bản Release), API thật + PostgreSQL + Redis trong Docker, đăng nhập bằng tài khoản có vai trò `admin`.

| Ca | Nội dung | Kết quả | Tệp |
| --- | --- | --- | --- |
| TC01 | Hàng chờ: chip nhóm kèm số đếm, thẻ có nhóm, số báo cáo, thời gian chờ; lừa đảo đứng đầu | Đạt | `TC01-hang-cho/01-hang-cho.png` |
| TC02 | Xem xét tin: nội dung, báo cáo, lý do; Ẩn/Xóa bị khóa khi chưa chọn lý do (AC-02), chọn lý do thì mở khóa | Đạt | `TC02-xem-xet-tin/` (2 ảnh) |
| TC03 | Sau khi Ẩn: hàng chờ còn 2 mục (tin vừa xử lý rời hàng chờ) | Đạt | `TC03-sau-khi-an/01-hang-cho-con-2-muc.png` |
| TC04 | Duyệt tin Chờ duyệt (AC-01), Ẩn thiếu lý do bị 400 (AC-02), người thường 403, ghi nhật ký | Đạt (API + CSDL) | `TC04-doi-chieu-api-csdl/doi-chieu-api-csdl.txt` |

## Test tự động
API `moderation.e2e.spec.ts` (8 ca: quyền, thứ tự hàng chờ, chi tiết, AC-01, AC-02, Ẩn có lý do, A3 bỏ qua báo cáo, 409/404) và `moderation-rules.spec.ts` (8 ca: nhóm, từ khóa, thời gian chờ, hành động cho phép, A1, A2, A3); shared `moderation.spec.ts` (6); app `moderation.test.tsx` (5), `decision-input.test.ts`, `split-highlights.test.ts`.

## Chưa làm
- Khóa tài khoản người đăng ngay từ màn xem xét (cần FN-17); màn chỉ hiện gợi ý khi người đăng có từ 2 vi phạm.
- A4 (hai quản trị viên mở cùng một mục thì khóa mục).
- Quản lý danh sách từ khóa đáng ngờ trong màn kiểm duyệt.
- Gửi thông báo thật cho người đăng (chờ hạ tầng đẩy ở mục 6.5; hiện `PendingModerationNotifier` không gửi).
- Từ khóa bị bắt được tô sáng khi khớp đúng chữ có dấu; khớp không dấu vẫn nằm trong danh sách `matchedKeywords` nhưng chưa tô.
- Sau khi sửa lỗi "chờ ~7 giây rồi mới quay lại hàng chờ" (xóa truy vấn chi tiết của mục vừa xử lý) mới có test đơn vị, chưa dựng lại bản Release để xem lại trên giả lập.
