import { TIME, VIETNAM_UTC_OFFSET_HOURS } from '../constants/timings';

const MILLIS_PER_HOUR = TIME.minutesPerHour * TIME.secondsPerMinute * TIME.millisPerSecond;
const MILLIS_PER_DAY = TIME.hoursPerDay * MILLIS_PER_HOUR;
const OFFSET_MILLIS = VIETNAM_UTC_OFFSET_HOURS * MILLIS_PER_HOUR;

// 00:00 giờ Việt Nam của ngày chứa `now`, trả về dạng thời điểm UTC.
export function startOfVietnamDay(now: Date): Date {
  const local = now.getTime() + OFFSET_MILLIS;
  return new Date(local - (local % MILLIS_PER_DAY) - OFFSET_MILLIS);
}

const DATE_PART_END = 'YYYY-MM-DD'.length;

// Ngày theo lịch Việt Nam của thời điểm `now`, dạng YYYY-MM-DD.
export function toVietnamDateString(now: Date): string {
  return new Date(now.getTime() + OFFSET_MILLIS).toISOString().slice(0, DATE_PART_END);
}

// Cộng số ngày vào một ngày lịch Việt Nam, giữ dạng YYYY-MM-DD.
export function addVietnamDays(now: Date, days: number): string {
  return toVietnamDateString(new Date(now.getTime() + days * MILLIS_PER_DAY));
}
