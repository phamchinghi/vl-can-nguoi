# FN-09 – Tìm kiếm và lọc tin

| Ca | Nội dung | Kết quả |
| -- | -------- | ------- |
| TC01 | Bảng Bộ lọc: chọn ca Tối, lương Ngày, gợi ý 200.000; nút hiện "Xem 1 tin" (số đếm xem trước) | Đạt (ảnh) |
| TC02 | Áp dụng bộ lọc: chip điều kiện, "Xóa lọc", "1 kết quả" (AC-01, AC-02) | Đạt (ảnh) |
| TC03 | Gõ "thu hoach tom" không dấu ra tin "Thu hoạch tôm" (AC-03) | Đạt (ảnh, `api-doi-chieu.txt`) |
| TC04 | Không có kết quả: "Không có tin phù hợp" (A1) | Đạt (ảnh) |

Đối chiếu API với CSDL thật: `api-doi-chieu.txt`. Test tự động: bộ lọc API (`filters.spec.ts`, e2e), schema (`jobs.spec.ts`), màn hình Trang chủ (`home-search.test.tsx`), thanh điều kiện (`search-filters.test.ts`).

## Chưa làm / chưa kiểm trên thiết bị
- A3 "Gần tôi nhất" (BR-27, mức "Có thể") chưa làm.
- Nút "Bỏ bớt bộ lọc" trong màn A1 chỉ có test, chưa chụp.
- Lưu điều kiện vào URL và nhớ sau khi mở lại app: chỉ có test đơn vị, chưa thử trên máy.
- Bộ lọc Khu vực có trong bảng lọc nhưng chưa chụp riêng.
