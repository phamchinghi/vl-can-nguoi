# FN-05 – Đăng tin tuyển (bằng chứng kiểm thử)

Chạy trên iPhone 17 Pro (giả lập) với API và PostgreSQL thật, tài khoản người tuyển (OTP giả).

| Ca | Nội dung | AC / ngoại lệ | Kết quả |
| --- | --- | --- | --- |
| TC01-chon-mau | Lưới mẫu tin (từ CSDL) | Bước 1 | Đạt |
| TC02-nhap-luong | Chọn mẫu "Phục vụ quán", chỉ nhập lương | AC-01 | Đạt |
| TC03-xem-truoc | Xem trước, không lộ số điện thoại | BR-33 | Đạt |
| TC04-dang-thanh-cong | Đăng tin, trạng thái Đang tuyển, hết hạn sau 7 ngày | AC-01 | Đạt |
| TC05-thieu-dong-y | Chưa tick đồng ý hiển thị liên hệ thì bị chặn, cuộn tới lỗi | QT-09 | Đạt |

Đối chiếu API (curl, CSDL thật):
- Tin thường: 201, `status=active`, có `expiresAt`; hiện ở `GET /jobs`, không lộ số điện thoại.
- Tin có từ khóa đáng ngờ ("đặt cọc"): 201, `status=pending_review`, `expiresAt=null`; không hiện ở danh sách, `GET /jobs/:id` trả 404 (A1).
- Khách chưa đăng nhập: 401.

Chưa kiểm trên giả lập: A2 (khung hết hạn mức), A6 (khung tiếp tục bản nháp) – có test tự động. Chưa làm: ảnh tin, nút chia sẻ (FN-12), Zalo/Facebook mặc định từ hồ sơ.
