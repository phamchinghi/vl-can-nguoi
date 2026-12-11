# FN-12 – Chia sẻ tin

| Ca | Nội dung | Kết quả |
| -- | -------- | ------- |
| TC01 | Chi tiết tin có nút "Chia sẻ"; bấm thì app gọi `POST /jobs/:id/shares` rồi mở bảng chia sẻ của iOS (có Sao chép, Lời nhắc…) kèm tiêu đề, lương, ca, khu vực và liên kết; CSDL ghi nhận lượt chia sẻ | Đạt (ảnh, `api-doi-chieu.txt`, `csdl-luot-chia-se.txt`) |
| TC02 | Trang web `/viec/<mã>-<tiêu-đề>` (Next.js, không cần đăng nhập): thẻ `og:title`, `og:description` (Lương · Ca · Khu vực), ảnh xem trước 1200×630 có dấu tiếng Việt; HTML không có số điện thoại | Đạt (`01-the-meta.txt`, `02-anh-xem-truoc-og.png`) |

## Đối chiếu AC
- **AC-01** (dán link có tiêu đề và lương, không có số điện thoại): thẻ meta và ảnh xem trước có tiêu đề, lương; test API kiểm phản hồi không chứa số điện thoại; HTML trang web không có số. Chưa dán thử vào Zalo thật vì máy chủ chạy ở `localhost`, Zalo cần link công khai.

## Có test (không chụp)
- Tin đã ngừng tuyển: API trả 404 `JOB_NOT_FOUND` và không ghi lượt chia sẻ; trang web mở link tin ngừng tuyển thì hiện dải "Tin này đã ngừng tuyển"; mã không có hoặc không tồn tại trả 404.
- Lỗi mạng khi bấm Chia sẻ: hiện "Không chia sẻ được tin này, thử lại sau".

## Chưa làm
- Ảnh tin: chưa có lưu trữ ảnh nên ảnh xem trước là khung xanh thương hiệu kèm tiêu đề, lương (không phải ảnh mặc định theo ngành).
- Màn hình kết quả đăng tin có nút "Chia sẻ lên Zalo/Facebook" (dùng chung bảng chia sẻ của hệ điều hành) nhưng chưa chụp.
- Triển khai web: `apps/web` chưa có dịch vụ trong Docker Compose; cần đặt `PUBLIC_WEB_URL` (API) và `API_URL` (web) khi lên Staging.
