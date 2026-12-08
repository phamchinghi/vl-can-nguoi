import { formatMessage } from './format-message';

describe('formatMessage', () => {
  it('thay các chỗ điền bằng giá trị', () => {
    expect(formatMessage('Còn {n} lần thử', { n: 3 })).toBe('Còn 3 lần thử');
  });

  it('giữ nguyên chỗ điền thiếu giá trị', () => {
    expect(formatMessage('Xin chào {name}')).toBe('Xin chào {name}');
  });
});
