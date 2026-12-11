import type { FieldErrors, Resolver } from 'react-hook-form';
import { updateProfileSchema, type UpdateProfileInput } from '@can-nguoi/shared';

const ERROR_TYPE = 'validate';

type ProfileErrors = Partial<Record<keyof UpdateProfileInput, string>>;

function firstErrors(issues: { path: PropertyKey[]; message: string }[]): ProfileErrors {
  const errors: ProfileErrors = {};
  for (const issue of issues) {
    const field = String(issue.path[0]) as keyof UpdateProfileInput;
    errors[field] ??= issue.message;
  }
  return errors;
}

function toFormErrors(errors: ProfileErrors): FieldErrors<UpdateProfileInput> {
  const entries = Object.entries(errors).map(([name, message]) => [
    name,
    { type: ERROR_TYPE, message },
  ]);
  return Object.fromEntries(entries) as FieldErrors<UpdateProfileInput>;
}

// Schema có bước đổi chuỗi rỗng thành "không có" nên kiểu vào/ra khác nhau; tự dựng resolver.
export const profileResolver: Resolver<UpdateProfileInput> = async (values) => {
  const result = updateProfileSchema.safeParse(values);
  if (result.success) return { values: result.data, errors: {} };
  return { values: {}, errors: toFormErrors(firstErrors(result.error.issues)) };
};
