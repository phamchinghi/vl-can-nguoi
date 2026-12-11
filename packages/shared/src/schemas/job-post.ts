import { z } from 'zod';
import { JobShift, PayType } from '../constants/enums';
import { FieldErrorCode } from '../constants/error-codes';
import { JOB_DURATION_DAYS, JOB_LIMITS } from '../constants/limits';
import { FIELD_LIMITS, ISO_DATE_PATTERN } from '../constants/validation';
import { hasAnyContact, jobContactFieldsSchema } from './job-contact';
import {
  addressDetailSchema,
  jobDescriptionSchema,
  jobTitleSchema,
  payNoteSchema,
  workHoursSchema,
} from './job-text';

const SHIFTS = Object.values(JobShift) as [JobShift, ...JobShift[]];
const PAY_TYPES = Object.values(PayType) as [PayType, ...PayType[]];

function roundPay(value: number): number {
  return Math.round(value / FIELD_LIMITS.payAmount.roundTo) * FIELD_LIMITS.payAmount.roundTo;
}

// QT-05: lương làm tròn tới 1.000 đồng.
const payAmountSchema = z
  .number({ message: FieldErrorCode.JobPayOutOfRange })
  .min(FIELD_LIMITS.payAmount.min, { message: FieldErrorCode.JobPayOutOfRange })
  .max(FIELD_LIMITS.payAmount.max, { message: FieldErrorCode.JobPayOutOfRange })
  .transform(roundPay);

const slotsSchema = z
  .number({ message: FieldErrorCode.JobSlotsOutOfRange })
  .int({ message: FieldErrorCode.JobSlotsOutOfRange })
  .min(JOB_LIMITS.minSlots, { message: FieldErrorCode.JobSlotsOutOfRange })
  .max(JOB_LIMITS.maxSlots, { message: FieldErrorCode.JobSlotsOutOfRange });

const baseSchema = z.object({
  categoryId: z.string().min(1, { message: FieldErrorCode.Required }),
  areaId: z.string().min(1, { message: FieldErrorCode.Required }),
  title: jobTitleSchema,
  description: jobDescriptionSchema.optional(),
  shifts: z.array(z.enum(SHIFTS)).min(1, { message: FieldErrorCode.JobShiftsRequired }),
  workHours: workHoursSchema.optional(),
  startDate: z.string().regex(ISO_DATE_PATTERN, { message: FieldErrorCode.JobStartDateInvalid }),
  payType: z.enum(PAY_TYPES),
  payFrom: payAmountSchema,
  payTo: payAmountSchema.optional(),
  payNote: payNoteSchema.optional(),
  slots: slotsSchema,
  addressDetail: addressDetailSchema.optional(),
  isUrgent: z.boolean(),
  durationDays: z.number().int(),
  isConsentGiven: z.literal(true, { message: FieldErrorCode.JobConsentRequired }),
});

export function allowedDurations(isUrgent: boolean): readonly number[] {
  return isUrgent ? JOB_DURATION_DAYS.urgent : JOB_DURATION_DAYS.normal;
}

export function defaultDuration(isUrgent: boolean): number {
  return isUrgent ? JOB_DURATION_DAYS.urgentDefault : JOB_DURATION_DAYS.normalDefault;
}

type PostFields = z.infer<typeof baseSchema> & z.infer<typeof jobContactFieldsSchema>;

type PayAndContact = Pick<PostFields, 'payFrom' | 'payTo' | 'phone' | 'zaloPhone' | 'facebookUrl'>;

function checkPayAndContact(value: PayAndContact, ctx: z.RefinementCtx): void {
  if (value.payTo !== undefined && value.payTo < value.payFrom) {
    ctx.addIssue({ code: 'custom', path: ['payTo'], message: FieldErrorCode.JobPayToBelowFrom });
  }
  if (!hasAnyContact(value)) {
    ctx.addIssue({ code: 'custom', path: ['phone'], message: FieldErrorCode.JobContactRequired });
  }
}

function checkCrossFields(value: PostFields, ctx: z.RefinementCtx): void {
  checkPayAndContact(value, ctx);
  if (allowedDurations(value.isUrgent).includes(value.durationDays)) return;
  ctx.addIssue({
    code: 'custom',
    path: ['durationDays'],
    message: FieldErrorCode.JobDurationNotAllowed,
  });
}

export const createJobSchema = baseSchema
  .extend(jobContactFieldsSchema.shape)
  .superRefine(checkCrossFields);

// FN-06: sửa tin giữ nguyên hạn và sự đồng ý đã có, nên không có hai trường này.
export const editJobSchema = baseSchema
  .omit({ durationDays: true, isConsentGiven: true })
  .extend(jobContactFieldsSchema.shape)
  .superRefine(checkPayAndContact);

export type CreateJobInput = z.infer<typeof createJobSchema>;
export type EditJobInput = z.infer<typeof editJobSchema>;
// Giá trị người dùng nhập ở biểu mẫu, trước khi Zod làm tròn lương và chuẩn hóa số.
export type CreateJobFormValues = z.input<typeof createJobSchema>;
