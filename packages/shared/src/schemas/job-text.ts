import { z } from 'zod';
import { FieldErrorCode } from '../constants/error-codes';
import {
  CONTACT_IN_TEXT_PATTERN,
  FIELD_LIMITS,
  UNDERAGE_TEXT_PATTERN,
} from '../constants/validation';

function hasNoContact(value: string): boolean {
  return !CONTACT_IN_TEXT_PATTERN.test(value);
}

function isNotUnderage(value: string): boolean {
  return !UNDERAGE_TEXT_PATTERN.test(value);
}

// A7, A8: nội dung tin không ghi liên hệ và không tuyển người dưới 15 tuổi.
function withTextRules(schema: z.ZodString): z.ZodString {
  return schema
    .refine(hasNoContact, { message: FieldErrorCode.JobTextHasContact })
    .refine(isNotUnderage, { message: FieldErrorCode.JobTextUnderage });
}

const titleBase = z
  .string()
  .trim()
  .min(FIELD_LIMITS.jobTitle.min, { message: FieldErrorCode.JobTitleInvalidLength })
  .max(FIELD_LIMITS.jobTitle.max, { message: FieldErrorCode.JobTitleInvalidLength });

const descriptionBase = z
  .string()
  .trim()
  .max(FIELD_LIMITS.jobDescription.max, { message: FieldErrorCode.JobDescriptionTooLong });

export const jobTitleSchema = withTextRules(titleBase);
export const jobDescriptionSchema = withTextRules(descriptionBase);

export const workHoursSchema = z
  .string()
  .trim()
  .max(FIELD_LIMITS.workHours.max, { message: FieldErrorCode.JobWorkHoursTooLong });

export const payNoteSchema = z
  .string()
  .trim()
  .max(FIELD_LIMITS.payNote.max, { message: FieldErrorCode.JobPayNoteTooLong });

export const addressDetailSchema = z
  .string()
  .trim()
  .max(FIELD_LIMITS.addressDetail.max, { message: FieldErrorCode.JobAddressTooLong });
