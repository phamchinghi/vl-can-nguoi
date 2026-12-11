import { useCallback } from 'react';
import { useForm, type FieldErrors, type UseFormReturn } from 'react-hook-form';
import type { EmployerJobDetail } from '@can-nguoi/shared';
import { useFieldScroll, type FieldScroll } from '../components/field-anchor';
import { FIELD_ORDER } from '../lib/form-field-order';
import { detailToFormValues } from '../lib/detail-to-form-values';
import type { PostFormValues } from '../lib/post-form-values';
import { createPostResolver, validatePostForm, type PostErrors } from '../lib/validate-post-form';
import { useSubmitEdit, type SubmitEdit } from './use-submit-edit';

export interface EditForm {
  form: UseFormReturn<PostFormValues>;
  scroll: FieldScroll;
  save: SubmitEdit;
  onSave: () => void;
}

function currentDate(): Date {
  return new Date();
}

function toPostErrors(errors: FieldErrors<PostFormValues>): PostErrors {
  const entries = Object.entries(errors).map(([name, error]) => [name, error?.message ?? '']);
  return Object.fromEntries(entries) as PostErrors;
}

function useEditHandlers(scroll: FieldScroll, save: SubmitEdit) {
  const onValid = useCallback(
    (values: PostFormValues) => {
      const { input } = validatePostForm(values, currentDate());
      if (input) save.submit(input);
    },
    [save],
  );
  const onInvalid = useCallback(
    (errors: FieldErrors<PostFormValues>) =>
      scroll.scrollToFirstError(toPostErrors(errors), FIELD_ORDER),
    [scroll],
  );
  return { onValid, onInvalid };
}

export function useEditForm(detail: EmployerJobDetail): EditForm {
  const scroll = useFieldScroll();
  const save = useSubmitEdit(detail.id);
  const form = useForm<PostFormValues>({
    defaultValues: detailToFormValues(detail, currentDate()),
    resolver: createPostResolver(currentDate),
    reValidateMode: 'onChange',
  });
  const { onValid, onInvalid } = useEditHandlers(scroll, save);
  return { form, scroll, save, onSave: form.handleSubmit(onValid, onInvalid) };
}
