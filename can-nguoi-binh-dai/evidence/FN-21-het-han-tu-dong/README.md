# FN-21 – Tự động hết hạn tin và nhắc người tuyển

Chức năng chạy nền, không có màn hình, nên bằng chứng là test tự động và đối chiếu với CSDL thật.

| Ca | Nội dung | Kết quả |
| -- | -------- | ------- |
| TC01 | AC-01: tin hết hạn 10:00 chuyển Hết hạn ở lượt quét 10:15 (test `job-expiry.service.spec.ts`) | Đạt |
| TC02 | Tin Đang tuyển quá hạn chạy qua hàng đợi BullMQ trên CSDL thật: trạng thái đổi `expired`, không còn trong `GET /api/jobs` | Đạt (xem `doi-chieu-csdl.txt`) |
| TC03 | Nhắc sắp hết hạn trong 24 giờ, đúng một lần; gia hạn thì được nhắc lại | Đạt (test) |
| TC04 | Hỏi "đã tuyển được người chưa" với tin quá 3 ngày, không phải tin gấp, đúng một lần | Đạt (test) |
| TC05 | Giờ yên lặng 21:00–06:00: vẫn cho hết hạn, không gửi nhắc | Đạt (test) |

## Chưa làm
- Gửi thông báo thật: chưa có hạ tầng thông báo đẩy (mục 6.5) nên `PendingOwnerNotifier` báo "chưa gửi"; tin chưa bị đánh dấu đã nhắc và sẽ được nhắc khi có bản gửi thật.
- Hủy thông báo FN-14 đang chờ khi tin hết hạn: FN-14 chưa có.
- Nút "Gia hạn", "Đã tuyển đủ", "Vẫn đang tìm" trong thông báo: thuộc phần app nhận thông báo (FN-14/6.5).
