import { useCallback } from 'react';
import { useForm, useWatch, type FieldErrors, type UseFormReturn } from 'react-hook-form';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';
import { FIELD_ORDER } from '../lib/form-field-order';
import type { PostFormValues } from '../lib/post-form-values';
import { createPostResolver, type PostErrors } from '../lib/validate-post-form';
import { usePostDraftStore } from '../state/post-draft-store';
import { useDraftPersistence } from './use-draft-persistence';
import { useFieldScroll, type FieldScroll } from '../components/field-anchor';

export interface PostForm {
  form: UseFormReturn<PostFormValues>;
  scroll: FieldScroll;
  onPreview: () => void;
}

function currentDate(): Date {
  return new Date();
}

function toPostErrors(errors: FieldErrors<PostFormValues>): PostErrors {
  const entries = Object.entries(errors).map(([name, error]) => [name, error?.message ?? '']);
  return Object.fromEntries(entries) as PostErrors;
}

// Bước 2: biểu mẫu khởi tạo từ bản nháp chung; sửa tới đâu lưu tới đó (A5, A6).
export function usePostForm(): PostForm {
  const router = useRouter();
  const scroll = useFieldScroll();
  const form = useForm<PostFormValues>({
    defaultValues: usePostDraftStore.getState().values,
    resolver: createPostResolver(currentDate),
    reValidateMode: 'onChange',
  });
  useDraftPersistence(useWatch({ control: form.control }) as PostFormValues);
  const goPreview = useCallback(() => router.push(ROUTES.newJobPreview as never), [router]);
  const showErrors = useCallback(
    (errors: FieldErrors<PostFormValues>) =>
      scroll.scrollToFirstError(toPostErrors(errors), FIELD_ORDER),
    [scroll],
  );
  return { form, scroll, onPreview: form.handleSubmit(goPreview, showErrors) };
}
