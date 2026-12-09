import { MESSAGES } from '../messages/vi';
import { TIME } from '../constants/timings';
import { formatMessage } from './format-message';

const MILLIS_PER_DAY =
  TIME.millisPerSecond * TIME.secondsPerMinute * TIME.minutesPerHour * TIME.hoursPerDay;

// "Hết hạn sau 3 ngày"; tin không có hạn thì không hiện gì.
export function formatExpiry(expiresAt: Date | string | null, now: Date): string | null {
  if (expiresAt === null) return null;
  const remaining = new Date(expiresAt).getTime() - now.getTime();
  const days = Math.floor(remaining / MILLIS_PER_DAY);
  if (days <= 0) return MESSAGES.job.expiresToday;
  return formatMessage(MESSAGES.job.expiresInDays, { count: days });
}
