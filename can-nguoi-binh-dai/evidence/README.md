# Bằng chứng kiểm thử theo chức năng

Mỗi chức năng một thư mục `FN-xx-<tên>`, bên trong mỗi ca test một thư mục `TCnn-<mô tả>` chứa ảnh chụp từ giả lập (đánh số theo bước) và file `.txt` đối chiếu API/CSDL. `README.md` của từng chức năng có bảng ca test, kết quả theo AC của FSD, lưu ý khi đọc ảnh và phần chưa có.

| Chức năng | Nội dung | Số ca |
|---|---|---|
| [FN-01-dang-nhap-otp](FN-01-dang-nhap-otp/README.md) | Đăng nhập / đăng ký OTP, chọn vai trò, hồ sơ | 9 |
| [FN-08-danh-sach-tin](FN-08-danh-sach-tin/README.md) | Danh sách tin (Trang chủ) | 9 |
| [FN-10-chi-tiet-tin](FN-10-chi-tiet-tin/README.md) | Xem chi tiết tin | 7 |
| [FN-11-xem-lien-he](FN-11-xem-lien-he/README.md) | Xem liên hệ, Gọi / Zalo / Facebook | 10 |
| [FN-05-dang-tin](FN-05-dang-tin/README.md) | Đăng tin tuyển | 5 |
| [FN-06-quan-ly-tin](FN-06-quan-ly-tin/README.md) | Quản lý tin của tôi (sửa, đã tuyển đủ, gia hạn, xóa) | 4 |
| [FN-21-het-han-tu-dong](FN-21-het-han-tu-dong/README.md) | Tự động hết hạn tin và nhắc người tuyển (chạy nền, không có màn hình) | 5 |
| [FN-09-tim-kiem-loc](FN-09-tim-kiem-loc/README.md) | Tìm kiếm và lọc tin | 4 |
| [FN-12-chia-se-tin](FN-12-chia-se-tin/README.md) | Chia sẻ tin (nút Chia sẻ, trang web xem trước) | 2 |
| [FN-13-luu-tin](FN-13-luu-tin/README.md) | Lưu tin, tab Đã lưu, khách lưu rồi đăng nhập | 3 |
| [FN-03-ho-so-doi-vai-tro](FN-03-ho-so-doi-vai-tro/README.md) | Hồ sơ, đổi vai trò | 3 |
| [FN-02-dang-xuat](FN-02-dang-xuat/README.md) | Đăng xuất | 1 |
| [FN-15-bao-cao-tin](FN-15-bao-cao-tin/README.md) | Báo cáo tin vi phạm, tự ẩn khi đủ 3 người | 4 |
| [FN-16-kiem-duyet](FN-16-kiem-duyet/README.md) | Hàng chờ kiểm duyệt, xem xét và xử lý tin | 4 |

Quy ước khi thêm chức năng mới: tạo `FN-xx-<tên-không-dấu>/`, mỗi ca `TCnn-<mô-tả-không-dấu>/`, ảnh `NN-<mô-tả>.png`, rồi thêm một dòng vào bảng trên.
