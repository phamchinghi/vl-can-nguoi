// Giới hạn nghiệp vụ. Nguồn: FSD Mục 6 và các quy tắc QT-xx trong BRS.
// Đổi giới hạn thì sửa ở đây, không sửa rải rác.

export const AUTH_LIMITS = {
  otpLength: 6,
  otpTtlMinutes: 5,
  otpMaxWrongAttempts: 5,
  otpLockMinutes: 15,
  otpResendSeconds: 60,
  otpSendsPerDay: 5,
  accessTokenMinutes: 15,
  registrationTokenMinutes: 10,
  otpSendsWindowHours: 24,
  refreshTokenDays: 90,
  minAgeYears: 15,
  roleChangesPerDay: 3,
  roleChangeWindowHours: 24,
} as const;

export const JOB_LIMITS = {
  maxActiveJobs: 10,
  maxJobsCreatedPerDay: 20,
  maxTotalLifetimeDays: 60,
  reopenExpiredWithinDays: 30,
  maxPhotos: 3,
  maxPhotoMegabytes: 5,
  maxSlots: 50,
  minSlots: 1,
  startDateMaxDaysAhead: 30,
} as const;

export const JOB_DURATION_DAYS = {
  normal: [3, 7, 14],
  normalDefault: 7,
  urgent: [1, 2, 3],
  urgentDefault: 3,
} as const;

export const CONTACT_LIMITS = {
  viewsPerDay: 30,
  queriesPerMinute: 10,
  queryBlockMinutes: 5,
} as const;

export const REPORT_LIMITS = {
  reportsToAutoHide: 3,
  reportsPerUserPerDay: 10,
  noteMaxLength: 300,
} as const;

export const LIST_LIMITS = {
  pageSize: 20,
  similarJobs: 5,
  maxSavedJobs: 200,
  maxInterestCategories: 5,
  maxInterestAreas: 5,
  searchKeywordMinLength: 2,
  searchKeywordMaxLength: 50,
} as const;

export const NOTIFICATION_LIMITS = {
  maxPerDayDefault: 5,
  maxPerDayMin: 0,
  maxPerDayMax: 10,
  quietHoursStart: 21,
  quietHoursEnd: 6,
} as const;

export const STATS_LIMITS = {
  viewDedupeHours: 24,
} as const;

// FN-21: tác vụ chạy định kỳ hết hạn tin và nhắc người tuyển.
export const JOB_EXPIRY_LIMITS = {
  sweepEveryMinutes: 15,
  remindBeforeExpiryHours: 24,
  askIfFilledAfterDays: 3,
  reminderBatchSize: 200,
} as const;

// FN-09: mức lương tối thiểu gợi ý theo hình thức lương.
export const MIN_PAY_SUGGESTIONS = {
  hourly: [20_000, 30_000, 50_000],
  daily: [150_000, 200_000, 300_000],
  monthly: [5_000_000, 7_000_000, 10_000_000],
  piecework: [100_000, 200_000, 500_000],
} as const;

// FSD FN-12: liên kết chia sẻ dạng /viec/<mã-tin>-<tiêu-đề-không-dấu>.
export const SHARE_LINK = { pathPrefix: '/viec', slugTitleMaxLength: 60 } as const;

// FN-16: mục trong hàng chờ quá hạn xử lý thì hiện màu đỏ.
export const MODERATION_LIMITS = {
  handleWithinHours: 24,
  queuePageSize: 50,
  repeatScamSuggestLock: 2,
} as const;
