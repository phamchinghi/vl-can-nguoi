import { formatDate } from './format-date';

describe('formatDate', () => {
  it('formats a date string as dd/mm/yyyy', () => {
    expect(formatDate('2026-12-09')).toBe('09/12/2026');
  });

  it('accepts a full ISO timestamp', () => {
    expect(formatDate('2026-12-09T00:00:00.000Z')).toBe('09/12/2026');
  });

  it('returns unknown input unchanged', () => {
    expect(formatDate('abc')).toBe('abc');
  });
});
