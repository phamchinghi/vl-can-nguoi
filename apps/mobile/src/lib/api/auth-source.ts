// Nguồn token cho các yêu cầu cần đăng nhập; tách khỏi client để thay được khi test.
export interface AuthSource {
  getAccessToken(): Promise<string | null>;
  // Đổi refresh token lấy access token mới; null nếu phiên không còn hợp lệ.
  refreshAccessToken(): Promise<string | null>;
}
