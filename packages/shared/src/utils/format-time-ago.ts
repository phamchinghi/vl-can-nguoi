import { RELATIVE_TIME, TIME } from '../constants/timings';
import { MESSAGES } from '../messages/vi';
import { formatMessage } from './format-message';

const MILLIS_PER_MINUTE = TIME.secondsPerMinute * TIME.millisPerSecond;
const MILLIS_PER_HOUR = MILLIS_PER_MINUTE * TIME.minutesPerHour;
const MILLIS_PER_DAY = MILLIS_PER_HOUR * TIME.hoursPerDay;

// "15 phút trước", "2 giờ trước", "Hôm qua"; `now` truyền vào để hàm thuần, dễ test.
export function formatTimeAgo(from: Date | string, now: Date): string {
  const elapsed = Math.max(now.getTime() - new Date(from).getTime(), 0);
  const { time } = MESSAGES;
  if (elapsed < MILLIS_PER_MINUTE * RELATIVE_TIME.justNowMinutes) return time.justNow;
  if (elapsed < MILLIS_PER_HOUR) {
    return formatMessage(time.minutesAgo, { count: Math.floor(elapsed / MILLIS_PER_MINUTE) });
  }
  if (elapsed < MILLIS_PER_DAY) {
    return formatMessage(time.hoursAgo, { count: Math.floor(elapsed / MILLIS_PER_HOUR) });
  }
  const days = Math.floor(elapsed / MILLIS_PER_DAY);
  if (days === RELATIVE_TIME.yesterdayDays) return time.yesterday;
  return formatMessage(time.daysAgo, { count: days });
}
