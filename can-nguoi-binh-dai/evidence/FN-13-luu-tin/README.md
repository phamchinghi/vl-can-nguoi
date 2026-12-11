# FN-13 – Lưu tin

| Ca | Nội dung | Kết quả |
| -- | -------- | ------- |
| TC01 | Người đã đăng nhập bấm biểu tượng Lưu ở thẻ tin: biểu tượng tô đặc, hiện "Đã lưu tin" | Đạt (ảnh) |
| TC02 | Tab Đã lưu liệt kê tin vừa lưu kèm "1 tin đã lưu"; bấm biểu tượng để bỏ lưu thì hiện "Đã bỏ lưu" và màn "Chưa lưu tin nào" | Đạt (ảnh) |
| TC03 | AC-01: khách bấm Lưu, đăng nhập OTP, app quay lại trang chủ và tin đã được lưu sẵn | Đạt (ảnh) |

Test tự động: API `saved-jobs.e2e.spec.ts` (7 ca: cần đăng nhập, lưu/bỏ lưu, mới lưu lên đầu, lưu lặp lại không lỗi, danh sách riêng từng người, tin không còn tuyển trả 404, đầy 200 tin trả 409, tin đã ngừng tuyển có cờ và xóa được); app `saved.test.tsx` (khách bị chuyển tới đăng nhập, tự lưu sau đăng nhập, lưu/bỏ lưu, lỗi đầy danh sách, hoàn lại biểu tượng khi lưu thất bại, tab Đã lưu cho khách, tin đã ngừng tuyển và nút xóa, trạng thái rỗng).

## Chưa làm / chưa kiểm trên thiết bị
- A2 (đầy 200 tin) hiện thông báo lỗi bằng hộp thoại; nút "Xóa các tin đã ngừng tuyển" nằm ở tab Đã lưu. Chỉ có test, chưa chụp giả lập.
- Tin đã ngừng tuyển làm mờ kèm nhãn "Đã ngừng tuyển": chỉ có test, chưa chụp.
- Biểu tượng Lưu ở khối "Việc tương tự" trong chi tiết tin vẫn chỉ hiển thị, chưa bấm được.
- Nút "Lưu tin" ở trang chi tiết có trong code và test, chưa chụp riêng.
- Chưa ghi sự kiện `Save` (để dành cho FN-07).
