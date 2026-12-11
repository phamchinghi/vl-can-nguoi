import {
  JOB_EXPIRY_LIMITS,
  NOTIFICATION_LIMITS,
  TIME,
  VIETNAM_UTC_OFFSET_HOURS,
  daysToMillis,
} from '@can-nguoi/shared';
import type { TimeWindow } from './job-expiry.types';

const MILLIS_PER_HOUR = TIME.minutesPerHour * TIME.secondsPerMinute * TIME.millisPerSecond;

// FSD FN-21: không gửi nhắc trong giờ yên lặng 21:00–06:00 (giờ Việt Nam).
export function isQuietHour(now: Date): boolean {
  const hour = new Date(now.getTime() + VIETNAM_UTC_OFFSET_HOURS * MILLIS_PER_HOUR).getUTCHours();
  return hour >= NOTIFICATION_LIMITS.quietHoursStart || hour < NOTIFICATION_LIMITS.quietHoursEnd;
}

export function expiringWindow(now: Date): TimeWindow {
  const to = new Date(now.getTime() + JOB_EXPIRY_LIMITS.remindBeforeExpiryHours * MILLIS_PER_HOUR);
  return { from: now, to };
}

export function askIfFilledCutoff(now: Date): Date {
  return new Date(now.getTime() - daysToMillis(JOB_EXPIRY_LIMITS.askIfFilledAfterDays));
}
