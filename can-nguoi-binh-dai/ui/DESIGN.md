# DESIGN – Cần Người Bình Đại

Phong cách đã chốt (07/12/2026): **A · Sạch & tin cậy** (xem `phong-cach-mau.html`).

- Flat: nền xám rất nhạt, thẻ trắng viền 1px, **không đổ bóng** (trừ lớp nổi: sheet, hộp thoại, toast).
- Màu nhấn xanh dương; đỏ chỉ dành cho "Cần gấp", lỗi và thao tác nguy hiểm.
- Font: Be Vietnam Pro (400/500/600/700/800).
- Chưa làm dark mode.

## Token

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--bg` | `#F5F7FA` | Nền màn |
| `--surface` | `#FFFFFF` | Thẻ, ô nhập, thanh tab |
| `--border` | `#E3E7ED` | Viền 1px |
| `--text` | `#0F172A` | Chữ chính |
| `--muted` | `#64748B` | Chữ phụ |
| `--accent` | `#1D6FD8` | Màu nhấn, nút chính, mức lương |
| `--accent-soft` | `#E8F1FD` | Nền nhãn, khối lương |
| `--urgent` | `#D93A3F` | Cần gấp, lỗi, nút xóa |
| `--urgent-soft` | `#FDECEC` | Nền nhãn Cần gấp |
| `--ok` | `#16A34A` | Đã xác minh, thành công |
| `--warn-bg` / `--warn` | `#FFF7E6` / `#7A4B00` | Nhắc an toàn, cảnh báo |
| `--radius` | `12px` | Thẻ |
| `--radius-sm` | `8px` | Ô nhập, nút |

## Nhịp và kích thước

- Lề màn 16px; khoảng cách giữa thẻ 10px; đệm trong thẻ 14px.
- Chữ thân 14px; tiêu đề màn 20px/700; tiêu đề thẻ 15px/600.
- Nút chính cao 46px; vùng bấm tối thiểu 40px.
- Thanh tab 4 mục: Trang chủ · Đã lưu · Đăng tin (người tuyển) · Tài khoản.
