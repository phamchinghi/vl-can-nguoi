# Bằng chứng kiểm thử FN-08 (Danh sách tin, Trang chủ)

- Ngày chụp: 09/12/2026 · Thiết bị: iPhone 17 Pro (iOS Simulator) · Branch `feature/fn-08-job-list`
- App: Expo dev client nối API NestJS thật + PostgreSQL. Dữ liệu: `pnpm --filter api db:seed:demo` (27 tin hiện được, 1 tin hết hạn, 1 tin bị ẩn).
- Mỗi thư mục là một ca test; ảnh đánh số theo bước, file `.txt` là kết quả đối chiếu API/CSDL.

| Ca | Nội dung | FSD | Kết quả |
|---|---|---|---|
| TC01 | Mở Trang chủ khi chưa đăng nhập | Luồng chính | Đạt: nút Đăng nhập, "27 việc đang tuyển", thẻ tin đủ nhãn, lương, ca, khu vực, "Cần N", thời gian đăng |
| TC02 | Tin Cần gấp đứng trên tin thường dù tin thường mới hơn | AC-01 | Đạt: 2 tin gấp (14 và 39 phút trước) trên tin thường (2 giờ trước); `02-api-thu-tu.txt` |
| TC03 | Cuộn tới cuối, tự tải trang 2 | Luồng chính (20 tin/trang) | Đạt: tới "Tin thử số 22" (tin thứ 27); trang 1 có 20, trang 2 có 7; `page=0` trả 400 |
| TC04 | Tin hết hạn và tin bị ẩn không hiện | AC-02 | Đạt: CSDL có 28 tin `active` nhưng API chỉ trả 27 (bỏ tin hết hạn); tin bị ẩn cũng vắng (chỉ có file đối chiếu, không có ảnh) |
| TC05 | Kéo xuống để làm mới | A3 | Đạt: thêm 1 tin gấp vào CSDL, kéo thì "27" thành "28" và tin mới lên đầu ("Vừa xong") |
| TC06 | Danh sách rỗng, khách | A1 | Đạt: "Chưa có tin tuyển nào", không có nút đăng tin |
| TC07 | Danh sách rỗng, người tuyển | A1 | Đạt: có nút "Đăng tin đầu tiên", avatar "HS" |
| TC08 | Mất kết nối khi làm mới | A2 | Đạt: tắt API rồi kéo làm mới, vẫn hiện danh sách cũ kèm "Bạn đang ngoại tuyến. Đang hiện tin đã tải lúc 21:32." |
| TC09 | Đã đăng nhập | Luồng chính | Đạt: nút Đăng nhập đổi thành avatar chữ cái đầu tên, thanh tab 4 mục của người tuyển |

## Lưu ý khi đọc ảnh
- TC06, TC07: tạm đặt mọi tin thành `hidden` rồi seed lại để khôi phục.
- TC07, TC09: dùng tài khoản `0977000111` đã đổi vai trò sang người tuyển bằng SQL, tên "Quận Hai San" nên avatar là "HS".
- TC08: sau khi mất mạng, app thử lại vài lần (khoảng 7 giây) rồi mới hiện banner; trong lúc đó vòng quay làm mới vẫn chạy.
- Thời gian "N phút trước" tăng dần giữa các ảnh vì chụp ở những thời điểm khác nhau.

## Chưa có
Ô tìm kiếm, nút Bộ lọc, chip ngành (FN-09). Bấm thẻ mở chi tiết: xem bằng chứng FN-10. Biểu tượng Lưu mới chỉ hiển thị (FN-13).
