// Nhật ký không ghi số điện thoại, OTP, token (Nghị định 13/2023).
export const REDACTED_LOG_PATHS = [
  'req.headers.authorization',
  'req.headers.cookie',
  'req.body.phone',
  'req.body.otp',
  'req.body.refreshToken',
  'res.headers["set-cookie"]',
];

export const REDACTED_PLACEHOLDER = '[ĐÃ ẨN]';
