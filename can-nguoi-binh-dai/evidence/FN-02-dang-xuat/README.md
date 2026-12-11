# FN-02 – Đăng xuất

| Ca | Nội dung | Kết quả |
| -- | -------- | ------- |
| TC01 | Tab Tài khoản: bấm Đăng xuất hiện "Bạn muốn đăng xuất?" (Hủy / Đăng xuất); xác nhận thì về Trang chủ như khách (nút Đăng nhập) | Đạt (ảnh) |

Test tự động: `logout.test.tsx` (A1 bấm Hủy giữ phiên; xác nhận xóa phiên đã lưu, đặt người dùng về null, về Trang chủ).

AC-01 (mở lại tin không thấy số điện thoại): phiên và bộ nhớ đệm (`queryClient.clear()`) bị xóa nên khối liên hệ quay về trạng thái khách; chưa chụp riêng ca này.

## Lưu ý
- Đăng xuất chỉ hủy phiên trên máy; refresh token phía máy chủ chưa bị thu hồi vì FSD không đòi và API chưa có endpoint.
