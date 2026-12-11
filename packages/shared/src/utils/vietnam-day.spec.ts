import { addVietnamDays, startOfVietnamDay, toVietnamDateString } from './vietnam-day';

describe('startOfVietnamDay', () => {
  it('returns 17:00 UTC of the previous day for a morning in Vietnam', () => {
    const start = startOfVietnamDay(new Date('2026-12-09T03:00:00.000Z'));
    expect(start.toISOString()).toBe('2026-12-08T17:00:00.000Z');
  });

  it('moves to the next Vietnam day right after 17:00 UTC', () => {
    const start = startOfVietnamDay(new Date('2026-12-09T17:30:00.000Z'));
    expect(start.toISOString()).toBe('2026-12-09T17:00:00.000Z');
  });
});

describe('toVietnamDateString và addVietnamDays', () => {
  const lateEvening = new Date('2026-12-09T18:00:00.000Z');

  it('qua nửa đêm giờ Việt Nam thì sang ngày kế tiếp', () => {
    expect(toVietnamDateString(lateEvening)).toBe('2026-12-10');
  });

  it('cộng ngày theo lịch Việt Nam', () => {
    expect(addVietnamDays(lateEvening, 30)).toBe('2027-01-09');
  });
});
