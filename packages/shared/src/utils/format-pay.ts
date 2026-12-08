import { PAY_FORMAT } from '../constants/validation';
import { PayType } from '../constants/enums';
import { MESSAGES } from '../messages/vi';

const THOUSANDS_PATTERN = /\B(?=(\d{3})+(?!\d))/g;

export function formatMoney(amount: number): string {
  return String(amount).replace(THOUSANDS_PATTERN, PAY_FORMAT.thousandsSeparator);
}

export interface PayRange {
  from: number;
  to?: number | null;
  type: PayType;
}

// 200000, 250000, daily → "200.000–250.000 đ/ngày"
export function formatPay({ from, to, type }: PayRange): string {
  const amounts = to
    ? `${formatMoney(from)}${PAY_FORMAT.rangeSeparator}${formatMoney(to)}`
    : formatMoney(from);
  return `${amounts} ${PAY_FORMAT.currencySign}/${MESSAGES.labels.payUnit[type]}`;
}
