import { z } from 'zod';
import { ContactChannel, JobShift, PayType } from '../constants/enums';
import { FieldErrorCode } from '../constants/error-codes';
import { LIST_LIMITS } from '../constants/limits';

const FIRST_PAGE = 1;

const SHIFT_VALUES = Object.values(JobShift) as [JobShift, ...JobShift[]];
const PAY_TYPE_VALUES = Object.values(PayType) as [PayType, ...PayType[]];
const LIST_SEPARATOR = ',';

function splitList(value: string): string[] {
  return value.split(LIST_SEPARATOR).filter((item) => item.length > 0);
}

// Danh sách trong URL dạng a,b,c.
const idList = z
  .string()
  .transform(splitList)
  .pipe(z.array(z.string().min(1)))
  .optional();
const shiftList = z
  .string()
  .transform(splitList)
  .pipe(z.array(z.enum(SHIFT_VALUES)))
  .optional();

// FN-09 A2: từ khóa dưới 2 ký tự thì bỏ qua, chỉ áp dụng bộ lọc.
const keywordSchema = z
  .string()
  .transform((value) => value.trim().slice(0, LIST_LIMITS.searchKeywordMaxLength))
  .transform((value) => (value.length >= LIST_LIMITS.searchKeywordMinLength ? value : undefined))
  .optional();

const searchFields = {
  q: keywordSchema,
  categoryIds: idList,
  areaIds: idList,
  shifts: shiftList,
  payType: z.enum(PAY_TYPE_VALUES).optional(),
  minPay: z.coerce.number().int().min(0).optional(),
  urgentOnly: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),
};

const payTypeRule = {
  check: (value: { minPay?: number; payType?: PayType }): boolean =>
    value.minPay === undefined || value.payType !== undefined,
  options: { path: ['payType'], message: FieldErrorCode.SearchPayTypeRequired },
};

export const jobSearchSchema = z
  .object(searchFields)
  .refine(payTypeRule.check, payTypeRule.options);
export type JobSearchCriteria = z.infer<typeof jobSearchSchema>;

export const jobListQuerySchema = z
  .object({ page: z.coerce.number().int().min(FIRST_PAGE).default(FIRST_PAGE), ...searchFields })
  .refine(payTypeRule.check, payTypeRule.options);
export type JobListQuery = z.infer<typeof jobListQuerySchema>;

export const jobIdParamSchema = z.object({ id: z.string().min(1) });
export type JobIdParam = z.infer<typeof jobIdParamSchema>;

const CONTACT_CHANNELS = Object.values(ContactChannel) as [ContactChannel, ...ContactChannel[]];

export const contactClickBodySchema = z.object({ channel: z.enum(CONTACT_CHANNELS) });
export type ContactClickBody = z.infer<typeof contactClickBodySchema>;
