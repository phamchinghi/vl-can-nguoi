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
  JobActionNotAllowed: 'JOB_ACTION_NOT_ALLOWED',
  JobExtendWindowPassed: 'JOB_EXTEND_WINDOW_PASSED',
  JobLifetimeExceeded: 'JOB_LIFETIME_EXCEEDED',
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
  JobTitleInvalidLength: 'JOB_TITLE_INVALID_LENGTH',
  JobDescriptionTooLong: 'JOB_DESCRIPTION_TOO_LONG',
  JobTextHasContact: 'JOB_TEXT_HAS_CONTACT',
  JobTextUnderage: 'JOB_TEXT_UNDERAGE',
  JobShiftsRequired: 'JOB_SHIFTS_REQUIRED',
  JobWorkHoursTooLong: 'JOB_WORK_HOURS_TOO_LONG',
  JobStartDateInvalid: 'JOB_START_DATE_INVALID',
  JobPayOutOfRange: 'JOB_PAY_OUT_OF_RANGE',
  JobPayToBelowFrom: 'JOB_PAY_TO_BELOW_FROM',
  JobPayNoteTooLong: 'JOB_PAY_NOTE_TOO_LONG',
  JobSlotsOutOfRange: 'JOB_SLOTS_OUT_OF_RANGE',
  JobAddressTooLong: 'JOB_ADDRESS_TOO_LONG',
  JobDurationNotAllowed: 'JOB_DURATION_NOT_ALLOWED',
  JobFacebookInvalid: 'JOB_FACEBOOK_INVALID',
  JobContactRequired: 'JOB_CONTACT_REQUIRED',
  JobConsentRequired: 'JOB_CONSENT_REQUIRED',
  SearchPayTypeRequired: 'SEARCH_PAY_TYPE_REQUIRED',
  InterestCategoriesTooMany: 'INTEREST_CATEGORIES_TOO_MANY',
  InterestAreasTooMany: 'INTEREST_AREAS_TOO_MANY',
  ReportNoteRequired: 'REPORT_NOTE_REQUIRED',
  ReportNoteTooLong: 'REPORT_NOTE_TOO_LONG',
  ReportReasonInvalid: 'REPORT_REASON_INVALID',
} as const;
export type FieldErrorCode = (typeof FieldErrorCode)[keyof typeof FieldErrorCode];
