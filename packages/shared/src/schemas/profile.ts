import { z } from 'zod';
import { ActiveJobsAction } from '../constants/enums';
import { FieldErrorCode } from '../constants/error-codes';
import { LIST_LIMITS } from '../constants/limits';
import { registrationNameSchema } from './auth';
import { jobContactFieldsSchema } from './job-contact';
import { selectableRoleSchema } from './primitives';

function idList(max: number, code: FieldErrorCode) {
  return z.array(z.string().min(1)).max(max, { message: code });
}

// FN-03: Zalo và Facebook dùng lại đúng quy tắc kiểm tra của liên hệ tin (một nguồn schema).
export const updateProfileSchema = z.object({
  displayName: registrationNameSchema,
  areaId: z.string().min(1, { message: FieldErrorCode.Required }),
  zaloPhone: jobContactFieldsSchema.shape.zaloPhone,
  facebookUrl: jobContactFieldsSchema.shape.facebookUrl,
  interestCategoryIds: idList(
    LIST_LIMITS.maxInterestCategories,
    FieldErrorCode.InterestCategoriesTooMany,
  ),
  interestAreaIds: idList(LIST_LIMITS.maxInterestAreas, FieldErrorCode.InterestAreasTooMany),
});

export const changeRoleSchema = z.object({
  role: selectableRoleSchema,
  activeJobsAction: z.enum([ActiveJobsAction.Close, ActiveJobsAction.Keep]).optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangeRoleInput = z.infer<typeof changeRoleSchema>;
