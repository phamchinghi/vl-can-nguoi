import { z } from 'zod';
import { UserRole } from '../constants/enums';
import { ErrorCode } from '../constants/error-codes';
import { FIELD_LIMITS, OTP_DIGITS_PATTERN } from '../constants/validation';
import { isValidPhone, normalizePhone } from '../utils/phone';

export const phoneSchema = z
  .string()
  .refine(isValidPhone, { message: ErrorCode.PhoneInvalid })
  .transform(normalizePhone);

export const otpSchema = z.string().regex(OTP_DIGITS_PATTERN, { message: ErrorCode.OtpWrong });

export const selectableRoleSchema = z.enum([UserRole.Employer, UserRole.Seeker]);

export const displayNameSchema = z
  .string()
  .trim()
  .min(FIELD_LIMITS.displayName.min)
  .max(FIELD_LIMITS.displayName.max);
