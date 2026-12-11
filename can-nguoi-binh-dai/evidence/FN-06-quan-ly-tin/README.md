# FN-06 – Quản lý tin của tôi (bằng chứng kiểm thử)

Chạy trên iPhone 17 Pro (giả lập) với API và PostgreSQL thật, tài khoản người tuyển (OTP giả). Đối chiếu API ở `api-doi-chieu.txt`.

| Ca | Nội dung | AC / ngoại lệ | Kết quả |
| --- | --- | --- | --- |
| TC01-danh-sach-tin | Tab Đang tuyển kèm số đếm, lượt xem, liên hệ, hạn | Danh sách | Đạt |
| TC02-menu-thao-tac | Menu thao tác theo danh sách `actions` của máy chủ | Bảng thao tác theo trạng thái | Đạt |
| TC03-gia-han | Gia hạn thêm 7 ngày: từ "6 ngày" lên "13 ngày", có thông báo | AC-02 | Đạt |
| TC04-sua-tin | Biểu mẫu nạp đúng dữ liệu cũ; lưu xong quay về danh sách có thông báo | Sửa tin | Đạt |

Đã kiểm tự động (không chụp giả lập): Đã tuyển đủ (AC-01, API: tin biến khỏi danh sách công khai), Xóa có xác nhận, tin Bị ẩn chỉ xem lý do và Xóa (A4), giới hạn 60 ngày, hạn mức khi gia hạn tin hết hạn (A3), tin đáng ngờ khi sửa về Chờ duyệt (A1).

Chưa làm: "Xem thống kê" (FN-07), "Hoàn tác" của bản mẫu, Đăng lại chưa chụp trên giả lập (có test hook; dùng lại luồng FN-05).
