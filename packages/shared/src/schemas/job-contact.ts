import { z } from 'zod';
import { ErrorCode, FieldErrorCode } from '../constants/error-codes';
import { ALLOWED_FACEBOOK_HOSTS, FIELD_LIMITS } from '../constants/validation';
import { isValidPhone, normalizePhone } from '../utils/phone';

export function parseFacebookHost(value: string): string | null {
  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    return null;
  }
}

function isFacebookUrl(value: string): boolean {
  const host = parseFacebookHost(value);
  return host !== null && (ALLOWED_FACEBOOK_HOSTS as readonly string[]).includes(host);
}

// Ô để trống là "không có kênh này", không phải lỗi.
function emptyToUndefined(value: unknown): unknown {
  return typeof value === 'string' && value.trim() === '' ? undefined : value;
}

const optionalPhone = z
  .string()
  .refine(isValidPhone, { message: ErrorCode.PhoneInvalid })
  .transform(normalizePhone)
  .optional();

const optionalFacebook = z
  .string()
  .trim()
  .max(FIELD_LIMITS.facebookUrl.max, { message: FieldErrorCode.JobFacebookInvalid })
  .refine(isFacebookUrl, { message: FieldErrorCode.JobFacebookInvalid })
  .optional();

export const jobContactFieldsSchema = z.object({
  phone: z.preprocess(emptyToUndefined, optionalPhone),
  zaloPhone: z.preprocess(emptyToUndefined, optionalPhone),
  facebookUrl: z.preprocess(emptyToUndefined, optionalFacebook),
});

export function hasAnyContact(contact: {
  phone?: string | undefined;
  zaloPhone?: string | undefined;
  facebookUrl?: string | undefined;
}): boolean {
  return Boolean(contact.phone || contact.zaloPhone || contact.facebookUrl);
}
