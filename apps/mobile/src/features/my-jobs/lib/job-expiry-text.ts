import { JobStatus, MESSAGES, TIME, formatExpiry, formatMessage } from '@can-nguoi/shared';

const MILLIS_PER_DAY =
  TIME.millisPerSecond * TIME.secondsPerMinute * TIME.minutesPerHour * TIME.hoursPerDay;

function formatExpiredAgo(expiresAt: string, now: Date): string {
  const days = Math.floor((now.getTime() - new Date(expiresAt).getTime()) / MILLIS_PER_DAY);
  if (days <= 0) return MESSAGES.myJobs.expiredToday;
  return formatMessage(MESSAGES.myJobs.expiredAgo, { count: days });
}

// Dòng hạn ở chân thẻ tin; trạng thái không có hạn thì để trống.
export function describeExpiry(status: JobStatus, expiresAt: string | null, now: Date): string {
  if (!expiresAt) return '';
  if (status === JobStatus.Expired) return formatExpiredAgo(expiresAt, now);
  if (status === JobStatus.Active) return formatExpiry(expiresAt, now) ?? '';
  return '';
}
