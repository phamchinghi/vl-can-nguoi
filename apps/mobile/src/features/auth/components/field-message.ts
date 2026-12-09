import { FIELD_LIMITS, MESSAGES, formatMessage, type FieldErrorCode } from '@can-nguoi/shared';

const LENGTH_PARAMS = { min: FIELD_LIMITS.displayName.min, max: FIELD_LIMITS.displayName.max };

// Đổi mã lỗi của trường (từ schema Zod) thành câu tiếng Việt.
export function getFieldMessage(code: string | undefined): string | undefined {
  const template = code ? MESSAGES.fieldErrors[code as FieldErrorCode] : undefined;
  return template ? formatMessage(template, LENGTH_PARAMS) : undefined;
}
