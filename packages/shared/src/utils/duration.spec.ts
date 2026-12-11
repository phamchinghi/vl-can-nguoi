import { addDays } from './duration';

describe('addDays', () => {
  it('cộng đúng số ngày', () => {
    const result = addDays(new Date('2026-12-09T03:00:00.000Z'), 3);
    expect(result.toISOString()).toBe('2026-12-12T03:00:00.000Z');
  });
});
