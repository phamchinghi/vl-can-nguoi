import { MESSAGES } from '../messages/vi';
import { formatMessage } from './format-message';
import { formatExpiry } from './format-expiry';

const NOW = new Date('2026-12-09T03:00:00.000Z');
const HOURS = 3_600_000;

describe('formatExpiry', () => {
  it('returns null when the job has no expiry', () => {
    expect(formatExpiry(null, NOW)).toBeNull();
  });

  it('rounds partial days down', () => {
    const in2Days1h = new Date(NOW.getTime() + 49 * HOURS);
    expect(formatExpiry(in2Days1h, NOW)).toBe(
      formatMessage(MESSAGES.job.expiresInDays, { count: 2 }),
    );
  });

  it('says today when less than a day is left', () => {
    const in5h = new Date(NOW.getTime() + 5 * HOURS);
    expect(formatExpiry(in5h.toISOString(), NOW)).toBe(MESSAGES.job.expiresToday);
  });
});
