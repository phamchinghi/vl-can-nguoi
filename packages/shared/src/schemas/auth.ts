import { z } from 'zod';
import { FieldErrorCode } from '../constants/error-codes';
import { CONTACT_IN_TEXT_PATTERN, FIELD_LIMITS } from '../constants/validation';
import { otpSchema, phoneSchema, selectableRoleSchema } from './primitives';

export const registrationNameSchema = z
  .string()
  .trim()
  .min(FIELD_LIMITS.displayName.min, { message: FieldErrorCode.DisplayNameInvalidLength })
  .max(FIELD_LIMITS.displayName.max, { message: FieldErrorCode.DisplayNameInvalidLength })
  .refine((value) => !CONTACT_IN_TEXT_PATTERN.test(value), {
    message: FieldErrorCode.DisplayNameHasContact,
  });

function mustBeTrue(code: FieldErrorCode) {
  return z.boolean().refine((value) => value, { message: code });
}

export const requestOtpSchema = z.object({ phone: phoneSchema });

export const verifyOtpSchema = z.object({ phone: phoneSchema, code: otpSchema });

export const registerSchema = z.object({
  registrationToken: z.string().min(1),
  role: selectableRoleSchema,
  displayName: registrationNameSchema,
  areaId: z.string().min(1, { message: FieldErrorCode.Required }),
  isAgeConfirmed: mustBeTrue(FieldErrorCode.AgeNotConfirmed),
  isTermsAccepted: mustBeTrue(FieldErrorCode.TermsNotAccepted),
});

export const refreshSchema = z.object({ refreshToken: z.string().min(1) });

// Biểu mẫu hồ sơ ở app: cùng quy tắc với API, bỏ phần token và vai trò đã có từ bước trước.
export const profileFormSchema = registerSchema.pick({
  displayName: true,
  areaId: true,
  isAgeConfirmed: true,
  isTermsAccepted: true,
});

export type RequestOtpInput = z.infer<typeof requestOtpSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProfileFormValues = z.infer<typeof profileFormSchema>;
export type RefreshInput = z.infer<typeof refreshSchema>;
