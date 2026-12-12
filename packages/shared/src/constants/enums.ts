// Mọi tập giá trị cố định của hệ thống. Prisma enum lấy cùng tên và giá trị.

export const UserRole = {
  Employer: 'employer',
  Seeker: 'seeker',
  Admin: 'admin',
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

// FN-03 A2: người tuyển đổi vai trò khi còn tin Đang tuyển.
export const ActiveJobsAction = { Close: 'close', Keep: 'keep' } as const;
export type ActiveJobsAction = (typeof ActiveJobsAction)[keyof typeof ActiveJobsAction];

export const AccountStatus = {
  Active: 'active',
  Locked: 'locked',
  Deleted: 'deleted',
} as const;
export type AccountStatus = (typeof AccountStatus)[keyof typeof AccountStatus];

// FSD Mục 3.1
export const JobStatus = {
  PendingReview: 'pending_review',
  Active: 'active',
  Filled: 'filled',
  Expired: 'expired',
  Hidden: 'hidden',
  Deleted: 'deleted',
} as const;
export type JobStatus = (typeof JobStatus)[keyof typeof JobStatus];

export const PayType = {
  Hourly: 'hourly',
  Daily: 'daily',
  Monthly: 'monthly',
  Piecework: 'piecework',
} as const;
export type PayType = (typeof PayType)[keyof typeof PayType];

export const JobShift = {
  Morning: 'morning',
  Afternoon: 'afternoon',
  Evening: 'evening',
  AllDay: 'all_day',
  Rotating: 'rotating',
  Weekend: 'weekend',
  Flexible: 'flexible',
} as const;
export type JobShift = (typeof JobShift)[keyof typeof JobShift];

export const ReportReason = {
  Scam: 'scam',
  WrongInfo: 'wrong_info',
  AlreadyFilled: 'already_filled',
  Inappropriate: 'inappropriate',
  Other: 'other',
} as const;
export type ReportReason = (typeof ReportReason)[keyof typeof ReportReason];

export const ReportStatus = {
  New: 'new',
  Resolved: 'resolved',
  Dismissed: 'dismissed',
} as const;
export type ReportStatus = (typeof ReportStatus)[keyof typeof ReportStatus];

export const JobEventType = {
  View: 'view',
  ContactView: 'contact_view',
  CallClick: 'call_click',
  ZaloClick: 'zalo_click',
  FacebookClick: 'facebook_click',
  Share: 'share',
  Save: 'save',
} as const;
export type JobEventType = (typeof JobEventType)[keyof typeof JobEventType];

// FSD FN-11: kênh liên hệ người tuyển; mỗi lần bấm ghi nhận một JobEventType tương ứng.
export const ContactChannel = {
  Call: 'call',
  Zalo: 'zalo',
  Facebook: 'facebook',
} as const;
export type ContactChannel = (typeof ContactChannel)[keyof typeof ContactChannel];

export const ModerationAction = {
  Approve: 'approve',
  Restore: 'restore',
  Hide: 'hide',
  Delete: 'delete',
  DismissReport: 'dismiss_report',
  LockUser: 'lock_user',
  UnlockUser: 'unlock_user',
  VerifyEmployer: 'verify_employer',
} as const;
export type ModerationAction = (typeof ModerationAction)[keyof typeof ModerationAction];

export const NotificationKind = {
  NewMatchingJob: 'new_matching_job',
  JobExpiringSoon: 'job_expiring_soon',
  AskIfFilled: 'ask_if_filled',
  JobModerated: 'job_moderated',
} as const;
export type NotificationKind = (typeof NotificationKind)[keyof typeof NotificationKind];

export const CatalogType = {
  Category: 'category',
  Shift: 'shift',
  Area: 'area',
  JobTemplate: 'job_template',
  ReportReason: 'report_reason',
} as const;
export type CatalogType = (typeof CatalogType)[keyof typeof CatalogType];

// FN-06: thao tác người tuyển làm được trên một tin, tùy trạng thái.
export const JobAction = {
  Edit: 'edit',
  Fill: 'fill',
  Extend: 'extend',
  Repost: 'repost',
  Delete: 'delete',
  ViewReason: 'view_reason',
} as const;
export type JobAction = (typeof JobAction)[keyof typeof JobAction];

// FN-21: loại nhắc gửi cho người tuyển; mỗi loại chỉ gửi một lần cho mỗi tin.
export const OwnerReminderKind = {
  ExpiringSoon: 'expiring_soon',
  AskIfFilled: 'ask_if_filled',
} as const;
export type OwnerReminderKind = (typeof OwnerReminderKind)[keyof typeof OwnerReminderKind];

// FN-16: nhóm trong hàng chờ kiểm duyệt, theo thứ tự ưu tiên giảm dần.
export const ModerationGroup = {
  Scam: 'scam',
  AutoHidden: 'auto_hidden',
  Keyword: 'keyword',
  Other: 'other',
} as const;
export type ModerationGroup = (typeof ModerationGroup)[keyof typeof ModerationGroup];

export const ModerationDecision = {
  Approve: 'approve',
  Restore: 'restore',
  Hide: 'hide',
  Delete: 'delete',
  Dismiss: 'dismiss',
} as const;
export type ModerationDecision = (typeof ModerationDecision)[keyof typeof ModerationDecision];

export const ModerationReason = {
  Scam: 'scam',
  FeeRequired: 'fee_required',
  Inappropriate: 'inappropriate',
  WrongInfo: 'wrong_info',
  Other: 'other',
} as const;
export type ModerationReason = (typeof ModerationReason)[keyof typeof ModerationReason];
