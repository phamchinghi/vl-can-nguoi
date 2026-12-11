// Tên tham số tìm kiếm: dùng chung cho API và địa chỉ trang (FSD FN-09).
export const SEARCH_PARAMS = {
  q: 'q',
  categoryIds: 'categoryIds',
  areaIds: 'areaIds',
  shifts: 'shifts',
  payType: 'payType',
  minPay: 'minPay',
  urgentOnly: 'urgentOnly',
} as const;

export const LIST_SEPARATOR = ',';
export const TRUE_VALUE = 'true';
export const KEYWORD_DEBOUNCE_MS = 400;
export const KEYWORD_MIN_LENGTH = 2;
