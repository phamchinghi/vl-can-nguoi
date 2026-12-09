import { MESSAGES } from '../messages/vi';
import { formatMessage } from './format-message';
import { formatTimeAgo } from './format-time-ago';

const NOW = new Date('2026-12-09T12:00:00.000Z');
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function ago(millis: number): Date {
  return new Date(NOW.getTime() - millis);
}

describe('formatTimeAgo', () => {
  it('says just now under a minute', () => {
    expect(formatTimeAgo(ago(10_000), NOW)).toBe(MESSAGES.time.justNow);
  });

  it('formats minutes', () => {
    expect(formatTimeAgo(ago(15 * MINUTE), NOW)).toBe(
      formatMessage(MESSAGES.time.minutesAgo, { count: 15 }),
    );
  });

  it('formats hours', () => {
    expect(formatTimeAgo(ago(2 * HOUR + MINUTE), NOW)).toBe(
      formatMessage(MESSAGES.time.hoursAgo, { count: 2 }),
    );
  });

  it('says yesterday after a day and days after that', () => {
    expect(formatTimeAgo(ago(DAY + HOUR), NOW)).toBe(MESSAGES.time.yesterday);
    expect(formatTimeAgo(ago(3 * DAY), NOW)).toBe(
      formatMessage(MESSAGES.time.daysAgo, { count: 3 }),
    );
  });

  it('accepts an ISO string and never goes negative', () => {
    expect(formatTimeAgo(new Date(NOW.getTime() + HOUR).toISOString(), NOW)).toBe(
      MESSAGES.time.justNow,
    );
  });
});
