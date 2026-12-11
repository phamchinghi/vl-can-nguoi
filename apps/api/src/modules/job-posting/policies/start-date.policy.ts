import { JOB_LIMITS, addVietnamDays, toVietnamDateString } from '@can-nguoi/shared';

// FSD FN-05: ngày bắt đầu từ hôm nay đến hôm nay + 30 ngày (lịch Việt Nam).
export function isStartDateAllowed(startDate: string, now: Date): boolean {
  const today = toVietnamDateString(now);
  const latest = addVietnamDays(now, JOB_LIMITS.startDateMaxDaysAhead);
  return startDate >= today && startDate <= latest;
}
