import {
  FIELD_LIMITS,
  MESSAGES,
  formatMessage,
  type ErrorCode,
  type FieldErrorCode,
} from '@can-nguoi/shared';

const LENGTH_PARAMS = { min: FIELD_LIMITS.displayName.min, max: FIELD_LIMITS.displayName.max };

// Đổi mã lỗi của trường (từ schema Zod) thành câu tiếng Việt.
export function getFieldMessage(code: string | undefined): string | undefined {
  if (!code) return undefined;
  const template =
    MESSAGES.fieldErrors[code as FieldErrorCode] ?? MESSAGES.errors[code as ErrorCode];
  return template ? formatMessage(template, LENGTH_PARAMS) : undefined;
}
