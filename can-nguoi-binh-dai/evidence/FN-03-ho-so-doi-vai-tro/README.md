# FN-03 – Quản lý hồ sơ, đổi vai trò

| Ca | Nội dung | Kết quả |
| -- | -------- | ------- |
| TC01 | Màn Hồ sơ: số điện thoại và vai trò chỉ để xem, tên, khu vực, Zalo, Facebook, ngành và khu vực quan tâm (người tìm việc) lấy từ API; nút Lưu tắt khi chưa sửa | Đạt (ảnh) |
| TC02 | AC-01: nhập liên kết Facebook của trang khác thì hiện "Liên kết Facebook không hợp lệ" dưới ô, nút Lưu vẫn tắt | Đạt (ảnh) |
| TC03 | Đổi vai trò: hộp xác nhận, sau khi xác nhận hiện "Đã đổi vai trò" và giao diện đổi theo vai trò mới (thêm tab Đăng tin, nút Tin của tôi) | Đạt (ảnh) |

Đối chiếu API với CSDL và Redis thật (curl): xem hồ sơ; sửa Facebook sai bị 400 `JOB_FACEBOOK_INVALID`; lưu hồ sơ kèm ngành và khu vực quan tâm; đổi vai trò, hồ sơ trả vai trò mới.

Test tự động: shared `profile.spec.ts`; API `profile.e2e.spec.ts` (13 ca: AC-01, AC-02, A1, A2 đóng tất cả tin qua máy trạng thái, A3 quá 3 lần/24 giờ trả 429 đúng câu, chọn lại vai trò hiện tại không tốn lượt, quản trị viên bị từ chối); app `profile.test.tsx`, `profile-form.test.ts`, `profile-resolver.test.ts`, `role-change-copy.test.ts`.

## Chưa làm / chưa kiểm trên giả lập
- A2 (hộp "Đóng tất cả tin rồi chuyển" / "Giữ tin và chuyển") và A3 chỉ có test, chưa chụp giả lập.
- Lưu thành công ("Đã lưu thay đổi") chỉ có test; ảnh TC01 chưa chụp bước lưu.
- Zalo mặc định `https://zalo.me/<số đăng ký>` chỉ là gợi ý ở ô trợ giúp; tin mới chưa tự điền từ hồ sơ (làm khi nối với FN-05).
- Màn "Chọn ngành nghề quan tâm" sau đăng ký (FN-01) vẫn chưa có; ngành quan tâm sửa ở màn Hồ sơ.
