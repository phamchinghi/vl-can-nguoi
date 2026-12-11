// Độ dài và khoảng giá trị của các trường nhập liệu (FSD, phần "Dữ liệu và kiểm tra hợp lệ").

export const FIELD_LIMITS = {
  displayName: { min: 2, max: 50 },
  jobTitle: { min: 10, max: 80 },
  jobDescription: { max: 1000 },
  workHours: { max: 50 },
  payNote: { max: 60 },
  addressDetail: { max: 100 },
  facebookUrl: { max: 200 },
  payAmount: { min: 1000, max: 100_000_000, roundTo: 1000 },
} as const;

export const ALLOWED_FACEBOOK_HOSTS = [
  'facebook.com',
  'www.facebook.com',
  'm.facebook.com',
  'fb.com',
  'm.me',
] as const;

export const PHONE_PATTERN = /^0(3|5|7|8|9)\d{8}$/;
export const VIETNAM_COUNTRY_CODE = '84';
export const OTP_DIGITS_PATTERN = /^\d{6}$/;

export const PHONE_MASK = {
  visibleDigits: 2,
  maskChar: 'x',
  groupSize: 3,
  hiddenGroups: 2,
} as const;
export const PAY_FORMAT = {
  thousandsSeparator: '.',
  rangeSeparator: '–',
  currencySign: 'đ',
} as const;

// Họ tên/tên quán không được chứa số điện thoại hoặc đường link (FSD FN-01).
export const CONTACT_IN_TEXT_PATTERN = /(\d[\s.-]?){9,}|https?:\/\/|www\.|\.(com|vn|net)\b/i;

export const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// QT-07: chặn ngôn ngữ cho thấy tuyển người dưới 15 tuổi.
export const UNDERAGE_TEXT_PATTERN =
  /dưới\s*15\s*tuổi|\b(?:[5-9]|1[0-4])\s*tuổi\b|trẻ\s*(?:em|con)\s*(?:đi\s*)?làm/i;
