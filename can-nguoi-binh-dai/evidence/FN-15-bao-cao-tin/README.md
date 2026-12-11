# FN-15 – Báo cáo tin vi phạm

Ngày chụp: 11/12/2026. Giả lập iPhone 17 Pro (bản Release), API thật + PostgreSQL + Redis trong Docker.

| Ca | Nội dung | Kết quả | Tệp |
| --- | --- | --- | --- |
| TC01 | Mở bảng Báo cáo: 5 lý do, ghi chú, dòng "Người đăng không biết ai đã báo cáo", nút Gửi khóa khi chưa chọn lý do | Đạt | `TC01-gui-bao-cao/01-bang-bao-cao.png` |
| TC02 | Gửi báo cáo: toast "Cảm ơn bạn, quản trị viên sẽ xem xét trong 24 giờ", nút đổi thành "Đã báo cáo" và bị khóa (A1) | Đạt | `TC02-da-bao-cao/01-da-bao-cao-va-cam-on.png` |
| TC03 | 3 người khác nhau báo cáo → tin tự chuyển Bị ẩn, biến mất khỏi API công khai (AC-01); cùng người báo cáo lần 2 → 409 (AC-02) | Đạt (API + CSDL) | `TC03-tu-dong-an/doi-chieu-api-csdl.txt` |
| TC04 | Chọn "Khác": ô ghi chú có dấu *, nút Gửi vẫn khóa tới khi có ghi chú (A2) | Đạt | `TC04-khac-can-ghi-chu/01-khac-chua-co-ghi-chu.png` |

Khách bấm Báo cáo thì chuyển sang đăng nhập rồi quay lại đúng tin (BR-31) – đã thử trên giả lập.

## Test tự động
API `reports.e2e.spec.ts` (9 ca: cần đăng nhập, không lộ người báo cáo, 404 tin ẩn/không có, chủ tin 403, trùng 409, "Khác" thiếu ghi chú 400, AC-01, A3 giới hạn 10/ngày, tin Đã tuyển đủ không bị tự ẩn), shared `report.spec.ts` (5), app `reporting.test.tsx` + `report-form.test.ts`.

## Chưa làm / để FN-16
- Xếp tin lý do "Lừa đảo" lên đầu hàng chờ kiểm duyệt và thông báo quản trị viên khi tự ẩn: thuộc màn admin FN-16 (hiện chỉ ghi `ModerationLog`).
- Ngưỡng tự ẩn (3) là hằng số `REPORT_LIMITS`, chưa cấu hình được từ admin.
- Cờ lạm dụng (A3) đã lưu ở `Report.isAbuseFlagged`, chưa có màn xem.
- A3 (quá 10 báo cáo/ngày) chỉ chạy bằng test API, chưa chụp giả lập.
