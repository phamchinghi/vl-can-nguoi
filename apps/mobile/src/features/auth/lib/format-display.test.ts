import { formatCountdown, formatPhoneDisplay } from './format-display';

describe('formatCountdown', () => {
  it('hiện phút:giây', () => {
    expect(formatCountdown(42)).toBe('0:42');
    expect(formatCountdown(60)).toBe('1:00');
    expect(formatCountdown(5)).toBe('0:05');
  });
});

describe('formatPhoneDisplay', () => {
  it('nhóm 4-3-3', () => {
    expect(formatPhoneDisplay('0912345678')).toBe('0912 345 678');
  });
  it('giữ nguyên số không đủ 10 chữ số', () => {
    expect(formatPhoneDisplay('123')).toBe('123');
  });
});
