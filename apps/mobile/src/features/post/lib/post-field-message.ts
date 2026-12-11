import {
  ErrorCode,
  FIELD_LIMITS,
  FieldErrorCode,
  JOB_LIMITS,
  MESSAGES,
  formatMessage,
  formatMoney,
  type MessageParams,
} from '@can-nguoi/shared';

const PARAMS: Partial<Record<string, MessageParams>> = {
  [FieldErrorCode.JobTitleInvalidLength]: FIELD_LIMITS.jobTitle,
  [FieldErrorCode.JobDescriptionTooLong]: FIELD_LIMITS.jobDescription,
  [FieldErrorCode.JobWorkHoursTooLong]: FIELD_LIMITS.workHours,
  [FieldErrorCode.JobPayNoteTooLong]: FIELD_LIMITS.payNote,
  [FieldErrorCode.JobAddressTooLong]: FIELD_LIMITS.addressDetail,
  [FieldErrorCode.JobStartDateInvalid]: { max: JOB_LIMITS.startDateMaxDaysAhead },
  [FieldErrorCode.JobSlotsOutOfRange]: { min: JOB_LIMITS.minSlots, max: JOB_LIMITS.maxSlots },
  [FieldErrorCode.JobPayOutOfRange]: {
    min: formatMoney(FIELD_LIMITS.payAmount.min),
    max: formatMoney(FIELD_LIMITS.payAmount.max),
  },
};

// Đổi mã lỗi của trường (từ schema Zod) thành câu tiếng Việt, kèm giới hạn nếu có.
export function getPostFieldMessage(code: string | undefined): string | undefined {
  if (!code) return undefined;
  const template =
    MESSAGES.fieldErrors[code as FieldErrorCode] ?? MESSAGES.errors[code as ErrorCode];
  return template ? formatMessage(template, PARAMS[code] ?? {}) : undefined;
}
