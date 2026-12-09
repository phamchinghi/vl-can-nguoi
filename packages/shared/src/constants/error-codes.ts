// Mã lỗi nghiệp vụ trả về từ API. Câu chữ hiển thị nằm ở messages/vi.ts, khóa theo mã này.

export const ErrorCode = {
  Unauthorized: 'UNAUTHORIZED',
  Forbidden: 'FORBIDDEN',
  NotFound: 'NOT_FOUND',
  ValidationFailed: 'VALIDATION_FAILED',
  Internal: 'INTERNAL',

  PhoneInvalid: 'PHONE_INVALID',
  OtpWrong: 'OTP_WRONG',
  OtpExpired: 'OTP_EXPIRED',
  OtpLocked: 'OTP_LOCKED',
  OtpDailyLimitReached: 'OTP_DAILY_LIMIT_REACHED',
  OtpSendFailed: 'OTP_SEND_FAILED',
  OtpResendTooSoon: 'OTP_RESEND_TOO_SOON',
  AccountLocked: 'ACCOUNT_LOCKED',
  RoleChangeLimitReached: 'ROLE_CHANGE_LIMIT_REACHED',

  JobNotFound: 'JOB_NOT_FOUND',
  JobActiveLimitReached: 'JOB_ACTIVE_LIMIT_REACHED',
  JobCreateDailyLimitReached: 'JOB_CREATE_DAILY_LIMIT_REACHED',
  JobInvalidTransition: 'JOB_INVALID_TRANSITION',
  JobContactMissing: 'JOB_CONTACT_MISSING',
  JobContainsContactInText: 'JOB_CONTAINS_CONTACT_IN_TEXT',
  JobUnderageTarget: 'JOB_UNDERAGE_TARGET',

  ContactDailyLimitReached: 'CONTACT_DAILY_LIMIT_REACHED',
  ContactRateLimited: 'CONTACT_RATE_LIMITED',

  SavedJobsFull: 'SAVED_JOBS_FULL',
  ReportAlreadySent: 'REPORT_ALREADY_SENT',
  ReportDailyLimitReached: 'REPORT_DAILY_LIMIT_REACHED',
  CatalogItemInUse: 'CATALOG_ITEM_IN_USE',
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];

// Mã lỗi của từng trường nhập; dùng làm `code` trong `details` khi kiểm tra dữ liệu.
export const FieldErrorCode = {
  DisplayNameInvalidLength: 'DISPLAY_NAME_INVALID_LENGTH',
  DisplayNameHasContact: 'DISPLAY_NAME_HAS_CONTACT',
  AgeNotConfirmed: 'AGE_NOT_CONFIRMED',
  TermsNotAccepted: 'TERMS_NOT_ACCEPTED',
  Required: 'REQUIRED',
} as const;
export type FieldErrorCode = (typeof FieldErrorCode)[keyof typeof FieldErrorCode];
