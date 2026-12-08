import { PayType } from '../constants/enums';
import { formatMoney, formatPay } from './format-pay';

describe('formatMoney', () => {
  it('ngăn cách hàng nghìn bằng dấu chấm', () => {
    expect(formatMoney(1284500000)).toBe('1.284.500.000');
  });
});

describe('formatPay', () => {
  it('hiển thị khoảng lương theo ngày', () => {
    expect(formatPay({ from: 200000, to: 250000, type: PayType.Daily })).toBe(
      '200.000–250.000 đ/ngày',
    );
  });

  it('hiển thị lương cố định', () => {
    expect(formatPay({ from: 300000, type: PayType.Daily })).toBe('300.000 đ/ngày');
  });
});
