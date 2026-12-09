import { formatCountdown } from './format-display';

describe('formatCountdown', () => {
  it('hiện phút:giây', () => {
    expect(formatCountdown(42)).toBe('0:42');
    expect(formatCountdown(60)).toBe('1:00');
    expect(formatCountdown(5)).toBe('0:05');
  });
});
