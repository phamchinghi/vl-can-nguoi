export const DEV_OTP_CODE = '123456';
export const REFRESH_TOKEN_BYTES = 32;
export const OTP_CODE_MIN = 100000;
export const OTP_CODE_MAX_EXCLUSIVE = 1000000;

export const TokenType = { Access: 'access', Registration: 'registration' } as const;
export type TokenType = (typeof TokenType)[keyof typeof TokenType];

export const OTP_KEYS = {
  code: (phone: string) => `otp:code:${phone}`,
  attempts: (phone: string) => `otp:attempts:${phone}`,
  lock: (phone: string) => `otp:lock:${phone}`,
  cooldown: (phone: string) => `otp:cooldown:${phone}`,
  dailySends: (phone: string) => `otp:sends:${phone}`,
} as const;

export const CodeCheck = { Match: 'match', Mismatch: 'mismatch', Missing: 'missing' } as const;
export type CodeCheck = (typeof CodeCheck)[keyof typeof CodeCheck];
