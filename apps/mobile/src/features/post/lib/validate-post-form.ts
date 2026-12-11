import type { FieldErrors, Resolver } from 'react-hook-form';
import { createJobSchema, type CreateJobInput } from '@can-nguoi/shared';
import { toCreateJobInput, type PostFormValues } from './post-form-values';

export type PostFieldName = keyof PostFormValues;
export type PostErrors = Partial<Record<PostFieldName, string>>;

export interface PostValidation {
  input: CreateJobInput | null;
  errors: PostErrors;
}

// Tên trường trong schema khác tên trường ở biểu mẫu.
const FIELD_ALIASES: Record<string, PostFieldName> = { startDate: 'startOffset' };

function toFieldName(path: PropertyKey | undefined): PostFieldName {
  const name = String(path);
  return FIELD_ALIASES[name] ?? (name as PostFieldName);
}

// A3: mỗi trường giữ lỗi đầu tiên.
export function validatePostForm(values: PostFormValues, now: Date): PostValidation {
  const result = createJobSchema.safeParse(toCreateJobInput(values, now));
  if (result.success) return { input: result.data, errors: {} };
  const errors: PostErrors = {};
  for (const issue of result.error.issues) {
    const field = toFieldName(issue.path[0]);
    errors[field] ??= issue.message;
  }
  return { input: null, errors };
}

function toFormErrors(errors: PostErrors): FieldErrors<PostFormValues> {
  const entries = Object.entries(errors).map(([name, message]) => [
    name,
    { type: 'validate', message },
  ]);
  return Object.fromEntries(entries) as FieldErrors<PostFormValues>;
}

export function createPostResolver(getNow: () => Date): Resolver<PostFormValues> {
  return async (values) => {
    const { input, errors } = validatePostForm(values, getNow());
    return input ? { values, errors: {} } : { values: {}, errors: toFormErrors(errors) };
  };
}
